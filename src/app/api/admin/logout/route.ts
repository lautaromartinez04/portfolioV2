import { NextResponse } from "next/server";
import { buildAdminCookieOptions } from "@/lib/admin-auth";

export const runtime = "nodejs";

export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set({
    ...buildAdminCookieOptions(0),
    value: "",
  });
  return res;
}
