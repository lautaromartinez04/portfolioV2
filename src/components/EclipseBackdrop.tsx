"use client";

import { useEffect, useRef } from "react";

const VERTEX_SHADER = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

// Eclipse solar/estelar interactivo en WebGL (GPU):
// la luna sigue la posición del mouse provocando eclipse parcial, efecto anillo de diamante
// y totalidad completa con corona volumétrica de plasma azul-blanco y estrellas que emergen.
const FRAGMENT_SHADER = `
precision highp float;

uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.53);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.52;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.04 + vec2(11.3, 5.7);
    a *= 0.5;
  }
  return v;
}

vec3 sampleStars(vec2 uv, float time, float boost) {
  vec2 grid = uv * 28.0;
  vec2 id = floor(grid);
  vec2 f = fract(grid) - 0.5;
  float rnd = hash21(id);
  if (rnd < 0.962) return vec3(0.0);

  vec2 jitter = (vec2(hash21(id + 19.3), hash21(id + 71.1)) - 0.5) * 0.65;
  float d = length(f - jitter);
  float star = smoothstep(0.08, 0.008, d);
  float twinkle = 0.72 + 0.28 * sin(time * 1.4 + rnd * 80.0);
  float mag = (rnd - 0.962) / 0.038;
  return vec3(0.80, 0.89, 1.0) * star * mag * twinkle * boost;
}

void main() {
  bool isCompact = u_res.x < 768.0;
  float scalePx = min(u_res.y, u_res.x * 0.88);

  // Centro del astro luminoso levemente arriba del medio
  vec2 sunCenter = isCompact ? vec2(0.5, 0.54) : vec2(0.5, 0.52);
  vec2 p = (gl_FragCoord.xy - sunCenter * u_res) / scalePx;

  float sunR = isCompact ? 0.165 : 0.195;
  float moonR = sunR * 1.015;

  // La luna se sincroniza con el mouse (u_mouse en [-1, 1]; al acercar al centro llega a totalidad)
  vec2 moonOffset = vec2(u_mouse.x * sunR * 1.55, -u_mouse.y * sunR * 1.05);

  float dSun = length(p);
  float dMoon = length(p - moonOffset);
  float sep = length(moonOffset);

  // Factor de totalidad: 1.0 cuando la luna cubre exactamente al astro
  float totality = 1.0 - smoothstep(0.0, sunR * 0.58, sep);
  float nearTotal = 1.0 - smoothstep(0.0, sunR * 1.35, sep);

  // 1. Fondo espacio profundo + estrellas que brillan más durante la totalidad
  vec3 bg = vec3(0.006, 0.009, 0.022);
  vec2 starUV = gl_FragCoord.xy / scalePx;
  float starVisibility = mix(0.32, 0.88, totality);
  vec3 col = bg + sampleStars(starUV, u_time, starVisibility);

  // 2. Corona solar/estelar volumétrica con filamentos radiales sin costuras
  vec2 rayDir = p / max(dSun, 1e-4);
  float rOut = max(0.0, dSun - sunR * 0.94);

  // Plumas coronales ondulando suavemente en dirección radial
  float plumeA = fbm(rayDir * 2.7 + vec2(u_time * 0.07, -u_time * 0.05) + rayDir * rOut * 0.65);
  float plumeB = fbm(rayDir * 5.6 - vec2(u_time * 0.11, u_time * 0.06) - rayDir * rOut * 1.15);
  float rays = 0.52 + 0.48 * (plumeA * 0.65 + plumeB * 0.35);

  // Halo interno intenso + corona media extendida + velo exterior violeta-azul
  float innerCorona = exp(-rOut * 11.5) * (0.75 + 0.55 * rays);
  float midCorona = exp(-rOut * 3.8) * rays * (0.38 + 0.62 * totality);
  float outerVeil = exp(-rOut * 1.65) * (0.20 + 0.32 * nearTotal);

  // Dirección en la que la luna deja pasar más luz (asimetria realista en eclipse parcial)
  vec2 exposeDir = sep > 0.001 ? -moonOffset / sep : vec2(0.0, 1.0);
  float sideBias = mix(1.0, 0.62 + 0.58 * max(0.0, dot(rayDir, exposeDir)), clamp(sep / (sunR * 0.9), 0.0, 1.0));

  vec3 deepViolet = vec3(0.24, 0.22, 0.62);
  vec3 spaceBlue  = vec3(0.36, 0.68, 1.00);
  vec3 iceWhite   = vec3(0.92, 0.97, 1.00);

  vec3 coronaCol =
    deepViolet * outerVeil * 0.72 +
    spaceBlue * midCorona * (0.85 + 0.65 * totality) * sideBias +
    iceWhite * innerCorona * (0.68 + 0.58 * totality) * sideBias;

  col += coronaCol;

  // 3. Superficie expuesta del astro luminoso (creciente cuando el eclipse es parcial)
  float sunEdge = 1.0 - smoothstep(sunR - 0.004, sunR + 0.004, dSun);
  if (sunEdge > 0.001) {
    float limb = clamp(1.0 - (dSun / sunR) * (dSun / sunR), 0.0, 1.0);
    float surfNoise = 0.88 + 0.12 * fbm(p * 14.0 + vec2(u_time * 0.12, -u_time * 0.09));
    vec3 photosphere = mix(vec3(0.62, 0.84, 1.0), vec3(1.0, 0.99, 1.0), pow(limb, 0.35)) * surfNoise;
    // Suave atenuación del brillo del disco para no encandilar los textos de proyectos
    col += photosphere * sunEdge * 0.92;
  }

  // 4. Anillo de diamante justo al entrar/salir de la totalidad
  float diamondWindow =
    smoothstep(0.015 * sunR, 0.14 * sunR, sep) *
    (1.0 - smoothstep(0.16 * sunR, 0.62 * sunR, sep));

  if (diamondWindow > 0.002) {
    vec2 burstPos = exposeDir * (sunR * 1.01);
    vec2 bp = p - burstPos;
    float bd = length(bp);
    float coreFlash = exp(-bd * 28.0) * 1.65 + exp(-bd * 8.5) * 0.45;
    // Destello en cruz óptica sutil
    float spikeH = exp(-abs(bp.y) * 95.0) * exp(-abs(bp.x) * 6.5);
    float spikeV = exp(-abs(bp.x) * 95.0) * exp(-abs(bp.y) * 6.5);
    float spikes = (spikeH + spikeV) * 0.55;
    vec3 diamondCol = mix(vec3(0.65, 0.86, 1.0), vec3(1.0, 0.99, 1.0), 0.72);
    col += diamondCol * (coreFlash + spikes) * diamondWindow;
  }

  // 5. Disco lunar oscuro eclipsando el astro + borde cromosférico luminoso
  float moonMask = 1.0 - smoothstep(moonR - 0.0035, moonR + 0.0035, dMoon);
  if (moonMask > 0.001) {
    // Textura lunar apenas perceptible (luz cenicienta / earthshine muy sutil)
    vec2 moonLocal = (p - moonOffset) / moonR;
    float maria = fbm(moonLocal * 3.4 + vec2(2.1, -1.4));
    vec3 moonDark = vec3(0.007, 0.011, 0.024) + vec3(0.012, 0.018, 0.036) * maria * (0.45 + 0.55 * totality);

    // Finísimo borde luminoso sobre la cara de la luna que mira al sol
    float rimZone = smoothstep(0.84, 1.0, dMoon / moonR);
    vec2 moonDir = (p - moonOffset) / max(dMoon, 1e-4);
    float sunFacing = mix(1.0, smoothstep(-0.3, 0.85, dot(moonDir, exposeDir)), clamp(sep / (sunR * 0.7), 0.0, 1.0));
    moonDark += vec3(0.55, 0.78, 1.0) * rimZone * sunFacing * (0.28 + 0.25 * totality);

    col = mix(col, moonDark, moonMask);
  }

  // Anillo cromosférico nítido rodeando la luna en totalidad
  float chromoRing = exp(-abs(dMoon - moonR * 1.006) * 145.0) * (0.35 + 0.75 * totality);
  col += vec3(0.86, 0.95, 1.0) * chromoRing;

  // Mapeo tonal cinematográfico y equilibrio para legibilidad de los proyectos
  col = vec3(1.0) - exp(-col * 1.08);
  col = mix(bg, col, 0.76);

  gl_FragColor = vec4(col, 1.0);
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function EclipseBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "high-performance",
      preserveDrawingBuffer: true,
    });
    if (!gl) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let program: WebGLProgram | null = null;
    let vs: WebGLShader | null = null;
    let fs: WebGLShader | null = null;
    let buffer: WebGLBuffer | null = null;
    let uRes: WebGLUniformLocation | null = null;
    let uTime: WebGLUniformLocation | null = null;
    let uMouse: WebGLUniformLocation | null = null;
    let glReady = false;

    let rafId = 0;
    let running = false;
    let inView = true;
    let elapsed = 0;
    let lastNow = performance.now();
    let hasMouseMoved = false;

    // Empieza en eclipse casi total (un toque desplazado para insinuar el anillo de diamante)
    const pointer = { x: 0.22, y: -0.08, tx: 0.22, ty: -0.08 };

    const disposeResources = () => {
      glReady = false;
      if (!gl.isContextLost()) {
        if (buffer) gl.deleteBuffer(buffer);
        if (program) gl.deleteProgram(program);
        if (vs) gl.deleteShader(vs);
        if (fs) gl.deleteShader(fs);
      }
      buffer = null;
      program = null;
      vs = null;
      fs = null;
      uRes = null;
      uTime = null;
      uMouse = null;
    };

    const resize = (force = false) => {
      if (!glReady || gl.isContextLost()) return;
      const scale = window.innerWidth < 768 ? 0.75 : 0.9;
      const w = Math.max(1, Math.round(window.innerWidth * scale));
      const h = Math.max(1, Math.round(window.innerHeight * scale));
      if (force || canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
        gl.uniform2f(uRes, w, h);
      }
    };

    const renderOnce = (dt: number) => {
      if (!glReady || gl.isContextLost()) return;
      if (!reducedMotion.matches) {
        elapsed += dt;
      }

      // En pantallas táctiles o antes de mover el mouse, respiración orbital suave alrededor de la totalidad
      if (!hasMouseMoved && !reducedMotion.matches) {
        pointer.tx = Math.sin(elapsed * 0.35) * 0.32;
        pointer.ty = Math.cos(elapsed * 0.25) * 0.14;
      }

      const ease = 1 - Math.exp(-5.5 * Math.max(dt, 0.016));
      pointer.x += (pointer.tx - pointer.x) * ease;
      pointer.y += (pointer.ty - pointer.y) * ease;

      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uMouse, pointer.x, pointer.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const initGL = () => {
      disposeResources();
      if (gl.isContextLost()) return false;

      vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
      fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
      if (!vs || !fs) {
        disposeResources();
        return false;
      }

      program = gl.createProgram();
      if (!program) {
        disposeResources();
        return false;
      }

      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        disposeResources();
        return false;
      }

      gl.useProgram(program);

      buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 3, -1, -1, 3]),
        gl.STATIC_DRAW
      );

      const aPos = gl.getAttribLocation(program, "a_pos");
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

      uRes = gl.getUniformLocation(program, "u_res");
      uTime = gl.getUniformLocation(program, "u_time");
      uMouse = gl.getUniformLocation(program, "u_mouse");

      glReady = true;
      resize(true);
      renderOnce(0);
      return true;
    };

    const sectionEl = canvas.closest("[data-eclipse-section]");

    const checkInView = () => {
      if (!sectionEl) return true;
      const rect = sectionEl.getBoundingClientRect();
      return rect.top < window.innerHeight + 240 && rect.bottom > -240;
    };

    const loop = (now: number) => {
      if (!running) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
      lastNow = now;
      renderOnce(dt);
      rafId = window.requestAnimationFrame(loop);
    };

    const syncRunningState = () => {
      if (!glReady || gl.isContextLost()) {
        running = false;
        window.cancelAnimationFrame(rafId);
        return;
      }
      const shouldRun = !document.hidden && !reducedMotion.matches && inView;
      if (shouldRun && !running) {
        running = true;
        lastNow = performance.now();
        renderOnce(0);
        rafId = window.requestAnimationFrame(loop);
      } else if (!shouldRun && running) {
        running = false;
        window.cancelAnimationFrame(rafId);
      }
    };

    const onResize = () => {
      resize(false);
      renderOnce(0);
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
      hasMouseMoved = true;
      pointer.tx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pointer.ty = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      running = false;
      glReady = false;
      window.cancelAnimationFrame(rafId);
    };

    const onContextRestored = () => {
      if (initGL()) {
        inView = checkInView();
        syncRunningState();
      }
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

    initGL();
    inView = checkInView();
    syncRunningState();

    const initRaf = window.requestAnimationFrame(() => {
      if (!glReady) initGL();
      resize(false);
      renderOnce(0);
      inView = checkInView();
      syncRunningState();
    });

    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", syncRunningState);

    return () => {
      running = false;
      window.cancelAnimationFrame(initRaf);
      window.cancelAnimationFrame(rafId);
      io?.disconnect();
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", syncRunningState);
      disposeResources();
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#020309]"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 72% 72% at 50% 50%, rgba(2, 4, 12, 0.22) 0%, rgba(2, 4, 12, 0.38) 70%, rgba(2, 4, 12, 0.56) 100%)",
        }}
      />
    </div>
  );
}
