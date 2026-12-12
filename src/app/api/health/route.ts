import { NextResponse } from "next/server";
import { selectRows } from "@/lib/db";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

type HealthRow = { ok: number };

export async function GET() {
  try {
    await selectRows<HealthRow>("SELECT 1 AS ok LIMIT 1");
    return NextResponse.json({ status: "ok", database: "ready" });
  } catch (error) {
    const code = typeof error === "object" && error && "code" in error ? String(error.code) : "UNKNOWN";
    console.error(`[health] Vérification MySQL échouée (${code}).`);
    return NextResponse.json({ status: "unavailable" }, { status: 503 });
  }
}
