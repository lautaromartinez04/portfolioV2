"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Loader2,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { PulsarBackdrop } from "@/components/PulsarBackdrop";
import { CosmicObservatoryStrip } from "@/components/CosmicObservatory";

interface ContactFormState {
  nombre: string;
  apellido: string;
  telefono: string;
  email: string;
  detalle: string;
  website: string; // honeypot anti-spam
}

const INITIAL_FORM: ContactFormState = {
  nombre: "",
  apellido: "",
  telefono: "",
  email: "",
  detalle: "",
  website: "",
};

export function Footer() {
  const pathname = usePathname();
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedInfo, setSubmittedInfo] = useState<{
    nombre: string;
    autoReplySent: boolean;
  } | null>(null);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleChange = (
    field: keyof ContactFormState,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errorMsg) setErrorMsg(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        emailLog?: { autoReplySent?: boolean };
      };

      if (!res.ok || !data.ok) {
        setErrorMsg(
          data.error || "Revisá los datos ingresados e intentá nuevamente."
        );
        return;
      }

      setSubmittedInfo({
        nombre: form.nombre.trim(),
        autoReplySent: Boolean(data.emailLog?.autoReplySent),
      });
      setForm(INITIAL_FORM);
    } catch {
      setErrorMsg(
        "No pudimos conectar con el servidor. Verificá tu conexión e intentá de nuevo."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer
      id="contacto"
      data-pulsar-section="true"
      className="relative z-10 scroll-mt-20 bg-[#02040a]"
      style={{ clipPath: "inset(0)" }}
    >
      {/* Estrella de Neutrones / Púlsar interactivo (WebGL GPU, recortado a Contacto) */}
      <PulsarBackdrop />

      <div className="relative z-10 mx-auto w-[min(92%,76rem)] py-20 md:py-24">
        {/* Cabecera centrada con el mismo estilo de estrellas fugaces que el resto del sitio */}
        <div className="w-full">
          <div className="flex items-center justify-center gap-3.5 sm:gap-5">
            <div
              aria-hidden="true"
              className="relative flex min-w-[44px] flex-1 items-center"
            >
              <div className="relative h-3 flex-1">
                <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-gradient-to-r from-transparent via-[#7eb2ff]/45 to-[#dcecff]/95 blur-[2px]" />
                <span className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-gradient-to-r from-transparent via-[#a9ceff]/75 to-white" />
              </div>
              <svg
                width="16"
                height="16"
                viewBox="0 0 20 20"
                className="relative z-10 -ml-[8px] shrink-0 overflow-visible drop-shadow-[0_0_9px_rgba(169,206,255,0.95)]"
              >
                <path
                  d="M 10 1 C 10 7.4 12.6 10 19 10 C 12.6 10 10 12.6 10 19 C 10 12.6 7.4 10 1 10 C 7.4 10 10 7.4 10 1 Z"
                  fill="#f5f9ff"
                />
              </svg>
            </div>

            <h2 className="max-w-[74vw] bg-gradient-to-b from-white via-[#eef5ff] to-[#98c2ff] bg-clip-text py-0.5 text-center font-display text-3xl font-bold tracking-tight text-transparent sm:max-w-none sm:shrink-0 sm:text-4xl lg:text-5xl">
              Contacto
            </h2>

            <div
              aria-hidden="true"
              className="relative flex min-w-[44px] flex-1 items-center"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 20 20"
                className="relative z-10 -mr-[8px] shrink-0 overflow-visible drop-shadow-[0_0_9px_rgba(169,206,255,0.95)]"
              >
                <path
                  d="M 10 1 C 10 7.4 12.6 10 19 10 C 12.6 10 10 12.6 10 19 C 10 12.6 7.4 10 1 10 C 7.4 10 10 7.4 10 1 Z"
                  fill="#f5f9ff"
                />
              </svg>
              <div className="relative h-3 flex-1">
                <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-gradient-to-l from-transparent via-[#7eb2ff]/45 to-[#dcecff]/95 blur-[2px]" />
                <span className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-gradient-to-l from-transparent via-[#a9ceff]/75 to-white" />
              </div>
            </div>
          </div>

          <p className="mx-auto mt-3.5 max-w-xl text-center text-sm leading-relaxed text-[#dce6f7]/85 sm:text-base">
            Disponible para sumarme a equipos de desarrollo o construir sistemas
            a medida para tu empresa.
          </p>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Columna izquierda: canales directos (Email, WhatsApp, GitHub — sin Instagram) */}
          <div className="relative pl-6 md:pl-7 lg:col-span-5">
            <span
              aria-hidden="true"
              className="absolute top-[7px] bottom-1 left-0 w-px bg-gradient-to-b from-[#e0f2fe]/95 via-[#7eb2ff]/55 to-transparent"
            />
            <svg
              aria-hidden="true"
              width="13"
              height="13"
              viewBox="0 0 20 20"
              className="absolute top-0 -left-[6px] overflow-visible drop-shadow-[0_0_9px_rgba(169,206,255,0.95)]"
            >
              <path
                d="M 10 1 C 10 7.4 12.6 10 19 10 C 12.6 10 10 12.6 10 19 C 10 12.6 7.4 10 1 10 C 7.4 10 10 7.4 10 1 Z"
                fill="#f5f9ff"
              />
            </svg>

            <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              ¿Construimos algo juntos?
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#cbd8ee]/85 sm:text-[15px]">
              Completá el formulario con tu consulta y recibís una confirmación
              automática en tu correo, o escribime directo por cualquiera de
              estos canales.
            </p>

            <div className="mt-7 flex flex-col gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="group flex cursor-pointer items-center justify-between rounded-full border border-[#7eb2ff]/30 bg-[#071126]/80 px-5 py-3.5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#dcecff]/80 hover:bg-[#0d1e42]/90 hover:shadow-[0_0_20px_rgba(126,178,255,0.28)]"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#98c2ff]" />
                  <span className="truncate font-mono text-xs text-[#eef5ff] sm:text-sm">
                    {copied ? "Correo copiado al portapapeles" : PROFILE.email}
                  </span>
                </span>
                {copied ? (
                  <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4 shrink-0 text-[#8ca3c7] transition-colors group-hover:text-white" />
                )}
              </button>

              <a
                href={PROFILE.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-full border border-[#7eb2ff]/30 bg-[#071126]/80 px-5 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-300/70 hover:bg-[#092029]/90 hover:shadow-[0_0_20px_rgba(52,211,153,0.22)]"
              >
                <span className="flex items-center gap-3">
                  <MessageCircle className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span className="font-mono text-xs text-[#eef5ff] sm:text-sm">
                    WhatsApp · {PROFILE.whatsapp.display}
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8ca3c7] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-300" />
              </a>

              <a
                href={PROFILE.github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-full border border-[#7eb2ff]/30 bg-[#071126]/80 px-5 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#dcecff]/80 hover:bg-[#0d1e42]/90 hover:shadow-[0_0_20px_rgba(126,178,255,0.28)]"
              >
                <span className="flex items-center gap-3">
                  <Github className="h-4 w-4 shrink-0 text-[#98c2ff]" />
                  <span className="font-mono text-xs text-[#eef5ff] sm:text-sm">
                    {PROFILE.github.display}
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8ca3c7] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </a>
            </div>
          </div>

          {/* Columna derecha: formulario completo conectado a /api/contact */}
          <div className="lg:col-span-7">
            {submittedInfo ? (
              <div className="flex flex-col items-start justify-center rounded-3xl border border-emerald-400/35 bg-[#06181f]/75 p-8 shadow-[0_14px_40px_rgba(0,0,0,0.45)] backdrop-blur-md sm:p-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-emerald-400/45 bg-emerald-500/15 text-emerald-300">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold text-white">
                  ¡Gracias por escribirme, {submittedInfo.nombre}!
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#d7ebe6]/90 sm:text-base">
                  Tu solicitud ya quedó registrada.{" "}
                  {submittedInfo.autoReplySent
                    ? "También te envié un correo de confirmación y te voy a estar respondiendo a la brevedad."
                    : "Te voy a estar respondiendo a la brevedad por correo o WhatsApp."}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedInfo(null)}
                  className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#7eb2ff]/45 bg-[#0a1b3b]/85 px-5 py-2.5 font-display text-sm font-medium text-[#eef6ff] transition-all hover:-translate-y-0.5 hover:border-[#dcecff] hover:text-white"
                >
                  Enviar otra consulta
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-4 rounded-3xl border border-[#7eb2ff]/22 bg-[#060d1f]/75 p-6 shadow-[0_14px_40px_rgba(0,0,0,0.45)] backdrop-blur-md sm:p-8"
              >
                {/* Campo honeypot invisible para frenar bots */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => handleChange("website", e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-nombre"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#98c2ff]"
                    >
                      Nombre *
                    </label>
                    <input
                      id="contact-nombre"
                      type="text"
                      required
                      minLength={2}
                      maxLength={80}
                      placeholder="Tu nombre"
                      value={form.nombre}
                      onChange={(e) => handleChange("nombre", e.target.value)}
                      className="w-full rounded-2xl border border-[#7eb2ff]/25 bg-[#040917]/85 px-4 py-3 text-sm text-white placeholder-[#7d92b5] outline-none transition-all focus:border-[#98c2ff] focus:ring-2 focus:ring-[#7eb2ff]/25"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-apellido"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#98c2ff]"
                    >
                      Apellido *
                    </label>
                    <input
                      id="contact-apellido"
                      type="text"
                      required
                      minLength={2}
                      maxLength={80}
                      placeholder="Tu apellido"
                      value={form.apellido}
                      onChange={(e) => handleChange("apellido", e.target.value)}
                      className="w-full rounded-2xl border border-[#7eb2ff]/25 bg-[#040917]/85 px-4 py-3 text-sm text-white placeholder-[#7d92b5] outline-none transition-all focus:border-[#98c2ff] focus:ring-2 focus:ring-[#7eb2ff]/25"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-telefono"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#98c2ff]"
                    >
                      Teléfono *
                    </label>
                    <input
                      id="contact-telefono"
                      type="tel"
                      required
                      minLength={6}
                      maxLength={40}
                      placeholder="+54 9 353 ..."
                      value={form.telefono}
                      onChange={(e) => handleChange("telefono", e.target.value)}
                      className="w-full rounded-2xl border border-[#7eb2ff]/25 bg-[#040917]/85 px-4 py-3 text-sm text-white placeholder-[#7d92b5] outline-none transition-all focus:border-[#98c2ff] focus:ring-2 focus:ring-[#7eb2ff]/25"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#98c2ff]"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      maxLength={140}
                      placeholder="tu@correo.com"
                      value={form.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      className="w-full rounded-2xl border border-[#7eb2ff]/25 bg-[#040917]/85 px-4 py-3 text-sm text-white placeholder-[#7d92b5] outline-none transition-all focus:border-[#98c2ff] focus:ring-2 focus:ring-[#7eb2ff]/25"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-detalle"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#98c2ff]"
                  >
                    Detalle de tu consulta *
                  </label>
                  <textarea
                    id="contact-detalle"
                    required
                    rows={4}
                    minLength={6}
                    maxLength={4000}
                    placeholder="Contame qué proyecto tenés en mente, qué problema querés resolver o en qué te puedo ayudar..."
                    value={form.detalle}
                    onChange={(e) => handleChange("detalle", e.target.value)}
                    className="w-full resize-y rounded-2xl border border-[#7eb2ff]/25 bg-[#040917]/85 px-4 py-3 text-sm leading-relaxed text-white placeholder-[#7d92b5] outline-none transition-all focus:border-[#98c2ff] focus:ring-2 focus:ring-[#7eb2ff]/25"
                  />
                </div>

                {errorMsg && (
                  <p className="rounded-2xl border border-rose-400/35 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-200 sm:text-sm">
                    {errorMsg}
                  </p>
                )}

                <div className="flex flex-col items-start justify-between gap-3 pt-1 sm:flex-row sm:items-center">
                  <span className="font-mono text-[11px] text-[#8ca3c7]">
                    Recibís confirmación automática por mail.
                  </span>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#dcecff]/80 bg-gradient-to-r from-[#dcecff] via-[#bfd8ff] to-[#98c2ff] px-6 py-3 font-display text-sm font-semibold text-[#050b1c] shadow-[0_8px_28px_rgba(126,178,255,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_34px_rgba(126,178,255,0.55)] disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Enviando...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Enviar solicitud</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 font-mono text-xs text-[#8ca3c7] sm:flex-row">
          <span>
            © {new Date().getFullYear()} {PROFILE.name}. Todos los derechos
            reservados.
          </span>
          <span>{PROFILE.location}</span>
        </div>
      </div>

      {/* Barra inferior finita: Observatorio cósmico para ver todos los fondos a pantalla completa */}
      <CosmicObservatoryStrip />
    </footer>
  );
}
