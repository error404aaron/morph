/**
 * v10 history (10.3 reflections of matter, 10.6 refraction, 10.7 temporal smoothing). The scene is drawn into two targets in
 * turn, so the last frame can be read while this one is drawn, with no copy and no extra pass. The surface shader finds
 * *where* to look by marching its reflected or refracted ray through the cached heights (the matter's own G-buffer, in grid
 * space), and reads *what is there* from the last frame. Needs CACHE_SAMPLE (cacheUV, u_cacheA) and FIELD.
 */
export const HISTORY10 = `
#if defined(V10_SSR) || defined(V10_REFR) || defined(V10_TAA)
uniform sampler2D u_hist10;    // last frame's scene, linear HDR
uniform mat4 u_prevVP10;       // its view and projection
uniform vec4 u_histSub10;      // xy the part of the target it covered, zw 1 / target size; x = 0 when there is no last frame
// the last frame's colour of the world point P; w 0 outside the picture (fading in over its outer 6%)
vec3 hist10(vec3 P, float rad, out float w) {
  vec4 c = u_prevVP10 * vec4(P, 1.0);
  vec2 s = c.xy / c.w * 0.5 + 0.5;
  vec2 e = min(s, 1.0 - s);
  w = u_histSub10.x > 0.0 ? smoothstep(0.0, 0.06, min(e.x, e.y)) : 0.0;
  if (w <= 0.0) return vec3(0.0);
  vec2 lim = u_histSub10.xy - u_histSub10.zw;
  vec2 uv = min(s * u_histSub10.xy, lim);
  vec3 h = textureLod(u_hist10, uv, 0.0).rgb;
  if (rad > 1.5) {
    // a rough surface gathers light from around the hit: two more reads beside it
    vec2 r = u_histSub10.zw * min(rad, 14.0);
    h = (h + textureLod(u_hist10, clamp(uv + r * vec2(0.6, 0.3), vec2(0.0), lim), 0.0).rgb + textureLod(u_hist10, clamp(uv - r * vec2(0.6, 0.3), vec2(0.0), lim), 0.0).rgb) / 3.0;
  }
  return min(h, vec3(12.0));
}
float hgt10(vec2 g) { return textureLod(u_cacheA, cacheUV(g), 0.0).r; }
#endif
#ifdef V10_SSR
vec4 g_mir10 = vec4(0.0); // what the plate mirrors at this pixel: colour, and how much of the ray it stops
vec4 g_met10 = vec4(0.0); // the same for smooth metal
// March a reflected ray (world R from grid point g at height h) over the cached heights. Returns colour and weight.
// near: hits closer than this fade out (a grain mirroring itself is noise, not a reflection)
vec4 reflect10(vec2 g, float h, vec3 R, float rough, float near) {
  vec3 d = vec3(R.x, -R.y, R.z); // grid space
  float top = u_maxDepth + 1.2 - h;
  if (d.z <= 0.02 && top <= 0.0) return vec4(0.0);
  float hl = length(d.xy);
  float T = min(top / max(d.z, 0.05), 11.0 / max(hl, 1e-3)); // leaves the tallest matter, or 11 cells away
  if (hl * T < max(0.3, near * 0.5)) return vec4(0.0); // almost straight up: nothing beside the ray to mirror
  // one coarse read says whether any matter stands along the ray (large bare areas stop here)
  if (textureLod(u_field, (g + d.xy * T * 0.5) / u_grid, 2.0).r < 0.003) return vec4(0.0);
  // as many steps as the ray's way over the plate needs (a view from above looks almost straight back up: a cell or two)
  int N = int(clamp(ceil(hl * T * 3.5), 4.0, 12.0));
  float dt = T / float(N), t = dt * 0.5, tp = 0.0, dp = -0.02;
  for (int i = 0; i < N; i++) {
    vec3 q = vec3(g, h + 0.02) + d * t;
    float dh = hgt10(q.xy) - q.z;
    if (dh > 0.0) {
      // hit between tp and t: where the straight line between the two height differences crosses 0, refined once
      float b = mix(tp, t, clamp(dp / min(dp - dh, -1e-4), 0.0, 1.0));
      { vec3 qm = vec3(g, h + 0.02) + d * b; float dm = hgt10(qm.xy) - qm.z; b = dm > 0.0 ? mix(tp, b, clamp(dp / min(dp - dm, -1e-4), 0.0, 1.0)) : mix(b, t, clamp(dm / min(dm - dh, -1e-4), 0.0, 1.0)); }
      vec3 H = vec3(g, h) + d * b;
      // the picture shows matter from above, so its side walls are a thin dark rim in it: read a little further in, where the
      // same body shows its colour (more so the lower the ray struck)
      vec2 q = H.xy + d.xy / max(hl, 1e-3) * (0.35 + 0.65 * smoothstep(0.6, 0.0, H.z - h));
      if (hgt10(q) < H.z) q = H.xy;
      float w; vec3 c = hist10(vec3(q.x, -q.y, hgt10(q)), rough * b * 14.0, w);
      return vec4(c, w * smoothstep(1.0, 0.8, float(i) / float(N)) * (near > 0.0 ? smoothstep(near * 0.4, near, b) : 1.0));
    }
    tp = t; dp = dh; t += dt;
  }
  return vec4(0.0);
}
#endif
`;
