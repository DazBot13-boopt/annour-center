"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { verifyPassword, hashPassword } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";

export type LoginState = { message?: string } | undefined;

export async function adminLoginAction(
  _prevState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const genericError: LoginState = { message: "Email ou mot de passe incorrect." };

  const requestHeaders = await headers();
  const ip = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const rateLimit = checkRateLimit(`admin-login:${ip}:${email}`, {
    limit: 10,
    windowMs: 5 * 60_000,
  });
  if (!rateLimit.allowed) {
    return { message: "Trop de tentatives, réessayez plus tard." };
  }

  const admin = await prisma.adminUser.findUnique({ where: { email } });
  if (!admin) {
    await hashPassword(password);
    return genericError;
  }
  const valid = await verifyPassword(admin.passwordHash, password);
  if (!valid) {
    return genericError;
  }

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
