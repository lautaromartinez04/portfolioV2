"use client";

import { useEffect, useRef } from "react";

const VERTEX_SHADER = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

// Púlsar / Estrella de Neutrones en WebGL (GPU):
// núcleo ultradenso blanco-diamante, doble chorro relativista polar fluyendo hacia afuera,
// líneas exactas de campo magnético dipolar (r = L * sin^2(theta)), ondas electromagnéticas
// y eje magnético que responde suavemente al mouse.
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
    p = rot * p * 2.03 + vec2(7.4, 11.2);
    a *= 0.5;
  }
  return v;
}

mat2 rot2(float a) {
  float s = sin(a);
  float c = cos(a);
  return mat2(c, -s, s, c);
}

vec3 sampleStars(vec2 uv, float time) {
  vec2 grid = uv * 30.0;
  vec2 id = floor(grid);
  vec2 f = fract(grid) - 0.5;
  float rnd = hash21(id);
  if (rnd < 0.962) return vec3(0.0);

  vec2 jitter = (vec2(hash21(id + 17.3), hash21(id + 63.1)) - 0.5) * 0.64;
  float d = length(f - jitter);
  float star = smoothstep(0.08, 0.008, d);
  float twinkle = 0.72 + 0.28 * sin(time * 1.4 + rnd * 85.0);
  float mag = (rnd - 0.962) / 0.038;
  return vec3(0.76, 0.90, 1.0) * star * mag * twinkle * 0.75;
}

void main() {
  bool isCompact = u_res.x < 768.0;
  float scalePx = min(u_res.y, u_res.x * 0.9);

  // Centro del púlsar con paralaje sutil al mouse
  vec2 center = vec2(0.5, 0.52) + u_mouse * vec2(0.015, -0.012);
  vec2 p = (gl_FragCoord.xy - center * u_res) / scalePx;

  // Espacio profundo oscuro + estrellas
  vec3 bg = vec3(0.004, 0.008, 0.020);
  vec3 col = bg + sampleStars(gl_FragCoord.xy / scalePx, u_time);

  // Eje magnético del púlsar: precesión suave + inclinación interactiva hacia el mouse
  float axisAngle = -0.60 + sin(u_time * 0.45) * 0.14 + u_mouse.x * 0.24 - u_mouse.y * 0.08;
  vec2 lp = rot2(axisAngle) * p; // lp.y = eje de los chorros polares, lp.x = ecuador magnético

  float r = length(lp);
  float coreR = isCompact ? 0.042 : 0.048;

  // Pulso rítmico suave de estrella de neutrones
  float pulse = 0.88 + 0.12 * sin(u_time * 2.1);

  // Paleta de púlsar: cian eléctrico, azul espacio exterior, blanco diamante y violeta magnético
  vec3 magViolet    = vec3(0.32, 0.24, 0.82);
  vec3 electricBlue = vec3(0.24, 0.64, 1.00);
  vec3 plasmaCyan   = vec3(0.46, 0.90, 1.00);
  vec3 coreWhite    = vec3(0.96, 0.99, 1.00);

  // 1. Campo magnético dipolar exacto: r = L * sin^2(theta) => L = r / sin^2(theta)
  float sinTheta = abs(lp.x) / max(r, 1e-4);
  float sin2 = max(sinTheta * sinTheta, 0.003);
  float L = r / sin2;

  float shellCoord = log(max(L, 0.05)) * 4.2 - u_time * 0.26;
  float lineWave = abs(fract(shellCoord) - 0.5);
  float fieldLine = exp(-pow(lineWave / 0.062, 2.0));

  float arcMask =
    smoothstep(coreR * 1.15, coreR * 2.8, r) *
    exp(-r * 2.05) *
    smoothstep(0.08, 0.48, sinTheta);

  float fieldEnergy = 0.65 + 0.35 * fbm(vec2(atan(lp.y, lp.x) * 2.2, L * 2.4 - u_time * 0.38));
  vec3 fieldCol = mix(magViolet, plasmaCyan, smoothstep(0.55, 0.12, r));
  col += fieldCol * fieldLine * arcMask * fieldEnergy * 0.58;

  // Neblina magnética envolvente alrededor del ecuador
  float magHaze = exp(-r * 3.0) * (0.14 + 0.16 * sinTheta);
  col += mix(magViolet, electricBlue, 0.55) * magHaze;

  // 2. Doble chorro relativista polar (jets saliendo por ambos polos a alta velocidad)
  float along = abs(lp.y);
  float perp = abs(lp.x);
  float coneW = coreR * 0.38 + along * 0.175;

  float jetTurb1 = fbm(vec2(lp.x * 9.0, along * 5.5 - u_time * 1.85));
  float jetTurb2 = fbm(vec2(lp.x * 16.0 - 2.3, along * 9.5 - u_time * 2.75));
  float jetNoise = 0.56 + 0.44 * (jetTurb1 * 0.65 + jetTurb2 * 0.35);

  float jetOuter = exp(-pow(perp / (coneW * 1.45), 2.0) * 1.55);
  float jetCore  = exp(-pow(perp / (coneW * 0.36), 2.0) * 2.1);
  float jetAlongFade = smoothstep(coreR * 0.2, coreR * 1.15, along) * exp(-along * 0.90);

  float beamSign = sign(lp.y);
  float doppler = 1.0 + 0.16 * beamSign * sin(u_time * 0.45 + u_mouse.x * 1.2);

  vec3 jetColor =
    electricBlue * jetOuter * jetNoise * 0.72 +
    plasmaCyan   * jetOuter * 0.34 +
    coreWhite    * jetCore  * (0.74 + 0.35 * jetNoise);

  col += jetColor * jetAlongFade * doppler * pulse;

  // 3. Ondas electromagnéticas concéntricas expandiéndose desde el púlsar
  float ripplePhase = fract(r * 2.4 - u_time * 0.24);
  float ripple = exp(-pow((ripplePhase - 0.5) / 0.055, 2.0)) * smoothstep(coreR * 2.2, coreR * 5.0, r) * exp(-r * 2.2);
  col += vec3(0.38, 0.76, 1.0) * ripple * 0.15;

  // 4. Anillo ecuatorial difuso de polvo ionizado girando alrededor de la estrella
  float eqDisk = exp(-pow(lp.y / (coreR * 0.55 + abs(lp.x) * 0.08), 2.0)) *
                 smoothstep(coreR * 1.2, coreR * 2.4, abs(lp.x)) *
                 exp(-abs(lp.x) * 3.8);
  col += mix(magViolet, plasmaCyan, 0.6) * eqDisk * 0.28;

  // 5. Núcleo de la estrella de neutrones (esfera blanca-celeste incandescente + halo)
  float coreSphere = 1.0 - smoothstep(coreR * 0.72, coreR * 1.08, r);
  float coreInnerHalo = exp(-r * 13.5) * 1.20 * pulse;
  float coreOuterHalo = exp(-r * 4.8) * 0.36 * pulse;

  float starCross =
    exp(-abs(lp.y) * 55.0) * exp(-abs(lp.x) * 4.5) * 0.30 +
    exp(-abs(lp.x) * 65.0) * exp(-abs(lp.y) * 3.0) * 0.24;

  col += electricBlue * coreOuterHalo;
  col += mix(plasmaCyan, coreWhite, 0.65) * coreInnerHalo;
  col += coreWhite * (coreSphere * 1.40 + starCross * pulse);

  // Mapeo tonal cinematográfico y equilibrio para legibilidad en Contacto
  col = vec3(1.0) - exp(-col * 1.08);
  col = mix(bg, col, 0.78);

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

export function PulsarBackdrop() {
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
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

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
      const scale = window.innerWidth < 768 ? 0.72 : 0.88;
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
      const ease = 1 - Math.exp(-4.5 * Math.max(dt, 0.016));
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

    const sectionEl = canvas.closest("[data-pulsar-section]");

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
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#02040a]"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 76% 74% at 50% 50%, rgba(2, 5, 14, 0.20) 0%, rgba(2, 5, 14, 0.42) 72%, rgba(2, 5, 14, 0.62) 100%)",
        }}
      />
    </div>
  );
}
