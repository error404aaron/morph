# MORPH Engine research: libraries and techniques (v4)

Date: 17 Dec 2026. Scope: choose how v4 draws MORPH's 2D simulation as genuine 3D material on iPhone Safari (WebGL 2),
offline, at zero cost. Package sizes and licences were read from the npm registry (`npm view`) on this date.
Device capability notes come from WebKit's bug tracker, MDN and caniuse. Nothing here was measured on an iPhone.

## 1. Engines and libraries compared

| Library | Licence | npm unpacked size | What it offers MORPH | Mobile Safari fit | Verdict |
|---|---|---|---|---|---|
| three.js 0.187 | MIT | 21 MB (tree-shaken app bundles usually 150–600 KB) | Scene graph, PBR materials, instancing, post-processing, loaders | Good, widely used on iOS | Not adopted. Its standard materials do not reconstruct a surface from a cell grid; we would still write the field, reconstruction and lighting shaders ourselves, and carry a scene graph we do not need. |
| Babylon.js 9.40 | Apache-2.0 | 75.7 MB | Full engine, node materials, WebGPU path | Works, heavy | Not adopted: general-purpose engine scope that Aaron asked to avoid. |
| PlayCanvas 2.24 | MIT | 66.5 MB | Full engine and editor ecosystem | Works, heavy | Not adopted, same reason. |
| OGL 1.0.11 | Unlicense | 423 KB | Thin WebGL wrapper close to raw GL | Good | Closest fit, but it would only replace ~150 lines of our own GL helpers. |
| PicoGL 0.17.9 | MIT | 766 KB | WebGL 2 state wrapper, UBOs, instancing | Good | Same: small win, new dependency. |
| twgl.js 7.0.5 | MIT | 1.5 MB | Helpers for buffers/programs | Good | Same. |
| regl 2.1.1 | MIT | 1.2 MB | Functional WebGL 1 wrapper | WebGL 1 focus | Not adopted (no WebGL 2 features we need). |

**Decision: build vs reuse.** The work that makes MORPH look physical is specialised: turning a 128×176 cell grid into a
smooth, bevelled surface, materials that blend across cell boundaries, shadows and occlusion derived from the same
field, and events that turn structural changes into fragments and assembly. No library supplies that, so the engine
is custom WebGL 2 with no runtime dependency (lab bundle 74 KB, 27 KB gzipped). Reused: the app's GL helper module,
quality controller pattern and math; PULSAR's structure-of-arrays particle pool pattern; PRISM's lesson of allocating
GPU resources once and rebuilding them on context loss.

## 2. Techniques investigated

| Technique | Source | Used in v4 |
|---|---|---|
| Fast third-order (cubic B-spline) texture filtering with 4 bilinear fetches | GPU Gems 2, ch. 20 | Yes: smooth C2 surface from the cell field |
| Relief / displacement from a height field | GPU Gems 3, ch. 18 | Yes: tessellated relief mesh displaced in the vertex shader (2–3 vertices per cell) |
| Metaballs / implicit surfaces in WebGL | sjpt metaballsWebgl demo | Idea only: iso-band on the reconstructed field gives fused, bevelled blobs |
| Marching squares / contour meshing on CPU | common technique | Rejected: CPU cost every tick and seams between materials; GPU field reconstruction is cheaper |
| Signed distance fields with ray marching | common technique | Rejected for the full view: too costly per pixel on a phone; used in spirit for shadow marching |
| GPU instancing of microstructures | WebGL 2 `drawElementsInstanced` | Yes: prototype C (beads, crystals, nodes, bots, bonds) |
| GGX / Smith / Schlick PBR, split-sum environment approximation | Karis 2013 (UE4), "EnvBRDFApprox" | Yes |
| Procedural studio environment (softboxes, strip light, floor bounce) | own | Yes: no textures to download, works offline |
| Soft contact shadows by marching the height field toward the light | own | Yes, 5–11 steps by quality level |
| Ambient occlusion from the field's mip pyramid | own | Yes, 2 fetches |
| HDR float targets + bloom + ACES tone mapping | MDN EXT_color_buffer_float / half_float | Yes, with a direct-to-screen fallback |

## 3. iPhone Safari facts that shaped the design

- `EXT_color_buffer_float` is exposed in Safari from iOS 16.4/16.5 (WebKit bug 247240); `EXT_color_buffer_half_float`
  since iOS 14. The engine asks for either, and draws straight to the screen with in-shader tone mapping if neither works.
- `EXT_float_blend` is not available on iOS, so nothing blends into 32-bit float targets (all targets are RGBA16F).
- The engine keeps the existing adaptive quality controller: resolution scale, relief density, shadow steps, bloom and
  particle budgets step down when frame times rise.

## 4. Sources

- GPU Gems 2, ch. 20 "Fast Third-Order Texture Filtering" (NVIDIA developer site)
- GPU Gems 3, ch. 18 "Relaxed Cone Stepping for Relief Mapping" (NVIDIA developer site)
- dmnsgn, "WebGL libraries comparison" gist
- sjpt.github.io/metaballsWebgl
- MDN: EXT_color_buffer_float, EXT_color_buffer_half_float
- WebKit bug 247240; caniuse "EXT_color_buffer_half_float"
- npm registry entries for each package above (`npm view <pkg> version license dist.unpackedSize`)
