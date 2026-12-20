// The townsfolk: people of the town going about their day. Each one lives in a house, leaves by
// its door, walks the lanes (never through houses or water) to something to do - the well, the
// market, a vegetable plot, the woodpile, the forge, the church, a neighbour's door - does it for
// a while and comes back. How many are out follows the time of day and the weather: the market
// is busiest at midday, dusk sends people home, night leaves the lanes to a watchman's lantern,
// rain sends most indoors.
//
// Drawing: one instanced mesh of low figures whose limbs move in the vertex shader (walk, carry,
// bend to work, hammer, stand), plus one of soft round shadows at their feet. Two draw calls in
// all; only the nearest are drawn, and none beyond a distance where they would be a few pixels.
// Moving them is a little arithmetic per person per frame on the main thread.
import * as THREE from "three";

const TAU = Math.PI * 2;
const rnd = (seed) => { let a = seed >>> 0 || 1; return () => ((a = Math.imul(a ^ (a >>> 15), 2246822507) + 0x9e3779b9 >>> 0) / 4294967296); };

// ---- the figure ----
// Parts (how a vertex moves): 0 body, 1 head, 2 left leg, 3 right leg, 4 left arm, 5 right arm,
// 7 hem (moves with the hips only). Colour slots: 0 main cloth, 1 second cloth, 2 skin, 3 hair,
// 4 leather, 5 linen, 6 wicker, 7 dark wood, 8 sacking, 9 iron, 10 lamp.
// Pieces shown by choice (opt): 0 always, 1 long skirt, 2 short tunic, 3 hood, 4 cloak, 5 apron,
// 6 bare head (hair), 10+k carried thing k (1 basket, 2 bucket, 3 sack, 4 staff, 5 tool, 6 lantern).
export const CARRY = { none: 0, basket: 1, bucket: 2, sack: 3, staff: 4, tool: 5, lantern: 6 };
export function figureGeometry() {
  const P = [], N = [], A = [];   // A: part, slot, opt
  const tri = (a, b, c, n, part, slot, opt) => { P.push(...a, ...b, ...c); const nn = Array.isArray(n[0]) ? n : [n, n, n]; for (let i = 0; i < 3; i++) { N.push(...nn[i]); A.push(part, slot, opt); } };
  /// A frustum round a vertical axis: n sides, from (y0, r0) to (y1, r1), centre x,z, depth scale d.
  function prism(n, x, z, y0, r0, y1, r1, part, slot, opt = 0, { d = 1, cap0 = false, cap1 = false, a0 = 0, a1 = TAU, lean = 0 } = {}) {
    const pt = (a, y, r) => [x + Math.cos(a) * r, y, z + Math.sin(a) * r * d + (y - y0) * lean];
    const full = a1 - a0 > 6;
    for (let i = 0; i < n; i++) {
      const ta = a0 + ((a1 - a0) * i) / n, tb = a0 + ((a1 - a0) * (i + 1)) / n;
      const na = [Math.cos(ta), (r0 - r1) / Math.max(0.01, y1 - y0) * 0.6, Math.sin(ta) * d], nb = [Math.cos(tb), na[1], Math.sin(tb) * d];
      const p00 = pt(ta, y0, r0), p01 = pt(tb, y0, r0), p10 = pt(ta, y1, r1), p11 = pt(tb, y1, r1);
      tri(p00, p11, p01, [na, nb, nb], part, slot, opt); tri(p00, p10, p11, [na, na, nb], part, slot, opt);
      if (cap1 && full) tri(p10, [x, y1, z + (y1 - y0) * lean], p11, [0, 1, 0], part, slot, opt);
      if (cap0 && full) tri(p00, p01, [x, y0, z], [0, -1, 0], part, slot, opt);
    }
  }
  function box(x, y, z, w, h, d, part, slot, opt = 0) {
    const X = [x - w / 2, x + w / 2], Y = [y, y + h], Z = [z - d / 2, z + d / 2];
    const f = (a, b, c, e, n) => { tri(a, b, c, n, part, slot, opt); tri(a, c, e, n, part, slot, opt); };
    f([X[0], Y[0], Z[1]], [X[1], Y[0], Z[1]], [X[1], Y[1], Z[1]], [X[0], Y[1], Z[1]], [0, 0, 1]);
    f([X[1], Y[0], Z[0]], [X[0], Y[0], Z[0]], [X[0], Y[1], Z[0]], [X[1], Y[1], Z[0]], [0, 0, -1]);
    f([X[1], Y[0], Z[1]], [X[1], Y[0], Z[0]], [X[1], Y[1], Z[0]], [X[1], Y[1], Z[1]], [1, 0, 0]);
    f([X[0], Y[0], Z[0]], [X[0], Y[0], Z[1]], [X[0], Y[1], Z[1]], [X[0], Y[1], Z[0]], [-1, 0, 0]);
    f([X[0], Y[1], Z[1]], [X[1], Y[1], Z[1]], [X[1], Y[1], Z[0]], [X[0], Y[1], Z[0]], [0, 1, 0]);
  }
  // Legs: hose and shoes.
  for (const [s, part] of [[-1, 2], [1, 3]]) {
    prism(4, s * 0.085, 0, 0.0, 0.06, 0.08, 0.058, part, 4, 0, { d: 1.3 });
    prism(4, s * 0.085, 0, 0.08, 0.055, 0.9, 0.075, part, 1, 0);
  }
  // Body: hips to chest to shoulders, a belt, the neck.
  prism(6, 0, 0, 0.86, 0.175, 1.3, 0.2, 0, 0, 0, { d: 0.68 });
  prism(6, 0, 0, 1.3, 0.2, 1.47, 0.12, 0, 0, 0, { d: 0.68, cap1: true });
  prism(6, 0, 0, 0.9, 0.183, 0.95, 0.183, 0, 4, 0, { d: 0.7 });
  // Head, hair or a cap, and a hood with its shoulder cape.
  prism(5, 0, 0.01, 1.47, 0.07, 1.56, 0.095, 1, 2, 0, { d: 0.95 });
  prism(5, 0, 0.01, 1.56, 0.095, 1.7, 0.07, 1, 2, 0, { d: 0.95, cap1: true });
  prism(5, 0, -0.012, 1.6, 0.104, 1.725, 0.05, 1, 3, 6, { d: 0.98, cap1: true });
  prism(6, 0, -0.03, 1.52, 0.125, 1.8, 0.02, 1, 1, 3, { d: 1, lean: -0.15 });
  prism(6, 0, 0, 1.33, 0.25, 1.52, 0.12, 1, 1, 3, { d: 0.8 });
  // Arms: sleeve and hand.
  for (const [s, part] of [[-1, 4], [1, 5]]) {
    prism(4, s * 0.235, 0, 0.92, 0.048, 1.45, 0.06, part, 0, 0);
    prism(4, s * 0.235, 0, 0.84, 0.035, 0.92, 0.042, part, 2, 0, { cap0: true });
  }
  // Below the belt: a long skirt or gown to the ankle, or a tunic's hem to the knee.
  prism(7, 0, 0, 0.04, 0.29, 0.92, 0.19, 7, 0, 1, { d: 0.8, cap0: true });
  prism(7, 0, 0, 0.56, 0.235, 0.92, 0.19, 7, 0, 2, { d: 0.78, cap0: true });
  // A cloak hung from the shoulders down the back; an apron in front.
  prism(5, 0, -0.01, 0.4, 0.3, 1.47, 0.205, 0, 1, 4, { d: 0.75, a0: Math.PI * 0.95, a1: Math.PI * 2.05 });
  tri([-0.15, 0.5, 0.18], [0.15, 0.5, 0.18], [0.14, 1.2, 0.15], [0, 0, 1], 0, 5, 5);
  tri([-0.15, 0.5, 0.18], [0.14, 1.2, 0.15], [-0.14, 1.2, 0.15], [0, 0, 1], 0, 5, 5);
  // Carried things, in the right hand (or on the back).
  prism(6, 0.26, 0.02, 0.6, 0.11, 0.83, 0.15, 5, 6, 11, { cap0: true });                 // basket
  prism(6, 0.26, 0.0, 0.58, 0.095, 0.8, 0.11, 5, 7, 12, { cap0: true });                 // bucket
  prism(6, 0, -0.25, 0.84, 0.12, 1.08, 0.16, 0, 8, 13, { d: 0.62, cap0: true });            // sack on the back,
  prism(6, 0, -0.25, 1.08, 0.16, 1.36, 0.07, 0, 8, 13, { d: 0.62, cap1: true });            // tied at the neck
  prism(3, 0.25, 0.1, 0.02, 0.022, 1.8, 0.02, 5, 7, 14);                                   // staff
  prism(3, 0.25, 0.05, 0.88, 0.02, 1.0, 0.02, 5, 7, 15);                                  // tool: grip above the hand
  { const n = [0, 0, 1]; for (const [y0, z0, y1, z1] of [[0.88, 0.05, 0.08, 0.72]]) { const w = 0.022; tri([0.25 - w, y0, z0], [0.25 + w, y0, z0], [0.25 + w, y1, z1], n, 5, 7, 15); tri([0.25 - w, y0, z0], [0.25 + w, y1, z1], [0.25 - w, y1, z1], n, 5, 7, 15); tri([0.25, y0, z0 - w], [0.25, y0, z0 + w], [0.25, y1, z1 + w], [1, 0, 0], 5, 7, 15); tri([0.25, y0, z0 - w], [0.25, y1, z1 + w], [0.25, y1, z1 - w], [1, 0, 0], 5, 7, 15); } }
  box(0.25, 0.02, 0.76, 0.2, 0.1, 0.05, 5, 9, 15);                                         // tool head on the ground end
  box(0.26, 0.6, 0.02, 0.1, 0.16, 0.1, 5, 10, 16);                                         // lantern
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3));
  g.setAttribute("folk", new THREE.Float32BufferAttribute(A, 3));
  return g;
}

const lin = (h) => { const c = new THREE.Color(h); return c; };
// Undyed wool and linen, and the cheap dyes: madder, woad, weld, walnut - faded and dirty.
// (sRGB values; most of a crowd is undyed brown and grey wool, the dyed few faded and dirty.)
const CLOTH = [
  0x5e4e3c, 0x4e4234, 0x66584a, 0x6a665e, 0x585450, 0x4a4640,           // undyed brown and grey wool
  0x7a3a28, 0x8a4a34, 0x6e3424,                                           // madder
  0x3e4a5e, 0x56627a, 0x34405a,                                           // woad
  0x8a7a3a, 0x7a6c34, 0x4e5a34,                                           // weld; weld over woad (green)
  0x6e4a30, 0x5a3e2a, 0x7e6e56, 0x2e2a26,                                 // russet, walnut, oatmeal, black
].map(lin);
const SECOND = [0x4a3e32, 0x3a3028, 0x5a5248, 0x2e2822, 0x5e3a2a, 0x3a4250, 0x4a4a3a, 0x6a5a44, 0x433c34].map(lin);
const SKIN = [0xb08066, 0x9a6a50, 0xb88e72, 0x8a5e44, 0xa4785c].map(lin);
const HAIR = [0x2a1e16, 0x4a3220, 0x6e5232, 0x1e1812, 0x7a6e62, 0x553a22, 0x8a7650].map(lin);
const FIXED = [0x9a8e78, 0x7a5e36, 0x3a2a1e, 0x6e5e44, 0x34343a, 0xffc878].map(lin);   // linen, wicker, wood, sacking, iron, lamp

const folkVS = /* glsl */`
  attribute vec3 folk; attribute vec3 iC1; attribute vec3 iC2; attribute vec4 iLook; attribute vec4 iAct;
  uniform float uTime; uniform vec3 uSkin[5]; uniform vec3 uHair[7]; uniform vec3 uFixed[6];
  varying vec3 vFolkC; varying float vLamp; varying vec3 vFolkL; varying vec3 vFolkK;
  mat3 rotX(float a) { float c = cos(a), s = sin(a); return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c); }
  mat3 rotY(float a) { float c = cos(a), s = sin(a); return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c); }
  mat3 rotZ(float a) { float c = cos(a), s = sin(a); return mat3(c, s, 0.0, -s, c, 0.0, 0.0, 0.0, 1.0); }
  bool bit(float f, float b) { return mod(floor(f / b), 2.0) > 0.5; }
`;
const folkBegin = /* glsl */`
  float part = folk.x, slot = folk.y, opt = folk.z;
  float flags = iLook.x, carry = iLook.y, girth = iLook.z;
  bool longS = bit(flags, 1.0), hood = bit(flags, 2.0), cloak = bit(flags, 4.0), apron = bit(flags, 8.0);
  bool show = opt < 0.5 || (opt < 1.5 && longS) || (opt > 1.5 && opt < 2.5 && !longS) || (opt > 2.5 && opt < 3.5 && hood)
    || (opt > 3.5 && opt < 4.5 && cloak) || (opt > 4.5 && opt < 5.5 && apron) || (opt > 5.5 && opt < 6.5 && !hood) || (opt > 9.5 && abs(opt - 10.0 - carry) < 0.5);
  vec3 transformed = position;
  vec3 objectNormal = normal;
  // Build: broad or slight.
  if (part < 0.5 || part > 6.5) transformed.xz *= vec2(girth, mix(1.0, girth, 0.7));
  if (part > 3.5 && part < 5.5) transformed.x += sign(transformed.x) * (girth - 1.0) * 0.17;
  float act = iAct.x, t = uTime * iAct.z + iAct.y;
  float legL = 0.0, legR = 0.0, armL = 0.0, armR = 0.0, bend = 0.0, bob = 0.0, yaw = 0.0, headYaw = 0.0, armOut = 0.0;
  bool inHand = carry > 0.5 && carry < 2.5 || carry > 5.5;
  if (act < 0.5) {             // walking
    float s = sin(t);
    legL = s * 0.55; legR = -s * 0.55; armL = -s * 0.62; armR = s * 0.62;
    bob = abs(cos(t)) * 0.035; bend = 0.06;
    if (inHand) { armR = 0.08 + s * 0.06; armOut = 0.14 + carry * 0.0; }
    if (carry > 3.5 && carry < 5.5) armR = 0.35 + s * 0.08;
  } else if (act < 1.5) {      // standing, talking, looking about
    yaw = sin(t * 0.23) * 0.12; headYaw = sin(t * 0.31 + 1.0) * 0.5;
    armL = 0.05 + sin(t * 0.7) * 0.05; armR = 0.05 + sin(t * 0.6 + 2.0) * 0.08 + (carry > 3.5 && carry < 5.5 ? 0.25 : 0.0);
    if (inHand) armOut = 0.12;
  } else if (act < 2.5) {      // bent to the ground: hoeing, digging, gathering
    float w = sin(t);
    bend = 0.55 + w * 0.2; armL = 0.75 + w * 0.45; armR = 0.75 + w * 0.45; legL = 0.22; legR = -0.18; headYaw = 0.0;
  } else {                     // upright work: hammering, drawing water, hanging washing
    float w = sin(t);
    bend = 0.12; armR = 1.1 + w * 0.75; armL = 0.55 + w * 0.15; legL = 0.1; legR = -0.1;
  }
  vec3 hip = vec3(0.0, 0.9, 0.0);
  if (part > 1.5 && part < 3.5) {
    float a = part < 2.5 ? legL : legR;
    transformed = hip + rotX(-a) * (transformed - hip); objectNormal = rotX(-a) * objectNormal;
  } else if (part < 6.5) {
    if (part > 3.5) {
      vec3 sh = vec3(sign(transformed.x + 0.0001) * 0.235, 1.43, 0.0);
      float a = part < 4.5 ? armL : armR, o = part < 4.5 ? -armOut * 0.3 : armOut;
      mat3 R = rotZ(o * sign(sh.x)) * rotX(-a);
      transformed = sh + R * (transformed - sh); objectNormal = R * objectNormal;
    }
    if (part > 0.5 && part < 1.5) { mat3 R = rotY(headYaw); transformed = R * transformed; objectNormal = R * objectNormal; }
    mat3 B = rotX(bend) * rotY(yaw);
    transformed = hip + B * (transformed - hip); objectNormal = B * objectNormal;
  }
  transformed.y += bob;
  if (!show) transformed = vec3(0.0);
  vec3 c = slot < 0.5 ? iC1 : slot < 1.5 ? iC2 : slot < 2.5 ? uSkin[int(iLook.w)] : slot < 3.5 ? uHair[int(mod(iLook.w * 3.0 + flags, 7.0))] : uFixed[int(clamp(slot - 5.0, 0.0, 5.0))];
  if (slot > 3.5 && slot < 4.5) c = vec3(0.12, 0.09, 0.07);
  vFolkC = c; vLamp = slot > 9.5 ? 1.0 : 0.0;
  // For the fragment: where on the figure (rest pose), which part and slot, and a beard.
  vFolkL = position; vFolkK = vec3(part, slot, (!bit(flags, 1.0) && !hood && mod(iLook.w + flags, 3.0) < 1.0) ? 1.0 : 0.0);
  if (vFolkK.z > 0.5) vFolkC = slot > 1.5 && slot < 2.5 && part > 0.5 && part < 1.5 && position.y < 1.565 && position.z > 0.02 ? uHair[int(mod(iLook.w * 3.0 + flags, 7.0))] : vFolkC;
`;

// Cloth and faces up close: a face (eye shadows, brow, nose and mouth shade), hems dark with
// mud, cloth folds down the skirt, the shade of the hood's opening, rough weave.
const FOLK_FRAG = /* glsl */`
  vec3 fc = vFolkC;
  float part = vFolkK.x, slot = vFolkK.y;
  vec3 L = vFolkL;
  if (part > 0.5 && part < 1.5 && slot > 1.5 && slot < 2.5) {
    // The face looks out along +z.
    float front = smoothstep(0.0, 0.05, L.z);
    vec2 e = vec2(abs(L.x) - 0.036, L.y - 1.625);
    float eye = smoothstep(0.022, 0.008, length(e * vec2(1.0, 1.7))) * front;
    float brow = smoothstep(0.012, 0.0, abs(L.y - 1.648)) * step(abs(L.x), 0.07) * front;
    float mouth = smoothstep(0.008, 0.0, abs(L.y - 1.572)) * step(abs(L.x), 0.03) * front;
    float under = smoothstep(1.56, 1.5, L.y);
    fc *= 1.0 - eye * 0.6 - brow * 0.25 - mouth * 0.35 - under * 0.25;
    fc *= 1.0 + smoothstep(0.03, 0.0, abs(L.x)) * smoothstep(0.03, 0.0, abs(L.y - 1.6)) * front * 0.15;
  }
  if (slot < 1.5) {
    // Weave, folds, and mud at the hem.
    float fold = sin(atan(L.z, L.x) * 9.0 + L.y * 2.0) * 0.5 + 0.5;
    fc *= mix(1.0, 0.82 + 0.18 * fold, step(6.5, part) + step(L.y, 0.9) * step(part, 0.5));
    fc *= 0.94 + 0.12 * fract(sin(dot(floor(L.xy * 260.0), vec2(12.9, 78.2))) * 43758.5);
    float hem = smoothstep(0.3, 0.06, L.y) * step(6.5, part) + smoothstep(0.66, 0.58, L.y) * step(0.56, L.y) * step(6.5, part) * 0.5;
    fc = mix(fc, fc * vec3(0.5, 0.42, 0.34), hem * 0.7);
    if (part > 0.5 && part < 1.5) fc *= mix(0.45, 1.0, smoothstep(0.03, 0.1, length(vec2(L.x, L.y - 1.62))) + step(L.z, 0.0));
  }
  diffuseColor.rgb *= fc;
`;
// Rim of light round each figure from the low sun and sky, so people stand off the mud.
const FOLK_RIM = /* glsl */`
  totalEmissiveRadiance += vFolkC * vLamp * (0.3 + uNight * 3.0);
  { float rim = pow(1.0 - clamp(dot(normalize(vNormal), normalize(vViewPosition)), 0.0, 1.0), 3.0);
    totalEmissiveRadiance += vec3(1.0, 0.78, 0.52) * rim * 0.06 * (1.0 - uNight); }
`;

// ---- the lanes as a graph ----
function laneGraph(lines, inside) {
  const nodes = [], keyOf = new Map(), cell = new Map(), C = 16;
  const node = (x, y, w) => {
    const k = `${Math.round(x / 1.5)}:${Math.round(y / 1.5)}`;
    let i = keyOf.get(k);
    if (i === undefined) { i = nodes.length; nodes.push({ x, y, w, e: [], line: -1 }); keyOf.set(k, i); const ck = `${Math.floor(x / C)}:${Math.floor(y / C)}`; (cell.get(ck) || cell.set(ck, []).get(ck)).push(i); }
    else nodes[i].w = Math.max(nodes[i].w, w);
    return i;
  };
  const link = (a, b) => { if (a === b || nodes[a].e.some((e) => e[0] === b)) return; const L = Math.hypot(nodes[a].x - nodes[b].x, nodes[a].y - nodes[b].y); nodes[a].e.push([b, L]); nodes[b].e.push([a, L]); };
  lines.forEach((l, li) => {
    let prev = -1;
    for (let i = 0; i < l.p.length; i++) {
      const [x, y] = l.p[i];
      if (i > 0) {
        const [px, py] = l.p[i - 1], L = Math.hypot(x - px, y - py), k = Math.max(1, Math.ceil(L / 9));
        for (let j = 1; j <= k; j++) {
          const qx = px + ((x - px) * j) / k, qy = py + ((y - py) * j) / k;
          if (!inside(qx, qy, 3)) { prev = -1; continue; }
          const n = node(qx, qy, l.w); if (nodes[n].line < 0) nodes[n].line = li;
          if (prev >= 0) link(prev, n);
          prev = n;
        }
      } else if (inside(x, y, 3)) { prev = node(x, y, l.w); if (nodes[prev].line < 0) nodes[prev].line = li; }
    }
  });
  const near = (x, y, R = 24) => {
    const out = [];
    for (let gx = Math.floor((x - R) / C); gx <= Math.floor((x + R) / C); gx++) for (let gy = Math.floor((y - R) / C); gy <= Math.floor((y + R) / C); gy++) {
      for (const i of cell.get(`${gx}:${gy}`) || []) { const d = Math.hypot(nodes[i].x - x, nodes[i].y - y); if (d < R) out.push([i, d]); }
    }
    return out.sort((a, b) => a[1] - b[1]);
  };
  // Lane ends that stop on another lane without sharing a point: join them.
  for (let i = 0; i < nodes.length; i++) {
    if (nodes[i].e.length > 1) continue;
    const m = near(nodes[i].x, nodes[i].y, 7).find(([j]) => j !== i && nodes[j].line !== nodes[i].line);
    if (m) link(i, m[0]);
  }
  // Keep the largest connected web; scraps cut off by the wall or the edge are left out.
  const comp = new Int32Array(nodes.length).fill(-1); let best = -1, bestN = 0;
  for (let s = 0; s < nodes.length; s++) {
    if (comp[s] >= 0) continue;
    const st = [s]; comp[s] = s; let n = 0;
    while (st.length) { const a = st.pop(); n++; for (const [b] of nodes[a].e) if (comp[b] < 0) { comp[b] = s; st.push(b); } }
    if (n > bestN) { bestN = n; best = s; }
  }
  for (let i = 0; i < nodes.length; i++) nodes[i].ok = comp[i] === best;
  const nearOk = (x, y, R) => near(x, y, R).filter(([i]) => nodes[i].ok);
  // Shortest way along the lanes (A*), kept for reuse.
  const cache = new Map();
  function route(s, t) {
    if (s === t) return [s];
    const key = s < t ? `${s}:${t}` : `${t}:${s}`;
    if (cache.has(key)) { const r = cache.get(key); return r && (r[0] === s ? r : r.slice().reverse()); }
    const g = new Map([[s, 0]]), from = new Map(), open = [[Math.hypot(nodes[s].x - nodes[t].x, nodes[s].y - nodes[t].y), s]], done = new Set();
    // A binary heap on the estimate.
    const push = (it) => { open.push(it); let i = open.length - 1; while (i > 0) { const pa = (i - 1) >> 1; if (open[pa][0] <= open[i][0]) break; [open[pa], open[i]] = [open[i], open[pa]]; i = pa; } };
    const pop = () => { const top = open[0], last = open.pop(); if (open.length) { open[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, rr = l + 1; let m = i; if (l < open.length && open[l][0] < open[m][0]) m = l; if (rr < open.length && open[rr][0] < open[m][0]) m = rr; if (m === i) break; [open[m], open[i]] = [open[i], open[m]]; i = m; } } return top; };
    let found = false, guard = 0;
    while (open.length && guard++ < 20000) {
      const [, a] = pop();
      if (a === t) { found = true; break; }
      if (done.has(a)) continue; done.add(a);
      for (const [b, L] of nodes[a].e) {
        const ng = g.get(a) + L;
        if (ng < (g.get(b) ?? 1e9)) { g.set(b, ng); from.set(b, a); push([ng + Math.hypot(nodes[b].x - nodes[t].x, nodes[b].y - nodes[t].y), b]); }
      }
    }
    let r = null;
    if (found) { r = [t]; while (r[r.length - 1] !== s) r.push(from.get(r[r.length - 1])); r.reverse(); }
    if (cache.size > 4000) cache.clear();
    cache.set(key, r);
    return r;
  }
  return { nodes, near: nearOk, route };
}

// ---- time of day: how many are out, and what they are about ----
const OUT = { dawn: 0.4, day: 0.9, golden: 0.72, dusk: 0.3, night: 0.03 };
const RAIN = { clear: 1, overcast: 0.85, mist: 0.7, rain: 0.22, storm: 0.1 };

/// town: the built town. Returns { group, frame(camera, dt, sky), refresh(), settle(sky), stats }.
export function buildFolk(town, { phone = false } = {}) {
  const group = new THREE.Group();
  const POP = phone ? 420 : 1300, DRAW = phone ? 50 : 120, FAR = phone ? 150 : 230;
  const r = rnd(7717);
  const hAt = town.hAt, inside = (x, y, m) => (town.inside ? town.inside(x, y, m) : true);
  const lanes = laneGraph(town.scene.lines || [], inside);
  const N = lanes.nodes;
  const stats = { people: 0, homes: 0, places: 0, nodes: N.length, drawn: 0 };

  // Where an object stands now (it may have been moved, turned, resized).
  const movedPt = (o, [px, py]) => {
    const e = o.edit || {}; if (!o.edit) return [px, py];
    const c = Math.cos(e.rot || 0), s = Math.sin(e.rot || 0), k = e.s ?? 1, dx = px - o.x, dy = py - o.y;
    return [o.x + (e.dx || 0) + k * (c * dx - s * dy), o.y + (e.dy || 0) + k * (s * dx + c * dy)];
  };
  const centre = (o) => movedPt(o, [o.x, o.y]);
  const gone = (o) => !o || o.edit?.del;
  const blocked = (x, y) => town.onBuilding(x, y) || !inside(x, y, 2);

  /// A door on a building: the point of its outline nearest a lane it can walk to unhindered,
  /// with that lane's node. null when no lane is near.
  function doorOf(o, maxR = 45) {
    const ring = o.rings?.[0]; if (!ring) return null;
    const rg = o.edit ? ring.map((p) => movedPt(o, p)) : ring;
    const [cx, cy] = centre(o);
    const cands = lanes.near(cx, cy, maxR).slice(0, 8);
    for (const [ni] of cands) {
      const n = N[ni];
      let best = null, bd = 1e9;
      for (let i = 0; i < rg.length - 1; i++) {
        const [ax, ay] = rg[i], [bx, by] = rg[i + 1], vx = bx - ax, vy = by - ay, L = vx * vx + vy * vy || 1;
        const t = Math.max(0.2, Math.min(0.8, ((n.x - ax) * vx + (n.y - ay) * vy) / L)), px = ax + vx * t, py = ay + vy * t, d = Math.hypot(n.x - px, n.y - py);
        if (d < bd) { bd = d; best = [px, py]; }
      }
      if (!best) continue;
      const ox = best[0] - cx, oy = best[1] - cy, ol = Math.hypot(ox, oy) || 1, door = [best[0] + (ox / ol) * 0.7, best[1] + (oy / ol) * 0.7];
      let clear = true;
      const L = Math.hypot(n.x - door[0], n.y - door[1]);
      for (let d = 1.4; d < L; d += 1) { const x = door[0] + ((n.x - door[0]) * d) / L, y = door[1] + ((n.y - door[1]) * d) / L; if (blocked(x, y)) { clear = false; break; } }
      if (clear) return { x: door[0], y: door[1], node: ni };
    }
    return null;
  }
  /// A spot to stand at (x, y) and the lane node to reach it from.
  function spotAt(x, y, maxR = 40) {
    for (const [ni] of lanes.near(x, y, maxR).slice(0, 6)) {
      const n = N[ni], L = Math.hypot(n.x - x, n.y - y);
      let clear = true;
      for (let d = 1; d < L - 0.5; d += 1) { const px = x + ((n.x - x) * d) / L, py = y + ((n.y - y) * d) / L; if (blocked(px, py)) { clear = false; break; } }
      if (clear) return { x, y, node: ni };
    }
    return null;
  }

  // ---- homes and places ----
  const DWELL = { cottage: 2, townhouse: 2, manor: 3, tavern: 2, smithy: 1, mill: 1, hall: 1 };
  let homes = [], places = [];
  function survey() {
    homes = []; places = [];
    for (const o of town.objects) {
      if (gone(o) || !o.rings) continue;
      const k = o.type;
      if (DWELL[k]) { const d = doorOf(o); if (d) homes.push({ o, door: d, n: DWELL[k] }); }
      if (k === "well") { const [cx, cy] = centre(o); for (const a of [0, 2.1, 4.2]) { const s = spotAt(cx + Math.cos(a) * 1.9, cy + Math.sin(a) * 1.9); if (s) places.push({ kind: "well", o, ...s, act: 3, after: "bucket", face: [cx, cy], w: 5, dur: [8, 16] }); } }
      else if (k === "market") {
        const [cx, cy] = centre(o), rr = (o.r || 8);
        for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU + 0.3, d = rr * (0.45 + 0.5 * ((i * 0.618) % 1)); const s = spotAt(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 50); if (s && !town.onBuilding(s.x, s.y)) places.push({ kind: "market", o, ...s, act: 1, after: "basket", face: [cx, cy], w: 7, dur: [20, 60] }); }
      } else if (k === "church" || k === "tavern") { const d = doorOf(o, 60); if (d) places.push({ kind: k, o, ...d, enter: true, w: k === "church" ? 3 : 2.5, dur: [30, 120] }); }
      else if (k === "smithy") {
        const f = (town.glows || []).find((g) => g.owner === o.id && g.kind === "forge");
        if (f) { const [cx, cy] = centre(o), [fx, fy] = movedPt(o, [f.x, f.y]), dx = fx - cx, dy = fy - cy, l = Math.hypot(dx, dy) || 1; const s = spotAt(fx + (dx / l) * 1.3, fy + (dy / l) * 1.3, 30); if (s) places.push({ kind: "forge", o, ...s, act: 3, after: "tool", face: [fx, fy], w: 0, own: o, dur: [40, 120] }); }
      }
    }
    for (const p of town.plots || []) {
      for (let i = 0; i < 2; i++) { const x = p.c[0] + p.u[0] * (r() - 0.5) * p.a * 1.4, y = p.c[1] + p.u[1] * (r() - 0.5) * p.a * 1.4; const s = spotAt(x, y, 40); if (s) places.push({ kind: "plot", ...s, act: 2, carry: "tool", after: "basket", face: [x + p.u[0], y + p.u[1]], w: 3, dur: [30, 90] }); }
    }
    for (const o of town.objects) {
      if (o.type !== "prop" || gone(o)) continue;
      const job = { woodpile: [2, "tool", "sack", 2], haystack: [2, "tool", null, 1.5], coop: [3, "basket", "basket", 1.5], trough: [1, "bucket", null, 1], washing: [3, "basket", "basket", 1.5], cart: [1, null, "sack", 1], butts: [1, "bucket", "bucket", 0.6], veg: [2, "tool", "basket", 1.5] }[o.kind];
      if (!job || (o.kind === "veg" && r() < 0.6)) continue;
      const [cx, cy] = centre(o), a = r() * TAU, s = spotAt(cx + Math.cos(a) * 1.4, cy + Math.sin(a) * 1.4, 35);
      if (s && !town.onBuilding(s.x, s.y)) places.push({ kind: o.kind, o, ...s, act: job[0], carry: job[1], after: job[2], face: [cx, cy], w: job[3], dur: [15, 50] });
    }
    // Corners where neighbours stop to talk: lane points with houses about.
    const ok = N.map((n, i) => i).filter((i) => N[i].ok && N[i].e.length > 2);
    for (let k = 0; k < Math.min(ok.length, 140); k++) { const n = N[ok[Math.floor(r() * ok.length)]]; places.push({ kind: "chat", x: n.x + (r() - 0.5) * n.w * 0.6, y: n.y + (r() - 0.5) * n.w * 0.6, node: ok[0] === undefined ? 0 : N.indexOf(n), act: 1, w: 2.5, dur: [15, 45] }); }
    // Travellers come in at the gates.
    for (const g of town.wall?.gates || []) { const s = spotAt(g.x, g.y, 40); if (s) homes.push({ gate: true, door: s, n: phone ? 2 : 4 }); }
    stats.homes = homes.length; stats.places = places.length;
  }
  survey();

  // ---- the people ----
  const people = [];
  function populate() {
    people.length = 0;
    const weights = homes.map((h) => h.n), total = weights.reduce((a, b) => a + b, 0) || 1;
    const order = homes.map((h, i) => [i, r()]).sort((a, b) => a[1] - b[1]).map(([i]) => i);
    for (const hi of order) {
      const h = homes[hi];
      for (let k = 0; k < h.n && people.length < POP; k++) {
        const woman = r() < 0.5, old = r() < 0.15, child = !old && r() < 0.12;
        let flags = 0;
        if (woman) flags |= 1;
        if (r() < (woman ? 0.25 : 0.4)) flags |= 2;
        if (r() < 0.18 || h.gate) flags |= 4;
        if (r() < (woman ? 0.55 : 0.15) || h.o?.type === "smithy") flags |= 8;
        if (!woman && r() < 0.12) flags |= 1;   // a monk's or a burgher's long gown
        people.push({
          home: h, flags, carry: 0, girth: 0.85 + r() * 0.35 + (old ? 0.05 : 0), skin: Math.floor(r() * 5), height: child ? 0.62 + r() * 0.1 : (woman ? 0.92 : 0.98) + r() * 0.08 - (old ? 0.03 : 0),
          c1: CLOTH[Math.floor(r() * CLOTH.length)], c2: SECOND[Math.floor(r() * SECOND.length)], keen: r(), speed: (old ? 0.85 : child ? 1.35 : 1.15) + r() * 0.3,
          smith: h.o?.type === "smithy" && k === 0, state: "in", t: r() * 20, x: h.door.x, y: h.door.y, path: null, seg: 0, act: 0, face: 0, phase: r() * 50, job: null,
        });
      }
      if (people.length >= POP) break;
    }
    stats.people = people.length;
    void total;
  }
  populate();

  let sky = { time: "golden", weather: "clear" };
  const outFrac = () => (OUT[sky.time] ?? 0.7) * (RAIN[sky.weather] ?? 1);
  const wantsOut = (p) => p.keen < outFrac() || (sky.time === "night" && p.keen > 0.985);
  const busy = new Map();
  function choose(p) {
    if (p.home.gate) { const l = places.filter((q) => q.kind === "market" || q.kind === "tavern" || q.kind === "well"); return l.length ? l[Math.floor(r() * l.length)] : null; }
    if (p.smith && r() < 0.8) { const f = places.find((q) => q.kind === "forge" && q.own === p.home.o); if (f) return f; }
    const midday = sky.time === "day", w = places.map((q) => {
      if (q.kind === "forge") return 0;
      const d = Math.hypot(q.x - p.home.door.x, q.y - p.home.door.y);
      let k = q.w * Math.exp(-d / (q.kind === "market" || q.kind === "church" ? 260 : 90));
      if (q.kind === "market") k *= midday ? 2.2 : sky.time === "dawn" ? 0.5 : 1;
      if (q.kind === "church") k *= sky.time === "dawn" || sky.time === "dusk" ? 3 : 0.6;
      if (q.kind === "tavern") k *= sky.time === "dusk" || sky.time === "night" ? 4 : 0.5;
      if (sky.weather === "rain" || sky.weather === "storm") k *= q.enter ? 2 : 0.4;
      const cap = q.kind === "market" ? 8 : q.kind === "well" || q.kind === "chat" ? 3 : q.enter ? 40 : 1;
      if ((busy.get(q) || 0) >= cap) return 0;
      k /= 1 + (busy.get(q) || 0) * 1.5;
      return k;
    });
    // Sometimes a neighbour's door instead.
    if (r() < 0.12 && homes.length > 1) { const h = homes[Math.floor(r() * homes.length)]; if (!h.gate && h !== p.home && Math.hypot(h.door.x - p.home.door.x, h.door.y - p.home.door.y) < 220) return { kind: "visit", x: h.door.x, y: h.door.y, node: h.door.node, enter: true, dur: [20, 80] }; }
    const sum = w.reduce((a, b) => a + b, 0); if (!sum) return null;
    let v = r() * sum; for (let i = 0; i < w.length; i++) { v -= w[i]; if (v <= 0) return places[i]; }
    return places[places.length - 1];
  }
  /// The way from (x, y) at node a to a place: door, lanes, spot. Lanes are walked a little to
  /// one side, each person keeping to their own side.
  function pathTo(p, from, to) {
    const ids = lanes.route(from.node, to.node);
    if (!ids) return null;
    const side = ((p.phase * 7.3) % 1 - 0.5) * 1.3, pts = [[from.x, from.y]];
    for (let i = 0; i < ids.length; i++) {
      const n = N[ids[i]], a = N[ids[Math.max(0, i - 1)]], b = N[ids[Math.min(ids.length - 1, i + 1)]];
      let dx = b.x - a.x, dy = b.y - a.y; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
      const off = side * Math.min(n.w, 7) * 0.45;
      pts.push([n.x - dy * off, n.y + dx * off]);
    }
    pts.push([to.x, to.y]);
    return pts;
  }
  const start = (p, job) => {
    const from = p.state === "in" || p.state === "inside" ? p.home.door : p.at;
    const path = pathTo(p, from, job.kind === "home" ? p.home.door : job);
    if (!path) return false;
    p.path = path; p.seg = 0; p.x = path[0][0]; p.y = path[0][1]; p.state = "walk"; p.job = job; p.act = 0;
    p.carry = CARRY[job.carry] || (job.kind === "home" ? p.carry : 0);
    if ((sky.time === "night" || sky.time === "dusk") && !p.carry) p.carry = CARRY.lantern;
    if (job.kind === "home" && p.prev?.after && r() < 0.8) p.carry = CARRY[p.prev.after];
    if (p.carry === 0 && r() < 0.15) p.carry = r() < 0.5 ? CARRY.sack : CARRY.staff;
    if (job !== p.home && job.kind !== "home") busy.set(job, (busy.get(job) || 0) + 1);
    return true;
  };
  const free = (p) => { if (p.job && p.job.kind !== "home") busy.set(p.job, Math.max(0, (busy.get(p.job) || 0) - 1)); };
  function arrive(p) {
    const j = p.job;
    if (j.kind === "home") { p.state = "in"; p.t = 20 + r() * 60; p.carry = 0; return; }
    if (j.enter) { p.state = "inside"; p.t = j.dur[0] + r() * (j.dur[1] - j.dur[0]); p.at = j; return; }
    p.state = "work"; p.t = j.dur[0] + r() * (j.dur[1] - j.dur[0]); p.act = j.act ?? 1; p.at = j;
    // Not on the very spot of whoever else is there.
    const spread = j.kind === "market" ? 2.2 : 0.9, n = busy.get(j) || 1;
    for (let k = 0; k < 6; k++) { const a = r() * TAU, d = spread * (0.4 + 0.6 * r()) * Math.min(2, n * 0.7); const x = j.x + Math.cos(a) * d, y = j.y + Math.sin(a) * d; if (!blocked(x, y)) { p.x = x; p.y = y; break; } }
    if (j.face) p.face = Math.atan2(j.face[0] - p.x, -(j.face[1] - p.y));
    if (p.act === 1 && j.kind !== "market") p.carry = p.carry === CARRY.tool ? 0 : p.carry;
    // Neighbours who meet at a corner (or a stall) turn to talk to each other.
    if (j.kind === "chat" || j.kind === "market" || j.kind === "well") {
      let best = null, bd = 4;
      for (const q of people) if (q !== p && q.state === "work" && q.at === j) { const d = Math.hypot(q.x - p.x, q.y - p.y); if (d < bd) { bd = d; best = q; } }
      if (best && (j.kind === "chat" || r() < 0.5)) { faceEach(p, best); if (best.act !== 1 && j.kind === "chat") best.act = 1; }
    }
  }
  function faceEach(a, b) {
    // Not nose to nose: a step apart.
    const d = Math.hypot(b.x - a.x, b.y - a.y);
    if (d < 0.9 && d > 0.01) { const k = (0.95 - d) / 2 / d, dx = (a.x - b.x) * k, dy = (a.y - b.y) * k; if (!blocked(a.x + dx, a.y + dy)) { a.x += dx; a.y += dy; } }
    a.face = Math.atan2(b.x - a.x, -(b.y - a.y)); b.face = Math.atan2(a.x - b.x, -(a.y - b.y));
  }
  /// Two walking past each other sometimes stop for a word, then go on their ways.
  function meet(a, b, dur) {
    a.talk = b.talk = dur; a.met = b.met = 40 + r() * 60;
    faceEach(a, b);
  }
  function goHome(p) { free(p); p.prev = p.job; if (!start(p, { kind: "home" })) { p.state = "in"; p.t = 30; } }
  function step(p, dt) {
    if (p.home.o && gone(p.home.o)) { p.state = "gone"; return; }
    if (p.state === "gone") return;
    if (p.state === "in") {
      p.t -= dt;
      if (p.t > 0) return;
      if (!wantsOut(p)) { p.t = 10 + r() * 30; return; }
      const j = choose(p);
      if (!j || !start(p, j)) p.t = 20 + r() * 30;
      return;
    }
    if (p.state === "inside" || p.state === "work") {
      if (p.job?.o && gone(p.job.o)) { goHome(p); return; }
      p.t -= dt;
      if (p.t <= 0) { if (p.state === "inside") { p.x = p.at.x; p.y = p.at.y; } if (!wantsOut(p) || r() < 0.6) goHome(p); else { free(p); p.prev = p.job; const j = choose(p); if (!j || !start(p, j)) goHome(p); } }
      return;
    }
    // Walking (or stopped on the way for a word).
    if (p.met > 0) p.met -= dt;
    if (p.talk > 0) { p.talk -= dt; return; }
    const sp = p.speed * (sky.weather === "rain" || sky.weather === "storm" ? 1.25 : 1) * (p.carry === CARRY.bucket || p.carry === CARRY.sack ? 0.85 : 1);
    let move = sp * dt;
    while (move > 0 && p.path) {
      const [tx, ty] = p.path[p.seg + 1] || p.path[p.seg];
      const dx = tx - p.x, dy = ty - p.y, d = Math.hypot(dx, dy);
      if (d <= move) { p.x = tx; p.y = ty; move -= d; p.seg++; if (p.seg >= p.path.length - 1) { p.path = null; arrive(p); break; } }
      else { p.x += (dx / d) * move; p.y += (dy / d) * move; const f = Math.atan2(dx, -dy); let df = f - p.face; df -= Math.round(df / TAU) * TAU; p.face += df * Math.min(1, dt * 8); move = 0; }
    }
    // Keep out of anything built or moved where the lanes used to run.
    for (const b of blockers) {
      const dx = p.x - b[0], dy = p.y - b[1], d = Math.hypot(dx, dy);
      if (d < b[2] && d > 0.01) { p.x = b[0] + (dx / d) * b[2]; p.y = b[1] + (dy / d) * b[2]; }
    }
  }
  let blockers = [];
  function findBlockers() {
    blockers = town.objects.filter((o) => o.rings && !gone(o) && (o.added || (o.edit && (o.edit.dx || o.edit.dy || (o.edit.s ?? 1) > 1.05)))).map((o) => { const [x, y] = centre(o); return [x, y, (o.r || 4) * (o.edit?.s ?? 1) * 0.8 + 0.6]; });
  }
  findBlockers();

  /// Put everyone where they would be at this time of day, at once (a new town, a picture).
  function settle(next) {
    if (next) sky = { ...sky, ...next };
    busy.clear();
    for (const p of people) {
      p.carry = 0; p.state = "in"; p.t = r() * 40; p.talk = 0; p.met = 0;
      if (gone(p.home.o)) { p.state = "gone"; continue; }
      if (!wantsOut(p)) continue;
      const j = choose(p); if (!j) continue;
      if (!start(p, j)) continue;
      const u = r();
      if (u < 0.45 || !p.path) {   // already there, busy at it
        const last = p.path[p.path.length - 1]; p.x = last[0]; p.y = last[1]; p.path = null; arrive(p);
        if (p.state === "inside") { p.t *= r(); }
        else if (p.state === "in") continue;
        p.t *= 0.3 + r() * 0.7;
      } else {                      // somewhere on the way, out or back
        if (u > 0.8) { const keep = p.job; p.state = "work"; p.at = keep; p.x = keep.x; p.y = keep.y; goHome(p); }
        if (!p.path) continue;
        const k = 1 + Math.floor(r() * (p.path.length - 2)); p.seg = Math.min(k, p.path.length - 2); const [ax, ay] = p.path[p.seg], [bx, by] = p.path[p.seg + 1], f = r();
        p.x = ax + (bx - ax) * f; p.y = ay + (by - ay) * f; p.face = Math.atan2(bx - ax, -(by - ay));
      }
    }
    pairUp();
  }
  settle();
  /// After settling: some walkers near each other are caught mid-conversation.
  function pairUp() {
    const w = people.filter((p) => p.state === "walk" && p.path);
    for (let i = 0; i < w.length; i++) {
      const a = w[i]; if (a.talk > 0) continue;
      for (let j = i + 1; j < w.length; j++) {
        const b = w[j]; if (b.talk > 0) continue;
        if (Math.abs(a.x - b.x) < 6 && Math.abs(a.y - b.y) < 6 && r() < 0.5) {
          // b steps up beside a.
          const ang = r() * TAU, x = a.x + Math.cos(ang) * 1.0, y = a.y + Math.sin(ang) * 1.0;
          if (blocked(x, y)) continue;
          b.x = x; b.y = y; meet(a, b, 8 + r() * 20); break;
        }
      }
    }
  }

  // ---- drawing ----
  const geo = figureGeometry();
  const iC1 = new THREE.InstancedBufferAttribute(new Float32Array(DRAW * 3), 3), iC2 = new THREE.InstancedBufferAttribute(new Float32Array(DRAW * 3), 3);
  const iLook = new THREE.InstancedBufferAttribute(new Float32Array(DRAW * 4), 4), iAct = new THREE.InstancedBufferAttribute(new Float32Array(DRAW * 4), 4);
  for (const a of [iC1, iC2, iLook, iAct]) a.setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute("iC1", iC1); geo.setAttribute("iC2", iC2); geo.setAttribute("iLook", iLook); geo.setAttribute("iAct", iAct);
  const U = town.U;
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.92, side: THREE.DoubleSide });
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = U.uTime; sh.uniforms.uNight = U.uNight;
    sh.uniforms.uSkin = { value: SKIN }; sh.uniforms.uHair = { value: HAIR }; sh.uniforms.uFixed = { value: FIXED };
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\n" + folkVS)
      .replace("#include <beginnormal_vertex>", folkBegin).replace("#include <begin_vertex>", "");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vFolkC; varying float vLamp; varying vec3 vFolkL; varying vec3 vFolkK; uniform float uNight;")
      .replace("#include <color_fragment>", FOLK_FRAG)
      .replace("#include <emissivemap_fragment>", FOLK_RIM);
  };
  mat.customProgramCacheKey = () => "folk";
  const mesh = new THREE.InstancedMesh(geo, mat, DRAW);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.count = 0; mesh.frustumCulled = false; mesh.receiveShadow = true; mesh.castShadow = false;
  group.add(mesh);
  // Soft shadows at their feet, sharing the figures' placement.
  const sgeo = new THREE.PlaneGeometry(1.1, 1.1).rotateX(-Math.PI / 2).translate(0, 0.06, 0.08);
  const smat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4,
    uniforms: { uNight: U.uNight },
    vertexShader: "varying vec2 vU; void main() { vU = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }",
    fragmentShader: "uniform float uNight; varying vec2 vU; void main() { float r = dot(vU, vU); if (r > 1.0) discard; gl_FragColor = vec4(0.02, 0.015, 0.01, (1.0 - r) * (1.0 - r) * 0.42 * (1.0 - uNight * 0.6)); }",
  });
  const shadow = new THREE.InstancedMesh(sgeo, smat, DRAW);
  shadow.instanceMatrix = mesh.instanceMatrix; shadow.count = 0; shadow.frustumCulled = false; shadow.renderOrder = 2;
  group.add(shadow);

  const dummy = new THREE.Object3D(), order = [];
  function frame(camera, dt, nextSky) {
    if (nextSky && (nextSky.time !== sky.time || nextSky.weather !== sky.weather)) sky = { ...nextSky };
    dt = Math.min(dt, 0.25);
    for (const p of people) step(p, dt);
    const cx = camera.position.x, cz = camera.position.z, cy = camera.position.y;
    const far = FAR * (camera.fov > 40 ? 1 : 1.2);
    order.length = 0;
    for (let i = 0; i < people.length; i++) {
      const p = people[i];
      if (p.state !== "walk" && p.state !== "work") continue;
      const z = hAt(p.x, p.y), d = Math.hypot(p.x - cx, -p.y - cz, z - cy);
      if (d < far) order.push([d, i, z]);
    }
    order.sort((a, b) => a[0] - b[0]);
    const n = Math.min(DRAW, order.length);
    // Those near enough to see: two walkers passing close may stop and face each other.
    for (let a = 0; a < n; a++) {
      const p = people[order[a][1]];
      if (p.state !== "walk" || p.talk > 0 || p.met > 0) continue;
      for (let b = a + 1; b < n; b++) {
        const q = people[order[b][1]];
        if (q.state !== "walk" || q.talk > 0 || q.met > 0) continue;
        if (Math.abs(p.x - q.x) < 1.5 && Math.abs(p.y - q.y) < 1.5) { if (r() < 0.3) meet(p, q, 5 + r() * 9); else p.met = q.met = 20; break; }
      }
    }
    for (let k = 0; k < n; k++) {
      const [, i, z] = order[k], p = people[i];
      dummy.position.set(p.x, z, -p.y); dummy.rotation.set(0, p.face, 0); dummy.scale.setScalar(p.height * 1.1); dummy.updateMatrix();
      mesh.setMatrixAt(k, dummy.matrix);
      iC1.setXYZ(k, p.c1.r, p.c1.g, p.c1.b); iC2.setXYZ(k, p.c2.r, p.c2.g, p.c2.b);
      const hood = sky.weather === "rain" || sky.weather === "storm" ? 2 : 0;
      iLook.setXYZW(k, p.flags | hood, p.carry, p.girth, p.skin);
      const walking = p.state === "walk" && !(p.talk > 0);
      iAct.setXYZW(k, walking ? 0 : p.talk > 0 ? 1 : p.act, p.phase, walking ? p.speed * 4.6 / p.height : p.act === 1 ? 1 : p.act === 2 ? 2.2 : 3.4, 0);
    }
    mesh.count = shadow.count = n;
    for (const a of [mesh.instanceMatrix, iC1, iC2, iLook, iAct]) a.needsUpdate = true;
    stats.drawn = n;
  }

  return {
    group, stats, settle, frame, people,
    /// After an edit: homes and places follow their buildings; people of a torn-down house are
    /// gone at once; anything added becomes something to walk round.
    refresh() {
      const keepSky = sky;
      survey();
      findBlockers();
      const valid = new Set(places);
      for (const p of people) {
        if (p.home.o && gone(p.home.o)) { p.state = "gone"; continue; }
        if (p.home.o) { const h = homes.find((x) => x.o === p.home.o); if (h) p.home = h; }
        if (p.job && p.job.kind !== "home" && p.job.kind !== "visit" && !valid.has(p.job)) { if (p.state === "work" || p.state === "inside") goHome(p); }
      }
      sky = keepSky;
    },
  };
}
