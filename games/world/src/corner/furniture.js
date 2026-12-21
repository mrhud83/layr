// The furniture of the home (interior.js): each piece a recipe of simple parts with true
// proportions, in the medieval setting. A recipe gives its name, its catalogue group, its
// footprint (w across, d deep, h tall, metres; the front faces +y), how it stands ("floor"; "wall",
// hung at wallZ with its back to a wall; "top", small enough to stand on a table, a shelf or a
// chest as well as on the floor; "under", a rug, that others stand on), the height of its top if
// things may stand on it, what may be repainted (wood finish, cloth colour), and build(b, o): the
// parts, laid into the builder b (interior.js) in the piece's own frame (x across, y toward its
// front, z up from its foot). No THREE here, so the plan (interior-gen.js) and the tests read the
// same footprints the drawing uses.
//
// Materials: oak (the photographed oak, tinted by finish), iron, cloth (woven, coloured), clay
// (fired pots), straw, stone, flame (lit, unshaded).

export const WOOD = [["Oak", [0.8, 0.64, 0.47]], ["Dark oak", [0.44, 0.32, 0.23]], ["Ash", [0.96, 0.86, 0.7]], ["Red ochre", [0.66, 0.3, 0.2]], ["Green", [0.34, 0.44, 0.3]], ["Blue", [0.3, 0.37, 0.5]]];
export const CLOTH = [["Undyed", [0.84, 0.78, 0.66]], ["Madder", [0.62, 0.2, 0.15]], ["Woad", [0.22, 0.3, 0.5]], ["Weld", [0.8, 0.66, 0.26]], ["Green", [0.3, 0.44, 0.26]], ["Russet", [0.52, 0.32, 0.19]], ["Black", [0.15, 0.14, 0.13]]];
export const CATS = [["furniture", "Furniture"], ["storage", "Storage"], ["kitchen", "Kitchen"], ["bedroom", "Bedroom"], ["decor", "Decor"], ["light", "Light"]];

const IRON = [0.2, 0.19, 0.18], CLAY = [0.66, 0.4, 0.27], STRAW = [0.86, 0.72, 0.46];
const mix = (a, b, k) => a.map((v, i) => v * (1 - k) + b[i] * k);
const wood = (o, k = 1) => (WOOD[o.fin ?? 0] || WOOD[0])[1].map((v) => v * k);
const cloth = (o, dflt = 0, k = 1) => (CLOTH[o.col ?? dflt] || CLOTH[0])[1].map((v) => v * k);

/// Four legs under a top: square posts set in from the edges.
function legs(b, o, w, d, h, s = 0.035, inset = 0.06, k = 0.92) {
  for (const x of [-1, 1]) for (const y of [-1, 1]) b.box("oak", x * (w / 2 - inset), y * (d / 2 - inset), h / 2, s, s, h / 2, wood(o, k));
}

export const RECIPES = {
  // ---- furniture ----
  table: { name: "Trestle table", cat: "furniture", w: 1.8, d: 0.8, h: 0.76, mount: "floor", top: 0.76, paint: ["wood"],
    build(b, o) {
      b.box("oak", 0, 0, 0.735, 0.9, 0.4, 0.025, wood(o));                                   // the board
      for (const x of [-0.62, 0.62]) {                                                       // two trestles
        b.box("oak", x, 0, 0.36, 0.035, 0.3, 0.33, wood(o, 0.86));
        b.box("oak", x, 0, 0.04, 0.05, 0.36, 0.04, wood(o, 0.8));                            // feet
        b.box("oak", x, 0, 0.69, 0.05, 0.34, 0.025, wood(o, 0.8));                           // the bearer under the board
      }
      b.box("oak", 0, 0, 0.3, 0.62, 0.03, 0.04, wood(o, 0.8));                               // the stretcher, pegged through
      for (const x of [-0.68, 0.68]) b.box("oak", x, 0, 0.3, 0.03, 0.06, 0.02, wood(o, 0.7));
    } },
  bench: { name: "Bench", cat: "furniture", w: 1.5, d: 0.32, h: 0.46, mount: "floor", top: 0.46, paint: ["wood"],
    build(b, o) {
      b.box("oak", 0, 0, 0.44, 0.75, 0.16, 0.025, wood(o));
      for (const x of [-0.58, 0.58]) b.box("oak", x, 0, 0.21, 0.03, 0.14, 0.21, wood(o, 0.86));
      b.box("oak", 0, 0, 0.16, 0.56, 0.02, 0.04, wood(o, 0.8));
    } },
  stool: { name: "Stool", cat: "furniture", w: 0.38, d: 0.38, h: 0.46, mount: "floor", top: 0.46, paint: ["wood"],
    build(b, o) {
      b.cyl("oak", 0, 0, 0.42, 0.46, 0.18, 0.18, 10, wood(o));
      for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2 + 0.5; b.tilt("oak", [Math.cos(a) * 0.1, Math.sin(a) * 0.1, 0.21], [0.022, 0, 0], [0, 0.022, 0], [Math.cos(a) * 0.03, Math.sin(a) * 0.03, 0.21], wood(o, 0.85)); }
    } },
  chair: { name: "Chair", cat: "furniture", w: 0.5, d: 0.48, h: 1.05, mount: "floor", top: null, paint: ["wood", "cloth"],
    build(b, o) {
      b.box("oak", 0, 0.02, 0.45, 0.24, 0.22, 0.025, wood(o));
      for (const x of [-1, 1]) {
        b.box("oak", x * 0.21, 0.19, 0.22, 0.025, 0.025, 0.22, wood(o, 0.88));               // front legs
        b.box("oak", x * 0.21, -0.2, 0.52, 0.028, 0.028, 0.52, wood(o, 0.88));               // back posts, up to the top
        b.cyl("oak", x * 0.21, -0.2, 1.04, 1.08, 0.035, 0.0, 6, wood(o, 0.8));                 // turned finials
      }
      for (const z of [0.7, 0.86, 0.99]) b.box("oak", 0, -0.2, z, 0.2, 0.015, 0.035, wood(o, 0.9));   // back rails
      b.box("oak", 0, 0.19, 0.12, 0.2, 0.015, 0.02, wood(o, 0.8));
      b.box("cloth", 0, 0.02, 0.485, 0.2, 0.19, 0.018, cloth(o, 1));                         // a cushion
    } },
  smalltable: { name: "Side table", cat: "furniture", w: 0.8, d: 0.6, h: 0.74, mount: "floor", top: 0.74, paint: ["wood"],
    build(b, o) {
      b.box("oak", 0, 0, 0.72, 0.4, 0.3, 0.02, wood(o));
      b.box("oak", 0, 0, 0.66, 0.35, 0.25, 0.04, wood(o, 0.85));
      legs(b, o, 0.76, 0.56, 0.66, 0.03, 0.05);
      b.box("oak", 0, 0, 0.12, 0.33, 0.24, 0.012, wood(o, 0.8));                             // a low shelf
    } },
  settle: { name: "Settle", cat: "furniture", w: 1.4, d: 0.5, h: 1.2, mount: "floor", top: null, paint: ["wood", "cloth"],
    build(b, o) {
      b.box("oak", 0, 0.02, 0.44, 0.68, 0.22, 0.025, wood(o));
      b.box("oak", 0, -0.22, 0.62, 0.7, 0.03, 0.58, wood(o, 0.9));                           // high panelled back
      for (const x of [-0.35, 0, 0.35]) b.box("oak", x, -0.19, 0.78, 0.008, 0.008, 0.36, wood(o, 0.7));
      for (const x of [-1, 1]) b.box("oak", x * 0.68, 0, 0.36, 0.025, 0.24, 0.36, wood(o, 0.86));   // ends with arms
      b.box("oak", 0, 0.22, 0.22, 0.66, 0.02, 0.2, wood(o, 0.8));                            // chest front under the seat
      b.box("cloth", 0, 0.03, 0.48, 0.64, 0.2, 0.02, cloth(o, 2));
    } },

  // ---- storage ----
  cupboard: { name: "Cupboard", cat: "storage", w: 1.0, d: 0.5, h: 1.8, mount: "floor", top: 1.8, paint: ["wood"],
    build(b, o) {
      b.box("oak", 0, 0, 0.9, 0.5, 0.25, 0.9, wood(o, 0.9));
      b.box("oak", 0, 0, 1.78, 0.53, 0.27, 0.025, wood(o, 0.8));                             // cornice
      for (const x of [-0.24, 0.24]) {
        b.box("oak", x, 0.255, 0.95, 0.22, 0.012, 0.75, wood(o));                            // doors
        b.box("oak", x, 0.265, 0.95, 0.15, 0.008, 0.55, wood(o, 0.85));                      // their panels
        for (const z of [0.4, 1.5]) b.box("iron", x - Math.sign(x) * 0.18, 0.27, z, 0.06, 0.008, 0.015, IRON);   // strap hinges
      }
      b.box("iron", -0.04, 0.27, 0.98, 0.012, 0.01, 0.04, IRON); b.box("iron", 0.04, 0.27, 0.98, 0.012, 0.01, 0.04, IRON);
      b.box("oak", 0, 0.1, 0.05, 0.52, 0.18, 0.05, wood(o, 0.7));
    } },
  dresser: { name: "Dresser", cat: "storage", w: 1.4, d: 0.48, h: 1.95, mount: "floor", top: null, paint: ["wood"],
    build(b, o) {
      b.box("oak", 0, 0, 0.42, 0.7, 0.24, 0.42, wood(o, 0.9));                               // base
      b.box("oak", 0, 0.02, 0.86, 0.72, 0.26, 0.025, wood(o));                               // counter
      for (const x of [-0.46, 0, 0.46]) b.box("oak", x, 0.245, 0.5, 0.2, 0.01, 0.3, wood(o, 0.82));   // doors
      for (const x of [-0.46, 0, 0.46]) b.box("iron", x, 0.26, 0.62, 0.02, 0.01, 0.02, IRON);
      b.box("oak", 0, -0.2, 1.4, 0.7, 0.025, 0.53, wood(o, 0.75));                           // the rack's back
      for (const x of [-1, 1]) b.box("oak", x * 0.69, -0.1, 1.4, 0.02, 0.12, 0.53, wood(o, 0.9));
      b.box("oak", 0, -0.08, 1.93, 0.72, 0.14, 0.025, wood(o, 0.8));
      for (const z of [1.18, 1.52]) {
        b.box("oak", 0, -0.1, z, 0.68, 0.11, 0.012, wood(o));
        b.box("oak", 0, 0.0, z + 0.04, 0.68, 0.008, 0.012, wood(o, 0.8));                    // plate rail
        for (let k = 0; k < 5; k++) { const x = -0.52 + k * 0.26;                            // plates, leaning back
          b.tilt("clay", [x, -0.12, z + 0.13], [0.11, 0, 0], [0, 0.008, 0.0], [0, -0.03, 0.11], k % 2 ? [0.86, 0.82, 0.72] : [0.62, 0.42, 0.3]); }
      }
      for (let k = 0; k < 3; k++) b.cyl("clay", -0.4 + k * 0.4, 0.05, 0.875, 1.0, 0.06, 0.07, 8, CLAY);   // jugs on the counter
    } },
  chest: { name: "Chest", cat: "storage", w: 1.0, d: 0.52, h: 0.56, mount: "floor", top: 0.56, paint: ["wood"],
    build(b, o) {
      b.box("oak", 0, 0, 0.27, 0.5, 0.26, 0.24, wood(o, 0.9));
      b.box("oak", 0, 0, 0.535, 0.51, 0.27, 0.025, wood(o));
      for (const x of [-0.46, 0.46]) b.box("oak", x, 0, 0.03, 0.04, 0.26, 0.03, wood(o, 0.7));   // stiles to the floor
      for (const x of [-0.3, 0.3]) { b.box("iron", x, 0, 0.3, 0.03, 0.275, 0.26, IRON); }        // iron bands
      b.box("iron", 0, 0.27, 0.44, 0.05, 0.01, 0.06, IRON);                                   // hasp
    } },
  shelf: { name: "Wall shelf", cat: "storage", w: 1.0, d: 0.26, h: 0.3, mount: "wall", wallZ: 1.35, top: 0.3, paint: ["wood"],
    build(b, o) {
      b.box("oak", 0, 0, 0.285, 0.5, 0.13, 0.015, wood(o));
      for (const x of [-0.38, 0.38]) b.tilt("oak", [x, -0.04, 0.16], [0.015, 0, 0], [0, 0.07, -0.1], [0, 0.02, 0.03], wood(o, 0.8));   // brackets
      for (const x of [-0.38, 0.38]) b.box("oak", x, -0.12, 0.17, 0.02, 0.01, 0.12, wood(o, 0.75));
    } },
  barrel: { name: "Barrel", cat: "storage", w: 0.58, d: 0.58, h: 0.86, mount: "floor", top: 0.86, paint: ["wood"],
    build(b, o) {
      const c = wood(o, 0.92);
      b.cyl("oak", 0, 0, 0, 0.43, 0.25, 0.29, 14, c, false); b.cyl("oak", 0, 0, 0.43, 0.86, 0.29, 0.25, 14, c);
      for (const z of [0.1, 0.3, 0.56, 0.76]) { const r = 0.25 + 0.04 * Math.sin(Math.PI * z / 0.86) + 0.006; b.cyl("iron", 0, 0, z - 0.025, z + 0.025, r, r, 14, IRON, false); }
    } },
  sack: { name: "Sack", cat: "storage", w: 0.46, d: 0.38, h: 0.62, mount: "floor", top: null, paint: [],
    build(b, o) {
      b.ball("cloth", 0, 0, 0.27, 0.22, 0.18, 0.28, [0.72, 0.62, 0.46]);
      b.ball("cloth", 0.01, 0, 0.54, 0.1, 0.08, 0.08, [0.7, 0.6, 0.44]);
      b.cyl("straw", 0.01, 0, 0.5, 0.53, 0.06, 0.06, 6, [0.6, 0.5, 0.34]);
    } },
  crate: { name: "Crate", cat: "storage", w: 0.6, d: 0.5, h: 0.5, mount: "floor", top: 0.5, paint: ["wood"],
    build(b, o) {
      b.box("oak", 0, 0, 0.25, 0.29, 0.24, 0.24, wood(o, 0.85));
      for (const z of [0.06, 0.25, 0.44]) { b.box("oak", 0, 0.245, z, 0.3, 0.008, 0.04, wood(o)); b.box("oak", 0, -0.245, z, 0.3, 0.008, 0.04, wood(o)); }
      for (const x of [-1, 1]) for (const y of [-1, 1]) b.box("oak", x * 0.28, y * 0.23, 0.25, 0.025, 0.025, 0.25, wood(o, 0.75));
    } },
  basket: { name: "Basket", cat: "storage", w: 0.44, d: 0.34, h: 0.32, mount: "top", top: null, paint: [],
    build(b, o) {
      b.cyl("straw", 0, 0, 0, 0.2, 0.17, 0.2, 10, STRAW);
      b.ball("straw", 0, 0, 0.2, 0.2, 0.012, 0.11, mix(STRAW, [0.5, 0.4, 0.25], 0.3));          // handle
      b.ball("cloth", 0.03, 0, 0.19, 0.12, 0.1, 0.04, [0.82, 0.76, 0.64]);
    } },

  // ---- kitchen ----
  cauldron: { name: "Cauldron", cat: "kitchen", w: 0.5, d: 0.5, h: 0.48, mount: "floor", top: null, paint: [],
    build(b, o) {
      b.ball("iron", 0, 0, 0.26, 0.24, 0.24, 0.2, IRON);
      b.cyl("iron", 0, 0, 0.36, 0.42, 0.2, 0.21, 12, [0.15, 0.14, 0.13]);
      for (let k = 0; k < 3; k++) { const a = k * 2.094; b.box("iron", Math.cos(a) * 0.15, Math.sin(a) * 0.15, 0.06, 0.02, 0.02, 0.07, IRON); }
      b.ball("iron", 0, 0, 0.5, 0.2, 0.01, 0.12, IRON);                                       // bail
    } },
  pan: { name: "Pan", cat: "kitchen", w: 0.62, d: 0.3, h: 0.08, mount: "top", top: null, paint: [],
    build(b, o) {
      b.cyl("iron", -0.1, 0, 0, 0.06, 0.13, 0.15, 12, IRON);
      b.box("iron", 0.17, 0, 0.05, 0.14, 0.015, 0.01, IRON);
    } },
  pot: { name: "Pot", cat: "kitchen", w: 0.3, d: 0.3, h: 0.32, mount: "top", top: null, paint: [],
    build(b, o) {
      b.ball("clay", 0, 0, 0.15, 0.14, 0.14, 0.15, CLAY);
      b.cyl("clay", 0, 0, 0.24, 0.31, 0.08, 0.1, 10, mix(CLAY, [0.2, 0.15, 0.1], 0.2));
    } },
  jug: { name: "Jug", cat: "kitchen", w: 0.18, d: 0.18, h: 0.3, mount: "top", top: null, paint: [],
    build(b, o) {
      b.cyl("clay", 0, 0, 0, 0.12, 0.06, 0.08, 10, [0.72, 0.58, 0.32]);
      b.cyl("clay", 0, 0, 0.12, 0.24, 0.08, 0.045, 10, [0.72, 0.58, 0.32]);
      b.cyl("clay", 0, 0, 0.24, 0.3, 0.045, 0.06, 10, [0.66, 0.52, 0.3]);
      b.box("clay", 0.075, 0, 0.18, 0.012, 0.012, 0.06, [0.66, 0.52, 0.3]);
    } },
  plates: { name: "Plates", cat: "kitchen", w: 0.26, d: 0.26, h: 0.08, mount: "top", top: null, paint: [],
    build(b, o) { for (let k = 0; k < 5; k++) b.cyl(k % 2 ? "clay" : "oak", 0, 0, k * 0.015, k * 0.015 + 0.013, 0.1, 0.12, 12, k % 2 ? [0.86, 0.82, 0.72] : wood(o, 1.05)); } },
  bowl: { name: "Bowl", cat: "kitchen", w: 0.22, d: 0.22, h: 0.09, mount: "top", top: null, paint: [],
    build(b, o) { b.cyl("oak", 0, 0, 0, 0.09, 0.06, 0.11, 12, wood(o, 1.0)); b.ball("straw", 0, 0, 0.08, 0.08, 0.08, 0.025, [0.82, 0.62, 0.3]); } },
  loaf: { name: "Bread", cat: "kitchen", w: 0.26, d: 0.2, h: 0.12, mount: "top", top: null, paint: [],
    build(b) { b.ball("straw", 0, 0, 0.06, 0.12, 0.09, 0.06, [0.72, 0.48, 0.24]); b.ball("straw", 0.08, 0.04, 0.04, 0.05, 0.05, 0.04, [0.74, 0.5, 0.26]); } },
  logbasket: { name: "Log basket", cat: "kitchen", w: 0.6, d: 0.42, h: 0.5, mount: "floor", top: null, paint: [],
    build(b) {
      b.cyl("straw", 0, 0, 0, 0.28, 0.2, 0.25, 12, mix(STRAW, [0.4, 0.3, 0.2], 0.35));
      for (let k = 0; k < 5; k++) b.tilt("oak", [-0.12 + k * 0.06, (k % 2) * 0.06 - 0.03, 0.32], [0.04, 0, 0], [0, 0.04, 0], [0.02 * (k - 2), 0, 0.2], [0.5, 0.4, 0.3]);
    } },
  hanging: { name: "Herbs and pans", cat: "kitchen", w: 1.0, d: 0.16, h: 0.6, mount: "wall", wallZ: 1.35, top: null, paint: [],
    build(b, o) {
      b.box("oak", 0, -0.05, 0.55, 0.5, 0.03, 0.03, wood(o, 0.8));                            // the rail
      for (let k = 0; k < 4; k++) { const x = -0.36 + k * 0.24;
        b.box("iron", x, -0.02, 0.48, 0.006, 0.006, 0.06, IRON);
        if (k % 2) b.ball("straw", x, 0.0, 0.32, 0.06, 0.04, 0.13, k === 1 ? [0.44, 0.5, 0.26] : [0.6, 0.55, 0.3]);   // bunches of herbs
        else { b.cyl("iron", x, -0.01, 0.12, 0.16, 0.12, 0.12, 10, IRON); b.box("iron", x, -0.01, 0.31, 0.012, 0.01, 0.14, IRON); }   // a pan hung by its handle
      }
    } },

  // ---- bedroom ----
  bed: { name: "Bed", cat: "bedroom", w: 1.45, d: 2.05, h: 1.0, mount: "floor", top: null, paint: ["wood", "cloth"], back: true,
    build(b, o) {
      const W = 0.72, D = 1.02;
      for (const x of [-1, 1]) {
        b.box("oak", x * (W - 0.04), 0, 0.3, 0.04, D, 0.06, wood(o, 0.85));                   // side rails
        b.box("oak", x * (W - 0.04), -D + 0.05, 0.5, 0.05, 0.05, 0.5, wood(o, 0.85));          // head posts
        b.box("oak", x * (W - 0.04), D - 0.05, 0.3, 0.05, 0.05, 0.3, wood(o, 0.85));           // foot posts
      }
      b.box("oak", 0, -D + 0.05, 0.66, W - 0.06, 0.025, 0.3, wood(o));                        // headboard
      b.box("oak", 0, D - 0.05, 0.36, W - 0.06, 0.025, 0.16, wood(o, 0.9));                   // footboard
      b.box("straw", 0, 0.0, 0.44, W - 0.08, D - 0.08, 0.09, [0.82, 0.76, 0.6]);               // the straw tick
      b.box("cloth", 0, 0.22, 0.54, W - 0.06, D - 0.32, 0.03, cloth(o, 1));                    // the coverlet, over the edges
      for (const x of [-1, 1]) b.box("cloth", x * (W - 0.065), 0.22, 0.45, 0.012, D - 0.32, 0.1, cloth(o, 1, 0.9));
      b.box("cloth", 0, D - 0.11, 0.45, W - 0.06, 0.012, 0.1, cloth(o, 1, 0.9));
      b.ball("cloth", 0, -D + 0.32, 0.56, W - 0.2, 0.16, 0.07, [0.88, 0.84, 0.74]);             // bolster
    } },
  cot: { name: "Small bed", cat: "bedroom", w: 0.95, d: 1.95, h: 0.8, mount: "floor", top: null, paint: ["wood", "cloth"], back: true,
    build(b, o) {
      const W = 0.47, D = 0.97;
      for (const x of [-1, 1]) for (const y of [-1, 1]) b.box("oak", x * (W - 0.04), y * (D - 0.04), y < 0 ? 0.4 : 0.26, 0.04, 0.04, y < 0 ? 0.4 : 0.26, wood(o, 0.85));
      for (const x of [-1, 1]) b.box("oak", x * (W - 0.04), 0, 0.25, 0.03, D - 0.05, 0.05, wood(o, 0.85));
      b.box("oak", 0, -D + 0.04, 0.55, W - 0.06, 0.02, 0.2, wood(o));
      b.box("straw", 0, 0, 0.36, W - 0.07, D - 0.07, 0.07, [0.82, 0.76, 0.6]);
      b.box("cloth", 0, 0.18, 0.44, W - 0.05, D - 0.26, 0.025, cloth(o, 2));
      b.ball("cloth", 0, -D + 0.28, 0.46, W - 0.12, 0.13, 0.06, [0.88, 0.84, 0.74]);
    } },
  washstand: { name: "Washstand", cat: "bedroom", w: 0.62, d: 0.46, h: 0.95, mount: "floor", top: null, paint: ["wood"],
    build(b, o) {
      b.box("oak", 0, 0, 0.77, 0.31, 0.23, 0.02, wood(o));
      legs(b, o, 0.6, 0.44, 0.76, 0.025, 0.04);
      b.box("oak", 0, 0, 0.15, 0.27, 0.19, 0.012, wood(o, 0.8));
      b.box("oak", 0, -0.21, 0.88, 0.3, 0.015, 0.1, wood(o, 0.85));                          // splash back
      b.cyl("clay", -0.05, 0.02, 0.79, 0.86, 0.11, 0.17, 12, [0.84, 0.8, 0.7]);               // basin
      b.cyl("clay", 0.2, -0.06, 0.79, 0.93, 0.05, 0.04, 8, [0.84, 0.8, 0.7]);                 // ewer
      b.box("cloth", -0.31, 0.05, 0.62, 0.008, 0.12, 0.14, [0.9, 0.88, 0.8]);                 // a towel over the end
    } },
  clothes: { name: "Clothes pegs", cat: "bedroom", w: 0.9, d: 0.18, h: 0.75, mount: "wall", wallZ: 1.05, top: null, paint: ["wood", "cloth"],
    build(b, o) {
      b.box("oak", 0, -0.07, 0.68, 0.45, 0.02, 0.05, wood(o, 0.85));
      for (const x of [-0.3, 0, 0.3]) b.cyl("oak", x, -0.04, 0.66, 0.7, 0.015, 0.015, 6, wood(o, 0.7));
      b.tilt("cloth", [-0.3, -0.03, 0.34], [0.16, 0, 0], [0, 0.035, 0], [0.0, 0.01, 0.32], cloth(o, 5));   // a cloak
      b.ball("cloth", 0.3, -0.02, 0.48, 0.1, 0.05, 0.14, cloth(o, 0, 0.9));                    // a bag
    } },

  // ---- decor ----
  rug: { name: "Rug", cat: "decor", w: 2.0, d: 1.3, h: 0.02, mount: "under", top: null, paint: ["cloth"],
    build(b, o) {
      const c = cloth(o, 1);
      b.box("cloth", 0, 0, 0.008, 1.0, 0.65, 0.008, c);
      b.box("cloth", 0, 0, 0.0165, 0.86, 0.51, 0.0005, mix(c, [0.86, 0.76, 0.5], 0.45));     // a border band
      b.box("cloth", 0, 0, 0.0175, 0.8, 0.45, 0.0005, c);
      for (const x of [-1, 1]) for (let k = 0; k < 8; k++) b.box("cloth", x * 1.02, -0.56 + k * 0.16, 0.004, 0.025, 0.012, 0.004, [0.84, 0.78, 0.6]);   // fringe
    } },
  painting: { name: "Painted cloth", cat: "decor", w: 0.7, d: 0.06, h: 0.56, mount: "wall", wallZ: 1.35, top: null, paint: ["cloth"],
    build(b, o) {
      b.box("oak", 0, -0.01, 0.28, 0.35, 0.02, 0.28, [0.4, 0.3, 0.2]);
      b.box("cloth", 0, 0.012, 0.28, 0.31, 0.004, 0.24, mix(cloth(o, 3), [0.9, 0.84, 0.66], 0.35));
      b.ball("cloth", 0.04, 0.02, 0.3, 0.12, 0.003, 0.12, cloth(o, 3, 0.8));                  // a sun or a rose
      b.box("cloth", 0, 0.017, 0.12, 0.28, 0.003, 0.04, cloth(o, 4, 0.8));                    // a band of green
    } },
  banner: { name: "Hanging", cat: "decor", w: 1.0, d: 0.06, h: 1.5, mount: "wall", wallZ: 0.55, top: null, paint: ["cloth"],
    build(b, o) {
      b.cyl("oak", 0, -0.01, 1.45, 1.49, 0.02, 0.02, 6, [0.4, 0.3, 0.2]);
      b.box("oak", 0, -0.01, 1.47, 0.55, 0.018, 0.018, [0.4, 0.3, 0.2]);
      const c = cloth(o, 2);
      b.box("cloth", 0, 0.0, 0.75, 0.48, 0.008, 0.7, c);
      b.box("cloth", 0, 0.009, 0.75, 0.4, 0.002, 0.62, mix(c, [0.86, 0.74, 0.4], 0.5));
      b.box("cloth", 0, 0.012, 0.75, 0.34, 0.002, 0.56, c);
      b.ball("cloth", 0, 0.015, 0.9, 0.16, 0.002, 0.16, mix(c, [0.86, 0.74, 0.4], 0.6));      // a device in the field
      for (let k = 0; k < 5; k++) b.box("cloth", -0.4 + k * 0.2, 0.0, 0.03, 0.06, 0.006, 0.04, c);   // a dagged foot
    } },
  herbs: { name: "Potted herb", cat: "decor", w: 0.24, d: 0.24, h: 0.36, mount: "top", top: null, paint: [],
    build(b) {
      b.cyl("clay", 0, 0, 0, 0.14, 0.07, 0.1, 10, CLAY);
      for (let k = 0; k < 6; k++) { const a = k * 1.05; b.ball("straw", Math.cos(a) * 0.05, Math.sin(a) * 0.05, 0.22 + (k % 2) * 0.05, 0.06, 0.06, 0.09, k % 2 ? [0.32, 0.46, 0.22] : [0.4, 0.52, 0.26]); }
    } },
  books: { name: "Books", cat: "decor", w: 0.36, d: 0.26, h: 0.16, mount: "top", top: null, paint: [],
    build(b) {
      const C = [[0.42, 0.2, 0.14], [0.3, 0.24, 0.18], [0.24, 0.26, 0.3]];
      for (let k = 0; k < 3; k++) { b.box("cloth", 0.01 * k, 0, 0.025 + k * 0.05, 0.17 - 0.02 * k, 0.12 - 0.01 * k, 0.024, C[k]); b.box("straw", 0.01 * k + 0.004, 0.004, 0.025 + k * 0.05, 0.16 - 0.02 * k, 0.118 - 0.01 * k, 0.02, [0.88, 0.82, 0.68]); }
    } },
  bucket: { name: "Bucket", cat: "decor", w: 0.34, d: 0.34, h: 0.34, mount: "floor", top: null, paint: ["wood"],
    build(b, o) {
      b.cyl("oak", 0, 0, 0, 0.3, 0.13, 0.16, 12, wood(o, 0.9));
      for (const z of [0.05, 0.24]) { const r = 0.133 + z * 0.1 + 0.005; b.cyl("iron", 0, 0, z, z + 0.03, r, r, 12, IRON, false); }
      b.ball("iron", 0, 0, 0.3, 0.16, 0.008, 0.1, IRON);
    } },

  // ---- light ----
  candlestand: { name: "Candle stand", cat: "light", w: 0.36, d: 0.36, h: 1.3, mount: "floor", top: null, paint: [], light: [0, 0, 1.3],
    build(b) {
      for (let k = 0; k < 3; k++) { const a = k * 2.094; b.tilt("iron", [Math.cos(a) * 0.09, Math.sin(a) * 0.09, 0.06], [0.012, 0, 0], [0, 0.012, 0], [Math.cos(a) * 0.08, Math.sin(a) * 0.08, -0.06], IRON); }
      b.cyl("iron", 0, 0, 0.1, 1.16, 0.014, 0.014, 6, IRON);
      b.cyl("iron", 0, 0, 1.12, 1.16, 0.08, 0.06, 10, IRON);                                  // drip pan
      b.cyl("straw", 0, 0, 1.16, 1.28, 0.022, 0.022, 8, [0.95, 0.9, 0.78]);                    // the candle
      b.flame(0, 0, 1.3, 0.03);
    } },
  candle: { name: "Candle", cat: "light", w: 0.14, d: 0.14, h: 0.24, mount: "top", top: null, paint: [], light: [0, 0, 0.24],
    build(b) {
      b.cyl("iron", 0, 0, 0, 0.02, 0.06, 0.07, 10, [0.5, 0.42, 0.26]);
      b.cyl("iron", 0, 0, 0.02, 0.06, 0.02, 0.03, 8, [0.5, 0.42, 0.26]);
      b.cyl("straw", 0, 0, 0.06, 0.21, 0.018, 0.018, 8, [0.95, 0.9, 0.78]);
      b.box("iron", 0.06, 0, 0.03, 0.03, 0.008, 0.015, [0.5, 0.42, 0.26]);
      b.flame(0, 0, 0.235, 0.025);
    } },
  lantern: { name: "Lantern", cat: "light", w: 0.3, d: 0.36, h: 0.46, mount: "wall", wallZ: 1.55, top: null, paint: [], light: [0, 0.1, 0.18],
    build(b) {
      b.box("iron", 0, -0.17, 0.38, 0.04, 0.01, 0.06, IRON);                                  // wall plate
      b.box("iron", 0, -0.05, 0.42, 0.008, 0.12, 0.008, IRON);                                // bracket arm
      b.box("iron", 0, 0.08, 0.36, 0.006, 0.006, 0.05, IRON);
      b.cyl("iron", 0, 0.1, 0.27, 0.31, 0.02, 0.09, 8, IRON);                                 // cap
      for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) b.box("iron", x * 0.06, 0.1 + y * 0.06, 0.17, 0.006, 0.006, 0.1, IRON);
      b.box("glass", 0, 0.1, 0.17, 0.055, 0.055, 0.09, [1, 0.86, 0.6]);                       // horn panes, glowing
      b.box("iron", 0, 0.1, 0.07, 0.07, 0.07, 0.01, IRON);
      b.flame(0, 0.1, 0.17, 0.03);
    } },
  lamp: { name: "Table lantern", cat: "light", w: 0.2, d: 0.2, h: 0.36, mount: "top", top: null, paint: [], light: [0, 0, 0.16],
    build(b) {
      b.box("iron", 0, 0, 0.012, 0.08, 0.08, 0.012, IRON);
      for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) b.box("iron", x * 0.07, y * 0.07, 0.15, 0.006, 0.006, 0.13, IRON);
      b.box("glass", 0, 0, 0.15, 0.065, 0.065, 0.11, [1, 0.86, 0.6]);
      b.cyl("iron", 0, 0, 0.27, 0.32, 0.09, 0.02, 8, IRON);
      b.ball("iron", 0, 0, 0.35, 0.03, 0.006, 0.03, IRON);
      b.flame(0, 0, 0.15, 0.028);
    } },
};

/// The recipe for a kind (or null).
export const recipe = (k) => RECIPES[k] || null;
/// Kinds by catalogue group, in catalogue order.
export function catalogue() { return CATS.map(([id, name]) => ({ id, name, items: Object.entries(RECIPES).filter(([, r]) => r.cat === id).map(([kind, r]) => ({ kind, name: r.name })) })); }
