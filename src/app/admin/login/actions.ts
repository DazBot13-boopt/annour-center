"use server";

import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { execute, selectRows } from "@/lib/db";
import { getSession, hashPassword, verifyPassword } from "@/lib/auth";

export type LoginState = { message?: string } | undefined;
type AdminRow = { id: string; passwordHash: string };
type AttemptRow = { attempts: number };
const genericError: LoginState = { message: "Email ou mot de passe incorrect." };

async function reserveAttempt(ip: string, email: string): Promise<boolean> {
  const key = createHash("sha256").update(`${ip}:${email}`).digest("hex");
  await execute(
    `INSERT INTO admin_login_attempts (key_hash, attempts, window_started_at)
     VALUES (?, 1, NOW())
     ON CONFLICT (key_hash) DO UPDATE SET
       attempts = CASE WHEN admin_login_attempts.window_started_at < NOW() - INTERVAL '5 minutes' THEN 1 ELSE admin_login_attempts.attempts + 1 END,
       window_started_at = CASE WHEN admin_login_attempts.window_started_at < NOW() - INTERVAL '5 minutes' THEN NOW() ELSE admin_login_attempts.window_started_at END`,
    [key],
  );
  const rows = await selectRows<AttemptRow>("SELECT attempts FROM admin_login_attempts WHERE key_hash = ? LIMIT 1", [key]);
  return Number(rows[0]?.attempts ?? 11) <= 10;
}

export async function adminLoginAction(_previous: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  if (email.length > 254 || password.length > 1024) return genericError;
  if (!process.env.SESSION_SECRET || process.env.SESSION_SECRET.length < 32) {
    return { message: "La connexion administrateur n’est pas encore configurée." };
  }

  const requestHeaders = await headers();
  const ip = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!(await reserveAttempt(ip, email))) {
    return { message: "Trop de tentatives. Réessayez après quelques minutes." };
  }

  const admins = await selectRows<AdminRow>(
    "SELECT id, password_hash AS \"passwordHash\" FROM admin_users WHERE email = ? LIMIT 1",
    [email],
  );
  const admin = admins[0];
  if (!admin) {
    await hashPassword(password || "invalid-login-attempt");
    return genericError;
  }

  let valid = false;
  try {
    valid = await verifyPassword(admin.passwordHash, password);
  } catch {
    valid = false;
  }
  if (!valid) return genericError;

  const key = createHash("sha256").update(`${ip}:${email}`).digest("hex");
  await execute("DELETE FROM admin_login_attempts WHERE key_hash = ?", [key]);
  const session = await getSession();
  session.adminId = admin.id;
  await session.save();
  redirect("/admin");
}

export async function adminLogoutAction() {
  const session = await getSession();
  session.destroy();
  redirect("/admin/login");
}
