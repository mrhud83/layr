// One street corner of the town, built from real scanned and photographed material: the corner
// mode of the town page (town.html?corner). It keeps the town's layout from the map (house
// outlines and heights, roads, tree spots, the lie of the land) for about 120 m round the scene's
// origin, and draws it with real assets: scanned trees, photographed surfaces at true scale, a
// photographed sky that lights the scene, one low sun.
//
// Looking: drag to move, pinch or scroll to zoom, twist with two fingers (or right-drag) to
// turn, two fingers up or down to tilt. The one small control at the bottom opens the sheet with
// the time of day, the way back to the first view and the full town.
import * as THREE from "three";
import { RGBELoader } from "three/addons/loaders/RGBELoader.js";
import { terrain } from "../town.js";
import { loadTrees, buildTrees } from "./trees.js";
import { Post } from "./post.js";
import { buildCorner } from "./world.js";
import { makeSheet } from "./sheet.js";
import { LOOKS } from "./looks.js";

const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));

export async function runCorner({ scene, q, base = "/art/real/", say = () => {}, phoneTier }) {
  const shot = q.has("shot");
  const phone = phoneTier;
  const canvas = document.getElementById("town");
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance", preserveDrawingBuffer: shot });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.info.autoReset = false;
  say("Loading");

  const R = +(q.get("r") || 120);
  const ground = terrain(scene);
  const hAt = (x, y) => ground.at(x, y);
  const three = new THREE.Scene();
  const U = { uTime: { value: 0 }, uWind: { value: 1 }, uSunV: { value: new THREE.Vector3() }, uSunCol: { value: new THREE.Color() }, uNight: { value: 0 }, uSunW: { value: new THREE.Vector3() }, uSunEl: { value: 18 } };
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

  say("Building the corner");
  await wait(16);
  const world = await buildCorner({ scene, R, hAt, U, phone, base, trees, mode: q.get("corner") || "", renderer });
  three.add(world.group);

  // the sun: low, from ahead and to the right of the first view, so the house fronts catch it,
  // the lane in front of them is half in sun with shadows raking across it, and the haze glows
  // toward it at the right of the picture. The photographed sky is turned so its sun sits there too.
  const view0 = world.view;
  let sunAz = THREE.MathUtils.degToRad(view0.heading + +(q.get("sunaz") || 50));
  const sunDir = new THREE.Vector3();
  const hdrSunU = 0.612;   // where the photographed sun is across the picture
  const hdrAz = (hdrSunU - 0.5) * Math.PI * 2;   // its angle in three's equirect mapping
  let wantAz = Math.atan2(-Math.cos(sunAz), Math.sin(sunAz));
  three.environmentRotation.set(0, hdrAz - wantAz, 0);
  const envI = +(q.get("envi") || 0.95), sunI = +(q.get("suni") || 7.5);
  const sun = new THREE.DirectionalLight(0xffffff, sunI);
  sun.castShadow = true;
  const ss = phone ? 2048 : 4096;
  sun.shadow.mapSize.set(ss, ss);
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.04;
  three.add(sun, sun.target);
  // warm light thrown back off the sunlit ground and walls, from the side away from the sun
  const bounce = new THREE.DirectionalLight(0xffc48a, 0.0);
  three.add(bounce, bounce.target);
  const warm = new THREE.Color(1.0, 0.62, 0.34), day = new THREE.Color(1.0, 0.93, 0.84);
  /// The hour, as the sun's height in degrees: colour and strength follow it (low = deep gold).
  function setSun(el) {
    if (look === "raid") el = 34; else if (look === "winter") el = Math.min(el, 10);
    const e = THREE.MathUtils.degToRad(el);
    sunDir.set(Math.sin(sunAz) * Math.cos(e), Math.sin(e), -Math.cos(sunAz) * Math.cos(e)).normalize();
    const k = THREE.MathUtils.smoothstep(el, 6, 45);
    sun.color.copy(warm).lerp(day, k).lerp(new THREE.Color(1.0, 0.78, 0.52), el > 14 && el < 30 ? 0.6 : 0);
    sun.intensity = sunI * (0.55 + 0.45 * THREE.MathUtils.smoothstep(el, 3, 22)) * (1 - 0.2 * k);
    three.environmentIntensity = envI * (0.75 + 0.35 * k);
    U.uSunCol.value.copy(sun.color).multiplyScalar(sun.intensity);
    U.uNight.value = 1 - THREE.MathUtils.smoothstep(el, 3, 14); U.uSunEl.value = el;
    bounce.position.set(-sunDir.x, 0.35, -sunDir.z); bounce.target.position.set(0, 0, 0);
    bounce.intensity = sun.intensity * 0.16; bounce.color.copy(sun.color).lerp(new THREE.Color(0.9, 0.62, 0.4), 0.5);
    // the air: a cool blue haze lifted by the sun's colour, thicker and lower when the sun is low;
    // mist lies in the hollows near sundown
    if (post) {
      const A = post.air, low = 1 - THREE.MathUtils.smoothstep(el, 8, 40);
      A.uSunW.value.copy(sunDir);
      A.uSunC.value.copy(sun.color).multiplyScalar(0.55 + 0.6 * low);
      A.uFogC.value.setRGB(0.36, 0.42, 0.52).lerp(new THREE.Color(0.62, 0.55, 0.5), 0.35 * low).multiplyScalar(0.8 + 0.5 * (1 - low));
      A.uFogD.value = (0.0011 + 0.0013 * low) * +(q.get("fogk") || 1);
      A.uFogH.value = 22 + 18 * (1 - low);
      A.uMist.value = THREE.MathUtils.smoothstep(18 - el, 0, 12) * +(q.get("mist") || 1);
      skyFog.copy(A.uFogC.value);
    }
    skyMode.value = look === "raid" ? 1 : look === "winter" ? 2 : 0;
    if (look === "raid") {
      // the moon: cool, weak, from high; the sky dark; windows lit; a thin mist on the ground
      sun.color.setRGB(0.55, 0.68, 1.0); sun.intensity = 1.9;
      three.environmentIntensity = 0.11;
      bounce.intensity = 0;
      U.uSunCol.value.copy(sun.color).multiplyScalar(sun.intensity); U.uNight.value = 1;
      if (post) {
        const A = post.air;
        A.uSunC.value.setRGB(0.06, 0.08, 0.14); A.uFogC.value.setRGB(0.028, 0.04, 0.075);
        A.uFogD.value = 0.0028; A.uFogH.value = 26; A.uMist.value = 0.7;
        skyFog.copy(A.uFogC.value);
      }
    } else if (look === "winter") {
      // a low pale sun through cold air, a white sky, a breath of frost in the haze
      sun.color.setRGB(1.0, 0.9, 0.78); sun.intensity = sunI * 0.85;
      three.environmentIntensity = envI * 1.05;
      bounce.color.setRGB(0.8, 0.86, 1.0); bounce.intensity = sun.intensity * 0.22;
      U.uSunCol.value.copy(sun.color).multiplyScalar(sun.intensity);
      if (post) {
        const A = post.air;
        A.uSunC.value.setRGB(0.95, 0.85, 0.72); A.uFogC.value.setRGB(0.6, 0.66, 0.76);
        A.uFogD.value = 0.0026; A.uFogH.value = 30; A.uMist.value = 0.45;
        skyFog.copy(A.uFogC.value);
      }
    }
  }
  let sunEl = +(q.get("sunel") || 18);
  // the look (looks.js): from the address, else the last one chosen
  const lookIds = LOOKS.map((l) => l.id);
  let look = "true";
  try { look = localStorage.getItem("corner.look") || "true"; } catch { /* private mode */ }
  if (q.has("look")) look = q.get("look");
  if (!lookIds.includes(look)) look = "true";
  const skyMode = { value: 0 };

  // the sky itself: the photograph, drawn behind everything
  dome.colorSpace = THREE.SRGBColorSpace;
  const skyMat = new THREE.ShaderMaterial({
    uniforms: { tSky: { value: dome }, uRot: { value: hdrAz - wantAz }, uFog: { value: skyFog }, uMode: skyMode },
    vertexShader: `varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }`,
    fragmentShader: `uniform sampler2D tSky; uniform float uRot, uMode; uniform vec3 uFog; varying vec3 vDir;
      float hs(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main(){ vec3 d = normalize(vDir); float c = cos(uRot), s = sin(uRot); d = vec3(c * d.x - s * d.z, d.y, s * d.x + c * d.z);
        float u = atan(d.z, d.x) / 6.28318 + 0.5, v = asin(clamp(d.y, -1.0, 1.0)) / 3.14159 + 0.5;
        float tv = (1.0 - v) / 0.53;
        vec3 col = texture2D(tSky, vec2(u, 1.0 - clamp(tv, 0.0, 1.0))).rgb * 2.0;
        if (uMode > 1.5) { float g = dot(col, vec3(0.3, 0.59, 0.11)); col = mix(col, vec3(g) * vec3(0.95, 0.98, 1.05) * 1.1, 0.75); }
        else if (uMode > 0.5) {
          // night: deep blue going black overhead, stars, a glow low where the moon is
          col = mix(vec3(0.03, 0.045, 0.085), vec3(0.004, 0.007, 0.018), smoothstep(0.0, 0.7, d.y));
          vec2 sp = vec2(u * 900.0, v * 300.0); vec2 cell = floor(sp); float st = hs(cell);
          float tw = step(0.985, st) * smoothstep(0.35, 0.0, length(fract(sp) - 0.5)) * (0.6 + 0.4 * hs(cell + 3.1));
          col += vec3(0.85, 0.9, 1.0) * tw * 1.6 * smoothstep(0.02, 0.2, d.y);
        }
        col = mix(col, uFog * 1.4, smoothstep(0.08, -0.02, d.y));
        gl_FragColor = vec4(col, 1.0); }`,
    side: THREE.BackSide, depthWrite: false,
  });
  const skyMesh = new THREE.Mesh(new THREE.SphereGeometry(5000, 48, 24), skyMat);
  skyMesh.frustumCulled = false; skyMesh.renderOrder = 1000; three.add(skyMesh);

  // ---- camera ----
  const FOV = 42;
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.5, 6000);
  const home = { x: view0.target[0], y: view0.target[1], heading: view0.heading, pitch: view0.pitch, dist: view0.dist };
  const now = { ...home }, want = { ...home };
  for (const k of ["x", "y", "dist", "pitch", "heading"]) if (q.has(k)) now[k] = want[k] = +q.get(k);
  const limits = { dist: [16, 95], pitch: [24, 78] };
  /// Keep the eye out of crowns and roofs: the lowest an eye may be at any spot (world.clear).
  function place(c) {
    c.dist = THREE.MathUtils.clamp(c.dist, ...limits.dist); c.pitch = THREE.MathUtils.clamp(c.pitch, ...limits.pitch);
    const r = Math.hypot(c.x, c.y); if (r > R * 0.8) { c.x *= R * 0.8 / r; c.y *= R * 0.8 / r; }
    const h = THREE.MathUtils.degToRad(c.heading);
    const fx = Math.sin(h), fy = Math.cos(h);
    const gz = hAt(c.x, c.y);
    for (let it = 0; it < 12; it++) {
      const p = THREE.MathUtils.degToRad(c.pitch), back = c.dist * Math.cos(p), up = c.dist * Math.sin(p);
      const ex = c.x - fx * back, ey = c.y - fy * back, ez = up + gz;
      if (ez >= world.clear(ex, ey) || c.pitch >= limits.pitch[1]) { camera.position.set(ex, ez, -ey); break; }
      c.pitch = Math.min(limits.pitch[1], c.pitch + 2.5);
      if (it === 11) camera.position.set(ex, ez, -ey);
    }
    camera.up.set(0, 1, 0);
    camera.lookAt(c.x, gz + 1.5, -c.y);
    camera.updateMatrixWorld();
  }

  // ---- size and drawing ----
  post = new Post(renderer, { samples: 4, phone });
  post.air.uFogBase.value = hAt(0, 0);
  // torches by the doors nearest the first view, for the night look
  {
    const picked = [];
    const ds = [...world.doors].sort((a, b) => Math.hypot(a.x - home.x, a.y - home.y) - Math.hypot(b.x - home.x, b.y - home.y));
    for (const d of ds) { if (picked.length >= 8) break; if (picked.some((p) => Math.hypot(p.x - d.x, p.y - d.y) < 9)) continue; picked.push(d); }
    picked.forEach((d, i) => post.finalMat.uniforms.uTorch.value[i].set(d.x + d.nx * 0.45 + d.ex * 0.9, hAt(d.x, d.y) + 2.3, -(d.y + d.ny * 0.45 + d.ey * 0.9), 26));
    post.finalMat.uniforms.uTorchN.value = picked.length;
  }
  post.setLook(look);
  setSun(sunEl);
  post.finalMat.uniforms.uExposure.value = +(q.get("exp") || 1.0);
  const W = () => (shot ? +q.get("w") : innerWidth), H = () => (shot ? +q.get("h") : innerHeight);
  const ratio = shot ? 1 : Math.min(devicePixelRatio || 1, phone ? 2 : 2);
  function size() {
    renderer.setPixelRatio(ratio);
    renderer.setSize(W(), H(), !shot);
    if (shot) { canvas.style.width = W() + "px"; canvas.style.height = H() + "px"; }
    const v = renderer.getDrawingBufferSize(new THREE.Vector2());
    post.setSize(v.x, v.y);
    camera.aspect = W() / H(); camera.fov = camera.aspect < 1 ? FOV : FOV * 0.8; camera.updateProjectionMatrix();
  }
  size();
  addEventListener("resize", size);

  const shadowAt = new THREE.Vector3(1e9, 0, 0);
  function fitShadow(force) {
    const t = new THREE.Vector3(now.x, hAt(now.x, now.y), -now.y);
    const span = THREE.MathUtils.clamp(now.dist * 1.25, 34, 110);
    if (!force && t.distanceTo(shadowAt) < span * 0.12 && Math.abs(span - (sun.shadow.camera.right || 0)) < span * 0.15) return false;
    shadowAt.copy(t);
    const sc = sun.shadow.camera;
    sc.left = -span; sc.right = span; sc.top = span; sc.bottom = -span; sc.near = 1; sc.far = 600;
    sun.position.copy(t).addScaledVector(sunDir, 300); sun.target.position.copy(t); sun.target.updateMatrixWorld();
    sc.updateProjectionMatrix();
    renderer.shadowMap.needsUpdate = true;
    return true;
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
    place(now);
    fitShadow(false);
    U.uSunV.value.copy(sunDir).transformDirection(camera.matrixWorldInverse);
    if (world.update(camera, false, t)) renderer.shadowMap.needsUpdate = true;
    skyMesh.position.copy(camera.position);
    renderer.info.reset();
    sunFar.copy(camera.position).addScaledVector(sunDir, 4000);
    post.focus = now.dist;
    post.render(three, camera, t, sunFar);
    stats = { calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, textures: renderer.info.memory.textures, geometries: renderer.info.memory.geometries };
  }

  // ---- touch, mouse ----
  const pointers = new Map();
  let g0 = null;
  const ground0 = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), ray = new THREE.Raycaster(), hit = new THREE.Vector3();
  function groundAt(px, py) {
    const r = canvas.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(((px - r.left) / r.width) * 2 - 1, -((py - r.top) / r.height) * 2 + 1), camera);
    ground0.constant = -hAt(now.x, now.y);
    return ray.ray.intersectPlane(ground0, hit) ? [hit.x, -hit.z] : null;
  }
  function gesture() {
    const ps = [...pointers.values()];
    if (ps.length === 1) return { n: 1, x: ps[0].x, y: ps[0].y, button: ps[0].button };
    const [a, b] = ps;
    return { n: 2, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.hypot(a.x - b.x, a.y - b.y), ang: Math.atan2(b.y - a.y, b.x - a.x) };
  }
  canvas.addEventListener("pointerdown", (e) => { canvas.setPointerCapture(e.pointerId); pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, button: e.button }); g0 = { g: gesture(), v: { ...want }, at: groundAt(e.clientX, e.clientY) }; });
  canvas.addEventListener("pointermove", (e) => {
    if (!pointers.has(e.pointerId) || !g0) return;
    pointers.get(e.pointerId).x = e.clientX; pointers.get(e.pointerId).y = e.clientY;
    const g = gesture(), s = g0.g;
    if (g.n !== s.n) { g0 = { g, v: { ...want }, at: groundAt(g.x, g.y) }; return; }
    if (g.n === 1 && (g.button === 2 || e.shiftKey)) {
      want.heading = g0.v.heading - (g.x - s.x) * 0.3; want.pitch = THREE.MathUtils.clamp(g0.v.pitch + (g.y - s.y) * 0.25, ...limits.pitch);
    } else if (g.n === 1) {
      const h = THREE.MathUtils.degToRad(want.heading), k = want.dist / H() * 1.6;
      const dx = g.x - s.x, dy = g.y - s.y;
      want.x = g0.v.x - (Math.cos(h) * dx - Math.sin(h) * dy * 1.3) * k;
      want.y = g0.v.y - (-Math.sin(h) * dx - Math.cos(h) * dy * 1.3) * k;
    } else {
      want.dist = THREE.MathUtils.clamp(g0.v.dist * s.d / g.d, ...limits.dist);
      want.heading = g0.v.heading + THREE.MathUtils.radToDeg(g.ang - s.ang);
      want.pitch = THREE.MathUtils.clamp(g0.v.pitch + (g.y - s.y) * 0.2, ...limits.pitch);
    }
  });
  const up = (e) => { pointers.delete(e.pointerId); g0 = pointers.size ? { g: gesture(), v: { ...want } } : null; };
  canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up);
  canvas.addEventListener("contextmenu", (e) => e.preventDefault());
  canvas.addEventListener("wheel", (e) => { e.preventDefault(); want.dist = THREE.MathUtils.clamp(want.dist * Math.exp(e.deltaY * 0.001), ...limits.dist); }, { passive: false });

  function tick() {
    requestAnimationFrame(tick);
    if (shot) return;
    for (const k of ["x", "y", "heading", "pitch", "dist"]) { const d = want[k] - now[k]; now[k] = Math.abs(d) > 1e-3 ? now[k] + d * 0.2 : want[k]; }
    draw();
  }

  const sheet = makeSheet({
    onHome: () => Object.assign(want, home),
    onTop: () => Object.assign(want, { pitch: limits.pitch[1], dist: 80 }),
    onTown: () => { const u = new URL(location.href); u.searchParams.delete("corner"); location.href = u.toString(); },
    onWind: (v) => { U.uWind.value = v; },
    onSun: (el) => { sunEl = el; setSun(el); fitShadow(true); if (shot) draw(); },
    sun: sunEl, wind: U.uWind.value,
  });

  fitShadow(true);
  world.update(camera, true, seconds());
  draw(); draw();
  document.body.classList.add("ready", "corner");
  say("");
  requestAnimationFrame(tick);

  window.__corner = {
    ready: true,
    set(v) { Object.assign(want, v); Object.assign(now, v); place(now); draw(); return { ...now, eye: camera.position.toArray().map((x) => +x.toFixed(1)) }; },
    draw() { draw(); return true; },
    stats: () => ({ ...stats, ...world.stats() }),
    sheet: (on) => sheet.open(on),
    view: () => ({ ...now }),
    sunAz(rel) { sunAz = THREE.MathUtils.degToRad(view0.heading + rel); wantAz = Math.atan2(-Math.cos(sunAz), Math.sin(sunAz)); three.environmentRotation.set(0, hdrAz - wantAz, 0); skyMat.uniforms.uRot.value = hdrAz - wantAz; setSun(sunEl); fitShadow(true); return true; },
    sun(el) { sunEl = el; setSun(el); fitShadow(true); return true; },
    looks: () => LOOKS.map((l) => ({ ...l })),
    look(id) {
      if (id === undefined) return look;
      if (!lookIds.includes(id)) return false;
      look = id; post.setLook(id);
      try { localStorage.setItem("corner.look", id); } catch { /* private mode */ }
      setSun(sunEl); fitShadow(true); if (shot) draw();
      return true;
    },
  };
  window.__town = { ready: true, stats: () => window.__corner.stats(), draw: () => draw() };
}
