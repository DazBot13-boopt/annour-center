import "server-only";
import { execute, selectRows } from "@/lib/db";

export async function getSetting(key: string): Promise<{ value: string | null; mime: string | null } | null> {
  const rows = await selectRows<{ value: string | null; mime: string | null }>(
    "SELECT value, mime FROM settings WHERE key = ? LIMIT 1",
    [key],
  );
  return rows[0] ?? null;
}

export async function setSetting(key: string, value: string | null, mime: string | null): Promise<void> {
  await execute(
    `INSERT INTO settings (key, value, mime) VALUES (?, ?, ?)
     ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, mime = EXCLUDED.mime, updated_at = NOW()`,
    [key, value, mime],
  );
}

export async function hasMomoQr(): Promise<boolean> {
  const rows = await selectRows<{ ok: number }>(
    "SELECT 1 AS ok FROM settings WHERE key = 'momo_qr' AND value IS NOT NULL LIMIT 1",
  );
  return rows.length > 0;
}
