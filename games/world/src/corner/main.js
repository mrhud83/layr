// One street corner of the town, built from real scanned and photographed material: the corner
// mode of the town page (town.html?corner). It keeps the town's layout from the map (house
// outlines and heights, roads, tree spots, the lie of the land) for about 120 m round the scene's
// origin, and draws it with real assets: scanned trees, photographed surfaces at true scale, a
// photographed sky that lights the scene, one low sun.
//
// Looking (gestures.js): as in a maps app. Drag to move, pinch or scroll to zoom from the sky down
// to the street, twist with two fingers (or right-drag) to turn, two fingers up or down to tilt,
// double tap to zoom in. The one small control at the bottom opens the sheet with the time of
// day, the real map and the place (locate.js). There is one look: the true one. Snow shows only when
// the real weather brings it (live.js), never as a style.
import { citadel } from "./aegean.js";
import * as THREE from "three";
import { RGBELoader } from "three/addons/loaders/RGBELoader.js";
import { terrain, playArea, edgeDist } from "../town.js";
import { loadTrees, buildTrees, PAINT as PAINT_TREES } from "./treeset.js";
import { Post } from "./post.js";
import { laneStrokes, InkLines } from "./inklines.js";
import { buildCorner } from "./world.js";
import { makeSheet } from "./sheet.js";
import { sky, guessPlace, STATES, fetchWeather, fromOpenMeteo } from "./live.js";
import { groundWeather } from "./ground.js";
import { BAKE } from "./bake.js";
import { attachGestures } from "./gestures.js";
import { attachHome } from "./interior-ui.js";
import { attachStreet } from "./street.js";
import { attachEdit } from "./edit.js";
import { makeEditUI } from "./edit-ui.js";
import { attachMarker } from "./marker.js";
import { makeMapOverlay } from "./mapover.js";
import { makeShadowFit } from "./shadowfit.js";

const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));

// origin: the scene's true origin ({ lat, lng }, kept in memory only) for the you-are-here marker;
// locate: "ask" (opened from the device's location), "granted" (only if already allowed), "off".
export async function runCorner({ scene, q, base = "/art/real/", say = () => {}, phoneTier, placeField = null, origin = null, locate = "off" }) {
  let alive = true;   // false once dispose() has run (a new territory replaces this one)
  const shot = q.has("shot");
  const phone = phoneTier || !!window.TOWN_PHONE;
  const canvas = document.getElementById("town");
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance", preserveDrawingBuffer: shot });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.info.autoReset = false;
  say("Loading sky and trees");

  // the territory: pass five's rounded square inside the fetched ground (or the scene's own
  // boundary), walled all round; past the wall the land falls away in cliffs (town.js terrain)
  const tekton = q.get("theme") !== "classic" && q.get("corner") !== "trees";
  const coastline = tekton && !scene.boundary?.length && scene.half >= 100;
  if (coastline) scene = { ...scene, boundary: citadel(scene) };
  const area = playArea(scene);
  const R = Math.ceil(Math.max(...area.map(([x, y]) => Math.max(Math.abs(x), Math.abs(y)))));
  const ground = terrain(scene, { area: coastline ? null : area });
  const hAt = (x, y) => ground.at(x, y);
  const three = new THREE.Scene();
  const U = { uTime: { value: 0 }, uWind: { value: 1 }, uSunV: { value: new THREE.Vector3() }, uSunCol: { value: new THREE.Color() }, uNight: { value: 0 }, uSunW: { value: new THREE.Vector3() }, uSunEl: { value: 18 }, uWindDir: { value: new THREE.Vector2(0.8, 0.6) }, uRain: { value: 0 } };
  const skyFog = new THREE.Color(0.6, 0.6, 0.62);
  let post = null;

  // ---- sky and light ----
  const [hdr, dome, trees] = await Promise.all([
    new RGBELoader().loadAsync(`${base}sky/sky.hdr`),
    new THREE.TextureLoader().loadAsync(`${base}sky/sky-dome.jpg`),
    loadTrees(`${base}trees/`),
  ]);
  hdr.mapping = THREE.EquirectangularReflectionMapping;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromEquirectangular(hdr).texture; hdr.dispose(); pmrem.dispose();
  three.environment = env;

  say("Building your territory");
  await wait(16);
  const world = await buildCorner({ progress: say, tekton, coastline, scene, R, hAt, U, phone, base, trees, mode: q.get("corner") || "", renderer });
  say("Preparing the first view");
  if (phone && !shot) await wait(32);
  three.add(world.group);

  // the sun: low, from ahead and to the right of the first view, so the house fronts catch it,
  // the lane in front of them is half in sun with shadows raking across it, and the haze glows
  // toward it at the right of the picture. The photographed sky is turned so its sun sits there too.
  const view0 = world.view;
  let sunAz = THREE.MathUtils.degToRad(view0.heading + +(q.get("sunaz") || -40));
  const sunDir = new THREE.Vector3();
  const hdrSunU = 0.612;   // where the photographed sun is across the picture
  const hdrAz = (hdrSunU - 0.5) * Math.PI * 2;   // its angle in three's equirect mapping
  let wantAz = Math.atan2(-Math.cos(sunAz), Math.sin(sunAz));
  three.environmentRotation.set(0, hdrAz - wantAz, 0);
  let skyMat = null;
  const artAz = sunAz;   // the chosen sun for the hand-set hours: fronts lit, shadows across the lane
  /// Turn the sun (and the photographed sky with it) to a compass bearing in radians.
  function setAz(a) {
    sunAz = a; wantAz = Math.atan2(-Math.cos(sunAz), Math.sin(sunAz));
    three.environmentRotation.set(0, hdrAz - wantAz, 0); if (skyMat) skyMat.uniforms.uRot.value = hdrAz - wantAz;
  }
  // the weather now (crossfading toward wxTo), how wet the ground is, how much snow lies
  const wx = { ...STATES.clear, wind: 1, windDir: 240, temp: 10 }, wxTo = { ...wx };
  let wxState = "clear", wxSource = "clock", wet = q.has("wet") ? +q.get("wet") : tekton ? .13 : 0.45,   // the composed day: after rain, the ground still wet
   snowCover = 0, moon = { el: -10, az: 0, lit: 0 };
  const moonCol = new THREE.Color(0.55, 0.68, 1.0), moonDir = new THREE.Vector3();
  const envI = +(q.get("envi") || 0.72), sunI = +(q.get("suni") || 8.5);
  const sun = new THREE.DirectionalLight(0xffffff, sunI);
  sun.castShadow = true;
  const ss = phone ? (tekton ? 1024 : 2048) : 4096;
  sun.shadow.mapSize.set(ss, ss);
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.04;
  three.add(sun, sun.target);
  // warm light thrown back off the sunlit ground and walls, from the side away from the sun
  const bounce = new THREE.DirectionalLight(0xffc48a, 0.0);
  three.add(bounce, bounce.target);
  const warm = new THREE.Color(1.0, 0.62, 0.34), day = new THREE.Color(1.0, 0.93, 0.84);
  // how thick the air is, set by hand in the panel (1 = as the hour and weather make it)
  let hazeK = (() => { try { const v = localStorage.getItem("corner.haze"); return v == null ? 1 : +v; } catch { return 1; } })();
  /// The hour, as the sun's height in degrees: colour and strength follow it (low = deep gold).
  function setSun(elIn) {
    let el = elIn;
    // below the horizon the day light holds its last state while the night takes over
    const night = THREE.MathUtils.smoothstep(-el, -3, 7);
    el = Math.max(el, 2);
    const e = THREE.MathUtils.degToRad(el);
    sunDir.set(Math.sin(sunAz) * Math.cos(e), Math.sin(e), -Math.cos(sunAz) * Math.cos(e)).normalize();
    const k = THREE.MathUtils.smoothstep(el, 6, 45);
    sun.color.copy(warm).lerp(day, k).lerp(new THREE.Color(1.0, 0.78, 0.52), el > 14 && el < 30 ? 0.6 : 0);
    sun.intensity = sunI * (0.55 + 0.45 * THREE.MathUtils.smoothstep(el, 3, 22)) * (1 - 0.2 * k);
    three.environmentIntensity = envI * (0.86 + 0.26 * k);
    U.uSunCol.value.copy(sun.color).multiplyScalar(sun.intensity);
    U.uNight.value = 1 - THREE.MathUtils.smoothstep(el, 3, 14); U.uSunEl.value = el;
    bounce.position.set(-sunDir.x, 0.35, -sunDir.z); bounce.target.position.set(0, 0, 0);
    bounce.intensity = sun.intensity * (tekton ? .105 : .2);
    if (tekton) bounce.color.copy(sun.color).lerp(new THREE.Color(.94,.69,.48),.48);
    // the air: a cool blue haze lifted by the sun's colour, thicker and lower when the sun is low;
    // mist lies in the hollows near sundown
    if (post) {
      const A = post.air, low = 1 - THREE.MathUtils.smoothstep(el, 8, 40);
      A.uSunW.value.copy(sunDir);
      A.uSunC.value.copy(sun.color).multiplyScalar(0.55 + 0.6 * low);
      // a warm, dusty brown haze that swallows the distance
      A.uFogC.value.setRGB(0.47, 0.41, 0.33).lerp(new THREE.Color(0.66, 0.52, 0.38), 0.4 * low).multiplyScalar(0.8 + 0.35 * (1 - low));
      A.uFogD.value = (0.0021 + 0.0022 * low) * +(q.get("fogk") || (coastline ? .49 : 1));
      A.uFogH.value = 22 + 18 * (1 - low);
      A.uMist.value = Math.max(0.35, THREE.MathUtils.smoothstep(18 - el, 0, 12)) * +(q.get("mist") || 1);
      skyFog.copy(A.uFogC.value);
    }
    // night: the moon if it is up (bright as it is full), else a dim blue light from the whole sky
    if (night > 0) {
      const up = moon.el > 3, me = THREE.MathUtils.degToRad(up ? moon.el : 40), ma = up ? THREE.MathUtils.degToRad(moon.az) : sunAz + Math.PI;
      moonDir.set(Math.sin(ma) * Math.cos(me), Math.sin(me), -Math.cos(ma) * Math.cos(me)).normalize();
      if (night > 0.5) sunDir.copy(moonDir);
      const mI = 0.55 + (up ? 1.5 * moon.lit : 0);
      sun.color.lerp(moonCol, night); sun.intensity = THREE.MathUtils.lerp(sun.intensity, mI, night);
      three.environmentIntensity = THREE.MathUtils.lerp(three.environmentIntensity, 0.11, night);
      bounce.intensity *= 1 - night; U.uNight.value = 1;
      U.uSunCol.value.copy(sun.color).multiplyScalar(sun.intensity);
      if (post) {
        const A = post.air;
        A.uSunW.value.copy(sunDir);
        A.uSunC.value.lerp(new THREE.Color(0.06, 0.08, 0.14), night); A.uFogC.value.lerp(new THREE.Color(0.03, 0.042, 0.078), night);
        A.uFogD.value = THREE.MathUtils.lerp(A.uFogD.value, 0.0026, night); A.uMist.value = Math.max(A.uMist.value * (1 - night), 0.6 * night);
      }
    }
    // the weather: cloud dims and softens the sun and greys the air; fog closes in; rain wets
    {
      const cl = wx.cloud;
      sun.intensity *= 1 - 0.95 * Math.pow(cl, 1.2);
      three.environmentIntensity *= 1 + 0.9 * cl * (1 - night);
      bounce.intensity *= 1 - cl;
      U.uSunCol.value.copy(sun.color).multiplyScalar(sun.intensity);
      if (post) {
        const A = post.air, grey = new THREE.Color(0.5, 0.53, 0.57).multiplyScalar(1 - 0.9 * night);
        A.uFogC.value.lerp(grey, cl * 0.7); A.uSunC.value.multiplyScalar(1 - 0.8 * cl);
        A.uCloud.value = 0.5 * Math.sin(Math.PI * Math.min(cl, 1)) + 0.1;
        post.finalMat.uniforms.uRays.value = 0.5 * (1 - cl) * (1 - night) * (1 - wx.fog);
        A.uFogD.value += wx.fog * 0.011 + wx.rain * 0.003 + wx.snow * 0.004;
        A.uFogH.value += wx.fog * 20;
        A.uMist.value = Math.max(A.uMist.value, wx.fog * 0.9);
        const hk = Math.max(0.08, hazeK); A.uFogD.value *= hk; A.uMist.value = Math.min(1.6, A.uMist.value * hk);
        A.uFogNear.value = hk > 1 ? THREE.MathUtils.lerp(1, 0.1, Math.min(1, hk - 1)) : 1;   // thicker air reaches in toward what you look at
        post.finalMat.uniforms.uRain.value = wx.rain; post.finalMat.uniforms.uSnowFall.value = wx.snow;
        post.finalMat.uniforms.uWet.value = wet;
      }
    }
    U.uWind.value = wx.wind; U.uRain.value = wx.rain;
    { const b = THREE.MathUtils.degToRad(wx.windDir + 180); U.uWindDir.value.set(Math.sin(b), -Math.cos(b)); }
    groundWeather.uWet.value = wet;
    groundWeather.uFrost.value = wx.temp < 0 ? 1 : 0;
    if (post) {
      const F = post.finalMat.uniforms;
      F.uMood.value = 1 - night;
      // snow lies only when the real weather has brought it (snowCover builds while it snows)
      F.uSnow.value = snowCover; groundWeather.uSnowG.value = F.uSnow.value;
      F.uTorchK.value = night;
    }
    skyNight.value = night;
    skyOver.value = Math.min(1, wx.cloud * 0.95 + wx.fog * 0.3);
    // light thrown back by sunlit walls and ground: follows the sun's strength and height
    BAKE.uBounce.value.copy(sun.color).multiplyScalar(sun.intensity * +(q.get("bounce") || 0.08) * Math.sin(THREE.MathUtils.degToRad(Math.max(el, 2))));
  }
  let sunEl = +(q.get("sunel") || (tekton ? 19 : 34));
  const skyNight = { value: 0 }, skyOver = { value: 0 };

  // the sky itself: the photograph, drawn behind everything
  dome.colorSpace = THREE.SRGBColorSpace;
  skyMat = new THREE.ShaderMaterial({
    uniforms: { tSky: { value: dome }, uRot: { value: hdrAz - wantAz }, uFog: { value: skyFog }, uNight: skyNight, uOver: skyOver },
    vertexShader: `varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }`,
    fragmentShader: `uniform sampler2D tSky; uniform float uRot, uNight, uOver; uniform vec3 uFog; varying vec3 vDir;
      float hs(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main(){ vec3 d = normalize(vDir); float c = cos(uRot), s = sin(uRot); d = vec3(c * d.x - s * d.z, d.y, s * d.x + c * d.z);
        float u = atan(d.z, d.x) / 6.28318 + 0.5, v = asin(clamp(d.y, -1.0, 1.0)) / 3.14159 + 0.5;
        float tv = (1.0 - v) / 0.53;
        vec3 col = texture2D(tSky, vec2(u, 1.0 - clamp(tv, 0.0, 1.0))).rgb * 2.0;
        // cloud: the photograph greyed and flattened toward a pale lid
        { float g = dot(col, vec3(0.3, 0.59, 0.11)); col = mix(col, mix(vec3(g), vec3(0.78, 0.8, 0.84), 0.5) * vec3(0.95, 0.98, 1.04) * 1.05, uOver); }
        if (uNight > 0.0) {
          // night: deep blue going black overhead, stars, a glow low where the moon is
          vec3 nc = mix(vec3(0.03, 0.045, 0.085), vec3(0.004, 0.007, 0.018), smoothstep(0.0, 0.7, d.y));
          vec2 sp = vec2(u * 900.0, v * 300.0); vec2 cell = floor(sp); float st = hs(cell);
          float tw = step(0.985, st) * smoothstep(0.35, 0.0, length(fract(sp) - 0.5)) * (0.6 + 0.4 * hs(cell + 3.1));
          nc += vec3(0.85, 0.9, 1.0) * tw * 1.6 * smoothstep(0.02, 0.2, d.y) * (1.0 - uOver);
          col = mix(col, nc * (1.0 + uOver * 0.6), uNight);
        }
        col = mix(col, uFog * 1.4, smoothstep(0.08, -0.02, d.y));
        gl_FragColor = vec4(col, 1.0); }`,
    side: THREE.BackSide, depthWrite: false,
  });
  const skyMesh = new THREE.Mesh(new THREE.SphereGeometry(5000, 48, 24), skyMat);
  skyMesh.frustumCulled = false; skyMesh.renderOrder = 1000; three.add(skyMesh);

  // ---- live sky: the real hour for the place, the real weather when the page may ask ----
  const T = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
  const S = (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } };
  let livePlace = scene.place || window.TOWN_PLACE || null;
  if (q.has("lat") && q.has("lng")) livePlace = { lat: +q.get("lat"), lng: +q.get("lng") };
  let live = q.has("live") ? q.get("live") !== "0" : !q.has("sunel") && (tekton ? T("corner.live") === "1" : T("corner.live") !== "0");
  let fixedTime = q.has("time") ? Date.parse(q.get("time")) : null;   // for pictures of a set hour
  const net = !window.TOWN_OFFLINE && q.get("wx") !== "0" && !shot;
  let lastSky = -1e9, lastFetch = -1e9, lastT = 0, nextFlash = 5, flashT = -1, manualWx = false, liveSun = { el: sunEl, az: 0 };
  const shadowDir = new THREE.Vector3();
  function where() { return livePlace && isFinite(livePlace.lat) && isFinite(livePlace.lng) ? livePlace : guessPlace(); }
  function readSky() {
    const P = where(), s = sky(fixedTime ?? Date.now(), P.lat, P.lng);
    liveSun = s.sun; moon = s.moon; sunEl = s.sun.el; setAz(THREE.MathUtils.degToRad(s.sun.az));
  }
  function setWeather(w, state, source, instant) {
    Object.assign(wxTo, { ...STATES[state] || {}, ...w });
    wxState = state; wxSource = source;
    if (instant) { Object.assign(wx, wxTo); wet = wx.rain > 0.05 ? Math.min(1, 0.45 + wx.rain) : 0; snowCover = wx.snow > 0.05 ? 0.85 : 0; }
  }
  async function askWeather() {
    if (!net || manualWx) return;
    const P = where(), r = await fetchWeather(P.lat, P.lng);
    if (!r || manualWx) return;
    const first = wxSource !== "live";
    setWeather(r.w, r.state, "live", false);
    if (first) { if (r.w.snow > 0.05) snowCover = 0.6; if (r.w.rain > 0.05) wet = 0.6; }
  }
  /// Each frame: the clock (every 15 s), the weather fading over about 20 s, wet and snow building
  /// and going, lightning in a storm. Returns true when the light changed.
  function liveTick(t) {
    const dt = Math.min(1, Math.max(0, t - lastT)); lastT = t;
    let ch = false;
    if (live && (t - lastSky > 15 || shot)) { lastSky = t; readSky(); ch = true; }
    if (net && t - lastFetch > 900) { lastFetch = t; askWeather(); }
    const k = shot ? 1 : 1 - Math.exp(-dt / 7);
    for (const key of ["cloud", "fog", "rain", "snow", "thunder", "wind", "temp"]) { const d = wxTo[key] - wx[key]; if (Math.abs(d) > 1e-4) { wx[key] += d * k; ch = true; } }
    let dd = ((wxTo.windDir - wx.windDir + 540) % 360) - 180; if (Math.abs(dd) > 0.05) { wx.windDir += dd * k; ch = true; }
    if (!shot) {
      const wetTo = wx.rain > 0.05 ? Math.min(1, 0.45 + wx.rain) : 0;
      const w0 = wet; wet += wetTo > wet ? Math.min(wetTo - wet, dt / 90) : -Math.min(wet - wetTo, dt / 1200);
      const s0 = snowCover; if (wx.snow > 0.05) snowCover = Math.min(1, snowCover + dt / 300 * (0.5 + wx.snow)); else if (wx.temp > 1) snowCover = Math.max(0, snowCover - dt / 1800);
      if (w0 !== wet || s0 !== snowCover) ch = true;
    }
    // lightning: a double flicker now and then, far off
    let fl = 0;
    if (wx.thunder > 0.5 && !shot) {
      if (t > nextFlash) { flashT = t; nextFlash = t + 7 + Math.random() * 18; }
      const a = t - flashT; if (a >= 0 && a < 0.5) fl = (a < 0.08 ? 1 : a > 0.18 && a < 0.27 ? 0.7 : 0) * (0.4 + 0.3 * wx.thunder);
    }
    if (post) post.finalMat.uniforms.uFlash.value = fl;
    return ch;
  }

  // ---- camera ----
  const FOV = +(q.get("fov") || 50);
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.5, 6000);
  const home = { x: view0.target[0], y: view0.target[1], heading: view0.heading, pitch: view0.pitch, dist: view0.dist };
  const now = { ...home }, want = { ...home }; let aimAt = null;
  for (const k of ["x", "y", "dist", "pitch", "heading"]) if (q.has(k)) now[k] = want[k] = +q.get(k);
  const limits = { dist: [2.5, 900], pitch: [2, 89] };
  /// Keep the eye out of crowns and roofs: the lowest an eye may be at any spot (world.clear).
  // keeping the eye clear: aloft the view tilts up over what is in the way (lift, degrees); near the
  // street the eye and what it looks at rise together instead (rise, metres), so a zoom that ends
  // over a roof looks out across the roofs rather than straight down. Both eased when moving.
  let lift = 0, rise = 0;
  /// Keep a view's target at least EDGE_IN m inside the wall: moved straight in across the edge
  /// (along the edge's normal, so a drag along the wall slides along it). Applied to the wanted
  /// view as the gestures change it; the camera then eases to it, so nothing pushes back each frame.
  // (it used to be pulled toward the middle in 1 % steps of the radius every frame while the
  // camera eased back out toward the wanted view beyond it: a 3 m saw-tooth, the shake by the wall)
  const EDGE_IN = 12;
  function keepIn(c) {
    for (let it = 0; it < 4; it++) {
      const e = edgeDist(area, c.x, c.y); if (e >= EDGE_IN) return c;
      const gx = edgeDist(area, c.x + 0.5, c.y) - edgeDist(area, c.x - 0.5, c.y), gy = edgeDist(area, c.x, c.y + 0.5) - edgeDist(area, c.x, c.y - 0.5);
      const gl = Math.hypot(gx, gy), m = EDGE_IN - e + 0.01;
      if (gl < 1e-6) { const r = Math.hypot(c.x, c.y) || 1; c.x -= c.x / r * m; c.y -= c.y / r * m; } else { c.x += gx / gl * m; c.y += gy / gl * m; }
    }
    return c;
  }
  function place(c, smooth = false) {
    c.dist = THREE.MathUtils.clamp(c.dist, ...limits.dist); c.pitch = THREE.MathUtils.clamp(c.pitch, ...limits.pitch);
    // what the view looks at stays inside the wall (the wanted view is already kept there, so
    // this only catches views set by hand; it moves straight in to the line, no steps)
    keepIn(c);
    const h = THREE.MathUtils.degToRad(c.heading);
    const fx = Math.sin(h), fy = Math.cos(h);
    const gz = hAt(c.x, c.y);
    // zooming in from the sky ends at eye height on the street: below about 45 m the view eases
    // down toward the horizon, continuously, so a pinch takes you from the air to the lane
    const pe = c.dist < 45 ? Math.min(c.pitch, 4 + (c.pitch - 4) * Math.pow(c.dist / 45, 1.3)) : c.pitch;
    const eyeAt = (pd) => { const p = THREE.MathUtils.degToRad(pd), back = c.dist * Math.cos(p); return [c.x - fx * back, c.y - fy * back, c.dist * Math.sin(p) + gz + 1.5]; };
    const clearAt = (pd) => { const [ex, ey, ez] = eyeAt(pd); return ez >= world.clear(ex, ey); };
    let p0 = pe;
    for (let it = 0; it < 23 && p0 < limits.pitch[1] && !clearAt(p0); it++) p0 = Math.min(limits.pitch[1], p0 + 2.5);
    // the lowest clear pitch, found finely so the eye rises smoothly over a roof, not in steps
    if (p0 > pe) { let lo = Math.max(pe, p0 - 2.5), hi = p0; for (let k = 0; k < 6; k++) { const m = (lo + hi) / 2; if (clearAt(m)) hi = m; else lo = m; } p0 = hi; }
    const aloft = THREE.MathUtils.smoothstep(c.dist, 28, 45);
    const needL = (p0 - pe) * aloft, [sx, sy, sz] = eyeAt(pe + needL), needR = Math.max(0, world.clear(sx, sy) - sz);
    const ease = (v, to) => (smooth ? v + (to - v) * (to > v ? 0.22 : 0.1) : to);
    lift = ease(lift, needL); rise = ease(rise, needR);
    { const [ex, ey, ez] = eyeAt(Math.min(limits.pitch[1], pe + lift)); camera.position.set(ex, ez + rise, -ey); }
    camera.up.set(0, 1, 0);
    camera.lookAt(c.x, gz + 1.5 + rise, -c.y);
    // near plane follows the eye's height over the ground: fine depth at the street, none wasted aloft
    const above = camera.position.y - hAt(camera.position.x, -camera.position.z);
    const nearP = THREE.MathUtils.clamp(above * 0.08, 0.08, 1.0);
    if (Math.abs(camera.near - nearP) > 0.01) { camera.near = nearP; camera.updateProjectionMatrix(); }
    camera.updateMatrixWorld();
  }

  // ---- size and drawing ----
  post = new Post(renderer, { samples: phone && tekton ? 0 : 4, phone });
  post.air.uFogBase.value = hAt(0, 0);
  // torches by the doors nearest the first view, for the night look
  {
    const picked = [];
    const ds = [...world.doors].sort((a, b) => Math.hypot(a.x - home.x, a.y - home.y) - Math.hypot(b.x - home.x, b.y - home.y));
    for (const d of ds) { if (picked.length >= 8) break; if (picked.some((p) => Math.hypot(p.x - d.x, p.y - d.y) < 9)) continue; picked.push(d); }
    picked.forEach((d, i) => post.finalMat.uniforms.uTorch.value[i].set(d.x + d.nx * 0.45 + d.ex * 0.9, hAt(d.x, d.y) + 2.3, -(d.y + d.ny * 0.45 + d.ey * 0.9), 15));
    post.finalMat.uniforms.uTorchN.value = picked.length;
  }
  // ink and wash up close (ink.js), off unless asked: ?inkwash=1 (0.6 light, 1.4 heavy)
  const laneInk = () => (world.parts && world.parts.lanes ? laneStrokes(world.parts.lanes.lanes || [], hAt) : null);   // ruts and stones on the ways
  // (the houses' far stand-ins are left out: their edges would double the full houses' and cancel)
  const collectHouseMeshes = () => { const l = []; world.group.traverse((o) => { if (o.isMesh && /^house-(?!glass)/.test(o.name) && !o.userData.lite) l.push(o); }); return l; };
  if (q.has("inkwash")) post.setInk(q.get("inkwash") === "" ? 1 : +q.get("inkwash"));
  // the authored pen lines are part of the look (?inklines=0 leaves them out): drawn in the scene,
  // found in idle slices after the first frame (at once for ?shot)
  const inkLines = new InkLines({ phone, sunW: post.air.uSunW });
  three.add(inkLines.mesh);
  const buildInk = () => inkLines.build(collectHouseMeshes(), laneInk(), { slices: !shot, near: camera.position.clone() });
  if (tekton ? q.get("inklines") === "1" : q.get("inklines") !== "0") { if (shot) buildInk(); else setTimeout(buildInk, 300); } else inkLines.on = false;
  setSun(sunEl);
  const baseExp = +(q.get("exp") || 0.82); let expo = baseExp, shadeLift = 0, frameN = 0;
  post.finalMat.uniforms.uExposure.value = baseExp;
  const W = () => (shot ? +q.get("w") : innerWidth), H = () => (shot ? +q.get("h") : innerHeight);
  // Limit the total cost of HDR, bloom and AO even on very dense screens.
  const ratio = () => shot ? 1 : Math.min(devicePixelRatio || 1, tekton && phone ? 1.55 : 2,
    tekton ? Math.sqrt((phone ? 650000 : 4150000) / Math.max(1,W()*H())) : 2);
  function size() {
    renderer.setPixelRatio(ratio());
    renderer.setSize(W(), H(), !shot);
    if (shot) { canvas.style.width = W() + "px"; canvas.style.height = H() + "px"; }
    const v = renderer.getDrawingBufferSize(new THREE.Vector2());
    post.setSize(v.x, v.y);
    camera.aspect = W() / H(); camera.fov = camera.aspect < 1 ? FOV : FOV * 0.8; camera.updateProjectionMatrix();
  }
  size();
  addEventListener("resize", size);

  // the sun's shadow map fitted to the view, faded out before its edge (shadowfit.js)
  const sfit = makeShadowFit({ sun, camera, hAt, R, mapSize: ss, phone });
  sfit.wrap(three);
  function fitShadow(force) {
    if (force) sfit.wrap(three);
    const ch = sfit.fit(sunDir, force);
    if (ch) renderer.shadowMap.needsUpdate = true;
    return ch;
  }
  const clock0 = performance.now();
  const seconds = () => (shot ? 12.5 : (performance.now() - clock0) / 1000);
  let stats = {};
  const sunFar = new THREE.Vector3();
  function draw() {
    const t = seconds();
    U.uTime.value = t;
    post.air.uWindT.value.set(t * 0.012 * (0.4 + U.uWind.value), t * 0.007 * (0.4 + U.uWind.value));
    U.uSunW.value.copy(sunDir);
    place(now, !shot);
    street.apply();
    if (aimAt) { camera.position.set(aimAt[0], aimAt[2], -aimAt[1]); camera.lookAt(aimAt[3], aimAt[5], -aimAt[4]); camera.updateMatrixWorld(); }
    if (liveTick(t)) {
      setSun(sunEl);
      if (shadowDir.angleTo(sunDir) > 0.005) { shadowDir.copy(sunDir); fitShadow(true); }
    }
    fitShadow(false);
    { const r = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0); post.finalMat.uniforms.uSlant.value = -0.22 * wx.wind * (r.x * U.uWindDir.value.x + r.z * U.uWindDir.value.y); }
    U.uSunV.value.copy(sunDir).transformDirection(camera.matrixWorldInverse);
    if (world.update(camera, false, t)) renderer.shadowMap.needsUpdate = true;
    skyMesh.position.copy(camera.position);
    renderer.info.reset();
    sunFar.copy(camera.position).addScaledVector(sunDir, 4000);
    post.focus = (street.focus() || now).dist;
    // a view mostly in shade by day is let up a little, as the eye would
    if (frameN % 240 === 0) sfit.wrap(three);
    if (++frameN % 12 === 1 || shot) {
      const day = THREE.MathUtils.smoothstep(sunEl, 2, 8) * (1 - Math.min(1, wx.cloud * 1.2));
      shadeLift = day > 0.01 ? day * (1 - litFraction(now, now.heading)) : 0;
    }
    expo += ((baseExp * (1 + 0.3 * shadeLift)) - expo) * (shot ? 1 : 0.08);
    post.finalMat.uniforms.uExposure.value = expo; post.finalMat.uniforms.uShade.value = shadeLift;
    if (edit) ui.knobs(edit.step());
    marker.update(); mapOver.update(shot);
    inkLines.update(camera, post.w || 400, post.h || 800);
    post.render(three, camera, t, sunFar);
    stats = { inkTris: inkLines.mesh.visible ? inkLines.tris : 0, ink: inkLines.stats, calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, textures: renderer.info.memory.textures, geometries: renderer.info.memory.geometries };
  }

  // ---- touch, mouse (gestures.js) ----
  const ground0 = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), ray = new THREE.Raycaster(), hit = new THREE.Vector3();
  function groundAt(px, py) {
    const r = canvas.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(((px - r.left) / r.width) * 2 - 1, -((py - r.top) / r.height) * 2 + 1), camera);
    ground0.constant = -hAt(now.x, now.y);
    return ray.ray.intersectPlane(ground0, hit) ? [hit.x, -hit.z] : null;
  }
  // street view (street.js): its button flies down to a lane and back; while there it has the touches
  const street = attachStreet({ canvas, camera, hAt, lanes: world.parts.lanes, boxes: () => world.parts.occ.boxes, trunks: world.parts.spots.slice(0, world.parts.nearSpots), bound: R * 1.25, groundAt, heading: () => now.heading, base, buttons: !shot });
  if (q.get("bob") === "1") street.bob(true);
  const nav = attachGestures({ canvas, want, limits, bound: R, keepIn, groundAt, height: H, enabled: () => !street.active() && !(homeUI && homeUI.inside()) });
  // building and changing the territory (edit.js): its touches are taken before the map's
  let ui = null, edit = null;
  try {
    edit = attachEdit({ world, three, camera, canvas, renderer, scene, U, shot, street, view: () => now, onState: (st) => ui && ui.update(st), ink: inkLines });
    ui = makeEditUI({ base, edit, isStreet: () => street.active() });
  } catch (e) { console.error("building is not available:", e); edit = null; }

  // your home (interior-ui.js): its button goes in at the front door; inside has its own picture
  let homeUI = null, homeSt = false;
  try {
    homeUI = attachHome({ canvas, renderer, world, scene, base, shot, phone, want, now, draw, street, closeBuild: () => ui && ui.open(false),
      sky: () => ({ dir: sunDir, el: sunEl, night: U.uNight.value, col: sun.color, cloud: wx.cloud }) });
  } catch (e) { console.error("the home is not available:", e); homeUI = null; }

  // where the visitor is (marker.js) and the real map over the ground (mapover.js)
  const marker = attachMarker({ three, camera, hAt, R, bound: Math.min(...area.map(([x, y]) => Math.hypot(x, y))) - 12, inside: (x, y) => edgeDist(area, x, y) > 8, origin, mode: shot || window.TOWN_OFFLINE ? "off" : locate, street, want, U, buttons: !shot,
    open: (x, y) => !world.parts.onHouse(x, y, 1.5), lane: (x, y) => world.parts.onRoad(x, y, 0), boxes: () => world.parts.occ.boxes });
  const mapOver = makeMapOverlay({ three, scene, ground: world.parts.ground.mesh, S: Math.min(world.parts.groundR, R + 40), renderer, phone, camera, hAt, clear: world.clear, U });

  let lastTick = performance.now();
  function tick() {
    if (!alive) return;
    requestAnimationFrame(tick);
    if (shot) return;
    if (homeUI) { const st = street.active(); if (st !== homeSt) { homeSt = st; homeUI.update(); } if (homeUI.inside()) { lastTick = performance.now(); homeUI.frame(); return; } }
    const tNow = performance.now(); nav.step((tNow - lastTick) / 1000); lastTick = tNow;
    follow();
    draw();
  }
  /// The camera's one step toward the wanted view (each frame).
  function follow() { keepIn(want); for (const k of ["x", "y", "heading", "pitch", "dist"]) { const d = want[k] - now[k]; now[k] = Math.abs(d) > 1e-3 ? now[k] + d * 0.2 : want[k]; } }

  /// How much of the ground in the lower half of the picture the sun reaches (0..1), for a view
  /// centred on c looking along heading hd, with the sun where it is now.
  function litFraction(c, hd, az = THREE.MathUtils.radToDeg(sunAz), el = sunEl) {
    const h = THREE.MathUtils.degToRad(hd), fx = Math.sin(h), fy = Math.cos(h), k = (c.dist || 56) / 56; let lit = 0, n = 0;
    for (let a = -4; a <= 34; a += 3) for (let sd = -1; sd <= 1; sd += 0.25) {
      const w = (8 + a * 0.45) * k, x = c.x - fx * a * k + fy * sd * w, y = c.y - fy * a * k - fx * sd * w;
      lit += world.sunlit(x, y, az, el); n++;
    }
    return lit / n;
  }
  /// The opening view for the live sun: the composed heading, or, when its foreground lies in
  /// house shadow, the best-lit heading within 60 degrees of it (scored on the ground the lower
  /// half of the picture shows). Night and cloud keep the composed one.
  function liveHeading() {
    if (!live || liveSun.el < 3 || wx.cloud > 0.75) return view0.heading;
    const score = (hd) => litFraction(home, hd);
    const s0 = score(view0.heading);
    if (s0 > 0.55) return view0.heading;
    let best = view0.heading, bs = s0;
    for (let d = -60; d <= 60; d += 10) { const s = score(view0.heading + d) - Math.abs(d) / 60 * 0.12; if (s > bs + 0.08) { bs = s; best = view0.heading + d; } }
    return best;
  }
  if (live && !q.has("heading")) { readSky(); home.heading = now.heading = want.heading = liveHeading(); }

  // the hand-set hour runs along today's real path of the sun, from just before sunrise to just after sunset
  let dayB = { key: "", rise: 0, set: 0 }, handTime = null;
  function dayBounds() {
    const P = where(), now = handTime ?? fixedTime ?? Date.now(), off = (P.lng / 360) * 864e5;
    const noon = Math.floor((now + off) / 864e5) * 864e5 + 432e5 - off, key = `${noon}|${P.lat.toFixed(2)}`;
    if (dayB.key === key) return dayB;
    let rise = noon - 216e5, set = noon + 216e5;
    for (let t = noon - 432e5; t <= noon; t += 3e5) if (sky(t, P.lat, P.lng).sun.el > -0.8) { rise = t; break; }
    for (let t = noon + 432e5; t >= noon; t -= 3e5) if (sky(t, P.lat, P.lng).sun.el > -0.8) { set = t; break; }
    return (dayB = { key, rise: rise - 12e5, set: set + 12e5 });
  }
  function dayAt(f) {
    const B = dayBounds(), ms = B.rise + Math.max(0, Math.min(1, f)) * (B.set - B.rise), P = where(), s = sky(ms, P.lat, P.lng);
    if (live) { live = false; S("corner.live", "0"); }
    handTime = ms; liveSun = s.sun; moon = s.moon; sunEl = s.sun.el; setAz(THREE.MathUtils.degToRad(s.sun.az));
    setSun(sunEl); fitShadow(true); draw();
    return { time: ms, el: sunEl };
  }
  function dayFrac() { const B = dayBounds(), t = handTime ?? fixedTime ?? Date.now(); return Math.max(0, Math.min(1, (t - B.rise) / (B.set - B.rise))); }
  function goManual() { if (!live) return; live = false; S("corner.live", "0"); setAz(artAz); }
  const sheet = makeSheet({
    place: placeField,
    onSun: (el) => { goManual(); sunEl = el; setSun(el); fitShadow(true); if (shot) draw(); },
    onDay: (f) => dayAt(f),
    dayFrac: () => dayFrac(),
    haze: hazeK,
    onHaze: (k) => { hazeK = k; try { localStorage.setItem("corner.haze", String(k)); } catch {} setSun(sunEl); draw(); },
    sun: sunEl,
    map: { get: () => mapOver.state(), set: (on, op) => { mapOver.set(on, op); if (shot) draw(); } },
    ring: { get: () => marker.ring(), set: (r) => { const v = marker.ring(r); if (shot) draw(); return v; }, presets: marker.presets },
  });

  fitShadow(true);
  world.update(camera, true, seconds());
  draw(); if (!phone || shot) draw();
  document.body.classList.add("ready", "corner");
  say("");
  requestAnimationFrame(tick);

  window.__corner = {
    ready: true,
    set(v) { Object.assign(want, v); Object.assign(now, v); place(now); draw(); return { ...now, eye: camera.position.toArray().map((x) => +x.toFixed(1)) }; },
    draw() { draw(); return true; },
    /// For checks: run n frames of the camera without drawing (each(i, canvas) may send events
    /// first); returns each frame's eye (corner frame, z up) and what it looks at.
    steps(n, each) {
      const out = [];
      for (let i = 0; i < n; i++) {
        if (each) each(i, canvas);
        nav.step(1 / 60); follow(); place(now, true);
        const e = camera.position;
        out.push([e.x, -e.z, e.y, now.x, now.y, now.dist, now.pitch].map((v) => +v.toFixed(3)));
      }
      return out;
    },
    /// For checking frames: aim([ex, ey, ez, tx, ty, tz]) puts the eye and its target (corner frame, z up) by hand; aim(null) lets go.
    aim(a) { aimAt = a; draw(); return true; },
    /// Re-trace the computed light round a spot after an edit (bake.js); returns its time and tiles.
    rebake: (x, y, r) => (world.bake ? world.bake.rebake(x, y, r) : null),
    /// What is under a point of the picture (0..1 across and down): mesh name and the hit point.
    pick(fx, fy) { const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(fx * 2 - 1, 1 - fy * 2), camera); const h = rc.intersectObjects(world.group.children, true).find((i) => i.object.visible && !i.object.isInstancedMesh); return h ? { name: h.object.name, p: [h.point.x, -h.point.z, h.point.y].map((v) => +v.toFixed(1)), n: h.face && h.face.normal.toArray().map((v) => +v.toFixed(2)) } : null; },
    stats: () => ({ ...stats, ...world.stats() }),
    /// The lowest an eye may be at a spot (metres up), and the ground there: for checking the street view.
    clear: (x, y) => ({ eye: +world.clear(x, y).toFixed(2), ground: +hAt(x, y).toFixed(2) }),
    sheet: (on) => sheet.open(on),
    /// Street view: toggle(sx, sy) flies down to the lane nearest that screen point (or the middle) or back up;
    /// state(), motion(on) turns following the phone's turn on or off; bob(on) the head bob; sim(secs, {f, r, jog, turn})
    /// runs the walker without drawing (checks); place(x, y, heading) puts the walker there.
    street: { toggle: (sx, sy) => street.toggle(sx, sy), state: () => street.state(), motion: (on) => street.motion(on), bob: (on) => street.bob(on), sim: (s, w) => street.sim(s, w), place: (x, y, hd) => { street.place(x, y, hd); draw(); return street.state(); } },
    /// For checks: the house boxes the walker slides along and the near trees ({ x, y, h }).
    /// For checks: the open lots (pastures...), their field gates ({ c, w, into }) and where the ground is trodden to mud ([x, y, r]).
    lots: () => ({ lots: world.parts.lots.map((l) => ({ k: l.k, a: l.a, p: l.p })), muds: world.parts.houses.muds || [], gates: world.parts.houses.fieldGates || [] }),
    solids: () => ({ boxes: world.parts.occ.boxes.map((b) => ({ c: b.c, u: b.u, a: b.a, b: b.b })), trees: world.parts.spots.slice(0, world.parts.nearSpots).map((t) => ({ x: t.x, y: t.y, h: t.h })), lanes: world.parts.lanes.stats() }),
    view: () => ({ ...now, want: { ...want }, eye: camera.position.toArray().map((x) => +x.toFixed(2)), ground: +hAt(camera.position.x, -camera.position.z).toFixed(2) }),
    sunAz(rel) { sunAz = THREE.MathUtils.degToRad(view0.heading + rel); wantAz = Math.atan2(-Math.cos(sunAz), Math.sin(sunAz)); three.environmentRotation.set(0, hdrAz - wantAz, 0); skyMat.uniforms.uRot.value = hdrAz - wantAz; setSun(sunEl); fitShadow(true); return true; },
    sun(el) { goManual(); sunEl = el; setSun(el); fitShadow(true); return true; },
    /// Live sky: live() reads the state, live(true|false) turns it on or off (kept for next time).
    live(on) {
      if (on === true || on === false) {
        live = on; S("corner.live", on ? "1" : "0");
        if (on) { handTime = null; lastSky = -1e9; if (manualWx) { manualWx = false; setWeather({}, "clear", "clock", false); lastFetch = -1e9; } } else setAz(artAz);
        draw(); return true;
      }
      return { on: live, time: new Date(fixedTime ?? Date.now()).toISOString(), sun: { el: +liveSun.el.toFixed(1), az: +liveSun.az.toFixed(1) }, moon: { el: +moon.el.toFixed(1), az: +moon.az.toFixed(1), lit: +moon.lit.toFixed(2) },
        weather: { state: wxState, cloud: +wx.cloud.toFixed(2), rain: +wx.rain.toFixed(2), snow: +wx.snow.toFixed(2), fog: +wx.fog.toFixed(2), wind: +wx.wind.toFixed(2), windDir: Math.round(wx.windDir), temp: +wx.temp.toFixed(1), wet: +wet.toFixed(2), snowCover: +snowCover.toFixed(2), source: wxSource } };
    },
    /// Set the weather by hand: a state name (clear, partly, overcast, fog, drizzle, rain, storm,
    /// snow), or a recorded Open-Meteo "current" object; "live" goes back to the real weather.
    weather(st, opts = {}) {
      if (st === "live") { manualWx = false; setWeather({}, "clear", "clock", opts.instant ?? shot); lastFetch = -1e9; if (shot) { setSun(sunEl); fitShadow(true); draw(); } return true; }
      if (st && typeof st === "object") { const r = fromOpenMeteo(st); manualWx = false; setWeather(r.w, r.state, "live", opts.instant ?? shot); }
      else if (STATES[st]) { manualWx = true; setWeather({}, st, "manual", opts.instant ?? shot); } else return false;
      setSun(sunEl);   // (an instant change leaves nothing for the next frames to fade, so the light is set now)
      if (shot) { fitShadow(true); draw(); }
      return true;
    },
    /// The place for the live sky ({lat, lng}); the weather is asked for again.
    place(p) { if (!p) return where(); livePlace = { lat: +p.lat, lng: +p.lng }; lastSky = -1e9; lastFetch = -1e9; draw(); return true; },
    /// A set moment for the live sky (ms or ISO), or null for the device's clock.
    /// The hand-set hour as a fraction of today from sunrise (0) to sunset (1); haze(k) the air's thickness.
    day: (f) => (f == null ? dayFrac() : dayAt(f)),
    haze(k) { if (k == null) return hazeK; hazeK = +k; setSun(sunEl); draw(); return true; },
    time(v) { handTime = null; fixedTime = v == null ? null : typeof v === "number" ? v : Date.parse(v); lastSky = -1e9; draw(); return true; },
    /// Building (edit.js): edits() the territory's edit list, applyEdits(list) replaces it; edit the editor.
    edits: () => (edit ? edit.edits() : []),
    applyEdits: (l) => { const n = edit ? edit.applyEdits(l) : 0; draw(); return n; },
    edit: edit && Object.assign(Object.create(edit), { open: (on) => ui.open(on), knobsNow: () => { ui.knobs(edit.step()); return true; } }),
    /// The trees' season (season.js): season() reads it, season("YYYY-MM-DD") shows that time of year.
    /// For checks: the trees with their painted kinds ({ x, y, h, kind }).
    treeKinds: () => world.parts.trees.sets.flatMap((st) => st.items.map((t) => ({ x: t.x, y: t.y, h: t.h, kind: st.kind }))),
    /// The scanned trees (default) have no seasons yet: season() answers null there. paintTrees() says which trees are on.
    season(d) { if (!world.parts.trees.season) return null; const r = world.parts.trees.season(d); if (d !== undefined) draw(); return r; },
    paintTrees: () => PAINT_TREES,
    /// Authored ink strokes on the houses and the church (inklines.js): inkLines(true|false).
    /// For checks: inkDbg({ dbg: 1 shows each stroke's quad and line in red, depth: false draws them over everything }).
    inkDbg(o = {}) { inkLines.mat.uniforms.uDbg.value = o.dbg || 0; inkLines.mat.depthTest = o.depth !== false; inkLines.mat.needsUpdate = true; draw(); return true; },
    inkLines(on) { if (on && !inkLines.ready) buildInk(); inkLines.on = !!on; if (shot) draw(); return { on: inkLines.on, ...inkLines.stats }; },
    /// Ink and wash (ink.js): ink() reads the strength, ink(k) sets it (0 off, 1 medium); dbg 3 shows the drawing alone.
    ink(k, dbg) { if (k === undefined) return post.ink ? post.ink.k : 0; post.setInk(k); if (post.ink) post.ink.inkMat.uniforms.uDbg.value = dbg || 0; if (shot) draw(); return true; },
    /// You are here (marker.js): state() in metres from the origin, find() flies the view there.
    you: { state: () => marker.state(), find: () => marker.findMe(), mode: (m) => marker.mode(m), ring: (r) => { const v = marker.ring(r); if (shot) draw(); return v; }, fake: (x, y, hd) => { marker.fake(x, y, hd); draw(); return marker.state(); } },
    /// The real map over the ground (mapover.js): map() reads, map(on, opacity 0..1) sets.
    map(on, op) { if (on === undefined && op === undefined) return mapOver.state(); const r = mapOver.set(on, op); if (shot) draw(); return r; },
    /// The street names drawn now over the picture ({ name, x, y, ang, size, a }), for checks.
    mapLabels: () => mapOver.labels(),
    /// For checks: the built parts (world.js), and the scene graph.
    parts: () => world.parts, three: () => three, shadow: () => sfit.state(),
    /// Your home (interior-ui.js, interior.js): home() the house; enterHome(on) goes in or out;
    /// interior() its rooms, pieces and what drawing it costs; interiorEdits() its change list;
    /// inside: the controls (floor, mode, walkTo, add, select, drag, rotate, paint, undo...).
    home: () => (homeUI ? homeUI.home() : null),
    enterHome: async (on = true, opts) => { if (!homeUI) return false; const r = await homeUI.enter(!!on, opts); return r; },
    interior: () => { const I = homeUI && homeUI.api(); if (!I) return null; if (shot && homeUI.inside()) homeUI.render(); return { ...I.info(), draw: I.stats(), lights: I.lights(), floor: I.floor(), mode: I.mode(), inside: homeUI.inside() }; },
    interiorEdits: () => { const I = homeUI && homeUI.api(); return I ? I.edits() : []; },
    inside: homeUI && {
      api: () => homeUI.api(),
      record: () => homeUI.record(),
      render: () => { homeUI.render(); return homeUI.api() ? homeUI.api().stats() : null; },
      transition: (k, f) => homeUI.transition(k, f), clearTransition: () => homeUI.clearTransition(),
      deco: (on) => homeUI.deco(on), cat: (c) => homeUI.cat(c), say: (t) => homeUI.say(t), update: () => homeUI.update(),
    },
  };
  window.__town = { ready: true, stats: () => window.__corner.stats(), draw: () => draw() };

  /// Take this territory down so another can be built in its place (locate.js): stop drawing,
  /// let go of the GPU, drop the listeners (with the canvas) and the sheet.
  function dispose() {
    alive = false;
    removeEventListener("resize", size);
    nav.detach(); if (homeUI) homeUI.detach(); street.detach(); sheet.destroy(); marker.detach(); mapOver.dispose(); if (edit) { edit.detach(); ui.destroy(); }
    try { renderer.dispose(); renderer.forceContextLoss(); } catch { /* already gone */ }
    canvas.replaceWith(canvas.cloneNode(false));
    window.__corner = null; window.__town = null;
    document.body.classList.remove("ready");
  }
  return { dispose };
}
