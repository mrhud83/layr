// The world as the phone app shows it. The app loads this inside a web view, tells it where
// the game is and in which style, and then sends the state of the game ten times a second:
// where the player stands and faces, and what is on the ground. Everything the player can
// tap stays in the app; this only draws.
//
//   LayrWorld.start({ theme, origin: {lat, lng}, field, tier })   build the world there
//   LayrWorld.update({ me, zoom, pins, rings, lines, hidden })     the game, this instant
//   LayrWorld.art(key, dataURL, width, height)                     a picture for a pin
//
// It answers through webkit.messageHandlers.layr: {t: "ready"}, {t: "failed", why}, {t: "tier"}.
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { buildWorld, disposeWorld } from "./world.js";
import { buildTown, loadTownArt, LIGHT } from "./town.js";
import { Look } from "./look.js";
import { loadArea, CREDIT } from "./tiles.js";
import { makeScene } from "./prep.js";
import { geocode, heights, GEOCODER_CREDIT } from "./place.js";

const HALF = 400;                 // how far the built world reaches from its centre, metres
const REBUILD_AT = 230;           // walk this far from the centre and the world is rebuilt round you
// The Realm is the old town (town.js); the Wasteland is world.js.
const TOWN = (theme) => theme !== "waste";
// What each level of detail costs. A phone that cannot keep up is moved down a level.
const TIERS = {
  high: { ground: 4096, shadow: 4096, ratio: 2, bloom: true, trees: "near", rays: true },
  mid: { ground: 2048, shadow: 2048, ratio: 1.5, bloom: true, trees: 1, rays: true },
  low: { ground: 2048, shadow: 2048, ratio: 1.25, bloom: false, trees: 1, rays: false },
};
// The three views, as the app's own map had them: close behind, further back, the whole field.
const RIGS = [{ dist: 150, pitch: 62, ahead: 16 }, { dist: 330, pitch: 52, ahead: 40 }];
const FOV = 38;

const say = (m) => { try { window.webkit.messageHandlers.layr.postMessage(m); } catch { (window.__said ||= []).push(m); } };
const rad = (d) => (d * Math.PI) / 180;
const colour = (h, mul = 1) => new THREE.Color(h).multiplyScalar(mul);

let renderer, composer, bloom, three, cam, tierName, tier, look = null;
let cfg = null, world = null, centre = [0, 0], building = false, failed = false;
let state = null, stateText = "", wake = 0, hidden = false;
const eye = { x: 0, y: 0, h: 0, dist: 150, pitch: 62, ahead: 16, top: 0, set: false };
const marks = { pins: new Map(), rings: new Map(), lines: new Map() };
const arts = new Map();
let layer, me, fieldGroup;

function size() {
  const w = innerWidth, h = innerHeight, r = Math.min(devicePixelRatio || 1, tier.ratio);
  renderer.setPixelRatio(r); renderer.setSize(w, h);
  if (composer) { composer.setPixelRatio(r); composer.setSize(w, h); }
  if (look) { const v = renderer.getDrawingBufferSize(new THREE.Vector2()); look.setSize(v.x, v.y); }
  cam.aspect = w / h; cam.updateProjectionMatrix();
  wake = performance.now() + 500;
}

function setTier(name) {
  tierName = name; tier = TIERS[name];
  composer = null;
  if (look) { look.dispose(); look = null; }
  if (cfg && TOWN(cfg.theme)) look = new Look(renderer, { samples: name === "low" ? 0 : 2, rays: tier.rays });
  else if (tier.bloom) {
    composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 }));
    composer.addPass(new RenderPass(three, cam));
    bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), world ? world.theme.bloom : 0.5, 0.7, 0.9);
    composer.addPass(bloom);
    composer.addPass(new OutputPass());
    // The lens: darker corners and a little grain.
    composer.addPass(new ShaderPass({
      uniforms: { tDiffuse: { value: null } },
      vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: `uniform sampler2D tDiffuse; varying vec2 vUv;
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        void main(){ vec4 c = texture2D(tDiffuse, vUv); vec2 d = vUv - 0.5; float v = smoothstep(0.9, 0.3, length(d * vec2(0.9, 1.0)));
          c.rgb *= mix(0.8, 1.0, v); c.rgb += (h(vUv * 917.0) - 0.5) * 0.02; gl_FragColor = c; }`,
    }));
  }
  size();
  say({ t: "tier", tier: name });
}

function boot() {
  if (renderer) return;
  renderer = new THREE.WebGLRenderer({ canvas: document.getElementById("world"), antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: !!window.__keep });
  renderer.info.autoReset = false;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;           // the sun does not move: its shadows are drawn once
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  three = new THREE.Scene();
  cam = new THREE.PerspectiveCamera(FOV, 1, 2, 6000);
  layer = new THREE.Group();
  three.add(layer);
  renderer.domElement.addEventListener("webglcontextlost", (e) => { e.preventDefault(); fail("The graphics were taken away."); });
  addEventListener("resize", size);
  requestAnimationFrame(frame);
}
function fail(why) { if (!failed) { failed = true; say({ t: "failed", why: String(why) }); } }

// ---- pictures of real surfaces ------------------------------------------------------------------
// Small photographs and paintings of grass, cobbles, plaster, roof tiles and the like, carried
// in the app beside this script (games/world/art). Any that fail to load are simply left out
// and that surface is painted by code instead.
const ART = ["ash", "mud", "cracked", "asphalt", "stained", "rust"];
let art = null, townArt = null, usedSearch = false;
function loadArt() {
  const out = {};
  return Promise.all(ART.map((name) => new Promise((done) => {
    const img = new Image();
    img.onload = () => { out[name] = img; done(); };
    img.onerror = () => done();
    img.src = `${name}.jpg`;
  }))).then(() => out);
}

// Ground heights round a spot (metres from the origin), for the town look. Null if unreachable.
function heightsAround(origin, at) {
  const R = 6371000, D2R = Math.PI / 180;
  const o = { lat: origin.lat + at[1] / R / D2R, lng: origin.lng + at[0] / (R * Math.cos(origin.lat * D2R)) / D2R };
  return heights(o, HALF).catch(() => null);
}

// ---- building the world ------------------------------------------------------------------------
async function build(at) {
  building = true;
  const t0 = performance.now();
  try {
    let scene = cfg.scene;
    if (!scene) {
      const [layers, h] = await Promise.all([loadArea(cfg.origin, HALF, fetch, at), TOWN(cfg.theme) ? heightsAround(cfg.origin, at) : null]);
      scene = makeScene(layers, HALF);
      if (h) scene.height = h;
    }
    const town = TOWN(cfg.theme);
    if (town) townArt ||= await loadTownArt();
    else art ||= await loadArt();
    const t1 = performance.now();
    let made = null;
    // Too much for this phone? Step down and try again rather than give up.
    for (const name of Object.keys(TIERS).slice(Object.keys(TIERS).indexOf(tierName))) {
      try {
        const q = TIERS[name];
        if (town) {
          // Built round the spot the world is centred on, so the church is never where you stand.
          const t = buildTown(scene, { art: townArt, tier: "phone", groundSize: q.ground, shadowSize: q.shadow, sunAzimuth: 235, centre: [0, 0] });
          made = { root: t.root, fog: t.fog, town: t, theme: { fog: LIGHT.fog, exposure: 1, bloom: 0 } };
        } else made = buildWorld(scene, "apocalypse", { groundSize: q.ground, shadowSize: q.shadow, treeDetail: q.trees, chunk: 130, art });
        if (name !== tierName) setTier(name);
        break;
      } catch (e) { if (name === "low") throw e; }
    }
    if (world) { three.remove(world.root); disposeWorld(world.root); }
    world = made; centre = at;
    world.root.position.set(at[0], 0, -at[1]);
    three.add(world.root);
    three.fog = world.fog;
    three.background = new THREE.Color(world.theme.fog);
    renderer.toneMappingExposure = world.theme.exposure;
    renderer.toneMapping = town ? THREE.NoToneMapping : THREE.ACESFilmicToneMapping;
    if (town) {
      const pmrem = new THREE.PMREMGenerator(renderer);
      if (three.environment) three.environment.dispose();
      three.environment = pmrem.fromEquirectangular(world.town.sky).texture;
      three.environmentIntensity = LIGHT.envPower;
      pmrem.dispose();
      world.town.trees.bake(renderer);   // the far-tree impostors, drawn once
    } else three.environment = null;
    if (bloom) bloom.strength = world.theme.bloom;
    renderer.shadowMap.needsUpdate = true;
    wake = performance.now() + 1500;
    say({ t: "ready", fetch: Math.round(t1 - t0), build: Math.round(performance.now() - t1), houses: scene.walls.length, trees: scene.trees.length, tier: tierName, credit: `${CREDIT} · Heights: Mapzen / USGS${usedSearch ? ` · ${GEOCODER_CREDIT}` : ""}` });
  } catch (e) {
    // A world already standing stays; only the first failure sends the app back to its own map.
    if (!world) fail(e && e.message ? e.message : e);
  }
  building = false;
}

// ---- the field: its edge and whose land is whose -----------------------------------------------
function veilTexture() {
  const c = document.createElement("canvas"); c.width = 4; c.height = 128;
  const g = c.getContext("2d"), grad = g.createLinearGradient(0, 128, 0, 0);
  grad.addColorStop(0, "rgba(255,255,255,0.95)"); grad.addColorStop(0.12, "rgba(255,255,255,0.4)"); grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad; g.fillRect(0, 0, 4, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
let veil;
/// A strip standing on the ground along a path: the edge of the field, or a fence.
function curtain(pts, height, tint, closed, strength = 1) {
  const pos = [], uv = [], idx = [], n = closed ? pts.length : pts.length - 1;
  for (let i = 0; i < n; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length], o = pos.length / 3;
    pos.push(a[0], 0, -a[1], b[0], 0, -b[1], b[0], height, -b[1], a[0], height, -a[1]);
    uv.push(0, 0, 1, 0, 1, 1, 0, 1); idx.push(o, o + 1, o + 2, o, o + 2, o + 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: (veil ||= veilTexture()), color: colour(tint, 1.6 * strength), transparent: true, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false, toneMapped: false, fog: false }));
}
/// A flat band lying on the ground along a path.
function ribbon(pts, width, tint, closed, opacity = 1) {
  const pos = [], idx = [], n = closed ? pts.length : pts.length - 1;
  for (let i = 0; i < n; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = (-(b[1] - a[1]) / L) * width / 2, ny = ((b[0] - a[0]) / L) * width / 2, o = pos.length / 3;
    pos.push(a[0] - nx, 0, -(a[1] - ny), a[0] + nx, 0, -(a[1] + ny), b[0] + nx, 0, -(b[1] + ny), b[0] - nx, 0, -(b[1] - ny));
    idx.push(o, o + 1, o + 2, o, o + 2, o + 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: colour(tint, 1.5), transparent: true, opacity, side: THREE.DoubleSide, depthWrite: false, toneMapped: false }));
  m.position.y = 0.3;
  return m;
}
function drawField() {
  if (fieldGroup) { layer.remove(fieldGroup); disposeWorld(fieldGroup); }
  fieldGroup = new THREE.Group();
  const f = cfg.field;
  if (f && f.boundary && f.boundary.length > 2) {
    (f.lands || []).forEach((land, k) => {
      const shape = new THREE.Shape(land.map(([x, y]) => new THREE.Vector2(x, y)));
      const g = new THREE.ShapeGeometry(shape); g.rotateX(-Math.PI / 2);
      const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: colour(f.colors[k] ?? 0xffffff, 0.7), transparent: true, opacity: 0.045, depthWrite: false }));
      m.position.y = 0.14;
      fieldGroup.add(m, ribbon(land, 0.45, f.colors[k] ?? 0xffffff, true, 0.4));
    });
    // From high above the standing edge is seen end on, so a broad band takes over.
    const wide = ribbon(f.boundary, 4, f.edge ?? 0xf0c66a, true);
    fieldGroup.userData.wide = wide;
    fieldGroup.add(curtain(f.boundary, 9, f.edge ?? 0xf0c66a, true), ribbon(f.boundary, 0.7, f.edge ?? 0xf0c66a, true), wide);
  }
  layer.add(fieldGroup);
}

// ---- the player ---------------------------------------------------------------------------------
function makeMe() {
  const g = new THREE.Group();
  const head = new THREE.Shape();
  head.moveTo(0, 1.25); head.lineTo(0.85, -0.9); head.lineTo(0, -0.42); head.lineTo(-0.85, -0.9); head.closePath();
  const arrow = new THREE.Mesh(new THREE.ExtrudeGeometry(head, { depth: 0.28, bevelEnabled: false }), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false, transparent: true }));
  arrow.rotation.x = -Math.PI / 2; arrow.position.y = 1.4;
  const halo = new THREE.Mesh(new THREE.RingGeometry(2.05, 2.3, 64), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }));
  halo.rotation.x = -Math.PI / 2; halo.position.y = 0.35;
  const c = document.createElement("canvas"); c.width = c.height = 128;
  const x = c.getContext("2d"), gr = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, "rgba(255,255,255,0.55)"); gr.addColorStop(0.5, "rgba(255,255,255,0.16)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
  const pool = new THREE.Mesh(new THREE.CircleGeometry(5, 48), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending }));
  pool.rotation.x = -Math.PI / 2; pool.position.y = 0.3;
  g.add(pool, halo, arrow);
  g.userData = { arrow, halo, pool };
  g.visible = false;
  return g;
}

// ---- things on the ground -----------------------------------------------------------------------
function fallbackArt(tint, kind) {
  const c = document.createElement("canvas"); c.width = c.height = 96;
  const x = c.getContext("2d"), col = "#" + new THREE.Color(tint).getHexString();
  if (kind === "ping") {
    const g = x.createRadialGradient(48, 48, 0, 48, 48, 48);
    g.addColorStop(0, col); g.addColorStop(0.25, col); g.addColorStop(1, "rgba(0,0,0,0)");
    x.fillStyle = g; x.fillRect(0, 0, 96, 96);
  } else {
    x.translate(48, 48); x.rotate(Math.PI / 4);
    x.fillStyle = "rgba(10,9,8,0.85)"; x.fillRect(-30, -30, 60, 60);
    x.strokeStyle = col; x.lineWidth = 5; x.strokeRect(-30, -30, 60, 60);
    x.fillStyle = col; x.fillRect(-9, -9, 18, 18);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function beamGeometry() {
  const g = new THREE.CylinderGeometry(0.1, 0.32, 1, 10, 1, true);
  g.translate(0, 0.5, 0);
  return g;
}
let beamGeo;
function syncPins(list) {
  const seen = new Set();
  for (const p of list) {
    seen.add(p.id);
    let m = marks.pins.get(p.id);
    if (!m) {
      const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ depthTest: false, depthWrite: false, sizeAttenuation: false, toneMapped: false, fog: false, transparent: true }));
      sprite.renderOrder = 10;
      const beam = new THREE.Mesh((beamGeo ||= beamGeometry()), new THREE.MeshBasicMaterial({ map: (veil ||= veilTexture()), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide, fog: false }));
      m = { group: new THREE.Group(), sprite, beam, art: null };
      m.group.add(beam, sprite);
      layer.add(m.group);
      marks.pins.set(p.id, m);
    }
    m.group.position.set(p.x, 0, -p.y);
    const key = arts.has(p.art) ? p.art : `plain:${p.kind}:${p.tint}`;
    if (m.art !== key) {
      if (!arts.has(key)) arts.set(key, { tex: fallbackArt(p.tint, p.kind), w: p.kind === "ping" ? 26 : p.size, h: p.kind === "ping" ? 26 : p.size, plain: true });
      m.art = key; m.sprite.material.map = arts.get(key).tex; m.sprite.material.needsUpdate = true;
    }
    m.pin = p;
    m.sprite.material.opacity = p.faded ? 0.45 : 1;
    m.beam.material.color.copy(colour(p.tint, p.faded ? 0.5 : 1.3));
    m.beam.visible = p.kind !== "ping";
    m.sprite.center.set(0.5, p.kind === "ping" ? 0.5 : 0);
  }
  for (const [id, m] of marks.pins) if (!seen.has(id)) { layer.remove(m.group); m.sprite.material.dispose(); m.beam.material.dispose(); marks.pins.delete(id); }
}
let discGeo, rimGeo;
function syncRings(list) {
  const seen = new Set();
  for (const r of list) {
    seen.add(r.id);
    let m = marks.rings.get(r.id);
    if (!m) {
      const disc = new THREE.Mesh((discGeo ||= new THREE.CircleGeometry(1, 64)), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }));
      const rim = new THREE.Mesh((rimGeo ||= new THREE.RingGeometry(0.955, 1, 96)), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }));
      m = new THREE.Group(); m.add(disc, rim); m.rotation.x = -Math.PI / 2; m.userData = { disc, rim };
      layer.add(m); marks.rings.set(r.id, m);
    }
    m.position.set(r.x, 0.22, -r.y); m.scale.setScalar(r.r);
    m.userData.disc.material.color.copy(colour(r.tint)); m.userData.disc.material.opacity = r.fill;
    m.userData.rim.material.color.copy(colour(r.tint, 1.5)); m.userData.rim.material.opacity = 0.9;
  }
  for (const [id, m] of marks.rings) if (!seen.has(id)) { layer.remove(m); m.userData.disc.material.dispose(); m.userData.rim.material.dispose(); marks.rings.delete(id); }
}
function syncLines(list) {
  const seen = new Set();
  for (const l of list) {
    const key = l.id + JSON.stringify(l.pts) + l.tint;
    seen.add(l.id);
    const old = marks.lines.get(l.id);
    if (old && old.key === key) continue;
    if (old) { layer.remove(old.group); disposeWorld(old.group); }
    const group = new THREE.Group();
    group.add(ribbon(l.pts, Math.max(0.35, l.w * 0.16), l.tint, false, 0.9));
    if (l.tall) group.add(curtain(l.pts, 2.4, l.tint, false, 1.4));
    layer.add(group);
    marks.lines.set(l.id, { key, group });
  }
  for (const [id, m] of marks.lines) if (!seen.has(id)) { layer.remove(m.group); disposeWorld(m.group); marks.lines.delete(id); }
}

// ---- every frame --------------------------------------------------------------------------------
let last = 0, slow = 0, frames = 0, drawn = 0, total = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.1, (now - last) / 1000);
  if (now - drawn < 30 || hidden || !world || !state) { if (hidden || !world || !state) last = now; return; }      // thirty pictures a second is plenty
  last = now;

  // Ease the camera after the player rather than jumping at every new position.
  const m = state.me, zoom = state.zoom | 0, top = zoom === 2 && cfg.field ? 1 : 0, rig = RIGS[Math.min(zoom, 1)];
  const k = eye.set ? 1 - Math.exp(-dt * 5) : 1, kz = eye.set ? 1 - Math.exp(-dt * 3.2) : 1;
  const tx = top ? 0 : m.x, ty = top ? 0 : m.y, th = top ? 0 : m.h;
  const dh = ((((th - eye.h) % 360) + 540) % 360) - 180;
  const before = eye.x + eye.y + eye.h + eye.dist + eye.pitch;
  eye.x += (tx - eye.x) * k; eye.y += (ty - eye.y) * k; eye.h += dh * k;
  const span = cfg.field ? cfg.field.radius * 2.7 : 300;
  const topDist = span / (2 * Math.tan(rad(FOV) / 2) * Math.min(1, cam.aspect));
  eye.dist += ((top ? topDist : rig.dist) - eye.dist) * kz; eye.pitch += ((top ? 0.5 : rig.pitch) - eye.pitch) * kz; eye.ahead += ((top ? 0 : rig.ahead) - eye.ahead) * kz;
  eye.set = true;
  if (Math.abs(eye.x + eye.y + eye.h + eye.dist + eye.pitch - before) > 0.002) wake = Math.max(wake, now + 250);
  // Nothing moved and nothing changed: leave the last picture up and let the phone rest.
  if (now > wake && !window.__keep) return;
  drawn = now;

  const a = rad(eye.h), fx = Math.sin(a), fz = -Math.cos(a), p = rad(eye.pitch);
  const lx = eye.x + fx * eye.ahead, lz = -eye.y + fz * eye.ahead;
  cam.position.set(lx - fx * eye.dist * Math.sin(p), eye.dist * Math.cos(p), lz - fz * eye.dist * Math.sin(p));
  cam.up.set(fx, 0, fz);
  cam.lookAt(lx, 0, lz);

  if (fieldGroup && fieldGroup.userData.wide) fieldGroup.userData.wide.visible = eye.dist > 420;
  // Markers keep a steady size on the screen however far the camera is.
  const s = eye.dist / 150;
  me.visible = !!m.show;
  if (m.show) {
    me.position.set(m.x, 0, -m.y); me.rotation.y = -rad(m.h); me.scale.setScalar(Math.max(1.5, s * 1.5));
    const tint = colour(m.tint, 1.9);
    me.userData.arrow.material.color.copy(tint); me.userData.halo.material.color.copy(tint); me.userData.pool.material.color.copy(colour(m.tint));
    me.userData.arrow.material.opacity = m.faded ? 0.4 : 1; me.userData.halo.material.opacity = m.faded ? 0.3 : 0.8;
  }
  const unit = (2 * Math.tan(rad(FOV) / 2)) / innerHeight;       // one screen point, for sprites
  for (const mk of marks.pins.values()) {
    const art = arts.get(mk.art), lift = mk.pin.kind === "ping" ? 1.5 : 7 * s;
    mk.sprite.position.y = lift; mk.sprite.scale.set(art.w * unit, art.h * unit, 1);
    mk.beam.scale.set(s, lift, s);
  }

  renderer.info.reset(); total++;
  if (world.town) {
    // The town follows the camera: tree detail by distance, and its shadow fitted to the view.
    const town = world.town, local = cam.clone();
    local.position.x -= world.root.position.x; local.position.z -= world.root.position.z; local.updateMatrixWorld();
    if (town.update(local)) renderer.shadowMap.needsUpdate = true;
    look.aim(cam, town.sunDir);
    look.render(three, cam);
  } else if (composer) composer.render(); else renderer.render(three, cam);

  // Keeping up? If a second's worth of pictures each took too long, draw less.
  frames++;
  if (dt > 0.055) slow++;
  if (frames >= 90) {
    if (slow > 55 && tierName !== "low" && !window.__keep) setTier(tierName === "high" ? "mid" : "low");
    frames = slow = 0;
  }
}

// ---- what the app calls -------------------------------------------------------------------------
window.LayrWorld = {
  /// Build the world somewhere else: by position, or by a name or address (searched with
  /// OpenStreetMap's Nominatim). Resolves to the place found, or null.
  async goTo(p) {
    if (!cfg || !p || !isFinite(p.lat) || !isFinite(p.lng)) return null;
    cfg = { ...cfg, origin: { lat: +p.lat, lng: +p.lng }, scene: null };
    await build([0, 0]);
    return p;
  },
  async goToAddress(text) {
    usedSearch = true;
    const p = await geocode(text);
    return p ? this.goTo(p) : null;
  },
  start(c) {
    cfg = c; failed = false;
    boot();
    if (!me) { me = makeMe(); layer.add(me); }
    setTier(TIERS[c.tier] ? c.tier : "mid");
    drawField();
    build(c.centre || [0, 0]);
  },
  update(s) {
    if (!cfg) return;
    const text = JSON.stringify(s);
    if (text === stateText) return;
    stateText = text; state = s; hidden = !!s.hidden;
    syncPins(s.pins || []); syncRings(s.rings || []); syncLines(s.lines || []);
    wake = performance.now() + 400;
    // Wandered to the edge of what was built: build again around here.
    if (!cfg.scene && world && !building && Math.hypot(s.me.x - centre[0], s.me.y - centre[1]) > REBUILD_AT) build([s.me.x, s.me.y]);
  },
  /// How much is being drawn, for checking the cost.
  stats() { const i = renderer.info; return { triangles: i.render.triangles, calls: i.render.calls, textures: i.memory.textures, geometries: i.memory.geometries, tier: tierName, frames: total }; },
  art(key, url, w, h) {
    new THREE.TextureLoader().load(url, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      arts.set(key, { tex, w, h });
      for (const m of marks.pins.values()) if (m.pin.art === key) m.art = null;
      if (state) syncPins(state.pins || []);
      wake = performance.now() + 400;
    });
  },
};
say({ t: "loaded" });
