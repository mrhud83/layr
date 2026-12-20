// Hex-tile stochastic sampling, after Mikkelsen, "Practical Real-Time Hex-Tiling" (2022): a photo
// texture is sampled as three copies on a triangle grid, each copy shifted (and, where the surface
// has no grain, turned) at random per cell, and the three blended with sharpened weights. The
// tile's own pattern survives but its repeat never lines up, from the sky down to the street.
// Gradients are carried through the turn, so mip levels stay continuous across cell edges.
export const HEX_GLSL = `
vec2 hxHash(vec2 p){ return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
struct HX { vec2 uv0; vec2 uv1; vec2 uv2; vec2 dx0; vec2 dx1; vec2 dx2; vec2 dy0; vec2 dy1; vec2 dy2; vec3 a; vec3 w; };
vec2 hxRot(vec2 p, float a){ float c = cos(a), s = sin(a); return vec2(c * p.x - s * p.y, s * p.x + c * p.y); }
// turn: 0 no turn (grained or coursed surfaces), 1 any turn, -1 half turns only (rubble in courses)
// quant: offsets snapped to a fraction of the tile (tiles in courses stay in their courses); 0 free
// cell: cells per tile (about 1 breaks a tile into three or four patches)
HX hxSetup(vec2 uv, float turn, vec2 quant, float cell){
  HX h; vec2 g = uv * 3.4641016 * cell;
  vec2 sk = vec2(g.x, -0.57735027 * g.x + 1.15470054 * g.y);
  vec2 b = floor(sk); vec3 t = vec3(fract(sk), 0.0); t.z = 1.0 - t.x - t.y;
  float s = step(0.0, -t.z), s2 = 2.0 * s - 1.0;
  vec3 w = vec3(-t.z * s2, s - t.y * s2, s - t.x * s2);
  vec2 v0 = b + vec2(s), v1 = b + vec2(s, 1.0 - s), v2 = b + vec2(1.0 - s, s);
  w = pow(max(w, 0.0), vec3(6.0)); h.w = w / (w.x + w.y + w.z + 1e-6);
  vec2 dx = dFdx(uv), dy = dFdy(uv);
  vec2 r0 = hxHash(v0), r1 = hxHash(v1), r2 = hxHash(v2);
  vec3 a = turn > 0.5 ? vec3(r0.x, r1.x, r2.x) * 6.2831853 : turn < -0.5 ? floor(vec3(r0.x, r1.x, r2.x) * 2.0) * 3.1415927 : vec3(0.0);
  vec2 o0 = fract(vec2(r0.y, r0.x * 7.31)), o1 = fract(vec2(r1.y, r1.x * 7.31)), o2 = fract(vec2(r2.y, r2.x * 7.31));
  if (quant.x > 0.0) { o0 = floor(o0 * quant) / quant; o1 = floor(o1 * quant) / quant; o2 = floor(o2 * quant) / quant; }
  h.a = a;
  h.uv0 = hxRot(uv, a.x) + o0; h.dx0 = hxRot(dx, a.x); h.dy0 = hxRot(dy, a.x);
  h.uv1 = hxRot(uv, a.y) + o1; h.dx1 = hxRot(dx, a.y); h.dy1 = hxRot(dy, a.y);
  h.uv2 = hxRot(uv, a.z) + o2; h.dx2 = hxRot(dx, a.z); h.dy2 = hxRot(dy, a.z);
  return h; }
vec4 hxTex(sampler2D t, HX h){
  return textureGrad(t, h.uv0, h.dx0, h.dy0) * h.w.x + textureGrad(t, h.uv1, h.dx1, h.dy1) * h.w.y + textureGrad(t, h.uv2, h.dx2, h.dy2) * h.w.z; }
// a tangent-space normal map: each copy's xy turned back by its own turn before blending
vec3 hxNorm(sampler2D t, HX h){
  vec3 n0 = textureGrad(t, h.uv0, h.dx0, h.dy0).xyz * 2.0 - 1.0, n1 = textureGrad(t, h.uv1, h.dx1, h.dy1).xyz * 2.0 - 1.0, n2 = textureGrad(t, h.uv2, h.dx2, h.dy2).xyz * 2.0 - 1.0;
  n0.xy = hxRot(n0.xy, -h.a.x); n1.xy = hxRot(n1.xy, -h.a.y); n2.xy = hxRot(n2.xy, -h.a.z);
  return n0 * h.w.x + n1 * h.w.y + n2 * h.w.z; }
`;
