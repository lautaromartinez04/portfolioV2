"use client";

import { motion } from "framer-motion";
import { Code2, Cpu, Database, Smartphone } from "lucide-react";
import { PROFILE, SKILL_GROUPS } from "@/data/portfolio";

const GROUP_ICONS = [Smartphone, Code2, Database, Cpu];

export function StackAboutSection() {
  return (
    <>
      <section
        id="stack"
        className="mx-auto w-[min(90%,74rem)] scroll-mt-24 border-t border-[var(--line)] py-16 md:py-24"
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
              03 · Herramientas & Tecnologías
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text)] md:text-5xl">
              Stack tecnológico
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--muted)]">
            Tecnologías que utilizo a diario para llevar ideas desde la base de
            datos hasta producción en web, móvil y escritorio.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = GROUP_ICONS[idx] ?? Code2;
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="cosmic-card rounded-2xl p-6"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--line-strong)] bg-[var(--accent)]/10 text-[var(--accent-bright)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--text)]">
                      {group.title}
                    </h3>
                    <p className="text-xs text-[var(--muted)]">
                      {group.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-[var(--line)] bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-[var(--text)]/90 transition-colors hover:border-[var(--accent)]/60 hover:text-[var(--accent-bright)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section
        id="sobre-mi"
        className="mx-auto w-[min(90%,74rem)] scroll-mt-24 border-t border-[var(--line)] py-16 md:py-24"
      >
        <div className="grid gap-10 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.35fr)] md:gap-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
              04 · Perfil
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text)] md:text-5xl">
              Sobre mí
            </h2>
            <p className="mt-4 font-mono text-xs text-[var(--muted)]">
              {PROFILE.degree}
              <br />
              {PROFILE.location}
            </p>
          </div>

          <div className="space-y-5 text-base leading-relaxed text-[var(--text)]/88 md:text-lg">
            {PROFILE.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
