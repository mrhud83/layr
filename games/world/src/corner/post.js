// The lens for the street corner. The frame is drawn once into a multisampled high-range
// picture (multisampling also smooths the cut-out edges of leaves). Then, at half size, shade
// where surfaces meet (ambient occlusion, from the depth alone, so no second drawing of the
// scene), and one last pass: that shade, shafts of low sun through the haze, a filmic tone
// curve that keeps the shadows open, a warm/cool grade and soft corners.
import * as THREE from "three";
import { Ink } from "./ink.js";

const FULL = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

export class Post {
  constructor(renderer, { samples = 4, phone = false } = {}) {
    this.r = renderer; this.phone = phone;
    const depth = new THREE.DepthTexture(4, 4); depth.type = THREE.UnsignedIntType;
    this.main = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples, depthTexture: depth, depthBuffer: true });
    this.aoA = new THREE.WebGLRenderTarget(4, 4, { type: THREE.UnsignedByteType, depthBuffer: false });
    this.aoB = new THREE.WebGLRenderTarget(4, 4, { type: THREE.UnsignedByteType, depthBuffer: false });
    this.rays = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false });
    this.bloomA = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false });
    this.bloomB = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false });
    this.focus = 60;
    // the air: haze thickening low down and toward the sun, morning/evening mist in the hollows,
    // slow cloud shadows on the land. Set from the hour and the wind (main.js).
    this.air = {
      uViewInv: { value: new THREE.Matrix4() }, uCamPos: { value: new THREE.Vector3() }, uSunW: { value: new THREE.Vector3(0, 1, 0) },
      uSunC: { value: new THREE.Color(1, 0.8, 0.6) }, uFogC: { value: new THREE.Color(0.55, 0.6, 0.68) }, uFogD: { value: 0.0035 },
      uFogH: { value: 28 }, uFogNear: { value: 1 }, uFogBase: { value: 0 }, uMist: { value: 0 }, uCloud: { value: 0.5 }, uWindT: { value: new THREE.Vector2() },
    };
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false;
    this.flat = new THREE.Scene(); this.flat.add(this.quad);
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.sunUV = new THREE.Vector3(0.5, 1.2, 0);
    const common = this.common = { tDepth: { value: depth }, uProjInv: { value: new THREE.Matrix4() }, uProj: { value: new THREE.Matrix4() }, uPx: { value: new THREE.Vector2() } };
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
          // the radius grows with distance (to 7 m), so from the air the shade still gathers under
          // eaves, at wall feet and between houses, not only at arm's length
          float rad = uRadius * clamp(-P.z / 35.0, 1.0, 5.0);
          float rs = rad * uProj[1][1] / max(-P.z, 0.5) * 0.5;
          float a0 = h(gl_FragCoord.xy) * 6.2832, occ = 0.0;
          const int S = 12;
          for (int i = 0; i < S; i++) {
            float fi = (float(i) + 0.5) / float(S), a = a0 + float(i) * 2.39996;
            vec2 o = vec2(cos(a), sin(a)) * rs * sqrt(fi) * vec2(uPx.y / uPx.x, 1.0);
            vec3 Q = viewAt(vUv + o), v = Q - P; float L = length(v);
            occ += max(dot(N, v / max(L, 1e-4)) - 0.08, 0.0) * smoothstep(rad * 1.6, rad * 0.4, L);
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
          for (int i = 0; i < 28; i++) { float sky = step(0.9999, texture2D(tDepth, p).r); vec3 c = texture2D(tScene, p).rgb; float cs = c.r + c.g + c.b; c = (cs >= 0.0 && cs < 1.8e5) ? min(c, vec3(64.0)) : vec3(0.0); s += c * sky * smoothstep(0.6, 2.5, dot(c, vec3(0.3, 0.59, 0.11))) * w; tot += w; w *= 0.94; p += d / 28.0; }
          gl_FragColor = vec4(s / tot, 1.0); }`,
    });
    // bloom: the brightest parts, a quarter size, blurred wide
    this.brightMat = new THREE.ShaderMaterial({
      uniforms: { tScene: { value: this.main.texture } }, vertexShader: FULL, depthTest: false, depthWrite: false,
      fragmentShader: `uniform sampler2D tScene; varying vec2 vUv;
        // (a NaN or infinity in one pixel of the frame would be blurred into a black square: held out here)
        void main(){ vec3 c = texture2D(tScene, vUv).rgb; float l = dot(c, vec3(0.3, 0.59, 0.11));
          if (!(l >= 0.0 && l < 6e4)) c = vec3(0.0); c = clamp(c, 0.0, 64.0); l = dot(c, vec3(0.3, 0.59, 0.11));
          gl_FragColor = vec4(c * smoothstep(0.9, 2.6, l), 1.0); }`,
    });
    this.bblurMat = new THREE.ShaderMaterial({
      uniforms: { tIn: { value: null }, uDir: { value: new THREE.Vector2() } }, vertexShader: FULL, depthTest: false, depthWrite: false,
      fragmentShader: `uniform sampler2D tIn; uniform vec2 uDir; varying vec2 vUv;
        void main(){ vec3 s = vec3(0.0); float w = 0.0; for (int i = -6; i <= 6; i++) { float k = exp(-float(i * i) / 14.0); s += texture2D(tIn, vUv + uDir * float(i) * 1.5).rgb * k; w += k; } gl_FragColor = vec4(s / w, 1.0); }`,
    });
    this.finalMat = new THREE.ShaderMaterial({
      uniforms: { ...common, ...this.air, uInk: { value: +(new URLSearchParams(location.search).get("ink") ?? 0) }, uInkD: { value: new THREE.Vector2(120, 330) }, uFull: { value: new THREE.Vector2(1, 1) }, tBloom: { value: this.bloomA.texture }, uBloom: { value: 0.22 }, uTimeA: { value: 0 },
        tScene: { value: this.main.texture }, tAO: { value: this.aoA.texture }, tRays: { value: this.rays.texture }, uExposure: { value: 1.0 }, uAO: { value: 0.6 }, uSun: { value: this.sunUV }, uAspect: { value: 1 }, uRays: { value: 0.5 }, uTime: { value: 0 },
        uTorch: { value: Array.from({ length: 8 }, () => new THREE.Vector4()) }, uTorchN: { value: 0 }, uMoonAmb: { value: 0.05 }, uSnow: { value: 0 }, uTorchK: { value: 0 }, uRain: { value: 0 }, uSnowFall: { value: 0 }, uWet: { value: 0 }, uFlash: { value: 0 }, uSlant: { value: 0.1 }, uShade: { value: 0 }, uMood: { value: 1 }, uFocus: { value: 60 } },
      vertexShader: FULL, depthTest: false, depthWrite: false,
      fragmentShader: `uniform sampler2D tScene, tAO, tRays, tBloom; uniform float uExposure, uAO, uAspect, uRays, uTime, uBloom, uTimeA; uniform vec3 uSun; varying vec2 vUv;
        uniform float uInk; uniform vec2 uInkD, uFull; uniform float uTorchN, uMoonAmb, uSnow, uTorchK, uRain, uSnowFall, uWet, uFlash, uSlant, uShade, uMood, uFocus; uniform vec4 uTorch[8];
        ${VIEWPOS}
        uniform mat4 uViewInv; uniform vec3 uCamPos, uSunW, uSunC, uFogC; uniform float uFogD, uFogH, uFogNear, uFogBase, uMist, uCloud; uniform vec2 uWindT;
        float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1, 0), vec2(127.1, 311.7))) * 43758.5);
          float c = fract(sin(dot(i + vec2(0, 1), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + vec2(1, 1), vec2(127.1, 311.7))) * 43758.5);
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
        // haze along a ray through air thinning with height: the closed form of the integral
        float hazeAlong(float dist, float y0, float y1, float d0, float H, float base){
          float dy = y1 - y0, k = abs(dy) > 0.01 ? (1.0 - exp(-dy / H)) / (dy / H) : 1.0;
          return 1.0 - exp(-d0 * exp(-(y0 - base) / H) * dist * k); }
        // filmic curve (ACES fit) with an open toe: shade stays readable
        vec3 aces(vec3 v){ return clamp((v * (2.51 * v + 0.03)) / (v * (2.43 * v + 0.59) + 0.14), 0.0, 1.0); }
        vec3 srgb(vec3 c){ return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        vec3 safe(vec3 c){ float s = c.r + c.g + c.b; return (s >= 0.0 && s < 1.8e5) ? clamp(c, 0.0, 6e4) : vec3(0.0); }
        void main(){
          // (a pixel the scene left as NaN or infinity is shown as its neighbours' dark, never spread)
          vec3 c = safe(texture2D(tScene, vUv).rgb);
          // a lens's crispness: the fine detail lifted against its neighbours, held small so no halos
          { vec3 nb = (safe(texture2D(tScene, vUv + vec2(uPx.x, 0.0)).rgb) + safe(texture2D(tScene, vUv - vec2(uPx.x, 0.0)).rgb) + safe(texture2D(tScene, vUv + vec2(0.0, uPx.y)).rgb) + safe(texture2D(tScene, vUv - vec2(0.0, uPx.y)).rgb)) * 0.25;
            c = max(c + clamp(c - nb, -0.06 - 0.1 * c, 0.06 + 0.1 * c) * 0.6, 0.0); }
          float ao = texture2D(tAO, vUv).r;
          float lum = dot(c, vec3(0.3, 0.59, 0.11));
          c *= mix(1.0, ao, uAO * (1.0 - 0.5 * smoothstep(0.6, 2.0, lum)));
          // the air between the eye and the surface
          float dz = texture2D(tDepth, vUv).r;
          vec3 P = viewAt(vUv); vec3 Wp = (uViewInv * vec4(P, 1.0)).xyz;
          vec3 rd = normalize(Wp - uCamPos);
          float dist = dz >= 1.0 ? 2500.0 : length(P);
          float y1 = dz >= 1.0 ? uCamPos.y + rd.y * 2500.0 : Wp.y;
          // Far off, where the detail is cheaper, the picture turns by degrees into an inked
          // drawing: contour lines where depth jumps or surfaces fold (thinner further off),
          // hatching in the shade, anchored to the world in octaves of its own spacing so it
          // neither swims nor shimmers; the colour flattens a little toward warm paper (below).
          float inkK = dz < 1.0 ? smoothstep(uInkD.x, uInkD.y, dist) * uInk : 0.0;
          if (inkK > 0.001) {
            float wpx = mix(1.4, 0.8, smoothstep(250.0, 650.0, dist));
            vec2 ox = vec2(uFull.x * wpx, 0.0), oy = vec2(0.0, uFull.y * wpx);
            vec3 Pr = viewAt(vUv + ox), Pl = viewAt(vUv - ox), Pu = viewAt(vUv + oy), Pd = viewAt(vUv - oy);
            float z = max(0.5, -P.z);
            float dd = abs(Pr.z + Pl.z - 2.0 * P.z) + abs(Pu.z + Pd.z - 2.0 * P.z);
            float de = smoothstep(0.012, 0.045, dd / z);
            vec3 na = normalize(cross(Pr - P, Pu - P)), nb2 = normalize(cross(Pl - P, Pd - P));
            float ce = smoothstep(0.18, 0.5, 1.0 - dot(na, nb2)) * (1.0 - de);
            float line = max(de, ce * 0.8) * mix(0.85, 0.5, smoothstep(300.0, 800.0, dist));
            // hatching where it is in shade: two directions in the deep shade
            float pxm = 2.0 * z * uFull.y / uProj[1][1], o = log2(pxm * 5.0), fo = fract(o), sp = exp2(floor(o));
            float s1 = dot(Wp, vec3(0.62, 0.48, 0.62)), s2 = dot(Wp, vec3(-0.62, 0.48, 0.62));
            #define HL(t) (smoothstep(0.38, 0.47, abs(fract(t) - 0.5)))
            float h1 = mix(HL(s1 / sp), HL(s1 / (sp * 2.0)), fo), h2 = mix(HL(s2 / sp), HL(s2 / (sp * 2.0)), fo);
            float sh = 1.0 - smoothstep(0.05, 0.32, lum), deep2 = 1.0 - smoothstep(0.02, 0.12, lum);
            float hatch = max(h1 * sh, h2 * deep2);
            c *= 1.0 - inkK * clamp(line * 0.78 + hatch * 0.42, 0.0, 0.85);
          }
          if (dz < 1.0) {
            // slow cloud shadows crossing the land
            float cl = n2(Wp.xz / 85.0 + uWindT) * 0.65 + n2(Wp.xz / 31.0 + uWindT * 1.6) * 0.35;
            c *= 1.0 - uCloud * 0.42 * smoothstep(0.48, 0.72, cl) * smoothstep(0.05, 0.6, lum);
          }
          // the live weather and the night: snow lying on what faces up (only when it has really snowed); torches burning by doors
          if ((uSnow > 0.001 || uTorchK > 0.001) && dz < 1.0) {
            vec3 Pr = viewAt(vUv + vec2(uPx.x, 0.0)), Pl = viewAt(vUv - vec2(uPx.x, 0.0)), Pu = viewAt(vUv + vec2(0.0, uPx.y)), Pd = viewAt(vUv - vec2(0.0, uPx.y));
            vec3 ddx = abs(Pr.z - P.z) < abs(P.z - Pl.z) ? Pr - P : P - Pl, ddy = abs(Pu.z - P.z) < abs(P.z - Pd.z) ? Pu - P : P - Pd;
            vec3 Nw = normalize(mat3(uViewInv) * normalize(cross(ddx, ddy)));
            // the ground draws its own snow, with tracks in it (it marks itself with alpha 0)
            if (uSnow > 0.001 && texture2D(tScene, vUv).a > 0.25) {
              float up = smoothstep(0.35, 0.8, Nw.y);
              float brk = n2(Wp.xz * 1.3) * 0.55 + n2(Wp.xz * 5.0 + 7.0) * 0.3 + n2(Wp.xz * 17.0) * 0.15;
              // as snow builds up it closes over the breaks: thin and patchy first, whole later
              float snow = smoothstep(0.3, 0.5, brk * 0.6 + up * 0.62 - (1.0 - uSnow) * 0.45) * up * smoothstep(0.3, 0.7, ao) * min(1.0, uSnow * 1.6);
              float lit = smoothstep(0.1, 0.55, lum);
              vec3 sc = mix(vec3(0.3, 0.37, 0.52), vec3(0.98, 0.95, 0.9) * (0.45 + 0.55 * max(dot(Nw, uSunW), 0.0)), lit);
              sc *= 0.86 + 0.14 * n2(Wp.xz * 3.0) * n2(Wp.xz * 11.0 + 4.0) + 0.06 * n2(Wp.xz * 40.0);
              snow *= 0.82 + 0.18 * smoothstep(0.2, 0.6, n2(Wp.xz * 0.6));
              c = mix(c, sc, snow);
              // what is not under snow is frosted and dulled
              c = mix(c, vec3(dot(c, vec3(0.3, 0.59, 0.11))) * vec3(0.92, 0.96, 1.05), 0.45 * (1.0 - snow) * uSnow);
            }
            if (uTorchK > 0.001) {
              vec3 alb = clamp(c / uMoonAmb, 0.0, 1.2), add = vec3(0.0);
              for (int i = 0; i < 8; i++) { if (float(i) >= uTorchN) break;
                vec3 L = uTorch[i].xyz - Wp; float d2 = dot(L, L);
                float fl = 0.85 + 0.15 * sin(uTimeA * 9.0 + float(i) * 2.1) * sin(uTimeA * 5.3 + float(i));
                add += uTorch[i].w * fl / (d2 + 0.5) * smoothstep(400.0, 30.0, d2) * (max(dot(Nw, L * inversesqrt(d2)), 0.0) * 0.85 + 0.15); }
              c += (alb * 0.75 + 0.03) * add * vec3(1.0, 0.55, 0.22) * uTorchK;
            }
          }
          if (uTorchK > 0.001) {
            for (int i = 0; i < 8; i++) { if (float(i) >= uTorchN) break;
              vec3 tp = uTorch[i].xyz - uCamPos; float tt = dot(tp, rd);
              if (tt > 0.0 && tt < dist + 0.3) { float rr = length(tp - rd * tt); float fl = 0.8 + 0.2 * sin(uTimeA * 11.0 + float(i) * 3.0);
                c += uTorchK * vec3(1.0, 0.6, 0.25) * fl * (exp(-rr * rr / 0.012) * 9.0 + exp(-rr / 0.9) * 0.5 + exp(-rr / 3.0) * 0.12); }
            }
          }
          float sunAmt = max(dot(rd, uSunW), 0.0);
          vec3 inscat = uFogC * (1.0 + 0.25 * rd.y) + uSunC * (pow(sunAmt, 2.0) * 0.3 + pow(sunAmt, 6.0) * 0.8 + pow(sunAmt, 48.0) * 0.9);
          // the first 45 m of air stay clear: haze gathers beyond, over the far town
          float fog = hazeAlong(max(dist - max(32.0, min(uFocus * 1.15, 420.0)) * uFogNear, 0.0), uCamPos.y, max(y1, uFogBase - 18.0), uFogD * mix(1.0, 0.32, smoothstep(uFogBase - 25.0, uFogBase - 110.0, y1)), uFogH, uFogBase);   // (the land far below the cliffs is hazed by its distance, not by the depth of air over it)
          if (dz >= 1.0) fog *= 0.55;
          float mist = dz < 1.0 ? hazeAlong(max(dist - 40.0, 0.0), uCamPos.y, max(y1, uFogBase - 1.5), 0.02 * uMist, 1.6, uFogBase + 0.3) * (1.0 - smoothstep(uFogBase - 0.5, uFogBase + 4.0, Wp.y)) * smoothstep(uFogBase - 20.0, uFogBase - 6.0, Wp.y) : 0.0;
          c = mix(c, inscat, clamp(fog, 0.0, 1.0));
          // shafts of low sun through the haze, fanning out from the sun (on or off the picture):
          // stripes in angle round the sun's place on screen, as deep as the air is thick
          { vec2 sd = (vUv - uSun.xy) * vec2(uAspect, 1.0); float ang = atan(sd.y, sd.x);
            float st = n2(vec2(ang * 13.0, uTimeA * 0.05)) * 0.65 + n2(vec2(ang * 31.0, 3.0)) * 0.35;
            float shaft = smoothstep(0.35, 0.85, st) * smoothstep(-0.1, 0.5, sunAmt);
            float deep = clamp(fog * 3.5 + 0.3 * smoothstep(15.0, 60.0, dist), 0.0, 1.0) * (dz >= 1.0 ? 0.4 : 1.0);
            c += uSunC * shaft * deep * uRays * 0.45; }
          c = mix(c, uFogC * 1.15 + uSunC * 0.35 * pow(sunAmt, 3.0), clamp(mist * 0.85, 0.0, 0.85));
          // wet walls and roofs a little darker in rain
          if (dz < 1.0) c *= 1.0 - 0.18 * uWet;
          // falling rain: thin streaks, slanted by the wind, in two depths
          if (uRain > 0.001) {
            for (int L = 0; L < 2; L++) { float k = L == 0 ? 140.0 : 260.0, sp = L == 0 ? 3.2 : 2.4;
              vec2 q = vec2((vUv.x * uAspect + vUv.y * uSlant) * k, vUv.y * k * 0.045 + uTimeA * sp);
              float col = floor(q.x), hh = h(vec2(col, float(L) * 7.0)), yy = q.y + hh * 9.0;
              float y = fract(yy), s = smoothstep(0.0, 0.05, y) * smoothstep(0.3, 0.05, y) * (1.0 - smoothstep(0.05, 0.3, abs(fract(q.x) - 0.5)));
              s *= step(1.0 - uRain * 0.65, h(vec2(col * 1.7, floor(yy))));
              c += (uFogC * 1.1 + 0.04) * s * (L == 0 ? 0.3 : 0.2); }
          }
          // falling snow: soft flakes drifting down in three depths
          if (uSnowFall > 0.001) {
            for (int L = 0; L < 3; L++) { float fl = float(L), k = 12.0 + fl * 9.0;
              vec2 g = vec2(vUv.x * uAspect, vUv.y) * k; g.y += uTimeA * (0.9 - fl * 0.2); g.x += sin(uTimeA * 0.6 + g.y * 0.7 + fl) * 0.25 - uTimeA * uSlant * 0.8;
              vec2 cell = floor(g), f = fract(g) - 0.5, o = vec2(h(cell + fl), h(cell + 3.1 + fl)) - 0.5;
              float r = 0.05 - fl * 0.012, d = length(f - o * 0.6);
              c += vec3(0.9, 0.93, 1.0) * (0.35 + 0.65 * (1.0 - uFlash)) * smoothstep(r, r * 0.25, d) * step(1.0 - uSnowFall * 0.85, h(cell + 7.7 + fl)) * (0.9 - fl * 0.2); }
          }
          c *= 1.0 + uFlash * 2.2;
          c += texture2D(tBloom, vUv).rgb * uBloom;
          c += texture2D(tRays, vUv).rgb * uRays * vec3(1.0, 0.82, 0.55) * uSun.z;
          c *= uExposure;
          // the mood: warm golden air, thicker with distance and toward the sun, with soft rays
          // fanning from the sun (on or off the picture), as a lens sees looking into low light
          { vec2 d = (vUv - uSun.xy) * vec2(uAspect, 1.0); float toward = exp(-length(d) * 1.1), sunK = clamp(uRays * 2.0, 0.0, 1.0);
            vec3 haze = mix(vec3(0.62, 0.56, 0.48), vec3(1.0, 0.78, 0.5), sunK);
            c += haze * (0.02 + 0.16 * toward * sunK) * smoothstep(min(uFocus * 1.25, 480.0), min(uFocus * 2.2, 900.0), dist) * uMood;
            vec2 sdir = normalize((uSun.xy - 0.5) * vec2(uAspect, 1.0) + 1e-4);
            float side = clamp(dot((vUv - 0.5) * vec2(uAspect, 1.0), sdir) * 1.4 + 0.15, 0.0, 1.0);
            float ang = atan(d.y, d.x), streak = 0.55 + 0.45 * sin(ang * 61.0 + sin(ang * 17.0) * 2.3) * sin(ang * 23.0 + 1.7);
            c += haze * side * side * side * 0.07 * uMood * sunK * mix(1.0, streak * 1.5, 0.7); }
          // a soft glow of low sun at the frame's edge toward it, as a lens sees looking near the light
          { vec2 sdir2 = normalize((uSun.xy - 0.5) * vec2(uAspect, 1.0) + 1e-4), pq = (vUv - 0.5) * vec2(uAspect, 1.0);
            float edge = smoothstep(0.25, 0.75, length(pq)) * pow(max(dot(normalize(pq + 1e-4), sdir2), 0.0), 3.0);
            c += vec3(1.0, 0.8, 0.52) * edge * 0.22 * uMood * clamp(uRays * 2.0, 0.0, 1.0); }
          // grade: warm light, cooler shade, a lifted floor so nothing is crushed to black
          float l = dot(c, vec3(0.3, 0.59, 0.11));
          // (a scene mostly in shade keeps its shade less blue and gets more mid-tone bite)
          // (warmth on what the sun lights only: mid-tones keep their own colour, so it is not a beige wash)
          c = mix(c * mix(vec3(0.9, 0.96, 1.06), vec3(0.96, 0.98, 1.02), uShade), c * vec3(1.14, 1.0, 0.8), smoothstep(0.1, 0.75, l));
          c = aces(c * 0.92); c = mix(c, c * c * (3.0 - 2.0 * c), (0.5 + 0.35 * uShade) * (1.0 - uMood));   // a little more bite in the mid-tones
          c = c * 0.965 + 0.012;
          float sat = mix(1.12, 1.0, uMood); float g = dot(c, vec3(0.3, 0.59, 0.11)); c = mix(vec3(g), c, sat);
          vec2 q = (vUv - 0.5) * vec2(uAspect, 1.0); c *= mix(1.0 - 0.28 * smoothstep(0.35, 0.95, length(q)), mix(0.42, 1.0, smoothstep(0.85, 0.2, length(q) / max(uAspect, 1.0))), uMood);
          if (inkK > 0.001) {   // flatter, warmer colour far off, as a wash on paper
            vec3 q = floor(c * 7.0 + 0.5) / 7.0; c = mix(c, q, 0.3 * inkK);
            c = mix(c, vec3(dot(c, vec3(0.3, 0.59, 0.11))) * vec3(1.1, 0.98, 0.8) + vec3(0.03, 0.025, 0.015), 0.28 * inkK);
          }
          c = srgb(c);
          // the town's grade: warm highlights, brown lifted shadows, a little less colour, an S curve
          { float l2 = dot(c, vec3(0.299, 0.587, 0.114)); vec3 g = mix(vec3(l2), c, 0.9);
            g = pow(max(g, 0.0), vec3(1.1)) * mix(vec3(0.98, 0.99, 1.0), vec3(1.06, 0.99, 0.88), smoothstep(0.25, 0.8, l2)) + vec3(0.012, 0.008, 0.004) * (1.0 - l2);
            g = mix(g, g * g * (3.0 - 2.0 * g), 0.55); c = mix(c, g, uMood); }
          c += (h(vUv * 911.0 + uTime) - 0.5) * (1.0 + 2.0 * uMood) / 255.0;   // fine grain
          gl_FragColor = vec4(c, 1.0);
        }`,
    });
  }
  /// Ink and wash over the frame (ink.js, ?inkwash=1): 0 off (the default), 1 the medium hand.
  setInk(k) {
    if (!this.ink) { if (!(k > 0)) return; this.ink = new Ink(this, { phone: this.phone }); if (this.w) this.ink.setSize(this.w, this.h); }
    this.ink.set(k);
  }
  setSize(w, h) {
    this.w = w; this.h = h;
    if (this.ink) this.ink.setSize(w, h);
    this.main.setSize(w, h);
    const hw = Math.max(1, w >> 1), hh = Math.max(1, h >> 1);
    this.aoA.setSize(hw, hh); this.aoB.setSize(hw, hh);
    this.rays.setSize(Math.max(1, w >> 2), Math.max(1, h >> 2));
    this.bloomA.setSize(Math.max(1, w >> 2), Math.max(1, h >> 2)); this.bloomB.setSize(Math.max(1, w >> 2), Math.max(1, h >> 2));
    this.bpx = [4 / w, 4 / h];
    for (const m of [this.aoMat, this.blurMat]) m.uniforms.uPx.value.set(1 / hw, 1 / hh);
    this.finalMat.uniforms.uAspect.value = this.raysMat.uniforms.uAspect.value = w / h;
    this.finalMat.uniforms.uFull.value.set(1 / w, 1 / h);
  }
  pass(mat, target) { this.quad.material = mat; this.r.setRenderTarget(target); this.r.render(this.flat, this.cam); }
  render(scene, camera, t = 0, sunWorld = null) {
    const r = this.r;
    r.setRenderTarget(this.main); r.render(scene, camera);
    for (const m of [this.aoMat, this.blurMat, this.finalMat]) { m.uniforms.uProjInv.value.copy(camera.projectionMatrixInverse); m.uniforms.uProj.value.copy(camera.projectionMatrix); }
    this.air.uViewInv.value.copy(camera.matrixWorld); this.air.uCamPos.value.setFromMatrixPosition(camera.matrixWorld);
    this.pass(this.brightMat, this.bloomA);
    this.bblurMat.uniforms.tIn.value = this.bloomA.texture; this.bblurMat.uniforms.uDir.value.set(this.bpx[0], 0); this.pass(this.bblurMat, this.bloomB);
    this.bblurMat.uniforms.tIn.value = this.bloomB.texture; this.bblurMat.uniforms.uDir.value.set(0, this.bpx[1]); this.pass(this.bblurMat, this.bloomA);
    this.pass(this.aoMat, this.aoA);
    this.blurMat.uniforms.tAO.value = this.aoA.texture; this.blurMat.uniforms.uDir.value.set(this.aoMat.uniforms.uPx.value.x, 0); this.pass(this.blurMat, this.aoB);
    this.blurMat.uniforms.tAO.value = this.aoB.texture; this.blurMat.uniforms.uDir.value.set(0, this.aoMat.uniforms.uPx.value.y); this.pass(this.blurMat, this.aoA);
    if (sunWorld) {
      const p = sunWorld.clone().project(camera);
      this.sunUV.set(p.x * 0.5 + 0.5, p.y * 0.5 + 0.5, p.z < 1 ? 1 : 0); this.finalMat.uniforms.uTimeA.value = t;
      this.pass(this.raysMat, this.rays);
    }
    this.finalMat.uniforms.uTime.value = t % 7; this.finalMat.uniforms.uFocus.value = this.focus; { const k0 = Math.max(170, (this.focus || 0) * 1.25); this.finalMat.uniforms.uInkD.value.set(k0, k0 + 240); }
    const ink = this.ink && this.ink.on;
    this.pass(this.finalMat, ink ? this.ink.src : null);
    if (ink) this.ink.render(this.ink.src.texture, this.focus, camera);
  }
}
