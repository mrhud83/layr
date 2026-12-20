// Time of day and weather for the old town. A state is { time, weather }:
//   time: "dawn" | "day" | "golden" (the default) | "dusk" | "night"
//   weather: "clear" | "overcast" | "mist" | "rain" | "storm"
// Each picks a set of numbers (sun height, colours, haze, wetness, wind...). Changing state eases
// every number across a second or two; the sky picture and its reflections are redrawn a few
// times on the way, and the shadows when the sun moves.
import * as THREE from "three";

// Air between the eye and the land: near haze takes the fog colour (warm in low sun), far haze
// greys and cools toward blue, as real distance does. Shared by every material through three's
// fog chunk, and by the sky dome at the horizon so the land runs into the sky without a seam.
const FAR_AIR = `vec3 farAir(vec3 f) { float l = dot(f, vec3(0.3, 0.59, 0.11)); return mix(f, vec3(l) * vec3(0.7, 0.9, 1.32) * 1.15, 0.9); }`;
THREE.ShaderChunk.fog_pars_fragment = THREE.ShaderChunk.fog_pars_fragment.replace("#ifdef USE_FOG", `#ifdef USE_FOG\n${FAR_AIR}`);
THREE.ShaderChunk.fog_fragment = `#ifdef USE_FOG
  #ifdef FOG_EXP2
    float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
  #else
    float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
  #endif
  vec3 fogC = mix( fogColor, farAir( fogColor ), smoothstep( 150.0, 3200.0, vFogDepth ) );
  gl_FragColor.rgb = mix( gl_FragColor.rgb, fogC, fogFactor );
  // Aerial perspective that does not thin with the haze: far land always goes over to the
  // luminous, cool far air, and meets the sky at the horizon in the same colour.
  gl_FragColor.rgb = mix( gl_FragColor.rgb, farAir( fogColor ), smoothstep( 1200.0, 9500.0, vFogDepth ) * 0.9 );
#endif`;

/// A dome of sky round the eye: the far air at the horizon going over to blue by 10 to 25
/// degrees up, warm round a low sun and cooler opposite it, and a layer of soft clouds whose
/// edges toward the sun catch the light, drifting with the wind. Drawn after the land, with the
/// depth test, so only sky pixels pay for it. One draw, no texture.
export const CLOUD_GLSL = `
  float cH(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float cN(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(cH(i), cH(i + vec2(1.0, 0.0)), f.x), mix(cH(i + vec2(0.0, 1.0)), cH(i + vec2(1.0, 1.0)), f.x), f.y); }
  float cF(vec2 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++) { s += a * cN(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 3.1; a *= 0.5; } return s; }`;
function skyDome(U) {
  const u = { uSky: { value: new THREE.Color() }, uHorizon: { value: new THREE.Color() }, uFogC: { value: new THREE.Color() }, uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uSunC: { value: new THREE.Color() }, uNightK: { value: 0 }, uTime: U.uTime, uCloud: { value: 1 }, uGrey: { value: 0 } };
  const m = new THREE.Mesh(new THREE.SphereGeometry(10000, 32, 16), new THREE.ShaderMaterial({
    uniforms: u, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: "varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: `uniform vec3 uSky, uHorizon, uFogC, uSunC, uSunDir; uniform float uNightK, uTime, uCloud, uGrey; varying vec3 vD; ${FAR_AIR} ${CLOUD_GLSL}
      void main() {
        vec3 d = normalize(vD);
        float y = d.y, yy = max(y, 0.0), s = max(dot(d, uSunDir), 0.0);
        vec2 sxz = normalize(uSunDir.xz + vec2(1e-4)), dxz = normalize(d.xz + vec2(1e-4));
        float sunSide = dot(dxz, sxz) * 0.5 + 0.5;
        // Gradient: luminous pale air low down, deepening to the sky colour by 10-25 degrees.
        vec3 air = farAir(uFogC);
        vec3 hor = mix(mix(air * vec3(0.92, 1.0, 1.12), uHorizon, sunSide * sunSide), air, 0.35) * 1.12;
        vec3 zen = uSky * mix(0.82, 1.0, sunSide);
        float t = pow(smoothstep(0.0, 0.55, yy), 0.6);
        vec3 col = mix(hor, zen, t);
        col += uSunC * (pow(s, 4.0) * 0.4 + pow(s, 24.0) * 0.6) * (1.0 - 0.6 * t) * (1.0 - uNightK * 0.8);
        // Clouds on a layer overhead (a ray to a plane), lit on their sun side.
        if (y > 0.0 && uCloud > 0.01) {
          vec2 uv = d.xz / (y + 0.08) * 1.1 + vec2(uTime * 0.004, uTime * 0.0016);
          float n = cF(uv), n2 = cF(uv + sxz * 0.07);
          float cov = mix(0.55, 0.36, uGrey);
          float dens = smoothstep(cov, cov + 0.2, n);
          float lit = clamp((n - n2) * 7.0 + 0.45, 0.0, 1.0) * (1.0 - uGrey * 0.7);
          vec3 shade = mix(zen, hor, 0.5) * mix(0.72, 0.9, uGrey);
          vec3 bright = mix(vec3(1.0), uSunC, 0.55) * 1.25 + hor * 0.15;
          vec3 cc = mix(shade, bright, lit);
          cc += uSunC * pow(s, 6.0) * 0.9 * (1.0 - dens);   // silver edges near the sun
          col = mix(col, cc, dens * smoothstep(0.0, 0.16, y) * uCloud * (1.0 - uNightK * 0.7));
        }
        col = mix(col, air, exp(-yy * 26.0) * 0.8);   // the haze where land meets sky
        col += mix(uHorizon, vec3(1.0), 0.3) * 0.16 * exp(-abs(y - 0.01) * 70.0) * (1.0 - uNightK);
        col += uSunC * pow(s, 900.0) * 6.0 * (1.0 - uNightK * 0.8);
        gl_FragColor = vec4(col, 1.0);
      }`,
  }));
  m.frustumCulled = false; m.renderOrder = 1000;
  m.onBeforeRender = (r, sc, cam) => { m.position.copy(cam.position); m.updateMatrixWorld(); };
  return m;
}

export const TIMES = ["dawn", "day", "golden", "dusk", "night"];
export const WEATHERS = ["clear", "overcast", "mist", "rain", "storm"];

const C = (h) => new THREE.Color(h);
// Sun height (degrees), sun colour and strength, sky top / horizon / ground below, fog colour,
// the light in the air (env), exposure, warmth of the haze, night (window and lantern glow).
const TIME = {
  dawn: { el: 7, sun: C(0xffc8a0), power: 2.4, sky: C(0x8ea0bc), horizon: C(0xf0c0a0), below: C(0x4a4238), fog: C(0xb8b0ae), env: 0.55, fill: 0.35, exposure: 1.4, haze: C(0xffc8a8), night: 0.25, rays: 0.8 },
  day: { el: 48, sun: C(0xfff2e0), power: 3.8, sky: C(0x7ea2cc), horizon: C(0xd8dde0), below: C(0x5a5448), fog: C(0xb6bcc0), env: 0.8, fill: 0.35, exposure: 1.2, haze: C(0xe8eef4), night: 0, rays: 0.25 },
  golden: { el: 22, sun: C(0xffd3a2), power: 3.6, sky: C(0x8fa5c2), horizon: C(0xf2cf98), below: C(0x5d4b36), fog: C(0xc4b392), env: 0.88, fill: 2.4, exposure: 1.45, haze: C(0xf6cf98), night: 0, rays: 1 },
  dusk: { el: 4, sun: C(0xff9a60), power: 2.2, sky: C(0x5a6890), horizon: C(0xe8946a), below: C(0x3a3028), fog: C(0x8e7c78), env: 0.42, fill: 0.3, exposure: 1.6, haze: C(0xff9a70), night: 0.6, rays: 0.9 },
  night: { el: 38, sun: C(0x9ab4ff), power: 0.95, sky: C(0x101a30), horizon: C(0x2a3658), below: C(0x0c0c10), fog: C(0x1e2638), env: 0.32, fill: 0.12, exposure: 2.9, haze: C(0x6a80b0), night: 1, rays: 0.15 },
};
// Weather: how much of the sun gets through, haze thickness, wetness, rain, wind, greyness.
const WEATHER = {
  clear: { sun: 1, fog: 1, wet: 0, rain: 0, wind: 1, grey: 0, mist: 0.35, cloud: 1 },
  overcast: { sun: 0.28, fog: 1.5, wet: 0.15, rain: 0, wind: 1.4, grey: 0.6, mist: 0.5, cloud: 1 },
  mist: { sun: 0.35, fog: 4.2, wet: 0.25, rain: 0, wind: 0.4, grey: 0.45, mist: 1, cloud: 0.3 },
  rain: { sun: 0.16, fog: 2.2, wet: 1, rain: 1, wind: 2, grey: 0.75, mist: 0.7, cloud: 1 },
  storm: { sun: 0.08, fog: 2.6, wet: 1, rain: 1.6, wind: 3.4, grey: 0.9, mist: 0.6, cloud: 1 },
};
const GREY = C(0x9a9c9e);

function blend(time, weather) {
  const t = TIME[time] || TIME.golden, w = WEATHER[weather] || WEATHER.clear;
  const grey = (c, k = w.grey) => c.clone().lerp(GREY.clone().multiplyScalar(0.35 + 0.65 * Math.min(1, t.env * 1.3)), k);
  return {
    el: t.el, sun: t.sun.clone().lerp(C(0xd0d4dc), w.grey * 0.5), power: t.power * w.sun,
    sky: grey(t.sky), horizon: grey(t.horizon), below: t.below.clone(), fog: grey(t.fog, w.grey * 0.8),
    fogDensity: 0.0011 * w.fog, env: t.env * (1 + w.grey * 0.35), exposure: t.exposure * (1 + w.grey * 0.15),
    haze: grey(t.haze, w.grey * 0.7), fill: (t.fill ?? 0.3) * (1 - w.grey * 0.3), night: t.night, rays: t.rays * w.sun, wet: w.wet, rain: w.rain, wind: w.wind, mist: w.mist, cloud: w.cloud, grey: w.grey, shadowK: w.sun,
  };
}
const lerpState = (a, b, k) => {
  const o = {};
  for (const key of Object.keys(b)) o[key] = b[key].isColor ? a[key].clone().lerp(b[key], k) : a[key] + (b[key] - a[key]) * k;
  return o;
};

/// The sky as an equirectangular picture, for the reflections and the light from the air.
export function skyPicture(az, el, p) {
  const W = 256, H = 128, c = document.createElement("canvas"); c.width = W; c.height = H;
  const x = c.getContext("2d"), hex = (col) => `#${col.getHexString()}`;
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, hex(p.sky)); g.addColorStop(0.42, hex(p.sky.clone().lerp(p.horizon, 0.6))); g.addColorStop(0.5, hex(p.horizon));
  g.addColorStop(0.52, hex(p.horizon.clone().lerp(p.below, 0.5))); g.addColorStop(1, hex(p.below));
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  const u = ((((-az + 90) / 360) % 1) + 1) % 1, v = 0.5 - el / 180, s = p.sun, k = Math.min(1, p.power / 3);
  for (const ox of [-W, 0, W]) {
    const sg = x.createRadialGradient(u * W + ox, v * H, 0, u * W + ox, v * H, W * (p.night > 0.9 ? 0.05 : 0.22));
    const rgb = `${Math.round(s.r * 255)},${Math.round(s.g * 255)},${Math.round(s.b * 255)}`;
    sg.addColorStop(0, `rgba(255,248,230,${k})`); sg.addColorStop(0.08, `rgba(${rgb},${0.85 * k})`); sg.addColorStop(1, `rgba(${rgb},0)`);
    x.fillStyle = sg; x.fillRect(0, 0, W, H);
  }
  if (p.night > 0.5) { x.fillStyle = "rgba(255,255,255,0.8)"; for (let i = 0; i < 160; i++) x.fillRect(Math.random() * W, Math.random() * H * 0.45, 1, 1); }
  return c;
}

/// sky: { renderer, three (the THREE.Scene), town, look, azimuth }. Returns { set, update, state }.
export function makeSky({ renderer, three, town, look, azimuth }) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  let state = { time: "golden", weather: "clear" };
  let from = blend(state.time, state.weather), to = from, cur = from, t0 = 0, dur = 1;
  let envRT = null, lastEnv = -1, fogBase = 0, fogScale = 1;
  const rad = THREE.MathUtils.degToRad;
  if (!three.userData.dome) { three.userData.dome = skyDome(town.U); three.add(three.userData.dome); }
  const dome = three.userData.dome.material.uniforms;
  function sunDirFor(el) {
    const az = state.time === "night" ? azimuth + 140 : state.time === "dawn" ? azimuth + 170 : azimuth;
    return { dir: new THREE.Vector3(Math.sin(rad(az)) * Math.cos(rad(el)), Math.sin(rad(el)), -Math.cos(rad(az)) * Math.cos(rad(el))).normalize(), az };
  }
  function applyEnv(p, az) {
    const tex = new THREE.CanvasTexture(skyPicture(az, p.el, p)); tex.mapping = THREE.EquirectangularReflectionMapping; tex.colorSpace = THREE.SRGBColorSpace;
    const rt = pmrem.fromEquirectangular(tex); tex.dispose();
    three.environment = rt.texture;
    if (envRT) envRT.dispose();
    envRT = rt;
  }
  function apply(p, envToo) {
    const { dir, az } = sunDirFor(p.el);
    town.sun.color.copy(p.sun); town.sun.intensity = p.power;
    if (town.fill) { town.fill.intensity = p.fill; town.fill.color.copy(p.sky).lerp(C(0x9098e8), 0.5); }
    town.setSun(dir);
    three.fog.color.copy(p.fog); fogBase = p.fogDensity; three.fog.density = fogBase * fogScale;
    three.background.copy(p.fog);
    dome.uSky.value.copy(p.sky); dome.uHorizon.value.copy(p.horizon); dome.uFogC.value.copy(p.fog);
    dome.uSunDir.value.copy(dir); dome.uSunC.value.copy(p.sun).multiplyScalar(Math.min(1.5, p.power / 3)); dome.uNightK.value = p.night; dome.uCloud.value = p.cloud; dome.uGrey.value = p.grey;
    three.environmentIntensity = p.env;
    const U = town.U; if (U.uSkyC) U.uSkyC.value.copy(p.sky).lerp(p.horizon, 0.25); U.uNight.value = p.night; U.uWet.value = p.wet; U.uRain.value = p.rain; U.uWind.value = p.wind; if (U.uCloudSh) U.uCloudSh.value = p.cloud * p.shadowK * (1 - p.night);
    if (town.wild?.mist) { town.wild.mist.uFog.value = p.mist; town.wild.mist.uColor.value.copy(p.fog).lerp(C(0xffffff), 0.25); }
    look.mood({ exposure: p.exposure, haze: p.haze, rays: p.rays, rain: p.rain, night: p.night });
    if (envToo) applyEnv(p, az);
  }
  apply(cur, true);
  return {
    get state() { return { ...state }; },
    /// Thin the haze as the eye rises, so a wide view still shows the land below the walls.
    distance(d) { fogScale = Math.min(1, Math.max(0.09, Math.pow(320 / Math.max(d, 1), 1.15))); three.fog.density = fogBase * fogScale; },
    /// Change time and/or weather. instant: no easing (for pictures and the first frame).
    set(next, instant = false) {
      state = { time: TIMES.includes(next.time) ? next.time : state.time, weather: WEATHERS.includes(next.weather) ? next.weather : state.weather };
      from = cur; to = blend(state.time, state.weather); t0 = performance.now(); dur = instant ? 0 : 1800;
      if (instant) { cur = to; apply(cur, true); }
      return { ...state };
    },
    /// Call each frame; returns true while easing (so the frame and shadows should be redrawn).
    update(now = performance.now()) {
      dome.uTime.value = town.U.uTime.value;
      if (cur === to) return false;
      const k = dur ? Math.min(1, (now - t0) / dur) : 1, e = k * k * (3 - 2 * k);
      cur = k >= 1 ? to : lerpState(from, to, e);
      const step = Math.floor(e * 4);
      apply(cur, step !== lastEnv || k >= 1);
      lastEnv = k >= 1 ? -1 : step;
      return true;
    },
  };
}
