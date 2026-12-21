// You are here: where the visitor stands, drawn on the territory as part of the world.
//
// A small glowing dot at the spot, always the same size on the screen (about 9 px) and seen
// through the houses (dimmer when something stands in front of it), with a small wedge on its
// rim for the way the device faces. Round it on the ground lies a real ring (ring.js): a band of
// hammered bronze, iron or stone 2.5-4 m across, lit by the sun, runes cut round its face glowing
// faintly from within. From high up the ring keeps a floor of about 22 px across the screen (it
// never grows past that); when a house hides it, its outline shows faintly through. The ring is
// the visitor's own: material, runes, glow and band are chosen in the panel and kept on the device.
// No accuracy halo (it read as a huge ring round the spot): the dot is where the fix is.
// The wedge follows the compass (webkitCompassHeading on iOS, the absolute alpha elsewhere; with
// no compass, the direction of travel from recent fixes; with neither, no wedge). Everything
// fades out as the camera goes down into street view.
// Outside the territory, a pointer of light at its edge shows the way instead.
//
// Two draws: the ring (with its contact shadow) and the dot (with the wedge and the hidden outline).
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
import { makeRing, saveRing, validRing, PRESETS } from "./ring.js";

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
  const last = new Float64Array(6).fill(NaN);
  return {
    mesh,
    /// Lay it at (cx, cy) metres, turned to compass bearing b (degrees), sized sx across, sy along.
    /// (Only when one of them has changed enough to see: no work and no upload on a still frame.)
    place(cx, cy, b, sx, sy, lift) {
      if (Math.abs(cx - last[0]) < 0.005 && Math.abs(cy - last[1]) < 0.005 && Math.abs(b - last[2]) < 0.05 && Math.abs(sx - last[3]) < 0.005 && Math.abs(sy - last[4]) < 0.005 && Math.abs(lift - last[5]) < 0.002) return;
      last[0] = cx; last[1] = cy; last[2] = b; last[3] = sx; last[4] = sy; last[5] = lift;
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

export function attachMarker({ three, camera, hAt, R, bound, origin, mode = "off", street, want, U: SU, buttons = true, open = () => true, lane = () => false, inside = null, boxes = () => [] }) {
  const S = {
    on: false, fix: null, x: 0, y: 0, acc: 0, have: false, inside: false, seen: 0,
    heading: null, headingTo: null, headSrc: "", lastCompass: -1e9, travel: null, anchor: null,
    watch: null, fade: 0, show: 0, compassN: 0, hidN: 0, hidDot: 0, hidRing: 0,
  };
  const off = mode === "off" || !origin || typeof navigator === "undefined" || !navigator.geolocation;

  // ---- the pieces ----
  const group = new THREE.Group(); group.name = "you-are-here"; group.visible = false;
  three.add(group);
  const uni = (col, extra = {}) => ({ uFade: { value: 0 }, uTime: SU.uTime, uGain: { value: 1 }, uK: { value: 0 }, uCol: { value: new THREE.Color(...col) }, ...extra });
  // (every falloff below is written as exp(-q * q), never pow() of a value that can go negative:
  // pow(x, 2.0) with x < 0 is undefined in GLSL and some GPUs return NaN, which the lens's bloom
  // then spreads into black squares)
  // outside the territory: two small chevrons of light at its edge, sliding outward
  const arrowU = uni([1.0, 0.72, 0.36]);
  const arrow = decal(rect(8, 14), glow(`float u = abs(vA.x), v = vA.y, ph = fract(uTime / 1.8);
      float c1 = (v - (0.18 + 0.38 * ph) + u * 0.45) / 0.07, c2 = c1 + 0.32 / 0.07;
      float band = exp(-c1 * c1) * (1.0 - ph) + exp(-c2 * c2) * ph;
      k = band * (1.0 - smoothstep(0.7, 1.0, u)) * (1.0 - smoothstep(0.85, 1.0, v)) * 0.6;`, arrowU), hAt);
  group.add(arrow.mesh);

  // the ring on the ground (ring.js): one draw
  const ring = makeRing(SU);
  group.add(ring.mesh);

  // the dot, its wedge and the ring's outline when hidden: one draw, drawn over everything
  // (kind 0: a flat square on the ground round the ring, for its outline; kind 1: a square of
  // constant screen size round the dot)
  const dotU = { uDot: { value: new THREE.Vector3() }, uView: { value: new THREE.Vector2(400, 800) }, uPx: { value: 44 }, uHead: { value: 0 }, uHeadK: { value: 0 },
    uHidDot: { value: 0 }, uHidRing: { value: 0 }, uFade: { value: 0 }, uGlow: { value: new THREE.Color(1, 0.62, 0.22) }, uTime: SU.uTime };
  const dotGeo = new THREE.BufferGeometry();
  const dotPos = new Float32Array(8 * 3);
  dotGeo.setAttribute("position", new THREE.BufferAttribute(dotPos, 3));
  dotGeo.setAttribute("corner", new THREE.Float32BufferAttribute([-1, -1, 1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1], 2));
  dotGeo.setAttribute("kind", new THREE.Float32BufferAttribute([0, 0, 0, 0, 1, 1, 1, 1], 1));
  dotGeo.setIndex([0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7]);
  const dotMat = new THREE.ShaderMaterial({
    uniforms: dotU, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: `attribute vec2 corner; attribute float kind; uniform vec3 uDot; uniform vec2 uView; uniform float uPx; varying vec2 vC; varying float vK;
      void main() {
        vC = corner; vK = kind;
        if (kind < 0.5) { gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); return; }
        vec4 c = projectionMatrix * viewMatrix * vec4(uDot, 1.0);
        c.xy += corner * (uPx / uView) * c.w;   // (uPx across: half of it each way, in NDC that is uPx / view)
        gl_Position = c;
      }`,
    fragmentShader: `uniform float uPx, uHead, uHeadK, uHidDot, uHidRing, uFade, uTime; uniform vec3 uGlow; varying vec2 vC; varying float vK;
      void main() {
        if (vK < 0.5) {
          // the ring's outline, seen through what hides it: its two edges, thin and faint
          float r = length(vC) * 1.3, w = fwidth(r) * 1.2;
          float l = exp(-pow2((r - 1.0) / w)) + exp(-pow2((r - 0.8) / w)) * 0.7;
          float a = l * 0.55 * smoothstep(0.3, 0.75, uHidRing) * uFade;
          if (a < 0.003) discard;
          gl_FragColor = vec4(uGlow * 0.9 + 0.25, a);
          return;
        }
        vec2 p = vC * uPx * 0.5;             // CSS pixels from the dot's centre (y up)
        float d = length(p);
        // the dot: a warm white core, a thin dark rim (so it reads on bright ground), a soft glow
        float core = 1.0 - smoothstep(3.6, 4.6, d);
        float rim = exp(-pow2((d - 5.3) / 0.9));
        float halo = exp(-pow2(d / 9.0)) * 0.55;
        // the wedge: a short soft fan on the dot's rim the way the device faces
        float ang = atan(p.x, p.y) - uHead;
        ang = mod(ang + 3.14159265, 6.2831853) - 3.14159265;
        float q = ang / 0.42, wr = (d - 9.5) / 4.0;
        float wedge = exp(-q * q) * exp(-wr * wr) * smoothstep(4.5, 7.0, d) * uHeadK;
        float pulse = 0.85 + 0.15 * sin(uTime * 2.2);
        vec3 g = uGlow * 1.3, col = g; float a = halo * pulse;
        col = mix(col, g * 1.3, wedge); a = max(a, wedge * 0.95);
        col = mix(col, vec3(0.05, 0.035, 0.02), rim * 0.85); a = max(a, rim * 0.7);
        col = mix(col, mix(uGlow, vec3(1.0, 0.97, 0.9), 0.8) * 1.4, core); a = max(a, core);
        a *= mix(1.0, 0.5, uHidDot) * uFade;
        if (a < 0.003) discard;
        gl_FragColor = vec4(col, a);
      }`.replace(/pow2\(/g, "sq("),
  });
  dotMat.fragmentShader = "float sq(float x) { return x * x; }\n" + dotMat.fragmentShader;
  const dot = new THREE.Mesh(dotGeo, dotMat);
  dot.name = "you-dot"; dot.frustumCulled = false; dot.renderOrder = 20;
  group.add(dot);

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
  const pic = typeof document !== "undefined" ? document.getElementById("town") : null;
  const viewH = () => (pic && pic.clientHeight) || innerHeight;   // CSS pixels, for the size floor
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
    camG.set(px, gz + 0.3, -py);
    const d = Math.max(1, camera.position.distanceTo(camG));
    const mPerPx = 2 * d * Math.tan(camera.fov * D2R / 2) / Math.max(200, viewH());
    for (const u of [arrowU]) { u.uFade.value = S.fade; u.uGain.value = 1.25 - 0.45 * (SU.uNight ? SU.uNight.value : 0); }
    ring.mesh.visible = dot.visible = !out;
    arrow.mesh.visible = out;
    if (!out) {
      // the ring: true size, but from high up never under about 22 px across (it grows to keep that)
      // and close in never over about 50 px (it shrinks: a small mark, not a huge ring round you)
      const rc = ring.recipe(), D = Math.min(Math.max(rc.size, 22 * mPerPx), 50 * mPerPx);
      // (in steps of about 3 %, so a zoom re-lays its points now and then, not every frame)
      const Dq = D === rc.size ? D : rc.size * 2 ** (Math.round(Math.log2(D / rc.size) * 24) / 24);
      ring.place(px, py, Dq, hAt);
      ring.uniforms.uFade.value = S.fade;
      S.ringPx = Dq / mPerPx;
      // the dot, a hand above the ground; the outline square round the ring
      dotU.uDot.value.set(px, gz + 0.12, -py);
      const rq = Dq / 2 * 1.3;
      for (let i = 0; i < 4; i++) { const cx = [-1, 1, 1, -1][i], cy = [-1, -1, 1, 1][i]; dotPos[3 * i] = px + cx * rq; dotPos[3 * i + 1] = gz + 0.06; dotPos[3 * i + 2] = -(py + cy * rq); }
      dotGeo.attributes.position.needsUpdate = true;
      dotU.uView.value.set(Math.max(200, (pic && pic.clientWidth) || innerWidth), viewH());
      dotU.uFade.value = S.fade;
      // hidden: is a house between the eye and the dot, or the ring's rim?
      // (walked every third frame: the answer changes slowly and it is eased anyway)
      if (S.snap || ++S.hidN % 3 === 0) {
        S.hidDot = hiddenAt(px, py, gz + 0.15) ? 1 : 0;
        let hr = 0; for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2; if (hiddenAt(px + Math.sin(a) * Dq * 0.45, py + Math.cos(a) * Dq * 0.45, gz + 0.05)) hr++; }
        S.hidRing = hr / 6;
      }
      const hidDot = S.hidDot, hr = S.hidRing * 6;
      const kk = 1 - Math.exp(-dt / 0.2);
      dotU.uHidDot.value += (hidDot - dotU.uHidDot.value) * (S.snap ? 1 : kk);
      dotU.uHidRing.value += (hr / 6 - dotU.uHidRing.value) * (S.snap ? 1 : kk);
      S.snap = false;
      // the wedge: the heading turned into the screen's own angle at the dot
      const on = S.heading != null && S.headSrc !== "";
      dotU.uHeadK.value = on ? (S.headSrc === "travel" ? 0.7 : 1) : 0;
      if (on) {
        const b = S.heading * D2R;
        hv0.copy(dotU.uDot.value).project(camera); hv1.set(px + Math.sin(b) * 2, gz + 0.12, -(py + Math.cos(b) * 2)).project(camera);
        const W = dotU.uView.value.x, Hh = dotU.uView.value.y;
        dotU.uHead.value = Math.atan2((hv1.x - hv0.x) * W, (hv1.y - hv0.y) * Hh);
      }
    } else {
      const sA = Math.max(1, 22 * mPerPx / 2.2);
      arrow.place(px, py, bOut, 2.2 * sA, 5 * sA, 0.03 + 0.016 * sA);
    }
  }

  // ---- what hides the spot: the house masses (the boxes the light bake uses), in 16 m cells ----
  const hv0 = new THREE.Vector3(), hv1 = new THREE.Vector3();
  let grid = null, gridN = -1;
  function boxGrid() {
    const L = boxes() || [];
    if (grid && gridN === L.length) return grid;
    grid = new Map(); gridN = L.length;
    L.forEach((b, i) => {
      if (b.fence) return;
      const r = Math.hypot(b.a, b.b);
      for (let j = Math.floor((b.c[1] - r) / 16); j <= Math.floor((b.c[1] + r) / 16); j++) for (let k = Math.floor((b.c[0] - r) / 16); k <= Math.floor((b.c[0] + r) / 16); k++) {
        const key = j * 4096 + k; let l = grid.get(key); if (!l) grid.set(key, l = []); l.push(b);
      }
    });
    return grid;
  }
  /// True when a house stands between the camera and the point (x, y, z): the line is walked in
  /// half-metre steps (up to 300 of them, from the point back toward the eye).
  function hiddenAt(x, y, z) {
    const G = boxGrid(); if (!G.size) return false;
    const ex = camera.position.x, ey = -camera.position.z, ez = camera.position.y;
    const L = Math.hypot(ex - x, ey - y, ez - z), n = Math.min(300, Math.ceil(L / 0.5));
    for (let i = 2; i < n; i++) {
      const t = i / n, qx = x + (ex - x) * t, qy = y + (ey - y) * t, qz = z + (ez - z) * t;
      if (qz > 60) break;   // above every roof
      const l = G.get(Math.floor(qy / 16) * 4096 + Math.floor(qx / 16)); if (!l) continue;
      for (const b of l) {
        const dx = qx - b.c[0], dy = qy - b.c[1], s = dx * b.u[0] + dy * b.u[1], tt = -dx * b.u[1] + dy * b.u[0];
        if (Math.abs(s) > b.a || Math.abs(tt) > b.b) continue;
        const top = b.ridge > b.eave ? b.eave + (b.ridge - b.eave) * (1 - Math.abs(tt) / b.b) : b.eave;
        if (qz < top && (!b.over || qz > b.over)) return true;
      }
    }
    return false;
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
      halo: false, edge: group.visible && !S.inside, ringPx: +(S.ringPx || 0).toFixed(1), hidden: +dotU.uHidDot.value.toFixed(2), ringHidden: +dotU.uHidRing.value.toFixed(2), ring: ring.recipe() }),
    /// The ring's recipe (ring.js): ring() reads it, ring(recipe) sets and keeps it on the device.
    ring(r) { if (r === undefined) return ring.recipe(); const n = ring.set(validRing({ ...ring.recipe(), ...r })); saveRing(n); return n; },
    presets: PRESETS,
    /// For checks only: put the visitor at (x, y) metres with a compass heading, as a fix would (no
    /// geolocation is asked; works on pictures, where the marker is otherwise off).
    fake(x, y, heading = null) {
      S.fix = { x, y, acc: 5, t: performance.now() / 1000 }; S.x = x; S.y = y; S.acc = 5; S.have = true; S.show = 1; S.snap = true;
      S.inside = inside ? inside(x, y) : Math.hypot(x, y) <= R;
      if (heading != null) { S.headingTo = S.heading = heading; S.headSrc = "compass"; S.lastCompass = 1e15; } else { S.lastCompass = -1e9; S.travel = null; S.heading = null; }
      return true;
    },
    detach() {
      S.gone = true;
      if (S.watch != null) { try { navigator.geolocation.clearWatch(S.watch); } catch { /* gone */ } S.watch = null; }
      removeEventListener("deviceorientation", onOrient); removeEventListener("deviceorientationabsolute", onOrient);
      find.remove(); three.remove(group); if (ring.uniforms.tRune.value) ring.uniforms.tRune.value.dispose();
      group.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
    },
  };
}
