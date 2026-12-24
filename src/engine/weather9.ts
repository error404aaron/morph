/**
 * v9.3 weather: rain, snow and visual wind. Visual only: nothing here reads or changes the simulation.
 *
 * Each drop or flake is one instanced quad whose position is a pure function of its index and the renderer's clock
 * (no buffers, no CPU work per frame, no allocation). Particles live in a frustum-shaped volume in front of the camera,
 * from just past the near plane to beyond the plate; the depth test hides those behind matter or the plate, so rain
 * shows in front of the specimen and, further back, over the sky strip and the land. Count scales with intensity and
 * halves while early busy resolution is engaged (Auto sheds weather before anything else of v9).
 */
export const WEATHER9_VS = `#version 300 es
precision highp float;
uniform mat4 u_viewProj;
uniform vec3 u_eye;
uniform vec3 u_camR;   // camera right (world)
uniform vec3 u_camU;   // camera up (world)
uniform vec3 u_camF;   // camera forward (world)
uniform vec4 u_frus;   // tan(fov/2) * aspect, tan(fov/2), near distance, far distance of the volume
uniform vec4 u_wx9;    // x time (s), y kind (0 rain, 1 snow), z wind (-1..1), w size scale (pixels -> world at depth 1)
out vec2 v_q;
out float v_a;
float hash(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
void main() {
  float id = float(gl_InstanceID);
  vec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)) * 2.0 - 1.0;
  float snow = u_wx9.y;
  // depth: more particles near (where each covers more of the screen) is wasteful; spread evenly in 1/distance
  float dz = mix(1.0 / u_frus.z, 1.0 / u_frus.w, hash(id * 3.1 + 0.7));
  float dist = 1.0 / dz;
  // fall: rain fast and straight, snow slow and drifting; wind leans both and pushes them sideways
  float spd = snow > 0.5 ? 0.09 + 0.05 * hash(id + 9.0) : 1.1 + 0.4 * hash(id + 9.0);
  float t = u_wx9.x * spd + hash(id * 7.3);
  float sy = 1.15 - 2.3 * fract(t);
  float sx = hash(id * 1.7 + 0.3) * 2.4 - 1.2 + u_wx9.z * 0.35 * fract(t);
  if (snow > 0.5) sx += 0.05 * sin(u_wx9.x * (0.7 + hash(id) * 0.8) + id);
  sx = fract((sx + 1.2) / 2.4) * 2.4 - 1.2;
  vec3 p = u_eye + u_camF * dist + u_camR * (sx * u_frus.x * dist) + u_camU * (sy * u_frus.y * dist);
  // shape: rain is a thin streak along its motion (down and with the wind), snow a small round flake
  vec3 vdir = normalize(-u_camU + u_camR * u_wx9.z * (snow > 0.5 ? 0.4 : 0.25));
  vec3 side = normalize(cross(vdir, u_camF));
  float w = (snow > 0.5 ? 2.3 : 0.6) * u_wx9.w * dist;
  float len = snow > 0.5 ? w : u_wx9.w * dist * 14.0;
  p += side * corner.x * w + (snow > 0.5 ? u_camU * corner.y * w : vdir * corner.y * len);
  v_q = corner;
  v_a = smoothstep(u_frus.z, u_frus.z * 3.0, dist) * (0.55 + 0.45 * hash(id * 5.1));
  gl_Position = u_viewProj * vec4(p, 1.0);
}`;

export const WEATHER9_FS = `#version 300 es
precision highp float;
uniform vec4 u_wx9;
uniform vec3 u_wxCol9; // light colour of the drops (sky and sun)
uniform float u_wxAmt9; // intensity 0..1 (also scales brightness)
in vec2 v_q;
in float v_a;
out vec4 o;
void main() {
  float a;
  if (u_wx9.y > 0.5) { float r = dot(v_q, v_q); a = max(1.0 - r, 0.0); a *= a; }
  else { a = (1.0 - abs(v_q.x)) * smoothstep(1.0, 0.2, abs(v_q.y)); }
  a *= v_a * (0.45 + 0.75 * u_wxAmt9);
  o = vec4(u_wxCol9 * a, u_wx9.y > 0.5 ? a : 0.0);
}`;
