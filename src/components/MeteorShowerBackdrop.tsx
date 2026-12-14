"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  phase: number;
  speed: number;
  tint: string;
  cross: boolean;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

interface Meteor {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  width: number;
  age: number;
  maxAge: number;
  brightness: number;
  layer: 0 | 1 | 2; // 0 = lejano, 1 = medio, 2 = bólido brillante
  headColor: string;
  tailRgb: string;
  sparkTimer: number;
}

const STAR_TINTS = [
  "235, 245, 255",
  "190, 220, 255",
  "160, 205, 255",
  "255, 244, 224",
  "210, 232, 255",
];

export function MeteorShowerBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sectionEl = canvas.closest("[data-meteor-section]");

    // Offscreen canvas para el cielo nocturno + Vía Láctea sutil (se dibuja solo en resize -> 0 costo por frame)
    const skyCanvas = document.createElement("canvas");
    const skyCtx = skyCanvas.getContext("2d");

    let width = 1;
    let height = 1;
    let dpr = 1;
    let stars: Star[] = [];
    let meteors: Meteor[] = [];
    let sparks: Spark[] = [];

    let rafId = 0;
    let running = false;
    let inView = true;
    let lastNow = performance.now();
    let elapsed = 0;
    let spawnAccumulator = 0;

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const buildSkyAndStars = () => {
      skyCanvas.width = width;
      skyCanvas.height = height;

      if (skyCtx) {
        // Gradiente nocturno astronómico profundo
        const bg = skyCtx.createLinearGradient(0, 0, 0, height);
        bg.addColorStop(0, "#02040a");
        bg.addColorStop(0.52, "#040a17");
        bg.addColorStop(0.84, "#071226");
        bg.addColorStop(1, "#0a1830");
        skyCtx.fillStyle = bg;
        skyCtx.fillRect(0, 0, width, height);

        // Banda diagonal muy sutil de Vía Láctea / polvo estelar
        skyCtx.save();
        skyCtx.translate(width * 0.52, height * 0.44);
        skyCtx.rotate(-0.42);
        const mw = skyCtx.createRadialGradient(
          0,
          0,
          width * 0.02,
          0,
          0,
          Math.max(width, height) * 0.62
        );
        mw.addColorStop(0, "rgba(115, 168, 255, 0.085)");
        mw.addColorStop(0.35, "rgba(74, 122, 215, 0.048)");
        mw.addColorStop(0.68, "rgba(42, 72, 145, 0.018)");
        mw.addColorStop(1, "rgba(2, 4, 10, 0)");
        skyCtx.scale(1.45, 0.42);
        skyCtx.fillStyle = mw;
        skyCtx.beginPath();
        skyCtx.arc(0, 0, Math.max(width, height) * 0.62, 0, Math.PI * 2);
        skyCtx.fill();
        skyCtx.restore();

        // Resplandor atmosférico muy tenue en el horizonte inferior
        const horizon = skyCtx.createRadialGradient(
          width * 0.5,
          height * 1.08,
          10,
          width * 0.5,
          height * 1.08,
          Math.max(width * 0.72, height * 0.55)
        );
        horizon.addColorStop(0, "rgba(56, 130, 220, 0.14)");
        horizon.addColorStop(0.5, "rgba(24, 64, 132, 0.05)");
        horizon.addColorStop(1, "rgba(2, 4, 10, 0)");
        skyCtx.fillStyle = horizon;
        skyCtx.fillRect(0, 0, width, height);
      }

      const starCount = width < 768 ? 130 : 230;
      stars = Array.from({ length: starCount }, (_, i) => {
        const bright = i < 14;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: bright ? 1.15 + Math.random() * 0.85 : 0.45 + Math.random() * 0.95,
          alpha: bright ? 0.68 + Math.random() * 0.3 : 0.22 + Math.random() * 0.52,
          phase: Math.random() * Math.PI * 2,
          speed: 0.7 + Math.random() * 1.8,
          tint: STAR_TINTS[Math.floor(Math.random() * STAR_TINTS.length)],
          cross: bright && Math.random() > 0.35,
        };
      });
    };

    const spawnMeteor = (prewarm = false) => {
      const roll = Math.random();
      const layer: 0 | 1 | 2 = roll < 0.48 ? 0 : roll < 0.84 ? 1 : 2;

      // Dirección radiante natural desde arriba-derecha hacia abajo-izquierda (~33° con leve abanico + influencia suave del mouse)
      const baseAngle = Math.PI - 0.54 + pointer.x * 0.055;
      const spread = (Math.random() - 0.5) * 0.14;
      const angle = baseAngle + spread;

      const speed =
        layer === 0
          ? 340 + Math.random() * 220
          : layer === 1
          ? 560 + Math.random() * 280
          : 760 + Math.random() * 340;

      // Origen repartido por el borde superior y el lateral derecho para cubrir toda la pantalla
      let startX: number;
      let startY: number;
      if (Math.random() < 0.7) {
        startX = width * (0.12 + Math.random() * 1.08);
        startY = -40 - Math.random() * 120;
      } else {
        startX = width + 30 + Math.random() * 120;
        startY = height * (-0.05 + Math.random() * 0.68);
      }

      const maxAge =
        layer === 0
          ? 1.1 + Math.random() * 0.9
          : layer === 1
          ? 1.0 + Math.random() * 0.85
          : 1.15 + Math.random() * 0.85;

      const age = prewarm ? Math.random() * maxAge * 0.85 : 0;
      const vx = Math.cos(angle) * speed;
      const vy = Math.sin(angle) * speed;

      // Paleta atmosférica realista: blanco-hielo, celeste ionizado y bólidos con leve matiz cian/oro
      let tailRgb = "168, 212, 255";
      let headColor = "#f5fbff";
      if (layer === 2) {
        const variant = Math.random();
        if (variant < 0.55) {
          tailRgb = "125, 224, 255";
          headColor = "#ffffff";
        } else if (variant < 0.85) {
          tailRgb = "175, 210, 255";
          headColor = "#f8fcff";
        } else {
          tailRgb = "255, 214, 152";
          headColor = "#fffaf0";
        }
      } else if (layer === 0) {
        tailRgb = "146, 186, 240";
      }

      meteors.push({
        x: startX + vx * age,
        y: startY + vy * age,
        vx,
        vy,
        length:
          layer === 0
            ? 80 + Math.random() * 90
            : layer === 1
            ? 170 + Math.random() * 150
            : 270 + Math.random() * 210,
        width:
          layer === 0
            ? 0.85 + Math.random() * 0.45
            : layer === 1
            ? 1.45 + Math.random() * 0.7
            : 2.3 + Math.random() * 0.95,
        age,
        maxAge,
        brightness:
          layer === 0
            ? 0.42 + Math.random() * 0.25
            : layer === 1
            ? 0.72 + Math.random() * 0.24
            : 0.95 + Math.random() * 0.15,
        layer,
        headColor,
        tailRgb,
        sparkTimer: 0,
      });
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = Math.max(1, window.innerWidth);
      height = Math.max(1, window.innerHeight);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildSkyAndStars();
    };

    const seedInitialShower = () => {
      meteors = [];
      sparks = [];
      const initialCount = width < 768 ? 9 : 15;
      for (let i = 0; i < initialCount; i++) {
        spawnMeteor(true);
      }
    };

    const drawFrame = (dt: number) => {
      if (!reducedMotion.matches) {
        elapsed += dt;
      }

      const ease = 1 - Math.exp(-4.5 * Math.max(dt, 0.016));
      pointer.x += (pointer.tx - pointer.x) * ease;
      pointer.y += (pointer.ty - pointer.y) * ease;

      // 1. Fondo del cielo nocturno (copia instantánea del canvas offscreen)
      ctx.globalCompositeOperation = "source-over";
      ctx.drawImage(skyCanvas, 0, 0, width, height);

      // 2. Estrellas nítidas con leve paralaje y titileo suave
      const px = -pointer.x * 11;
      const py = -pointer.y * 8;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const sx = (s.x + px + width) % width;
        const sy = (s.y + py + height) % height;
        const tw = 0.68 + 0.32 * Math.sin(elapsed * s.speed + s.phase);
        const a = s.alpha * tw;

        ctx.fillStyle = `rgba(${s.tint}, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (s.cross) {
          const arm = s.r * 4.2;
          ctx.strokeStyle = `rgba(${s.tint}, ${(a * 0.42).toFixed(3)})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(sx - arm, sy);
          ctx.lineTo(sx + arm, sy);
          ctx.moveTo(sx, sy - arm);
          ctx.lineTo(sx, sy + arm);
          ctx.stroke();
        }
      }

      // 3. Generación continua de meteoros
      const targetMax = width < 768 ? 14 : 24;
      const spawnRate = width < 768 ? 4.2 : 7.5; // meteoros por segundo
      if (!reducedMotion.matches) {
        spawnAccumulator += dt * spawnRate;
        while (spawnAccumulator >= 1) {
          spawnAccumulator -= 1;
          if (meteors.length < targetMax) {
            spawnMeteor(false);
          }
        }
      }

      // 4. Dibujo aditivo de estelas, cabezas incandescentes y chispas (cero ctx.filter, cero shadowBlur)
      ctx.globalCompositeOperation = "lighter";

      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        if (!reducedMotion.matches) {
          m.age += dt;
          m.x += m.vx * dt;
          m.y += m.vy * dt;
        }

        const progress = m.age / m.maxAge;
        const outOfBounds =
          m.x < -m.length - 120 || m.y > height + m.length + 120;
        if (progress >= 1 || outOfBounds) {
          meteors.splice(i, 1);
          continue;
        }

        // Envolvente realista: ignición suave -> pico luminoso -> desintegración gradual
        const fadeIn = Math.min(1, progress / 0.16);
        const fadeOut = Math.min(1, (1 - progress) / 0.34);
        const envelope = fadeIn * fadeOut * m.brightness;
        if (envelope <= 0.01) continue;

        const speed = Math.hypot(m.vx, m.vy) || 1;
        const dirX = m.vx / speed;
        const dirY = m.vy / speed;

        // La estela crece al entrar y se acorta al apagarse
        const curLen = m.length * (0.45 + 0.55 * fadeIn);
        const tailX = m.x - dirX * curLen;
        const tailY = m.y - dirY * curLen;

        // Halo exterior ionizado ancho (solo capas media y bólido)
        if (m.layer >= 1) {
          const haloGrad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
          haloGrad.addColorStop(0, `rgba(${m.tailRgb}, ${(envelope * 0.34).toFixed(3)})`);
          haloGrad.addColorStop(0.32, `rgba(${m.tailRgb}, ${(envelope * 0.14).toFixed(3)})`);
          haloGrad.addColorStop(1, `rgba(${m.tailRgb}, 0)`);

          ctx.strokeStyle = haloGrad;
          ctx.lineWidth = m.width * (m.layer === 2 ? 4.4 : 3.1);
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();
        }

        // Estela principal afilada con gradiente blanco -> celeste -> transparente
        const tailGrad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        tailGrad.addColorStop(0, `rgba(255, 255, 255, ${(envelope * 0.96).toFixed(3)})`);
        tailGrad.addColorStop(0.18, `rgba(${m.tailRgb}, ${(envelope * 0.78).toFixed(3)})`);
        tailGrad.addColorStop(0.6, `rgba(${m.tailRgb}, ${(envelope * 0.22).toFixed(3)})`);
        tailGrad.addColorStop(1, `rgba(${m.tailRgb}, 0)`);

        ctx.strokeStyle = tailGrad;
        ctx.lineWidth = m.width;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        // Cabeza incandescente del meteoro (pequeño radial gradient liviano)
        const headR = m.layer === 2 ? m.width * 5.2 : m.layer === 1 ? m.width * 3.2 : m.width * 2.0;
        const headGlow = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, headR);
        headGlow.addColorStop(0, `rgba(255, 255, 255, ${Math.min(1, envelope * 1.05).toFixed(3)})`);
        headGlow.addColorStop(0.35, `rgba(${m.tailRgb}, ${(envelope * 0.55).toFixed(3)})`);
        headGlow.addColorStop(1, `rgba(${m.tailRgb}, 0)`);

        ctx.fillStyle = headGlow;
        ctx.beginPath();
        ctx.arc(m.x, m.y, headR, 0, Math.PI * 2);
        ctx.fill();

        // Pequeño destello en estrella en la punta de los bólidos
        if (m.layer === 2 && envelope > 0.45) {
          const flare = headR * 1.45;
          ctx.strokeStyle = `rgba(255, 255, 255, ${(envelope * 0.45).toFixed(3)})`;
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.moveTo(m.x - flare, m.y);
          ctx.lineTo(m.x + flare, m.y);
          ctx.moveTo(m.x, m.y - flare * 0.7);
          ctx.lineTo(m.x, m.y + flare * 0.7);
          ctx.stroke();

          // Chispas que se desprenden del bólido al entrar en la atmósfera
          if (!reducedMotion.matches) {
            m.sparkTimer += dt;
            if (m.sparkTimer > 0.032 && sparks.length < 75) {
              m.sparkTimer = 0;
              const scatter = (Math.random() - 0.5) * 65;
              sparks.push({
                x: m.x - dirX * (6 + Math.random() * 18),
                y: m.y - dirY * (6 + Math.random() * 18),
                vx: m.vx * 0.14 + scatter,
                vy: m.vy * 0.14 + scatter,
                life: 0,
                maxLife: 0.35 + Math.random() * 0.42,
                size: 0.8 + Math.random() * 1.15,
                color: m.tailRgb,
              });
            }
          }
        }
      }

      // 5. Chispas residuales flotando y apagándose detrás de los bólidos
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        if (!reducedMotion.matches) {
          sp.life += dt;
          sp.x += sp.vx * dt;
          sp.y += sp.vy * dt;
          sp.vx *= 0.96;
          sp.vy *= 0.96;
        }
        const t = 1 - sp.life / sp.maxLife;
        if (t <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(${sp.color}, ${(t * 0.75).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size * (0.4 + 0.6 * t), 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";
    };

    const checkInView = () => {
      if (!sectionEl) return true;
      const rect = sectionEl.getBoundingClientRect();
      return rect.top < window.innerHeight + 240 && rect.bottom > -240;
    };

    const loop = (now: number) => {
      if (!running) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
      lastNow = now;
      drawFrame(dt);
      rafId = window.requestAnimationFrame(loop);
    };

    const syncRunningState = () => {
      const shouldRun = !document.hidden && !reducedMotion.matches && inView;
      if (shouldRun && !running) {
        running = true;
        lastNow = performance.now();
        drawFrame(0);
        rafId = window.requestAnimationFrame(loop);
      } else if (!shouldRun && running) {
        running = false;
        window.cancelAnimationFrame(rafId);
      }
    };

    const onResize = () => {
      resize();
      drawFrame(0);
      inView = checkInView();
      syncRunningState();
    };

    const onScroll = () => {
      const nextInView = checkInView();
      if (nextInView !== inView) {
        inView = nextInView;
        syncRunningState();
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.tx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pointer.ty = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };

    let io: IntersectionObserver | null = null;
    if (sectionEl && typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          inView = entry.isIntersecting;
          syncRunningState();
        },
        { rootMargin: "240px 0px" }
      );
      io.observe(sectionEl);
    }

    resize();
    seedInitialShower();
    drawFrame(0);
    inView = checkInView();
    syncRunningState();

    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", syncRunningState);

    return () => {
      running = false;
      window.cancelAnimationFrame(rafId);
      io?.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", syncRunningState);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#02040a]"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
