import { selectRows } from "@/lib/db";

type Row = { value: string; mime: string };

export async function GET() {
  const rows = await selectRows<Row>(
    "SELECT value, mime FROM settings WHERE key = 'momo_qr' AND value IS NOT NULL LIMIT 1",
  );
  const row = rows[0];
  if (!row) return new Response("QR introuvable", { status: 404 });

  return new Response(Buffer.from(row.value, "base64"), {
    headers: {
      "Content-Type": row.mime || "image/png",
      "Cache-Control": "public, max-age=300, stale-while-revalidate=3600",
    },
  });
}
