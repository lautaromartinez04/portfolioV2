"use client";

import { useEffect, useRef } from "react";

const VERTEX_SHADER = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

// Galaxia Espiral 3D inclinada en WebGL (GPU):
// proyección perspectiva real rayo-plano sobre un disco galáctico inclinado (~66°),
// núcleo blanco-rosado volumétrico 3D, brazos espirales logarítmicos girando suavemente
// (rosa/magenta interior -> violeta medio -> azul eléctrico/cian exterior),
// bandas oscuras de polvo cósmico, cúmulos estelares embebidos y estrellas con destello en cruz.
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
    p = rot * p * 2.04 + vec2(6.7, 11.3);
    a *= 0.5;
  }
  return v;
}

float fbm5(vec2 p) {
  float v = 0.0;
  float a = 0.50;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = rot * p * 2.05 + vec2(4.9, 8.3);
    a *= 0.5;
  }
  return v;
}

mat2 rot2(float a) {
  float s = sin(a);
  float c = cos(a);
  return mat2(c, -s, s, c);
}

// Campo estelar nítido + estrellas brillantes con cruz óptica de 4 puntas
vec3 sampleSkyStars(vec2 uv, float time) {
  vec3 outCol = vec3(0.0);

  // Capa 1: estrellas finas de fondo
  vec2 g1 = uv * 34.0;
  vec2 id1 = floor(g1);
  vec2 f1 = fract(g1) - 0.5;
  float r1 = hash21(id1);
  if (r1 > 0.954) {
    vec2 jit = (vec2(hash21(id1 + 11.3), hash21(id1 + 47.9)) - 0.5) * 0.68;
    float d = length(f1 - jit);
    float s = smoothstep(0.08, 0.008, d);
    float tw = 0.72 + 0.28 * sin(time * 1.4 + r1 * 80.0);
    float mag = (r1 - 0.954) / 0.046;
    vec3 tint = mix(vec3(0.75, 0.88, 1.0), vec3(1.0, 0.88, 0.96), hash21(id1 + 5.1));
    outCol += tint * s * (0.35 + 0.65 * mag) * tw * 0.85;
  }

  // Capa 2: pocas estrellas brillantes con destello en cruz estilo astrofotografía
  vec2 g2 = uv * 9.5 + vec2(3.7, 1.9);
  vec2 id2 = floor(g2);
  vec2 f2 = fract(g2) - 0.5;
  float r2 = hash21(id2);
  if (r2 > 0.968) {
    vec2 jit = (vec2(hash21(id2 + 23.1), hash21(id2 + 89.4)) - 0.5) * 0.56;
    vec2 dp = f2 - jit;
    float d = length(dp);
    float core = exp(-d * 34.0) * 1.15;
    float halo = exp(-d * 10.5) * 0.34;
    float crossFlare =
      exp(-abs(dp.y) * 95.0) * exp(-abs(dp.x) * 9.5) * 0.62 +
      exp(-abs(dp.x) * 95.0) * exp(-abs(dp.y) * 9.5) * 0.62;
    float tw = 0.82 + 0.18 * sin(time * 1.9 + r2 * 60.0);
    vec3 starCol = mix(vec3(0.68, 0.86, 1.0), vec3(0.95, 0.98, 1.0), 0.55);
    outCol += starCol * (core + halo + crossFlare) * tw;
  }

  return outCol;
}

// Estrellas microscópicas y cúmulos embebidos dentro de los brazos espirales
float diskStarDust(vec2 p) {
  vec2 g1 = p * 18.0;
  vec2 id1 = floor(g1);
  vec2 f1 = fract(g1) - 0.5;
  float r1 = hash21(id1);
  float s1 = 0.0;
  if (r1 > 0.90) {
    vec2 jit = (vec2(hash21(id1 + 7.1), hash21(id1 + 31.4)) - 0.5) * 0.68;
    s1 = smoothstep(0.11, 0.014, length(f1 - jit)) * ((r1 - 0.90) / 0.10);
  }

  vec2 g2 = p * 34.0 + vec2(5.2, 9.8);
  vec2 id2 = floor(g2);
  vec2 f2 = fract(g2) - 0.5;
  float r2 = hash21(id2);
  float s2 = 0.0;
  if (r2 > 0.92) {
    vec2 jit = (vec2(hash21(id2 + 13.7), hash21(id2 + 41.2)) - 0.5) * 0.68;
    s2 = smoothstep(0.10, 0.012, length(f2 - jit)) * ((r2 - 0.92) / 0.08) * 0.7;
  }

  return s1 + s2;
}

void main() {
  bool isCompact = u_res.x < 768.0;
  float scalePx = min(u_res.y, u_res.x * (isCompact ? 1.05 : 0.90));
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / scalePx;

  // Inclinación diagonal cinematográfica igual que la foto de referencia
  vec2 tiltedUv = rot2(-0.16) * uv;

  // Espacio profundo + estrellas nítidas con destellos en cruz
  vec3 bg = vec3(0.003, 0.004, 0.011);
  vec3 col = bg + sampleSkyStars(uv - u_mouse * vec2(0.012, -0.008), u_time);

  // Cámara alejada y elevada para ver la galaxia completa, compacta y bien definida flotando en el espacio
  vec3 ro = vec3(
    u_mouse.x * 0.34,
    (isCompact ? 2.85 : 2.35) - u_mouse.y * 0.22,
    isCompact ? -6.10 : -4.85
  );
  vec3 ta = vec3(0.0, 0.02, 0.0);

  vec3 cw = normalize(ta - ro);
  vec3 cu = normalize(cross(cw, vec3(0.0, 1.0, 0.0)));
  vec3 cv = cross(cu, cw);

  float fov = isCompact ? 1.55 : 1.72;
  vec3 rd = normalize(tiltedUv.x * cu + tiltedUv.y * cv + fov * cw);

  // Paleta vibrante y definida fiel a la referencia:
  // núcleo blanco -> rosa intenso/coral -> magenta -> violeta -> azul eléctrico y cian
  vec3 coreWhite   = vec3(1.00, 0.96, 0.99);
  vec3 innerPink   = vec3(1.00, 0.36, 0.56);
  vec3 midMagenta  = vec3(0.88, 0.24, 0.74);
  vec3 outerViolet = vec3(0.46, 0.28, 0.94);
  vec3 outerBlue   = vec3(0.16, 0.50, 1.00);
  vec3 cyanEdge    = vec3(0.20, 0.80, 0.98);

  // 1. Intersección perspectiva exacta con el plano del disco galáctico (y = 0)
  if (rd.y < -0.01) {
    float t = -ro.y / rd.y;
    if (t > 0.0 && t < 40.0) {
      vec2 gp = ro.xz + rd.xz * t;
      float r = length(gp);

      // Límite exterior limpio para que se vea toda la silueta de la galaxia rodeada de espacio negro
      if (r < 3.6) {
        float ang = atan(gp.y, gp.x);
        float spin = u_time * 0.05;
        vec2 spinP = rot2(-spin) * gp;

        // Nubes fibrosas rotando con el disco
        float nMacro = fbm(spinP * 1.55);
        float nDetail = fbm5(spinP * 3.45 + vec2(nMacro * 1.2, -nMacro * 1.1));
        float nFine = fbm(spinP * 7.2 - vec2(nDetail * 0.9, nMacro * 0.8));

        // Espiral logarítmica bien marcada (~2.5 vueltas nítidas visibles)
        float logR = log(r + 0.12);
        float spiralTheta = ang - spin;

        float armPhase = 2.0 * spiralTheta - 6.45 * logR + (nMacro - 0.5) * 1.15;
        float subPhase = 4.0 * spiralTheta - 12.2 * logR + (nDetail - 0.5) * 1.5;

        // Brazos definidos y contrastados (espacios oscuros reales entre vueltas)
        float armCos = 0.5 + 0.5 * cos(armPhase);
        float mainArmBody = pow(armCos, 2.35);
        float mainArmCore = pow(armCos, 5.2);
        float subArm = pow(0.5 + 0.5 * cos(subPhase), 3.4) * 0.48;

        // Bandas oscuras de polvo cósmico recortando el borde interno de cada brazo
        float dustLane = pow(0.5 + 0.5 * cos(armPhase + 1.55), 3.0) * smoothstep(0.22, 0.82, nDetail);
        float dustCarve = 1.0 - 0.82 * dustLane * smoothstep(0.18, 0.75, r) * smoothstep(2.9, 1.4, r);

        // Envolvente radial compacta (fuerte hasta r ~ 2.2, cae limpia a 0 en r ~ 3.2)
        float outerCut = 1.0 - smoothstep(1.85, 3.25, r);
        float diskProfile = exp(-r * 0.72) * outerCut;

        // Estructura filamentosa del gas en los brazos
        float filaments = 0.32 + 0.95 * smoothstep(0.24, 0.82, nDetail * 0.58 + nFine * 0.42);
        float armIntensity = (0.055 + 1.15 * mainArmBody + 0.95 * mainArmCore + subArm) * filaments;

        // Transición radial bien saturada: blanco -> rosa -> magenta -> violeta -> azul eléctrico/cian
        vec3 diskCol = mix(coreWhite, innerPink, smoothstep(0.10, 0.62, r));
        diskCol = mix(diskCol, midMagenta, smoothstep(0.58, 1.15, r));
        diskCol = mix(diskCol, outerViolet, smoothstep(1.05, 1.65, r));
        diskCol = mix(diskCol, outerBlue, smoothstep(1.45, 2.25, r));
        diskCol = mix(diskCol, cyanEdge, smoothstep(1.75, 2.75, r) * smoothstep(0.42, 0.82, nFine) * 0.65);

        // Crestas luminosas más claras a lo largo del centro de cada brazo
        vec3 armHighlight = mix(vec3(1.0, 0.84, 0.92), vec3(0.70, 0.88, 1.0), smoothstep(0.7, 2.1, r));
        diskCol = mix(diskCol, armHighlight, mainArmCore * 0.42);

        // Cúmulos de estrellas brillantes salpicando los brazos espirales
        float armStars = diskStarDust(spinP) * (0.12 + 1.25 * mainArmBody + 0.6 * subArm) * outerCut;
        vec3 starCol = mix(vec3(1.0, 0.78, 0.90), vec3(0.72, 0.90, 1.0), smoothstep(0.55, 1.8, r));

        // Pequeños nudos rosas de formación estelar (regiones H-II) en los brazos
        float h2Knots = smoothstep(0.70, 0.92, nFine) * mainArmCore * smoothstep(0.35, 1.0, r) * outerCut;

        float horizonFade = smoothstep(-0.01, -0.09, rd.y);
        vec3 galaxyPlane =
          diskCol * diskProfile * armIntensity * dustCarve * 1.45 +
          vec3(1.0, 0.32, 0.64) * h2Knots * 0.65 +
          starCol * armStars * 1.35;

        col += galaxyPlane * horizonFade;
      }
    }
  }

  // 2. Bulbo galáctico volumétrico 3D compacto y luminoso (no tapando los brazos)
  float tClosest = max(0.0, -dot(ro, rd));
  vec3 closestPt = ro + rd * tClosest;
  vec3 bulgePt = vec3(closestPt.x * 1.15, closestPt.y * 2.65, closestPt.z * 1.15);
  float bDist = length(bulgePt);

  float bulgeCore = exp(-bDist * 7.8) * 1.55;
  float bulgeMid  = exp(-bDist * 3.4) * 0.58;
  float bulgeHalo = exp(-bDist * 1.6) * 0.16;

  col += mix(midMagenta, outerViolet, 0.45) * bulgeHalo;
  col += mix(innerPink, coreWhite, 0.45) * bulgeMid;
  col += coreWhite * bulgeCore;

  // Mapeo tonal cinematográfico conservando colores vibrantes y negros limpios
  col = vec3(1.0) - exp(-col * 1.18);
  col = mix(bg, col, 0.88);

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

export function SpiralGalaxyBackdrop() {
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
      const ease = 1 - Math.exp(-3.8 * Math.max(dt, 0.016));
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

    const sectionEl = canvas.closest("[data-galaxy-section]");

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
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#02030a]"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 74% at 50% 50%, rgba(2, 3, 12, 0.16) 0%, rgba(2, 3, 12, 0.36) 72%, rgba(2, 3, 12, 0.56) 100%)",
        }}
      />
    </div>
  );
}
