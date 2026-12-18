// One small symbol per kind of place. Each is a list of strokes and fills on a 24 unit square,
// so the same drawing serves the map pins (SVG) and the ground view (canvas).

const spiral = (() => { // an ammonite
  let d = "";
  for (let i = 0; i <= 60; i++) { const t = i / 60 * Math.PI * 4.6, r = 1 + 7.6 * i / 60; d += `${i ? "L" : "M"}${(12.6 + r * Math.cos(t)).toFixed(2)} ${(12.4 + r * Math.sin(t)).toFixed(2)}`; }
  return d;
})();

// ["f", path] = filled shape, ["s", path, width] = stroked line
const ICONS = {
  house: [["f", "M12 3.2 2.8 11.4h2.4V20h4.9v-5.200h3.800V20h4.900v-8.600h2.400z"]],
  church: [["f", "M11 1.800h2v2.200h2.100v2H13v2.300l5.200 4.200V20h-4.100v-3.600a2.100 2.100 0 0 0-4.200 0V20H5.800v-7.500L11 8.300V6H8.900V4H11z"]],
  grave: [["f", "M6.500 20.300V10a5.500 5.500 0 0 1 11 0v10.300H20V22H4v-1.700zM11.100 8.200v2.300H8.900v1.800h2.200v4.500h1.800v-4.500h2.200v-1.800h-2.200V8.200z"]],
  battle: [["s", "M4.500 3.500 16.500 15.500M19.500 3.500 7.500 15.500", 2.2], ["s", "M13.500 18.500l5-5M10.500 18.500l-5-5", 2.2], ["s", "M17 17l3 3M7 17l-3 3", 2.6]],
  monument: [["f", "M12 2l2.300 3.200 1.200 12.300h-7l1.200-12.300zM6.500 19h11v2.500h-11z"]],
  bridge: [["s", "M2.500 8.500h19", 2.4], ["s", "M4.500 18c0-4.200 3.200-7 7.500-7s7.500 2.800 7.500 7", 2.2], ["s", "M3.500 8.500V18M20.500 8.500V18M12 8.500V11", 2]],
  water: [["s", "M3 8.500c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 15.500c2-2 4-2 6 0s4 2 6 0 4-2 6 0", 2.3]],
  mill: [["s", "M12 5.500a6.500 6.500 0 1 0 0 13 6.500 6.500 0 1 0 0-13z", 2.1], ["s", "M12 2.500v19M2.500 12h19M5.300 5.300l13.400 13.400M18.700 5.300 5.300 18.700", 1.7], ["f", "M12 9.600a2.400 2.400 0 1 0 0 4.800 2.400 2.400 0 1 0 0-4.800z"]],
  rail: [["s", "M8.500 3 5 21M15.500 3 19 21", 2.2], ["s", "M7.200 8h9.600M6.300 13h11.400M5.400 18h13.200", 2.2]],
  civic: [["f", "M12 2.800 21.500 8v1.800h-19V8zM3.500 19h17v2.200h-17z"], ["s", "M6.500 11.300v6.200M10.200 11.300v6.200M13.800 11.300v6.200M17.500 11.300v6.200", 2.1]],
  district: [["f", "M7 5.500 2 10v10h10V10zM17.500 10l-4 3.600V20H22v-6.400z"]],
  people: [["f", "M12 2.800c.5 3 4.200 4.600 4.200 8.300a4.200 4.200 0 0 1-8.400 0c0-1.600.8-2.600 1.700-3.500.3 1.200.9 1.900 1.500 2C10.500 7.500 11 5 12 2.800z"], ["s", "M5 20.500l14-3.500M5 17l14 3.500", 2.3]],
  natural: [["f", "M2 20 9 7l3.200 5.600 2-3L22 20z"]],
  tree: [["f", "M12 2.500 6.500 10h2.800L5 16h5.800v5h2.400v-5H19l-4.300-6h2.800z"]],
  rock: [["s", "M12 3 20 9.200 12 21 4 9.200z", 2.1], ["s", "M4 9.200h16M12 3 9 9.200 12 21l3-11.800z", 1.4]],
  fossil: [["s", spiral, 2.2]],
  event: [["f", "M12 2l2.400 6.200L21 9l-5 4.300 1.600 6.700L12 16.400 6.400 20 8 13.300 3 9l6.600-.8z"]],
  site: [["f", "M6 2.500h2.200v19H6zM9.200 4h10l-2.800 3.800 2.800 3.800h-10z"]],
  // life before the records: a mammal's paw, a three-toed track, a fish, a shell, a leaf, a bird, a jointed animal, a bone
  paw: [["f", "M12 12c-3.100 0-5.600 2.700-5.600 5.400 0 1.800 1.300 2.800 2.900 2.800 1.100 0 1.800-.6 2.700-.6s1.600.6 2.700.6c1.600 0 2.900-1 2.900-2.800 0-2.700-2.500-5.400-5.600-5.400zM5.400 8a1.700 2.200 0 1 0 0 4.400 1.700 2.200 0 1 0 0-4.400zM9.500 3.600a1.800 2.400 0 1 0 0 4.800 1.800 2.400 0 1 0 0-4.800zM14.500 3.600a1.800 2.400 0 1 0 0 4.800 1.800 2.400 0 1 0 0-4.800zM18.600 8a1.700 2.200 0 1 0 0 4.400 1.700 2.200 0 1 0 0-4.400z"]],
  track: [["s", "M12 20.500V5M12 15.500 6 7.500M12 15.500l6-8", 3.2]],
  fish: [["f", "M2.500 12c2.600-4 6-6 9.700-6 2.900 0 5.300 1.400 7.200 3.600L22 7v10l-2.600-2.600c-1.900 2.200-4.300 3.600-7.200 3.600-3.700 0-7.100-2-9.700-6zM8.200 10.700a1.200 1.200 0 1 0 0 2.400 1.200 1.200 0 1 0 0-2.400z"]],
  shell: [["s", "M4 11a8 8 0 0 1 16 0c0 3.200-2.800 6-5.500 8h-5C6.800 17 4 14.200 4 11z", 2.1], ["s", "M12 19V4.500M9.800 19 6.800 6.500M14.200 19l3-12.500", 1.5]],
  leaf: [["s", "M5 19C5 10.500 10.500 5 19.500 4.500 19 13.500 13.500 19 5 19z", 2.1], ["s", "M5 19 14.500 9.500", 1.8]],
  bird: [["s", "M2.500 10.500c3.200-3.200 7-2.400 9.500 3 2.500-5.400 6.300-6.200 9.500-3", 2.7]],
  bug: [["s", "M12 3.500c4 0 6.500 3 6.500 7.500 0 5-3 9.500-6.500 9.500S5.500 16 5.500 11c0-4.500 2.500-7.500 6.500-7.500z", 2], ["s", "M6 9.500h12M6.300 13h11.400M7.500 16.500h9M12 9.500V20", 1.5]],
  bone: [["s", "M8.500 15.500 15.500 8.500", 3.4], ["f", "M5.800 14a2.100 2.100 0 1 0 0 4.200 2.100 2.100 0 1 0 0-4.200zM8 16.200a2.100 2.100 0 1 0 0 4.200 2.100 2.100 0 1 0 0-4.200zM16 3.600a2.100 2.100 0 1 0 0 4.200 2.100 2.100 0 1 0 0-4.200zM18.200 5.800a2.100 2.100 0 1 0 0 4.200 2.100 2.100 0 1 0 0-4.200z"]],
};

const paths = new Map();
const path = d => paths.get(d) || (paths.set(d, new Path2D(d)), paths.get(d));

/** Inline SVG markup; colour comes from the element's `color`. */
export function svg(name) {
  return `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${(ICONS[name] || ICONS.site).map(([t, d, w]) => t === "f"
    ? `<path d="${d}" fill="currentColor" fill-rule="evenodd" stroke="none"/>`
    : `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`).join("")}</svg>`;
}

/** Draw a symbol centred on x,y at the given size. */
export function paint(ctx, name, x, y, size, color) {
  ctx.save();
  ctx.translate(x - size / 2, y - size / 2); ctx.scale(size / 24, size / 24);
  ctx.fillStyle = ctx.strokeStyle = color; ctx.lineCap = ctx.lineJoin = "round";
  for (const [t, d, w] of ICONS[name] || ICONS.site) {
    if (t === "f") ctx.fill(path(d), "evenodd"); else { ctx.lineWidth = w; ctx.stroke(path(d)); }
  }
  ctx.restore();
}

const RULES = [
  ["monument", /\b(monument|memorial|statue|obelisk|cenotaph|marker|lighthouse|tower)\b/i],
  ["church", /\b(church|chapel|meeting ?house|cathedral|synagogue|mosque|temple|abbey|priory|monastery|mission|parish)\b/i],
  ["grave", /\b(cemetery|burial|graveyard|tomb|mausoleum|churchyard)\b/i],
  ["battle", /\b(battle|battlefield|skirmish|siege|massacre|fort|fortif\w*|battery|barracks|armory|arsenal|encampment|headquarters|raid|redoubt)\b/i],
  ["bridge", /\b(bridge|aqueduct|viaduct)\b/i],
  ["rail", /\b(rail(way|road)?|station|depot|junction|trolley|tram)\b/i],
  ["mill", /\b(mill|forge|furnace|foundry|factory|works|mine|quarry|kiln|brewery|distillery|tannery)\b/i],
  ["water", /\b(canal|lock|river|creek|brook|stream|lake|pond|spring|falls|waterfall|reservoir|harbou?r|wharf|ferry|bay|dam)\b/i],
  ["people", /\b(mound|earthwork|archaeolog\w*|petroglyph|rock shelter|village site|prehistoric|indigenous|native american|first nations|aboriginal|lenape|trail|trading post|treaty)\b/i],
  ["civic", /\b(hall|university|college|school|schoolhouse|library|courthouse|museum|observatory|theat\w*|institute|seminary|academy|capitol|jail|prison|bank|hotel|post office)\b/i],
  ["district", /\b(historic district|district|village|settlement|colony|neighbou?rhood|hamlet|town)\b/i],
  ["tree", /\b(forest|woods?|grove|park|garden|arboretum|nurser\w*|orchard|farm|farmstead|plantation)\b/i],
  ["house", /\b(house|home|homestead|farmhouse|mansion|manor|cabin|cottage|estate|residence|birthplace|tavern|inn|barn|castle|palace)\b/i],
  ["natural", /\b(hill|mountain|ridge|peak|summit|valley|canyon|cave|island|cape|rock|glacial|erratic|crater)\b/i],
];
const BY_KIND = { rock: "rock", fossil: "fossil", event: "event", natural: "natural", people: "people" };

/** Which symbol suits a find. The title decides before the description does. */
export function iconFor(f) {
  if (f.kind === "life") return f.icon || "bone";
  if (f.kind === "rock" || f.kind === "fossil") return BY_KIND[f.kind];
  for (const text of [f.title || "", f.hook || ""]) for (const [name, re] of RULES) if (re.test(text)) return name;
  return BY_KIND[f.kind] || "site";
}
