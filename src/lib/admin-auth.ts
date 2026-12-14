import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "portfolio_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 días

export function getAdminCredentials() {
  const user = (process.env.ADMIN_USER || "lautaro").trim();
  const pass = process.env.ADMIN_PASS || "PortfolioAdmin2026!";
  const usingDefault = !process.env.ADMIN_USER || !process.env.ADMIN_PASS;
  return { user, pass, usingDefault };
}

function getSessionSecret(): string {
  if (process.env.ADMIN_SESSION_SECRET) {
    return process.env.ADMIN_SESSION_SECRET;
  }
  const { user, pass } = getAdminCredentials();
  return crypto
    .createHash("sha256")
    .update(`portfolio-v2-session::${user}::${pass}`)
    .digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyCredentials(username: string, password: string): boolean {
  const { user, pass } = getAdminCredentials();
  return safeEqual(username.trim(), user) && safeEqual(password, pass);
}

function signPayload(payloadB64: string): string {
  return crypto
    .createHmac("sha256", getSessionSecret())
    .update(payloadB64)
    .digest("base64url");
}

export function createSessionToken(username: string): string {
  const payload = {
    u: username,
    exp: Date.now() + SESSION_TTL_MS,
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const sig = signPayload(payloadB64);
  return `${payloadB64}.${sig}`;
}

export function verifySessionToken(
  token: string | undefined | null
): { username: string } | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [payloadB64, sig] = parts;
  const expectedSig = signPayload(payloadB64);
  if (!safeEqual(sig, expectedSig)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf8")
    ) as { u?: string; exp?: number };

    if (!parsed.u || !parsed.exp || Date.now() > parsed.exp) {
      return null;
    }

    const { user } = getAdminCredentials();
    if (!safeEqual(parsed.u, user)) return null;

    return { username: parsed.u };
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<{ username: string } | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function buildAdminCookieOptions(
  maxAgeSec = Math.floor(SESSION_TTL_MS / 1000),
  secureOverride?: boolean
) {
  const isProd = process.env.NODE_ENV === "production";
  return {
    name: ADMIN_COOKIE_NAME,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: secureOverride !== undefined ? secureOverride : isProd,
    path: "/",
    maxAge: maxAgeSec,
  };
}
