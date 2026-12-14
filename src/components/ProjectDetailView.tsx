"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Code2,
  Database,
  ExternalLink,
  Maximize2,
  Monitor,
  Server,
  ShieldCheck,
  Smartphone,
  X,
} from "lucide-react";
import type { Project, ProjectFeature } from "@/data/portfolio";
import { ProjectConstellation } from "@/components/ProjectConstellation";
import { BlackHoleBackdrop } from "@/components/BlackHoleBackdrop";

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

  const hasImages = feature.images.length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.48 }}
      className={`grid items-center gap-8 py-12 md:grid-cols-12 md:gap-12 md:py-16 ${
        index > 0 ? "border-t border-[var(--line)]" : ""
      }`}
    >
      <div
        className={
          hasImages
            ? `md:col-span-5 ${reversed ? "md:order-2" : "md:order-1"}`
            : "md:col-span-12 max-w-3xl"
        }
      >
        <h3 className="font-display text-2xl leading-snug font-semibold tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] md:text-3xl">
          {feature.title}
        </h3>
        <p className="mt-4 text-base leading-relaxed text-[#dce6f7]/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
          {feature.description}
        </p>

        {feature.images.length > 1 && (
          <div className="mt-7">
            <div className="mb-2.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#ffd494]/90">
              <svg
                aria-hidden="true"
                width="10"
                height="10"
                viewBox="0 0 20 20"
                className="shrink-0 drop-shadow-[0_0_6px_rgba(242,155,56,0.9)]"
              >
                <path
                  d="M 10 1 C 10 7.4 12.6 10 19 10 C 12.6 10 10 12.6 10 19 C 10 12.6 7.4 10 1 10 C 7.4 10 10 7.4 10 1 Z"
                  fill="#ffe0ad"
                />
              </svg>
              <span>
                Vistas ({activeIdx + 1}/{feature.images.length})
              </span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {feature.images.map((img, i) => {
                const isActive = activeIdx === i;
                return (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setActiveIdx(i)}
                    className={`group inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 font-display text-xs font-semibold tracking-tight transition-all duration-200 ${
                      isActive
                        ? "bg-gradient-to-r from-[#dcecff] via-[#b4d6ff] to-[#dcecff] text-[#050b1c] ring-1 ring-white/85 shadow-[0_0_24px_rgba(126,178,255,0.65),0_8px_20px_rgba(0,0,0,0.6)]"
                        : "border border-[#7eb2ff]/45 bg-[#081024]/85 text-[#dcecff] backdrop-blur-md shadow-[0_4px_14px_rgba(0,0,0,0.55)] hover:-translate-y-0.5 hover:border-[#c2dcff] hover:bg-[#102046]/90 hover:text-white hover:shadow-[0_0_18px_rgba(126,178,255,0.4)]"
                    }`}
                  >
                    <span
                      className={`font-mono text-[10px] ${
                        isActive
                          ? "text-[#0a1d44]/75"
                          : "text-[var(--accent)]/80 group-hover:text-[var(--accent-bright)]"
                      }`}
                    >
                      0{i + 1}
                    </span>
                    <span>{img.label}</span>
                  </button>
                );
              })}
            </div>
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

      {hasImages && (
        <div
          className={`md:col-span-7 ${reversed ? "md:order-1" : "md:order-2"} ${
            feature.isMobile ? "flex justify-center" : ""
          }`}
        >
          {current && (
            <button
              type="button"
              data-no-blackhole-warp="true"
              onClick={() =>
                onOpenLightbox({
                  src: current.src,
                  label: `${feature.title} — ${current.label}`,
                })
              }
              className={`cosmic-card group relative block cursor-zoom-in overflow-hidden rounded-2xl p-2 text-left ${
                feature.isMobile ? "w-fit max-w-full" : "w-full"
              }`}
            >
              <div className="relative overflow-hidden rounded-xl bg-[#050916]">
                <img
                  src={current.src}
                  alt={current.label}
                  className={
                    feature.isMobile
                      ? "block max-h-[520px] w-auto max-w-full rounded-xl object-contain transition-transform duration-500 group-hover:scale-[1.02]"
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
      )}
    </motion.div>
  );
}

function SectionHeading({
  title,
  subtitle,
  className = "mb-9",
}: {
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="flex items-center justify-center gap-3.5 sm:gap-5">
        {/* Estrella fugaz izquierda (estela desde afuera hacia la estrella) */}
        <div
          aria-hidden="true"
          className="relative flex min-w-[32px] flex-1 items-center"
        >
          <div className="relative h-3 flex-1">
            <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-gradient-to-r from-transparent via-[#7eb2ff]/45 to-[#dcecff]/95 blur-[2px]" />
            <span className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-gradient-to-r from-transparent via-[#a9ceff]/75 to-white" />
            <span className="absolute top-1/2 right-[26%] h-[2px] w-[2px] -translate-y-1/2 rounded-full bg-[#dcecff]/80 shadow-[0_0_5px_#a9ceff]" />
            <span className="absolute top-1/2 right-[44%] h-[1.5px] w-[1.5px] -translate-y-1/2 rounded-full bg-[#a9ceff]/55" />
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

        <h2 className="max-w-[74vw] bg-gradient-to-t from-[#f29b38] via-[#ffe0ad] to-white bg-clip-text py-0.5 text-center font-display text-2xl font-bold tracking-tight text-transparent sm:max-w-none sm:shrink-0 sm:text-3xl">
          {title}
        </h2>

        {/* Estrella fugaz derecha (estrella proyectando estela hacia afuera) */}
        <div
          aria-hidden="true"
          className="relative flex min-w-[32px] flex-1 items-center"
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
            <span className="absolute top-1/2 left-[26%] h-[2px] w-[2px] -translate-y-1/2 rounded-full bg-[#dcecff]/80 shadow-[0_0_5px_#a9ceff]" />
            <span className="absolute top-1/2 left-[44%] h-[1.5px] w-[1.5px] -translate-y-1/2 rounded-full bg-[#a9ceff]/55" />
          </div>
        </div>
      </div>

      {subtitle && (
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-[#e6dace]/85 drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
          {subtitle}
        </p>
      )}
    </div>
  );
}

function getArchitectureIcon(tag: string) {
  const t = tag.toLowerCase();
  if (t.includes("mobile") || t.includes("móvil") || t.includes("app")) {
    return Smartphone;
  }
  if (t.includes("front") || t.includes("portal") || t.includes("web") || t.includes("ui")) {
    return Monitor;
  }
  if (t.includes("segur") || t.includes("auth") || t.includes("hardening")) {
    return ShieldCheck;
  }
  if (t.includes("base") || t.includes("dato") || t.includes("sql") || t.includes("despliegue") || t.includes("infra")) {
    return Database;
  }
  return Server;
}

export function ProjectDetailView({ project }: { project: Project }) {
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
    <main className="relative w-full">
      {/* Zona superior a pantalla completa: Hero + Constelación sobre la nebulosa rosita */}
      <div className="mx-auto flex min-h-[calc(100svh-68px)] w-[min(92%,76rem)] items-center py-10 md:py-14">
        <section className="grid w-full items-start gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-center lg:gap-12">
        <div>
          {/* Cabecera limpia de marca y contexto */}
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[var(--line)] bg-[#060b1c]/85 p-2">
              <img
                src={project.logo}
                alt={project.title}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
                {project.category} · {project.client}
              </p>
              {project.badge && (
                <p className="mt-0.5 font-mono text-xs text-[var(--muted)]">
                  {project.badge}
                </p>
              )}
            </div>
          </div>

          <h1 className="mt-6 text-balance bg-gradient-to-b from-white via-[#eef5ff] to-[#b8d4ff] bg-clip-text font-display text-3xl leading-[1.05] font-bold tracking-[-0.03em] text-transparent sm:text-5xl">
            {project.title}
          </h1>

          <p className="mt-4 border-l-2 border-[var(--accent)]/60 pl-3.5 text-sm leading-snug font-medium text-[var(--accent-bright)]/90 sm:text-base">
            {project.subtitle}
          </p>

          <p className="mt-6 text-[15px] leading-[1.72] text-[var(--muted)] sm:text-base">
            {project.heroDescription}
          </p>

          {/* Links */}
          {project.links.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.links.map((link) => {
                const isPrimary = link.kind === "live";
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
                    {link.kind === "repo" ? (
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
      </div>

      {/* Transición de fondo: línea divisoria de ancho completo hacia espacio profundo con Agujero Negro siempre fixed */}
      <div
        data-blackhole-section="true"
        className="relative w-full bg-[#010206] pb-32 md:pb-36"
        style={{ clipPath: "inset(0)" }}
      >
        {/* Línea horizontal luminosa (horizonte de sucesos) de lado a lado */}
        <div
          aria-hidden="true"
          className="relative z-20 h-px w-full bg-gradient-to-r from-transparent via-[#c2dcff]/85 to-transparent shadow-[0_0_26px_2px_rgba(126,178,255,0.68)]"
        />

        {/* Agujero negro SIEMPRE fixed en pantalla, recortado limpio debajo de la línea por clip-path */}
        <BlackHoleBackdrop />

        {/* Contenido de la zona oscura sobre el agujero negro */}
        <div className="relative z-10 mx-auto w-[min(92%,76rem)] pt-4">

      {/* KPIs sin tarjetas: telemetría abierta sobre el espacio */}
      {project.kpis && project.kpis.length > 0 && (
        <section className="py-12">
          <SectionHeading title="Impacto y métricas clave" className="mb-10" />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
            {project.kpis.map((kpi) => (
              <div
                key={kpi.label}
                className="group relative pl-5"
              >
                {/* Línea vertical luminosa naciendo directo desde el centro de la estrella ✦ */}
                <span
                  aria-hidden="true"
                  className="absolute top-[6.5px] bottom-1 left-0 w-px bg-gradient-to-b from-[var(--accent-bright)]/85 via-[var(--accent)]/30 to-transparent transition-opacity group-hover:from-white"
                />
                <svg
                  aria-hidden="true"
                  width="13"
                  height="13"
                  viewBox="0 0 20 20"
                  className="absolute top-0 -left-[6px] overflow-visible drop-shadow-[0_0_8px_rgba(169,206,255,0.95)] transition-transform duration-200 group-hover:scale-125"
                >
                  <path
                    d="M 10 1 C 10 7.4 12.6 10 19 10 C 12.6 10 10 12.6 10 19 C 10 12.6 7.4 10 1 10 C 7.4 10 10 7.4 10 1 Z"
                    fill="#e6f2ff"
                  />
                </svg>

                <div className="bg-gradient-to-b from-white via-[#e6f2ff] to-[#8cbdff] bg-clip-text font-display text-4xl leading-none font-bold tracking-tight text-transparent sm:text-5xl">
                  {kpi.value}
                </div>
                <div className="mt-2.5 font-display text-base font-semibold tracking-tight text-white">
                  {kpi.label}
                </div>
                {kpi.detail && (
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--muted)]">
                    {kpi.detail}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Funcionalidades & Capturas */}
      <section className="pt-8 pb-4">
        <SectionHeading
          title="Funcionalidades y recorrido visual"
          className="mb-4"
        />
        {project.features.map((feature, idx) => (
          <FeatureRow
            key={feature.title}
            feature={feature}
            index={idx}
            onOpenLightbox={setLightbox}
          />
        ))}
      </section>

      {/* Arquitectura y Seguridad en paleta cálida Gargantua (sin tarjetas pesadas) */}
      <section className="mt-12 pt-10">
        <SectionHeading
          title="Arquitectura del sistema"
          subtitle={project.architectureSubtitle}
          className="mb-12"
        />

        {/* 4 pilares de arquitectura con líneas estelares doradas */}
        <div className="grid gap-10 md:grid-cols-2 lg:gap-x-14 lg:gap-y-12">
          {project.architecture.map((card, idx) => {
            const Icon = getArchitectureIcon(card.tag);
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: idx * 0.06 }}
                className="group relative pl-6"
              >
                {/* Haz vertical dorado naciendo desde el centro de la estrella ✦ */}
                <span
                  aria-hidden="true"
                  className="absolute top-[6.5px] bottom-1 left-0 w-px bg-gradient-to-b from-[#ffe2b3]/90 via-[#f29b38]/45 to-transparent transition-all duration-300 group-hover:from-white group-hover:via-[#ffb85c]/75"
                />
                <svg
                  aria-hidden="true"
                  width="13"
                  height="13"
                  viewBox="0 0 20 20"
                  className="absolute top-0 -left-[6px] overflow-visible drop-shadow-[0_0_9px_rgba(242,155,56,0.95)] transition-transform duration-200 group-hover:scale-125"
                >
                  <path
                    d="M 10 1 C 10 7.4 12.6 10 19 10 C 12.6 10 10 12.6 10 19 C 10 12.6 7.4 10 1 10 C 7.4 10 10 7.4 10 1 Z"
                    fill="#ffe8c4"
                  />
                </svg>

                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#f29b38]/40 bg-[#1a0d04]/70 text-[#ffd494] shadow-[0_0_16px_rgba(242,155,56,0.22)] backdrop-blur-sm transition-colors group-hover:border-[#ffe0ad]/70 group-hover:text-white">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#ffcf8b]">
                    0{idx + 1} · {card.tag}
                  </span>
                </div>

                <h3 className="mt-3.5 font-display text-xl font-semibold tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] sm:text-2xl">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#efe4d6]/85 drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
                  {card.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Bloque en palabras simples: qué resuelve, protege y previene en la práctica */}
        {project.securityProtections && project.securityProtections.length > 0 && (
          <div className="mt-16 pt-12">
            {/* Línea cálida estilo horizonte de sucesos */}
            <div
              aria-hidden="true"
              className="mx-auto mb-12 h-px w-full max-w-3xl bg-gradient-to-r from-transparent via-[#f29b38]/65 to-transparent shadow-[0_0_18px_rgba(242,155,56,0.5)]"
            />

            <div className="mx-auto mb-11 max-w-2xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#f29b38]/40 bg-[#1a0d04]/75 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#ffd494] shadow-[0_0_20px_rgba(242,155,56,0.2)] backdrop-blur-sm">
                <ShieldCheck className="h-3.5 w-3.5 text-[#ffb85c]" />
                <span>Explicado sin tecnicismos</span>
              </div>
              <h3 className="mt-4 bg-gradient-to-t from-[#f29b38] via-[#ffe0ad] to-white bg-clip-text py-0.5 font-display text-2xl font-bold tracking-tight text-transparent sm:text-3xl">
                Qué resuelve y qué previene en la práctica
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#e8dccb]/85 drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
                Más allá de las siglas técnicas, cada decisión de arquitectura y seguridad existe para evitar un problema concreto en la operación diaria.
              </p>
            </div>

            <div className="grid gap-x-9 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
              {project.securityProtections.map((item, idx) => (
                <motion.div
                  key={item.prevents}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="group relative flex flex-col pt-5"
                >
                  {/* Borde superior luminoso dorado que se desvanece */}
                  <span
                    aria-hidden="true"
                    className="absolute top-0 right-0 left-0 h-px bg-gradient-to-r from-[#ffe0ad]/85 via-[#f29b38]/45 to-transparent transition-opacity group-hover:from-white group-hover:via-[#ffb85c]/80"
                  />

                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#f29b38]/45 bg-[#1b0d04]/80 text-[#ffcf8b] shadow-[0_0_14px_rgba(242,155,56,0.28)]">
                      <ShieldCheck className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#ffb85c]/90">
                      {item.badge ?? "Previene"} · 0{idx + 1}
                    </span>
                  </div>

                  <h4 className="mt-3 font-display text-lg font-semibold leading-snug tracking-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
                    {item.prevents}
                  </h4>

                  <p className="mt-2 flex-1 text-[14px] leading-relaxed text-[#efe4d6]/85 drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
                    {item.description}
                  </p>

                  <div className="mt-4">
                    <span className="inline-block rounded-full border border-[#f29b38]/30 bg-[#160a03]/70 px-3 py-1 font-mono text-[10.5px] text-[#ffd9a0]/90 backdrop-blur-sm">
                      {item.mechanism}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Diferenciales técnicos: filas editoriales de ancho completo en plata estelar y violeta cósmico */}
      {project.highlights && project.highlights.length > 0 && (
        <section className="mt-16 pt-10">
          <SectionHeading
            title="Diferenciales técnicos destacados"
            className="mb-10"
          />

          <div className="relative">
            {project.highlights.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group relative grid items-start gap-4 py-8 transition-colors duration-300 hover:bg-gradient-to-r hover:from-[#c4b5fd]/[0.06] hover:via-[#93c5fd]/[0.04] hover:to-transparent md:grid-cols-12 md:items-center md:gap-8 md:px-4 md:py-9"
              >
                {/* Separador superior luminoso que se desvanece en ambos extremos */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 left-0 h-px bg-gradient-to-r from-transparent via-[#c4b5fd]/40 to-transparent transition-opacity duration-300 group-hover:via-[#e0d7ff]/75"
                />

                {/* Numeral editorial gigante + destello orbital */}
                <div className="flex items-center gap-3.5 md:col-span-2">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full bg-[#d8ccff] shadow-[0_0_12px_rgba(196,181,253,0.95)] transition-transform duration-300 group-hover:scale-150 group-hover:bg-white"
                  />
                  <span className="bg-gradient-to-b from-white via-[#dfd6ff] to-[#8ba4ff]/45 bg-clip-text font-display text-4xl leading-none font-bold tracking-tighter text-transparent sm:text-5xl">
                    0{idx + 1}
                  </span>
                </div>

                {/* Título técnico destacado */}
                <div className="md:col-span-4">
                  <h3 className="font-display text-xl leading-snug font-semibold tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] transition-colors duration-200 group-hover:text-[#eee8ff] sm:text-2xl">
                    {item.title}
                  </h3>
                </div>

                {/* Explicación de ingeniería a la derecha */}
                <div className="md:col-span-6">
                  <p className="text-[15px] leading-relaxed text-[#e3e7f7]/88 drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
                    {item.description}
                  </p>
                </div>

                {/* Cierre inferior solo en el último ítem */}
                {idx === project.highlights!.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 bottom-0 left-0 h-px bg-gradient-to-r from-transparent via-[#c4b5fd]/35 to-transparent"
                  />
                )}
              </motion.div>
            ))}
          </div>
        </section>
      )}

        </div>
      </div>

      {/* Botón Volver sticky: acompaña toda la página y frena limpio justo arriba del footer */}
      <div className="pointer-events-none sticky bottom-5 z-40 -mt-[76px] flex h-[76px] items-center justify-center sm:bottom-6">
        <Link
          href="/#proyectos"
          aria-label="Volver a proyectos"
          className="pointer-events-auto group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#d8ebff] via-[#b4d6ff] to-[#d8ebff] p-1.5 pr-5 text-[#050b1c] ring-1 ring-white/70 shadow-[0_0_30px_rgba(126,178,255,0.58),0_14px_34px_rgba(2,5,18,0.88)] transition-all duration-200 hover:-translate-y-0.5 hover:from-white hover:via-[#e6f2ff] hover:to-white hover:shadow-[0_0_42px_rgba(169,206,255,0.82),0_16px_38px_rgba(2,5,18,0.92)]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#060e24] text-[#dcecff] transition-transform duration-200 group-hover:-translate-x-0.5">
            <ArrowLeft className="h-4 w-4" />
          </span>
          <span className="font-display text-sm font-bold tracking-tight">
            Volver a proyectos
          </span>
        </Link>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            data-no-blackhole-warp="true"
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
