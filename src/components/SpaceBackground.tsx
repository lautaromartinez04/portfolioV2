"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  twinkleAmp: number;
  driftX: number;
  driftY: number;
  parallax: number;
  scrollFactor: number;
  color: readonly [number, number, number];
  glow: boolean;
  sparkle: boolean;
}

interface NebulaPuff {
  x: number;
  y: number;
  rx: number;
  ry: number;
  angle: number;
  color: readonly [number, number, number];
  alpha: number;
  parallax: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
}

const STAR_COLORS: readonly (readonly [number, number, number])[] = [
  [252, 250, 255], // blanco estelar
  [208, 228, 255], // azul estelar
  [255, 212, 236], // rosado tenue
  [234, 210, 255], // lavanda suave
  [255, 240, 224], // cálida
];

const NEBULA_PALETTE: readonly (readonly [number, number, number])[] = [
  [244, 108, 182], // rosa nebulosa
  [255, 152, 210], // rosita luminoso
  [206, 72, 168],  // magenta cósmico
  [146, 62, 178],  // violeta profundo
  [255, 188, 228], // núcleo rosado claro
];

function rand(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function gaussian(): number {
  return (Math.random() + Math.random() + Math.random() - 1.5) * 0.66;
}

function pickStarColor(): readonly [number, number, number] {
  const r = Math.random();
  if (r < 0.5) return STAR_COLORS[0];
  if (r < 0.74) return STAR_COLORS[1];
  if (r < 0.88) return STAR_COLORS[2];
  if (r < 0.95) return STAR_COLORS[3];
  return STAR_COLORS[4];
}

export function SpaceBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let width = 0;
    let height = 0;
    let dpr = 1;
    let stars: Star[] = [];
    let nebulaPuffs: NebulaPuff[] = [];
    let shootingStars: ShootingStar[] = [];
    let nextShootingAt = 0;
    let rafId = 0;
    let lastTime = 0;

    const pointer = { targetX: 0, targetY: 0, x: 0, y: 0 };
    let scrollY = window.scrollY;
    let smoothScrollY = scrollY;

    const buildScene = () => {
      const area = width * height;
      const baseCount = Math.max(180, Math.min(480, Math.round(area / 3500)));
      const bandCount = Math.round(baseCount * 0.65);

      stars = [];

      // Estrellas de fondo por todo el cielo
      for (let i = 0; i < baseCount; i++) {
        const depth = Math.random();
        const isHero = depth > 0.93 && Math.random() > 0.4;
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: isHero ? rand(1.4, 2.2) : 0.4 + depth * 1.1,
          alpha: isHero ? rand(0.75, 1) : 0.22 + depth * 0.62,
          twinkleSpeed: rand(0.4, 1.6),
          twinklePhase: rand(0, Math.PI * 2),
          twinkleAmp: isHero ? rand(0.18, 0.34) : rand(0.08, 0.26),
          driftX: (0.35 + depth * 1.2) * -0.45,
          driftY: (0.18 + depth * 0.5) * 0.2,
          parallax: depth * 16,
          scrollFactor: 0.02 + depth * 0.09,
          color: pickStarColor(),
          glow: isHero,
          sparkle: isHero && Math.random() > 0.5,
        });
      }

      // Banda diagonal galáctica con alta densidad de estrellas pequeñas
      for (let i = 0; i < bandCount; i++) {
        const t = Math.random();
        const spread = gaussian() * Math.min(width, height) * 0.24;
        const cx = width * (0.04 + t * 0.96);
        const cy = height * (0.9 - t * 0.78);
        const depth = rand(0.1, 0.65);

        stars.push({
          x: cx + spread * 0.48,
          y: cy + spread * 0.88,
          radius: rand(0.35, 1.1),
          alpha: rand(0.18, 0.68),
          twinkleSpeed: rand(0.35, 1.3),
          twinklePhase: rand(0, Math.PI * 2),
          twinkleAmp: rand(0.08, 0.22),
          driftX: -0.3 * (0.4 + depth),
          driftY: 0.14 * (0.4 + depth),
          parallax: depth * 9,
          scrollFactor: 0.015 + depth * 0.045,
          color: pickStarColor(),
          glow: false,
          sparkle: false,
        });
      }

      // Galaxia / nebulosa rosita orgánica formada por múltiples bolsas de gas cósmico
      const minDim = Math.min(width, height);
      nebulaPuffs = [];

      // 22 nubes suaves a lo largo de la banda galáctica diagonal
      for (let i = 0; i < 22; i++) {
        const t = i / 21;
        const jitterX = gaussian() * width * 0.1;
        const jitterY = gaussian() * height * 0.1;
        const cx = width * (0.14 + t * 0.78) + jitterX;
        const cy = height * (0.86 - t * 0.7) + jitterY;

        // Más luminosidad y tamaño cerca del centro-derecha de la galaxia
        const centerBoost = 1 - Math.abs(t - 0.62) * 0.75;
        const color =
          i % 5 === 0
            ? NEBULA_PALETTE[4]
            : NEBULA_PALETTE[i % (NEBULA_PALETTE.length - 1)];

        nebulaPuffs.push({
          x: cx,
          y: cy,
          rx: minDim * rand(0.24, 0.44) * (0.75 + centerBoost * 0.4),
          ry: minDim * rand(0.11, 0.22) * (0.75 + centerBoost * 0.35),
          angle: -0.52 + rand(-0.28, 0.28),
          color,
          alpha: rand(0.08, 0.15) * (0.75 + centerBoost * 0.45),
          parallax: rand(5, 16),
        });
      }

      // Núcleos rosados más definidos para dar profundidad de galaxia real
      nebulaPuffs.push(
        {
          x: width * 0.75,
          y: height * 0.29,
          rx: minDim * 0.34,
          ry: minDim * 0.18,
          angle: -0.46,
          color: [255, 142, 206],
          alpha: 0.2,
          parallax: 14,
        },
        {
          x: width * 0.56,
          y: height * 0.48,
          rx: minDim * 0.3,
          ry: minDim * 0.14,
          angle: -0.5,
          color: [244, 112, 188],
          alpha: 0.16,
          parallax: 11,
        },
        {
          x: width * 0.79,
          y: height * 0.25,
          rx: minDim * 0.16,
          ry: minDim * 0.09,
          angle: -0.38,
          color: [255, 208, 238],
          alpha: 0.18,
          parallax: 18,
        }
      );
    };

    const spawnShootingStar = (now: number) => {
      const startX = rand(width * 0.32, width * 0.98);
      const startY = rand(height * 0.04, height * 0.42);
      const angle = rand(Math.PI * 0.68, Math.PI * 0.82);
      const speed = rand(680, 1020);

      shootingStars.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: rand(95, 175),
        life: 0,
        maxLife: rand(0.55, 0.95),
      });

      nextShootingAt = now + rand(6500, 13000);
    };

    const drawNebulae = () => {
      ctx.save();
      ctx.globalCompositeOperation = "screen";

      for (const puff of nebulaPuffs) {
        ctx.save();
        const ox = puff.x + pointer.x * puff.parallax;
        const oy = puff.y + pointer.y * puff.parallax;
        ctx.translate(ox, oy);
        ctx.rotate(puff.angle);
        ctx.scale(1, puff.ry / puff.rx);

        const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, puff.rx);
        const [r, g, b] = puff.color;
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${puff.alpha})`);
        grad.addColorStop(0.42, `rgba(${r}, ${g}, ${b}, ${puff.alpha * 0.46})`);
        grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, puff.rx, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.restore();
    };

    const drawFourPointStar = (
      cx: number,
      cy: number,
      outerR: number,
      waistRatio: number,
      rotation = 0
    ) => {
      const k = outerR * waistRatio;
      if (rotation !== 0) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(rotation);
        ctx.beginPath();
        ctx.moveTo(0, -outerR);
        ctx.bezierCurveTo(0, -k, k, 0, outerR, 0);
        ctx.bezierCurveTo(k, 0, 0, k, 0, outerR);
        ctx.bezierCurveTo(0, k, -k, 0, -outerR, 0);
        ctx.bezierCurveTo(-k, 0, 0, -k, 0, -outerR);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      } else {
        ctx.beginPath();
        ctx.moveTo(cx, cy - outerR);
        ctx.bezierCurveTo(cx, cy - k, cx + k, cy, cx + outerR, cy);
        ctx.bezierCurveTo(cx + k, cy, cx, cy + k, cx, cy + outerR);
        ctx.bezierCurveTo(cx, cy + k, cx - k, cy, cx - outerR, cy);
        ctx.bezierCurveTo(cx - k, cy, cx, cy - k, cx, cy - outerR);
        ctx.closePath();
        ctx.fill();
      }
    };

    const drawMiniStar = (cx: number, cy: number, outerR: number) => {
      const inner = outerR * 0.28;
      ctx.beginPath();
      ctx.moveTo(cx, cy - outerR);
      ctx.lineTo(cx + inner, cy - inner);
      ctx.lineTo(cx + outerR, cy);
      ctx.lineTo(cx + inner, cy + inner);
      ctx.lineTo(cx, cy + outerR);
      ctx.lineTo(cx - inner, cy + inner);
      ctx.lineTo(cx - outerR, cy);
      ctx.lineTo(cx - inner, cy - inner);
      ctx.closePath();
      ctx.fill();
    };

    const drawStars = (nowSec: number, dt: number) => {
      const animate = !reducedMotion.matches;

      for (const s of stars) {
        if (animate && dt > 0) {
          s.x += s.driftX * dt;
          s.y += s.driftY * dt;

          if (s.x < -20) s.x = width + 20;
          if (s.x > width + 20) s.x = -20;
          if (s.y < -20) s.y = height + 20;
          if (s.y > height + 20) s.y = -20;
        }

        const twinkle = animate
          ? Math.sin(nowSec * s.twinkleSpeed + s.twinklePhase) * s.twinkleAmp
          : 0;
        const alpha = Math.max(0.08, Math.min(1, s.alpha + twinkle));

        const x = s.x + pointer.x * s.parallax;
        const rawY = s.y + pointer.y * s.parallax - smoothScrollY * s.scrollFactor;
        const wrapH = height + 40;
        const y = ((((rawY + 20) % wrapH) + wrapH) % wrapH) - 20;
        const [r, g, b] = s.color;

        if (s.glow) {
          // Halo luminoso suave
          const halo = ctx.createRadialGradient(x, y, 0, x, y, s.radius * 5.2);
          halo.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${alpha * 0.5})`);
          halo.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(x, y, s.radius * 5.2, 0, Math.PI * 2);
          ctx.fill();

          // Estrella de 8 puntas afinadas (rayos diagonales + 4 puntas principales)
          const mainTip = s.radius * (s.sparkle ? 4.5 : 3.4);
          const diagTip = mainTip * 0.52;

          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha * 0.58})`;
          drawFourPointStar(x, y, diagTip, 0.18, Math.PI / 4);

          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
          drawFourPointStar(x, y, mainTip, 0.19);

          // Núcleo blanco brillante
          ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, alpha * 1.05)})`;
          ctx.beginPath();
          ctx.arc(x, y, s.radius * 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else if (s.radius >= 0.85) {
          // Estrellas medianas con silueta limpia de 4 puntas (✦)
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
          drawFourPointStar(x, y, s.radius * 2.45, 0.21);
        } else {
          // Estrellitas lejanas en forma de destello pequeño de 4 puntas
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
          drawMiniStar(x, y, s.radius * 2.1);
        }
      }
    };

    const drawShootingStars = (now: number, dt: number) => {
      if (reducedMotion.matches) return;

      if (now >= nextShootingAt && shootingStars.length === 0) {
        spawnShootingStar(now);
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const m = shootingStars[i];
        m.life += dt;
        m.x += m.vx * dt;
        m.y += m.vy * dt;

        const progress = m.life / m.maxLife;
        if (progress >= 1) {
          shootingStars.splice(i, 1);
          continue;
        }

        const fade = Math.sin(progress * Math.PI);
        const speed = Math.hypot(m.vx, m.vy);
        const tx = m.x - (m.vx / speed) * m.length;
        const ty = m.y - (m.vy / speed) * m.length;

        const grad = ctx.createLinearGradient(m.x, m.y, tx, ty);
        grad.addColorStop(0, `rgba(255, 244, 252, ${0.9 * fade})`);
        grad.addColorStop(0.35, `rgba(244, 152, 208, ${0.48 * fade})`);
        grad.addColorStop(1, "rgba(244, 152, 208, 0)");

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tx, ty);
        ctx.stroke();

        // Pequeña estrella brillante en la punta de la estrella fugaz
        ctx.fillStyle = `rgba(255, 250, 255, ${0.95 * fade})`;
        drawFourPointStar(m.x, m.y, 4.2, 0.2);
      }
    };

    const renderFrame = (now: number, dt: number) => {
      ctx.clearRect(0, 0, width, height);

      pointer.x += (pointer.targetX - pointer.x) * 0.045;
      pointer.y += (pointer.targetY - pointer.y) * 0.045;
      smoothScrollY += (scrollY - smoothScrollY) * 0.08;

      drawNebulae();
      drawStars(now * 0.001, dt);
      drawShootingStars(now, dt);
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildScene();
      renderFrame(performance.now(), 0);
    };

    const loop = (now: number) => {
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0;
      lastTime = now;
      renderFrame(now, dt);
      rafId = requestAnimationFrame(loop);
    };

    const start = () => {
      if (rafId || reducedMotion.matches) return;
      lastTime = performance.now();
      nextShootingAt = lastTime + rand(3500, 8000);
      rafId = requestAnimationFrame(loop);
    };

    const stop = () => {
      if (!rafId) return;
      cancelAnimationFrame(rafId);
      rafId = 0;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion.matches) return;
      pointer.targetX = (e.clientX / Math.max(1, width) - 0.5) * -1.4;
      pointer.targetY = (e.clientY / Math.max(1, height) - 0.5) * -1.4;
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };

    const onMotionChange = () => {
      if (reducedMotion.matches) {
        stop();
        shootingStars = [];
        pointer.targetX = 0;
        pointer.targetY = 0;
        pointer.x = 0;
        pointer.y = 0;
        renderFrame(performance.now(), 0);
      } else {
        start();
      }
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    reducedMotion.addEventListener("change", onMotionChange);

    resize();
    start();

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reducedMotion.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <div className="space-atmosphere" />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 block h-full w-full"
      />
    </div>
  );
}
