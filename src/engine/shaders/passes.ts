/** Instanced microstructures (prototype C), particles, background and the HDR post chain. */
import { HEADER, FIELD, SHADING, TONEMAP } from './common';
import { SKY9_UNIFORMS, SKY9_FN, TERRAIN9_UNIFORMS, TERRAIN9_FN } from '../sky9';

const SHADOW_FROM_OCC = `
uniform sampler2D u_occ;
float shadowH(vec2 g, float lod) {
  float o = textureLod(u_occ, g / u_grid, lod).r;
  return max(heightLin(g, lod), smoothstep(0.15, 0.7, o) * 1.15 * inside(g));
}
#define heightLin shadowH
${SHADING}
#undef heightLin
`;

export const NANO_VS = `${HEADER}
uniform mat4 u_viewProj;
uniform float u_time;
uniform int u_kind; // mesh kind: 0 bead, 1 crystal, 2 node, 3 bot, 4 heater, 5 bond
uniform float u_zBase; // v5: microstructure sits on a nanotech substrate instead of the bare plate
#ifdef DYN
uniform sampler2D u_phys;
uniform vec2 u_grid;
#endif
layout(location = 0) in vec3 a_pos;
layout(location = 1) in vec3 a_nrm;
layout(location = 2) in vec4 a_i0; // x, y, presence, seed
layout(location = 3) in vec4 a_i1; // material, energy, gene, temperature (0..1)
out vec3 v_wp;
out vec3 v_n;
out vec3 v_lp;
flat out vec4 v_i1;
flat out float v_p;

mat3 rotZ(float a) { float c = cos(a), s = sin(a); return mat3(c, s, 0.0, -s, c, 0.0, 0.0, 0.0, 1.0); }
mat3 rotX(float a) { float c = cos(a), s = sin(a); return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c); }
float easeOutBack(float x) { float c1 = 1.9; float c3 = c1 + 1.0; float y = x - 1.0; return 1.0 + c3 * y * y * y + c1 * y * y; }

void main() {
  float p = clamp(a_i0.z, 0.0, 1.0);
  float seed = a_i0.w;
  float sc = easeOutBack(p);
  int gene = int(a_i1.z * 255.0 + 0.5);
  float ang = seed * 6.2832;
  vec2 jit = vec2(0.0);
  if (u_kind == 0) { jit = (vec2(fract(seed * 13.1), fract(seed * 7.7)) - 0.5) * 0.18; }
  if (u_kind == 1) ang = float(gene & 3) * 0.7854 + seed * 0.4;
  if (u_kind == 3) ang = float(gene & 7) * 0.7854 + sin(u_time * 3.0 + seed * 20.0) * 0.15;
  if (u_kind == 2 || u_kind == 4) ang = 0.0;
  if (u_kind == 5) ang = seed; // bond direction (0 or -pi/2)
  float spin = (1.0 - p) * 3.0;
  mat3 R = rotZ(ang) * rotX(spin);
  vec3 lp = a_pos;
  if (u_kind == 5) lp *= vec3(1.0, sc, sc); else lp *= sc;
  vec3 local = R * lp;
  float zoff = (1.0 - p) * 3.2;
  float bob = u_kind == 3 ? sin(u_time * 2.0 + seed * 30.0) * 0.06 : 0.0;
#ifdef DYN
  // v6: nodes and struts ride the matter's displacement field
  jit += (textureLod(u_phys, (a_i0.xy + 0.5) / u_grid, 0.0).xy * 255.0 - 128.0) / 98.0;
#endif
  vec3 wp = vec3(a_i0.x + 0.5 + jit.x + local.x, -(a_i0.y + 0.5 + jit.y) + local.y, local.z + zoff + bob + u_zBase);
  v_wp = wp;
  v_n = R * a_nrm;
  v_lp = a_pos;
  v_i1 = a_i1;
  v_p = p;
  gl_Position = u_viewProj * vec4(wp, 1.0);
}`;

export const NANO_FS = `${HEADER}
${FIELD}
${SHADOW_FROM_OCC}
${TONEMAP}
uniform vec4 u_mA[8];
uniform vec4 u_mB[8];
uniform vec3 u_mE[8];
uniform int u_kind;
uniform int u_direct;
uniform int u_v5;
in vec3 v_wp;
in vec3 v_n;
in vec3 v_lp;
flat in vec4 v_i1;
flat in float v_p;
out vec4 o;
void main() {
  int m = int(v_i1.x * 255.0 + 0.5);
  vec3 N = normalize(v_n);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(u_eye - v_wp);
  vec4 a = u_mA[m];
  vec4 b = u_mB[m];
  vec3 alb = a.rgb;
  int gene = int(v_i1.z * 255.0 + 0.5);
  if (u_kind == 3) {
    float hue = fract(float(gene & 7) * 0.083 + float((gene >> 3) & 3) * 0.27 + float((gene >> 5) & 7) * 0.031);
    alb = mix(vec3(0.85), hue2rgb(hue), 0.75);
  }
  vec2 g = vec2(v_wp.x, -v_wp.y);
  float occ = textureLod(u_occ, g / u_grid, 2.0).r;
  float ao = mix(0.5, 1.0, smoothstep(0.0, 1.0, v_wp.z)) * (1.0 - occ * 0.35);
  float sh = u_shadowSteps > 0 ? softShadow(vec3(g, v_wp.z + 0.15)) : 1.0;
  float rough = b.x;
  vec3 col = vec3(0.0);
#ifdef V7
  // v7: the v5 node and bond shaders below replace this base colour completely, so it is only computed for the
  // other kinds (the v6 path computed it and then overwrote it)
  if (!(u_v5 == 1 && (u_kind == 2 || u_kind == 5)))
#endif
  col = pbr(N, V, alb, a.w, rough, mix(0.35, 1.0, sh), ao);
  float NoV = max(dot(N, V), 0.0);
  if (u_kind == 1) col += alb * (0.25 + 0.6 * pow(1.0 - NoV, 3.0));
  if (u_kind == 3) {
    // sensor eye glows with stored energy
    float eye = smoothstep(0.1, 0.0, length(v_lp.xy - vec2(0.2, 0.0)) - 0.05) * step(0.25, v_lp.z);
    col += alb * (0.3 + v_i1.y * 3.0) * eye;
  }
  if (u_kind == 4) col += u_mE[m] * b.y * (0.8 + 0.4 * sin(u_time * 3.0 + v_wp.x));
  if (u_kind == 2 || u_kind == 5) col += vec3(0.35, 0.45, 1.0) * v_i1.y * 0.8;
  if (u_v5 == 1) {
    // v5 nanotech: gunmetal nodes with an energy core, bonds as conductive struts carrying travelling pulses
    vec3 gm = vec3(0.50, 0.52, 0.58);
    float flow = smoothstep(0.75, 1.0, fract(v_wp.x * 0.13 - v_wp.y * 0.07 - u_time * 0.6));
    if (u_kind == 2) {
#ifdef V8_MAT
      // v8 nanotech nodes: thin-film shells whose colour shifts with view angle and pulses with stored energy
      gm = mix(gm, gm * 0.6 + thinFilm8(max(dot(N, V), 0.0), 0.3 + v_i1.y * 0.12 + 0.03 * sin(u_time * 2.0 + v_wp.x * 0.5)) * 0.35, u_fx8b.z);
#endif
      col = pbr(N, V, gm, 1.0, 0.24, mix(0.35, 1.0, sh), ao);
      float core = smoothstep(0.24, 0.12, length(v_lp.xy)) * step(0.0, v_lp.z);
      col += alb * core * (0.4 + v_i1.y * 2.5);
    } else if (u_kind == 5) {
      col = pbr(N, V, gm * 0.8, 1.0, 0.3, mix(0.35, 1.0, sh), ao);
      col += mix(alb, vec3(0.6, 0.8, 1.0), 0.4) * (0.15 + v_i1.y * 1.2 + flow * 1.2);
    }
    col += (1.0 - v_p) * vec3(0.6, 0.75, 1.0) * 3.0; // self-assembly: arriving matter glows
  }
  float heat = clamp((v_i1.w - 0.35) * 1.6, 0.0, 1.0);
  col += blackbody(heat) * heat;
  col += (1.0 - v_p) * alb * 2.0; // assembling matter glows
  if (u_direct == 1) col = DISPLAY(col * 1.1);
  o = vec4(col, 1.0);
}`;

export const PART_VS = `${HEADER}
uniform mat4 u_viewProj;
uniform vec3 u_camR;
uniform vec3 u_camU;
layout(location = 0) in vec2 a_corner;
layout(location = 1) in vec4 a_p0; // x, y(grid), z, size
layout(location = 2) in vec4 a_p1; // r, g, b, alpha
out vec2 v_uv;
out vec4 v_c;
out vec3 v_wp;
void main() {
  vec3 c = vec3(a_p0.x, -a_p0.y, a_p0.z);
  vec3 wp = c + (u_camR * a_corner.x + u_camU * a_corner.y) * a_p0.w;
  v_uv = a_corner;
  v_c = a_p1;
  v_wp = c;
  gl_Position = u_viewProj * vec4(wp, 1.0);
}`;

export const SPARK_FS = `${HEADER}
in vec2 v_uv;
in vec4 v_c;
in vec3 v_wp;
out vec4 o;
void main() {
  int kind = int(v_c.a);
  float a = fract(v_c.a);
  float r2 = dot(v_uv, v_uv);
  if (r2 > 1.0) discard;
  float core = exp(-r2 * 7.0);
  float halo = (1.0 - r2) * 0.25;
  vec3 c = v_c.rgb * (core * 3.0 + halo);
  if (kind == 1) {
    // spore: soft fuzzy ball with a brighter rim
    c = v_c.rgb * (smoothstep(1.0, 0.3, r2) * 0.6 + smoothstep(0.35, 0.6, r2) * smoothstep(1.0, 0.7, r2) * 0.9);
  } else if (kind == 2) {
    // nanotech mote: a small hard square
    vec2 q = abs(v_uv);
    float sq = 1.0 - smoothstep(0.32, 0.4, max(q.x, q.y));
    c = v_c.rgb * (sq * 2.6 + core * 0.4);
  } else if (kind == 3) {
    // crystal glint: four-point star
    vec2 q = abs(v_uv);
    float star = exp(-q.x * 14.0) * exp(-q.y * 2.5) + exp(-q.y * 14.0) * exp(-q.x * 2.5);
    c = mix(v_c.rgb, vec3(1.0), 0.5) * (star * 3.0 + core * 1.5);
  }
  o = vec4(c * a, 0.0);
}`;

export const SHARD_FS = `${HEADER}
uniform vec3 u_eye;
uniform vec3 u_lightDir;
uniform vec3 u_lightCol;
uniform vec3 u_camR;
uniform vec3 u_camU;
uniform int u_direct;
in vec2 v_uv;
in vec4 v_c;
in vec3 v_wp;
out vec4 o;
${TONEMAP}
void main() {
  int kind = int(v_c.a);
  float alpha = fract(v_c.a);
  vec2 uv = v_uv;
  float r2 = dot(uv, uv);
  if (kind == 1) {
    // crystal shard: a flat hexagonal sliver, facet normal per sixth
    float ang = atan(uv.y, uv.x);
    float hx = cos(floor(ang / 1.0472 + 0.5) * 1.0472 - ang) * length(uv);
    if (hx > 0.82) discard;
    r2 = hx * hx;
  } else if (kind == 3) {
    // nanotech fragment: a small cube seen face-on with a bevel
    vec2 q = abs(uv);
    if (max(q.x, q.y) > 0.7) discard;
    r2 = smoothstep(0.45, 0.7, max(q.x, q.y)) * 0.9;
  } else if (r2 > 1.0) discard;
  vec3 V = normalize(u_eye - v_wp);
  vec3 N = normalize(u_camR * uv.x + u_camU * uv.y + V * sqrt(max(1.0 - r2, 0.0)));
  if (kind == 1) {
    float ang = atan(uv.y, uv.x);
    float sx = floor(ang / 1.0472 + 0.5) * 1.0472;
    N = normalize(V * 0.75 + (u_camR * cos(sx) + u_camU * sin(sx)) * 0.65);
  }
  vec3 L = u_lightDir;
  vec3 H = normalize(L + V);
  float d = max(dot(N, L), 0.0);
  float s = pow(max(dot(N, H), 0.0), kind == 1 ? 120.0 : 40.0);
  float fr = pow(1.0 - max(dot(N, V), 0.0), 3.0);
  vec3 col = v_c.rgb * (0.12 + d * 0.9 * u_lightCol) + u_lightCol * s * (kind == 1 ? 5.0 : 2.0) + v_c.rgb * fr * 0.5;
  float a = alpha;
  if (kind == 1) { col += v_c.rgb * 0.35; a *= 0.85; }
  if (kind == 2) {
    // organic droplet: translucent jelly with a bright rim and a soft core
    col = v_c.rgb * (0.25 + d * 0.6) + v_c.rgb * fr * 1.4 + u_lightCol * s * 1.5;
    a *= 0.55 + 0.45 * fr;
  }
  if (kind == 3) col += vec3(0.4, 0.55, 1.0) * 0.25;
  if (u_direct == 1) col = DISPLAY(col);
  o = vec4(col, a);
}`;

/** v7: background at the far plane, drawn after the opaque scene so only uncovered pixels are shaded. */
export const BG_VS = `${HEADER}
layout(location = 0) in vec2 a_pos;
out vec2 v_uv;
#ifdef V9_SKY
// v9.1: the far-plane point behind this corner in homogeneous world coordinates (linear across the quad; divided
// per pixel), so the backdrop knows each pixel's view direction
uniform mat4 u_inv9;
out vec4 v_far9;
#endif
void main() {
  v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 1.0, 1.0);
#ifdef V9_SKY
  v_far9 = u_inv9 * vec4(a_pos, 1.0, 1.0);
#endif
}`;

export const QUAD_VS = `${HEADER}
layout(location = 0) in vec2 a_pos;
out vec2 v_uv;
void main() { v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 0.0, 1.0); }`;

export const BG_FS = `${HEADER}
uniform int u_style;
uniform int u_direct;
in vec2 v_uv;
#ifdef V9_SKY
${SKY9_UNIFORMS}
uniform samplerCube u_sky9;
uniform vec3 u_eye9;
in vec4 v_far9;
#endif
#if (defined(V9_TERRAIN) || defined(V9_CLOUDS)) && defined(V9_SKY)
${SKY9_FN}
#endif
#if defined(V9_TERRAIN) && defined(V9_SKY)
${TERRAIN9_UNIFORMS}
${TERRAIN9_FN}
#endif
out vec4 o;
${TONEMAP}
void main() {
  vec3 top = u_style == 1 ? vec3(0.004, 0.016, 0.02) : vec3(0.012, 0.014, 0.02);
  vec3 bot = u_style == 1 ? vec3(0.002, 0.006, 0.008) : vec3(0.004, 0.005, 0.008);
  vec3 c = mix(bot, top, v_uv.y);
#ifdef V8_ENV
  // v8: the studio backdrop is lit: a soft pool of key light from the upper left, a faint floor glow below
  vec2 kq = (v_uv - vec2(0.12, 0.98)) * vec2(1.4, 2.2);
  vec3 pool = vec3(0.11, 0.095, 0.08) * exp(-dot(kq, kq) * 2.0);
#ifdef V8_HAZE
  pool *= 1.8;
#endif
  c = c * 1.2 + pool * (u_style == 1 ? vec3(0.45, 0.9, 1.0) : vec3(1.0)) + vec3(0.012, 0.011, 0.01) * smoothstep(0.35, 0.0, v_uv.y);
#endif
#ifdef V9_SKY
  // v9.1 sky: one fetch from the baked sky cube along this pixel's view direction, plus the sun disc
  vec3 d9 = normalize(v_far9.xyz / v_far9.w - u_eye9);
  vec4 e9 = texture(u_sky9, d9);
  vec3 s9 = e9.rgb * (e9.a * 8.0);
  float cv9 = 0.0;
#if defined(V9_CLOUDS) && !defined(V9_TERRAIN)
  if (u_fx9.z > 0.5 && d9.y > -0.03 && d9.y < 0.2) s9 = sky9(d9); // v9.5: drifting clouds near the horizon at full detail
#endif
#ifdef V9_TERRAIN
  // v9.2 terrain detail (one ridge texel and one ground texel); off under load, where the sky cube (which holds the
  // terrain at its own resolution) stands in for it
  // with detail on, the sky above the land comes from the sky function itself: the cube holds the land at its own
  // (128 px) resolution, which showed as a dark halo above sharp silhouettes (v9.3 rework)
  bool near9 = d9.y > -0.03 && d9.y < 0.2;
#ifdef V9_DETAIL
  if (near9 && u_fx9.w > 0.5 && u_ter9.w >= 1.0 && covered9(d9)) near9 = false; // v9.9: land covers it, so the sky (and clouds) are not shown
#endif
  if (u_fx9.z > 0.5) s9 = terrain9(d9, u_eye9, near9 ? sky9(d9) : s9, -1.0, cv9); // only near the land
  else cv9 = d9.y < 0.0 ? 1.0 : 0.0;
#endif
  s9 += u_sunA9.rgb * u_fx9.y * smoothstep(0.99986, 0.99993, dot(d9, u_sun9)) * (1.0 - cv9);
  c = mix(c, s9 * max(u_fx9.x, 1.0), min(u_fx9.x, 1.0));
#endif
  if (u_direct == 1) c = DISPLAY(c);
  o = vec4(c, 1.0);
}`;

export const BRIGHT_FS = `${HEADER}
uniform sampler2D u_src;
uniform vec2 u_texel;
uniform vec4 u_sub; // EBR: xy = part of the source drawn this frame, zw = clamp for bilinear taps
in vec2 v_uv;
out vec4 o;
void main() {
  vec3 c = vec3(0.0);
  c += texture(u_src, min(v_uv * u_sub.xy + u_texel * vec2(-1.0, -1.0), u_sub.zw)).rgb;
  c += texture(u_src, min(v_uv * u_sub.xy + u_texel * vec2(1.0, -1.0), u_sub.zw)).rgb;
  c += texture(u_src, min(v_uv * u_sub.xy + u_texel * vec2(-1.0, 1.0), u_sub.zw)).rgb;
  c += texture(u_src, min(v_uv * u_sub.xy + u_texel * vec2(1.0, 1.0), u_sub.zw)).rgb;
  c *= 0.25;
  float l = max(c.r, max(c.g, c.b));
  float k = max(l - 0.9, 0.0);
  k = k * k / (k + 0.6);
  o = vec4(c * (k / max(l, 1e-4)), 1.0);
}`;

export const BLUR_FS = `${HEADER}
uniform sampler2D u_src;
uniform vec2 u_dir;
in vec2 v_uv;
out vec4 o;
void main() {
  vec3 c = texture(u_src, v_uv).rgb * 0.227;
  c += (texture(u_src, v_uv + u_dir * 1.385).rgb + texture(u_src, v_uv - u_dir * 1.385).rgb) * 0.316;
  c += (texture(u_src, v_uv + u_dir * 3.231).rgb + texture(u_src, v_uv - u_dir * 3.231).rgb) * 0.07;
  o = vec4(c, 1.0);
}`;

export const COMPOSITE_FS = `${HEADER}
uniform sampler2D u_scene;
uniform sampler2D u_bloom1;
uniform sampler2D u_bloom2;
uniform float u_bloom;
uniform float u_exposure;
uniform vec4 u_sub; // EBR: xy = part of the scene drawn this frame, zw = clamp for bilinear taps
#ifdef V8_HAZE
uniform vec3 u_sun; // v8 B: screen position of the key light (uv) and haze strength
#endif
#ifdef V10_EDGE
uniform vec2 u_texel10;
#endif
in vec2 v_uv;
out vec4 o;
${TONEMAP}
#ifdef V10_VOL
uniform vec2 u_airPx10;
uniform sampler2D u_air10; // 10.5 scattered light rgb, share let through
#endif
#ifdef V10_EDGE
// 10.7 edge smoothing: find how bright the four corner neighbours are, and where a steep step runs through the pixel, average
// along the step (the idea of Lottes' FXAA, 2009; own short form in linear light, brightness compressed so that highlights do
// not decide). Pixels without a step return as they were.
vec3 edge10(vec2 uv, vec3 c) {
  vec2 px = u_texel10;
  vec3 W = vec3(0.3, 0.59, 0.11);
  vec3 a = texture(u_scene, min(uv + px * vec2(-1.0, -1.0), u_sub.zw)).rgb, b = texture(u_scene, min(uv + px * vec2(1.0, -1.0), u_sub.zw)).rgb;
  vec3 d = texture(u_scene, min(uv + px * vec2(-1.0, 1.0), u_sub.zw)).rgb, e = texture(u_scene, min(uv + px, u_sub.zw)).rgb;
  vec4 l = vec4(dot(a, W), dot(b, W), dot(d, W), dot(e, W)); l = l / (l + 0.25);
  float m = dot(c, W); m = m / (m + 0.25);
  float lo = min(m, min(min(l.x, l.y), min(l.z, l.w))), hi = max(m, max(max(l.x, l.y), max(l.z, l.w)));
  if (hi - lo < max(0.045, hi * 0.13)) return c;
  // a pixel brighter than everything around it is a glint, not a stair step: keep it whole (the crystals' accepted sparkle)
  float hc = max(max(l.x, l.y), max(l.z, l.w));
  if (m > hc * 1.04 + 0.004) return c;
  vec2 dir = vec2(-((l.x + l.y) - (l.z + l.w)), (l.x + l.z) - (l.y + l.w));
  float red = max((l.x + l.y + l.z + l.w) * 0.03, 0.008);
  dir = clamp(dir / (min(abs(dir.x), abs(dir.y)) + red), -6.0, 6.0) * px;
  vec3 A = 0.5 * (texture(u_scene, min(uv - dir / 6.0, u_sub.zw)).rgb + texture(u_scene, min(uv + dir / 6.0, u_sub.zw)).rgb);
  vec3 B = A * 0.5 + 0.25 * (texture(u_scene, min(uv - dir * 0.5, u_sub.zw)).rgb + texture(u_scene, min(uv + dir * 0.5, u_sub.zw)).rgb);
  float lb = dot(B, W); lb = lb / (lb + 0.25);
  return lb < lo || lb > hi ? A : B;
}
#endif
#ifdef V10_P3
// 10.8: from the display-encoded sRGB value to Display P3 (same transfer curve, wider primaries). With no widening the colour
// is exactly the sRGB one; widening lets strongly coloured light leave the sRGB triangle, by its own saturation only.
vec3 toP3(vec3 e) {
  e = clamp(e, 0.0, 1.0);
  vec3 lin = mix(e / 12.92, pow((e + 0.055) / 1.055, vec3(2.4)), step(0.04045, e));
  float mx = max(lin.r, max(lin.g, lin.b)), mn = min(lin.r, min(lin.g, lin.b));
  float sat = mx > 1e-4 ? (mx - mn) / mx : 0.0;
  float Y = dot(lin, vec3(0.2126, 0.7152, 0.0722));
  lin = Y + (lin - Y) * (1.0 + 0.32 * u_fx10b.w * smoothstep(0.35, 0.95, sat));
  vec3 p = vec3(dot(lin, vec3(0.822462, 0.177538, 0.0)), dot(lin, vec3(0.033194, 0.966806, 0.0)), dot(lin, vec3(0.017083, 0.072397, 0.910520)));
  p = clamp(p, 0.0, 1.0);
  return mix(p * 12.92, 1.055 * pow(p, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, p));
}
#endif
float h12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
void main() {
  vec3 c = texture(u_scene, min(v_uv * u_sub.xy, u_sub.zw)).rgb;
#ifdef V10_EDGE
  if (u_fx10b.z > 0.0) c = edge10(v_uv * u_sub.xy, c);
#endif
#ifdef V10_VOL
  { // four reads spread the small target's step pattern evenly (it was drawn with a different offset in each pixel)
    vec2 q = u_airPx10 * 0.75; vec4 ar = 0.25 * (texture(u_air10, v_uv + q) + texture(u_air10, v_uv - q) + texture(u_air10, v_uv + vec2(q.x, -q.y)) + texture(u_air10, v_uv + vec2(-q.x, q.y))); c = c * ar.a + ar.rgb; }
#endif
#ifdef V8_BLOOM
  // v8 controlled bloom: a smaller core and a wider, softer halo
  vec3 b = texture(u_bloom1, v_uv).rgb * 0.5 + texture(u_bloom2, v_uv).rgb * 1.15;
#ifdef V8_HAZE
  // B: light scattered by studio haze. Bright light is smeared toward the key light (shafts), and a faint
  // veil brightens the side of the frame the key comes from.
  vec2 dir = u_sun.xy - v_uv;
  float dl = length(dir);
  dir /= max(dl, 1e-4);
  float stp = min(dl, 0.8) / 12.0;
  float j = h12(gl_FragCoord.xy);
  vec3 shf = vec3(0.0);
  float w = 1.0;
  for (int k = 0; k < 12; k++) { shf += texture(u_bloom2, v_uv + dir * stp * (float(k) + j)).rgb * w; w *= 0.88; }
  c += shf * 0.16 * u_sun.z;
  c += vec3(0.05, 0.044, 0.036) * u_sun.z * exp(-dl * 1.5);
  b *= 1.25;
#endif
  b *= u_fx8.z;
#else
  vec3 b = texture(u_bloom1, v_uv).rgb * 0.7 + texture(u_bloom2, v_uv).rgb * 0.9;
#endif
  c += b * u_bloom;
  vec2 q = v_uv - 0.5;
  c *= 1.0 - dot(q, q) * 0.55;
#ifdef V8_TONE
  c = tone8(c * u_exposure);
#else
  c = aces(c * u_exposure);
  c = toSRGB(c);
#endif
#ifdef V10_P3
  c = toP3(c);
#endif
  c += (h12(gl_FragCoord.xy) - 0.5) / 255.0;
  o = vec4(c, 1.0);
}`;
