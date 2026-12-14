"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, Eye, EyeOff, Sparkles, X } from "lucide-react";
import { EclipseBackdrop } from "@/components/EclipseBackdrop";
import { MeteorShowerBackdrop } from "@/components/MeteorShowerBackdrop";
import { SolarStormBackdrop } from "@/components/SolarStormBackdrop";
import { SpiralGalaxyBackdrop } from "@/components/SpiralGalaxyBackdrop";
import { PulsarBackdrop } from "@/components/PulsarBackdrop";
import { BlackHoleBackdrop } from "@/components/BlackHoleBackdrop";

type PhenomenonId =
  | "eclipse"
  | "meteoros"
  | "tormenta"
  | "galaxia"
  | "pulsar"
  | "agujero";

interface PhenomenonMeta {
  id: PhenomenonId;
  shortLabel: string;
  title: string;
  classification: string;
  description: string;
  interactionHint: string;
  sectionAttr: Record<string, string>;
}

const PHENOMENA: PhenomenonMeta[] = [
  {
    id: "eclipse",
    shortLabel: "Eclipse Solar",
    title: "Eclipse Solar Total",
    classification: "Alineación astronómica · Corona solar",
    description:
      "La Luna se interpone exactamente frente al Sol, ocultando su disco y revelando la corona de plasma y el destello del anillo de diamante.",
    interactionHint: "Mové el mouse para desplazar la Luna y provocar la totalidad.",
    sectionAttr: { "data-eclipse-section": "true" },
  },
  {
    id: "meteoros",
    shortLabel: "Lluvia de Meteoros",
    title: "Lluvia de Meteoros",
    classification: "Atmósfera terrestre · Estelas y bólidos",
    description:
      "Fragmentos de polvo cometario que ingresan a la atmósfera a gran velocidad, encendiéndose en estelas ionizadas y bólidos con chispas.",
    interactionHint: "Mové el mouse para explorar el cielo con paralaje.",
    sectionAttr: { "data-meteor-section": "true" },
  },
  {
    id: "tormenta",
    shortLabel: "Tormenta Solar",
    title: "Tormenta Solar y CME",
    classification: "Actividad solar · Protuberancias magnéticas",
    description:
      "Arcos magnéticos gigantes elevan plasma incandescente sobre el horizonte solar: fluye de un polo a otro y erupciona hacia el espacio.",
    interactionHint: "Observá cómo cada arco nace, fluye y se rompe sobre el limbo.",
    sectionAttr: { "data-solar-section": "true" },
  },
  {
    id: "galaxia",
    shortLabel: "Galaxia Espiral",
    title: "Galaxia Espiral",
    classification: "Espacio profundo · Disco galáctico",
    description:
      "Cientos de miles de millones de estrellas orbitando un núcleo luminoso, con brazos espirales de gas ionizado y carriles oscuros de polvo.",
    interactionHint: "Mové el mouse para inclinar suavemente la perspectiva.",
    sectionAttr: { "data-galaxy-section": "true" },
  },
  {
    id: "pulsar",
    shortLabel: "Estrella de Neutrones",
    title: "Estrella de Neutrones",
    classification: "Remanente de supernova · Púlsar",
    description:
      "Núcleo ultradenso que gira a enorme velocidad disparando dos chorros relativistas por sus polos y un campo magnético dipolar.",
    interactionHint: "Mové el mouse para inclinar el eje magnético en vivo.",
    sectionAttr: { "data-pulsar-section": "true" },
  },
  {
    id: "agujero",
    shortLabel: "Agujero Negro",
    title: "Agujero Negro (Gargantua)",
    classification: "Relatividad general · Horizonte de sucesos",
    description:
      "Su gravedad extrema curva la luz del disco de acreción detrás suyo, dibujando los arcos luminosos alrededor del horizonte de sucesos.",
    interactionHint: "Dejá el mouse quieto 10s para que entre en órbita gravitacional.",
    sectionAttr: { "data-blackhole-section": "true" },
  },
];

function renderBackdrop(id: PhenomenonId) {
  switch (id) {
    case "eclipse":
      return <EclipseBackdrop />;
    case "meteoros":
      return <MeteorShowerBackdrop />;
    case "tormenta":
      return <SolarStormBackdrop />;
    case "galaxia":
      return <SpiralGalaxyBackdrop />;
    case "pulsar":
      return <PulsarBackdrop />;
    case "agujero":
      return <BlackHoleBackdrop />;
  }
}

export function CosmicObservatoryStrip() {
  const [activeId, setActiveId] = useState<PhenomenonId | null>(null);
  const [cleanView, setCleanView] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const stepPhenomenon = (delta: number) => {
    setActiveId((cur) => {
      if (!cur) return null;
      const idx = PHENOMENA.findIndex((p) => p.id === cur);
      return PHENOMENA[(idx + delta + PHENOMENA.length) % PHENOMENA.length].id;
    });
  };

  useEffect(() => {
    if (!activeId) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveId(null);
        setCleanView(false);
      } else if (e.key === "ArrowRight") {
        stepPhenomenon(1);
      } else if (e.key === "ArrowLeft") {
        stepPhenomenon(-1);
      } else if (e.key.toLowerCase() === "h") {
        setCleanView((v) => !v);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeId]);

  const activeIndex = activeId
    ? PHENOMENA.findIndex((p) => p.id === activeId)
    : -1;
  const activeMeta = activeIndex >= 0 ? PHENOMENA[activeIndex] : null;

  return (
    <>
      {/* Barra inferior finita para explorar cada fondo sin nada adelante */}
      <div className="relative z-10 border-t border-white/10 bg-[#02050f]/82 backdrop-blur-md">
        <div className="mx-auto flex w-[min(92%,76rem)] flex-col items-center justify-between gap-3 py-3.5 lg:flex-row">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#98c2ff]/90">
            <Sparkles className="h-3.5 w-3.5 text-[#dcecff]" />
            <span>Observatorio cósmico</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
            {PHENOMENA.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setCleanView(false);
                  setActiveId(item.id);
                }}
                className="cursor-pointer rounded-full border border-[#7eb2ff]/28 bg-[#071229]/80 px-3 py-1 font-display text-[11.5px] font-medium text-[#dcecff] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#dcecff]/85 hover:bg-[#112650]/90 hover:text-white hover:shadow-[0_0_16px_rgba(126,178,255,0.35)]"
              >
                {item.shortLabel}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Visor a pantalla completa (sin cajas pesadas, tipografía flotante abierta y controles minimalistas) */}
      {mounted &&
        activeMeta &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeMeta.title}
            {...activeMeta.sectionAttr}
            className="fixed inset-0 z-[55] overflow-hidden bg-[#02040a]"
          >
            {/* Fenómeno puro ocupando 100% de la pantalla */}
            <div key={activeMeta.id} className="absolute inset-0">
              {renderBackdrop(activeMeta.id)}
            </div>

            {/* Controles superiores minimalistas (arriba a la derecha, consistentes con los botones redondos del sitio) */}
            <div
              data-no-blackhole-warp="true"
              className={`fixed top-5 right-5 z-20 flex items-center gap-2.5 transition-opacity duration-300 sm:top-7 sm:right-7 ${
                cleanView ? "opacity-30 hover:opacity-100" : "opacity-100"
              }`}
            >
              <button
                type="button"
                onClick={() => setCleanView((v) => !v)}
                aria-label={cleanView ? "Mostrar información" : "Ocultar interfaz"}
                title={cleanView ? "Mostrar información (H)" : "Ver sin nada adelante (H)"}
                className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[#7eb2ff]/35 bg-[#050c1e]/68 px-4 font-display text-xs font-medium text-[#dcecff] shadow-[0_8px_28px_rgba(0,0,0,0.5)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-[#dcecff]/85 hover:bg-[#0c1d40]/85 hover:text-white hover:shadow-[0_0_22px_rgba(126,178,255,0.35)]"
              >
                {cleanView ? (
                  <>
                    <Eye className="h-3.5 w-3.5" />
                    <span>Ver info</span>
                  </>
                ) : (
                  <>
                    <EyeOff className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Vista limpia</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveId(null);
                  setCleanView(false);
                }}
                aria-label="Cerrar observatorio"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#dcecff]/55 bg-[#071530]/75 text-white shadow-[0_8px_28px_rgba(0,0,0,0.55),0_0_20px_rgba(126,178,255,0.28)] backdrop-blur-xl transition-all duration-200 hover:scale-105 hover:border-white hover:bg-[#dcecff] hover:text-[#050b1c]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Info flotante abierta (SIN card ni bordes, mismo lenguaje de estrella ✦ + tallo vertical) */}
            <div
              data-no-blackhole-warp="true"
              className={`fixed bottom-24 left-6 z-20 max-w-md transition-all duration-300 sm:bottom-24 sm:left-10 ${
                cleanView
                  ? "pointer-events-none translate-y-3 opacity-0"
                  : "pointer-events-auto translate-y-0 opacity-100"
              }`}
            >
              <div className="relative pl-5 sm:pl-6">
                {/* Sombra ambiental invisible detrás del texto (cero caja) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-8 -inset-y-6 -z-10 rounded-full opacity-80 blur-2xl"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, rgba(2, 4, 12, 0.85) 0%, rgba(2, 4, 12, 0.42) 55%, transparent 82%)",
                  }}
                />

                {/* Tallo vertical con estrella ✦ */}
                <span
                  aria-hidden="true"
                  className="absolute top-[7px] bottom-1 left-0 w-px bg-gradient-to-b from-white via-[#7eb2ff]/65 to-transparent"
                />
                <svg
                  aria-hidden="true"
                  width="13"
                  height="13"
                  viewBox="0 0 20 20"
                  className="absolute top-0 -left-[6px] overflow-visible drop-shadow-[0_0_10px_rgba(194,224,255,0.95)]"
                >
                  <path
                    d="M 10 1 C 10 7.4 12.6 10 19 10 C 12.6 10 10 12.6 10 19 C 10 12.6 7.4 10 1 10 C 7.4 10 10 7.4 10 1 Z"
                    fill="#f5f9ff"
                  />
                </svg>

                <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#98c2ff] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
                  {activeMeta.classification}
                </p>

                <h3 className="mt-1.5 bg-gradient-to-b from-white via-[#eef5ff] to-[#a9ceff] bg-clip-text font-display text-2xl font-bold tracking-tight text-transparent drop-shadow-[0_3px_16px_rgba(0,0,0,0.95)] sm:text-3xl">
                  {activeMeta.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#e6effa]/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.98)] sm:text-[15px]">
                  {activeMeta.description}
                </p>

                <p className="mt-3 font-mono text-[11px] text-[#bae6fd]/85 drop-shadow-[0_2px_10px_rgba(0,0,0,0.98)]">
                  ✦ {activeMeta.interactionHint}
                </p>
              </div>
            </div>

            {/* Dock inferior flotante y ultra limpio para cambiar entre los 6 fenómenos */}
            <div
              data-no-blackhole-warp="true"
              className={`fixed inset-x-0 bottom-5 z-20 flex justify-center px-4 transition-all duration-300 sm:bottom-6 ${
                cleanView
                  ? "pointer-events-none translate-y-4 opacity-0"
                  : "pointer-events-auto translate-y-0 opacity-100"
              }`}
            >
              <div className="flex max-w-full items-center gap-1.5 rounded-full border border-[#7eb2ff]/28 bg-[#040917]/68 p-1.5 shadow-[0_12px_36px_rgba(0,0,0,0.6)] backdrop-blur-xl">
                <button
                  type="button"
                  onClick={() => stepPhenomenon(-1)}
                  aria-label="Fenómeno anterior"
                  className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#98c2ff] transition-colors hover:bg-white/10 hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                <div className="flex items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {PHENOMENA.map((item) => {
                    const isCurrent = item.id === activeMeta.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveId(item.id)}
                        className={`shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 font-display text-xs font-medium transition-all duration-200 ${
                          isCurrent
                            ? "bg-gradient-to-r from-[#eef6ff] via-[#dcecff] to-[#bdd8ff] text-[#050b1c] shadow-[0_0_20px_rgba(169,206,255,0.55)]"
                            : "text-[#cbd8ee]/85 hover:bg-white/8 hover:text-white"
                        }`}
                      >
                        {item.shortLabel}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => stepPhenomenon(1)}
                  aria-label="Siguiente fenómeno"
                  className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#98c2ff] transition-colors hover:bg-white/10 hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
