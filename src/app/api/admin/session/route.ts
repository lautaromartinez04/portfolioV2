import { NextResponse } from "next/server";
import { getAdminCredentials, getAdminSession } from "@/lib/admin-auth";
import { isSmtpConfigured } from "@/lib/mailer";

export const runtime = "nodejs";

export async function GET() {
  const session = await getAdminSession();
  const { usingDefault } = getAdminCredentials();

  if (!session) {
    return NextResponse.json({ authenticated: false });
  }

  return NextResponse.json({
    authenticated: true,
    username: session.username,
    smtpConfigured: isSmtpConfigured(),
    usingDefaultCredentials: usingDefault,
  });
}
