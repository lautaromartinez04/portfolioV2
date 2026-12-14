import { NextRequest, NextResponse } from "next/server";
import { buildAdminCookieOptions } from "@/lib/admin-auth";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const isHttps =
    req.headers.get("x-forwarded-proto") === "https" ||
    req.nextUrl.protocol === "https:";
  const res = NextResponse.json({ ok: true });
  res.cookies.set({
    ...buildAdminCookieOptions(0, isHttps),
    value: "",
  });
  return res;
}
