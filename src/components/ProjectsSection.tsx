"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Layers, Play } from "lucide-react";
import { PROJECTS, type Project, type ProjectCategory } from "@/data/portfolio";

const CATEGORIES: Array<"Todos" | ProjectCategory> = [
  "Todos",
  "Enterprise",
  "SaaS",
  "Desktop",
  "Web",
];

function FeaturedProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const primaryExternal = project.links.find(
    (l) => l.kind === "live" || l.kind === "demo"
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="cosmic-card group flex flex-col overflow-hidden rounded-2xl"
    >
      <Link
        href={`/proyectos/${project.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-[var(--line)] bg-[#060b1c]"
      >
        <img
          src={project.coverImage}
          alt={project.title}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050a18]/90 via-[#050a18]/15 to-transparent" />
        <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
          <span className="rounded-full border border-white/15 bg-[#050a18]/80 px-3 py-1 font-mono text-[11px] text-[var(--accent-bright)] backdrop-blur-md">
            {project.category}
          </span>
          {project.badge && (
            <span className="hidden rounded-full border border-white/10 bg-[#050a18]/75 px-3 py-1 font-mono text-[11px] text-[var(--muted)] backdrop-blur-md sm:inline-block">
              {project.badge}
            </span>
          )}
        </div>
        <div className="absolute right-3.5 bottom-3.5 flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-[#050a18]/85 p-1.5 backdrop-blur-md">
          <img
            src={project.logo}
            alt={`Logo ${project.title}`}
            className="h-full w-full object-contain"
          />
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <p className="font-mono text-xs text-[var(--muted)]">{project.client}</p>
        <Link
          href={`/proyectos/${project.slug}`}
          className="mt-1.5 inline-flex items-start justify-between gap-3 text-left"
        >
          <h3 className="font-display text-2xl leading-tight font-semibold tracking-tight text-[var(--text)] transition-colors group-hover:text-[var(--accent-bright)]">
            {project.title}
          </h3>
          <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-[var(--muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-bright)]" />
        </Link>

        <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
          {project.summary}
        </p>

        {project.kpis && project.kpis.length > 0 && (
          <div className="mt-5 grid grid-cols-2 gap-2.5 border-y border-[var(--line)] py-3.5">
            {project.kpis.slice(0, 2).map((kpi) => (
              <div key={kpi.label}>
                <div className="font-mono text-sm font-medium text-[var(--accent-bright)]">
                  {kpi.value}
                </div>
                <div className="text-xs text-[var(--muted)]">{kpi.label}</div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[var(--line)] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-[var(--muted)]"
            >
              {tech}
            </span>
          ))}
          {project.stack.length > 6 && (
            <span className="rounded-md px-2 py-1 font-mono text-[11px] text-[var(--muted)]">
              +{project.stack.length - 6}
            </span>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
          <Link
            href={`/proyectos/${project.slug}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line-strong)] bg-[var(--accent)]/10 px-4 py-2 text-xs font-semibold text-[var(--accent-bright)] transition-colors hover:bg-[var(--accent)]/20"
          >
            Ver caso de estudio
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          {primaryExternal && (
            <a
              href={primaryExternal.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-4 py-2 text-xs font-medium text-[var(--muted)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--text)]"
            >
              {primaryExternal.kind === "demo" ? (
                <Play className="h-3 w-3" />
              ) : (
                <ExternalLink className="h-3 w-3" />
              )}
              {primaryExternal.label}
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<"Todos" | ProjectCategory>(
    "Todos"
  );

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const filteredProjects =
    activeCategory === "Todos"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="proyectos"
      className="mx-auto w-[min(90%,74rem)] scroll-mt-24 py-16 md:py-24"
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
            01 · Trabajo seleccionado
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text)] md:text-5xl">
            Proyectos destacados
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[var(--muted)]">
          Sistemas en producción, plataformas corporativas y productos propios.
          Cada proyecto abre su caso técnico completo con capturas y arquitectura.
        </p>
      </div>

      {/* Top 4 destacados */}
      <div className="mt-10 grid gap-7 md:grid-cols-2">
        {featuredProjects.map((project, index) => (
          <FeaturedProjectCard
            key={project.slug}
            project={project}
            index={index}
          />
        ))}
      </div>

      {/* Catálogo completo filtrable */}
      <div className="mt-20 border-t border-[var(--line)] pt-14">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <Layers className="h-5 w-5 text-[var(--accent)]" />
            <h3 className="font-display text-2xl font-semibold tracking-tight text-[var(--text)]">
              Todos los proyectos ({filteredProjects.length})
            </h3>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filtrar proyectos por categoría"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`cursor-pointer rounded-full border px-4 py-1.5 font-mono text-xs transition-all ${
                    active
                      ? "border-[var(--accent)] bg-[var(--accent)]/20 text-[var(--accent-bright)]"
                      : "border-[var(--line)] bg-white/[0.02] text-[var(--muted)] hover:border-[var(--line-strong)] hover:text-[var(--text)]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => {
            const demoLink = project.links.find((l) => l.kind === "demo");
            const liveLink = project.links.find((l) => l.kind === "live");

            return (
              <div
                key={project.slug}
                className="cosmic-card group flex flex-col justify-between rounded-xl p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg border border-[var(--line)] bg-[#060b1c]/80 p-1.5">
                      <img
                        src={project.logo}
                        alt={project.title}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <span className="font-mono text-[11px] text-[var(--muted)]">
                      {project.category}
                    </span>
                  </div>

                  <Link
                    href={`/proyectos/${project.slug}`}
                    className="mt-4 block"
                  >
                    <h4 className="font-display text-xl leading-snug font-semibold tracking-tight text-[var(--text)] transition-colors group-hover:text-[var(--accent-bright)]">
                      {project.title}
                    </h4>
                  </Link>
                  <p className="mt-1 font-mono text-[11px] text-[var(--accent)]/85">
                    {project.client}
                  </p>
                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[var(--muted)]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-5 border-t border-[var(--line)] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[var(--line)] px-2 py-0.5 font-mono text-[10px] text-[var(--muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <Link
                      href={`/proyectos/${project.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-bright)] hover:underline"
                    >
                      Ver detalles
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>

                    {demoLink ? (
                      <a
                        href={demoLink.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 font-mono text-[10px] text-emerald-300 transition-colors hover:bg-emerald-400/20"
                      >
                        <Play className="h-2.5 w-2.5" />
                        Demo
                      </a>
                    ) : liveLink ? (
                      <a
                        href={liveLink.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-[var(--line-strong)] bg-[var(--accent)]/10 px-2.5 py-1 font-mono text-[10px] text-[var(--accent-bright)] transition-colors hover:bg-[var(--accent)]/20"
                      >
                        <ExternalLink className="h-2.5 w-2.5" />
                        En vivo
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
