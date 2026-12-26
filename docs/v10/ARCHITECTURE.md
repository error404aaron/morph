# MORPH v10 rendering architecture (Dec 26 2026)

Labels: EMU emulation (SwiftShader, relative only) · MODEL calculated · THEORY reasoned · DEVICE owner's iPhone 16e.
Rendering only: the simulation, its state and its hashes are untouched. Every v10 part off = the final v9 build
(v9.9.0-exp.2); v9 and v10 off = v8.2.15-rc.2.

## 1. What MORPH's renderer already is

The matter is a height field over a grid. v5 to v9 keep its height, normal, shadow and occlusion in a **surface cache**: two
half-float textures in *grid space* (4 texels per cell at High), redrawn only where a cell changed. A desktop deferred
renderer keeps the same facts in *screen space* and rebuilds them every frame. So MORPH already has a G-buffer; it is just
attached to the matter, not to the screen. v10 builds on that instead of adding a screen-space one.

| Usual desktop approach | What it needs per frame | v10 approach here | What it needs |
|---|---|---|---|
| Screen-space reflections | depth and normals stored, a full-screen ray-march pass | march the reflected ray through the cached heights inside the surface shader; colour from the last frame | no new pass; last frame kept (two scene targets used in turn) |
| Screen-space ambient occlusion | depth stored, half-size pass, blur | horizons measured in the cache, once per changed tile | one more cache target (RGBA8), redrawn only on change |
| Shadow maps | a second geometry pass each frame | shadow march over the *detailed* cached heights, once per changed tile | the same cache target |
| Refraction | a copy of the opaque scene | the last frame, plus the same height march | nothing new |
| Temporal anti-aliasing | velocity, history, a full-screen resolve pass | the surface shader knows its exact place in the last frame (a height field does not deform between frames) and blends its reflected light there | nothing new |
| Volumetric light | froxel volume (no compute in WebGL 2) | quarter-size march of a thin slab above the plate, shadowed by the cache | one small pass |

## 2. Frame, v9 against v10

v9: cache (A height/normal/shadow, B occlusion/membrane; changed tiles) -> bounce bake -> scene (micro, relief, plants,
backdrop, membrane, particles) -> bright + 7 blurs -> composite.

v10: cache geometry (A, B as before) -> **cache light** (C: shadow, occlusion, open direction; reads A; the same changed
tiles) -> bounce bake -> scene, into scene target n, reading target n-1 as **history** -> bright + blurs -> **air** (quarter size,
reads C and heat) -> composite (edge anti-aliasing, air, tone, Display P3).

Two shared pieces carry six features:
- **Cache light target C** (RGBA8, same size as A): used by microstructure shadows, ambient occlusion, volumetric light.
  Splitting geometry from lighting is what allows it: the light pass reads the finished heights with one fetch per step,
  including seams, vents, crystal terraces, cracks and the cells of living matter, which v9's march over the raw field never
  saw.
- **History** (the other scene target): used by reflections, refraction and temporal smoothing. The scene is written to the
  two targets in turn, so nothing is copied; the cost is memory and the fetches.

## 3. Budget on a tile-based phone GPU

DEVICE facts to build on (v8 findings): the scene at High runs near the 16.7 ms edge and the phone holds 60 by letting Auto
lower the image; triangles were the largest cost, then per-pixel shading of living matter; the cache redraw costs 0 to 0.6 ms;
half the pixels save far less than half the time; a 60 Hz display hides anything under a refresh.
There are no phone figures for v9.4 onward. So the rules are:

| Resource (High, 780 x 1688) | v9 | v10 adds | Kind |
|---|---|---|---|
| Full-size colour stored per frame | 10.5 MB scene | 0 (two targets in turn) | MODEL |
| Scene memory | 10.5 MB | +10.5 MB history | MODEL |
| Cache redraw, all tiles changed | 7.1 MB (A+B) | +1.8 MB (C), about 30 single fetches per texel | MODEL |
| Air pass | none | 82 k pixels, 0.66 MB | MODEL |
| Texture units in the surface shader | 12 | 14 of 16 | counted |
| Triangles, geometry passes | | 0 | by design |

Consequences: no depth texture is stored, no full-screen pass is added, view-independent work goes in the cache (where the
phone has shown room), and per-pixel work is limited to pixels that need it (a mirror ray only from the plate and smooth
metal, a refraction march only in crystal).

## 4. The nine features: what each replaces or overlaps

| Release | Replaces / overlaps when on | Switch | Auto can shed it |
|---|---|---|---|
| 10.1 Physically based materials | v7/v8 `pbr` (hand-set reflectance, one grey ambient): measured metal reflectances, energy-true rough metal, ambient light integrated from the same sky/land/studio cube the reflections use | yes | no (about cost neutral) |
| 10.2 Microstructure shadows | v5 soft shadow march (smooth heights only) and the flat slab that stood in for nodes and struts | yes | to v9's shadow |
| 10.4 Ambient occlusion | v5 two-sample occlusion | yes | to v9's occlusion |
| 10.3 Reflections | nothing (adds matter to v8's mirror plate, which reflected only the studio) | yes | yes, first |
| 10.6 Crystal refraction | v8 Crystal optics' view of the bare plate through a stone; keeps its facets, fire and glints | yes | yes |
| 10.5 Volumetric light | v8 studio haze (never on by default); v9 valley haze gains cloud shadow | yes | yes |
| 10.7 Temporal stability, anti-aliasing | adds to v8's per-material anti-aliasing | yes | temporal part goes with history |
| 10.8 Display P3 | final colour step | yes (only on P3 screens) | no cost |
| 10.9 Adaptive pipeline | v7 busy-frame resolution, v8/v9 shedding rules: one ordered list | always | |

## 5. Order of work

10.1, then 10.2 with 10.4 (they share the light pass), 10.3 (brings history), 10.6 (uses history and the march), 10.5 (uses the
light target), 10.7, 10.8, 10.9. The roadmap numbers stay; only the building order changes: 10.4 comes forward with 10.2, and
10.6 before 10.5.

## 6. Exactness and switches

`fx10` is a bit mask like fx8 and fx9: a part that is off is not compiled, so v10 off is v9's shaders text for text. While on,
each part also has a strength; strength 0 is a uniform branch, which is how Auto sheds without recompiling.
Exactness oracle: `scripts/v10-shot.mjs` (stopped loop, fixed clock, reset visual randomness) and `v10-diff.py`. With v8
effects off, frames repeat exactly between runs; with all eight on, 2 to 40 colour values differ between runs of one build
(known since v8: derivatives in crystal edges), so differences are read against a same-build control.

## 7. What emulation cannot tell

Phone frame cost of anything here; whether the phone's GPU favours the split cache; the wide-colour picture on a real P3
screen; real shader build time in Safari. All go on the list for the one consolidated phone session.

## 8. Lessons applied (knowledge base and findings)
- Bake what does not depend on the view (MP1, O24, O40): shadow, occlusion, ambient light.
- No full-screen history filter on a tile GPU (G12): history is only the last scene target, read where a surface needs it.
- A flat branch that is coherent across the screen saves work, a speckled one does not (O23, O41): ray marches are gated by
  material and view, not by noise.
- Derivatives only in uniform control flow (G13). Large-argument sines are slow on the phone (O34, Q31): no new ones.
- Cost is measured inside one run, interleaved, with a switch for each part (Q16, v9.7 and v9.8 findings).
- Report per-effect costs one-out from the full set (O22); two cheap effects can cost only together (O26, DEVICE).
- Motion is checked separately from still frames (Q17); keep the accepted glints (OWNER, Dec 20).
- Shader growth lengthens first load (v9.9): parts compile only when on, and 10.9 builds programs in the background.
