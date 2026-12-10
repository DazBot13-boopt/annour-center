import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { hash, verify } from "@node-rs/argon2";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";

export type CurrentAdmin = {
  id: string;
  name: string | null;
  email: string;
};

export const getCurrentAdmin = cache(async (): Promise<CurrentAdmin | null> => {
  const session = await getSession();
  if (!session.adminId) {
    return null;
  }
  const admin = await prisma.adminUser.findUnique({
    where: { id: session.adminId },
    select: { id: true, name: true, email: true },
  });
  return admin ?? null;
});

export async function requireAdmin(): Promise<CurrentAdmin> {
  const admin = await getCurrentAdmin();
  if (!admin) {
    redirect("/admin/login");
  }
  return admin;
}

export async function hashPassword(password: string): Promise<string> {
  return hash(password);
}

export async function verifyPassword(
  hashed: string,
  password: string,
): Promise<boolean> {
  return verify(hashed, password);
}
