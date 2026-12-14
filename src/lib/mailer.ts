import nodemailer from "nodemailer";
import type { ContactEmailLog } from "@/lib/contacts-store";

export interface ContactMailPayload {
  nombre: string;
  apellido: string;
  telefono: string;
  email: string;
  detalle: string;
  createdAt: string;
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatArgentinaDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("es-AR", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "America/Argentina/Cordoba",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function isSmtpConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS
  );
}

function createTransporter() {
  const host = process.env.SMTP_HOST!;
  const port = Number(process.env.SMTP_PORT || "465");
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === "true"
      : port === 465;

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER!,
      pass: process.env.SMTP_PASS!,
    },
  });
}

export async function sendContactEmails(
  data: ContactMailPayload
): Promise<ContactEmailLog> {
  if (!isSmtpConfigured()) {
    console.info(
      "[contact-mailer] SMTP no configurado todavía (SMTP_HOST / SMTP_USER / SMTP_PASS). Solicitud guardada igualmente en /admin."
    );
    return {
      smtpConfigured: false,
      autoReplySent: false,
      ownerNotified: false,
    };
  }

  const transporter = createTransporter();
  const ownerEmail = (
    process.env.OWNER_EMAIL || "lautarom403@gmail.com"
  ).trim();
  const fromEmail = (
    process.env.SMTP_FROM ||
    process.env.SMTP_USER ||
    ownerEmail
  ).trim();
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio.castaneus.com"
  ).replace(/\/$/, "");

  const fullName = `${data.nombre} ${data.apellido}`.trim();
  const safeNombre = escapeHtml(data.nombre);
  const safeFullName = escapeHtml(fullName);
  const safeEmail = escapeHtml(data.email);
  const safeTelefono = escapeHtml(data.telefono);
  const safeDetalleHtml = escapeHtml(data.detalle).replaceAll("\n", "<br />");
  const fechaAr = formatArgentinaDate(data.createdAt);
  const waDigits = data.telefono.replace(/[^\d]/g, "");

  // 1) Mail automático de confirmación para quien envió el formulario
  const autoReplyPromise = transporter.sendMail({
    from: `"Lautaro Martínez" <${fromEmail}>`,
    to: data.email,
    replyTo: ownerEmail,
    subject: "¡Gracias por contactarte! · Lautaro Martínez",
    text: [
      `Hola ${data.nombre}, ¿cómo estás?`,
      "",
      "Muchas gracias por contactarte conmigo. Ya recibí tu mensaje y en breve te voy a estar respondiendo.",
      "",
      "Resumen de tu consulta:",
      `Nombre: ${fullName}`,
      `Teléfono: ${data.telefono}`,
      `Email: ${data.email}`,
      `Detalle: ${data.detalle}`,
      "",
      "Si necesitás hablar más rápido, también podés responder directamente a este correo o escribirme por WhatsApp al +54 9 353 482 6765.",
      "",
      "¡Un saludo!",
      "Lautaro Martínez",
      siteUrl,
    ].join("\n"),
    html: `
      <div style="margin:0;padding:28px 16px;background:#050816;font-family:Inter,Segoe UI,Arial,sans-serif;color:#eef4ff;">
        <div style="max-width:580px;margin:0 auto;border-radius:18px;border:1px solid rgba(126,178,255,0.28);background:#0a1126;overflow:hidden;">
          <div style="padding:26px 28px;border-bottom:1px solid rgba(126,178,255,0.16);background:linear-gradient(135deg,#0d1b3d 0%,#081024 100%);">
            <p style="margin:0;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#98c2ff;">Lautaro Martínez · Portfolio</p>
            <h1 style="margin:8px 0 0;font-size:22px;line-height:1.3;color:#ffffff;">¡Hola ${safeNombre}, cómo estás!</h1>
          </div>
          <div style="padding:26px 28px;line-height:1.65;font-size:15px;color:#dce6f7;">
            <p style="margin:0 0 14px;">Muchas gracias por contactarte conmigo. Ya recibí tu consulta y te voy a estar respondiendo a la brevedad.</p>
            <div style="margin:20px 0;padding:16px 18px;border-radius:12px;border:1px solid rgba(126,178,255,0.2);background:rgba(5,10,24,0.65);">
              <p style="margin:0 0 8px;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#98c2ff;">Resumen de tu mensaje</p>
              <p style="margin:0 0 6px;font-size:13.5px;color:#eef5ff;"><strong>Nombre:</strong> ${safeFullName}</p>
              <p style="margin:0 0 6px;font-size:13.5px;color:#eef5ff;"><strong>Teléfono:</strong> ${safeTelefono}</p>
              <p style="margin:10px 0 0;font-size:13.5px;color:#cbd8ee;">${safeDetalleHtml}</p>
            </div>
            <p style="margin:0 0 18px;font-size:14px;color:#b8c8e6;">Si necesitás sumar algún detalle, podés responder directamente a este correo o escribirme por WhatsApp al <a href="https://wa.me/5493534826765" style="color:#98c2ff;text-decoration:none;">+54 9 353 482 6765</a>.</p>
            <p style="margin:0;font-size:15px;color:#ffffff;">¡Un saludo!<br /><strong>Lautaro Martínez</strong></p>
          </div>
          <div style="padding:14px 28px;border-top:1px solid rgba(126,178,255,0.14);font-size:12px;color:#7e93b8;">
            Enviado automáticamente desde <a href="${siteUrl}" style="color:#98c2ff;text-decoration:none;">${siteUrl}</a>
          </div>
        </div>
      </div>
    `,
  });

  // 2) Mail de aviso para Lautaro con todos los datos y acceso al panel /admin
  const ownerNotifyPromise = transporter.sendMail({
    from: `"Portfolio · Nuevo Contacto" <${fromEmail}>`,
    to: ownerEmail,
    replyTo: data.email,
    subject: `Nueva solicitud de contacto: ${fullName}`,
    text: [
      `Recibiste un nuevo mensaje desde ${siteUrl}`,
      "",
      `Nombre y apellido: ${fullName}`,
      `Email: ${data.email}`,
      `Teléfono: ${data.telefono}`,
      `Fecha: ${fechaAr}`,
      "",
      "Detalle:",
      data.detalle,
      "",
      `Ver en /admin: ${siteUrl}/admin`,
    ].join("\n"),
    html: `
      <div style="margin:0;padding:28px 16px;background:#050816;font-family:Inter,Segoe UI,Arial,sans-serif;color:#eef4ff;">
        <div style="max-width:600px;margin:0 auto;border-radius:18px;border:1px solid rgba(126,178,255,0.3);background:#0a1126;overflow:hidden;">
          <div style="padding:22px 26px;border-bottom:1px solid rgba(126,178,255,0.16);background:linear-gradient(135deg,#10234d 0%,#081024 100%);">
            <p style="margin:0;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#98c2ff;">Nueva solicitud · Portfolio</p>
            <h1 style="margin:6px 0 0;font-size:21px;color:#ffffff;">${safeFullName} te escribió</h1>
            <p style="margin:6px 0 0;font-size:12px;color:#a9bee0;">${escapeHtml(fechaAr)}</p>
          </div>
          <div style="padding:24px 26px;font-size:14.5px;line-height:1.6;color:#dce6f7;">
            <table style="width:100%;border-collapse:collapse;margin-bottom:18px;">
              <tr>
                <td style="padding:6px 0;color:#98c2ff;width:110px;font-size:13px;">Nombre</td>
                <td style="padding:6px 0;color:#ffffff;font-weight:600;">${safeFullName}</td>
              </tr>
              <tr>
                <td style="padding:6px 0;color:#98c2ff;font-size:13px;">Email</td>
                <td style="padding:6px 0;"><a href="mailto:${safeEmail}" style="color:#dcecff;text-decoration:none;">${safeEmail}</a></td>
              </tr>
              <tr>
                <td style="padding:6px 0;color:#98c2ff;font-size:13px;">Teléfono</td>
                <td style="padding:6px 0;color:#ffffff;">${safeTelefono}${waDigits.length >= 8 ? ` · <a href="https://wa.me/${waDigits}" style="color:#6ee7b7;text-decoration:none;">Abrir WhatsApp</a>` : ""}</td>
              </tr>
            </table>
            <div style="padding:16px 18px;border-radius:12px;border:1px solid rgba(126,178,255,0.22);background:rgba(4,9,22,0.72);">
              <p style="margin:0 0 8px;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#98c2ff;">Detalle de la solicitud</p>
              <p style="margin:0;color:#f1f6ff;">${safeDetalleHtml}</p>
            </div>
            <div style="margin-top:22px;">
              <a href="${siteUrl}/admin" style="display:inline-block;padding:11px 20px;border-radius:999px;background:#dcecff;color:#050b1c;font-weight:600;font-size:13.5px;text-decoration:none;">Abrir panel /admin</a>
            </div>
          </div>
        </div>
      </div>
    `,
  });

  const [replyRes, ownerRes] = await Promise.allSettled([
    autoReplyPromise,
    ownerNotifyPromise,
  ]);

  const errors: string[] = [];
  if (replyRes.status === "rejected") {
    errors.push(`autoReply: ${String(replyRes.reason?.message || replyRes.reason)}`);
  }
  if (ownerRes.status === "rejected") {
    errors.push(`ownerNotify: ${String(ownerRes.reason?.message || ownerRes.reason)}`);
  }
  if (errors.length > 0) {
    console.error("[contact-mailer] Error enviando emails:", errors.join(" | "));
  }

  return {
    smtpConfigured: true,
    autoReplySent: replyRes.status === "fulfilled",
    ownerNotified: ownerRes.status === "fulfilled",
    ...(errors.length > 0 ? { error: errors.join(" | ") } : {}),
  };
}
