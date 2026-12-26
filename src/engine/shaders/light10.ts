/**
 * v10 cache light pass (10.2 microstructure shadows, 10.4 ambient occlusion). The surface cache used to find height and
 * light in one pass, so its shadows and occlusion could only see the raw, smooth field. Here a second pass reads the
 * *finished* heights (target A, one fetch per step), so seams, vents, crystal terraces, cracks and the cells of living matter
 * shade themselves and each other, and nodes and struts cast their own shapes. Grid space, view independent, run only on the
 * tiles that changed. Output C (RGBA8): shadow, occlusion, and the open direction (where the light can still come from) xy.
 */
import { HEADER } from './common';

export const light10FS = (): string => `${HEADER}
uniform sampler2D u_cacheA;
uniform sampler2D u_occ;
uniform vec4 u_cacheRect;
uniform vec4 u_rectC; // this target's own rectangle on the grid (it can be coarser than the heights it reads)
uniform vec2 u_grid;
uniform vec3 u_lightDir;
uniform float u_maxDepth;
in vec2 v_uv;
out vec4 o;
vec2 g2uv(vec2 g) { return (g - u_cacheRect.xy) / (u_cacheRect.zw - u_cacheRect.xy); }
float hAt(vec2 g) { return textureLod(u_cacheA, g2uv(g), 0.0).r; }
void main() {
  vec2 g = mix(u_rectC.xy, u_rectC.zw, v_uv);
  vec4 A = textureLod(u_cacheA, g2uv(g), 0.0);
  float h = A.r;
  vec3 N = vec3(A.g, A.b, sqrt(max(1.0 - dot(A.gb, A.gb), 0.0))); // world: y up
  // ---- shadow: march toward the light over the finished heights; steps start inside one texel, so small relief counts
  vec3 L = vec3(u_lightDir.x, -u_lightDir.y, u_lightDir.z); // grid space (y down)
  float sh = 1.0, t = 0.2;
  bool lattice = textureLod(u_occ, g / u_grid, 3.0).r > 0.0;
  vec3 p = vec3(g, h + 0.03);
  for (int i = 0; i < 17; i++) {
    vec3 q = p + L * t;
    if (q.z > u_maxDepth + 1.6) break;
    float c = (q.z - hAt(q.xy)) / (0.05 + 0.17 * t);
    sh = min(sh, smoothstep(-0.2, 0.55, c));
    if (lattice && q.z < 1.45) {
      // nodes and struts: their true boxes over the carrier (geometry.ts kinds 2 and 5, standing at 0.55)
      ivec2 ci = ivec2(floor(q.xy));
      if (all(greaterThanEqual(ci, ivec2(0))) && all(lessThan(ci, ivec2(u_grid)))) {
        float oc = texelFetch(u_occ, ci, 0).r;
        if (oc > 0.2) {
          vec2 a = abs(fract(q.xy) - 0.5);
          float w = 0.02 + 0.1 * t;
          float node = 1.0 - smoothstep(0.25 - w, 0.25 + w, max(a.x, a.y));
          float strut = (1.0 - smoothstep(0.08 - w, 0.08 + w, min(a.x, a.y))) * smoothstep(1.0, 1.06, q.z) * smoothstep(1.27, 1.21, q.z);
          sh = min(sh, 1.0 - max(node * smoothstep(1.45, 1.36, q.z), strut * 0.9) * smoothstep(0.2, 0.6, oc));
        }
      }
    }
    t *= 1.27;
  }
  // ---- occlusion: how high the surroundings rise above this point's own plane, in six directions at four distances
  // (horizon-based occlusion after Bavoil and Sainz 2008, over a height field; own code), and the direction left open
  float occ = 0.0; vec3 bent = N;
  const float R[4] = float[4](0.45, 1.2, 2.9, 6.5);
  const float F[4] = float[4](1.0, 0.95, 0.82, 0.6);
  for (int k = 0; k < 6; k++) {
    float an = (float(k) + 0.25) * 1.0471976;
    vec2 d = vec2(cos(an), sin(an));
    float s = 0.0;
    for (int j = 0; j < 4; j++) {
      vec2 e = d * R[j];
      vec3 v = vec3(e.x, -e.y, hAt(g + e) - h);
      s = max(s, dot(v, N) / length(v) * F[j]);
    }
    s = clamp(s, 0.0, 1.0);
    occ += s * s;
    bent -= vec3(d.x, -d.y, 0.0) * s * 0.5;
  }
  bent = normalize(bent);
  float ao = pow(clamp(1.0 - occ / 6.0 * 1.1, 0.0, 1.0), 1.4); // a little deeper than measured: the field is smoother than the matter it stands for
  if (lattice) {
    // the carrier under the nodes sees less sky (their boxes are not in the height map)
    float oc = textureLod(u_occ, g / u_grid, 0.0).r;
    vec2 a = abs(fract(g) - 0.5);
    ao *= 1.0 - 0.45 * oc * (1.0 - smoothstep(0.2, 0.55, max(a.x, a.y)));
  }
  o = vec4(sh, ao, bent.xy * 0.5 + 0.5);
}`;

/** Surface-shader side: read target C and hand shadow, occlusion and the open direction to the materials. */
export const LIGHT10_USE = `
#if defined(V10_MICRO) || defined(V10_AO)
uniform sampler2D u_cacheC;
uniform vec4 u_uvC10; // from the heights' texture coordinates to this target's (scale, offset)
#endif
#ifdef V10_AO
vec3 g_bent10 = vec3(0.0); // open direction at the shaded point (zero: not set)
// light that bounces between the walls of a bright crevice (Jimenez and others 2016), so pale matter does not go grey
vec3 aoTint10(float ao, vec3 alb) {
  vec3 a = 2.0404 * alb - 0.3324, b = -4.7951 * alb + 0.6417, c = 2.7552 * alb + 0.6903;
  return max(vec3(ao), ((ao * a + b) * ao + c) * ao);
}
#endif
`;
