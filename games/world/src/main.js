// Shows one scene file in one style from one camera, and holds still so it can be photographed.
//   /src/index.html?data=/data/scene.json&theme=apocalypse&view=play&w=780&h=1690
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { buildWorld } from "./world.js";

const q = new URLSearchParams(location.search);
const theme = q.get("theme") || "apocalypse", view = q.get("view") || "play";
const W = +(q.get("w") || innerWidth), H = +(q.get("h") || innerHeight);
const heading = +(q.get("heading") || 20);          // which way the player faces, degrees from north

const scene = await (await fetch(q.get("data") || "/data/scene.json")).json();
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(W, H);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

const three = new THREE.Scene();
let world;
if (theme === "satellite") {
  // The place as it really looks from above, from the same camera: the "before" picture.
  const t = await new THREE.TextureLoader().loadAsync("/data/sat.jpg");
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(2 * scene.half, 2 * scene.half), new THREE.MeshBasicMaterial({ map: t }));
  plane.rotation.x = -Math.PI / 2;
  three.add(plane);
  three.background = new THREE.Color(0x1a1d1a);
  world = { theme: { exposure: 1, bloom: 0 } };
} else {
  world = buildWorld(scene, theme, { groundSize: +(q.get("ground") || 4096) });
  three.add(world.root);
  three.fog = world.fog;
  three.background = new THREE.Color(world.theme.fog);
}

// The player's own marker, so the scale reads.
if (view === "play" || view === "near") {
  const a = (heading * Math.PI) / 180;
  const arrow = new THREE.Mesh(new THREE.ConeGeometry(1.6, 4.2, 4), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xf4dc9c).multiplyScalar(2.2), toneMapped: false }));
  arrow.rotation.set(Math.PI / 2, 0, 0); arrow.rotation.order = "YXZ"; arrow.rotation.y = -a; arrow.userData.me = true;
  const ring = new THREE.Mesh(new THREE.RingGeometry(9.6, 10, 96), new THREE.MeshBasicMaterial({ color: 0xf4dc9c, transparent: true, opacity: 0.55, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2; ring.userData.me = true;
  three.add(arrow, ring);
}

// Stand the player on the nearest lane, not inside a house.
let px = 0, py = 0, best = 1e9;
for (const l of scene.lines) if (l.k === "road") for (const [x, y] of l.p) { const d = Math.hypot(x, y); if (d < best) { best = d; px = x; py = y; } }
const cam = new THREE.PerspectiveCamera(view === "top" ? 30 : 38, W / H, 2, 6000);
{
  const a = (heading * Math.PI) / 180, fx = Math.sin(a), fz = -Math.cos(a);
  three.traverse((o) => { if (o.userData.me) o.position.set(px, o.geometry.type === "RingGeometry" ? 0.2 : 1.2, -py); });
  if (view === "top") { cam.position.set(0, 1500, 0.01); cam.lookAt(0, 0, 0); }
  else if (view === "wide") { cam.position.set(-fx * 380, 210, -fz * 380); cam.lookAt(fx * 20, 0, fz * 20); }
  else {
    // As the game frames it: behind and above the player, looking the way they face.
    const dist = +(q.get("dist") || 250), pitch = (+(q.get("pitch") || 62) * Math.PI) / 180, ahead = 22;
    cam.position.set(px + fx * ahead - fx * dist * Math.sin(pitch), dist * Math.cos(pitch), -py + fz * ahead - fz * dist * Math.sin(pitch));
    cam.lookAt(px + fx * ahead, 0, -py + fz * ahead);
  }
}

renderer.toneMapping = theme === "satellite" ? THREE.NoToneMapping : THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = world.theme.exposure;
const composer = new EffectComposer(renderer);
composer.setSize(W, H);
composer.addPass(new RenderPass(three, cam));
composer.addPass(new UnrealBloomPass(new THREE.Vector2(W, H), world.theme.bloom, 0.7, 0.9));
composer.addPass(new OutputPass());
// The lens: darker corners and a little grain.
composer.addPass(new ShaderPass({
  uniforms: { tDiffuse: { value: null }, amount: { value: view === "top" ? 0.0 : 0.55 } },
  vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
  fragmentShader: `uniform sampler2D tDiffuse; uniform float amount; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){ vec4 c = texture2D(tDiffuse, vUv); vec2 d = vUv - 0.5; float v = smoothstep(0.85, 0.25, length(d * vec2(0.9, 1.0)));
      c.rgb *= mix(1.0 - amount, 1.0, v); c.rgb += (h(vUv * 917.0) - 0.5) * 0.022; gl_FragColor = c; }`,
}));

composer.render();
composer.render();
window.__done = true;
