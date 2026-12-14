"use client";

import { useEffect, useRef, useState } from "react";
import { blackHoleField } from "@/components/BlackHoleBackdrop";

type CursorMode = "default" | "interactive" | "constellation";

interface TrailPoint {
  x: number;
  y: number;
  age: number;
  maxAge: number;
  intensity: number;
  warm: number; // 0 = azul espacial, 1 = ámbar Nolan
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  age: number;
  maxAge: number;
  warm: number;
  sucked?: boolean;
}

export function CosmicCursor() {
  const trailCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef<HTMLDivElement | null>(null);
  const pointerWarpRef = useRef<HTMLDivElement | null>(null);
  const starPathRef = useRef<SVGPathElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const ringWarpRef = useRef<HTMLDivElement | null>(null);
  const ringPathRef = useRef<SVGPathElement | null>(null);

  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [starLocked, setStarLocked] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [streaking, setStreaking] = useState(false);

  const streakingRef = useRef(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    document.documentElement.classList.add("has-custom-cursor");

    const canvas = trailCanvasRef.current;
    const ctx = canvas?.getContext("2d") ?? null;
    let cw = 0;
    let ch = 0;

    const resizeCanvas = () => {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = window.innerWidth;
      ch = window.innerHeight;
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCanvas();

    const target = { x: -400, y: -400 };
    const prevTarget = { x: -400, y: -400 };
    const vis = { x: -400, y: -400 };
    const smoothGlow = { x: -400, y: -400 };
    const smoothRing = { x: -400, y: -400 };
    let initialized = false;
    let rafId = 0;
    let lastNow = performance.now();
    let lastMoveNow = performance.now();
    let smoothedSpeed = 0;
    let sucking = false;
    let smoothedTidal = 0;
    let isConstellationActive = false;
    let isOverMedia = false;

    const trail: TrailPoint[] = [];
    const sparks: Spark[] = [];
    let canvasDirty = false;

    const DEFAULT_STAR_D =
      "M 10 1 C 10 7.6 12.4 10 19 10 C 12.4 10 10 12.4 10 19 C 10 12.4 7.6 10 1 10 C 7.6 10 10 7.6 10 1 Z";

    const buildRingPath = (r: number, stretch: number, pinch: number, wobbleY: number) => {
      const k = r * 0.55228;
      const tipX = r + stretch;
      const cInnerX = k + stretch * 0.34;
      const tipK = k * pinch;
      return `M ${(-r).toFixed(2)} 0 C ${(-r).toFixed(2)} ${(-k).toFixed(2)} ${(-k).toFixed(2)} ${(-r).toFixed(2)} 0 ${(-r).toFixed(2)} C ${cInnerX.toFixed(2)} ${(-r).toFixed(2)} ${tipX.toFixed(2)} ${(wobbleY - tipK).toFixed(2)} ${tipX.toFixed(2)} ${wobbleY.toFixed(2)} C ${tipX.toFixed(2)} ${(wobbleY + tipK).toFixed(2)} ${cInnerX.toFixed(2)} ${r.toFixed(2)} 0 ${r.toFixed(2)} C ${(-k).toFixed(2)} ${r.toFixed(2)} ${(-r).toFixed(2)} ${k.toFixed(2)} ${(-r).toFixed(2)} 0 Z`;
    };

    const DEFAULT_RING_D = buildRingPath(12, 0, 1, 0);

    const applyWarp = (tidal: number, angleRad: number, nowSec: number) => {
      const pWarp = pointerWarpRef.current;
      const rWarp = ringWarpRef.current;
      const sPath = starPathRef.current;
      const rPath = ringPathRef.current;

      if (tidal <= 0.005) {
        if (pWarp && pWarp.dataset.warped === "1") {
          pWarp.style.transform = "";
          pWarp.style.opacity = "";
          pWarp.style.filter = "";
          pWarp.dataset.warped = "0";
        }
        if (rWarp && rWarp.dataset.warped === "1") {
          rWarp.style.transform = "";
          rWarp.style.opacity = "";
          rWarp.style.filter = "";
          rWarp.dataset.warped = "0";
        }
        if (sPath && sPath.dataset.warped === "1") {
          sPath.setAttribute("d", DEFAULT_STAR_D);
          sPath.dataset.warped = "0";
        }
        if (rPath && rPath.dataset.warped === "1") {
          rPath.setAttribute("d", DEFAULT_RING_D);
          rPath.dataset.warped = "0";
        }
        return;
      }

      // Deformación asimétrica de UN SOLO LADO:
      // el lado exterior (lejos del agujero) queda intacto y redondo;
      // SOLO el lado interior (+X apuntando al centro del agujero negro) se estira como gota/lengua
      const t2 = tidal * tidal;
      const deg = (angleRad * 180) / Math.PI;
      const wobbleY =
        (Math.sin(nowSec * 14.0) * 1.45 + Math.cos(nowSec * 8.7) * 0.75) * tidal;

      // 1. Estrella: puntas izquierda/arriba/abajo sin estirar; SOLO la punta derecha (+X) se estira hacia adentro
      const starPull = tidal * 16 + t2 * 24;
      const ctrlInnerX = 12.4 + starPull * 0.24;
      const tipX = 19 + starPull;
      const tipY = 10 + wobbleY;
      const pinchY = Math.max(0.25, 1 - tidal * 0.55);

      if (sPath) {
        sPath.setAttribute(
          "d",
          `M 10 1 C 10 7.6 ${ctrlInnerX.toFixed(2)} ${(10 - 0.8 * pinchY).toFixed(2)} ${tipX.toFixed(2)} ${tipY.toFixed(2)} C ${ctrlInnerX.toFixed(2)} ${(10 + 0.8 * pinchY).toFixed(2)} 10 12.4 10 19 C 10 12.4 7.6 10 1 10 C 7.6 10 10 7.6 10 1 Z`
        );
        sPath.dataset.warped = "1";
      }

      if (pWarp) {
        pWarp.style.transform = `rotate(${deg.toFixed(2)}deg)`;
        pWarp.style.opacity = "1";
        pWarp.style.filter = `drop-shadow(0 0 ${(5 + tidal * 13).toFixed(1)}px rgba(255, 162, 62, ${(0.45 + tidal * 0.5).toFixed(2)})) drop-shadow(0 0 ${(3 + tidal * 7).toFixed(1)}px rgba(255, 232, 195, ${(0.45 + tidal * 0.5).toFixed(2)}))`;
        pWarp.dataset.warped = "1";
      }

      // 2. Aro orbital: semicírculo exterior perfecto sin estirar; SOLO la cara interior se estira en lágrima hacia adentro
      const ringPull = tidal * 18 + t2 * 24;
      const ringPinch = Math.max(0.28, 1 - tidal * 0.62);
      if (rPath) {
        rPath.setAttribute(
          "d",
          buildRingPath(12, ringPull, ringPinch, wobbleY * 1.15)
        );
        rPath.dataset.warped = "1";
      }

      if (rWarp) {
        rWarp.style.transform = `rotate(${deg.toFixed(2)}deg)`;
        rWarp.style.opacity = "1";
        rWarp.style.filter = `hue-rotate(-175deg) saturate(${(1.2 + tidal * 1.35).toFixed(2)}) drop-shadow(0 0 ${(5 + tidal * 11).toFixed(1)}px rgba(255, 148, 48, ${(0.4 + tidal * 0.5).toFixed(2)}))`;
        rWarp.dataset.warped = "1";
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
      lastNow = now;
      const nowSec = now * 0.001;

      // Gravedad y órbita en el horizonte de sucesos (solo debajo de la línea de corte y fuera de imágenes)
      const bhActive =
        initialized &&
        !reducedMotion.matches &&
        !isConstellationActive &&
        !isOverMedia &&
        blackHoleField.active &&
        target.y > Math.max(0, blackHoleField.sectionTop) &&
        target.y < blackHoleField.sectionBottom;

      const idleSec = (now - lastMoveNow) * 0.001;
      const hr = Math.max(60, blackHoleField.horizonR);
      const orbitR = hr * 1.34;
      let orbitBlend = 0;
      let orbitTangentAngle = 0;

      if (bhActive && idleSec > 10.0) {
        sucking = true;
        const rx = vis.x - blackHoleField.cx;
        const ry = vis.y - blackHoleField.cy;
        const dist = Math.hypot(rx, ry);
        const theta = dist > 0.5 ? Math.atan2(ry, rx) : 0;

        // Rampa suave desde velocidad 0 hasta capturar en órbita sobre el horizonte de sucesos
        const ramp = Math.min(1, (idleSec - 10.0) / 1.4);
        const maxSpan = Math.max(cw, ch) * 0.68;
        const prox = Math.max(0, Math.min(1, 1 - Math.max(0, dist - orbitR) / maxSpan));

        // Movimiento radial amortiguado que se clava exactamente en el borde luminoso (orbitR)
        const radialErr = orbitR - dist;
        const maxRadialSpeed = (48 + 310 * Math.pow(prox, 1.55)) * ramp;
        const radialSpeed =
          Math.sign(radialErr) *
          Math.min(Math.abs(radialErr) * 3.4, maxRadialSpeed);
        const nextR = Math.max(orbitR * 0.92, dist + radialSpeed * dt);

        // Velocidad angular: casi nula lejos y acelerando al quedar orbitando el horizonte de sucesos
        const nearOrbit = Math.exp(-Math.abs(nextR - orbitR) / (orbitR * 1.1));
        orbitBlend = nearOrbit * ramp;
        const omega = (0.14 + 2.05 * nearOrbit) * ramp;
        const nextTheta = theta + omega * dt;

        vis.x = blackHoleField.cx + Math.cos(nextTheta) * nextR;
        vis.y = blackHoleField.cy + Math.sin(nextTheta) * nextR;
        orbitTangentAngle = nextTheta + Math.PI / 2;
      } else {
        sucking = false;
        const dxRet = target.x - vis.x;
        const dyRet = target.y - vis.y;
        const distRet = Math.hypot(dxRet, dyRet);
        if (distRet < 1.5) {
          vis.x = target.x;
          vis.y = target.y;
        } else {
          // Rescate rápido y limpio cuando movés el mouse
          const ease = 1 - Math.exp(-28 * dt);
          vis.x += dxRet * ease;
          vis.y += dyRet * ease;
        }
      }

      // Calcular deformación por marea dentro de la zona naranja / horizonte de sucesos
      let targetTidal = 0;
      let warpAngle = 0;

      if (bhActive) {
        const dx = vis.x - blackHoleField.cx;
        const dy = vis.y - blackHoleField.cy;
        const dist = Math.hypot(dx, dy);
        // Siempre perpendicular al borde del círculo (apuntando directo al centro del agujero negro)
        warpAngle = Math.atan2(-dy, -dx);

        const cosT = Math.cos(blackHoleField.tilt);
        const sinT = Math.sin(blackHoleField.tilt);
        const lx = dx * cosT - dy * sinT;
        const ly = dx * sinT + dy * cosT;

        // Silueta real de la zona naranja: arcos superior/inferior + alas inclinadas del disco
        const archDist = dist / (hr * 1.78);
        const wingDist = Math.hypot(lx / (hr * 3.05), ly / (hr * 0.9));
        const orangeDist = Math.min(archDist, wingDist);

        if (orangeDist < 1.0) {
          targetTidal = Math.pow(Math.max(0, Math.min(1, 1 - orangeDist)), 0.85);
        }
        // En la órbita del horizonte mantiene una deformación bien marcada pero siempre visible
        if (dist < hr * 1.44) {
          targetTidal = Math.max(targetTidal, 0.72);
        }
      }

      const tidalEase = targetTidal > smoothedTidal ? 0.2 : 0.16;
      smoothedTidal += (targetTidal - smoothedTidal) * tidalEase;
      if (smoothedTidal < 0.004 && targetTidal === 0) smoothedTidal = 0;

      applyWarp(smoothedTidal, warpAngle, nowSec);

      if (pointerRef.current && initialized) {
        pointerRef.current.style.transform = `translate3d(${vis.x}px, ${vis.y}px, 0) translate(-50%, -50%)`;
      }

      smoothGlow.x += (vis.x - smoothGlow.x) * 0.18;
      smoothGlow.y += (vis.y - smoothGlow.y) * 0.18;

      // Mantiene el aro unido a la estrella cuando orbita o se deforma
      const ringFollow = sucking || smoothedTidal > 0.02 ? 0.88 : 0.32;
      smoothRing.x += (vis.x - smoothRing.x) * ringFollow;
      smoothRing.y += (vis.y - smoothRing.y) * ringFollow;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${smoothGlow.x}px, ${smoothGlow.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${smoothRing.x}px, ${smoothRing.y}px, 0) translate(-50%, -50%)`;
      }

      // Velocidad del cursor (px/seg) para estrella fugaz + plasma en la zona naranja / órbita
      if (initialized) {
        const dx = target.x - prevTarget.x;
        const dy = target.y - prevTarget.y;
        const dist = Math.hypot(dx, dy);
        const instantSpeed = dist / dt;
        smoothedSpeed += (instantSpeed - smoothedSpeed) * 0.28;

        const isFast = !reducedMotion.matches && !sucking && smoothedSpeed > 950;
        if (isFast !== streakingRef.current) {
          streakingRef.current = isFast;
          setStreaking(isFast);
        }

        if (!reducedMotion.matches && !sucking && smoothedSpeed > 720 && dist > 3) {
          const intensity = Math.min(1, (smoothedSpeed - 720) / 1400);
          trail.push({
            x: vis.x,
            y: vis.y,
            age: 0,
            maxAge: 0.22 + intensity * 0.12,
            intensity,
            warm: smoothedTidal,
          });
          if (trail.length > 26) trail.shift();

          // Chispas finas de polvo estelar al moverse muy rápido
          if (intensity > 0.22 && Math.random() < 0.55 + intensity * 0.35) {
            const perpX = -dy / dist;
            const perpY = dx / dist;
            const spread = (Math.random() - 0.5) * 38;
            sparks.push({
              x: vis.x + (Math.random() - 0.5) * 4,
              y: vis.y + (Math.random() - 0.5) * 4,
              vx: -dx * 2.2 + perpX * spread,
              vy: -dy * 2.2 + perpY * spread,
              size: 0.75 + Math.random() * 1.15,
              age: 0,
              maxAge: 0.24 + Math.random() * 0.22,
              warm: smoothedTidal,
            });
            if (sparks.length > 44) sparks.shift();
          }
        }

        // Estela cálida y sutil SOLO cuando ya está orbitando el horizonte de sucesos
        if (sucking && orbitBlend > 0.55) {
          trail.push({
            x: vis.x,
            y: vis.y,
            age: 0,
            maxAge: 0.28,
            intensity: 0.36 * orbitBlend,
            warm: 1,
          });
          if (trail.length > 22) trail.shift();
        }

        // Filamentos finos de plasma ámbar arrancados del cursor dentro de la zona naranja
        if (bhActive && smoothedTidal > 0.12) {
          const spawnChance = 0.22 + smoothedTidal * 0.45;
          if (Math.random() < spawnChance) {
            const toX = blackHoleField.cx - vis.x;
            const toY = blackHoleField.cy - vis.y;
            const toD = Math.max(1, Math.hypot(toX, toY));
            const ux = toX / toD;
            const uy = toY / toD;

            if (sucking && orbitBlend > 0.45) {
              // Chispas tangenciales que se desprenden hacia atrás mientras orbita el horizonte
              const backX = -Math.cos(orbitTangentAngle);
              const backY = -Math.sin(orbitTangentAngle);
              const spread = (Math.random() - 0.5) * 34;
              sparks.push({
                x: vis.x + (Math.random() - 0.5) * 4,
                y: vis.y + (Math.random() - 0.5) * 4,
                vx: backX * (85 + Math.random() * 65) + ux * 28 + spread,
                vy: backY * (85 + Math.random() * 65) + uy * 28 + spread,
                size: 0.75 + Math.random() * 1.1,
                age: 0,
                maxAge: 0.26 + Math.random() * 0.24,
                warm: 1,
              });
            } else {
              const jitter = (Math.random() - 0.5) * 20;
              const speed = 110 + smoothedTidal * 240;
              sparks.push({
                x: vis.x + (Math.random() - 0.5) * 5,
                y: vis.y + (Math.random() - 0.5) * 5,
                vx: ux * speed - uy * jitter,
                vy: uy * speed + ux * jitter,
                size: 0.75 + Math.random() * (1.0 + smoothedTidal * 0.65),
                age: 0,
                maxAge: 0.2 + Math.random() * 0.22,
                warm: Math.min(1, 0.65 + smoothedTidal * 0.35),
                sucked: true,
              });
            }
            if (sparks.length > 44) sparks.shift();
          }
        }

        prevTarget.x = target.x;
        prevTarget.y = target.y;
      }

      // Dibujo de la estela fugaz y filamentos gravitacionales en canvas (0% GPU en reposo)
      if (ctx && (trail.length > 0 || sparks.length > 0 || canvasDirty)) {
        ctx.clearRect(0, 0, cw, ch);
        canvasDirty = trail.length > 0 || sparks.length > 0;

        for (let i = trail.length - 1; i >= 0; i--) {
          trail[i].age += dt;
          if (trail[i].age >= trail[i].maxAge) {
            trail.splice(i, 1);
          }
        }

        if (trail.length >= 2) {
          ctx.save();
          ctx.lineCap = "round";
          ctx.lineJoin = "round";

          for (let i = 1; i < trail.length; i++) {
            const p0 = trail[i - 1];
            const p1 = trail[i];
            const life0 = Math.max(0, 1 - p0.age / p0.maxAge);
            const life1 = Math.max(0, 1 - p1.age / p1.maxAge);
            const t = i / (trail.length - 1);
            const alpha = Math.min(life0, life1) * t * p1.intensity;
            if (alpha <= 0.01) continue;

            const w = p1.warm;
            const rOut = Math.round(126 + (255 - 126) * w);
            const gOut = Math.round(178 + (152 - 178) * w);
            const bOut = Math.round(255 + (52 - 255) * w);

            // Halo exterior (azul espacial o ámbar Gargantua)
            ctx.strokeStyle = `rgba(${rOut}, ${gOut}, ${bOut}, ${alpha * 0.48})`;
            ctx.lineWidth = 1.2 + t * 6.5 * p1.intensity;
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.stroke();

            // Núcleo incandescente fino
            const gCore = Math.round(252 - 14 * w);
            const bCore = Math.round(255 - 48 * w);
            ctx.strokeStyle = `rgba(255, ${gCore}, ${bCore}, ${alpha * 0.92})`;
            ctx.lineWidth = 0.6 + t * 2.3 * p1.intensity;
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.stroke();
          }

          ctx.restore();
        }

        // Chispas de polvo estelar / plasma desgarrado hacia el agujero negro
        for (let i = sparks.length - 1; i >= 0; i--) {
          const sp = sparks[i];
          sp.age += dt;
          if (sp.age >= sp.maxAge) {
            sparks.splice(i, 1);
            continue;
          }
          if (sp.sucked && blackHoleField.active) {
            const dx = blackHoleField.cx - sp.x;
            const dy = blackHoleField.cy - sp.y;
            const d = Math.max(8, Math.hypot(dx, dy));
            sp.vx += (dx / d) * 900 * dt;
            sp.vy += (dy / d) * 900 * dt;
            sp.x += sp.vx * dt;
            sp.y += sp.vy * dt;
            if (d < 14) {
              sparks.splice(i, 1);
              continue;
            }
          } else {
            sp.x += sp.vx * dt;
            sp.y += sp.vy * dt;
            sp.vx *= 0.92;
            sp.vy *= 0.92;
          }

          const life = 1 - sp.age / sp.maxAge;
          const w = sp.warm;
          const cr = Math.round(220 + (255 - 220) * w);
          const cg = Math.round(238 + (192 - 238) * w);
          const cb = Math.round(255 + (112 - 255) * w);

          if (sp.sucked) {
            // Filamento estirado hacia la singularidad
            ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, ${life * 0.85})`;
            ctx.lineWidth = Math.max(0.7, sp.size * life * 0.9);
            ctx.beginPath();
            ctx.moveTo(sp.x, sp.y);
            ctx.lineTo(sp.x - sp.vx * 0.028, sp.y - sp.vy * 0.028);
            ctx.stroke();
          } else {
            ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${life * 0.85})`;
            ctx.beginPath();
            ctx.arc(sp.x, sp.y, sp.size * life, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    const syncModeFromElement = (el: Element | null) => {
      if (!el) {
        isConstellationActive = false;
        isOverMedia = false;
        setMode("default");
        setStarLocked(false);
        return;
      }

      isOverMedia = Boolean(
        el.closest("img, video, picture, [data-no-blackhole-warp='true']")
      );

      const constellation = el.closest<HTMLElement>(
        "[data-constellation-zone='true']"
      );
      if (constellation) {
        isConstellationActive = true;
        setMode("constellation");
        setStarLocked(constellation.getAttribute("data-star-locked") === "true");
        return;
      }

      isConstellationActive = false;
      setStarLocked(false);
      const interactive = el.closest(
        "a, button, [role='button'], [role='tab'], summary, label, input, select, textarea"
      );
      setMode(interactive ? "interactive" : "default");
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const moveDist = Math.hypot(e.clientX - target.x, e.clientY - target.y);
      target.x = e.clientX;
      target.y = e.clientY;
      if (moveDist > 1.5 || !initialized) {
        lastMoveNow = performance.now();
        sucking = false;
      }

      if (!initialized) {
        prevTarget.x = e.clientX;
        prevTarget.y = e.clientY;
        vis.x = e.clientX;
        vis.y = e.clientY;
        smoothGlow.x = e.clientX;
        smoothGlow.y = e.clientY;
        smoothRing.x = e.clientX;
        smoothRing.y = e.clientY;
        initialized = true;
      }

      // Actualización inmediata 0ms cuando no está regresando desde el agujero negro
      if (Math.hypot(target.x - vis.x, target.y - vis.y) < 12) {
        vis.x = e.clientX;
        vis.y = e.clientY;
        if (pointerRef.current) {
          pointerRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
        }
      }

      setVisible(true);
      syncModeFromElement(e.target instanceof Element ? e.target : null);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      lastMoveNow = performance.now();
      sucking = false;
      vis.x = e.clientX;
      vis.y = e.clientY;
      target.x = e.clientX;
      target.y = e.clientY;
      if (pointerRef.current) {
        pointerRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }
      setPressed(true);
      syncModeFromElement(e.target instanceof Element ? e.target : null);
    };

    const onPointerUp = () => {
      setPressed(false);
    };

    const onLeaveWindow = () => {
      setVisible(false);
      setPressed(false);
      setMode("default");
      setStarLocked(false);
      streakingRef.current = false;
      setStreaking(false);
    };

    const observer = new MutationObserver(() => {
      if (!initialized) return;
      syncModeFromElement(document.elementFromPoint(target.x, target.y));
    });
    observer.observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: ["data-star-locked"],
    });

    rafId = requestAnimationFrame(tick);
    window.addEventListener("resize", resizeCanvas, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeaveWindow);
    window.addEventListener("blur", onLeaveWindow);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.documentElement.removeEventListener("mouseleave", onLeaveWindow);
      window.removeEventListener("blur", onLeaveWindow);
    };
  }, []);

  const inConstellation = mode === "constellation";
  const isInteractive = mode === "interactive";

  return (
    <>
      {/* Luz ambiental global que sigue al cursor en toda la página */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[5] h-[220px] w-[220px] rounded-full will-change-transform"
        style={{
          opacity: visible ? (inConstellation ? 1 : 0.85) : 0,
          background:
            "radial-gradient(circle, rgba(169, 206, 255, 0.2) 0%, rgba(91, 156, 255, 0.08) 42%, rgba(91, 156, 255, 0) 72%)",
          transition: "opacity 320ms ease",
        }}
      />

      {/* Estela luminosa + chispas cuando el cursor se mueve rápido (efecto estrella fugaz) */}
      <canvas
        ref={trailCanvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[58] block h-full w-full"
      />

      {/* Aro orbital suave del cursor fuera de la constelación (se deforma solo hacia adentro cerca del agujero negro) */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[59] will-change-transform"
      >
        <div ref={ringWarpRef} className="will-change-transform">
          <div
            style={{
              opacity: visible && !inConstellation && !streaking ? 1 : 0,
              transform:
                visible && !inConstellation && !streaking
                  ? pressed
                    ? "scale(0.8)"
                    : isInteractive
                    ? "scale(1.5)"
                    : "scale(1)"
                  : "scale(1.45)",
              transition:
                "opacity 180ms ease, transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="-12 -12 24 24"
              className="block overflow-visible"
              style={{
                filter: isInteractive
                  ? "drop-shadow(0 0 10px rgba(126, 178, 255, 0.4))"
                  : "drop-shadow(0 0 6px rgba(126, 178, 255, 0.2))",
              }}
            >
              <path
                ref={ringPathRef}
                d="M -12 0 C -12 -6.63 -6.63 -12 0 -12 C 6.63 -12 12 -6.63 12 0 C 12 6.63 6.63 12 0 12 C -6.63 12 -12 6.63 -12 0 Z"
                fill={isInteractive ? "rgba(126, 178, 255, 0.1)" : "none"}
                stroke={
                  isInteractive
                    ? "rgba(212, 232, 255, 0.82)"
                    : "rgba(169, 206, 255, 0.48)"
                }
                strokeWidth={isInteractive ? 0.95 : 1}
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Puntero preciso 1:1 (estrellita minimalista fuera / mira circular dentro de la constelación) */}
      <div
        ref={pointerRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[60] will-change-transform"
      >
        <div
          ref={pointerWarpRef}
          className="relative flex items-center justify-center will-change-transform"
        >
          {/* Puntero estelar limpio para navegar el sitio */}
          <div
            className="absolute"
            style={{
              opacity: visible && !inConstellation ? 1 : 0,
              transform:
                visible && !inConstellation
                  ? pressed
                    ? "scale(0.75) rotate(45deg)"
                    : streaking
                    ? "scale(1.28) rotate(22deg)"
                    : isInteractive
                    ? "scale(1.2) rotate(45deg)"
                    : "scale(1) rotate(0deg)"
                  : "scale(0.35) rotate(45deg)",
              transition:
                "opacity 180ms ease, transform 240ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 20 20"
              className="block overflow-visible"
              style={{
                filter: streaking
                  ? "drop-shadow(0 0 10px rgba(255, 255, 255, 1)) drop-shadow(0 0 16px rgba(126, 178, 255, 0.9))"
                  : "drop-shadow(0 0 6px rgba(194, 224, 255, 0.9))",
                transition: "filter 180ms ease",
              }}
            >
              <path
                ref={starPathRef}
                d="M 10 1 C 10 7.6 12.4 10 19 10 C 12.4 10 10 12.4 10 19 C 10 12.4 7.6 10 1 10 C 7.6 10 10 7.6 10 1 Z"
                fill="#ffffff"
              />
            </svg>
          </div>

          {/* Mira astronómica circular al entrar a una constelación */}
          <div
            style={{
              opacity: visible && inConstellation ? 1 : 0,
              transform:
                visible && inConstellation
                  ? starLocked
                    ? pressed
                      ? "scale(1.38) rotate(45deg)"
                      : "scale(1.52) rotate(45deg)"
                    : pressed
                    ? "scale(0.92) rotate(0deg)"
                    : "scale(1) rotate(0deg)"
                  : "scale(0.45) rotate(-25deg)",
              transition:
                "opacity 220ms ease, transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <svg
              width="38"
              height="38"
              viewBox="0 0 44 44"
              className="block overflow-visible"
              style={{
                filter: starLocked
                  ? "drop-shadow(0 0 8px rgba(194, 224, 255, 0.9))"
                  : "drop-shadow(0 0 6px rgba(126, 178, 255, 0.65))",
                transition: "filter 220ms ease",
              }}
            >
              {/* Aro exterior de la mira */}
              <circle
                cx="22"
                cy="22"
                r="14.5"
                fill="none"
                stroke={starLocked ? "#ffffff" : "#cfe4ff"}
                strokeWidth="1.5"
                strokeOpacity={starLocked ? 0.96 : 0.85}
              />

              {/* 4 agujas afinadas hacia adentro (arriba, derecha, abajo, izquierda) */}
              {[0, 90, 180, 270].map((deg) => (
                <path
                  key={deg}
                  d="M 21.05 3.4 C 21.05 2.35 22.95 2.35 22.95 3.4 L 22.5 8.6 L 22 15.8 L 21.5 8.6 Z"
                  transform={`rotate(${deg} 22 22)`}
                  fill={starLocked ? "#ffffff" : "#cfe4ff"}
                  fillOpacity={starLocked ? 0.98 : 0.88}
                />
              ))}
            </svg>
          </div>
        </div>
      </div>
    </>
  );
}
