// What stands about the corner: barrels, crates, buckets and baskets (scanned Poly Haven props),
// set beside the house doors that face open ground and along the yard sides of the houses. Each
// kind is one instanced draw. Nothing is put on a lane or inside a house.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { loadTex } from "./ground.js";

const KINDS = ["barrel", "crate", "bucket", "basket"];
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

export async function loadProps(base) {
  const gl = new GLTFLoader();
  const out = {};
  await Promise.all(KINDS.map(async (k) => {
    const [g, c, n, a] = await Promise.all([gl.loadAsync(`${base}props/${k}.glb`), loadTex(`${base}props/${k}-c.webp`, true), loadTex(`${base}props/${k}-n.webp`, false), loadTex(`${base}props/${k}-a.webp`, false)]);
    let geo = null;
    g.scene.traverse((o) => { if (o.isMesh && !geo) { o.updateWorldMatrix(true, false); geo = o.geometry.clone().applyMatrix4(o.matrixWorld); } });
    const mat = new THREE.MeshStandardMaterial({ map: c, normalMap: n, roughnessMap: a, aoMap: a, metalness: 0, roughness: 1 });
    for (const t of [c, n, a]) { t.flipY = false; t.needsUpdate = true; }
    if (!geo.attributes.uv1 && geo.attributes.uv) geo.setAttribute("uv1", geo.attributes.uv);
    out[k] = { geo, mat };
  }));
  return out;
}

/// Groups of props: a few beside doors that open onto yards, and a few at house corners.
export function buildProps({ art, doors, hAt, blocked, extra = [] }) {
  const group = new THREE.Group(); group.name = "props";
  const spots = { barrel: [], crate: [], bucket: [], basket: [] };
  const taken = [];
  const free = (x, y, r) => !blocked(x, y, r) && taken.every((t) => Math.hypot(t[0] - x, t[1] - y) > t[2] + r);
  const put = (k, x, y, rot, s = 1) => { if (!free(x, y, 0.45 * s)) return false; taken.push([x, y, 0.45 * s]); spots[k].push({ x, y, rot, s }); return true; };
  // the frontage props laid out with the houses (houses.js propSpots), some stacked on carts and trestles
  for (const p of extra) if (spots[p.k]) spots[p.k].push(p);
  if (!extra.length) doors.forEach((d, i) => {
    const h = hash(d.x * 0.37 + d.y * 1.91);
    if (h > 0.7) return;
    // to one side of the door, out of the way of the path to it
    const side = h < 0.35 ? 1 : -1, off = 1.25 + hash(i * 3.7) * 0.5, out = 0.55;
    const bx = d.x + d.ex * side * off + d.nx * out, by = d.y + d.ey * side * off + d.ny * out;
    const kinds = h < 0.2 ? ["barrel", "bucket"] : h < 0.45 ? ["crate", "basket"] : h < 0.6 ? ["barrel", "barrel", "bucket"] : ["crate", "crate"];
    kinds.forEach((k, j) => {
      const a = j * 0.85 * side;
      put(k, bx + d.ex * a + d.nx * (j % 2) * 0.35, by + d.ey * a + d.ny * (j % 2) * 0.35, hash(i + j * 9.1) * 6.28, 0.95 + hash(i * 1.3 + j) * 0.1);
    });
  });
  let tris = 0;
  const sets = [];
  for (const k of KINDS) {
    const list = spots[k];
    if (!list.length) continue;
    const m = new THREE.InstancedMesh(art[k].geo, art[k].mat, list.length);
    const q = new THREE.Quaternion(), e = new THREE.Euler();
    const mats4 = list.map((p) => {
      e.set(0, p.rot, 0); q.setFromEuler(e);
      return new THREE.Matrix4().compose(new THREE.Vector3(p.x, p.z ?? hAt(p.x, p.y) - 0.02, -p.y), q, new THREE.Vector3(p.s, p.s, p.s));
    });
    mats4.forEach((M, i) => m.setMatrixAt(i, M));
    m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false;
    group.add(m);
    sets.push({ m, list, mats4, per: (art[k].geo.index ? art[k].geo.index.count : art[k].geo.attributes.position.count) / 3 });
  }
  // only what is in view and within 110 m is drawn (the shadow map is refitted round the view)
  const fr = new THREE.Frustum(), pm = new THREE.Matrix4(), last = new THREE.Matrix4(), cam = new THREE.Vector3(), sph = new THREE.Sphere();
  function update(camera, force) {
    pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    if (!force && pm.equals(last)) return false;
    last.copy(pm); fr.setFromProjectionMatrix(pm); camera.getWorldPosition(cam); tris = 0;
    for (const st of sets) {
      let n = 0;
      st.list.forEach((p, i) => {
        sph.center.set(p.x, st.mats4[i].elements[13] + 0.4, -p.y); sph.radius = 2.5;   // a little wide, for shadows cast into view
        if (sph.center.distanceTo(cam) > 110 || !fr.intersectsSphere(sph)) return;
        st.m.setMatrixAt(n++, st.mats4[i]);
      });
      st.m.count = n; st.m.instanceMatrix.needsUpdate = true; tris += n * st.per;
    }
    return true;
  }
  return { group, update, sets, stats: () => ({ props: KINDS.reduce((n, k) => n + spots[k].length, 0), propTris: Math.round(tris) }) };
}
