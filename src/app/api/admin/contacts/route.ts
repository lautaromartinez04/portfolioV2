import { NextResponse } from "next/server";
import { getAdminCredentials, getAdminSession } from "@/lib/admin-auth";
import { listContacts } from "@/lib/contacts-store";
import { isSmtpConfigured } from "@/lib/mailer";

export const runtime = "nodejs";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "No autorizado." },
      { status: 401 }
    );
  }

  const contacts = await listContacts();
  const { usingDefault } = getAdminCredentials();

  return NextResponse.json({
    ok: true,
    contacts,
    smtpConfigured: isSmtpConfigured(),
    usingDefaultCredentials: usingDefault,
  });
}
