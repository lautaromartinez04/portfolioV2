import { NextRequest, NextResponse } from "next/server";
import { createContact, updateContact } from "@/lib/contacts-store";
import { sendContactEmails } from "@/lib/mailer";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Rate-limit simple en memoria por IP (máx 6 envíos cada 15 min)
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX = 6;
const rateBuckets = new Map<string, number[]>();

function getClientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  const realIp = req.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  return "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (rateBuckets.get(ip) || []).filter(
    (ts) => now - ts < RATE_WINDOW_MS
  );
  if (recent.length >= RATE_MAX) {
    rateBuckets.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateBuckets.set(ip, recent);
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Record<string, unknown>;

    // Honeypot anti-bots invisible (si un bot lo llena, devolvemos ok sin guardar)
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Recibimos varios mensajes desde tu conexión hace un momento. Intentá de nuevo en unos minutos.",
        },
        { status: 429 }
      );
    }

    const nombre = typeof body.nombre === "string" ? body.nombre.trim() : "";
    const apellido =
      typeof body.apellido === "string" ? body.apellido.trim() : "";
    const telefono =
      typeof body.telefono === "string" ? body.telefono.trim() : "";
    const email =
      typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const detalle = typeof body.detalle === "string" ? body.detalle.trim() : "";

    if (nombre.length < 2 || nombre.length > 80) {
      return NextResponse.json(
        { ok: false, error: "Ingresá tu nombre (entre 2 y 80 caracteres)." },
        { status: 400 }
      );
    }
    if (apellido.length < 2 || apellido.length > 80) {
      return NextResponse.json(
        { ok: false, error: "Ingresá tu apellido (entre 2 y 80 caracteres)." },
        { status: 400 }
      );
    }
    if (telefono.length < 6 || telefono.length > 40) {
      return NextResponse.json(
        { ok: false, error: "Ingresá un teléfono de contacto válido." },
        { status: 400 }
      );
    }
    if (!EMAIL_RE.test(email) || email.length > 140) {
      return NextResponse.json(
        { ok: false, error: "Ingresá un correo electrónico válido." },
        { status: 400 }
      );
    }
    if (detalle.length < 6 || detalle.length > 4000) {
      return NextResponse.json(
        {
          ok: false,
          error: "Contame un poco más en el detalle (mínimo 6 caracteres).",
        },
        { status: 400 }
      );
    }

    // 1. Guardamos la solicitud en disco inmediatamente para nunca perder un lead
    const saved = await createContact({
      nombre,
      apellido,
      telefono,
      email,
      detalle,
      ip,
      emailLog: {
        smtpConfigured: false,
        autoReplySent: false,
        ownerNotified: false,
      },
    });

    // 2. Disparamos ambos emails (confirmación al remitente + alerta a Lautaro)
    const emailLog = await sendContactEmails({
      nombre,
      apellido,
      telefono,
      email,
      detalle,
      createdAt: saved.createdAt,
    });

    await updateContact(saved.id, { emailLog });

    return NextResponse.json({
      ok: true,
      id: saved.id,
      emailLog,
    });
  } catch (err) {
    console.error("[api/contact] Error procesando solicitud:", err);
    return NextResponse.json(
      {
        ok: false,
        error: "No pudimos enviar tu mensaje en este momento. Probá de nuevo.",
      },
      { status: 500 }
    );
  }
}
