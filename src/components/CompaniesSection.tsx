"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { COMPANIES, getProjectBySlug } from "@/data/portfolio";
import { MeteorShowerBackdrop } from "@/components/MeteorShowerBackdrop";

function formatProjectChipLabel(title: string) {
  const parts = title.split("—");
  if (parts.length > 1) {
    return parts[1].trim();
  }
  return title.trim();
}

function MeteorIcon() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="relative z-10 shrink-0 text-[#98c2ff] transition-all duration-300 group-hover/btn:-translate-x-0.5 group-hover/btn:translate-y-0.5 group-hover/btn:text-white group-hover/btn:drop-shadow-[0_0_8px_rgba(194,224,255,0.9)]"
    >
      <path d="M21 3l-5 9h5l-6.891 7.086a6.5 6.5 0 1 1 -8.855 -9.506l7.746 -6.58l-1 5l9 -5z" />
      <circle cx="9.5" cy="14.5" r="2.5" fill="currentColor" fillOpacity="0.22" />
    </svg>
  );
}

export function CompaniesSection() {
  return (
    <div
      id="empresas"
      data-meteor-section="true"
      className="relative w-full scroll-mt-20 bg-[#02040a]"
      style={{ clipPath: "inset(0)" }}
    >
      {/* Lluvia de Meteoros nocturna (fixed y recortada limpiamente a esta sección) */}
      <MeteorShowerBackdrop />

      <section className="relative z-10 mx-auto w-[min(92%,76rem)] py-20 md:py-28">
        {/* Cabecera centrada con el mismo estilo de estrellas fugaces que Proyectos */}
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
              Empresas que confían en mi trabajo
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

          <p className="mx-auto mt-3.5 max-w-xl text-center text-sm leading-relaxed text-[#e6effa]/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] sm:text-base">
            Software diseñado a medida para operación diaria en retail
            mayorista, producción agroindustrial y logística.
          </p>
        </div>

        {/* Una empresa por fila a ancho completo: logo grande a un costado + info del otro, alternados */}
        <div className="mt-12 flex flex-col">
          {COMPANIES.map((company, idx) => {
            const logoOnLeft = idx % 2 === 1;
            const isLast = idx === COMPANIES.length - 1;

            return (
              <div key={company.id} className="relative">
                <motion.article
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5 }}
                  className="group grid items-center gap-10 py-12 sm:py-16 md:grid-cols-12 md:gap-12 lg:gap-16"
                >
                  {/* Columna de información (7 columnas en desktop) */}
                  <div
                    className={`relative pl-6 md:col-span-7 md:pl-8 ${
                      logoOnLeft ? "md:order-2" : "md:order-1"
                    }`}
                  >
                    {/* Sombra ambiental invisible detrás del texto para lectura impecable sin caja */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-x-8 -inset-y-6 -z-10 rounded-full opacity-75 blur-2xl"
                      style={{
                        background:
                          "radial-gradient(ellipse at center, rgba(2, 5, 14, 0.72) 0%, rgba(2, 5, 14, 0.32) 55%, transparent 80%)",
                      }}
                    />

                    {/* Tallo vertical luminoso estelar con estrella ✦ */}
                    <span
                      aria-hidden="true"
                      className="absolute top-[7px] bottom-1 left-0 w-px bg-gradient-to-b from-[#e0f2fe]/95 via-[#7eb2ff]/55 to-transparent transition-all duration-300 group-hover:from-white group-hover:via-[#bae6fd]/90"
                    />
                    <svg
                      aria-hidden="true"
                      width="14"
                      height="14"
                      viewBox="0 0 20 20"
                      className="absolute top-0 -left-[6.5px] overflow-visible drop-shadow-[0_0_10px_rgba(169,206,255,0.95)] transition-transform duration-200 group-hover:scale-125"
                    >
                      <path
                        d="M 10 1 C 10 7.4 12.6 10 19 10 C 12.6 10 10 12.6 10 19 C 10 12.6 7.4 10 1 10 C 7.4 10 10 7.4 10 1 Z"
                        fill="#f5f9ff"
                      />
                    </svg>

                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#98c2ff] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
                      {company.sector}
                    </p>

                    <h3 className="mt-2.5 font-display text-2xl leading-tight font-bold tracking-tight text-white drop-shadow-[0_3px_16px_rgba(0,0,0,0.95)] sm:text-3xl lg:text-4xl">
                      {company.name}
                    </h3>

                    <p className="mt-4 text-[15px] leading-relaxed text-[#dce6f7]/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] sm:text-base lg:text-[17px]">
                      {company.description}
                    </p>

                    {/* Proyectos vinculados */}
                    <div className="mt-7">
                      <p className="mb-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#bae6fd]/80 drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
                        Proyectos desarrollados
                      </p>
                      <div className="flex flex-wrap gap-2.5">
                        {company.projectSlugs.map((slug) => {
                          const proj = getProjectBySlug(slug);
                          if (!proj) return null;
                          return (
                            <Link
                              key={slug}
                              href={`/proyectos/${slug}`}
                              className="group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-[#7eb2ff]/45 bg-gradient-to-r from-[#0a1936]/90 via-[#071228]/88 to-[#0e2348]/86 px-4 py-2 font-display text-[13px] font-medium text-[#eef6ff] shadow-[0_6px_20px_rgba(2,8,24,0.6),inset_0_1px_0_rgba(220,236,255,0.22)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#dcecff]/90 hover:from-[#132d5e]/95 hover:via-[#0d2044]/92 hover:to-[#183970]/92 hover:text-white hover:shadow-[0_8px_26px_rgba(56,130,246,0.34),0_0_20px_rgba(126,178,255,0.38),inset_0_1px_0_rgba(255,255,255,0.45)]"
                            >
                              {/* Destello fugaz que cruza la píldora al hacer hover */}
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-y-0 -left-full w-2/3 -skew-x-24 bg-gradient-to-r from-transparent via-[#dcecff]/25 to-transparent transition-transform duration-700 ease-out group-hover/btn:translate-x-[320%]"
                              />
                              <MeteorIcon />
                              <span className="relative z-10 tracking-tight">
                                {formatProjectChipLabel(proj.title)}
                              </span>
                              <ArrowUpRight className="relative z-10 h-3.5 w-3.5 text-[#98c2ff] transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 group-hover/btn:text-white" />
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Columna del logo gigante flotando libre sobre la lluvia de meteoros (5 columnas) */}
                  <div
                    className={`relative flex items-center justify-center py-4 md:col-span-5 ${
                      logoOnLeft ? "md:order-1" : "md:order-2"
                    }`}
                  >
                    {/* Halo estelar sutil detrás del logo */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute h-44 w-64 rounded-full opacity-45 blur-3xl transition-opacity duration-300 group-hover:opacity-75"
                      style={{
                        background:
                          "radial-gradient(ellipse at center, rgba(126, 178, 255, 0.24) 0%, rgba(56, 118, 224, 0.08) 55%, transparent 80%)",
                      }}
                    />
                    <img
                      src={`${company.logo}?v=2`}
                      alt={company.name}
                      className="relative z-10 h-28 w-auto max-w-[260px] object-contain drop-shadow-[0_10px_32px_rgba(0,0,0,0.92)] transition-transform duration-300 group-hover:scale-[1.04] sm:h-32 sm:max-w-[300px] lg:h-36 lg:max-w-[340px]"
                    />
                  </div>
                </motion.article>

                {/* Separador sutil entre empresas */}
                {!isLast && (
                  <div
                    aria-hidden="true"
                    className="mx-auto flex w-full items-center justify-center gap-3 opacity-60"
                  >
                    <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#7eb2ff]/35 to-[#dcecff]/55" />
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 20 20"
                      className="shrink-0 overflow-visible"
                    >
                      <path
                        d="M 10 1 C 10 7.4 12.6 10 19 10 C 12.6 10 10 12.6 10 19 C 10 12.6 7.4 10 1 10 C 7.4 10 10 7.4 10 1 Z"
                        fill="#f5f9ff"
                      />
                    </svg>
                    <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#7eb2ff]/35 to-[#dcecff]/55" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Línea luminosa inferior de salida */}
      <div
        aria-hidden="true"
        className="relative z-20 h-px w-full bg-gradient-to-r from-transparent via-[#7eb2ff]/60 to-transparent shadow-[0_0_20px_1px_rgba(126,178,255,0.42)]"
      />
    </div>
  );
}
