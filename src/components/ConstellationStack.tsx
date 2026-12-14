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

/** Traza una estrella celeste de 4 puntas afinadas con curvas cúbicas */
function buildStarPath(outerR: number, waistRatio = 0.2): string {
  const o = round2(outerR);
  const k = round2(outerR * waistRatio);
  return `M 0 ${-o} C 0 ${-k} ${k} 0 ${o} 0 C ${k} 0 0 ${k} 0 ${o} C 0 ${k} ${-k} 0 ${-o} 0 C ${-k} 0 0 ${-k} 0 ${-o} Z`;
}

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

// Orden de llegada por oleadas: primero estrellas principales (major) desde el núcleo,
// después las ramificaciones expandiéndose nivel por nivel (BFS), y una vez que
// aterrizan TODAS, las conexiones se encienden en cascada desde la más principal a la menos
const FLIGHT_DUR = 0.54;

const { LAUNCH_TIMES, EDGE_SCHEDULES } = (() => {
  const depthById = new Map<string, number>();
  const primarySeeds = STARS.filter((s) => s.major).sort(
    (a, b) =>
      b.size - a.size ||
      (ADJACENCY.get(b.id)?.size ?? 0) - (ADJACENCY.get(a.id)?.size ?? 0)
  );

  const bfsQueue: string[] = [];
  for (const seed of primarySeeds) {
    depthById.set(seed.id, 0);
    bfsQueue.push(seed.id);
  }
  while (bfsQueue.length > 0) {
    const curr = bfsQueue.shift()!;
    const currDepth = depthById.get(curr) ?? 0;
    for (const next of ADJACENCY.get(curr) ?? []) {
      if (!depthById.has(next)) {
        depthById.set(next, currDepth + 1);
        bfsQueue.push(next);
      }
    }
  }
  for (const s of STARS) {
    if (!depthById.has(s.id)) depthById.set(s.id, 1);
  }

  const times = new Map<string, number>();
  const rankById = new Map<string, number>();
  const primaryStagger = 0.055;
  const branchStagger = 0.048;
  let cursorTime = 0.05;
  let rankCounter = 0;

  // Oleada 0: estrellas principales
  primarySeeds.forEach((s, i) => {
    times.set(s.id, round2(cursorTime + i * primaryStagger));
    rankById.set(s.id, rankCounter++);
  });
  cursorTime +=
    Math.max(0, primarySeeds.length - 1) * primaryStagger + 0.34;

  // Oleadas 1..N: ramificaciones saliendo desde las principales
  const branchStars = STARS.filter((s) => (depthById.get(s.id) ?? 0) > 0).sort(
    (a, b) => {
      const da = depthById.get(a.id) ?? 1;
      const db = depthById.get(b.id) ?? 1;
      if (da !== db) return da - db;
      return (
        (ADJACENCY.get(b.id)?.size ?? 0) - (ADJACENCY.get(a.id)?.size ?? 0)
      );
    }
  );

  let prevDepth = 1;
  branchStars.forEach((s, i) => {
    const d = depthById.get(s.id) ?? 1;
    if (d > prevDepth) {
      cursorTime += 0.08;
      prevDepth = d;
    }
    times.set(s.id, round2(cursorTime + i * branchStagger));
    rankById.set(s.id, rankCounter++);
  });

  // Esperar a que aterricen TODAS las estrellas antes de empezar a conectar
  let allLandedAt = FLIGHT_DUR;
  for (const t of times.values()) {
    const land = t + FLIGHT_DUR;
    if (land > allLandedAt) allLandedAt = land;
  }

  const orderedEdges = EDGES.map(([a, b]) => {
    const ra = rankById.get(a) ?? 999;
    const rb = rankById.get(b) ?? 999;
    const originId = ra <= rb ? a : b;
    const targetId = ra <= rb ? b : a;
    return {
      fromId: a,
      toId: b,
      originId,
      targetId,
      originDepth: depthById.get(originId) ?? 0,
      targetDepth: depthById.get(targetId) ?? 0,
      originRank: Math.min(ra, rb),
      targetRank: Math.max(ra, rb),
    };
  }).sort((x, y) => {
    if (x.originDepth !== y.originDepth) return x.originDepth - y.originDepth;
    if (x.targetDepth !== y.targetDepth) return x.targetDepth - y.targetDepth;
    if (x.originRank !== y.originRank) return x.originRank - y.originRank;
    return x.targetRank - y.targetRank;
  });

  const edgeSchedules = new Map<
    string,
    { startAt: number; originId: string; targetId: string }
  >();
  const connectBase = allLandedAt + 0.12;
  const edgeStagger = 0.032;
  orderedEdges.forEach((e, i) => {
    edgeSchedules.set(`${e.fromId}-${e.toId}`, {
      startAt: round2(connectBase + i * edgeStagger),
      originId: e.originId,
      targetId: e.targetId,
    });
  });

  return { LAUNCH_TIMES: times, EDGE_SCHEDULES: edgeSchedules };
})();

export function ConstellationStack() {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [time, setTime] = useState(0);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [cursorSvg, setCursorSvg] = useState<{ x: number; y: number } | null>(
    null
  );

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) {
      setTime(10);
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      setTime((now - start) * 0.001);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const flightDur = FLIGHT_DUR;

  type PositionedStar = StarNode & {
    cx: number;
    cy: number;
    launched: boolean;
    u: number;
    landAt: number;
    sinceLand: number;
    tail: {
      outerPath: string;
      innerPath: string;
      alpha: number;
    } | null;
  };

  const nodesMap = new Map<string, PositionedStar>();
  const positioned: PositionedStar[] = STARS.map((s, idx) => {
    const launchAt = LAUNCH_TIMES.get(s.id) ?? 0.05 + idx * 0.05;
    const landAt = launchAt + flightDur;
    const launched = time >= launchAt;
    const u = Math.max(0, Math.min(1, (time - launchAt) / flightDur));
    const sinceLand = time - landAt;

    const tx = s.x + Math.sin(time * 0.6 + s.phase) * 1.2;
    const ty = s.y + Math.cos(time * 0.5 + s.phase * 1.2) * 1.2;

    const angle = -0.56 + Math.sin(s.phase * 3.1) * 0.16;
    const dist = 280 + (idx % 3) * 48;
    const startX = s.x + Math.cos(angle) * dist;
    const startY = s.y + Math.sin(angle) * dist;

    let cx = round2(tx);
    let cy = round2(ty);
    let tail: PositionedStar["tail"] = null;

    if (u < 1) {
      const eased = 1 - Math.pow(1 - u, 3.6);
      cx = round2(startX + (tx - startX) * eased);
      cy = round2(startY + (ty - startY) * eased);

      if (launched) {
        const uTail = Math.max(0, u - 0.26);
        const easedTail = 1 - Math.pow(1 - uTail, 3.6);
        const tailX = round2(startX + (tx - startX) * easedTail);
        const tailY = round2(startY + (ty - startY) * easedTail);
        const tailLen = Math.hypot(tailX - cx, tailY - cy);

        if (tailLen > 1.5) {
          const vx = (tailX - cx) / tailLen;
          const vy = (tailY - cy) / tailLen;
          const px = -vy;
          const py = vx;
          const midX = round2(cx + vx * tailLen * 0.62);
          const midY = round2(cy + vy * tailLen * 0.62);
          const alpha = round2(
            Math.min(1, Math.sin(u * Math.PI) * 0.95 + (1 - u) * 0.25)
          );

          tail = {
            outerPath: `M ${round2(cx + px * 3.3)} ${round2(cy + py * 3.3)} L ${tailX} ${tailY} L ${round2(cx - px * 3.3)} ${round2(cy - py * 3.3)} Z`,
            innerPath: `M ${round2(cx + px * 1.25)} ${round2(cy + py * 1.25)} L ${midX} ${midY} L ${round2(cx - px * 1.25)} ${round2(cy - py * 1.25)} Z`,
            alpha,
          };
        }
      }
    }

    const entry: PositionedStar = {
      ...s,
      cx,
      cy,
      launched,
      u,
      landAt,
      sinceLand,
      tail,
    };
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

    for (const s of positioned) {
      if (s.u < 0.85) continue;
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
            <path
              key={idx}
              d={buildStarPath(d.r * 3.1, 0.2)}
              transform={`translate(${d.x} ${d.y})`}
              fill="#c2dcff"
              opacity={twinkle}
              className="pointer-events-none"
            />
          );
        })}

        {/* Conexiones (esperan a que lleguen todas y se tejen desde la más principal hacia las menos principales) */}
        {EDGES.map(([fromId, toId]) => {
          const schedule = EDGE_SCHEDULES.get(`${fromId}-${toId}`);
          if (!schedule) return null;
          const origin = nodesMap.get(schedule.originId);
          const target = nodesMap.get(schedule.targetId);
          if (!origin || !target) return null;

          const edgeP = Math.max(
            0,
            Math.min(1, (time - schedule.startAt) / 0.26)
          );
          if (edgeP <= 0) return null;

          const edgeEased = 1 - Math.pow(1 - edgeP, 3);
          const x2 = round2(origin.cx + (target.cx - origin.cx) * edgeEased);
          const y2 = round2(origin.cy + (target.cy - origin.cy) * edgeEased);

          const isConnected =
            activeId !== null && (fromId === activeId || toId === activeId);
          const isDimmed = activeId !== null && !isConnected;
          const isWorkflow =
            (fromId === "git" || fromId === "github") &&
            toId !== "github" &&
            toId !== "docker";
          const baseOpacity = isConnected
            ? 0.94
            : isDimmed
            ? 0.08
            : isWorkflow
            ? 0.24
            : 0.34;

          return (
            <line
              key={`${fromId}-${toId}`}
              x1={origin.cx}
              y1={origin.cy}
              x2={x2}
              y2={y2}
              stroke={isConnected ? "#dcecff" : "#7eb2ff"}
              strokeWidth={isConnected ? 1.75 : 0.95}
              strokeDasharray={isWorkflow && !isConnected ? "4 5" : undefined}
              strokeOpacity={round2(baseOpacity * edgeEased)}
              className="pointer-events-none"
              style={{
                transition:
                  "stroke-opacity 180ms ease, stroke-width 180ms ease",
              }}
            />
          );
        })}

        {/* Estelas luminosas de estrellas fugaces en vuelo */}
        {positioned.map((star) =>
          star.tail ? (
            <g key={`tail-${star.id}`} className="pointer-events-none">
              <path
                d={star.tail.outerPath}
                fill="#7eb2ff"
                opacity={round2(star.tail.alpha * 0.48)}
              />
              <path
                d={star.tail.innerPath}
                fill="#ffffff"
                opacity={round2(star.tail.alpha * 0.9)}
              />
            </g>
          ) : null
        )}

        {/* Estrellas con llegada fugaz */}
        {positioned.map((star) => {
          if (!star.launched) return null;

          const isFlying = star.u < 1;
          const isActive = !isFlying && activeId === star.id;
          const isNeighbor = !isFlying && (neighbors?.has(star.id) ?? false);
          const isLit = isActive || isNeighbor || isFlying;
          const isDimmed = !isFlying && activeId !== null && !isLit;

          const landingFlash =
            star.sinceLand >= 0 && star.sinceLand <= 0.48
              ? star.sinceLand / 0.48
              : null;
          const landingBoost =
            landingFlash !== null
              ? 1 + Math.sin(landingFlash * Math.PI) * 0.26
              : 1;

          const pulse = 1 + Math.sin(time * 1.45 + star.phase) * 0.08;
          const baseR = round2(
            star.size * (isActive || isFlying ? 1.08 : pulse) * landingBoost
          );
          const haloR = round2(
            baseR * (isActive || isFlying ? 5.6 : star.major ? 4.2 : 3.2)
          );
          const mainTip = round2(
            baseR * (isActive || isFlying ? 3.3 : star.major ? 2.6 : 2.1)
          );
          const diagTip = round2(
            mainTip * (isActive || isFlying ? 0.58 : star.major ? 0.52 : 0.46)
          );
          const coreR = round2(baseR * 0.42);
          const ringR = round2(mainTip * 0.72);
          const zoomScale = isActive ? 1.38 : isNeighbor ? 1.1 : 1;
          const labelOpacity = round2(
            Math.max(0, Math.min(1, (star.u - 0.72) / 0.28))
          );

          const clearance = round2(star.size * (star.major ? 2.65 : 2.15));
          const labelOffset =
            star.labelPos === "top"
              ? {
                  dx: 0,
                  dy: round2(-(clearance + 9)),
                  anchor: star.labelAnchor ?? ("middle" as const),
                }
              : star.labelPos === "bottom"
              ? {
                  dx: 0,
                  dy: round2(clearance + 17),
                  anchor: star.labelAnchor ?? ("middle" as const),
                }
              : star.labelPos === "left"
              ? {
                  dx: round2(-(clearance + 9)),
                  dy: 4,
                  anchor: star.labelAnchor ?? ("end" as const),
                }
              : {
                  dx: round2(clearance + 9),
                  dy: 4,
                  anchor: star.labelAnchor ?? ("start" as const),
                };

          return (
            <g
              key={star.id}
              transform={`translate(${star.cx} ${star.cy})`}
              className="pointer-events-none"
              style={{
                opacity: isDimmed ? 0.24 : 1,
                transition: "opacity 180ms ease",
              }}
            >
              <g
                style={{
                  transformOrigin: "0px 0px",
                  transform: `scale(${zoomScale})`,
                  transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <circle
                  cx={0}
                  cy={0}
                  r={haloR}
                  fill={
                    isActive || isFlying
                      ? "url(#starHaloActive)"
                      : "url(#starHalo)"
                  }
                />

                {/* Onda de luz al aterrizar como estrella fugaz */}
                {landingFlash !== null && (
                  <circle
                    cx={0}
                    cy={0}
                    r={round2(6 + landingFlash * 22)}
                    fill="none"
                    stroke="#dcecff"
                    strokeWidth="0.9"
                    opacity={round2((1 - landingFlash) * 0.6)}
                  />
                )}

                {isActive && (
                  <circle
                    cx={0}
                    cy={0}
                    r={ringR}
                    fill="none"
                    stroke="#b8d6ff"
                    strokeWidth="0.75"
                    strokeDasharray="2.5 3.5"
                    opacity="0.55"
                  />
                )}

                {/* Rayos secundarios diagonales (45°) */}
                <path
                  d={buildStarPath(diagTip, 0.18)}
                  transform="rotate(45)"
                  fill={
                    isActive || isFlying
                      ? "#dcecff"
                      : isLit || star.major
                      ? "#a9ceff"
                      : "#7eb2ff"
                  }
                  opacity={
                    isActive || isFlying ? 0.85 : star.major ? 0.65 : 0.48
                  }
                />

                {/* Estrella principal de 4 puntas afinadas (✦) */}
                <path
                  d={buildStarPath(mainTip, 0.19)}
                  fill={
                    isActive || isFlying
                      ? "#ffffff"
                      : isLit || star.major
                      ? "#eef6ff"
                      : "#b6d4ff"
                  }
                />

                {/* Núcleo incandescente central */}
                <circle
                  cx={0}
                  cy={0}
                  r={coreR}
                  fill="#ffffff"
                  opacity={isActive || isFlying ? 1 : 0.92}
                />

                {labelOpacity > 0 && (
                  <text
                    x={labelOffset.dx}
                    y={labelOffset.dy}
                    textAnchor={labelOffset.anchor}
                    opacity={labelOpacity}
                    fill={
                      isActive
                        ? "#ffffff"
                        : isNeighbor
                        ? "#d9ebff"
                        : star.major
                        ? "#cfe4ff"
                        : "#92b2e2"
                    }
                    fontSize={star.major ? "13" : "12"}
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
                )}
              </g>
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
