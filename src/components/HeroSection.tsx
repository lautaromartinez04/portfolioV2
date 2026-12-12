"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { ConstellationStack } from "@/components/ConstellationStack";

export function HeroSection() {
  return (
    <section className="mx-auto w-[min(92%,82rem)] pt-8 pb-20 md:pt-14 md:pb-24">
      <div className="grid items-center gap-12 border-y border-[var(--line)] py-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.25fr)] lg:gap-12 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[var(--line)] bg-[#08122b]/70 px-3.5 py-1.5 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-xs text-[var(--muted)]">
              {PROFILE.availability}
            </span>
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
            {PROFILE.role}
          </p>

          <h1 className="mt-4 font-display text-[clamp(3.2rem,7.6vw,6.4rem)] leading-[0.94] font-bold tracking-[-0.04em] text-[var(--text)]">
            {PROFILE.firstName}
            <br />
            <span className="bg-gradient-to-r from-[var(--accent-bright)] to-[var(--accent)] bg-clip-text text-transparent">
              {PROFILE.lastName}
            </span>
          </h1>

          <p className="mt-7 max-w-[44ch] text-lg leading-relaxed text-[var(--text)]/90 md:text-xl">
            {PROFILE.shortIntro}
          </p>

          <p className="mt-4 inline-flex items-center gap-2 text-sm text-[var(--muted)]">
            <MapPin className="h-4 w-4 text-[var(--accent)]" />
            <span>
              {PROFILE.location} · {PROFILE.degree}
            </span>
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="#proyectos"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-bright)] px-6 py-3 text-sm font-semibold text-[#050b1c] transition-all hover:bg-white hover:shadow-[0_0_32px_rgba(126,178,255,0.4)]"
            >
              Ver proyectos
              <ArrowDownRight className="h-4 w-4" />
            </Link>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line-strong)] bg-[#08132e]/55 px-6 py-3 text-sm font-medium text-[var(--accent-bright)] transition-all hover:border-[var(--accent)] hover:bg-[var(--accent)]/15"
            >
              Contacto
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="w-full"
        >
          <ConstellationStack />
        </motion.div>
      </div>

      {/* Métricas rápidas */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-8 grid gap-6 sm:grid-cols-3"
      >
        {PROFILE.highlights.map((item) => (
          <div
            key={item.label}
            className="flex flex-col border-l border-[var(--line)] pl-4"
          >
            <span className="font-display text-2xl font-semibold tracking-tight text-[var(--accent-bright)] md:text-3xl">
              {item.value}
            </span>
            <span className="mt-1 text-sm text-[var(--muted)]">
              {item.label}
            </span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
