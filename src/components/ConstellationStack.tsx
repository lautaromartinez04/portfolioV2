"use client";

import { useEffect, useRef, useState } from "react";

interface StarNode {
  id: string;
  bayer: string;
  label: string;
  zone: "Web" | "Mobile" | "Desktop" | "Backend" | "Datos" | "Workflow";
  x: number;
  y: number;
  size: number;
  major?: boolean;
  labelPos: "top" | "bottom" | "left" | "right";
  labelAnchor?: "start" | "middle" | "end";
  phase: number;
}

const W = 760;
const H = 520;

const round2 = (n: number) => Math.round(n * 100) / 100;

// Constelación amplia y espaciada sobre un lienzo abierto (760×520)
const STARS: StarNode[] = [
  // ── CORONA SUPERIOR: WORKFLOW & SERVER
  { id: "git", bayer: "α", label: "Git", zone: "Workflow", x: 314, y: 68, size: 4.8, major: true, labelPos: "top", phase: 1.2 },
  { id: "github", bayer: "β", label: "GitHub", zone: "Workflow", x: 444, y: 46, size: 4.9, major: true, labelPos: "top", phase: 2.0 },
  { id: "docker", bayer: "γ", label: "Docker", zone: "Backend", x: 574, y: 70, size: 4.6, major: true, labelPos: "top", phase: 2.6 },
  { id: "coolify", bayer: "δ", label: "Coolify", zone: "Backend", x: 694, y: 50, size: 4.4, major: true, labelPos: "top", labelAnchor: "end", phase: 1.8 },
  { id: "linux", bayer: "ε", label: "Linux", zone: "Backend", x: 716, y: 152, size: 4.5, major: true, labelPos: "bottom", labelAnchor: "end", phase: 3.3 },

  // ── ALA IZQUIERDA: WEB & FRONTEND
  { id: "tailwind", bayer: "ζ", label: "Tailwind", zone: "Web", x: 204, y: 54, size: 3.5, labelPos: "top", phase: 2.3 },
  { id: "css", bayer: "η", label: "CSS", zone: "Web", x: 118, y: 98, size: 3.7, labelPos: "top", phase: 1.5 },
  { id: "bootstrap", bayer: "θ", label: "Bootstrap", zone: "Web", x: 44, y: 156, size: 3.5, labelPos: "bottom", labelAnchor: "start", phase: 2.1 },
  { id: "html", bayer: "ι", label: "HTML", zone: "Web", x: 78, y: 232, size: 3.7, labelPos: "bottom", labelAnchor: "start", phase: 0.9 },
  { id: "js", bayer: "κ", label: "JavaScript", zone: "Web", x: 178, y: 212, size: 4.1, labelPos: "bottom", phase: 3.0 },
  { id: "ts", bayer: "λ", label: "TypeScript", zone: "Web", x: 256, y: 154, size: 4.3, labelPos: "top", phase: 3.7 },
  { id: "nextjs", bayer: "μ", label: "Next.js", zone: "Web", x: 374, y: 162, size: 4.6, major: true, labelPos: "right", phase: 4.2 },
  { id: "react", bayer: "ν", label: "React", zone: "Web", x: 284, y: 264, size: 5.6, major: true, labelPos: "top", phase: 0.2 },

  // ── RAMA INFERIOR-IZQUIERDA: MOBILE
  { id: "rn", bayer: "ξ", label: "React Native", zone: "Mobile", x: 166, y: 332, size: 4.8, major: true, labelPos: "left", phase: 1.4 },
  { id: "expo", bayer: "ο", label: "Expo", zone: "Mobile", x: 102, y: 406, size: 4.3, labelPos: "left", phase: 2.9 },
  { id: "android", bayer: "π", label: "Android", zone: "Mobile", x: 46, y: 482, size: 3.8, labelPos: "bottom", labelAnchor: "start", phase: 4.0 },
  { id: "ios", bayer: "ρ", label: "iOS", zone: "Mobile", x: 146, y: 488, size: 3.8, labelPos: "bottom", phase: 4.6 },
  { id: "firebase", bayer: "σ", label: "Firebase", zone: "Mobile", x: 228, y: 452, size: 3.7, labelPos: "bottom", phase: 5.1 },

  // ── CENTRO-ABAJO: DESKTOP & OFFLINE-FIRST
  { id: "electron", bayer: "τ", label: "Electron", zone: "Desktop", x: 314, y: 382, size: 4.1, labelPos: "left", phase: 3.8 },
  { id: "sqlite", bayer: "υ", label: "SQLite", zone: "Datos", x: 396, y: 472, size: 3.7, labelPos: "bottom", phase: 4.5 },

  // ── ALA DERECHA: BACKEND, IA, TIEMPO REAL & BASES DE DATOS
  { id: "python", bayer: "φ", label: "Python", zone: "Backend", x: 526, y: 174, size: 5.1, major: true, labelPos: "left", phase: 0.7 },
  { id: "claude", bayer: "δ₂", label: "Claude AI", zone: "Backend", x: 632, y: 162, size: 4.3, major: true, labelPos: "top", phase: 2.8 },
  { id: "fastapi", bayer: "χ", label: "FastAPI", zone: "Backend", x: 468, y: 268, size: 5.6, major: true, labelPos: "top", phase: 1.5 },
  { id: "ws", bayer: "ψ", label: "WebSockets", zone: "Backend", x: 676, y: 246, size: 3.9, labelPos: "bottom", labelAnchor: "end", phase: 4.1 },
  { id: "sqlserver", bayer: "ω", label: "SQL Server", zone: "Datos", x: 498, y: 386, size: 4.2, labelPos: "left", phase: 2.9 },
  { id: "mysql", bayer: "α₂", label: "MySQL", zone: "Datos", x: 566, y: 480, size: 3.8, labelPos: "bottom", phase: 3.5 },
  { id: "postgres", bayer: "β₂", label: "PostgreSQL", zone: "Datos", x: 616, y: 344, size: 4.2, labelPos: "top", labelAnchor: "end", phase: 5.0 },
  { id: "supabase", bayer: "γ₂", label: "Supabase", zone: "Datos", x: 708, y: 436, size: 3.8, labelPos: "bottom", labelAnchor: "end", phase: 0.6 },
];

// Conexiones limpias y abiertas (sin telaraña amontonada)
const EDGES: readonly (readonly [string, string])[] = [
  // Workflow & Server
  ["git", "github"],
  ["github", "docker"],
  ["docker", "coolify"],
  ["coolify", "linux"],
  ["git", "react"],
  ["git", "nextjs"],
  ["github", "nextjs"],
  ["github", "python"],

  // Web & Frontend
  ["tailwind", "css"],
  ["bootstrap", "css"],
  ["css", "html"],
  ["html", "js"],
  ["js", "ts"],
  ["ts", "react"],
  ["ts", "nextjs"],
  ["react", "nextjs"],

  // Mobile (Expo directo a Android, iOS y Firebase)
  ["react", "rn"],
  ["rn", "expo"],
  ["expo", "android"],
  ["expo", "ios"],
  ["expo", "firebase"],

  // Desktop & Local DB
  ["react", "electron"],
  ["electron", "sqlite"],

  // Backend, IA & Realtime
  ["react", "fastapi"],
  ["fastapi", "python"],
  ["python", "claude"],
  ["fastapi", "claude"],
  ["python", "docker"],
  ["fastapi", "ws"],

  // Datos & Cloud
  ["fastapi", "sqlite"],
  ["fastapi", "sqlserver"],
  ["fastapi", "mysql"],
  ["fastapi", "postgres"],
  ["postgres", "supabase"],
];

const DUST_STARS = [
  { x: 266, y: 36, r: 1.1 },
  { x: 506, y: 108, r: 1.1 },
  { x: 632, y: 158, r: 1.2 },
  { x: 46, y: 294, r: 1.1 },
  { x: 416, y: 218, r: 1.0 },
  { x: 576, y: 264, r: 1.1 },
  { x: 264, y: 422, r: 1.1 },
  { x: 454, y: 438, r: 1.0 },
  { x: 724, y: 324, r: 1.2 },
  { x: 356, y: 318, r: 1.0 },
];

const STARS_BY_ID = new Map(STARS.map((s) => [s.id, s]));

const ADJACENCY = new Map<string, Set<string>>();
for (const s of STARS) ADJACENCY.set(s.id, new Set());
for (const [a, b] of EDGES) {
  ADJACENCY.get(a)?.add(b);
  ADJACENCY.get(b)?.add(a);
}

export function ConstellationStack() {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [time, setTime] = useState(0);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [cursorSvg, setCursorSvg] = useState<{ x: number; y: number } | null>(
    null
  );

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      setTime((now - start) * 0.001);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const nodesMap = new Map<string, StarNode & { cx: number; cy: number }>();
  const positioned = STARS.map((s) => {
    const cx = round2(s.x + Math.sin(time * 0.6 + s.phase) * 1.2);
    const cy = round2(s.y + Math.cos(time * 0.5 + s.phase * 1.2) * 1.2);
    const entry = { ...s, cx, cy };
    nodesMap.set(s.id, entry);
    return entry;
  });

  const pickClosestStar = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    const x = round2(((clientX - rect.left) / rect.width) * W);
    const y = round2(((clientY - rect.top) / rect.height) * H);
    setCursorSvg({ x, y });

    let closestId: string | null = null;
    let closestDist = 58;

    for (const s of STARS) {
      const dist = Math.hypot(s.x - x, s.y - y);
      if (dist < closestDist) {
        closestDist = dist;
        closestId = s.id;
      }
    }

    return closestId;
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.pointerType === "touch") return;
    setActiveId(pickClosestStar(e.clientX, e.clientY));
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    const hit = pickClosestStar(e.clientX, e.clientY);
    setActiveId((prev) =>
      prev === hit && e.pointerType === "touch" ? null : hit
    );
  };

  const handlePointerLeave = () => {
    setCursorSvg(null);
    setActiveId(null);
  };

  const activeStar = activeId ? nodesMap.get(activeId) ?? null : null;
  const neighbors = activeId
    ? ADJACENCY.get(activeId) ?? new Set<string>()
    : null;

  const relatedLabels =
    neighbors && neighbors.size > 0
      ? Array.from(neighbors)
          .map((id) => STARS_BY_ID.get(id)?.label)
          .filter(Boolean)
          .join(" · ")
      : null;

  return (
    <div
      className="relative mx-auto w-full select-none"
      aria-label="Constelación interactiva de tecnologías"
    >
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerDown}
        onPointerLeave={handlePointerLeave}
        className="relative block h-auto w-full cursor-crosshair overflow-visible touch-manipulation"
        role="img"
        aria-label="Mapa estelar de tecnologías de Lautaro Martínez"
      >
        <defs>
          <radialGradient id="starHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#dcecff" stopOpacity="0.92" />
            <stop offset="38%" stopColor="#7eb2ff" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#7eb2ff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="starHaloActive" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="36%" stopColor="#9ec8ff" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#5b9cff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="cursorGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#a9ceff" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#5b9cff" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Halo suave del cursor */}
        {cursorSvg && (
          <circle
            cx={cursorSvg.x}
            cy={cursorSvg.y}
            r={58}
            fill="url(#cursorGlow)"
            className="pointer-events-none"
          />
        )}

        {/* Línea magnética del puntero a la estrella enfocada */}
        {cursorSvg && activeStar && (
          <line
            x1={cursorSvg.x}
            y1={cursorSvg.y}
            x2={activeStar.cx}
            y2={activeStar.cy}
            stroke="#c2dcff"
            strokeWidth="0.85"
            strokeOpacity="0.35"
            strokeDasharray="3 5"
            className="pointer-events-none"
          />
        )}

        {/* Estrellitas tenues de acompañamiento */}
        {DUST_STARS.map((d, idx) => {
          const twinkle = round2(
            0.2 + 0.34 * Math.abs(Math.sin(time * 0.8 + idx * 1.8))
          );
          return (
            <circle
              key={idx}
              cx={d.x}
              cy={d.y}
              r={d.r}
              fill="#c2dcff"
              opacity={twinkle}
              className="pointer-events-none"
            />
          );
        })}

        {/* Conexiones */}
        {EDGES.map(([fromId, toId]) => {
          const a = nodesMap.get(fromId);
          const b = nodesMap.get(toId);
          if (!a || !b) return null;

          const isConnected =
            activeId !== null && (fromId === activeId || toId === activeId);
          const isDimmed = activeId !== null && !isConnected;
          const isWorkflow =
            (fromId === "git" || fromId === "github") &&
            toId !== "github" &&
            toId !== "docker";

          return (
            <line
              key={`${fromId}-${toId}`}
              x1={a.cx}
              y1={a.cy}
              x2={b.cx}
              y2={b.cy}
              stroke={isConnected ? "#dcecff" : "#7eb2ff"}
              strokeWidth={isConnected ? 1.75 : 0.95}
              strokeDasharray={isWorkflow && !isConnected ? "4 5" : undefined}
              strokeOpacity={
                isConnected ? 0.94 : isDimmed ? 0.08 : isWorkflow ? 0.24 : 0.34
              }
              className="pointer-events-none"
              style={{
                transition:
                  "stroke-opacity 180ms ease, stroke-width 180ms ease",
              }}
            />
          );
        })}

        {/* Estrellas */}
        {positioned.map((star) => {
          const isActive = activeId === star.id;
          const isNeighbor = neighbors?.has(star.id) ?? false;
          const isLit = isActive || isNeighbor;
          const isDimmed = activeId !== null && !isLit;

          const pulse = 1 + Math.sin(time * 1.45 + star.phase) * 0.1;
          const r = round2(
            star.size * (isActive ? 1.44 : isNeighbor ? 1.18 : pulse)
          );
          const haloR = round2(r * (isActive ? 5.8 : star.major ? 4.4 : 3.4));
          const flare = round2(r * (isActive ? 4.0 : star.major ? 2.7 : 1.9));

          const labelOffset =
            star.labelPos === "top"
              ? {
                  dx: 0,
                  dy: round2(-(r + 13)),
                  anchor: star.labelAnchor ?? ("middle" as const),
                }
              : star.labelPos === "bottom"
              ? {
                  dx: 0,
                  dy: round2(r + 20),
                  anchor: star.labelAnchor ?? ("middle" as const),
                }
              : star.labelPos === "left"
              ? {
                  dx: round2(-(r + 13)),
                  dy: 4,
                  anchor: star.labelAnchor ?? ("end" as const),
                }
              : {
                  dx: round2(r + 13),
                  dy: 4,
                  anchor: star.labelAnchor ?? ("start" as const),
                };

          return (
            <g
              key={star.id}
              className="pointer-events-none"
              style={{
                opacity: isDimmed ? 0.24 : 1,
                transition: "opacity 180ms ease",
              }}
            >
              <circle
                cx={star.cx}
                cy={star.cy}
                r={haloR}
                fill={isActive ? "url(#starHaloActive)" : "url(#starHalo)"}
              />

              <path
                d={`M ${round2(star.cx - flare)} ${star.cy} L ${round2(star.cx + flare)} ${star.cy} M ${star.cx} ${round2(star.cy - flare)} L ${star.cx} ${round2(star.cy + flare)}`}
                stroke={isActive ? "#ffffff" : "#c2dcff"}
                strokeWidth={isActive ? 1.3 : 0.8}
                strokeOpacity={isActive ? 0.95 : star.major ? 0.65 : 0.4}
              />

              {isActive && (
                <circle
                  cx={star.cx}
                  cy={star.cy}
                  r={round2(r + 9)}
                  fill="none"
                  stroke="#c2dcff"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                  opacity="0.9"
                />
              )}

              <circle
                cx={star.cx}
                cy={star.cy}
                r={r}
                fill={
                  isActive
                    ? "#ffffff"
                    : isLit || star.major
                    ? "#e8f3ff"
                    : "#9ec4ff"
                }
              />

              <text
                x={round2(star.cx + labelOffset.dx)}
                y={round2(star.cy + labelOffset.dy)}
                textAnchor={labelOffset.anchor}
                fill={
                  isActive
                    ? "#ffffff"
                    : isNeighbor
                    ? "#d9ebff"
                    : star.major
                    ? "#cfe4ff"
                    : "#92b2e2"
                }
                fontSize={isActive ? "14" : star.major ? "13" : "12"}
                fontFamily="var(--font-mono), monospace"
                fontWeight={isActive || star.major ? "500" : "400"}
                letterSpacing="0.02em"
                style={{
                  textShadow: "0 2px 10px rgba(3, 5, 16, 0.96)",
                  transition: "fill 180ms ease",
                }}
              >
                {star.label}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Pie astronómico */}
      <div className="mt-2 flex items-center justify-between gap-3 border-t border-[var(--line)] pt-3 font-mono text-[11px] text-[var(--muted)]">
        <span className="truncate">
          {activeStar ? (
            <>
              <span className="text-[var(--accent-bright)]">
                {activeStar.bayer} · {activeStar.label}
              </span>{" "}
              <span className="text-[var(--accent)]">[{activeStar.zone}]</span>
              {relatedLabels ? ` — ${relatedLabels}` : ""}
            </>
          ) : (
            <>
              <span className="text-[var(--accent)]">CONSTELACIÓN · STACK</span>{" "}
              — pasá el cursor o tocá una estrella
            </>
          )}
        </span>
        <span className="hidden shrink-0 text-[10px] tracking-widest opacity-75 sm:inline">
          32°25&apos;S · 63°14&apos;W
        </span>
      </div>
    </div>
  );
}
