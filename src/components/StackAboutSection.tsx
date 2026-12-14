"use client";

import { motion } from "framer-motion";
import { Code2, Cpu, Database, MapPin, GraduationCap, Smartphone } from "lucide-react";
import { PROFILE, SKILL_GROUPS } from "@/data/portfolio";
import { SolarStormBackdrop } from "@/components/SolarStormBackdrop";
import { SpiralGalaxyBackdrop } from "@/components/SpiralGalaxyBackdrop";

const GROUP_ICONS = [Smartphone, Code2, Database, Cpu];

export function StackAboutSection() {
  return (
    <>
      <div
        id="stack"
        data-solar-section="true"
        className="relative w-full scroll-mt-20 bg-[#040308]"
        style={{ clipPath: "inset(0)" }}
      >
        {/* Tormenta Solar dinámica con protuberancias vivas y eyecciones CME (WebGL GPU) */}
        <SolarStormBackdrop />

        <section className="relative z-10 mx-auto w-[min(92%,76rem)] py-20 md:py-28">
          {/* Cabecera centrada con el mismo estilo de estrellas fugaces que Proyectos y Empresas */}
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
                Stack tecnológico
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

            <p className="mx-auto mt-3.5 max-w-xl text-center text-sm leading-relaxed text-[#f4ebe2]/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] sm:text-base">
              Tecnologías que utilizo a diario para llevar ideas desde la base
              de datos hasta producción en web, móvil y escritorio.
            </p>
          </div>

          {/* 4 categorías abiertas sobre la tormenta solar (sin cards opacas, con tallo solar y píldoras redondas) */}
          <div className="mt-14 grid gap-12 md:grid-cols-2 lg:gap-x-16 lg:gap-y-14">
            {SKILL_GROUPS.map((group, idx) => {
              const Icon = GROUP_ICONS[idx] ?? Code2;
              return (
                <motion.div
                  key={group.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="group relative pl-6 md:pl-7"
                >
                  {/* Sombra ambiental invisible detrás del texto para lectura nítida sin caja */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-x-6 -inset-y-5 -z-10 rounded-full opacity-70 blur-2xl"
                    style={{
                      background:
                        "radial-gradient(ellipse at center, rgba(6, 3, 2, 0.72) 0%, rgba(6, 3, 2, 0.3) 58%, transparent 82%)",
                    }}
                  />

                  {/* Tallo vertical solar con estrella ✦ */}
                  <span
                    aria-hidden="true"
                    className="absolute top-[7px] bottom-1 left-0 w-px bg-gradient-to-b from-[#ffe29e]/95 via-[#fb923c]/55 to-transparent transition-all duration-300 group-hover:from-white group-hover:via-[#fdba74]/90"
                  />
                  <svg
                    aria-hidden="true"
                    width="13"
                    height="13"
                    viewBox="0 0 20 20"
                    className="absolute top-0 -left-[6px] overflow-visible drop-shadow-[0_0_9px_rgba(251,146,60,0.95)] transition-transform duration-200 group-hover:scale-125"
                  >
                    <path
                      d="M 10 1 C 10 7.4 12.6 10 19 10 C 12.6 10 10 12.6 10 19 C 10 12.6 7.4 10 1 10 C 7.4 10 10 7.4 10 1 Z"
                      fill="#fff8e7"
                    />
                  </svg>

                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#fb923c]/40 bg-[#180a04]/80 text-[#ffe29e] shadow-[0_0_18px_rgba(251,146,60,0.22)] backdrop-blur-md transition-colors duration-300 group-hover:border-[#ffe29e]/80 group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] sm:text-2xl">
                        {group.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#f2dfcc]/85 drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] sm:text-sm">
                        {group.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#fb923c]/35 bg-[#140804]/78 px-3.5 py-1.5 font-mono text-xs text-[#fff4e6]/95 shadow-[0_4px_14px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ffe29e]/90 hover:bg-[#2a1206]/90 hover:text-white hover:shadow-[0_0_18px_rgba(251,146,60,0.38)]"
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

        {/* Línea luminosa inferior de salida */}
        <div
          aria-hidden="true"
          className="relative z-20 h-px w-full bg-gradient-to-r from-transparent via-[#fb923c]/60 to-transparent shadow-[0_0_20px_1px_rgba(251,146,60,0.42)]"
        />
      </div>

      <div
        id="sobre-mi"
        data-galaxy-section="true"
        className="relative w-full scroll-mt-20 bg-[#02030a]"
        style={{ clipPath: "inset(0)" }}
      >
        {/* Galaxia espiral 3D inclinada rosa-violeta-azul (WebGL GPU) */}
        <SpiralGalaxyBackdrop />

        <section className="relative z-10 mx-auto w-[min(92%,76rem)] py-20 md:py-28">
          {/* Cabecera centrada con el mismo estilo de estrellas fugaces que Proyectos, Empresas y Stack */}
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
                Sobre mí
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
          </div>

          {/* Contenido abierto sobre la galaxia inclinada */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="mt-14 grid items-start gap-12 md:grid-cols-12 md:gap-14"
          >
            {/* Columna izquierda: identidad, formación, ubicación y métricas */}
            <div className="relative pl-6 md:col-span-5 md:pl-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-6 -inset-y-5 -z-10 rounded-full opacity-75 blur-2xl"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(4, 3, 14, 0.78) 0%, rgba(4, 3, 14, 0.34) 58%, transparent 82%)",
                }}
              />

              {/* Tallo luminoso rosa-violeta-azul con estrella ✦ */}
              <span
                aria-hidden="true"
                className="absolute top-[7px] bottom-1 left-0 w-px bg-gradient-to-b from-[#fbcfe8]/95 via-[#a78bfa]/65 to-transparent"
              />
              <svg
                aria-hidden="true"
                width="13"
                height="13"
                viewBox="0 0 20 20"
                className="absolute top-0 -left-[6px] overflow-visible drop-shadow-[0_0_9px_rgba(244,114,182,0.95)]"
              >
                <path
                  d="M 10 1 C 10 7.4 12.6 10 19 10 C 12.6 10 10 12.6 10 19 C 10 12.6 7.4 10 1 10 C 7.4 10 10 7.4 10 1 Z"
                  fill="#fdf2f8"
                />
              </svg>

              <p className="font-display text-2xl font-bold tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] sm:text-3xl">
                {PROFILE.name}
              </p>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.18em] text-[#f9a8d4] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
                {PROFILE.role}
              </p>

              <div className="mt-6 space-y-2.5 text-sm text-[#e6e9f8]/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
                <p className="flex items-center gap-2.5">
                  <GraduationCap className="h-4 w-4 shrink-0 text-[#c4b5fd]" />
                  <span>{PROFILE.degree}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[#93c5fd]" />
                  <span>{PROFILE.location}</span>
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-white/12 pt-6">
                {PROFILE.highlights.map((item, i) => (
                  <div
                    key={item.label}
                    className={i === 2 ? "col-span-2" : ""}
                  >
                    <p className="bg-gradient-to-r from-white via-[#fbcfe8] to-[#93c5fd] bg-clip-text font-display text-2xl font-bold tracking-tight text-transparent drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                      {item.value}
                    </p>
                    <p className="mt-0.5 text-xs text-[#dce4f7]/80 drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Columna derecha: historia y enfoque */}
            <div className="relative space-y-6 md:col-span-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-8 -inset-y-6 -z-10 rounded-full opacity-75 blur-2xl"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(4, 3, 14, 0.78) 0%, rgba(4, 3, 14, 0.36) 58%, transparent 82%)",
                }}
              />
              {PROFILE.about.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-base leading-relaxed text-[#f2f5ff]/92 drop-shadow-[0_2px_12px_rgba(0,0,0,0.98)] sm:text-lg md:leading-[1.8]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Línea luminosa inferior de salida hacia el Footer */}
        <div
          aria-hidden="true"
          className="relative z-20 h-px w-full bg-gradient-to-r from-transparent via-[#c084fc]/60 to-transparent shadow-[0_0_20px_1px_rgba(192,132,252,0.42)]"
        />
      </div>
    </>
  );
}
