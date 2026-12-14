import { NextRequest, NextResponse } from "next/server";
import {
  buildAdminCookieOptions,
  createSessionToken,
  verifyCredentials,
} from "@/lib/admin-auth";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      username?: unknown;
      password?: unknown;
    };
    const username =
      typeof body.username === "string" ? body.username.trim() : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!username || !password || !verifyCredentials(username, password)) {
      return NextResponse.json(
        { ok: false, error: "Usuario o contraseña incorrectos." },
        { status: 401 }
      );
    }

    const isHttps =
      req.headers.get("x-forwarded-proto") === "https" ||
      req.nextUrl.protocol === "https:";
    const token = createSessionToken(username);
    const res = NextResponse.json({ ok: true, username });
    res.cookies.set({
      ...buildAdminCookieOptions(undefined, isHttps),
      value: token,
    });
    return res;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Solicitud inválida." },
      { status: 400 }
    );
  }
}
