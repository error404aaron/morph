/**
 * 10.5 volumetric light: thin air over the plate, marched at a quarter of the scene's size. Each step asks the surface cache
 * whether matter stands between it and the key light, so light falls past struts and stones in soft shafts and hot matter
 * warms the air above it. The composite adds the result. Output: scattered light rgb, share of the scene let through.
 */
import { HEADER } from './common';

export const air10FS = (): string => `${HEADER}
uniform mat4 u_inv;       // clip to world
uniform vec3 u_eye;
uniform sampler2D u_cacheA;
uniform sampler2D u_field;
uniform vec4 u_cacheRect;
uniform vec2 u_grid;
uniform vec3 u_lightDir;
uniform vec3 u_lightCol;
uniform vec3 u_skyAmb;    // light from the sky above, for the unlit part of the air
uniform float u_time;
uniform float u_amt;
in vec2 v_uv;
out vec4 o;
const float TOP = 7.5;    // the air layer's height over the plate, in cells
float hgt(vec2 g) { return textureLod(u_cacheA, (g - u_cacheRect.xy) / (u_cacheRect.zw - u_cacheRect.xy), 0.0).r; }
float h31(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float n3(vec3 p) {
  vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h31(i), h31(i + vec3(1, 0, 0)), f.x), mix(h31(i + vec3(0, 1, 0)), h31(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(h31(i + vec3(0, 0, 1)), h31(i + vec3(1, 0, 1)), f.x), mix(h31(i + vec3(0, 1, 1)), h31(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
void main() {
  vec4 a = u_inv * vec4(v_uv * 2.0 - 1.0, 1.0, 1.0);
  vec3 d = normalize(a.xyz / a.w - u_eye);
  o = vec4(0.0, 0.0, 0.0, 1.0);
  if (d.z > -0.05) return;
  // the ray inside the layer and over the plate
  float t0 = (TOP - u_eye.z) / d.z, t1 = -u_eye.z / d.z;
  vec3 lo = vec3(-6.0, -u_grid.y - 6.0, 0.0), hi = vec3(u_grid.x + 6.0, 6.0, TOP);
  vec2 inv = 1.0 / (abs(d.xy) + 1e-5) * sign(d.xy + 1e-9);
  vec2 ta = (lo.xy - u_eye.xy) * inv, tb = (hi.xy - u_eye.xy) * inv;
  t0 = max(t0, max(min(ta.x, tb.x), min(ta.y, tb.y))); t1 = min(t1, min(max(ta.x, tb.x), max(ta.y, tb.y)));
  if (t1 <= t0) return;
  vec3 L = vec3(u_lightDir.x, -u_lightDir.y, u_lightDir.z);
  // forward-leaning scattering (Henyey and Greenstein 1941), plus an even part
  float mu = dot(d, u_lightDir), G = 0.55;
  float ph = 0.45 + 0.55 * (1.0 - G * G) / pow(1.0 + G * G - 2.0 * G * mu, 1.5);
  const int N = 10;
  float dt = (t1 - t0) / float(N);
  float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  vec3 S = vec3(0.0); float T = 1.0;
  for (int i = 0; i < N; i++) {
    vec3 P = u_eye + d * (t0 + dt * (float(i) + j));
    vec2 g = vec2(P.x, -P.y);
    if (P.z < hgt(g)) break;
    float edge = smoothstep(0.0, 8.0, min(min(g.x, u_grid.x - g.x), min(g.y, u_grid.y - g.y)) + 6.0);
    float dens = exp(-P.z * 0.28) * (0.45 + 1.1 * n3(vec3(g * 0.11 - vec2(u_time * 0.12, 0.0), P.z * 0.2 + u_time * 0.05))) * edge * 0.0075 * u_amt;
    float vis = 1.0;
    for (int k = 0; k < 4; k++) { float s = 0.5 + float(k) * float(k + 1) * 0.55; vec3 q = vec3(g, P.z) + L * s; vis = min(vis, 1.0 - smoothstep(-0.1, 0.5, hgt(q.xy) - q.z)); }
    float heat = textureLod(u_field, g / u_grid, 3.5).b;
    vec3 c = u_lightCol * vis * vis * ph * 1.9 + u_skyAmb * 0.2 + vec3(1.0, 0.36, 0.09) * heat * heat * 5.0 * exp(-P.z * 0.2);
    float k1 = dens * dt;
    S += T * c * k1; T *= exp(-k1);
  }
  o = vec4(S, T);
}`;
