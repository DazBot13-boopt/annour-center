import { selectRows } from "@/lib/db";

type Row = { image_data: string; image_mime: string };

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const rows = await selectRows<Row>(
    "SELECT image_data, image_mime FROM products WHERE id = ? AND image_data IS NOT NULL LIMIT 1",
    [id],
  );
  const row = rows[0];
  if (!row) return new Response("Image introuvable", { status: 404 });

  return new Response(Buffer.from(row.image_data, "base64"), {
    headers: {
      "Content-Type": row.image_mime || "image/jpeg",
      "Cache-Control": "public, max-age=300, stale-while-revalidate=3600",
    },
  });
}
