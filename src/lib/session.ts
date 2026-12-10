import "server-only";
import { cookies } from "next/headers";
import { getIronSession, type SessionOptions } from "iron-session";
import { SESSION_COOKIE_NAME, getSessionSecret } from "@/lib/session-config";

export interface SessionData {
  adminId?: string;
}

const sessionOptions: SessionOptions = {
  cookieName: SESSION_COOKIE_NAME,
  password: getSessionSecret(),
  ttl: 60 * 60 * 24 * 7,
  cookieOptions: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  },
  onUnsealError: (reason) => {
    if (reason !== "expired") {
      console.warn(`[session] cookie rejetée (${reason})`);
    }
  },
};

export async function getSession() {
  return getIronSession<SessionData>(await cookies(), sessionOptions);
}
