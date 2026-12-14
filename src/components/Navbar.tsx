"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "Proyectos", href: "/#proyectos" },
  { label: "Empresas", href: "/#empresas" },
  { label: "Stack", href: "/#stack" },
  { label: "Sobre mí", href: "/#sobre-mi" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[#040712]/70 backdrop-blur-md">
      <div className="mx-auto flex w-[min(90%,74rem)] items-center justify-between py-4">
        <Link
          href="/"
          className="group flex items-baseline gap-2.5 text-[var(--text)] no-underline"
        >
          <span className="font-display text-lg font-semibold tracking-tight">
            {PROFILE.name}
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--muted)] sm:inline">
            / Portfolio
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--text)]"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#contacto"
            className="inline-flex items-center gap-1 rounded-full border border-[var(--line-strong)] bg-[var(--accent)]/10 px-4 py-1.5 text-sm font-medium text-[var(--accent-bright)] transition-all hover:border-[var(--accent)] hover:bg-[var(--accent)]/20"
          >
            Contacto
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--line)] text-[var(--text)] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[var(--line)] bg-[#040712]/95 px-6 py-5 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-base text-[var(--muted)] transition-colors hover:text-[var(--text)]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/#contacto"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex w-fit items-center gap-1.5 rounded-full border border-[var(--line-strong)] bg-[var(--accent)]/15 px-4 py-2 text-sm font-medium text-[var(--accent-bright)]"
            >
              Contacto
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
