"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

interface ProjectConstellationProps {
  stack: string[];
  stackUsage?: Record<string, string>;
  projectTitle: string;
  projectSlug: string;
}

interface TechMeta {
  zone: string;
  /** Coordenadas canónicas normalizadas [0..1] inspiradas en la constelación principal */
  nx: number;
  ny: number;
  major?: boolean;
}

interface StarNode {
  id: string;
  bayer: string;
  label: string;
  zone: string;
  x: number;
  y: number;
  size: number;
  major: boolean;
  labelPos: "top" | "bottom";
  labelAnchor: "start" | "middle" | "end";
  phase: number;
}

const W = 580;
const H = 400;

const BAYER = [
  "α",
  "β",
  "γ",
  "δ",
  "ε",
  "ζ",
  "η",
  "θ",
  "ι",
  "κ",
  "λ",
  "μ",
  "ν",
  "ξ",
  "ο",
  "π",
  "ρ",
  "σ",
];

// Geografía celeste coherente con ConstellationStack.tsx
const TECH_META: Record<string, TechMeta> = {
  // Web & Frontend
  "Tailwind CSS": { zone: "Web", nx: 0.22, ny: 0.14 },
  Bootstrap: { zone: "Web", nx: 0.12, ny: 0.34 },
  Vite: { zone: "Web", nx: 0.14, ny: 0.56 },
  TypeScript: { zone: "Web", nx: 0.30, ny: 0.26 },
  "Next.js": { zone: "Web", nx: 0.44, ny: 0.30, major: true },
  React: { zone: "Web", nx: 0.34, ny: 0.48, major: true },

  // Mobile & Desktop
  "React Native": { zone: "Mobile", nx: 0.28, ny: 0.68, major: true },
  Expo: { zone: "Mobile", nx: 0.16, ny: 0.84 },
  Firebase: { zone: "Mobile", nx: 0.36, ny: 0.88 },
  Electron: { zone: "Desktop", nx: 0.32, ny: 0.74, major: true },

  // Backend Core
  Python: { zone: "Backend", nx: 0.64, ny: 0.34, major: true },
  FastAPI: { zone: "Backend", nx: 0.58, ny: 0.54, major: true },

  // Infra & Workflow
  Docker: { zone: "Infra", nx: 0.74, ny: 0.14, major: true },
  "GitHub Actions": { zone: "Workflow", nx: 0.54, ny: 0.12 },
  Render: { zone: "Infra", nx: 0.76, ny: 0.16 },

  // IA, Realtime, Seguridad & Integraciones
  "Claude AI (Haiku)": { zone: "IA", nx: 0.82, ny: 0.26, major: true },
  WebSockets: { zone: "Realtime", nx: 0.86, ny: 0.48 },
  "Socket.io": { zone: "Realtime", nx: 0.84, ny: 0.52 },
  "JWT SSO": { zone: "Seguridad", nx: 0.52, ny: 0.26 },
  "Google OAuth2": { zone: "Seguridad", nx: 0.84, ny: 0.40 },
  "Mercado Pago": { zone: "Pagos", nx: 0.88, ny: 0.62 },

  // Bases de datos
  SQLite: { zone: "Datos", nx: 0.46, ny: 0.88 },
  "SQL Server": { zone: "Datos", nx: 0.72, ny: 0.82 },
  MySQL: { zone: "Datos", nx: 0.72, ny: 0.84 },
  PostgreSQL: { zone: "Datos", nx: 0.70, ny: 0.78 },
  Supabase: { zone: "Datos", nx: 0.88, ny: 0.88 },
};

const SEMANTIC_EDGES: readonly (readonly [string, string])[] = [
  ["Tailwind CSS", "React"],
  ["Tailwind CSS", "Next.js"],
  ["Bootstrap", "React"],
  ["Vite", "React"],
  ["TypeScript", "React"],
  ["TypeScript", "Next.js"],
  ["TypeScript", "React Native"],
  ["React", "React Native"],
  ["React Native", "Expo"],
  ["Expo", "Firebase"],
  ["React", "Electron"],
  ["Electron", "SQLite"],
  ["React", "FastAPI"],
  ["Next.js", "FastAPI"],
  ["React Native", "FastAPI"],
  ["Python", "FastAPI"],
  ["FastAPI", "WebSockets"],
  ["FastAPI", "Socket.io"],
  ["FastAPI", "Claude AI (Haiku)"],
  ["Python", "Claude AI (Haiku)"],
  ["FastAPI", "JWT SSO"],
  ["React", "JWT SSO"],
  ["FastAPI", "Google OAuth2"],
  ["FastAPI", "Mercado Pago"],
  ["FastAPI", "SQL Server"],
  ["FastAPI", "PostgreSQL"],
  ["FastAPI", "MySQL"],
  ["PostgreSQL", "Supabase"],
  ["Python", "Docker"],
  ["Docker", "SQL Server"],
  ["Docker", "GitHub Actions"],
  ["Python", "Render"],
];

const round2 = (n: number) => Math.round(n * 100) / 100;

/** Traza una estrella celeste de 4 puntas afinadas con curvas cúbicas */
function buildStarPath(outerR: number, waistRatio = 0.2): string {
  const o = round2(outerR);
  const k = round2(outerR * waistRatio);
  return `M 0 ${-o} C 0 ${-k} ${k} 0 ${o} 0 C ${k} 0 0 ${k} 0 ${o} C 0 ${k} ${-k} 0 ${-o} 0 C ${-k} 0 0 ${-k} 0 ${-o} Z`;
}

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seededRand(seed: number) {
  let s = seed || 1;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function getTechMeta(label: string, index: number, total: number): TechMeta {
  const known = TECH_META[label];
  if (known) return known;

  const angle = (index / Math.max(1, total)) * Math.PI * 2;
  return {
    zone: "Stack",
    nx: 0.5 + Math.cos(angle) * 0.32,
    ny: 0.5 + Math.sin(angle) * 0.32,
  };
}

function buildConstellation(stack: string[], slug: string) {
  const uniqueStack = Array.from(new Set(stack));
  const stackSet = new Set(uniqueStack);
  const rng = seededRand(hashString(`${slug}-${uniqueStack.join("|")}`));

  const raw = uniqueStack.map((label, i) => {
    const meta = getTechMeta(label, i, uniqueStack.length);
    return { label, meta, nx: meta.nx, ny: meta.ny };
  });

  let minNx = Infinity;
  let maxNx = -Infinity;
  let minNy = Infinity;
  let maxNy = -Infinity;
  for (const r of raw) {
    if (r.nx < minNx) minNx = r.nx;
    if (r.nx > maxNx) maxNx = r.nx;
    if (r.ny < minNy) minNy = r.ny;
    if (r.ny > maxNy) maxNy = r.ny;
  }

  const spanX = Math.max(0.32, maxNx - minNx);
  const spanY = Math.max(0.32, maxNy - minNy);
  const padX = 62;
  const padY = 52;
  const targetW = W - padX * 2;
  const targetH = H - padY * 2;

  const pts = raw.map((r) => {
    const normX = spanX > 0.01 ? (r.nx - minNx) / spanX : 0.5;
    const normY = spanY > 0.01 ? (r.ny - minNy) / spanY : 0.5;
    const x = round2(padX + (normX * 0.72 + r.nx * 0.28) * targetW);
    const y = round2(padY + (normY * 0.72 + r.ny * 0.28) * targetH);
    return { label: r.label, meta: r.meta, x, y };
  });

  const minDist = uniqueStack.length >= 11 ? 86 : 96;
  const minX = 56;
  const maxX = W - 56;
  const minY = 46;
  const maxY = H - 50;

  for (let iter = 0; iter < 24; iter++) {
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[j].x - pts[i].x;
        const dy = pts[j].y - pts[i].y;
        const dist = Math.hypot(dx, dy) || 0.01;
        if (dist < minDist) {
          const push = (minDist - dist) * 0.45;
          const ux = dx / dist;
          const uy = dy / dist;
          pts[i].x = Math.max(minX, Math.min(maxX, pts[i].x - ux * push));
          pts[i].y = Math.max(minY, Math.min(maxY, pts[i].y - uy * push));
          pts[j].x = Math.max(minX, Math.min(maxX, pts[j].x + ux * push));
          pts[j].y = Math.max(minY, Math.min(maxY, pts[j].y + uy * push));
        }
      }
    }
  }

  const stars: StarNode[] = pts.map((pt, i) => {
    const major = Boolean(pt.meta.major);
    const x = round2(pt.x);
    const y = round2(pt.y);

    const estHalfW = pt.label.length * 4.3 + 8;
    const labelAnchor: "start" | "middle" | "end" =
      x - estHalfW < 10 ? "start" : x + estHalfW > W - 10 ? "end" : "middle";

    let labelPos: "top" | "bottom" =
      y < 68 ? "bottom" : y > H - 64 ? "top" : y < H * 0.46 ? "top" : "bottom";

    const hasStarAt = (pos: "top" | "bottom") => {
      const ly = pos === "top" ? y - 24 : y + 26;
      return pts.some(
        (other, j) =>
          j !== i &&
          Math.abs(other.x - x) < estHalfW + 14 &&
          Math.abs(other.y - ly) < 22
      );
    };

    if (hasStarAt(labelPos)) {
      const alt = labelPos === "top" ? "bottom" : "top";
      if (!hasStarAt(alt) && (alt === "top" ? y > 56 : y < H - 52)) {
        labelPos = alt;
      }
    }

    return {
      id: pt.label,
      bayer: BAYER[i % BAYER.length],
      label: pt.label,
      zone: pt.meta.zone,
      x,
      y,
      size: major ? 5.1 : 4.0,
      major,
      labelPos,
      labelAnchor,
      phase: round2(rng() * Math.PI * 2),
    };
  });

  const labelBox = (s: StarNode) => {
    const w = s.label.length * 8.0 + 6;
    const x1 =
      s.labelAnchor === "start"
        ? s.x - 4
        : s.labelAnchor === "end"
          ? s.x + 4 - w
          : s.x - w / 2;
    const yMid = s.labelPos === "top" ? s.y - 23 : s.y + 25;
    return { x1, x2: x1 + w, y1: yMid - 9, y2: yMid + 9 };
  };

  for (let i = 0; i < stars.length; i++) {
    for (let j = i + 1; j < stars.length; j++) {
      const a = labelBox(stars[i]);
      const b = labelBox(stars[j]);
      if (a.x1 < b.x2 && a.x2 > b.x1 && a.y1 < b.y2 && a.y2 > b.y1) {
        const target = stars[j];
        const flipped: "top" | "bottom" =
          target.labelPos === "top" ? "bottom" : "top";
        if (flipped === "top" ? target.y > 44 : target.y < H - 44) {
          target.labelPos = flipped;
        }
      }
    }
  }

  const starById = new Map(stars.map((s) => [s.id, s]));

  const edgeKeys = new Set<string>();
  const edges: Array<[string, string]> = [];

  const addEdge = (a: string, b: string) => {
    if (a === b || !starById.has(a) || !starById.has(b)) return;
    const key = a < b ? `${a}||${b}` : `${b}||${a}`;
    if (edgeKeys.has(key)) return;
    edgeKeys.add(key);
    edges.push([a, b]);
  };

  for (const [a, b] of SEMANTIC_EDGES) {
    if (stackSet.has(a) && stackSet.has(b)) {
      addEdge(a, b);
    }
  }

  const getAdj = () => {
    const adj = new Map<string, Set<string>>();
    for (const s of stars) adj.set(s.id, new Set());
    for (const [a, b] of edges) {
      adj.get(a)?.add(b);
      adj.get(b)?.add(a);
    }
    return adj;
  };

  let adj = getAdj();
  for (const s of stars) {
    if ((adj.get(s.id)?.size ?? 0) === 0 && stars.length > 1) {
      let best: StarNode | null = null;
      let bestDist = Infinity;
      for (const other of stars) {
        if (other.id === s.id) continue;
        const d = Math.hypot(other.x - s.x, other.y - s.y);
        if (d < bestDist) {
          bestDist = d;
          best = other;
        }
      }
      if (best) addEdge(s.id, best.id);
    }
  }

  for (let guard = 0; guard < stars.length; guard++) {
    adj = getAdj();
    if (stars.length <= 1) break;
    const visited = new Set<string>();
    const queue = [stars[0].id];
    visited.add(stars[0].id);
    while (queue.length > 0) {
      const curr = queue.shift()!;
      for (const next of adj.get(curr) ?? []) {
        if (!visited.has(next)) {
          visited.add(next);
          queue.push(next);
        }
      }
    }
    if (visited.size === stars.length) break;

    let bestA: StarNode | null = null;
    let bestB: StarNode | null = null;
    let bestDist = Infinity;
    for (const a of stars) {
      if (!visited.has(a.id)) continue;
      for (const b of stars) {
        if (visited.has(b.id)) continue;
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < bestDist) {
          bestDist = d;
          bestA = a;
          bestB = b;
        }
      }
    }
    if (bestA && bestB) addEdge(bestA.id, bestB.id);
    else break;
  }

  adj = getAdj();

  // Orden de llegada por oleadas: primero las estrellas principales (major)
  // ordenadas desde el núcleo hacia afuera, y luego las ramificaciones por profundidad BFS
  const depthById = new Map<string, number>();
  const primarySeeds = stars
    .filter((s) => s.major)
    .sort((a, b) => (adj.get(b.id)?.size ?? 0) - (adj.get(a.id)?.size ?? 0));

  if (primarySeeds.length === 0 && stars.length > 0) {
    const hub = [...stars].sort(
      (a, b) => (adj.get(b.id)?.size ?? 0) - (adj.get(a.id)?.size ?? 0)
    )[0];
    primarySeeds.push(hub);
  }

  const bfsQueue: string[] = [];
  for (const seed of primarySeeds) {
    depthById.set(seed.id, 0);
    bfsQueue.push(seed.id);
  }
  while (bfsQueue.length > 0) {
    const curr = bfsQueue.shift()!;
    const currDepth = depthById.get(curr) ?? 0;
    for (const next of adj.get(curr) ?? []) {
      if (!depthById.has(next)) {
        depthById.set(next, currDepth + 1);
        bfsQueue.push(next);
      }
    }
  }
  for (const s of stars) {
    if (!depthById.has(s.id)) depthById.set(s.id, 1);
  }

  const launchTimes = new Map<string, number>();
  const rankById = new Map<string, number>();
  const flightDur = 0.54;
  const primaryStagger = 0.09;
  const branchStagger = 0.085;
  let cursorTime = 0.06;
  let rankCounter = 0;

  // Oleada 0: estrellas principales
  primarySeeds.forEach((s, i) => {
    launchTimes.set(s.id, round2(cursorTime + i * primaryStagger));
    rankById.set(s.id, rankCounter++);
  });
  cursorTime +=
    Math.max(0, primarySeeds.length - 1) * primaryStagger + 0.34;

  // Oleadas 1..N: ramificaciones saliendo desde las principales
  const branchStars = stars
    .filter((s) => (depthById.get(s.id) ?? 0) > 0)
    .sort((a, b) => {
      const da = depthById.get(a.id) ?? 1;
      const db = depthById.get(b.id) ?? 1;
      if (da !== db) return da - db;
      return (adj.get(b.id)?.size ?? 0) - (adj.get(a.id)?.size ?? 0);
    });

  let prevDepth = 1;
  branchStars.forEach((s, i) => {
    const d = depthById.get(s.id) ?? 1;
    if (d > prevDepth) {
      cursorTime += 0.1;
      prevDepth = d;
    }
    launchTimes.set(s.id, round2(cursorTime + i * branchStagger));
    rankById.set(s.id, rankCounter++);
  });

  // Esperar a que aterricen TODAS las estrellas y luego conectar en cascada
  // desde la más principal hacia las ramificaciones más externas
  let allLandedAt = flightDur;
  for (const t of launchTimes.values()) {
    const land = t + flightDur;
    if (land > allLandedAt) allLandedAt = land;
  }

  const orderedEdges = edges
    .map(([a, b]) => {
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
    })
    .sort((x, y) => {
      if (x.originDepth !== y.originDepth) return x.originDepth - y.originDepth;
      if (x.targetDepth !== y.targetDepth) return x.targetDepth - y.targetDepth;
      if (x.originRank !== y.originRank) return x.originRank - y.originRank;
      return x.targetRank - y.targetRank;
    });

  const edgeStartTimes = new Map<string, { startAt: number; originId: string; targetId: string }>();
  const connectBase = allLandedAt + 0.12;
  const edgeStagger = 0.065;
  orderedEdges.forEach((e, i) => {
    edgeStartTimes.set(`${e.fromId}-${e.toId}`, {
      startAt: round2(connectBase + i * edgeStagger),
      originId: e.originId,
      targetId: e.targetId,
    });
  });

  const dust = Array.from({ length: 10 }, () => ({
    x: round2(28 + rng() * (W - 56)),
    y: round2(26 + rng() * (H - 52)),
    r: round2(0.95 + rng() * 0.38),
  }));

  return { stars, edges, adj, starById, dust, launchTimes, edgeStartTimes, flightDur };
}

export function ProjectConstellation({
  stack,
  stackUsage,
  projectTitle,
  projectSlug,
}: ProjectConstellationProps) {
  const uid = useId().replace(/:/g, "");
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [time, setTime] = useState(0);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [cursorSvg, setCursorSvg] = useState<{ x: number; y: number } | null>(
    null
  );

  useEffect(() => {
    setSelectedId(null);
    setHoveredId(null);
  }, [projectSlug]);

  useEffect(() => {
    if (!selectedId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedId(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedId]);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) {
      setTime(10);
      return;
    }

    setTime(0);
    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      setTime((now - start) * 0.001);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [projectSlug]);

  const layout = useMemo(
    () => buildConstellation(stack, projectSlug),
    [stack, projectSlug]
  );

  const { stars, edges, adj, starById, dust, launchTimes, edgeStartTimes, flightDur } = layout;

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
  const positioned: PositionedStar[] = stars.map((s, idx) => {
    const launchAt = launchTimes.get(s.id) ?? 0.06 + idx * 0.09;
    const landAt = launchAt + flightDur;
    const launched = time >= launchAt;
    const u = Math.max(0, Math.min(1, (time - launchAt) / flightDur));
    const sinceLand = time - landAt;

    const tx = s.x + Math.sin(time * 0.6 + s.phase) * 1.15;
    const ty = s.y + Math.cos(time * 0.5 + s.phase * 1.2) * 1.15;

    // Trayectoria diagonal de estrella fugaz (desde arriba-derecha hacia su órbita)
    const angle = -0.56 + Math.sin(s.phase * 3.1) * 0.16;
    const dist = 250 + (idx % 3) * 42;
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
    let closestDist = 56;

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
    setHoveredId(pickClosestStar(e.clientX, e.clientY));
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    const hit = pickClosestStar(e.clientX, e.clientY);
    if (!hit) {
      setSelectedId(null);
      return;
    }
    setSelectedId((prev) => (prev === hit ? null : hit));
  };

  const handlePointerLeave = () => {
    setCursorSvg(null);
    setHoveredId(null);
  };

  const activeId = hoveredId ?? selectedId;
  const activeStar = activeId ? nodesMap.get(activeId) ?? null : null;
  const selectedBaseStar = selectedId ? starById.get(selectedId) ?? null : null;
  const selectedStar = selectedId ? nodesMap.get(selectedId) ?? null : null;
  const neighbors = activeId ? adj.get(activeId) ?? new Set<string>() : null;
  const selectedNeighbors = selectedId
    ? Array.from(adj.get(selectedId) ?? [])
      .map((id) => starById.get(id))
      .filter((s): s is StarNode => Boolean(s))
    : [];

  const selectedUsageText = selectedStar
    ? stackUsage?.[selectedStar.label] ??
    `Tecnología utilizada en la arquitectura (${selectedStar.zone}) de ${projectTitle}.`
    : null;

  // Posición inteligente del popover flotante (estilo carta astronómica HUD)
  // conectado con línea guía directamente a la estrella cliqueada
  const popoverPlacement = useMemo(() => {
    if (!selectedBaseStar) return null;
    const openRight = selectedBaseStar.x < W * 0.5;
    const openBelow = selectedBaseStar.y < H * 0.52;

    // Ancla en coordenadas del SVG para la línea guía
    const rawAnchorX = openRight ? selectedBaseStar.x + 30 : selectedBaseStar.x - 30;
    const rawAnchorY = openBelow ? selectedBaseStar.y + 26 : selectedBaseStar.y - 26;

    const anchorX = openRight
      ? Math.max(24, Math.min(rawAnchorX, W * 0.46))
      : Math.min(W - 24, Math.max(rawAnchorX, W * 0.54));
    const anchorY = openBelow
      ? Math.max(24, Math.min(rawAnchorY, H * 0.52))
      : Math.min(H - 24, Math.max(rawAnchorY, H * 0.48));

    const style: React.CSSProperties = openRight
      ? { left: `${round2((anchorX / W) * 100)}%` }
      : { right: `${round2(((W - anchorX) / W) * 100)}%` };

    if (openBelow) {
      style.top = `${round2((anchorY / H) * 100)}%`;
    } else {
      style.bottom = `${round2(((H - anchorY) / H) * 100)}%`;
    }

    return { anchorX: round2(anchorX), anchorY: round2(anchorY), style };
  }, [selectedBaseStar]);

  const haloId = `projHalo-${uid}`;
  const haloActiveId = `projHaloActive-${uid}`;
  const cursorGlowId = `projCursorGlow-${uid}`;

  return (
    <div
      className="relative mx-auto w-full select-none"
      aria-label={`Constelación interactiva de tecnologías de ${projectTitle}`}
    >
      <div className="relative w-full">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          onPointerMove={handlePointerMove}
          onPointerDown={handlePointerDown}
          onPointerLeave={handlePointerLeave}
          className={`relative block h-auto w-full overflow-visible touch-manipulation ${hoveredId ? "cursor-pointer" : "cursor-crosshair"
            }`}
          role="img"
          aria-label={`Mapa estelar del stack de ${projectTitle}: ${stack.join(", ")}`}
        >
          <defs>
            <radialGradient id={haloId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#dcecff" stopOpacity="0.92" />
              <stop offset="38%" stopColor="#7eb2ff" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#7eb2ff" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={haloActiveId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="36%" stopColor="#9ec8ff" stopOpacity="0.78" />
              <stop offset="100%" stopColor="#5b9cff" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={cursorGlowId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#a9ceff" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#5b9cff" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Halo suave del cursor */}
          {cursorSvg && (
            <circle
              cx={cursorSvg.x}
              cy={cursorSvg.y}
              r={54}
              fill={`url(#${cursorGlowId})`}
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
          {dust.map((d, idx) => {
            const twinkle = round2(
              0.2 + 0.34 * Math.abs(Math.sin(time * 0.8 + idx * 1.7))
            );
            return (
              <path
                key={idx}
                d={buildStarPath(d.r * 3.0, 0.2)}
                transform={`translate(${d.x} ${d.y})`}
                fill="#c2dcff"
                opacity={twinkle}
                className="pointer-events-none"
              />
            );
          })}

          {/* Conexiones entre tecnologías (esperan a que lleguen todas y nacen desde la más principal hacia las ramificaciones) */}
          {edges.map(([fromId, toId]) => {
            const schedule = edgeStartTimes.get(`${fromId}-${toId}`);
            if (!schedule) return null;
            const origin = nodesMap.get(schedule.originId);
            const target = nodesMap.get(schedule.targetId);
            if (!origin || !target) return null;

            const edgeP = Math.max(
              0,
              Math.min(1, (time - schedule.startAt) / 0.28)
            );
            if (edgeP <= 0) return null;

            const edgeEased = 1 - Math.pow(1 - edgeP, 3);
            const x2 = round2(origin.cx + (target.cx - origin.cx) * edgeEased);
            const y2 = round2(origin.cy + (target.cy - origin.cy) * edgeEased);

            const isConnected =
              activeId !== null && (fromId === activeId || toId === activeId);
            const isDimmed = activeId !== null && !isConnected;
            const baseOpacity = isConnected ? 0.94 : isDimmed ? 0.08 : 0.34;

            return (
              <line
                key={`${fromId}-${toId}`}
                x1={origin.cx}
                y1={origin.cy}
                x2={x2}
                y2={y2}
                stroke={isConnected ? "#dcecff" : "#7eb2ff"}
                strokeWidth={isConnected ? 1.75 : 0.95}
                strokeOpacity={round2(baseOpacity * edgeEased)}
                className="pointer-events-none"
                style={{
                  transition:
                    "stroke-opacity 200ms ease, stroke-width 200ms ease",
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

          {/* Línea guía astronómica desde la estrella seleccionada al popover (desktop) */}
          {selectedStar && popoverPlacement && (
            <g className="pointer-events-none hidden sm:inline">
              <line
                x1={selectedStar.cx}
                y1={selectedStar.cy}
                x2={popoverPlacement.anchorX}
                y2={popoverPlacement.anchorY}
                stroke="#c2dcff"
                strokeWidth="0.9"
                strokeOpacity="0.55"
                strokeDasharray="2 3"
              />
              <circle
                cx={popoverPlacement.anchorX}
                cy={popoverPlacement.anchorY}
                r={2.2}
                fill="#dcecff"
                opacity="0.85"
              />
            </g>
          )}

          {/* Estrellas con llegada fugaz y zoom suave al pasar el mouse */}
          {positioned.map((star) => {
            if (!star.launched) return null;

            const isFlying = star.u < 1;
            const isHovered = !isFlying && hoveredId === star.id;
            const isSelected = !isFlying && selectedId === star.id;
            const isActive = !isFlying && activeId === star.id;
            const isNeighbor = !isFlying && (neighbors?.has(star.id) ?? false);
            const isLit = isActive || isNeighbor || isSelected || isFlying;
            const isDimmed = !isFlying && activeId !== null && !isLit;

            // Destello expansivo breve justo al aterrizar en su posición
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
              star.size *
              (isHovered || isSelected || isFlying ? 1.08 : pulse) *
              landingBoost
            );
            const haloR = round2(
              baseR *
              (isHovered || isSelected || isFlying
                ? 5.6
                : star.major
                  ? 4.2
                  : 3.2)
            );
            const mainTip = round2(
              baseR *
              (isHovered || isSelected || isFlying
                ? 3.35
                : star.major
                  ? 2.65
                  : 2.15)
            );
            const diagTip = round2(
              mainTip *
              (isHovered || isSelected || isFlying
                ? 0.58
                : star.major
                  ? 0.52
                  : 0.46)
            );
            const coreR = round2(baseR * 0.42);
            const ringR = round2(mainTip * 0.72);

            // Escala de zoom suave centrada en el núcleo de la estrella
            const zoomScale = isHovered
              ? 1.4
              : isSelected
                ? 1.24
                : isNeighbor
                  ? 1.1
                  : 1;

            const labelClearance = round2(
              star.size * (star.major ? 2.75 : 2.25)
            );
            const dy =
              star.labelPos === "top"
                ? round2(-(labelClearance + 10))
                : round2(labelClearance + 18);
            const dx =
              star.labelAnchor === "start"
                ? -4
                : star.labelAnchor === "end"
                  ? 4
                  : 0;
            const labelOpacity = round2(
              Math.max(0, Math.min(1, (star.u - 0.72) / 0.28))
            );

            return (
              <g
                key={star.id}
                transform={`translate(${star.cx} ${star.cy})`}
                className="pointer-events-none"
                style={{
                  opacity: isDimmed ? 0.22 : 1,
                  transition: "opacity 200ms ease",
                }}
              >
                <g
                  style={{
                    transformOrigin: "0px 0px",
                    transform: `scale(${zoomScale})`,
                    transition:
                      "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  {/* Halo luminoso */}
                  <circle
                    cx={0}
                    cy={0}
                    r={haloR}
                    fill={
                      isHovered || isSelected || isFlying
                        ? `url(#${haloActiveId})`
                        : `url(#${haloId})`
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

                  {/* Anillo orbital delicado detrás de las puntas al enfocar / seleccionar */}
                  {(isHovered || isSelected) && (
                    <circle
                      cx={0}
                      cy={0}
                      r={ringR}
                      fill="none"
                      stroke={isSelected ? "#e8f3ff" : "#b8d6ff"}
                      strokeWidth={isSelected ? "0.95" : "0.75"}
                      strokeDasharray={isSelected ? undefined : "2.5 3.5"}
                      opacity={isSelected ? "0.68" : "0.52"}
                    />
                  )}

                  {/* Rayos secundarios diagonales (45°) para silueta de estrella de 8 puntas */}
                  <path
                    d={buildStarPath(diagTip, 0.18)}
                    transform="rotate(45)"
                    fill={
                      isHovered || isSelected || isFlying
                        ? "#dcecff"
                        : isLit || star.major
                          ? "#a9ceff"
                          : "#7eb2ff"
                    }
                    opacity={
                      isHovered || isSelected || isFlying
                        ? 0.85
                        : star.major
                          ? 0.65
                          : 0.48
                    }
                  />

                  {/* Estrella principal de 4 puntas afinadas (✦) */}
                  <path
                    d={buildStarPath(mainTip, 0.19)}
                    fill={
                      isHovered || isSelected || isFlying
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
                    opacity={isHovered || isSelected || isFlying ? 1 : 0.92}
                  />

                  {/* Nombre de la tecnología (aparece suavemente al llegar) */}
                  {labelOpacity > 0 && (
                    <text
                      x={dx}
                      y={dy}
                      textAnchor={star.labelAnchor}
                      opacity={labelOpacity}
                      fill={
                        isHovered || isSelected
                          ? "#ffffff"
                          : isNeighbor
                            ? "#d9ebff"
                            : star.major
                              ? "#cfe4ff"
                              : "#92b2e2"
                      }
                      fontSize={star.major ? "13" : "12"}
                      fontFamily="var(--font-mono), monospace"
                      fontWeight={
                        isHovered || isSelected || star.major ? "500" : "400"
                      }
                      letterSpacing="0.02em"
                      style={{
                        textShadow: "0 2px 10px rgba(3, 5, 16, 0.98)",
                        transition: "fill 200ms ease",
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

        {/* Popover astronómico flotante junto a la estrella (desktop) */}
        <AnimatePresence mode="wait">
          {selectedStar && selectedUsageText && popoverPlacement && (
            <motion.div
              key={selectedStar.id}
              initial={{ opacity: 0, scale: 0.94, y: 4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 2 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              onPointerEnter={() => setHoveredId(null)}
              style={popoverPlacement.style}
              className="pointer-events-auto absolute z-20 hidden w-[264px] rounded-xl border border-[var(--accent)]/35 bg-[#050919]/82 px-3.5 py-3 shadow-[0_14px_40px_-10px_rgba(70,136,255,0.42)] backdrop-blur-xl sm:block"
              role="dialog"
              aria-label={`Uso de ${selectedStar.label} en ${projectTitle}`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-baseline gap-1.5 truncate font-mono text-xs">
                  <span className="font-semibold text-[var(--accent-bright)]">
                    {selectedStar.bayer} · {selectedStar.label}
                  </span>
                  <span className="text-[10px] text-[var(--accent)]/85">
                    / {selectedStar.zone}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  aria-label="Cerrar detalle"
                  className="inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--muted)] transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              <p className="mt-2 text-[13px] leading-relaxed text-[var(--text)]/92">
                {selectedUsageText}
              </p>

              {selectedNeighbors.length > 0 && (
                <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-[var(--line)] pt-2 font-mono text-[10.5px] text-[var(--muted)]">
                  {selectedNeighbors.map((neighbor, idx) => (
                    <span key={neighbor.id} className="inline-flex items-center gap-2">
                      {idx > 0 && <span className="opacity-40">·</span>}
                      <button
                        type="button"
                        onClick={() => setSelectedId(neighbor.id)}
                        className="cursor-pointer text-[var(--accent-bright)]/85 transition-colors hover:text-white hover:underline"
                      >
                        {neighbor.label}
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Versión móvil ultraliviana (sin caja pesada, solo acento lateral luminoso) */}
      <AnimatePresence mode="wait">
        {selectedStar && selectedUsageText && (
          <motion.div
            key={`mob-${selectedStar.id}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="mt-2 border-l-2 border-[var(--accent)]/70 pl-3.5 sm:hidden"
            role="region"
            aria-live="polite"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold text-[var(--accent-bright)]">
                {selectedStar.bayer} · {selectedStar.label}{" "}
                <span className="font-normal text-[var(--accent)]/85">
                  / {selectedStar.zone}
                </span>
              </span>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label="Cerrar detalle"
                className="inline-flex h-6 w-6 cursor-pointer items-center justify-center text-[var(--muted)] hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text)]/90">
              {selectedUsageText}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pie astronómico limpio (sin duplicar la tarjeta) */}
      <div className="mt-2 flex items-center justify-between gap-3 border-t border-[var(--line)] pt-3 font-mono text-[11px] text-[var(--muted)]">
        <span className="truncate">
          {hoveredId && activeStar ? (
            <>
              <span className="text-[var(--accent-bright)]">
                {activeStar.bayer} · {activeStar.label}
              </span>{" "}
              <span className="text-[var(--accent)]">[{activeStar.zone}]</span>
              {" — clic para ver dónde se usó"}
            </>
          ) : selectedStar ? (
            <>
              <span className="text-[var(--accent)]">CONSTELACIÓN · STACK</span>
              {" — clic en otra estrella o fuera para cerrar"}
            </>
          ) : (
            <>
              <span className="text-[var(--accent)]">CONSTELACIÓN · STACK</span>{" "}
              — hacé clic en una estrella para ver dónde se usó
            </>
          )}
        </span>
        <span className="hidden shrink-0 text-[10px] tracking-widest uppercase opacity-75 sm:inline">
          {selectedStar ? "ESC · cerrar" : `${stars.length} tecnologías`}
        </span>
      </div>
    </div>
  );
}
