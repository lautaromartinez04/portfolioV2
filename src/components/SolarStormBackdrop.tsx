"use client";

import { useEffect, useRef } from "react";

const VERTEX_SHADER = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

// Tormenta Solar dinámica / Eyección de Masa Coronal (estilo NASA SDO 304Å) en WebGL (GPU):
// a diferencia de aros fijos, cada protuberancia magnética tiene ciclo de vida real:
// nace en un punto activo distinto del limbo, se eleva y arquea con plasma incandescente
// fluyendo visiblemente de un polo al otro (coronal rain), se mece y luego o se rompe en
// una eyección de masa coronal (CME) hacia el espacio o drena de vuelta a la cromósfera.
const FRAGMENT_SHADER = `
precision highp float;

uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;

float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}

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
    p = rot * p * 2.03 + vec2(7.3, 11.9);
    a *= 0.5;
  }
  return v;
}

float fbm5(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = rot * p * 2.06 + vec2(4.7, 9.1);
    a *= 0.5;
  }
  return v;
}

vec3 sampleStars(vec2 uv, float time) {
  vec2 grid = uv * 30.0;
  vec2 id = floor(grid);
  vec2 f = fract(grid) - 0.5;
  float rnd = hash21(id);
  if (rnd < 0.962) return vec3(0.0);

  vec2 jitter = (vec2(hash21(id + 13.7), hash21(id + 71.3)) - 0.5) * 0.68;
  float d = length(f - jitter);
  float star = smoothstep(0.075, 0.007, d);
  float twinkle = 0.72 + 0.28 * sin(time * 1.4 + rnd * 85.0);
  float mag = (rnd - 0.962) / 0.038;
  return vec3(0.86, 0.91, 1.0) * star * (0.35 + 0.65 * mag) * twinkle * 0.75;
}

// Paleta solar NASA SDO (rojo profundo -> naranja fuego -> oro incandescente -> blanco nuclear)
vec3 solarRamp(float t) {
  t = clamp(t, 0.0, 1.4);
  vec3 c0 = vec3(0.05, 0.008, 0.004);
  vec3 c1 = vec3(0.58, 0.08, 0.015);
  vec3 c2 = vec3(0.96, 0.34, 0.04);
  vec3 c3 = vec3(1.00, 0.74, 0.22);
  vec3 c4 = vec3(1.00, 0.97, 0.86);

  vec3 col = mix(c0, c1, smoothstep(0.0, 0.30, t));
  col = mix(col, c2, smoothstep(0.26, 0.58, t));
  col = mix(col, c3, smoothstep(0.55, 0.88, t));
  col = mix(col, c4, smoothstep(0.84, 1.25, t));
  return col;
}

// Protuberancia solar viva: nace en un punto distinto cada ciclo, se infla,
// el plasma corre visiblemente por las líneas magnéticas (coronal rain), se balancea
// y al final se rompe en eyección o se disuelve de vuelta hacia el Sol.
vec3 dynamicProminence(
  float r,
  float ang,
  float sunR,
  float slotIndex,
  float cycleDuration,
  float phaseOffset,
  float time
) {
  float tCycle = time / cycleDuration + phaseOffset;
  float cycleId = floor(tCycle);
  float life = fract(tCycle); // 0 -> nace, 0.5 -> clímax, 1 -> se rompe / disuelve

  // Semilla única por ciclo para que cada nueva erupción nazca en otro lugar y tamaño
  float s0 = hash11(cycleId * 17.3 + slotIndex * 43.1);
  float s1 = hash11(cycleId * 29.7 + slotIndex * 71.9);
  float s2 = hash11(cycleId * 53.1 + slotIndex * 19.4);
  float s3 = hash11(cycleId * 89.3 + slotIndex * 11.7);

  // Distribución natural a lo largo del horizonte solar sin amontonar
  float slotBase = (slotIndex - 2.0) * 0.24;
  float centerAng = slotBase + (s0 - 0.5) * 0.22;
  float baseSpan = 0.13 + s1 * 0.13;
  float targetH = 0.14 + s2 * 0.20;
  float flowDir = s3 > 0.5 ? 1.0 : -1.0;
  bool isEruptive = s3 > 0.42; // ~58% terminan rompiéndose hacia afuera como CME

  // Evolución física del arco durante su vida:
  // 0.00..0.28: sube y se infla rápido
  // 0.28..0.72: fluye con fuerza y se balancea suavemente
  // 0.72..1.00: si es eruptivo, el ápice se estira, se abre y se dispersa; si no, drena y baja
  float rise = smoothstep(0.0, 0.26, life);
  float erupt = isEruptive ? smoothstep(0.62, 1.0, life) : 0.0;
  float collapse = !isEruptive ? smoothstep(0.68, 1.0, life) : 0.0;

  float curH = targetH * (0.12 + 0.88 * rise) * (1.0 - 0.55 * collapse) + erupt * 0.24;
  float curSpan = baseSpan * (0.72 + 0.28 * rise + erupt * 0.45);
  float driftAng = centerAng + sin(time * 0.35 + s0 * 6.28) * 0.025 + erupt * 0.06 * flowDir;

  float u = (ang - driftAng) / curSpan;
  if (abs(u) > 1.38) return vec3(0.0);

  float hAbove = r - sunR;
  if (hAbove < -0.025 || hAbove > curH * 1.85) return vec3(0.0);

  // Al principio el chorro nace de un polo y viaja hasta el otro polo para cerrar el arco!
  float headFront = mix(-1.05, 1.35, smoothstep(0.0, 0.30, life));
  float directedU = u * flowDir;
  float growFrontMask = smoothstep(headFront + 0.18, headFront - 0.15, directedU);

  // Si es eruptivo, el techo del arco se abre/pinza en el centro al soltar el plasma al espacio
  float apexBreak = isEruptive ? smoothstep(0.70, 0.96, life) * exp(-u * u * 5.0) : 0.0;

  // Curva magnética orgánica con leve inclinación y vaivén
  float cu = clamp(u, -1.0, 1.0);
  float skew = sin(life * 3.14159 + s1 * 4.0) * 0.03 * u;
  float archH = curH * pow(max(0.0, 1.0 - cu * cu), 0.72) + skew;
  // Al erupcionar, la cima se levanta en penacho
  archH += apexBreak * 0.11;

  // Flujo REAL de plasma corriendo a lo largo del arco (de un polo hacia el otro)
  float streamSpeed = 1.65 + s1 * 0.85;
  float flowCoord = directedU * 2.8 - time * streamSpeed + s0 * 13.0;
  float nMacro = fbm(vec2(flowCoord * 0.9, hAbove * 10.0 + s2 * 9.0));
  float nFine  = fbm(vec2(flowCoord * 2.3 + 4.2, hAbove * 22.0 - time * 0.45));

  // Ondulación viva del tubo magnético
  float thick = (0.014 + s2 * 0.011) * (1.0 + erupt * 2.1);
  float wobble = (nMacro - 0.5) * thick * 2.6 + (nFine - 0.5) * thick * 1.1;

  // 3 hebras magnéticas trenzadas moviéndose a distintas velocidades dentro del mismo arco
  float braidOffset1 = sin(flowCoord * 4.2 + s0 * 6.0) * thick * 0.55;
  float braidOffset2 = cos(flowCoord * 3.1 - s1 * 5.0) * thick * 0.75;

  float dMain  = abs(hAbove - archH + wobble);
  float dBraid1 = abs(hAbove - (archH * 0.88 + braidOffset1) + wobble * 0.8);
  float dBraid2 = abs(hAbove - (archH * 1.06 + braidOffset2) + wobble * 1.1);

  float w1 = max(thick * 0.44, 0.0045);
  float w2 = max(thick * 0.58, 0.006);

  float sMain  = exp(-pow(dMain / w1, 2.0));
  float sSub1  = exp(-pow(dBraid1 / w2, 2.0)) * 0.62;
  float sSub2  = exp(-pow(dBraid2 / w2, 2.0)) * 0.48;
  float halo   = exp(-pow(dMain / max(thick * 2.4, 0.016), 2.0)) * 0.40;

  // Bolos / paquetes luminosos de plasma viajando claramente a lo largo del arco (coronal rain)
  float packetWave1 = pow(0.5 + 0.5 * sin(flowCoord * 6.2831 + nMacro * 3.2), 2.6);
  float packetWave2 = pow(0.5 + 0.5 * sin(flowCoord * 10.5 - 1.7 + nFine * 2.8), 3.2);
  float movingPlasma = 0.28 + 0.72 * (packetWave1 * 0.62 + packetWave2 * 0.38);

  // Envolvente de vida (nace brillante, fluye, se apaga y enfría al disiparse)
  float fadeIn = smoothstep(0.0, 0.14, life);
  float fadeOut = 1.0 - smoothstep(0.76, 1.0, life);
  float lifeEnv = fadeIn * fadeOut;

  // Máscaras espaciales
  float spanMask = smoothstep(1.26, 0.86, abs(u));
  float aboveMask = smoothstep(-0.012, 0.012, hAbove);

  // Destello blanco-dorado en los puntos de anclaje cuando el arco nace o pulsa
  float footGlow = exp(-pow((abs(u) - 0.94) / 0.14, 2.0)) * exp(-max(hAbove, 0.0) * 28.0);
  float igniteFlash = (1.0 - smoothstep(0.0, 0.24, life)) * 1.2 + 0.35;

  // Enfriamiento del color al romperse (blanco-oro -> naranja -> rojo profundo)
  float heat = (1.0 - erupt * 0.65) * (0.65 + 0.55 * movingPlasma);

  vec3 col =
    vec3(0.92, 0.18, 0.03) * halo * (0.6 + 0.6 * nMacro) +
    vec3(1.00, 0.48, 0.08) * (sMain * 0.85 + sSub1 + sSub2) * (0.45 + 0.85 * movingPlasma) +
    vec3(1.00, 0.92, 0.64) * sMain * packetWave1 * heat * 0.95 +
    vec3(1.00, 0.95, 0.78) * footGlow * igniteFlash * 0.75;

  // Disminuir centro si el arco ya se rompió en CME
  col *= (1.0 - apexBreak * 0.55);

  return col * lifeEnv * spanMask * aboveMask * growFrontMask;
}

void main() {
  bool isCompact = u_res.x < 768.0;
  float scalePx = min(u_res.y, u_res.x * (isCompact ? 1.15 : 0.95));

  // Paralaje suave con el mouse
  vec2 shift = u_mouse * vec2(0.018, -0.012);
  vec2 p = (gl_FragCoord.xy - vec2(0.5, 0.5) * u_res) / scalePx - shift;

  // Espacio profundo + estrellas lejanas
  vec3 bg = vec3(0.006, 0.005, 0.010);
  vec3 stars = sampleStars(gl_FragCoord.xy / scalePx - shift * 0.35, u_time);
  vec3 col = bg + stars;

  // Horizonte monumental del Sol curvando por el borde inferior
  float sunR = isCompact ? 0.72 : 0.86;
  vec2 sunCenter = vec2(0.0, isCompact ? -0.94 : -1.07);

  vec2 rel = p - sunCenter;
  float r = length(rel);
  float ang = atan(rel.x, rel.y);
  float h = r - sunR;

  // 1. Corona atmosférica + espículas solares vivas en el borde
  if (h > -0.04) {
    float coronaRays = fbm(vec2(ang * 7.5 + u_time * 0.04, r * 3.8 - u_time * 0.24));
    float coronaFine = fbm(vec2(ang * 20.0 - u_time * 0.05, r * 6.5 - u_time * 0.38));
    float rayPattern = 0.58 + 0.42 * (coronaRays * 0.62 + coronaFine * 0.38);

    // Espículas: pequeños chorros de fuego hirviendo en todo el borde de la cromósfera
    float spicules = smoothstep(0.45, 0.88, fbm(vec2(ang * 42.0, h * 26.0 - u_time * 1.45)));
    float spiculeMask = smoothstep(-0.005, 0.01, h) * exp(-max(h, 0.0) * 32.0);

    float outerCorona = exp(-max(h, 0.0) * 3.8) * 0.28 * rayPattern;
    float midCorona   = exp(-max(h, 0.0) * 9.8) * 0.54 * rayPattern;
    float innerLimb   = exp(-max(h, 0.0) * 38.0) * 0.92;

    col *= smoothstep(0.0, 0.22, h);

    col += vec3(0.75, 0.14, 0.03) * outerCorona;
    col += vec3(1.00, 0.44, 0.08) * midCorona;
    col += vec3(1.00, 0.86, 0.48) * innerLimb;
    col += vec3(1.00, 0.62, 0.16) * spicules * spiculeMask * 0.55;

    // 2. Oleada periódica de Eyección de Masa Coronal (CME) saliendo al espacio
    float cmeCycle = fract(u_time * 0.095 + 0.35);
    float cmeId = floor(u_time * 0.095 + 0.35);
    float cmeOriginAng = (hash11(cmeId * 31.7) - 0.5) * 0.85 + u_mouse.x * 0.04;
    float cmeFront = cmeCycle * 0.72; // la nube avanza hacia afuera desde el Sol
    float cmeWave = exp(-pow((h - cmeFront) / (0.08 + cmeCycle * 0.12), 2.0));
    float cmeSpread = 0.12 + max(h, 0.0) * 0.52;
    float cmeDelta = ang - cmeOriginAng - sin(max(h, 0.0) * 5.0 - u_time * 0.7) * 0.05;
    float cmeEnv = exp(-pow(cmeDelta / cmeSpread, 2.0)) * cmeWave;
    float cmeTurb = fbm(vec2(cmeDelta * 14.0, h * 7.5 - u_time * 0.95));
    float cmeLife = smoothstep(0.0, 0.16, cmeCycle) * (1.0 - smoothstep(0.55, 1.0, cmeCycle));
    col += mix(vec3(0.95, 0.24, 0.04), vec3(1.0, 0.74, 0.28), cmeTurb) *
           cmeEnv * (0.45 + 0.85 * cmeTurb) * smoothstep(-0.01, 0.03, h) * cmeLife * 1.15;

    // 3. 5 protuberancias magnéticas dinámicas con ciclos escalonados (siempre naciendo, fluyendo y rompiéndose)
    col += dynamicProminence(r, ang, sunR, 0.0, 11.5, 0.10, u_time) * 1.0;
    col += dynamicProminence(r, ang, sunR, 1.0,  9.2, 0.42, u_time) * 1.05;
    col += dynamicProminence(r, ang, sunR, 2.0, 13.0, 0.74, u_time) * 1.10;
    col += dynamicProminence(r, ang, sunR, 3.0, 10.4, 0.28, u_time) * 1.0;
    col += dynamicProminence(r, ang, sunR, 4.0, 12.2, 0.61, u_time) * 0.95;

    // 4. Viento solar: chispas y partículas cargadas expulsadas hacia el vacío
    vec2 windUv = vec2(ang * 24.0, r * 18.0 - u_time * 1.35);
    vec2 wId = floor(windUv);
    vec2 wF = fract(windUv) - 0.5;
    float wRnd = hash21(wId);
    if (wRnd > 0.952) {
      vec2 wJit = (vec2(hash21(wId + 5.2), hash21(wId + 19.8)) - 0.5) * 0.55;
      vec2 wd = (wF - wJit) * vec2(1.45, 0.50);
      float spark = smoothstep(0.14, 0.01, length(wd));
      float sparkMask = smoothstep(0.02, 0.09, h) * exp(-max(h, 0.0) * 2.3);
      col += vec3(1.0, 0.76, 0.34) * spark * sparkMask * 0.9;
    }
  }

  // 5. Superficie 3D del Sol en ebullición (fotósfera + manchas solares + cromósfera)
  if (r < sunR + 0.008) {
    vec2 sp = rel / sunR;
    float r2 = dot(sp, sp);
    float z = sqrt(max(0.0, 1.0 - min(r2, 1.0)));

    vec2 sphUv = sp / (0.42 + 0.58 * z);
    sphUv.x += u_time * 0.018;

    vec2 q = vec2(
      fbm(sphUv * 5.2 + vec2(0.0, u_time * 0.07)),
      fbm(sphUv * 5.2 + vec2(5.2, -u_time * 0.06))
    );
    float boil = fbm5(sphUv * 7.8 + q * 1.7 + vec2(u_time * 0.04, -u_time * 0.03));
    float fineGranules = fbm(sphUv * 18.0 - q * 1.15 + vec2(u_time * 0.08, 0.0));

    float activeMask = smoothstep(0.55, 0.84, fbm(sphUv * 3.4 - vec2(u_time * 0.025, 0.0)));
    float sunspots = smoothstep(0.70, 0.86, fbm(sphUv * 4.8 + vec2(12.4, 3.7)));

    float temp = 0.24 + boil * 0.58 + fineGranules * 0.22 + activeMask * 0.36 - sunspots * 0.52;

    float rimFactor = pow(1.0 - z, 2.6);
    vec3 surfCol = solarRamp(temp + rimFactor * 0.58);
    surfCol += vec3(1.0, 0.78, 0.32) * rimFactor * 0.40;

    float edgeMask = 1.0 - smoothstep(sunR - 0.008, sunR + 0.005, r);
    col = mix(col, surfCol, edgeMask);
  }

  // Mapeo tonal cinematográfico conservando negros profundos para legibilidad
  col = vec3(1.0) - exp(-col * 1.08);
  col = mix(bg, col, 0.84);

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

export function SolarStormBackdrop() {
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
      const ease = 1 - Math.exp(-4.0 * Math.max(dt, 0.016));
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

    const sectionEl = canvas.closest("[data-solar-section]");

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
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#040308]"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 84% 72% at 50% 34%, rgba(4, 3, 8, 0.14) 0%, rgba(4, 3, 8, 0.34) 76%, rgba(4, 3, 8, 0.50) 100%)",
        }}
      />
    </div>
  );
}
