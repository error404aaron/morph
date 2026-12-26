/**
 * v9.4 procedural vegetation and decorative objects. Visual only: nothing here reads or changes the simulation, and
 * nothing grows (growth belongs to the separately gated simulation phases).
 *
 * Each tuft, shrub or rock is one instanced card standing on the valley floor (the terrain's ground plane). Its place
 * is a pure function of its index and a world-fixed grid laid over the part of the floor the camera sees (worked out on
 * the CPU once per frame from the view, a few multiplies), so nothing swims when the view changes and no buffers are
 * kept. The floor lies beyond the camera's far plane (the land is a backdrop), so each card's depth is squeezed into the
 * last sliver before the far plane, ordered by distance: the plate and matter, nearer, hide what stands behind them,
 * and cards still sort among themselves. The ground texture decides where things grow (height, slope, snow line); the
 * landscape decides what grows (grass and heather, alpine cushions and boulders, dry dune grass, desert shrubs).
 * Lighting and distance haze are found per card in the vertex shader with the terrain's own formulas, so plants sit in
 * the same air as the land. Shapes are drawn in the fragment shader: curved blades (after the branching shapes in
 * Prusinkiewicz and Lindenmayer, The Algorithmic Beauty of Plants, simplified to a few strokes) or a shaded rock dome.
 * Wind (the weather wind slider) sways blades; rocks stay put.
 */
import { SHADOW9_FN, SKY9_UNIFORMS, TERRAIN9_UNIFORMS } from './sky9';

/** Per-landscape vegetation set (linear colours, shaded by the look's brightness like the land). */
export interface VegSet {
  grass: [number, number, number]; tip: [number, number, number]; alt: [number, number, number]; rock: [number, number, number];
  density: number; // tufts per cell 0..1
  rocks: number; // share of objects that are rocks
  alt_: number; // share of plants that use the alternate colour (heather, flowers, dry stems)
  height: number; // plant height (world units)
  maxH: number; // ground height (0..1) above which nothing grows (snow, bare summits)
  maxSlope: number; // steepest ground (normal y) that still holds plants
}

export const VEG_SETS: VegSet[] = [
  // Highlands: grass tufts, heather, the odd weathered stone
  { grass: [0.06, 0.075, 0.03], tip: [0.13, 0.14, 0.06], alt: [0.085, 0.055, 0.065], rock: [0.08, 0.078, 0.075], density: 1.0, rocks: 0.06, alt_: 0.3, height: 24, maxH: 0.9, maxSlope: 0.75 },
  // Alpine: low cushions and sparse grass, many boulders, nothing above the snow line
  { grass: [0.05, 0.07, 0.045], tip: [0.1, 0.12, 0.08], alt: [0.12, 0.12, 0.1], rock: [0.13, 0.14, 0.155], density: 0.55, rocks: 0.35, alt_: 0.2, height: 12, maxH: 0.66, maxSlope: 0.8 },
  // Dunes: scattered dry grass in the troughs, a few dark stones
  { grass: [0.2, 0.15, 0.07], tip: [0.32, 0.26, 0.14], alt: [0.16, 0.12, 0.07], rock: [0.12, 0.08, 0.05], density: 0.2, rocks: 0.25, alt_: 0.4, height: 18, maxH: 0.55, maxSlope: 0.7 },
  // Mesas: desert shrubs (sage green, rust) and red boulders on the benches
  { grass: [0.07, 0.08, 0.05], tip: [0.13, 0.14, 0.09], alt: [0.14, 0.07, 0.04], rock: [0.22, 0.09, 0.05], density: 0.45, rocks: 0.3, alt_: 0.35, height: 20, maxH: 0.95, maxSlope: 0.8 },
  // v9.6 Volcanic: almost bare; dark basalt boulders, a few ferns in sheltered spots
  { grass: [0.04, 0.06, 0.03], tip: [0.07, 0.1, 0.05], alt: [0.05, 0.05, 0.045], rock: [0.035, 0.033, 0.032], density: 0.35, rocks: 0.85, alt_: 0.2, height: 10, maxH: 0.6, maxSlope: 0.7 },
  // Tundra: low moss and lichen cushions, small frost-heaved stones
  { grass: [0.06, 0.07, 0.045], tip: [0.1, 0.1, 0.07], alt: [0.1, 0.08, 0.05], rock: [0.1, 0.1, 0.1], density: 0.6, rocks: 0.3, alt_: 0.35, height: 7, maxH: 0.6, maxSlope: 0.75 },
  // Grasslands: tall wind-swept grass with yellow flowers
  { grass: [0.07, 0.1, 0.035], tip: [0.22, 0.24, 0.09], alt: [0.24, 0.19, 0.03], rock: [0.09, 0.088, 0.085], density: 1.0, rocks: 0.02, alt_: 0.12, height: 32, maxH: 1.0, maxSlope: 0.7 },
  // Canyons: sparse shrubs on the benches, fallen boulders
  { grass: [0.07, 0.08, 0.05], tip: [0.12, 0.13, 0.08], alt: [0.13, 0.08, 0.05], rock: [0.2, 0.09, 0.05], density: 0.3, rocks: 0.45, alt_: 0.3, height: 16, maxH: 0.95, maxSlope: 0.8 },
  // Lunar: rocks only
  { grass: [0.1, 0.1, 0.1], tip: [0.12, 0.12, 0.12], alt: [0.1, 0.1, 0.1], rock: [0.2, 0.2, 0.2], density: 0.4, rocks: 1.0, alt_: 0, height: 10, maxH: 1.0, maxSlope: 0.6 },
];

export const VEG9_VS = `#version 300 es
precision highp float;
${SKY9_UNIFORMS}
${TERRAIN9_UNIFORMS}
uniform mat4 u_viewProj;
uniform vec3 u_eye;
uniform vec3 u_camR;
uniform vec4 u_grid9;  // x,z of the grid's first cell (world), cell size, cells per row
uniform vec4 u_veg9;   // x time, y wind (-1..1), z density 0..1, w depth range (world distance mapped to the last depth sliver)
uniform vec4 u_vegA9;  // grass rgb, rock share
uniform vec4 u_vegB9;  // tip rgb, alternate-colour share
uniform vec4 u_vegC9;  // alternate rgb, plant height
uniform vec4 u_vegD9;  // rock rgb, landscape density
uniform vec2 u_vegE9;  // ground height limit, slope limit (normal y)
uniform vec2 u_vegF9;  // v9.8: sun shadow on (0/1), distance detail on (0/1)
uniform vec4 u_occ9;   // the plate's rectangle on screen (NDC x0, y0, x1, y1): cards wholly behind it are skipped
out vec2 v_q;
out vec3 v_col;
out vec3 v_tip;
flat out float v_kind; // 0 plant, 1 rock
flat out float v_seed;
flat out float v_far;
out float v_fade;
${SHADOW9_FN}
float h9(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main() {
  float id = float(gl_InstanceID);
  float row = floor(id / u_grid9.w), col = id - row * u_grid9.w;
  vec2 cellW = u_grid9.xy + vec2(col, row) * u_grid9.z; // world-fixed cell (the grid origin is snapped on the CPU)
  vec2 key = floor(cellW / u_grid9.z + 0.5);
  float r0 = h9(key), r1 = h9(key + 17.0), r2 = h9(key + 41.0), r3 = h9(key + 73.0);
  vec2 xz = cellW + vec2(r0, r1) * u_grid9.z;
  // where things grow: the ground texture under this spot (height, slope), the landscape's limits, its density
  vec4 g = textureLod(u_ground9, xz / u_ter9.y, 2.0);
  vec3 n = normalize(vec3((g.g - 0.5) * u_terA9.w, 1.0, (g.b - 0.5) * u_terA9.w));
  bool rock = r2 < u_vegA9.w;
  float keep = step(r3, u_veg9.z * u_vegD9.w) * step(g.r, u_vegE9.x + (rock ? 0.15 : 0.0)) * step(u_vegE9.y - (rock ? 0.2 : 0.0), n.y);
  vec3 base = vec3(xz.x, u_ter9.x, xz.y);
  vec3 toP = base - u_eye;
  float t = length(toP);
  // size: plants vary, rocks are fewer and larger; far objects fade out instead of shrinking below a pixel
  float sz = rock ? u_vegC9.w * (0.7 + 1.3 * r0 * r0) : u_vegC9.w * (0.6 + 0.8 * r1);
  float fade = keep * (1.0 - smoothstep(u_veg9.w * 0.55, u_veg9.w, t));
  vec2 corner = vec2(float(gl_VertexID & 1) * 2.0 - 1.0, float(gl_VertexID >> 1));
  vec3 right = normalize(vec3(u_camR.x, 0.0, u_camR.z));
  float wide = rock ? 1.25 : 1.1;
  vec3 p = base + right * corner.x * sz * wide + vec3(0.0, corner.y * sz, 0.0);
  // cards wholly behind the plate are skipped here: with discard in the fragment shader the GPU cannot reject their
  // hidden pixels early, so they would cost as much as visible ones (v9.4 cost finding)
  vec4 occB = u_viewProj * vec4(base, 1.0), occT = u_viewProj * vec4(base + vec3(0.0, sz, 0.0), 1.0);
  vec2 nb = occB.xy / occB.w, nt = occT.xy / occT.w;
  float m = abs(nt.y - nb.y) * wide;
  if (all(greaterThan(min(nb, nt) - m, u_occ9.xy)) && all(lessThan(max(nb, nt) + m, u_occ9.zw))) fade = 0.0;
  vec4 clip = u_viewProj * vec4(p, 1.0);
  // depth: the last sliver before the far plane, nearer cards in front of farther ones (see the header)
  clip.z = (0.99975 + 0.0002 * clamp(t / u_veg9.w, 0.0, 1.0)) * clip.w;
  if (fade <= 0.0) clip = vec4(2.0, 2.0, 2.0, 1.0); // culled: outside the clip volume
  gl_Position = clip;
  // light and air: the terrain's own sun, ambient and distance haze, so plants sit in the land's atmosphere
  const vec3 LW = vec3(0.3, 0.6, 0.1);
  float lb = dot(u_skyC9.rgb, LW) / 0.077;
  vec3 hz = mix(u_skyB9.rgb, u_terE9.rgb / max(dot(u_terE9.rgb, LW), 1e-3) * dot(u_skyB9.rgb, LW), u_terE9.w);
  vec3 amb = mix(vec3(dot(u_skyC9.rgb, LW)), hz, 0.5) * 0.9;
  float lam = max(dot(n, u_sun9), 0.0) * 0.8 + 0.2;
  if (u_vegF9.x > 0.0 && fade > 0.0) lam = mix(0.2, lam, shadow9(xz / u_ter9.y, g.r, 4)); // in the shade of higher ground
  vec3 light = u_sunA9.rgb * lam * 1.2 + amb * 0.7;
  float alt = step(r1, u_vegB9.w);
  vec3 cb = rock ? u_vegD9.rgb : mix(u_vegA9.rgb, u_vegC9.rgb, alt);
  vec3 ct = rock ? u_vegD9.rgb * 1.35 : mix(u_vegB9.rgb, u_vegC9.rgb * 1.4, alt);
  float hzA = 1.0 - exp(-t * u_terD9.w / (u_ter9.z * 3.0));
  v_col = mix(cb * lb * light, hz * 0.8, hzA);
  v_tip = mix(ct * lb * light, hz * 0.8, hzA);
  v_q = vec2(corner.x, corner.y);
  v_kind = rock ? 1.0 : 0.0;
  v_seed = r3 * 97.0 + r0 * 13.0;
  // distance detail: far plants (a few pixels tall) draw fewer blades
  v_far = u_vegF9.y > 0.0 ? smoothstep(u_veg9.w * 0.08, u_veg9.w * 0.3, t) : 0.0;
  v_fade = fade * u_ter9.w;
}`;

export const VEG9_FS = `#version 300 es
precision highp float;
uniform vec4 u_veg9;
uniform vec3 u_sun9;
in vec2 v_q;
in vec3 v_col;
in vec3 v_tip;
flat in float v_kind;
flat in float v_seed;
flat in float v_far;
in float v_fade;
out vec4 o;
float h1(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
void main() {
  float x = v_q.x, y = v_q.y; // x -1..1 across, y 0 (ground) .. 1 (top)
  if (v_kind > 0.5) {
    // rock: a flattened dome, lit from the sun's side, darker at its foot where it meets the ground
    float yr = y / 0.8;
    float r2 = x * x + yr * yr;
    float ang = atan(yr, x);
    float lump = 0.1 * sin(ang * 2.0 + v_seed) + 0.05 * sin(ang * 5.0 + v_seed * 2.3); // a boulder, not a cloud
    if (r2 > (1.0 - 0.12 + lump) * (1.0 - 0.12 + lump)) discard;
    float nx = x, ny = sqrt(max(1.0 - min(r2, 1.0), 0.0));
    float lit = clamp(0.3 + 0.7 * (nx * -sign(u_sun9.x + 1e-4) * 0.6 + ny * 0.8), 0.1, 1.0);
    vec3 c = v_col * (0.35 + 0.95 * lit) * (0.55 + 0.45 * smoothstep(0.0, 0.3, y)); // shaded side and foot dark
    o = vec4(c, 1.0);
    if (v_fade < h1(v_seed * 3.7 + floor(gl_FragCoord.x) * 0.13 + floor(gl_FragCoord.y) * 0.71)) discard; // dithered fade
    return;
  }
  // plant: seven to ten curved blades from a common root, each leaning its own way and swaying with the wind
  float cover = 0.0, ty = 0.0;
  float nb = 7.0 + floor(h1(v_seed) * 4.0), wk = 1.0;
  if (v_far > 0.0) { nb = floor(mix(nb, 4.0, v_far)); wk = 1.0 + 0.15 * max(0.0, 7.0 - nb); } // fewer, a little wider
  for (int i = 0; i < 10; i++) {
    float fi = float(i);
    if (fi >= nb) break;
    float s = v_seed + fi * 7.13;
    float hgt = 0.55 + 0.45 * h1(s);
    if (y > hgt) continue;
    float lean = (h1(s + 1.0) - 0.5) * 1.4;
    float sway = u_veg9.y * 0.5 + 0.12 * sin(u_veg9.x * (1.3 + h1(s + 2.0)) + s) * (0.3 + abs(u_veg9.y));
    float yy = y / hgt;
    float cx = (h1(s + 3.0) - 0.5) * 0.7 + (lean + sway) * yy * yy;
    float wdt = (0.07 * (1.0 - yy) + 0.01) * wk;
    float d = abs(x - cx);
    if (d < wdt) { cover = 1.0; ty = max(ty, yy); }
  }
  if (cover < 0.5) discard;
  if (v_fade < h1(v_seed * 3.7 + floor(gl_FragCoord.x) * 0.13 + floor(gl_FragCoord.y) * 0.71)) discard;
  o = vec4(mix(v_col, v_tip, ty), 1.0);
}`;

/** v10.10: the same plants with their random numbers found by multiplying instead of by sines of large numbers (four sines per
 *  blade, up to forty per pixel: the pattern that was slow on the owner's phone in v8, finding 42). Blades differ, plants don't. */
export const VEG10_FS = VEG9_FS
  .replace('float h1(float n) { return fract(sin(n * 12.9898) * 43758.5453); }', `float h1(float n) { n = fract(n * 0.1031); n *= n + 33.33; n *= n + n; return fract(n); }
vec4 h4(float n) { vec4 p = fract(vec4(n) * vec4(0.1031, 0.1030, 0.0973, 0.1099)); p += dot(p, p.wzxy + 33.33); return fract((p.xxyz + p.yzzw) * p.zywx); }
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }`)
  .replace('float hgt = 0.55 + 0.45 * h1(s);', 'vec4 r = h4(s); float hgt = 0.55 + 0.45 * r.x;')
  .replace('h1(s + 1.0)', 'r.y').replace('h1(s + 2.0)', 'r.z').replace('h1(s + 3.0)', 'r.w')
  .replaceAll('h1(v_seed * 3.7 + floor(gl_FragCoord.x) * 0.13 + floor(gl_FragCoord.y) * 0.71)', 'ign(gl_FragCoord.xy)');
