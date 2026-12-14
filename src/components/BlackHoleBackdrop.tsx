"use client";

import { useEffect, useRef } from "react";

// Estado compartido de la geometría del agujero negro en viewport (sin re-renders de React)
export const blackHoleField = {
  active: false,
  cx: 0,
  cy: 0,
  horizonR: 150,
  tilt: 0.115,
  sectionTop: 99999,
  sectionBottom: -99999,
};

const VERTEX_SHADER = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

// Raymarching relativista de Schwarzschild en GPU (geodésicas exactas de Gargantua):
// produce el disco frontal horizontal, el arco superior curvado por lente gravitacional,
// el arco inferior reflejado y el anillo de fotones perfectamente concéntricos alrededor
// del horizonte de eventos, con gas/plasma difuminado en rotación y 0% lag en CPU.
const FRAGMENT_SHADER = `
precision highp float;

uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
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
    p = rot * p * 2.02 + vec2(13.7, 7.3);
    a *= 0.5;
  }
  return v;
}

mat2 rot2(float a) {
  float s = sin(a);
  float c = cos(a);
  return mat2(c, -s, s, c);
}

// Evalua la densidad luminosa suavemente difuminada del disco de acreción sin costuras
vec3 sampleDisk(vec3 hit, float r, float time) {
  if (r < 1.55 || r > 9.4) return vec3(0.0);

  // Perfil radial suave: núcleo brillante cerca de la órbita interna y caída gradual afuera
  float innerEdge = smoothstep(1.58, 2.38, r);
  float outerEdge = 1.0 - smoothstep(4.2, 9.2, r);
  float radial = innerEdge * pow(outerEdge, 1.45);
  if (radial <= 0.001) return vec3(0.0);

  // Rotación diferencial Kepleriana sin discontinuidad en +-PI
  float swirl1 = 3.1 / pow(r, 0.55) - time * (0.58 / pow(r, 0.45));
  vec2 q1 = rot2(swirl1) * hit.xz;
  float n1 = fbm(q1 * 0.62);

  float swirl2 = 1.8 / pow(r, 0.42) - time * (0.34 / pow(r, 0.52));
  vec2 q2 = rot2(swirl2) * hit.xz;
  float n2 = fbm(q2 * 1.15 + vec2(4.2, -2.9));

  // Ondas suaves de gas difuminado (sin líneas duras ni cortes nítidos)
  float radialWave = 0.82 + 0.18 * sin(r * 2.6 - time * 0.7 + n1 * 3.2);
  float cloud = mix(0.56, 1.18, n1 * 0.65 + n2 * 0.35) * radialWave;

  // Efecto Doppler relativista sutil (un lado ligeramente más brillante al acercarse)
  vec2 velDir = normalize(vec2(-hit.z, hit.x));
  float doppler = clamp(1.0 + 0.24 * velDir.x, 0.76, 1.28);

  // Anillo interior caliente (más blanco cerca del borde interno)
  float hotCore = exp(-max(0.0, r - 2.05) * 1.05);
  float midHeat = clamp(radial * cloud * doppler, 0.0, 2.2);

  // Paleta cálida de Gargantua (Interstellar - Christopher Nolan)
  vec3 outerEmber = vec3(0.46, 0.12, 0.03);
  vec3 warmAmber  = vec3(0.96, 0.48, 0.13);
  vec3 hotCream   = vec3(1.00, 0.93, 0.80);

  vec3 col = mix(outerEmber, warmAmber, smoothstep(0.04, 0.50, radial * 0.82 + hotCore * 0.38));
  col = mix(col, hotCream, clamp(hotCore * 0.88 + midHeat * 0.30, 0.0, 1.0));

  return col * radial * cloud * doppler * (1.28 + hotCore * 0.95);
}

// Estrellas lejanas deflectadas por la gravedad del agujero negro
vec3 sampleStars(vec3 dir) {
  vec2 p = vec2(atan(dir.z, dir.x), asin(clamp(dir.y, -1.0, 1.0)));
  vec2 grid = p * vec2(34.0, 34.0);
  vec2 id = floor(grid);
  vec2 f = fract(grid) - 0.5;
  float rnd = hash21(id);
  if (rnd < 0.968) return vec3(0.0);

  vec2 jitter = (vec2(hash21(id + 17.1), hash21(id + 43.7)) - 0.5) * 0.62;
  float d = length(f - jitter);
  float star = smoothstep(0.085, 0.008, d);
  float twinkle = 0.72 + 0.28 * sin(u_time * 1.3 + rnd * 90.0);
  float intensity = ((rnd - 0.968) / 0.032) * twinkle;
  return vec3(0.95, 0.91, 0.86) * star * intensity * 0.68;
}

void main() {
  bool isCompact = u_res.x < 768.0;

  // Centrado en pantalla respetando la inclinación cinematográfica
  vec2 centerNorm = vec2(0.5, 0.5);
  centerNorm += u_mouse * vec2(0.014, -0.012);

  float scalePx = min(u_res.y, u_res.x * 0.88);
  vec2 uv = (gl_FragCoord.xy - centerNorm * u_res) / scalePx;

  // Inclinación cinematográfica estilo Gargantua (ala derecha ligeramente más alta)
  uv = rot2(0.115) * uv;

  // Cámara levemente elevada sobre el plano ecuatorial (~6.5 grados)
  float camDist = 14.2;
  float elev = 0.115;
  vec3 ro = vec3(0.0, camDist * sin(elev), camDist * cos(elev));
  vec3 fwd = normalize(-ro);
  vec3 right = normalize(cross(fwd, vec3(0.0, 1.0, 0.0)));
  vec3 up = cross(right, fwd);

  float zoom = isCompact ? 0.68 : 0.82;
  vec3 rd = normalize(fwd * zoom + right * uv.x + up * uv.y);

  // Geodésica nula en espacio-tiempo de Schwarzschild: d2p/dl2 = -1.5 * rs * h^2 * p / r^5
  vec3 p = ro;
  vec3 v = rd;
  vec3 hVec = cross(p, v);
  float h2 = dot(hVec, hVec);

  vec3 accum = vec3(0.0);
  float minR = 100.0;
  bool hitHorizon = false;
  int crossings = 0;

  for (int i = 0; i < 96; i++) {
    float r2 = dot(p, p);
    float r = sqrt(r2);
    minR = min(minR, r);

    if (r < 1.03) {
      hitHorizon = true;
      break;
    }
    if (r > 24.0 && dot(p, v) > 0.0) {
      break;
    }

    float speed = length(v);
    float dt = clamp((r * 0.068) / max(1.0, speed), 0.024, 0.58);
    if (abs(p.y) < 0.85 && r < 9.6) {
      dt = min(dt, 0.19);
    }

    vec3 prevP = p;
    vec3 acc = (-1.5 * h2) * p / (r2 * r2 * r);
    v += acc * dt;
    p += v * dt;

    // Cruce exacto del plano ecuatorial (y = 0):
    // 1er cruce = disco frontal, 2do cruce curvado = arcos superior/inferior, siguientes = anillo de fotones
    if (prevP.y * p.y <= 0.0) {
      float denom = prevP.y - p.y;
      float tCross = abs(denom) > 1e-5 ? clamp(prevP.y / denom, 0.0, 1.0) : 0.5;
      vec3 hit = mix(prevP, p, tCross);
      float rHit = length(hit.xz);

      if (rHit >= 1.55 && rHit <= 9.4) {
        vec3 diskCol = sampleDisk(hit, rHit, u_time);
        // Atenuación suave en cruces secundarios (arco lensed / anillo de fotones)
        float orderWeight = crossings == 0 ? 1.0 : (crossings == 1 ? 0.86 : 0.52);
        accum += diskCol * orderWeight;
        crossings++;
      }
    }

    // Volumen difuminado sutil de plasma alrededor del plano del disco
    if (abs(p.y) < 0.62 && r > 1.75 && r < 8.6) {
      float yFalloff = exp(-(p.y * p.y) / 0.075);
      float rXZ = length(p.xz);
      float volRadial = smoothstep(1.75, 2.55, rXZ) * (1.0 - smoothstep(4.6, 8.6, rXZ));
      if (volRadial > 0.001) {
        float swirl = 2.4 / pow(rXZ, 0.5) - u_time * (0.42 / pow(rXZ, 0.48));
        float mist = 0.5 + 0.5 * noise(rot2(swirl) * p.xz * 0.55);
        vec3 mistCol = mix(vec3(0.40, 0.11, 0.03), vec3(0.94, 0.46, 0.14), smoothstep(6.2, 2.2, rXZ));
        accum += mistCol * yFalloff * volRadial * mist * dt * 0.28;
      }
    }
  }

  // Halo sutil en el anillo de fotones rozando el horizonte de eventos
  if (!hitHorizon) {
    float photonRing = exp(-max(0.0, minR - 1.48) * 7.2);
    accum += vec3(1.0, 0.88, 0.68) * photonRing * 0.36;
  }

  // Espacio oscuro profundo + estrellas lejanas deflectadas por lente gravitacional
  vec3 bg = vec3(0.008, 0.008, 0.015);
  if (!hitHorizon) {
    bg += sampleStars(normalize(v));
  }

  // Resplandor ambiental difuminado muy sutil alrededor del agujero negro
  float screenDist = length(uv);
  float ambientHalo = exp(-screenDist * 3.1) * 0.14;
  bg += vec3(0.48, 0.20, 0.06) * ambientHalo;

  // Mapeo tonal cinematográfico equilibrado para mantener legibilidad en todo el ancho
  vec3 col = bg + accum * 0.84;
  col = vec3(1.0) - exp(-col * 1.12);
  col = mix(vec3(0.008, 0.008, 0.015), col, 0.78);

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

export function BlackHoleBackdrop() {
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

    const syncBlackHoleField = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const isCompact = vw < 768;
      const scalePx = Math.min(vh, vw * 0.88);
      const zoom = isCompact ? 0.68 : 0.82;

      blackHoleField.cx = (0.5 + pointer.x * 0.014) * vw;
      blackHoleField.cy = (0.5 + pointer.y * 0.012) * vh;
      blackHoleField.horizonR = scalePx * zoom * (2.62 / 14.2);
      blackHoleField.tilt = 0.115;

      if (sectionEl) {
        const rect = sectionEl.getBoundingClientRect();
        blackHoleField.sectionTop = rect.top;
        blackHoleField.sectionBottom = rect.bottom;
        blackHoleField.active =
          glReady && rect.top < vh && rect.bottom > 0;
      } else {
        blackHoleField.sectionTop = 0;
        blackHoleField.sectionBottom = vh;
        blackHoleField.active = glReady;
      }
    };

    const renderOnce = (dt: number) => {
      if (!glReady || gl.isContextLost()) return;
      if (!reducedMotion.matches) {
        elapsed += dt;
      }
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      syncBlackHoleField();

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

    const sectionEl = canvas.closest("[data-blackhole-section]");

    const checkInView = () => {
      if (!sectionEl) return true;
      const rect = sectionEl.getBoundingClientRect();
      return rect.top < window.innerHeight + 220 && rect.bottom > -220;
    };

    const loop = (now: number) => {
      if (!running) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) * 0.001));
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
      syncBlackHoleField();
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
        { rootMargin: "220px 0px" }
      );
      io.observe(sectionEl);
    }

    initGL();
    inView = checkInView();
    syncRunningState();

    // Segundo chequeo en el próximo frame por si Next.js termina de restaurar layout/scroll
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
      blackHoleField.active = false;
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#020308]"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="h-full w-full block" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 68% at 50% 50%, rgba(2, 3, 8, 0.26) 0%, rgba(2, 3, 8, 0.42) 72%, rgba(2, 3, 8, 0.58) 100%)",
        }}
      />
    </div>
  );
}
