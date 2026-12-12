import { getCurrentAdmin } from "@/lib/auth";
import { selectRows } from "@/lib/db";

type ScreenshotRow = { screenshot: string; screenshot_mime: string };
const ALLOWED_TYPES = new Set(["image/png", "image/jpeg", "image/webp", "image/gif"]);

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const admin = await getCurrentAdmin();
  if (!admin) return new Response("Unauthorized", { status: 401, headers: { "Cache-Control": "no-store" } });

  const { id } = await params;
  const rows = await selectRows<ScreenshotRow>(
    "SELECT screenshot, screenshot_mime FROM tickets WHERE id = ? AND screenshot IS NOT NULL LIMIT 1",
    [id],
  );
  const ticket = rows[0];
  if (!ticket || !ALLOWED_TYPES.has(ticket.screenshot_mime)) {
    return new Response("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });
  }

  const bytes = Buffer.from(ticket.screenshot, "base64");
  return new Response(new Uint8Array(bytes), {
    status: 200,
    headers: {
      "Content-Type": ticket.screenshot_mime,
      "Content-Length": String(bytes.byteLength),
      "Cache-Control": "private, no-store, max-age=0",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; sandbox",
    },
  });
}
