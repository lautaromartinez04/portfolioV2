"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type Project, type ProjectCategory } from "@/data/portfolio";
import { EclipseBackdrop } from "@/components/EclipseBackdrop";

const CATEGORIES: Array<"Todos" | ProjectCategory> = [
  "Todos",
  "Enterprise",
  "SaaS",
  "Desktop",
  "Web",
];

function ProjectWindowItem({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const isFeatured = project.featured;
  const visibleStack = project.stack.slice(0, 5);
  const remainingStack = Math.max(0, project.stack.length - visibleStack.length);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25) }}
      className="group"
    >
      <Link href={`/proyectos/${project.slug}`} className="block">
        {/* Ventana visual limpia del proyecto */}
        <div
          className={`relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#050918] transition-all duration-300 ${
            isFeatured
              ? "ring-1 ring-[#98c2ff]/45 shadow-[0_0_34px_rgba(126,178,255,0.2),0_18px_40px_rgba(2,5,18,0.65)] group-hover:ring-[#d8ebff]/80 group-hover:shadow-[0_0_46px_rgba(169,206,255,0.34),0_20px_44px_rgba(2,5,18,0.75)]"
              : "ring-1 ring-white/12 shadow-[0_14px_34px_rgba(2,5,18,0.55)] group-hover:ring-[#98c2ff]/50 group-hover:shadow-[0_0_32px_rgba(126,178,255,0.2),0_18px_40px_rgba(2,5,18,0.68)]"
          }`}
        >
          {/* Destello sutil superior en proyectos destacados */}
          {isFeatured && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 z-20 h-px bg-gradient-to-r from-transparent via-[#e6f2ff] to-transparent opacity-90 shadow-[0_0_14px_rgba(169,206,255,0.95)]"
            />
          )}

          <img
            src={project.coverImage}
            alt={project.title}
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />

          {/* Viñeta muy suave solo en bordes superior/inferior para legibilidad de badges */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040714]/70 via-transparent to-[#040714]/35" />

          {/* Logo + marca discreta de destacado arriba a la izquierda */}
          <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-lg border border-white/15 bg-[#050a18]/85 p-1.5 backdrop-blur-md">
              <img
                src={project.logo}
                alt={`Logo ${project.title}`}
                className="h-full w-full object-contain"
              />
            </div>

            {isFeatured && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#c2dcff]/45 bg-[#06112b]/85 px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#e6f2ff] shadow-[0_0_18px_rgba(126,178,255,0.35)] backdrop-blur-md">
                <svg
                  aria-hidden="true"
                  width="10"
                  height="10"
                  viewBox="0 0 20 20"
                  className="shrink-0 drop-shadow-[0_0_6px_rgba(194,224,255,0.95)]"
                >
                  <path
                    d="M 10 1 C 10 7.4 12.6 10 19 10 C 12.6 10 10 12.6 10 19 C 10 12.6 7.4 10 1 10 C 7.4 10 10 7.4 10 1 Z"
                    fill="#f0f7ff"
                  />
                </svg>
                Destacado
              </span>
            )}
          </div>

          {/* Botón visual de apertura arriba a la derecha */}
          <span
            aria-hidden="true"
            className={`absolute top-3.5 right-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200 ${
              isFeatured
                ? "border-[#c2dcff]/45 bg-[#06112b]/80 text-[#dcecff] group-hover:scale-105 group-hover:border-white group-hover:bg-[#dcecff] group-hover:text-[#050b1c]"
                : "border-white/15 bg-[#050a18]/75 text-[#c2dcff] group-hover:scale-105 group-hover:border-[#c2dcff]/70 group-hover:bg-[#dcecff] group-hover:text-[#050b1c]"
            }`}
          >
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>

          {/* KPI principal flotante discreto abajo a la izquierda si existe */}
          {project.kpis && project.kpis.length > 0 && (
            <div className="absolute bottom-3 left-3.5 z-10 flex items-center gap-2 rounded-full border border-white/12 bg-[#040917]/80 px-3 py-1 backdrop-blur-md">
              <span className="font-mono text-xs font-semibold text-[#dcecff]">
                {project.kpis[0].value}
              </span>
              <span className="font-mono text-[10.5px] text-[var(--muted)]">
                {project.kpis[0].label}
              </span>
            </div>
          )}
        </div>

        {/* Info abierta sobre el espacio (sin card cerrada debajo) */}
        <div className="relative mt-5 pl-5">
          {/* Línea vertical luminosa + estrella ✦ en proyectos destacados */}
          <span
            aria-hidden="true"
            className={`absolute bottom-1 left-0 w-px transition-all duration-300 ${
              isFeatured
                ? "top-[6.5px] bg-gradient-to-b from-[#dcecff]/90 via-[#7eb2ff]/45 to-transparent group-hover:from-white group-hover:via-[#a9ceff]/80"
                : "top-1 bg-gradient-to-b from-[#7eb2ff]/45 via-[#7eb2ff]/18 to-transparent group-hover:from-[#dcecff]/80"
            }`}
          />
          {isFeatured ? (
            <svg
              aria-hidden="true"
              width="13"
              height="13"
              viewBox="0 0 20 20"
              className="absolute top-0 -left-[6px] overflow-visible drop-shadow-[0_0_8px_rgba(169,206,255,0.95)] transition-transform duration-200 group-hover:scale-125"
            >
              <path
                d="M 10 1 C 10 7.4 12.6 10 19 10 C 12.6 10 10 12.6 10 19 C 10 12.6 7.4 10 1 10 C 7.4 10 10 7.4 10 1 Z"
                fill="#eef6ff"
              />
            </svg>
          ) : (
            <span
              aria-hidden="true"
              className="absolute top-[5px] -left-[2.5px] h-[6px] w-[6px] rounded-full bg-[#7eb2ff]/70 shadow-[0_0_8px_rgba(126,178,255,0.65)] transition-all duration-200 group-hover:scale-125 group-hover:bg-[#dcecff]"
            />
          )}

          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[11px] uppercase tracking-[0.16em]">
            <span className="text-[var(--accent)]">{project.category}</span>
            <span className="text-[var(--line-strong)]">·</span>
            <span className="text-[var(--muted)]">{project.client}</span>
          </div>

          <h3 className="mt-1.5 font-display text-xl leading-snug font-bold tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] transition-colors duration-200 group-hover:text-[#dcecff] sm:text-2xl">
            {project.title}
          </h3>

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#dce6f7]/85 drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
            {project.summary}
          </p>

          <p className="mt-3 font-mono text-[11px] leading-relaxed text-[#a8c6f0]/85 drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
            {visibleStack.join("  ·  ")}
            {remainingStack > 0 ? `  ·  +${remainingStack}` : ""}
          </p>
        </div>
      </Link>
    </motion.article>
  );
}

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<"Todos" | ProjectCategory>(
    "Todos"
  );

  // Ordena manteniendo los destacados primero dentro del catálogo unificado
  const filteredProjects = (
    activeCategory === "Todos"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory)
  )
    .slice()
    .sort((a, b) => Number(b.featured) - Number(a.featured));

  return (
    <div
      id="proyectos"
      data-eclipse-section="true"
      className="relative w-full scroll-mt-20 bg-[#020309]"
      style={{ clipPath: "inset(0)" }}
    >
      {/* Línea luminosa superior que separa la nebulosa del eclipse */}
      <div
        aria-hidden="true"
        className="relative z-20 h-px w-full bg-gradient-to-r from-transparent via-[#c2dcff]/80 to-transparent shadow-[0_0_24px_2px_rgba(126,178,255,0.62)]"
      />

      {/* Eclipse interactivo sincronizado al mouse (WebGL GPU, siempre fixed y recortado por clip-path) */}
      <EclipseBackdrop />

      <section className="relative z-10 mx-auto w-[min(92%,76rem)] py-20 md:py-28">
        {/* Cabecera centrada con estrellas fugaces simétricas */}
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

            <h2 className="bg-gradient-to-b from-white via-[#eef5ff] to-[#98c2ff] bg-clip-text py-0.5 text-center font-display text-3xl font-bold tracking-tight text-transparent sm:text-4xl lg:text-5xl">
              Proyectos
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

          <p className="mx-auto mt-3.5 max-w-xl text-center text-sm leading-relaxed text-[#dce6f7]/85 drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] sm:text-base">
            Sistemas en producción, plataformas corporativas y productos propios.
            Elegí cualquiera para abrir su recorrido visual y arquitectura.
          </p>

          {/* Filtros por categoría */}
          <div
            className="mt-7 flex flex-wrap items-center justify-center gap-2.5"
            role="tablist"
            aria-label="Filtrar proyectos por categoría"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              const count =
                cat === "Todos"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === cat).length;

              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 font-display text-xs font-semibold tracking-tight transition-all duration-200 ${
                    active
                      ? "bg-gradient-to-r from-[#dcecff] via-[#b4d6ff] to-[#dcecff] text-[#050b1c] ring-1 ring-white/80 shadow-[0_0_22px_rgba(126,178,255,0.55)]"
                      : "border border-[#7eb2ff]/35 bg-[#081024]/75 text-[#dcecff]/85 backdrop-blur-md hover:-translate-y-0.5 hover:border-[#c2dcff]/70 hover:text-white"
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`font-mono text-[10px] ${
                      active ? "text-[#0a1d44]/75" : "text-[var(--accent)]/80"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Grilla unificada de ventanas visuales (todos los proyectos, con distinción sutil en destacados) */}
        <div className="mt-12 grid gap-x-9 gap-y-14 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectWindowItem
                key={project.slug}
                project={project}
                index={index}
              />
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Línea luminosa inferior de salida */}
      <div
        aria-hidden="true"
        className="relative z-20 h-px w-full bg-gradient-to-r from-transparent via-[#c2dcff]/65 to-transparent shadow-[0_0_20px_1px_rgba(126,178,255,0.48)]"
      />
    </div>
  );
}
