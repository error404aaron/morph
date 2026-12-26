/**
 * v5 surface cache (prepass). The relief's height, normal, soft shadow and ambient occlusion do not depend on the
 * camera, so they are computed once per frame on a fixed grid (2 to 5 texels per cell, by quality) instead of per
 * screen pixel and per vertex. At DPR 3 that is 3 to 10 times fewer evaluations of the expensive B-spline field,
 * granule cells, panel seams and shadow march. The organic shell layer is cached the same way.
 * Outputs: A = (height, normal.x, normal.y, shadow), B = (AO, shell height, shell normal.x, shell normal.y).
 */
import { HEADER, FIELD, SHADING } from './common';

export const CACHE_VS = `${HEADER}
layout(location = 0) in vec2 a_pos;
out vec2 v_uv;
void main() { v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 0.0, 1.0); }`;

/** Shadow occluders: the relief plus, for v5 and the nano style, the instanced microstructures (as a soft slab). */
export const SHADOW_H = `
#if STYLE == 2
uniform sampler2D u_occ;
float shadowH(vec2 g, float lod) {
  float o = textureLod(u_occ, g / u_grid, lod).r;
  return max(heightLin(g, lod), smoothstep(0.15, 0.7, o) * 1.15 * inside(g));
}
#elif STYLE == 3
uniform float u_shell;
float shadowH(vec2 g, float lod) {
  vec4 C = textureLod(u_cls, g / u_grid, lod);
  // the membrane is translucent: it casts a light shadow, so it counts at part of its height
  float shell = smoothstep(0.25, 0.6, C.r) * u_shell * 0.7;
  return max(max(heightLin(g, lod), smoothstep(0.15, 0.7, C.b) * 1.5), shell) * inside(g);
}
#else
float shadowH(vec2 g, float lod) { return heightLin(g, lod); }
#endif
`;

/** Organic shell (v5): a membrane envelope over replicator colonies, from the blurred organic class weight. */
export const SHELL = `
float shellAt(vec2 g) {
  g = wp(g);
  float c = textureLod(u_cls, g / u_grid, 1.1).r;
  float s = smoothstep(0.18, 0.62, c);
  float breathe = 1.0 + 0.05 * sin(u_time * 1.6 + g.x * 0.37 + g.y * 0.23);
  return u_shell * s * (0.55 + 0.45 * s) * breathe * inside(g);
}
`;

export function cacheFS(style: number): string {
  return `${HEADER}#define STYLE ${style}
#define CACHE_PASS 1
${FIELD}
${SHADOW_H}
#define heightLin shadowH
${SHADING}
#undef heightLin
${SHELL}
uniform vec4 u_cacheRect; // grid x0, y0, x1, y1 covered by the cache
in vec2 v_uv;
layout(location = 0) out vec4 o0;
layout(location = 1) out vec4 o1;
void main() {
  vec2 g = mix(u_cacheRect.xy, u_cacheRect.zw, v_uv);
  vec2 gm = wp(g); // v6: the cache stores the deformed surface at plate positions
  vec4 F = fieldB(gm);
  float h = heightF(gm, F);
  // cached normal is the smooth body; granule relief is added per pixel (see grainDetail)
  g_noGrain = true;
  float e = 0.3;
  const vec2 D0 = vec2(1.0, 0.0), D1 = vec2(-0.5, 0.8660254), D2 = vec2(-0.5, -0.8660254);
  vec2 gr = (heightAt(g + D0 * e) * D0 + heightAt(g + D1 * e) * D1 + heightAt(g + D2 * e) * D2) * (2.0 / (3.0 * e));
  vec3 N = normalize(vec3(-gr.x, gr.y, 1.0));
  g_noGrain = false;
#if defined(V10_LEAN) && defined(V10_AO) && defined(V10_MICRO)
  // v10.10: the light pass finds shadow and occlusion from the finished heights; these older ones are only needed as far as its
  // strengths are turned down
  float ao = u_fx10a.y < 1.0 ? fieldAO(g, h) : 1.0;
  float sh = u_fx10a.x < 1.0 && u_shadowSteps > 0 ? softShadow(vec3(g, h + 0.06)) : 1.0;
#else
  float ao = fieldAO(g, h);
  float sh = u_shadowSteps > 0 ? softShadow(vec3(g, h + 0.06)) : 1.0;
#endif
  float sH = 0.0;
  vec2 sN = vec2(0.0);
#if STYLE == 3
  sH = shellAt(g);
  if (sH > 0.02) {
    float es = 0.45;
    vec2 sg = (shellAt(g + D0 * es) * D0 + shellAt(g + D1 * es) * D1 + shellAt(g + D2 * es) * D2) * (2.0 / (3.0 * es));
    sN = normalize(vec3(-sg.x, sg.y, 1.0)).xy;
  }
#endif
  o0 = vec4(h, N.x, N.y, sh);
  o1 = vec4(ao, sH, sN);
}`;
}
