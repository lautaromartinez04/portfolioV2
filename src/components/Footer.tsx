"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, MessageCircle } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer
      id="contacto"
      className="relative z-10 mt-10 border-t border-[var(--line)] bg-[#030611]/70 backdrop-blur-md"
    >
      <div className="mx-auto w-[min(90%,74rem)] py-16 md:py-20">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
              05 · Contacto
            </p>
            <h2 className="mt-2 font-display text-3xl leading-tight font-bold tracking-tight text-[var(--text)] md:text-5xl">
              ¿Construimos algo juntos?
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--muted)]">
              Disponible para sumarme a equipos de desarrollo o construir
              sistemas a medida para tu empresa.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="cosmic-card flex cursor-pointer items-center justify-between rounded-xl px-5 py-4 text-left"
            >
              <span className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[var(--accent)]" />
                <span className="font-mono text-sm text-[var(--text)]">
                  {copied ? "Correo copiado al portapapeles" : PROFILE.email}
                </span>
              </span>
              {copied ? (
                <Check className="h-4 w-4 text-emerald-400" />
              ) : (
                <Copy className="h-4 w-4 text-[var(--muted)]" />
              )}
            </button>

            <a
              href={PROFILE.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="cosmic-card flex items-center justify-between rounded-xl px-5 py-4"
            >
              <span className="flex items-center gap-3">
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                <span className="font-mono text-sm text-[var(--text)]">
                  WhatsApp · {PROFILE.whatsapp.display}
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-[var(--muted)]" />
            </a>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={PROFILE.github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="cosmic-card flex items-center justify-between rounded-xl px-4 py-3.5 text-sm text-[var(--text)]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4 text-[var(--muted)]" />
              </a>
              <a
                href={PROFILE.instagram.href}
                target="_blank"
                rel="noopener noreferrer"
                className="cosmic-card flex items-center justify-between rounded-xl px-4 py-3.5 text-sm text-[var(--text)]"
              >
                <span>Instagram</span>
                <ArrowUpRight className="h-4 w-4 text-[var(--muted)]" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-[var(--line)] pt-6 font-mono text-xs text-[var(--muted)] sm:flex-row">
          <span>
            © {new Date().getFullYear()} {PROFILE.name}. Todos los derechos
            reservados.
          </span>
          <span>{PROFILE.location}</span>
        </div>
      </div>
    </footer>
  );
}
