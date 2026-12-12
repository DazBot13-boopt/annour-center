import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { hash, verify } from "@node-rs/argon2";
import { cookies } from "next/headers";
import { getIronSession, type SessionOptions } from "iron-session";
import { selectRows } from "@/lib/db";

export const SESSION_COOKIE_NAME = "annour_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7;

export interface AdminSession {
  adminId?: string;
}

export type CurrentAdmin = {
  id: string;
  name: string | null;
  email: string;
};

type AdminRow = CurrentAdmin;

function sessionOptions(): SessionOptions {
  const password = process.env.SESSION_SECRET;
  if (!password || password.length < 32) {
    throw new Error("SESSION_SECRET doit être configuré avec au moins 32 caractères.");
  }
  return {
    cookieName: SESSION_COOKIE_NAME,
    password,
    ttl: SESSION_TTL_SECONDS,
    cookieOptions: {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      path: "/",
      maxAge: SESSION_TTL_SECONDS,
    },
  };
}

export async function getSession() {
  return getIronSession<AdminSession>(await cookies(), sessionOptions());
}

export const getCurrentAdmin = cache(async (): Promise<CurrentAdmin | null> => {
  if (!process.env.SESSION_SECRET || process.env.SESSION_SECRET.length < 32) return null;
  const session = await getSession();
  if (!session.adminId) return null;
  const rows = await selectRows<AdminRow>(
    "SELECT id, name, email FROM admin_users WHERE id = ? LIMIT 1",
    [session.adminId],
  );
  return rows[0] ?? null;
});

export async function requireAdmin(): Promise<CurrentAdmin> {
  const admin = await getCurrentAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}

export function hashPassword(password: string): Promise<string> {
  return hash(password);
}

export function verifyPassword(hashed: string, password: string): Promise<boolean> {
  return verify(hashed, password);
}
