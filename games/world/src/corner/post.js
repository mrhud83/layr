// The lens for the street corner. The frame is drawn once into a multisampled high-range
// picture (multisampling also smooths the cut-out edges of leaves). Then, at half size, shade
// where surfaces meet (ambient occlusion, from the depth alone, so no second drawing of the
// scene), and one last pass: that shade, shafts of low sun through the haze, a filmic tone
// curve that keeps the shadows open, a warm/cool grade and soft corners.
import * as THREE from "three";

const FULL = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

export class Post {
  constructor(renderer, { samples = 4, phone = false } = {}) {
    this.r = renderer; this.phone = phone;
    const depth = new THREE.DepthTexture(4, 4); depth.type = THREE.UnsignedIntType;
    this.main = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples, depthTexture: depth, depthBuffer: true });
    this.aoA = new THREE.WebGLRenderTarget(4, 4, { type: THREE.UnsignedByteType, depthBuffer: false });
    this.aoB = new THREE.WebGLRenderTarget(4, 4, { type: THREE.UnsignedByteType, depthBuffer: false });
    this.rays = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false });
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false;
    this.flat = new THREE.Scene(); this.flat.add(this.quad);
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.sunUV = new THREE.Vector3(0.5, 1.2, 0);
    const common = { tDepth: { value: depth }, uProjInv: { value: new THREE.Matrix4() }, uProj: { value: new THREE.Matrix4() }, uPx: { value: new THREE.Vector2() } };
    const VIEWPOS = `uniform sampler2D tDepth; uniform mat4 uProjInv, uProj; uniform vec2 uPx;
      vec3 viewAt(vec2 uv){ float d = texture2D(tDepth, uv).r; vec4 p = uProjInv * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); return p.xyz / p.w; }`;
    // ambient occlusion: a ring of samples round each pixel, at a fixed size in metres
    this.aoMat = new THREE.ShaderMaterial({
      uniforms: { ...common, uRadius: { value: 1.4 }, uSeed: { value: 0 } },
      vertexShader: FULL, depthTest: false, depthWrite: false,
      fragmentShader: `${VIEWPOS} uniform float uRadius; varying vec2 vUv;
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        void main(){
          float d0 = texture2D(tDepth, vUv).r; if (d0 >= 1.0) { gl_FragColor = vec4(1.0); return; }
          vec3 P = viewAt(vUv);
          vec3 N = normalize(cross(viewAt(vUv + vec2(uPx.x, 0.0)) - P, viewAt(vUv + vec2(0.0, uPx.y)) - P));
          // project the radius to the screen
          float rs = uRadius * uProj[1][1] / max(-P.z, 0.5) * 0.5;
          float a0 = h(gl_FragCoord.xy) * 6.2832, occ = 0.0;
          const int S = 12;
          for (int i = 0; i < S; i++) {
            float fi = (float(i) + 0.5) / float(S), a = a0 + float(i) * 2.39996;
            vec2 o = vec2(cos(a), sin(a)) * rs * sqrt(fi) * vec2(uPx.y / uPx.x, 1.0);
            vec3 Q = viewAt(vUv + o), v = Q - P; float L = length(v);
            occ += max(dot(N, v / max(L, 1e-4)) - 0.08, 0.0) * smoothstep(uRadius * 1.6, uRadius * 0.4, L);
          }
          float ao = clamp(1.0 - occ / float(S) * 1.6, 0.0, 1.0);
          gl_FragColor = vec4(vec3(ao), 1.0);
        }`,
    });
    this.blurMat = new THREE.ShaderMaterial({
      uniforms: { ...common, tAO: { value: null }, uDir: { value: new THREE.Vector2() } },
      vertexShader: FULL, depthTest: false, depthWrite: false,
      fragmentShader: `${VIEWPOS} uniform sampler2D tAO; uniform vec2 uDir; varying vec2 vUv;
        void main(){ float z0 = viewAt(vUv).z, s = 0.0, w = 0.0;
          for (int i = -3; i <= 3; i++) { vec2 uv = vUv + uDir * float(i); float z = viewAt(uv).z; float k = exp(-abs(z - z0) * 2.0) * (1.0 - abs(float(i)) / 4.0); s += texture2D(tAO, uv).r * k; w += k; }
          gl_FragColor = vec4(vec3(s / max(w, 1e-4)), 1.0); }`,
    });
    // shafts: the bright sky behind things, smeared toward the sun
    this.raysMat = new THREE.ShaderMaterial({
      uniforms: { tScene: { value: this.main.texture }, tDepth: { value: depth }, uSun: { value: this.sunUV }, uAspect: { value: 1 } },
      vertexShader: FULL, depthTest: false, depthWrite: false,
      fragmentShader: `uniform sampler2D tScene, tDepth; uniform vec3 uSun; uniform float uAspect; varying vec2 vUv;
        void main(){ vec2 d = uSun.xy - vUv; d *= min(1.0, 0.6 / max(length(d * vec2(uAspect, 1.0)), 1e-3));
          vec3 s = vec3(0.0); float w = 1.0, tot = 0.0; vec2 p = vUv;
          for (int i = 0; i < 28; i++) { float sky = step(0.9999, texture2D(tDepth, p).r); vec3 c = texture2D(tScene, p).rgb; s += c * sky * smoothstep(0.6, 2.5, dot(c, vec3(0.3, 0.59, 0.11))) * w; tot += w; w *= 0.94; p += d / 28.0; }
          gl_FragColor = vec4(s / tot, 1.0); }`,
    });
    this.finalMat = new THREE.ShaderMaterial({
      uniforms: { tScene: { value: this.main.texture }, tAO: { value: this.aoA.texture }, tRays: { value: this.rays.texture }, uExposure: { value: 1.0 }, uAO: { value: 0.75 }, uSun: { value: this.sunUV }, uAspect: { value: 1 }, uRays: { value: 0.5 }, uTime: { value: 0 } },
      vertexShader: FULL, depthTest: false, depthWrite: false,
      fragmentShader: `uniform sampler2D tScene, tAO, tRays; uniform float uExposure, uAO, uAspect, uRays, uTime; uniform vec3 uSun; varying vec2 vUv;
        // filmic curve (ACES fit) with an open toe: shade stays readable
        vec3 aces(vec3 v){ return clamp((v * (2.51 * v + 0.03)) / (v * (2.43 * v + 0.59) + 0.14), 0.0, 1.0); }
        vec3 srgb(vec3 c){ return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        void main(){
          vec3 c = texture2D(tScene, vUv).rgb;
          float ao = texture2D(tAO, vUv).r;
          float lum = dot(c, vec3(0.3, 0.59, 0.11));
          c *= mix(1.0, ao, uAO * (1.0 - 0.5 * smoothstep(0.6, 2.0, lum)));
          c += texture2D(tRays, vUv).rgb * uRays * vec3(1.0, 0.82, 0.55) * uSun.z;
          c *= uExposure;
          // grade: warm light, cooler shade, a lifted floor so nothing is crushed to black
          float l = dot(c, vec3(0.3, 0.59, 0.11));
          c = mix(c * vec3(0.92, 0.98, 1.08), c * vec3(1.06, 1.0, 0.9), smoothstep(0.05, 0.6, l));
          c = aces(c * 0.9) ;
          c = c * 0.965 + 0.012;
          float sat = 0.9; float g = dot(c, vec3(0.3, 0.59, 0.11)); c = mix(vec3(g), c, sat);
          vec2 q = (vUv - 0.5) * vec2(uAspect, 1.0); c *= 1.0 - 0.28 * smoothstep(0.35, 0.95, length(q));
          c = srgb(c) + (h(vUv * 911.0 + uTime) - 0.5) / 255.0;
          gl_FragColor = vec4(c, 1.0);
        }`,
    });
  }
  setSize(w, h) {
    this.w = w; this.h = h;
    this.main.setSize(w, h);
    const hw = Math.max(1, w >> 1), hh = Math.max(1, h >> 1);
    this.aoA.setSize(hw, hh); this.aoB.setSize(hw, hh);
    this.rays.setSize(Math.max(1, w >> 2), Math.max(1, h >> 2));
    for (const m of [this.aoMat, this.blurMat]) m.uniforms.uPx.value.set(1 / hw, 1 / hh);
    this.finalMat.uniforms.uAspect.value = this.raysMat.uniforms.uAspect.value = w / h;
  }
  pass(mat, target) { this.quad.material = mat; this.r.setRenderTarget(target); this.r.render(this.flat, this.cam); }
  render(scene, camera, t = 0, sunWorld = null) {
    const r = this.r;
    r.setRenderTarget(this.main); r.render(scene, camera);
    for (const m of [this.aoMat, this.blurMat]) { m.uniforms.uProjInv.value.copy(camera.projectionMatrixInverse); m.uniforms.uProj.value.copy(camera.projectionMatrix); }
    this.pass(this.aoMat, this.aoA);
    this.blurMat.uniforms.tAO.value = this.aoA.texture; this.blurMat.uniforms.uDir.value.set(this.aoMat.uniforms.uPx.value.x, 0); this.pass(this.blurMat, this.aoB);
    this.blurMat.uniforms.tAO.value = this.aoB.texture; this.blurMat.uniforms.uDir.value.set(0, this.aoMat.uniforms.uPx.value.y); this.pass(this.blurMat, this.aoA);
    if (sunWorld) {
      const p = sunWorld.clone().project(camera);
      this.sunUV.set(p.x * 0.5 + 0.5, p.y * 0.5 + 0.5, p.z < 1 ? 1 : 0);
      this.pass(this.raysMat, this.rays);
    }
    this.finalMat.uniforms.uTime.value = t % 7;
    this.pass(this.finalMat, null);
  }
}
