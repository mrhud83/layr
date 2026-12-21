// The real map, laid over the territory's ground on request (the panel's Map row).
//
// Drawn once into a picture from the map data the scene already carries (the same data the
// territory is built from: road and path lines with their widths, house outlines, water, lawns
// and woods), styled as a clean modern street map: a pale ground, soft green and blue fills, white
// roads with a thin grey edge, light buildings. Nothing is fetched, so it works the same in
// packed offline pages. The picture is laid on the ground's own mesh (the same points, nudged
// toward the eye in the depth test), so it follows the land and lies under the houses and trees.
// Mipmapped and filtered at a steep angle, so it stays crisp from the sky and does not shimmer.
//
// Road names: the scene's map lines keep only their kind and width (see tiles.js / town.js), no
// names, so the map is drawn without labels. If a scene's lines carry a name ({ name }) it is
// written along the road.
import * as THREE from "three";

const STYLE = {
  land: "#e9e8e4", lawn: "#cfe6c4", wood: "#bcdcb0", water: "#a3cfe8", waterEdge: "#86bcd9",
  building: "#d8d4ce", buildingEdge: "#b3ada4",
  casing: "#c9c6c0", road: "#ffffff", mainCasing: "#e3c98a", main: "#fdf1cf", trail: "#b9b3a8", label: "#57534c",
};

/// Every ring of a map shape, whichever way the scene stores it ({ p }, a ring, or a list of rings).
function ringsOf(item) {
  const p = item && !Array.isArray(item) ? item.p : item;
  if (!Array.isArray(p) || !p.length) return [];
  if (typeof p[0][0] === "number") return [p];          // one ring of points
  if (typeof p[0][0][0] === "number") return p;         // rings
  return p.flat();                                       // polygons of rings
}

/// Draw the map of the square [-S, S] metres into a canvas of N pixels (north up).
export function drawMap(scene, S, N) {
  const cv = document.createElement("canvas"); cv.width = cv.height = N;
  const g = cv.getContext("2d"), px = N / (2 * S);
  const X = (x) => (x + S) * px, Y = (y) => (S - y) * px;
  const near = (pts) => pts.some(([x, y]) => Math.abs(x) < S + 40 && Math.abs(y) < S + 40);
  const fillShapes = (list, fill, edge, ew) => {
    g.beginPath();
    for (const it of list || []) for (const r of ringsOf(it)) {
      if (r.length < 3 || !near(r)) continue;
      g.moveTo(X(r[0][0]), Y(r[0][1])); for (let i = 1; i < r.length; i++) g.lineTo(X(r[i][0]), Y(r[i][1])); g.closePath();
    }
    g.fillStyle = fill; g.fill("evenodd");
    if (edge) { g.strokeStyle = edge; g.lineWidth = ew * px; g.stroke(); }
  };
  const path = (p) => { g.beginPath(); g.moveTo(X(p[0][0]), Y(p[0][1])); for (let i = 1; i < p.length; i++) g.lineTo(X(p[i][0]), Y(p[i][1])); };
  g.lineJoin = "round"; g.lineCap = "round";

  g.fillStyle = STYLE.land; g.fillRect(0, 0, N, N);
  fillShapes(scene.lawns, STYLE.lawn);
  fillShapes(scene.wood, STYLE.wood);
  fillShapes(scene.water, STYLE.water, STYLE.waterEdge, 0.5);
  fillShapes(scene.pools, STYLE.water, STYLE.waterEdge, 0.4);
  for (const l of scene.waterLines || []) {
    const p = l.p || l; if (!p || p.length < 2 || !near(p)) continue;
    path(p); g.strokeStyle = STYLE.water; g.lineWidth = Math.max(1.5, (l.w || 3)) * px; g.stroke();
  }
  const lines = (scene.lines || []).filter((l) => l.p && l.p.length > 1 && near(l.p));
  const roads = lines.filter((l) => l.k !== "trail"), trails = lines.filter((l) => l.k === "trail");
  // trails: a fine dashed line
  g.setLineDash([1.1 * px, 0.9 * px]);
  for (const l of trails) { path(l.p); g.strokeStyle = STYLE.trail; g.lineWidth = 0.55 * px; g.stroke(); }
  g.setLineDash([]);
  // roads: all the edges first, then all the fills, so the junctions join cleanly; main roads last
  const wOf = (l) => Math.max(3.2, l.w || 4) * 1.15;
  for (const pass of [0, 1]) for (const l of [...roads.filter((r) => r.k !== "main"), ...roads.filter((r) => r.k === "main")]) {
    const main = l.k === "main";
    path(l.p);
    g.strokeStyle = pass ? (main ? STYLE.main : STYLE.road) : (main ? STYLE.mainCasing : STYLE.casing);
    g.lineWidth = (wOf(l) + (pass ? 0 : 1.3)) * px; g.stroke();
  }
  // buildings over the roads' edges (a road line can run into a footprint)
  fillShapes(scene.flats, STYLE.building, STYLE.buildingEdge, 0.3);
  fillShapes(scene.walls, STYLE.building, STYLE.buildingEdge, 0.3);
  // names, when the scene has them: along the longest straight-ish run of each named road
  let named = 0;
  const fs = Math.round(3.4 * px);
  g.font = `600 ${fs}px "Helvetica Neue", Arial, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle";
  const done = new Set();
  for (const l of roads) {
    const name = l.name || l.n; if (!name || done.has(name)) continue;
    let best = null, bl = 0;
    for (let i = 1; i < l.p.length; i++) { const d = Math.hypot(l.p[i][0] - l.p[i - 1][0], l.p[i][1] - l.p[i - 1][1]); if (d > bl) { bl = d; best = i; } }
    if (!best || bl * px < g.measureText(name).width * 1.1) continue;
    const [a, b] = [l.p[best - 1], l.p[best]]; let ang = Math.atan2(-(b[1] - a[1]), b[0] - a[0]); if (ang > Math.PI / 2) ang -= Math.PI; if (ang < -Math.PI / 2) ang += Math.PI;
    g.save(); g.translate(X((a[0] + b[0]) / 2), Y((a[1] + b[1]) / 2)); g.rotate(ang);
    g.lineWidth = fs * 0.28; g.strokeStyle = "rgba(255,255,255,0.9)"; g.strokeText(name, 0, 0); g.fillStyle = STYLE.label; g.fillText(name, 0, 0);
    g.restore(); done.add(name); named++;
  }
  // soften the square's edge into the land beyond
  g.globalCompositeOperation = "destination-in";
  const gr = g.createRadialGradient(N / 2, N / 2, N * 0.43, N / 2, N / 2, N * 0.5);
  gr.addColorStop(0, "rgba(0,0,0,1)"); gr.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = gr; g.fillRect(0, 0, N, N);
  g.globalCompositeOperation = "source-over";
  return { canvas: cv, named };
}

/// The overlay on the ground mesh (ground.js's mesh): the picture covers the square [-S, S] metres,
/// placed by world position (not the mesh's own uv), so S need not match the ground's size.
export function makeMapOverlay({ three, scene, ground, S, renderer, phone }) {
  let mesh = null, tex = null, named = 0, on = false, op = 0.7, shown = 0, built = false;
  function build() {
    if (built) return; built = true;
    const max = renderer.capabilities.maxTextureSize || 4096;
    const N = Math.min(max, phone ? (S > 200 ? 3072 : 2048) : 4096);
    const m = drawMap(scene, S, N); named = m.named;
    tex = new THREE.CanvasTexture(m.canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.magFilter = THREE.LinearFilter;
    tex.anisotropy = renderer.capabilities.getMaxAnisotropy ? renderer.capabilities.getMaxAnisotropy() : 8;
    // unlit, so it reads as a map; a little over 1 so the scene's grade leaves it light
    // (slightly cool, to stand against the scene's warm grade, so white reads white)
    const mat = new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(1.04, 1.16, 1.46), transparent: true, opacity: 0, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -4 });
    mat.onBeforeCompile = (sh) => {
      sh.uniforms.uMapS = { value: S };
      sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nuniform float uMapS; varying vec2 vMapW;")
        .replace("#include <uv_vertex>", "#include <uv_vertex>\nvMapW = (modelMatrix * vec4(position, 1.0)).xz * vec2(1.0, -1.0);\nvMapUv = (vMapW + uMapS) / (2.0 * uMapS);");
      sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uMapS; varying vec2 vMapW;")
        .replace("#include <map_fragment>", "if (max(abs(vMapW.x), abs(vMapW.y)) > uMapS) discard;\n#include <map_fragment>");
    };
    mesh = new THREE.Mesh(ground.geometry, mat);
    mesh.name = "real-map"; mesh.renderOrder = 2; mesh.matrixAutoUpdate = false;
    mesh.matrix.copy(ground.matrixWorld); mesh.matrixWorld.copy(ground.matrixWorld);
    mesh.visible = false;
    three.add(mesh);
  }
  /// Each frame: ease the opacity toward the wanted one (a quick fade, not a pop).
  let lastT = performance.now();
  function update(instant = false) {
    const tn = performance.now(), dt = instant ? 10 : Math.min(3, (tn - lastT) / 1000); lastT = tn;
    if (!mesh) return;
    const to = on ? op : 0;
    shown += (to - shown) * (1 - Math.exp(-dt / 0.12));
    if (Math.abs(to - shown) < 0.003) shown = to;
    mesh.material.opacity = shown; mesh.visible = shown > 0.003;
  }
  return {
    update,
    /// set(on, opacity 0..1); either may be left undefined.
    set(o, a) { if (o !== undefined) on = !!o; if (a !== undefined) op = Math.max(0.05, Math.min(1, +a)); if (on) build(); return { on, opacity: op }; },
    state: () => ({ on, opacity: op, shown: +shown.toFixed(3), named, built }),
    dispose() { if (mesh) { three.remove(mesh); mesh.material.dispose(); } if (tex) tex.dispose(); },
  };
}
