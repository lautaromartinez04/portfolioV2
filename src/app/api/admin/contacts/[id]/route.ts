import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import {
  deleteContact,
  updateContact,
  type ContactStatus,
} from "@/lib/contacts-store";

export const runtime = "nodejs";

const VALID_STATUSES = new Set<ContactStatus>([
  "nuevo",
  "leido",
  "respondido",
  "archivado",
]);

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "No autorizado." },
      { status: 401 }
    );
  }

  const { id } = await context.params;
  const body = (await req.json()) as {
    status?: unknown;
    notes?: unknown;
  };

  const patch: { status?: ContactStatus; notes?: string } = {};

  if (body.status !== undefined) {
    if (
      typeof body.status !== "string" ||
      !VALID_STATUSES.has(body.status as ContactStatus)
    ) {
      return NextResponse.json(
        { ok: false, error: "Estado inválido." },
        { status: 400 }
      );
    }
    patch.status = body.status as ContactStatus;
  }

  if (body.notes !== undefined) {
    if (typeof body.notes !== "string" || body.notes.length > 4000) {
      return NextResponse.json(
        { ok: false, error: "Notas inválidas." },
        { status: 400 }
      );
    }
    patch.notes = body.notes;
  }

  const updated = await updateContact(id, patch);
  if (!updated) {
    return NextResponse.json(
      { ok: false, error: "Solicitud no encontrada." },
      { status: 404 }
    );
  }

  return NextResponse.json({ ok: true, contact: updated });
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "No autorizado." },
      { status: 401 }
    );
  }

  const { id } = await context.params;
  const removed = await deleteContact(id);
  if (!removed) {
    return NextResponse.json(
      { ok: false, error: "Solicitud no encontrada." },
      { status: 404 }
    );
  }

  return NextResponse.json({ ok: true });
}
