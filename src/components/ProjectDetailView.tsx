"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Code2,
  ExternalLink,
  Maximize2,
  Play,
  X,
} from "lucide-react";
import type { Project, ProjectFeature } from "@/data/portfolio";
import { ProjectConstellation } from "@/components/ProjectConstellation";

interface LightboxState {
  src: string;
  label: string;
}

function FeatureRow({
  feature,
  index,
  onOpenLightbox,
}: {
  feature: ProjectFeature;
  index: number;
  onOpenLightbox: (img: LightboxState) => void;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = feature.images[activeIdx] ?? feature.images[0];
  const reversed = index % 2 !== 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.48 }}
      className={`grid items-center gap-8 border-t border-[var(--line)] py-12 md:grid-cols-12 md:gap-12 md:py-16`}
    >
      <div
        className={`md:col-span-5 ${reversed ? "md:order-2" : "md:order-1"}`}
      >
        <h3 className="font-display text-2xl leading-snug font-semibold tracking-tight text-[var(--text)] md:text-3xl">
          {feature.title}
        </h3>
        <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">
          {feature.description}
        </p>

        {feature.images.length > 1 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {feature.images.map((img, i) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setActiveIdx(i)}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all ${
                  activeIdx === i
                    ? "border-[var(--accent)] bg-[var(--accent)]/20 text-[var(--accent-bright)]"
                    : "border-[var(--line)] bg-white/[0.02] text-[var(--muted)] hover:border-[var(--line-strong)] hover:text-[var(--text)]"
                }`}
              >
                {img.label}
              </button>
            ))}
          </div>
        )}

        {current?.url && (
          <div className="mt-5">
            <a
              href={current.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] bg-[var(--accent)]/15 px-4 py-2 text-xs font-semibold text-[var(--accent-bright)] transition-colors hover:bg-[var(--accent)]/25"
            >
              Visitar {current.label}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        )}
      </div>

      <div
        className={`md:col-span-7 ${reversed ? "md:order-1" : "md:order-2"}`}
      >
        {current && (
          <button
            type="button"
            onClick={() =>
              onOpenLightbox({
                src: current.src,
                label: `${feature.title} — ${current.label}`,
              })
            }
            className="cosmic-card group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl p-2 text-left"
          >
            <div
              className={`relative overflow-hidden rounded-xl bg-[#050916] ${
                feature.isMobile
                  ? "flex items-center justify-center py-4"
                  : ""
              }`}
            >
              <img
                src={current.src}
                alt={current.label}
                className={
                  feature.isMobile
                    ? "max-h-[460px] w-auto rounded-xl object-contain shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]"
                    : "block w-full rounded-xl object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                }
              />
              <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#050a18]/80 px-3 py-1.5 font-mono text-[11px] text-[var(--accent-bright)] opacity-90 backdrop-blur-md transition-opacity group-hover:opacity-100">
                <Maximize2 className="h-3 w-3" />
                Ampliar
              </span>
            </div>
          </button>
        )}
      </div>
    </motion.div>
  );
}

export function ProjectDetailView({
  project,
  prevProject,
  nextProject,
}: {
  project: Project;
  prevProject: Project;
  nextProject: Project;
}) {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox]);

  return (
    <main className="mx-auto w-[min(90%,74rem)] py-10 md:py-16">
      <Link
        href="/#proyectos"
        className="inline-flex items-center gap-2 font-mono text-xs text-[var(--muted)] transition-colors hover:text-[var(--accent-bright)]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Volver a proyectos
      </Link>

      {/* Hero del proyecto */}
      <section className="mt-8 grid items-start gap-10 border-b border-[var(--line)] pb-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-12">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl border border-[var(--line)] bg-[#060b1c]/80 p-2">
              <img
                src={project.logo}
                alt={project.title}
                className="h-full w-full object-contain"
              />
            </div>
            <span className="rounded-full border border-[var(--line-strong)] bg-[var(--accent)]/10 px-3 py-1 font-mono text-xs text-[var(--accent-bright)]">
              {project.category}
            </span>
            <span className="font-mono text-xs text-[var(--muted)]">
              {project.client}
            </span>
            {project.badge && (
              <span className="rounded-full border border-[var(--line)] px-3 py-1 font-mono text-xs text-[var(--muted)]">
                {project.badge}
              </span>
            )}
          </div>

          <h1 className="mt-6 font-display text-4xl leading-[1.02] font-bold tracking-tight text-[var(--text)] sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-3 font-display text-lg font-medium text-[var(--accent-bright)] md:text-xl">
            {project.subtitle}
          </p>
          <p className="mt-6 text-base leading-relaxed text-[var(--text)]/88 md:text-lg">
            {project.heroDescription}
          </p>

          {/* Links */}
          {project.links.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.links.map((link) => {
                const isPrimary = link.kind === "live" || link.kind === "demo";
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      isPrimary
                        ? "inline-flex items-center gap-2 rounded-full bg-[var(--accent-bright)] px-5 py-2.5 text-sm font-semibold text-[#050a18] transition-all hover:bg-white"
                        : "inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-bright)]"
                    }
                  >
                    {link.kind === "demo" ? (
                      <Play className="h-4 w-4" />
                    ) : link.kind === "repo" ? (
                      <Code2 className="h-4 w-4" />
                    ) : (
                      <ExternalLink className="h-4 w-4" />
                    )}
                    {link.label}
                  </a>
                );
              })}
            </div>
          )}
        </div>

        {/* Constelación interactiva del stack a la derecha */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="w-full"
        >
          <ProjectConstellation
            stack={project.stack}
            stackUsage={project.stackUsage}
            projectTitle={project.title}
            projectSlug={project.slug}
          />
        </motion.div>
      </section>

      {/* KPIs */}
      {project.kpis && project.kpis.length > 0 && (
        <section className="py-12">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
            Impacto & Métricas Clave
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {project.kpis.map((kpi) => (
              <div key={kpi.label} className="cosmic-card rounded-2xl p-5">
                <div className="font-display text-3xl font-bold tracking-tight text-[var(--accent-bright)]">
                  {kpi.value}
                </div>
                <div className="mt-1 text-sm font-semibold text-[var(--text)]">
                  {kpi.label}
                </div>
                {kpi.detail && (
                  <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                    {kpi.detail}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Funcionalidades & Capturas */}
      <section className="py-4">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
          Funcionalidades & Recorrido Visual
        </p>
        {project.features.map((feature, idx) => (
          <FeatureRow
            key={feature.title}
            feature={feature}
            index={idx}
            onOpenLightbox={setLightbox}
          />
        ))}
      </section>

      {/* Arquitectura */}
      <section className="mt-8 border-t border-[var(--line)] pt-14">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
          Ingeniería & Infraestructura
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text)] md:text-5xl">
          Arquitectura del sistema
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
          {project.architectureSubtitle}
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {project.architecture.map((card) => (
            <div key={card.title} className="cosmic-card rounded-2xl p-6">
              <span className="inline-block rounded-full border border-[var(--line-strong)] bg-[var(--accent)]/10 px-3 py-0.5 font-mono text-[11px] text-[var(--accent-bright)]">
                {card.tag}
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-[var(--text)]">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Navegación entre proyectos */}
      <nav
        aria-label="Navegación entre proyectos"
        className="mt-16 grid gap-4 border-t border-[var(--line)] pt-10 sm:grid-cols-2"
      >
        <Link
          href={`/proyectos/${prevProject.slug}`}
          className="cosmic-card group flex flex-col rounded-2xl p-5"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--muted)]">
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
            Proyecto anterior
          </span>
          <span className="mt-2 font-display text-xl font-semibold tracking-tight text-[var(--text)] group-hover:text-[var(--accent-bright)]">
            {prevProject.title}
          </span>
        </Link>

        <Link
          href={`/proyectos/${nextProject.slug}`}
          className="cosmic-card group flex flex-col items-end rounded-2xl p-5 text-right"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--muted)]">
            Siguiente proyecto
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </span>
          <span className="mt-2 font-display text-xl font-semibold tracking-tight text-[var(--text)] group-hover:text-[var(--accent-bright)]">
            {nextProject.title}
          </span>
        </Link>
      </nav>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#020510]/90 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] max-w-6xl overflow-hidden rounded-2xl border border-[var(--line-strong)] bg-[#060c1f] p-3 shadow-2xl"
            >
              <div className="mb-2 flex items-center justify-between gap-4 px-2 py-1">
                <span className="font-mono text-xs text-[var(--muted)]">
                  {lightbox.label}
                </span>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  aria-label="Cerrar imagen"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--line)] text-[var(--text)] hover:border-[var(--accent)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <img
                src={lightbox.src}
                alt={lightbox.label}
                className="max-h-[80vh] w-auto rounded-xl object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
