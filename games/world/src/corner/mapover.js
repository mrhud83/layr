// The real map, laid over the territory on request (the panel's Map row): a very light touch.
//
// On the ground: thin, soft, light lines along the road centrelines (fainter still for paths),
// and the street a shade darker under them, so a name reads on bright mud. Nothing else: no
// building footprints, no fills, no water or lawn shapes. Drawn once into a picture from the
// scene's own map lines and laid on the ground's own mesh (the same points, nudged toward the eye
// in the depth test), so it follows the land and lies under the houses and trees. Mipmapped and
// filtered at a steep angle, so it stays clean from the sky and does not shimmer. Drawn with
// ordinary alpha blending, the dark band darkens what is under it in proportion to how bright it
// is: bright ground is taken down, dark ground hardly changes.
//
// Street names: written along the roads in the panel's type (Cinzel caps, warm parchment, a soft
// dark halo), as screen-space text on a canvas over the picture, so they stay crisp at any zoom.
// Each name is pinned to fixed points along its road (spaced by the zoom level, from 24 m to
// 384 m apart), so labels do not slide or flicker as the view moves: a label shows where the road
// runs straight enough under it on the screen, is turned along the road (never upside down), is
// sized with its distance (larger near, never below 11 px), hidden where a roof stands between it
// and the eye, and gives way to labels placed before it (main roads first, then the longest), so
// none overlap. Laid out again only when the camera moves; each label fades in and out.
//
// Names come from the scene's lines ({ name }, kept by prep.js from the map's name layer since
// scene v 2). Older scenes have no names: the lines are drawn alone. Nothing is fetched, so it
// works the same in packed offline pages.
import * as THREE from "three";

const LINE = "rgba(246, 236, 212, 1)";

/// Draw the road lines of the square [-S, S] metres into a canvas of N pixels (north up), on a
/// clear ground: a dark soft band the width of the street, a soft light glow and a thin light core.
export function drawMap(scene, S, N) {
  const cv = document.createElement("canvas"); cv.width = cv.height = N;
  const g = cv.getContext("2d"), px = N / (2 * S);
  const X = (x) => (x + S) * px, Y = (y) => (S - y) * px;
  const near = (pts) => pts.some(([x, y]) => Math.abs(x) < S + 40 && Math.abs(y) < S + 40);
  const path = (p) => { g.beginPath(); g.moveTo(X(p[0][0]), Y(p[0][1])); for (let i = 1; i < p.length; i++) g.lineTo(X(p[i][0]), Y(p[i][1])); };
  g.lineJoin = "round"; g.lineCap = "round";
  const lines = (scene.lines || []).filter((l) => l.p && l.p.length > 1 && near(l.p));
  const roads = lines.filter((l) => l.k !== "trail"), trails = lines.filter((l) => l.k === "trail");
  const stroke = (list, style, w) => { g.strokeStyle = style; for (const l of list) { path(l.p); g.lineWidth = Math.max(1, w(l) * px); g.stroke(); } };
  // the street a shade darker (soft-edged: two widths)
  stroke(roads, "rgba(12, 8, 4, 0.07)", (l) => Math.max(3.2, l.w || 4) * 0.95);
  stroke(roads, "rgba(12, 8, 4, 0.08)", (l) => Math.max(2.4, l.w || 4) * 0.6);
  stroke(trails, "rgba(12, 8, 4, 0.06)", (l) => Math.max(1.4, l.w || 1.7));
  // the line: a soft glow, then the thin core
  // (thin in metres: about 3 px across at 60 m up on a phone, a hairline from the sky)
  g.globalAlpha = 0.07; stroke(roads, LINE, () => 0.7); g.globalAlpha = 0.04; stroke(trails, LINE, () => 0.5);
  g.globalAlpha = 0.36; stroke(roads, LINE, (l) => (l.k === "main" ? 0.2 : 0.17)); g.globalAlpha = 0.22; stroke(trails, LINE, () => 0.12);
  g.globalAlpha = 1;
  // soften the square's edge into the land beyond
  g.globalCompositeOperation = "destination-in";
  const gr = g.createRadialGradient(N / 2, N / 2, N * 0.43, N / 2, N / 2, N * 0.5);
  gr.addColorStop(0, "rgba(0,0,0,1)"); gr.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = gr; g.fillRect(0, 0, N, N);
  g.globalCompositeOperation = "source-over";
  return { canvas: cv, named: new Set(roads.map((l) => l.name).filter(Boolean)).size };
}

/// The named roads as chains (lines of the same name joined end to end), resampled every 2 m,
/// kept to the square [-S, S], longest and widest first.
export function nameChains(scene, S, hAt = () => 0) {
  const by = new Map();
  for (const l of scene.lines || []) {
    const name = l.name || l.n;
    if (!name || !l.p || l.p.length < 2) continue;
    if (!by.has(name)) by.set(name, []);
    by.get(name).push({ p: l.p.map((q) => [q[0], q[1]]), w: l.w || 4, main: l.k === "main" });
  }
  const close = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 1.5;
  const chains = [];
  for (const [name, parts] of by) {
    const left = parts.slice();
    while (left.length) {
      const first = left.shift(); let p = first.p, w = first.w, main = first.main, grew = true;
      while (grew) {
        grew = false;
        for (let i = 0; i < left.length; i++) {
          const q = left[i].p, a = p[0], b = p[p.length - 1];
          let joined = null;
          if (close(b, q[0])) joined = p.concat(q.slice(1));
          else if (close(b, q[q.length - 1])) joined = p.concat(q.slice(0, -1).reverse());
          else if (close(a, q[q.length - 1])) joined = q.concat(p.slice(1));
          else if (close(a, q[0])) joined = q.slice().reverse().concat(p.slice(1));
          if (joined) { p = joined; w = Math.max(w, left[i].w); main = main || left[i].main; left.splice(i, 1); grew = true; break; }
        }
      }
      // resample every 2 m, split where it leaves the square
      let cur = null;
      const flush = () => { if (cur && cur.x.length > 12) chains.push(cur); cur = null; };
      for (let i = 1; i < p.length; i++) {
        const [ax, ay] = p[i - 1], [bx, by2] = p[i], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by2 - ay) / 2));
        for (let j = i === 1 ? 0 : 1; j <= n; j++) {
          const t = j / n, x = ax + (bx - ax) * t, y = ay + (by2 - ay) * t;
          if (Math.abs(x) > S - 4 || Math.abs(y) > S - 4) { flush(); continue; }
          if (!cur) cur = { name, w, main, x: [], y: [], z: [] };
          cur.x.push(x); cur.y.push(y); cur.z.push(hAt(x, y) + 0.25);
        }
      }
      flush();
    }
  }
  chains.sort((a, b) => (b.main - a.main) || (b.w - a.w) || (b.x.length - a.x.length) || (a.name < b.name ? -1 : 1));
  return chains;
}

const LABEL_CSS = `
.mo-labels { position: fixed; left: 0; top: 0; width: 100%; height: 100%; z-index: 2; pointer-events: none; opacity: 0; transition: none; }
.mo-labels[hidden] { display: none; }
`;
function addStyles(css) {
  try { const s = new CSSStyleSheet(); s.replaceSync(css); document.adoptedStyleSheets = [...document.adoptedStyleSheets, s]; }
  catch { const e = document.createElement("style"); e.textContent = css; document.head.appendChild(e); }
}

/// The overlay on the ground mesh (ground.js's mesh): the picture covers the square [-S, S] metres,
/// placed by world position (not the mesh's own uv), so S need not match the ground's size. With a
/// camera it also writes the street names; `clear(x, y)` (world.clear: the lowest an eye may be
/// over a spot) hides names behind roofs; U.uNight dims the band behind the names at night.
export function makeMapOverlay({ three, scene, ground, S, renderer, phone, camera = null, hAt = () => 0, clear = null, U = null }) {
  let mesh = null, tex = null, named = 0, on = false, op = 0.7, shown = 0, built = false;
  // ---- names ----
  let chains = [], labels = null, lctx = null, dirty = true, fading = false, placedN = 0;
  const sprites = new Map(), alpha = new Map();
  const BASE = 18, DPR = Math.min(3, (typeof devicePixelRatio !== "undefined" && devicePixelRatio) || 1);
  const last = new Float32Array(20).fill(NaN);
  const VP = new THREE.Matrix4(), circles = [], drawn = [];
  let stamp = 0;
  const ex = new Float64Array(2), ey = new Float64Array(2);   // the two ends of a label on screen (reused)

  function sprite(name) {
    let s = sprites.get(name);
    if (s) return s;
    const font = `600 ${BASE * DPR}px "CS Caps", "Cinzel", Georgia, serif`;
    const m = document.createElement("canvas").getContext("2d");
    m.font = font; if ("letterSpacing" in m) m.letterSpacing = `${(0.1 * BASE * DPR).toFixed(1)}px`;
    const tw = Math.ceil(m.measureText(name).width), pad = Math.ceil(BASE * DPR * 0.5);
    // the name: a soft dark halo round each letter, then the parchment fill
    const t = document.createElement("canvas"); t.width = tw + pad * 2; t.height = Math.ceil(BASE * DPR * 1.9);
    const g = t.getContext("2d");
    g.font = font; if ("letterSpacing" in g) g.letterSpacing = m.letterSpacing;
    g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
    const cx = t.width / 2, cy = t.height / 2 + BASE * DPR * 0.04;
    g.strokeStyle = "rgba(16, 11, 6, 0.32)"; g.lineWidth = BASE * DPR * 0.42; g.strokeText(name, cx, cy);
    g.strokeStyle = "rgba(16, 11, 6, 0.62)"; g.lineWidth = BASE * DPR * 0.2; g.strokeText(name, cx, cy);
    g.fillStyle = "#f2e6c9"; g.fillText(name, cx, cy);
    // the band: a soft dark wash under and round the name, to take bright ground down
    const b = document.createElement("canvas"); b.width = t.width + pad * 2; b.height = Math.ceil(t.height * 1.5);
    const bg = b.getContext("2d"), off = b.width + 40;
    bg.shadowColor = "rgba(14, 9, 5, 1)"; bg.shadowBlur = BASE * DPR * 0.7; bg.shadowOffsetX = off;
    bg.fillStyle = "#000"; const rw = tw * 0.98, rh = BASE * DPR * 0.62;
    bg.beginPath(); bg.ellipse(b.width / 2 - off, b.height / 2, rw / 2 + rh * 0.4, rh / 2, 0, 0, Math.PI * 2); bg.fill();
    s = { t, b, w: tw / DPR, h: t.height / DPR };
    sprites.set(name, s);
    return s;
  }

  function buildLabels() {
    if (!camera || labels) return;
    chains = nameChains(scene, S, hAt);
    if (!chains.length) return;
    addStyles(LABEL_CSS);
    labels = document.createElement("canvas"); labels.className = "mo-labels"; labels.hidden = true;
    labels.setAttribute("aria-hidden", "true");
    lctx = labels.getContext("2d");
    document.body.append(labels);
    // the panel's typeface: wait for it before drawing the names (a fallback face would be swapped later)
    const ready = () => { sprites.clear(); dirty = true; };
    if (document.fonts && document.fonts.load) document.fonts.load(`600 ${BASE}px "CS Caps"`).then(ready, ready); else ready();
  }

  function build() {
    if (built) return; built = true;
    const max = renderer.capabilities.maxTextureSize || 4096;
    const N = Math.min(max, phone ? 2048 : 3072);
    const m = drawMap(scene, S, N); named = m.named;
    tex = new THREE.CanvasTexture(m.canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.magFilter = THREE.LinearFilter;
    tex.anisotropy = renderer.capabilities.getMaxAnisotropy ? renderer.capabilities.getMaxAnisotropy() : 8;
    // unlit; the light lines a little over 1 so the scene's grade leaves them light (the dark band is black: unchanged)
    const mat = new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(1.15, 1.1, 1.02), transparent: true, opacity: 0, depthWrite: false,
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
    buildLabels();
  }

  // ---- laying the names out ----
  /// Has the camera or the picture's size changed since the last layout?
  function moved(w, h) {
    const e = camera.matrixWorld.elements, p = camera.projectionMatrix.elements;
    let ch = false;
    for (let i = 0; i < 16; i++) if (!(Math.abs(e[i] - last[i]) < 1e-4)) { ch = true; last[i] = e[i]; }
    if (!(Math.abs(p[0] - last[16]) < 1e-5)) { ch = true; last[16] = p[0]; }
    if (!(Math.abs(p[5] - last[17]) < 1e-5)) { ch = true; last[17] = p[5]; }
    if (w !== last[18] || h !== last[19]) { ch = true; last[18] = w; last[19] = h; }
    return ch;
  }
  // a point of the world (x east, y north, z up) to CSS pixels; false when behind the eye
  const P = { x: 0, y: 0, w: 0 };
  function proj(x, y, z, W, H) {
    const m = VP.elements, X = x, Y = z, Z = -y;
    const cw = m[3] * X + m[7] * Y + m[11] * Z + m[15];
    if (cw < 0.05) return false;
    P.x = ((m[0] * X + m[4] * Y + m[8] * Z + m[12]) / cw * 0.5 + 0.5) * W;
    P.y = (0.5 - (m[1] * X + m[5] * Y + m[9] * Z + m[13]) / cw * 0.5) * H;
    P.w = cw;
    return true;
  }
  /// Is the road point hidden from the eye by a roof (or a crown) between them?
  function hidden(cx, cy, cz, x, y, z) {
    if (!clear) return false;
    const dx = cx - x, dy = cy - y, dz = cz - z, L = Math.hypot(dx, dy, dz);
    for (let t = 3; t < L; t += 2) {
      const k = t / L, hz = z + dz * k;
      if (hz > z + 32) return false;   // above every roof
      if (clear(x + dx * k, y + dy * k) - 1.5 > hz + 0.3) return true;
    }
    return false;
  }
  const LEVELS = [24, 48, 96, 192, 384];
  function layout(W, H) {
    VP.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    const cx = camera.position.x, cy = -camera.position.z, cz = camera.position.y;
    const above = cz - hAt(cx, cy);
    // how far off the ground in the middle of the picture is: sets the spacing of the names
    const fwd = camera.getWorldDirection(tmpV);
    let d0 = fwd.y < -0.05 ? Math.min(900, Math.max(above, 2) / -fwd.y) : 200;
    if (above < 12) d0 = Math.min(d0, 24);   // on the street: names close together, as the eye meets them
    let spacing = LEVELS[LEVELS.length - 1];
    for (const L of LEVELS) if (L >= d0 * 0.85) { spacing = L; break; }
    const dMax = 70 + 2.2 * Math.max(0, above);
    circles.length = 0; drawn.length = 0; fading = false; stamp++;
    const li = LEVELS.indexOf(spacing);
    for (let c = 0; c < chains.length; c++) {
      const ch = chains[c], n = ch.x.length, len = (n - 1) * 2;
      const step = Math.round(spacing / 2), first = len < spacing ? (n >> 1) : Math.round(step / 2);
      for (let i0 = first; i0 < n; i0 += len < spacing ? n : step) {
        const key = (c * 8 + li) * 1e5 + i0;
        let place = false, lx = 0, ly = 0, ang = 0, size = 0, fade = 1, onScreen = false, ax = 0, ay = 0;
        if (proj(ch.x[i0], ch.y[i0], ch.z[i0], W, H) && P.x > -60 && P.x < W + 60 && P.y > -30 && P.y < H + 30) {
          ax = P.x; ay = P.y; onScreen = true;
          const d = Math.hypot(ch.x[i0] - cx, ch.y[i0] - cy, ch.z[i0] - cz);
          fade = 1 - THREE.MathUtils.smoothstep(d, dMax * 0.7, dMax);
          size = THREE.MathUtils.clamp(13 * Math.pow(80 / Math.max(d, 1), 0.32), 11, phone ? 17 : 18);
          const sp = sprite(ch.name), half = sp.w * size / BASE / 2 + 3;
          // walk out both ways along the road until half the name's length is covered on screen
          let ok = fade > 0.02, dev = 0;
          for (let side = 0; side < 2 && ok; side++) {
            const dir = side ? 1 : -1; let i = i0, reached = false;
            while (true) {
              i += dir; if (i < 0 || i >= n) break;
              if (!proj(ch.x[i], ch.y[i], ch.z[i], W, H)) break;
              if (Math.hypot(P.x - ax, P.y - ay) >= half) { ex[side] = P.x; ey[side] = P.y; reached = true; break; }
            }
            ok = reached;
          }
          if (ok) {
            // straight enough: the road between the two ends keeps close to the line joining them
            const vx = ex[1] - ex[0], vy = ey[1] - ey[0], vl = Math.hypot(vx, vy) || 1;
            for (let side = 0; side < 2 && ok; side++) {
              const dir = side ? 1 : -1;
              for (let i = i0; i >= 0 && i < n; i += dir) {
                if (!proj(ch.x[i], ch.y[i], ch.z[i], W, H)) { ok = false; break; }
                dev = Math.max(dev, Math.abs((P.x - ex[0]) * vy - (P.y - ey[0]) * vx) / vl);
                if (Math.hypot(P.x - ax, P.y - ay) >= half) break;
              }
            }
            ok = ok && dev < size * 0.38 && vl > half * 1.4;
            // wholly on the picture (a name cut by the edge is no help)
            const m = size * 0.6;
            ok = ok && Math.min(ex[0], ex[1]) > m && Math.max(ex[0], ex[1]) < W - m && Math.min(ey[0], ey[1]) > m && Math.max(ey[0], ey[1]) < H - m;
            if (ok) {
              lx = (ex[0] + ex[1]) / 2; ly = (ey[0] + ey[1]) / 2; ang = Math.atan2(vy, vx);
              if (ang > Math.PI / 2) ang -= Math.PI; else if (ang < -Math.PI / 2) ang += Math.PI;
              // on the street, a road running away from the eye would stand a name upright in the view: skip it
              if (above < 12 && Math.abs(ang) > 0.95) ok = false;
              // no overlap with a name already placed (circles along it), nor the same name close by
              const r = size * 0.72, k = Math.max(1, Math.ceil(half * 2 / (r * 1.6))), ux = Math.cos(ang), uy = Math.sin(ang);
              for (let j = 0; j < circles.length && ok; j += 4) {
                const same = chains[circles[j + 3]].name === ch.name;
                for (let q = 0; q <= k; q++) {
                  const px = lx + ux * (-half + (2 * half * q) / k), py = ly + uy * (-half + (2 * half * q) / k);
                  const dd = Math.hypot(px - circles[j], py - circles[j + 1]);
                  if (dd < r + circles[j + 2] || (same && dd < half * 2.2)) { ok = false; break; }
                }
              }
              ok = ok && !hidden(cx, cy, cz, ch.x[i0], ch.y[i0], ch.z[i0]);
              if (ok) {
                for (let q = 0; q <= k; q++) circles.push(lx + ux * (-half + (2 * half * q) / k), ly + uy * (-half + (2 * half * q) / k), r, c);
                place = true;
              }
            }
          }
        }
        // each label eases in and out (going, it keeps its last turn and size, at its point on the road)
        let st = alpha.get(key);
        if (!st) { if (!place) continue; st = { a: 0, ang, size, stamp }; alpha.set(key, st); }
        st.stamp = stamp;
        st.a = place ? Math.min(1, st.a + 0.2) : Math.max(0, st.a - 0.25);
        if (place) { st.ang = ang; st.size = size; } else if (onScreen) { lx = ax; ly = ay; }
        if (st.a > 0 && st.a < 1) fading = true;
        if (st.a > 0 && (place || onScreen)) drawn.push(ch.name, lx, ly, st.ang, st.size, st.a * fade);
      }
    }
    for (const [k, st] of alpha) if (st.stamp !== stamp || st.a <= 0) alpha.delete(k);
    placedN = drawn.length / 6;
    draw(W, H);
  }
  function draw(W, H) {
    const g = lctx;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, labels.width, labels.height);
    // the band behind the names: strongest by day (bright ground), faint at night
    const night = U && U.uNight ? U.uNight.value : 0, band = 0.34 * (1 - 0.7 * night);
    g.imageSmoothingEnabled = true; if ("imageSmoothingQuality" in g) g.imageSmoothingQuality = "high";
    for (let pass = 0; pass < 2; pass++) for (let i = 0; i < drawn.length; i += 6) {
      const sp = sprite(drawn[i]), k = drawn[i + 4] / BASE, a = drawn[i + 5];
      const img = pass ? sp.t : sp.b, w = img.width / DPR * k, h = img.height / DPR * k;
      g.setTransform(DPR, 0, 0, DPR, 0, 0); g.translate(drawn[i + 1], drawn[i + 2]); g.rotate(drawn[i + 3]);
      g.globalAlpha = pass ? a : a * band;
      g.drawImage(img, -w / 2, -h / 2, w, h);
    }
    g.globalAlpha = 1; g.setTransform(1, 0, 0, 1, 0, 0);
  }
  const tmpV = new THREE.Vector3();

  /// Each frame: ease the opacity toward the wanted one (a quick fade, not a pop); the names are
  /// laid out again only when the camera has moved (or a label is still fading).
  let lastT = performance.now(), lastO = -1;
  function update(instant = false) {
    const tn = performance.now(), dt = instant ? 10 : Math.min(3, (tn - lastT) / 1000); lastT = tn;
    if (!mesh) return;
    const to = on ? op : 0;
    shown += (to - shown) * (1 - Math.exp(-dt / 0.12));
    if (Math.abs(to - shown) < 0.003) shown = to;
    mesh.material.opacity = shown; mesh.visible = shown > 0.003;
    if (!labels) return;
    const vis = shown > 0.003;
    if (labels.hidden === vis) { labels.hidden = !vis; dirty = true; }
    if (!vis) return;
    const k = Math.min(1, shown / Math.max(op, 0.05)), o = Math.round(k * (0.6 + 0.4 * op) * 200) / 200;
    if (o !== lastO) { lastO = o; labels.style.opacity = String(o); }
    const pic = renderer.domElement, W = pic.clientWidth || innerWidth, H = pic.clientHeight || innerHeight;
    const bw = Math.round(W * DPR), bh = Math.round(H * DPR);
    if (labels.width !== bw || labels.height !== bh) { labels.width = bw; labels.height = bh; dirty = true; }
    if (moved(W, H) || dirty || fading) { dirty = false; layout(W, H); }
  }
  return {
    update,
    /// set(on, opacity 0..1); either may be left undefined.
    set(o, a) { if (o !== undefined) on = !!o; if (a !== undefined) op = Math.max(0.05, Math.min(1, +a)); if (on) build(); return { on, opacity: op }; },
    state: () => ({ on, opacity: op, shown: +shown.toFixed(3), named, built, chains: chains.length, labels: placedN }),
    /// For checks: the names drawn now ({ name, x, y, angle in degrees, size in px }).
    labels: () => { const out = []; for (let i = 0; i < drawn.length; i += 6) out.push({ name: drawn[i], x: +drawn[i + 1].toFixed(1), y: +drawn[i + 2].toFixed(1), ang: +(drawn[i + 3] * 180 / Math.PI).toFixed(1), size: +drawn[i + 4].toFixed(1), a: +drawn[i + 5].toFixed(2) }); return out; },
    dispose() { if (mesh) { three.remove(mesh); mesh.material.dispose(); } if (tex) tex.dispose(); if (labels) labels.remove(); sprites.clear(); },
  };
}
