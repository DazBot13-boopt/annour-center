// Partagé entre lib/session.ts et proxy.ts — aucun secret ici.

export const SESSION_COOKIE_NAME = "annour_session";

export function getSessionSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error(
      "SESSION_SECRET must be set and at least 32 characters long.",
    );
  }
  return secret;
}
