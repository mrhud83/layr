// You are here: where the visitor stands, drawn on the territory as part of the world.
//
// A warm ember pool on the mud with a soft ring pulsing out of it, a small wrought-iron torch
// stake with a glowing coal in its cage, and a faint column of warm light rising from it so it can
// be found from the sky (the decals and the column grow with the eye's distance, so they read
// from 400 m up down to about 15 m). A soft cone of light on the ground shows which way the
// device faces (the compass: webkitCompassHeading on iOS, the absolute alpha elsewhere; with no
// compass, the direction of travel from recent fixes; with neither, no cone). When the fix is
// rough a faint wider halo shows how far off it may be. Everything is drawn into the scene (lit
// and hazed with it, never a flat sticker) and fades out as the camera goes down into street view.
// Outside the territory, a pointer of light at its edge shows the way instead.
//
// One small round control, with the other round buttons, flies the view to the marker.
//
// The position stays on the device: it is turned into metres from the scene's origin here and
// drawn, nothing else. It is not logged, kept or sent anywhere.
//
// mode: "ask"  - the territory was opened from the device's location: watch it (the permission
//                was already given for opening).
//       "granted" - opened from a search, the sample or a file: watch only if the permission is
//                already granted (never prompts), and show the marker only when inside.
//       "off" - packed offline pages and pictures: nothing is asked or watched.
import * as THREE from "three";
import { askMotion, motionNeedsAsk } from "./motion.js";

const D2R = Math.PI / 180, EARTH = 6371000;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const wrap180 = (a) => ((a % 360) + 540) % 360 - 180;

const CSS = `
.mk-find { right: calc(18px + env(safe-area-inset-right)); bottom: calc(102px + env(safe-area-inset-bottom)); transition: opacity 0.25s; }
.mk-find[hidden] { display: none; }
.mk-find.far { color: #e0c47a; }
`;
// a ring with four short marks and a lozenge in the middle: a sighting mark cut in the metal
const FIND = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="6.2"/><path d="M12 2.5V5.4M12 18.6V21.5M2.5 12H5.4M18.6 12H21.5"/><path d="M12 9.6L14.4 12L12 14.4L9.6 12Z" fill="currentColor"/></svg>`;

function addStyles(css) {
  try { const s = new CSSStyleSheet(); s.replaceSync(css); document.adoptedStyleSheets = [...document.adoptedStyleSheets, s]; }
  catch { const e = document.createElement("style"); e.textContent = css; document.head.appendChild(e); }
}

/// Metres east and north of the origin for a latitude and longitude (as tiles.js lays the map).
export function toLocal(origin, lat, lng) {
  const kx = EARTH * D2R * Math.cos(origin.lat * D2R), ky = EARTH * D2R;
  return [(lng - origin.lng) * kx, (lat - origin.lat) * ky];
}
/// The device's compass heading (degrees clockwise from north, of the top of the screen) from a
/// deviceorientation event, or null when it carries no compass.
export function compassOf(e, screenAngle = 0) {
  if (e.webkitCompassHeading != null && isFinite(e.webkitCompassHeading)) return ((e.webkitCompassHeading + screenAngle) % 360 + 360) % 360;
  if ((e.absolute || e.type === "deviceorientationabsolute") && e.alpha != null) return ((360 - e.alpha + screenAngle) % 360 + 360) % 360;
  return null;
}

// ---- ground decals: a small mesh laid on the land, its points set from the ground's height ----
/// A polar patch: rings x segs over angles a0..a1 (radians, compass-wise); attribute a = (angle
/// over the half span, radius 0..1).
function polar(rings, segs, a0, a1) {
  const unit = [], a = [], idx = [];
  const full = Math.abs(a1 - a0) >= Math.PI * 2 - 1e-6, half = (a1 - a0) / 2, mid = (a0 + a1) / 2;
  unit.push(0, 0); a.push(0, 0);
  const cols = full ? segs : segs + 1;
  for (let r = 1; r <= rings; r++) for (let s = 0; s < cols; s++) {
    const t = a0 + (a1 - a0) * (s / segs), rr = r / rings;
    unit.push(Math.sin(t) * rr, Math.cos(t) * rr); a.push((t - mid) / half, rr);
  }
  const at = (r, s) => (r === 0 ? 0 : 1 + (r - 1) * cols + (full ? s % segs : s));
  for (let r = 0; r < rings; r++) for (let s = 0; s < segs; s++) {
    if (r === 0) { idx.push(0, at(1, s), at(1, s + 1)); continue; }
    const p = at(r, s), q = at(r, s + 1), u = at(r + 1, s), v = at(r + 1, s + 1);
    idx.push(p, u, v, p, v, q);
  }
  return { unit: new Float32Array(unit), a: new Float32Array(a), idx };
}
/// A rectangle patch: across -1..1 (nu steps), along 0..1 (nv steps); a = (across, along).
function rect(nu, nv) {
  const unit = [], a = [], idx = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const u = -1 + 2 * i / nu, v = j / nv; unit.push(u, v); a.push(u, v); }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const p = j * (nu + 1) + i, q = p + 1, u = p + nu + 1, v = u + 1; idx.push(p, q, v, p, v, u); }
  return { unit: new Float32Array(unit), a: new Float32Array(a), idx };
}
function decal(shape, mat, hAt) {
  const n = shape.unit.length / 2, pos = new Float32Array(n * 3), geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("a", new THREE.BufferAttribute(shape.a, 2));
  geo.setIndex(shape.idx);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false; mesh.renderOrder = 5;
  let last = "";
  return {
    mesh,
    /// Lay it at (cx, cy) metres, turned to compass bearing b (degrees), sized sx across, sy along.
    place(cx, cy, b, sx, sy, lift) {
      const key = `${cx.toFixed(2)}|${cy.toFixed(2)}|${b.toFixed(1)}|${sx.toFixed(2)}|${sy.toFixed(2)}`;
      if (key === last) return; last = key;
      const c = Math.cos(b * D2R), s = Math.sin(b * D2R);
      for (let i = 0; i < n; i++) {
        const lx = shape.unit[2 * i] * sx, ly = shape.unit[2 * i + 1] * sy;
        const x = cx + lx * c + ly * s, y = cy - lx * s + ly * c;
        pos[3 * i] = x; pos[3 * i + 1] = hAt(x, y) + lift; pos[3 * i + 2] = -y;
      }
      geo.attributes.position.needsUpdate = true;
    },
  };
}

const VERT = `attribute vec2 a; varying vec2 vA; void main(){ vA = a; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
function glow(frag, U) {
  return new THREE.ShaderMaterial({
    uniforms: U, vertexShader: VERT,
    fragmentShader: `uniform float uFade, uTime, uGain, uK; uniform vec3 uCol; varying vec2 vA;
      float hs(float n){ return fract(sin(n) * 43758.5453); }
      float flick(float t){ return 0.86 + 0.08 * sin(t * 11.0) * sin(t * 6.7 + 1.3) + 0.06 * sin(t * 23.0); }
      void main(){ float k = 0.0; ${frag} gl_FragColor = vec4(uCol * k * uGain * uFade, 1.0); }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -6,
  });
}

export function attachMarker({ three, camera, hAt, R, bound, origin, mode = "off", street, want, U: SU, buttons = true, open = () => true, lane = () => false, inside = null }) {
  const S = {
    on: false, fix: null, x: 0, y: 0, acc: 0, have: false, inside: false, seen: 0,
    heading: null, headingTo: null, headSrc: "", lastCompass: -1e9, travel: null, anchor: null,
    watch: null, fade: 0, show: 0, compassN: 0,
  };
  const off = mode === "off" || !origin || typeof navigator === "undefined" || !navigator.geolocation;

  // ---- the pieces ----
  const group = new THREE.Group(); group.name = "you-are-here"; group.visible = false;
  three.add(group);
  const uni = (col, extra = {}) => ({ uFade: { value: 0 }, uTime: SU.uTime, uGain: { value: 1 }, uK: { value: 0 }, uCol: { value: new THREE.Color(...col) }, ...extra });
  // the ember pool: hot in the middle, a wide soft warmth round it, breathing a little
  const poolU = uni([1.0, 0.44, 0.13]);
  const pool = decal(polar(10, 40, 0, Math.PI * 2), glow(`float r = vA.y;
      k = (exp(-r * r * 12.0) * 0.75 + exp(-r * r * 3.2) * 0.3) * flick(uTime) * smoothstep(1.0, 0.8, r);`, poolU), hAt);
  // the ring: a soft band going out from the pool, every 2.6 s
  const ringU = uni([1.0, 0.72, 0.36]);
  const ring = decal(polar(14, 48, 0, Math.PI * 2), glow(`float r = vA.y, ph = fract(uTime / 2.6), at = 0.18 + 0.82 * ph;
      float w = 0.04 + 0.06 * ph; k = exp(-pow((r - at) / w, 2.0)) * (1.0 - ph) * (1.0 - ph) * 0.55;`, ringU), hAt);
  // the heading: a cone of warm light on the ground, brightest near the feet
  const wedgeU = uni([1.0, 0.7, 0.36]);
  const WEDGE = 34 * D2R;
  const wedge = decal(polar(10, 18, -WEDGE, WEDGE), glow(`float r = vA.y, s = abs(vA.x);
      k = pow(1.0 - r, 1.8) * smoothstep(1.0, 0.35, s) * smoothstep(0.05, 0.22, r) * 0.26;`, wedgeU), hAt);
  // how far off the fix may be: a faint rim and a fainter fill
  const haloU = uni([0.95, 0.78, 0.52]);
  const halo = decal(polar(16, 56, 0, Math.PI * 2), glow(`float r = vA.y;
      k = (smoothstep(0.8, 0.97, r) * smoothstep(1.0, 0.97, r) * 0.32 + 0.022 * smoothstep(1.0, 0.55, r)) * uK;`, haloU), hAt);
  // outside the territory: two chevrons of light at its edge, sliding outward
  const arrowU = uni([1.0, 0.7, 0.32]);
  const arrow = decal(rect(8, 14), glow(`float u = abs(vA.x), v = vA.y, ph = fract(uTime / 1.8);
      float c1 = v - (0.18 + 0.38 * ph) + u * 0.45, c2 = c1 + 0.32;
      float band = exp(-pow(c1 / 0.07, 2.0)) * (1.0 - ph) + exp(-pow(c2 / 0.07, 2.0)) * ph;
      k = band * smoothstep(1.0, 0.7, u) * smoothstep(1.0, 0.85, v) * 0.9;`, arrowU), hAt);
  for (const d of [halo, wedge, pool, ring, arrow]) group.add(d.mesh);

  // the column of light: an open tube, bright down its middle as seen, thinning upward
  const colU = { uFade: { value: 0 }, uGain: { value: 1 }, uCol: { value: new THREE.Color(1.0, 0.66, 0.3) } };
  const colGeo = new THREE.CylinderGeometry(1, 1, 1, 24, 1, true); colGeo.translate(0, 0.5, 0);
  const column = new THREE.Mesh(colGeo, new THREE.ShaderMaterial({
    uniforms: colU,
    vertexShader: `varying vec3 vN, vV; varying float vH; void main(){ vH = position.y; vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = -mv.xyz; vN = normalMatrix * normal; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform float uFade, uGain; uniform vec3 uCol; varying vec3 vN, vV; varying float vH;
      void main(){ float e = abs(dot(normalize(vN), normalize(vV)));
        float k = pow(e, 2.0) * pow(1.0 - vH, 1.5) * smoothstep(0.0, 0.04, vH) * 0.7;
        gl_FragColor = vec4(uCol * k * uGain * uFade, 1.0); }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.FrontSide,
  }));
  column.frustumCulled = false; column.renderOrder = 6;
  group.add(column);

  // the torch stake: wrought iron, lit by the scene's sun and sky, a coal glowing in its cage
  const stake = new THREE.Group();
  const iron = new THREE.MeshStandardMaterial({ color: 0x2a2622, roughness: 0.62, metalness: 0.55, transparent: true });
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.042, 1.42, 7), iron); rod.position.y = 0.71;
  const foot = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.12, 7), iron); foot.position.y = 0.04;
  const cupR = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.012, 5, 14), iron); cupR.rotation.x = Math.PI / 2; cupR.position.y = 1.58;
  const cupB = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.012, 5, 12), iron); cupB.rotation.x = Math.PI / 2; cupB.position.y = 1.43;
  stake.add(rod, foot, cupR, cupB);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + 0.4, bar = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.2, 4), iron);
    bar.position.set(Math.cos(a) * 0.068, 1.51, Math.sin(a) * 0.068); bar.rotation.z = Math.cos(a) * -0.28; bar.rotation.x = Math.sin(a) * 0.28;
    stake.add(bar);
  }
  const coalMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 1.25, 0.32), transparent: true });
  const coal = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 8), coalMat); coal.position.y = 1.53;
  const flameMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(4.0, 1.9, 0.55), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  const flameGeo = new THREE.SphereGeometry(0.05, 10, 8); flameGeo.scale(1, 2.2, 1); flameGeo.translate(0, 0.1, 0);
  const flame = new THREE.Mesh(flameGeo, flameMat); flame.position.y = 1.55;
  stake.add(coal, flame);
  for (const m of stake.children) { m.castShadow = false; m.receiveShadow = true; }
  group.add(stake);

  // ---- the find-me control ----
  addStyles(CSS);
  const find = document.createElement("button");
  find.type = "button"; find.className = "st-btn mk-find"; find.innerHTML = FIND; find.hidden = true;
  find.setAttribute("aria-label", "Find me");
  find.addEventListener("click", () => {
    // the tap is the moment iOS lets the compass be asked for (shared with street view's ask)
    if (motionNeedsAsk()) askMotion();
    findMe();
  });
  if (buttons && !off) document.body.append(find);

  // ---- position ----
  function onFix(p) {
    const c = p.coords, [x, y] = toLocal(origin, c.latitude, c.longitude), t = performance.now() / 1000;
    S.fix = { x, y, acc: c.accuracy || 0, t };
    if (!S.have || Math.hypot(x - S.x, y - S.y) > 80) { S.x = x; S.y = y; S.acc = S.fix.acc; }
    S.have = true;
    // the direction of travel, for when there is no compass: the GPS's own heading when moving,
    // else the bearing between fixes far enough apart to mean something
    if (c.heading != null && isFinite(c.heading) && (c.speed || 0) > 0.6) S.travel = { b: c.heading, t };
    else if (!S.anchor) S.anchor = { x, y };
    else {
      const dx = x - S.anchor.x, dy = y - S.anchor.y, d = Math.hypot(dx, dy);
      if (d > Math.max(4, Math.min(20, S.fix.acc * 0.6))) { S.travel = { b: Math.atan2(dx, dy) / D2R, t }; S.anchor = { x, y }; }
    }
  }
  function start() {
    if (S.watch != null || off) return;
    try {
      S.watch = navigator.geolocation.watchPosition(onFix, () => { /* no fix this time: keep the last */ },
        { enableHighAccuracy: true, maximumAge: 3000, timeout: 27000 });
    } catch { S.watch = null; }
  }
  if (!off) {
    if (mode === "ask") start();
    else if (navigator.permissions && navigator.permissions.query) {
      navigator.permissions.query({ name: "geolocation" }).then((r) => { if (r.state === "granted" && S.watch == null && !S.gone) start(); }, () => {});
    }
  }

  // ---- heading ----
  function onOrient(e) {
    const ang = (screen.orientation && screen.orientation.angle) ?? window.orientation ?? 0;
    const h = compassOf(e, ang);
    if (h == null) return;
    if (e.type === "deviceorientation" && S.absSeen && e.webkitCompassHeading == null) return;   // prefer the absolute stream
    if (e.type === "deviceorientationabsolute") S.absSeen = true;
    S.headingTo = h; S.headSrc = "compass"; S.lastCompass = performance.now() / 1000; S.compassN++;
  }
  if (!off) { addEventListener("deviceorientation", onOrient); addEventListener("deviceorientationabsolute", onOrient); }

  // ---- each frame ----
  const camG = new THREE.Vector3(), last = { t: performance.now() };
  function update() {
    const tn = performance.now(), dt = Math.min(3, (tn - last.t) / 1000); last.t = tn;   // eased in real time, however slow the frames
    const now = tn / 1000;
    const showable = S.have && (S.inside || mode === "ask");
    if (S.have && S.fix) {
      // ease toward the latest fix: a walk is smooth, a GPS wobble softened
      const k = 1 - Math.exp(-dt / 0.7);
      S.x += (S.fix.x - S.x) * k; S.y += (S.fix.y - S.y) * k; S.acc += (S.fix.acc - S.acc) * k;
      S.inside = inside ? inside(S.fix.x, S.fix.y) : Math.hypot(S.fix.x, S.fix.y) <= R;   // (inside the territory's wall)
    }
    // the heading: the compass if it spoke in the last 3 s, else the way of travel (for 30 s)
    let hTo = null;
    if (now - S.lastCompass < 3 && S.headingTo != null) hTo = S.headingTo;
    else if (S.travel && now - S.travel.t < 30) { hTo = S.travel.b; S.headSrc = "travel"; }
    else S.headSrc = "";
    if (hTo != null) S.heading = S.heading == null ? hTo : S.heading + wrap180(hTo - S.heading) * (1 - Math.exp(-dt / 0.18));
    // shown: faded in once there is a fix, out as the camera goes down to the street
    const above = camera.position.y - hAt(camera.position.x, -camera.position.z);
    const streetK = street.active() ? smooth(3.5, 16, above) : 1;
    S.show += ((showable ? 1 : 0) - S.show) * (1 - Math.exp(-dt / 0.35));
    S.fade = S.show * streetK;
    find.hidden = !showable || street.active();
    find.classList.toggle("far", showable && !S.inside);
    group.visible = S.fade > 0.003;
    if (!group.visible) return;

    const out = !S.inside;
    // where it is drawn: the eased fix, or the territory's edge toward it
    let px = S.x, py = S.y, bOut = 0;
    if (out) { bOut = Math.atan2(S.x, S.y) / D2R; [px, py] = edgeSpot(bOut); }
    const gz = hAt(px, py);
    camG.set(px, gz + 1, -py);
    const s = clamp(camera.position.distanceTo(camG) / 26, 0.55, 10);
    const lift = 0.03 + 0.012 * s;
    const night = SU.uNight ? SU.uNight.value : 0;
    const gain = 2.8 - 1.9 * night;   // by day it must hold its own on sunlit mud; at night a torch's pool
    for (const u of [poolU, ringU, wedgeU, haloU, arrowU]) { u.uFade.value = S.fade; u.uGain.value = gain; }
    colU.uFade.value = S.fade * smooth(1.2, 3.5, s); colU.uGain.value = 2.0 - 1.1 * night;

    pool.mesh.visible = ring.mesh.visible = stake.visible = !out;
    arrow.mesh.visible = out;
    if (!out) {
      pool.place(px, py, 0, 1.7 * s, 1.7 * s, lift);
      ring.place(px, py, 0, 3.2 * s, 3.2 * s, lift);
      // the fix's own uncertainty, when it is worse than the marker itself
      const rA = clamp(S.acc, 0, 150), poor = smooth(14, 30, rA) * smooth(3.2 * s * 0.9, 3.2 * s * 1.6, rA);
      haloU.uK.value = poor; halo.mesh.visible = poor > 0.01;
      if (halo.mesh.visible) halo.place(px, py, 0, rA, rA, lift * 0.8);
      wedge.mesh.visible = S.heading != null && S.headSrc !== "";   // no stale cone once the readings stop
      if (wedge.mesh.visible) { wedgeU.uFade.value = S.fade * (S.headSrc === "travel" ? 0.7 : 1); wedge.place(px, py, S.heading, 7 * s, 7 * s, lift * 1.1); }
      const st = clamp(s * 1.1, 1, 6);
      stake.position.set(px, gz - 0.02, -py); stake.scale.setScalar(st);
      const fl = 0.85 + 0.1 * Math.sin(now * 11) * Math.sin(now * 6.7 + 1.3) + 0.05 * Math.sin(now * 23);
      coalMat.opacity = iron.opacity = S.fade; flameMat.opacity = S.fade;
      coalMat.color.setRGB(3.2 * fl, 1.25 * fl, 0.32 * fl);
      flame.scale.set(1, 0.85 + 0.3 * fl, 1);
      column.position.set(px, gz, -py); column.scale.set(0.45 * s, 13 * s, 0.45 * s);
    } else {
      halo.mesh.visible = wedge.mesh.visible = false;
      arrow.place(px, py, bOut, 2.2 * s, 5 * s, lift);
      column.position.set(px, gz, -py); column.scale.set(0.4 * s, 9 * s, 0.4 * s);
    }
  }

  /// Where the edge pointer stands for a bearing from the middle: near the edge, on open ground
  /// (a lane if there is one within 30 degrees), so the houses do not hide it.
  let edgeAt = { b: 1e9, p: [0, 0] };
  function edgeSpot(b) {
    if (Math.abs(wrap180(b - edgeAt.b)) < 1.5) return edgeAt.p;
    const at = (d, r) => [Math.sin((b + d) * D2R) * r, Math.cos((b + d) * D2R) * r];
    let best = null, fallback = null;
    search: for (let k = 0; k <= 10; k++) for (const sg of k ? [1, -1] : [1]) for (const r of [bound - 3, bound - 8, bound - 14]) {
      const p = at(sg * k * 3, r);
      if (!open(p[0], p[1])) continue;
      if (!fallback) fallback = p;
      if (lane(p[0], p[1])) { best = p; break search; }
    }
    edgeAt = { b, p: best || fallback || at(0, bound - 3) };
    return edgeAt.p;
  }

  /// Fly the view to the marker (or to the edge of the territory toward it).
  function findMe() {
    if (!S.have) return false;
    let x = S.fix ? S.fix.x : S.x, y = S.fix ? S.fix.y : S.y;
    if (!S.inside) [x, y] = edgeSpot(Math.atan2(x, y) / D2R);
    const r = Math.hypot(x, y); if (r > bound) { x *= bound / r; y *= bound / r; }
    want.x = x; want.y = y; want.dist = clamp(want.dist, 45, 120);
    if (want.pitch < 40) want.pitch = 52;
    return true;
  }

  return {
    update, findMe,
    /// For checks: show it as for a territory opened from the device's location ("ask": an edge pointer
    /// when outside) or from elsewhere ("granted": nothing when outside). Asks for nothing new.
    mode(m) { if (!off && (m === "ask" || m === "granted")) mode = m; return mode; },
    /// For checks: what is shown, in metres from the scene's origin (never the latitude and longitude).
    state: () => ({ mode, watching: S.watch != null, have: S.have, inside: S.inside, x: +S.x.toFixed(2), y: +S.y.toFixed(2), acc: +S.acc.toFixed(1),
      heading: S.heading == null ? null : +((S.heading + 360) % 360).toFixed(1), headSrc: S.headSrc, fade: +S.fade.toFixed(3), visible: group.visible, findShown: !find.hidden && find.isConnected,
      halo: group.visible && halo.mesh.visible, edge: group.visible && !S.inside }),
    detach() {
      S.gone = true;
      if (S.watch != null) { try { navigator.geolocation.clearWatch(S.watch); } catch { /* gone */ } S.watch = null; }
      removeEventListener("deviceorientation", onOrient); removeEventListener("deviceorientationabsolute", onOrient);
      find.remove(); three.remove(group);
      group.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
    },
  };
}
