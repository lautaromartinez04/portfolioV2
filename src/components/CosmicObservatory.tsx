"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Eye, EyeOff, Sparkles, X } from "lucide-react";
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
  techTag: string;
  description: string;
  interactionHint: string;
  sectionAttr: Record<string, string>;
}

const PHENOMENA: PhenomenonMeta[] = [
  {
    id: "eclipse",
    shortLabel: "Eclipse Solar",
    title: "Eclipse Solar Total",
    techTag: "WebGL GPU · Corona volumétrica & Anillo de Diamante",
    description:
      "Ocurre cuando la Luna se interpone exactamente frente al Sol, bloqueando su disco brillante y dejando ver la corona de plasma solar y el destello del anillo de diamante en los bordes.",
    interactionHint:
      "Mové el mouse por la pantalla para desplazar la Luna y provocar la totalidad.",
    sectionAttr: { "data-eclipse-section": "true" },
  },
  {
    id: "meteoros",
    shortLabel: "Lluvia de Meteoros",
    title: "Lluvia de Meteoros Nocturna",
    techTag: "Canvas2D · 3 capas de profundidad & Bólidos",
    description:
      "Partículas de polvo y roca desprendidas de cometas que ingresan a la atmósfera terrestre a decenas de kilómetros por segundo, ionizando el aire en estelas luminosas y bólidos con chispas incandescentes.",
    interactionHint:
      "Mové el mouse para notar el paralaje del cielo y desviar levemente el punto radiante.",
    sectionAttr: { "data-meteor-section": "true" },
  },
  {
    id: "tormenta",
    shortLabel: "Tormenta Solar",
    title: "Tormenta Solar y Eyección de Masa Coronal",
    techTag: "WebGL GPU · Protuberancias dinámicas & Superficie 3D",
    description:
      "En el borde del Sol, gigantescos arcos magnéticos elevan plasma incandescente que fluye de un polo a otro (lluvia coronal) hasta romperse y lanzar oleadas de materia solar (CME) hacia el espacio.",
    interactionHint:
      "Observá cómo cada protuberancia nace, fluye y se rompe en distintos puntos del horizonte solar.",
    sectionAttr: { "data-solar-section": "true" },
  },
  {
    id: "galaxia",
    shortLabel: "Galaxia Espiral",
    title: "Galaxia Espiral en Perspectiva 3D",
    techTag: "WebGL GPU · Proyección oblicua & Brazos logarítmicos",
    description:
      "Un sistema de cientos de miles de millones de estrellas orbitando un núcleo luminoso denso, con brazos espirales cargados de gas ionizado, regiones de formación estelar y carriles oscuros de polvo cósmico.",
    interactionHint:
      "Mové el mouse para inclinar suavemente la cámara sobre el plano del disco galáctico.",
    sectionAttr: { "data-galaxy-section": "true" },
  },
  {
    id: "pulsar",
    shortLabel: "Estrella de Neutrones",
    title: "Estrella de Neutrones / Púlsar",
    techTag: "WebGL GPU · Campo dipolar exacto & Chorros polares",
    description:
      "El núcleo ultracompacto que queda tras la explosión de una supernova: concentra más masa que el Sol en apenas ~20 km de diámetro, gira a gran velocidad y dispara chorros relativistas por sus polos magnéticos.",
    interactionHint:
      "Mové el mouse para inclinar el eje magnético del púlsar en tiempo real.",
    sectionAttr: { "data-pulsar-section": "true" },
  },
  {
    id: "agujero",
    shortLabel: "Agujero Negro",
    title: "Agujero Negro Relativista (Gargantua)",
    techTag: "WebGL GPU · Raymarching de geodésicas de Schwarzschild",
    description:
      "Una región del espacio-tiempo cuya gravedad curva la luz a su alrededor: el disco de acreción detrás del agujero negro se dobla formando los arcos superior e inferior alrededor del horizonte de sucesos.",
    interactionHint:
      "Dejá el mouse quieto 10 segundos para que el horizonte de sucesos atrape el cursor en órbita.",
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

  useEffect(() => {
    if (!activeId) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveId(null);
        setCleanView(false);
      } else if (e.key === "ArrowRight") {
        setActiveId((cur) => {
          if (!cur) return null;
          const idx = PHENOMENA.findIndex((p) => p.id === cur);
          return PHENOMENA[(idx + 1) % PHENOMENA.length].id;
        });
      } else if (e.key === "ArrowLeft") {
        setActiveId((cur) => {
          if (!cur) return null;
          const idx = PHENOMENA.findIndex((p) => p.id === cur);
          return PHENOMENA[(idx - 1 + PHENOMENA.length) % PHENOMENA.length].id;
        });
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

  const activeMeta = activeId
    ? PHENOMENA.find((p) => p.id === activeId) ?? null
    : null;

  return (
    <>
      {/* Barra inferior finita para abrir cualquier fenómeno en pantalla completa */}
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

      {/* Visor a pantalla completa (portal al body para evitar el clip-path del Footer y quedar debajo del CosmicCursor z-[58]) */}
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
            {/* Fenómeno a pantalla completa sin nada en el centro */}
            <div key={activeMeta.id} className="absolute inset-0">
              {renderBackdrop(activeMeta.id)}
            </div>

            {/* Controles superiores (se ocultan por completo en Vista limpia) */}
            {!cleanView ? (
              <div
                data-no-blackhole-warp="true"
                className="pointer-events-none fixed inset-x-0 top-0 z-20 flex flex-wrap items-center justify-between gap-3 p-4 sm:p-6"
              >
                <div className="pointer-events-auto flex flex-wrap items-center gap-1.5 rounded-full border border-white/15 bg-[#040917]/72 p-1.5 backdrop-blur-xl">
                  {PHENOMENA.map((item) => {
                    const isCurrent = item.id === activeMeta.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveId(item.id)}
                        className={`cursor-pointer rounded-full px-3 py-1 font-display text-xs font-medium transition-all ${
                          isCurrent
                            ? "bg-[#dcecff] text-[#050b1c] shadow-[0_0_16px_rgba(194,224,255,0.55)]"
                            : "text-[#cbd8ee] hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        {item.shortLabel}
                      </button>
                    );
                  })}
                </div>

                <div className="pointer-events-auto flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCleanView(true)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-[#040917]/75 px-4 py-2 font-mono text-xs text-[#dcecff] backdrop-blur-xl transition-all hover:border-[#dcecff]/80 hover:text-white"
                  >
                    <EyeOff className="h-3.5 w-3.5" />
                    Ocultar info
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveId(null);
                      setCleanView(false);
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-[#040917]/75 px-4 py-2 font-mono text-xs text-white backdrop-blur-xl transition-all hover:border-white hover:bg-white hover:text-[#050b1c]"
                  >
                    <X className="h-3.5 w-3.5" />
                    Cerrar
                  </button>
                </div>
              </div>
            ) : (
              <div
                data-no-blackhole-warp="true"
                className="fixed top-4 right-4 z-20 flex items-center gap-2 opacity-40 transition-opacity duration-300 hover:opacity-100 sm:top-6 sm:right-6"
              >
                <button
                  type="button"
                  onClick={() => setCleanView(false)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-[#040917]/70 px-3.5 py-1.5 font-mono text-[11px] text-[#dcecff] backdrop-blur-md hover:border-white hover:text-white"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Mostrar info
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveId(null);
                    setCleanView(false);
                  }}
                  aria-label="Cerrar visor"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#040917]/70 text-white backdrop-blur-md hover:border-white hover:bg-white hover:text-[#050b1c]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            {/* Ficha explicativa compacta abajo a la izquierda (sin tapar el centro) */}
            {!cleanView && (
              <div
                data-no-blackhole-warp="true"
                className="pointer-events-auto fixed bottom-5 left-5 z-20 max-w-md rounded-3xl border border-[#7eb2ff]/25 bg-[#040917]/72 p-5 shadow-[0_16px_45px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:bottom-7 sm:left-7 sm:p-6"
              >
                <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#98c2ff]">
                  {activeMeta.techTag}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                  {activeMeta.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#dce6f7]/90 sm:text-sm">
                  {activeMeta.description}
                </p>
                <p className="mt-3 border-t border-white/10 pt-2.5 font-mono text-[11px] text-[#bae6fd]/85">
                  ✦ {activeMeta.interactionHint}
                </p>
              </div>
            )}
          </div>,
          document.body
        )}
    </>
  );
}
