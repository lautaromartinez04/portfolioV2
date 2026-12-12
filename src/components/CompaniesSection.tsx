"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { COMPANIES, getProjectBySlug } from "@/data/portfolio";

export function CompaniesSection() {
  return (
    <section
      id="empresas"
      className="mx-auto w-[min(90%,74rem)] scroll-mt-24 border-t border-[var(--line)] py-16 md:py-24"
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
            02 · Experiencia con clientes
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text)] md:text-5xl">
            Empresas que confían en mi trabajo
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[var(--muted)]">
          Software diseñado a medida para operación diaria en retail mayorista,
          producción agroindustrial y logística.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {COMPANIES.map((company, idx) => (
          <motion.div
            key={company.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className="cosmic-card flex flex-col justify-between rounded-2xl p-6"
          >
            <div>
              <div className="flex h-16 items-center rounded-xl border border-[var(--line)] bg-white/[0.04] px-4">
                <img
                  src={company.logo}
                  alt={company.name}
                  className="max-h-11 max-w-[160px] object-contain"
                />
              </div>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                {company.sector}
              </p>
              <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-[var(--text)]">
                {company.name}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
                {company.description}
              </p>
            </div>

            <div className="mt-6 border-t border-[var(--line)] pt-4">
              <p className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
                Proyectos relacionados
              </p>
              <div className="flex flex-wrap gap-2">
                {company.projectSlugs.map((slug) => {
                  const proj = getProjectBySlug(slug);
                  if (!proj) return null;
                  return (
                    <Link
                      key={slug}
                      href={`/proyectos/${slug}`}
                      className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-white/[0.03] px-3 py-1 text-xs text-[var(--text)]/90 transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-bright)]"
                    >
                      {proj.title.split("—")[0].trim()}
                      <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
