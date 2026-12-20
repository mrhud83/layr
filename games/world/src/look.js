// The lens the town is seen through: the frame is drawn into a soft-edged high-range picture,
// then one pass adds the haze and shafts of low sun, maps the range down filmically (ACES),
// warms the colour, darkens the corners and adds a trace of grain.
//
// Costs one extra small pass (a quarter-size picture of the bright parts, smeared toward the
// sun) on top of the frame itself; phones can turn the shafts off.
import * as THREE from "three";

const FULL = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

export class Look {
  constructor(renderer, { samples = 4, rays = true } = {}) {
    this.renderer = renderer;
    this.rays = rays;
    this.target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples, depthBuffer: true });
    this.small = [0, 1].map(() => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false }));
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
    this.quad.frustumCulled = false;
    this.flat = new THREE.Scene(); this.flat.add(this.quad);
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.sunUV = new THREE.Vector2(0.2, 1.4);
    // The bright parts, weighted toward the far, hazy top of the frame.
    this.bright = new THREE.ShaderMaterial({
      uniforms: { tScene: { value: null } },
      vertexShader: FULL, depthTest: false, depthWrite: false,
      fragmentShader: `uniform sampler2D tScene; varying vec2 vUv;
        void main(){ vec3 c = texture2D(tScene, vUv).rgb; float l = dot(c, vec3(0.3, 0.59, 0.11));
          gl_FragColor = vec4(c * smoothstep(0.3, 1.2, l) * (0.35 + 0.65 * vUv.y) + c * smoothstep(1.6, 4.0, l), 1.0); }`,
    });
    // Smear toward the sun: shafts of light through the haze.
    this.smear = new THREE.ShaderMaterial({
      uniforms: { tSrc: { value: null }, uSun: { value: this.sunUV }, uAspect: { value: 1 } },
      vertexShader: FULL, depthTest: false, depthWrite: false,
      fragmentShader: `uniform sampler2D tSrc; uniform vec2 uSun; uniform float uAspect; varying vec2 vUv;
        void main(){ vec2 d = (uSun - vUv); float L = length(d * vec2(uAspect, 1.0)); d *= min(1.0, 0.55 / max(L, 1e-3));
          vec3 s = vec3(0.0); float w = 1.0, tot = 0.0; vec2 p = vUv;
          for (int i = 0; i < 24; i++) { s += texture2D(tSrc, p).rgb * w; tot += w; w *= 0.93; p += d / 24.0; }
          gl_FragColor = vec4(s / tot, 1.0); }`,
    });
    this.final = new THREE.ShaderMaterial({
      uniforms: {
        tScene: { value: null }, tRays: { value: null }, uRays: { value: rays ? 1 : 0 }, uSun: { value: this.sunUV }, uAspect: { value: 1 },
        uExposure: { value: 1.45 }, uTop: { value: 1 }, uGrain: { value: 0.012 },
        uHaze: { value: new THREE.Color(1.0, 0.78, 0.5) }, uRaysK: { value: 1 }, uRain: { value: 0 }, uTime: { value: 0 }, uNight: { value: 0 }, uDim: { value: 0 },
        tBright: { value: null }, uPx: { value: new THREE.Vector2(1, 1) },
      },
      vertexShader: FULL, depthTest: false, depthWrite: false,
      fragmentShader: `uniform sampler2D tScene, tRays, tBright; uniform float uRays, uAspect, uExposure, uTop, uGrain, uRaysK, uRain, uTime, uNight, uDim; uniform vec2 uSun, uPx; uniform vec3 uHaze; varying vec2 vUv;
        vec3 aces(vec3 v){ v *= 0.6; return clamp((v * (2.51 * v + 0.03)) / (v * (2.43 * v + 0.59) + 0.14), 0.0, 1.0); }
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        vec3 srgb(vec3 c){ return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
        void main(){
          vec3 c = texture2D(tScene, vUv).rgb * uExposure;
          vec2 d = (vUv - uSun) * vec2(uAspect, 1.0);
          float toward = exp(-length(d) * 1.1);
          // Warm air between us and the far ground, thickest toward the sun.
          vec3 haze = uHaze;
          c += haze * (0.005 + 0.05 * toward) * smoothstep(0.3, 1.0, vUv.y) * uTop;
          // The side of the frame toward the sun glows, as a lens does looking into low light.
          vec2 sd = normalize((uSun - 0.5) * vec2(uAspect, 1.0) + 1e-4);
          float side = clamp(dot((vUv - 0.5) * vec2(uAspect, 1.0), sd) * 1.4 + 0.15, 0.0, 1.0);
          // Shafts: the glow broken into rays fanning from the sun, through the haze.
          float ang = atan(d.y, d.x);
          float streak = 0.55 + 0.45 * sin(ang * 61.0 + sin(ang * 17.0) * 2.3) * sin(ang * 23.0 + 1.7);
          c += haze * side * side * 0.07 * uTop * uRaysK * mix(1.0, streak * 1.5, 0.7);
          c += texture2D(tRays, vUv).rgb * haze * 2.4 * uRays * uRaysK;
          // Bloom: a soft halo round the brightest things (lanterns at night, glints by day).
          vec3 b = vec3(0.0);
          for (int i = 0; i < 8; i++) { float a = float(i) * 0.785; b += texture2D(tBright, vUv + vec2(cos(a), sin(a)) * uPx * 3.0).rgb + texture2D(tBright, vUv + vec2(cos(a + 0.39), sin(a + 0.39)) * uPx * 7.0).rgb * 0.6; }
          c += b / 12.8 * (0.35 + uNight * 0.9);
          // Rain: fine slanting streaks.
          if (uRain > 0.0) {
            vec2 r = vec2(vUv.x * uAspect * 90.0 + vUv.y * 9.0, vUv.y * 3.0 + uTime * 5.5);
            float col = floor(r.x), ph = h(vec2(col, 1.0));
            float y = fract(r.y + ph * 7.0);
            float streak = smoothstep(0.0, 0.03, y) * smoothstep(0.22, 0.0, y) * step(0.55, h(vec2(col, floor(r.y + ph * 7.0)))) * smoothstep(0.5, 0.0, abs(fract(r.x) - 0.5));
            c += vec3(0.7, 0.75, 0.8) * streak * 0.12 * min(uRain, 1.5) * (0.4 + 0.6 * (1.0 - uNight));
            c = mix(c, c * vec3(0.92, 0.95, 1.0), uRain * 0.3);
          }
          c = aces(c);
          c = srgb(c);
          // Grade: warm highlights, brown lifted shadows, a little less saturation, an S curve.
          float l = dot(c, vec3(0.299, 0.587, 0.114));
          c = mix(vec3(l), c, 0.8);
          // Split tone: warm light, cool shade, so the picture is not one flat orange.
          vec3 warm = mix(vec3(1.05, 0.99, 0.9), vec3(0.95, 0.98, 1.05), uNight);
          // ...but light that is already cool (the far air, the sky) stays cool: warming it
          // too would grey the aerial perspective into a muddy beige.
          warm = mix(warm, vec3(0.97, 1.0, 1.06), clamp((c.b - c.r) * 8.0, 0.0, 1.0));
          c = pow(c, vec3(1.04)) * mix(vec3(0.86, 0.93, 1.14), warm, smoothstep(0.1, 0.5, l)) + vec3(0.012, 0.013, 0.018) * (1.0 - l);
          // A gentle S curve; the shade is lifted toward a cool sky blue-violet so detail in long
          // shadows stays readable rather than crushing to black.
          c = mix(c, c * c * (3.0 - 2.0 * c), 0.22);
          c += vec3(0.03, 0.036, 0.07) * pow(1.0 - l, 3.0) * (1.0 - uNight * 0.7);
          // Lens: corners fall away, fine grain.
          vec2 q = (vUv - 0.5) * vec2(uAspect, 1.0) / max(uAspect, 1.0);
          c *= mix(0.62, 1.0, smoothstep(0.9, 0.25, length(q)));
          c += (h(vUv * 911.7) - 0.5) * uGrain;
          c = mix(c, c * 0.55, uDim);
          gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
        }`,
    });
  }
  setSize(w, h) {
    this.target.setSize(w, h);
    for (const s of this.small) s.setSize(Math.max(4, Math.round(w / 4)), Math.max(4, Math.round(h / 4)));
    this.final.uniforms.uAspect.value = this.smear.uniforms.uAspect.value = w / h;
    this.final.uniforms.uPx.value.set(4 / w, 4 / h);
  }
  /// Where the sun is on the screen (it may be far off the edge), for the haze and shafts.
  aim(camera, sunDir) {
    const p = camera.position.clone().addScaledVector(sunDir, 5000).project(camera);
    const behind = camera.getWorldDirection(new THREE.Vector3()).dot(sunDir) < -0.2;
    this.sunUV.set(p.x * 0.5 + 0.5, p.y * 0.5 + 0.5);
    if (behind || !isFinite(p.x)) this.sunUV.set(0.5, 3);
    // From straight above the sun is beside us, and the haze would be wrong.
    this.final.uniforms.uTop.value = THREE.MathUtils.clamp((camera.getWorldDirection(new THREE.Vector3()).y + 0.98) * 6, 0, 1);
  }
  /// Light and air for the time of day and weather.
  mood({ exposure, haze, rays, rain, night }) {
    const u = this.final.uniforms;
    u.uExposure.value = exposure; u.uHaze.value.copy(haze); u.uRaysK.value = rays; u.uRain.value = rain; u.uNight.value = night;
  }
  render(scene, camera, time = 0) {
    const r = this.renderer;
    this.final.uniforms.uTime.value = time;
    r.setRenderTarget(this.target); r.render(scene, camera);
    {
      this.quad.material = this.bright; this.bright.uniforms.tScene.value = this.target.texture;
      r.setRenderTarget(this.small[0]); r.render(this.flat, this.cam);
      if (this.rays) {
        this.quad.material = this.smear; this.smear.uniforms.tSrc.value = this.small[0].texture;
        r.setRenderTarget(this.small[1]); r.render(this.flat, this.cam);
      }
    }
    this.quad.material = this.final;
    this.final.uniforms.tScene.value = this.target.texture; this.final.uniforms.tRays.value = this.small[1].texture; this.final.uniforms.tBright.value = this.small[0].texture;
    r.setRenderTarget(null); r.render(this.flat, this.cam);
  }
  dispose() { this.target.dispose(); for (const s of this.small) s.dispose(); this.quad.geometry.dispose(); for (const m of [this.bright, this.smear, this.final]) m.dispose(); }
}
