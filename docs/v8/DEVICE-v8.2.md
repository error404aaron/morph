# v8.2.0-exp.1 on iPhone: Benchmark v8 effects (OWNER-DEVICE, Dec 20 2026 19:17 UTC)

Source: the owner's pasted results text (artifacts/v8/device/bench-v8.2.0-exp.1-2026-12-20.txt). iOS 18.7 Safari,
390x844 @3x, all runs fixed High, 6 s per run after 1.5 s settle, all eight effects at default strengths. One session,
no retest runs. Analysis: artifacts/v8/device/bench-v8.2.0-exp.1-analysis.txt.

| Scene | v7 | v8 all | no materials | no bounce | run order |
|---|---|---|---|---|---|
| Crystal Garden | 57.4 (24) | 60.1 (18) | 31.7 (40) | 60.1 (18) | v7, all, no mat, no bounce |
| Self-Healing Bridge | 45.9 (39) | 60.1 (18) | 31.5 (40) | 33.2 (42) | no bounce, no mat, all, v7 |
| Fire Lattice | 36.4 (38) | 27.8 (62) | 16.7 (61) | 16.6 (62) | v7, all, no mat, no bounce |
| Replicator Soup | 15.2 (67) | 15.2 (67) | 15.5 (66) | 15.4 (66) | no bounce, no mat, all, v7 |
| Avalanche | 29.7 (39) | 28.7 (48) | 29.6 (39) | 29.8 (40) | v7, all, no mat, no bounce |
| Selection Pressure | 14.7 (70) | 14.6 (70) | 14.9 (69) | 14.8 (69) | no bounce, no mat, all, v7 |

fps (p95 frame ms). Average: v7 33.2, v8 all 34.4, no materials 23.3, no bounce 28.3.

## What the device shows
- v8 with all eight effects is not slower than v7 at fixed High in 5 of 6 scenes (equal within 1 fps in Replicator
  Soup, Avalanche, Selection Pressure; faster in Crystal Garden and Bridge). Fire Lattice: v8 all 27.8 vs v7 36.4.
- Scenes under 55 FPS at fixed High: Fire Lattice, Replicator Soup, Avalanche, Selection Pressure in every column,
  v7 included, and Bridge in v7. Their limit is not set by the v8 effects: switching v8 off (v7 column) gives the same
  15 / 30 FPS. Fixed High is a stress setting; the app runs Auto, which lowers resolution on these scenes.
- Frame rates sit on the 60 Hz display's steps (60, 30, 20, 15): a frame that misses 16.7 ms waits for the next refresh.

## What it cannot show
- Per-effect cost. Removing Material models or Bounce light never made a scene measurably faster; where the rate
  moved, it moved the wrong way (Crystal Garden, Bridge, Fire Lattice by 13-24 ms per frame), so those runs measured
  something else. On the 15 FPS scenes the differences (about 1 ms on 67 ms frames) are within one run's noise.
- Why runs of the same scene differ by a whole refresh step (60 vs 30). Likely cause (not device-verified): the
  benchmark leaves v7's early busy resolution (EBR) live. Once armed by missed busy frames it draws busy frames at
  80% resolution and sheds materials and bounce, and whether it engages in a given 6 s run depends on that run's busy
  frames. That splits otherwise equal runs into two steps. Heat may add to it: Fire Lattice falls with each run in
  order (36, 28, 17, 17).
- Whether the slow scenes are limited by shader work, memory bandwidth, resolution or CPU and scheduling: the text
  holds no resolution sweep and no CPU time (the benchmark records CPU work per run but does not print it).

## Default configuration (from this evidence)
All eight effects on at default strengths, with armed shedding as built. Device evidence: no loss against v7 at fixed
High in 5 of 6 scenes and the same average (34.4 vs 33.2). No per-effect cost was measurable, so there is no device
reason to switch Material models or Bounce light off by default. Fire Lattice stays open.

## Benchmark defects found
1. EBR and shedding are not held off during fixed-quality runs, so runs can land on different refresh steps.
2. CPU work per run is measured but not printed.
3. One run per configuration: no repeat to tell a refresh-step jump from a real cost.
4. The analyser reported negative costs as numbers; it now flags them as inconsistent.

## Benchmark fix (v8.2.1-exp.1, owner: "Fix the benchmark", Dec 20 19:20 UTC)
- Busy-frame resolution drop (EBR) and v8 shedding are held off during every run of Benchmark v8 effects and restored
  afterwards (off7 'ebr' and 'shed8'), so each run draws exactly the configuration it names.
- Each configuration runs twice, in mirrored order (v7, all, no materials, no bounce, 50%, then back), so steady
  warming affects both ends equally; each cell shows the mean and half the difference of its two runs.
- CPU time per frame (simulation step + draw submission on the main thread) is printed next to fps and p95.
- New run "v8 all 50% res": all eight at half the render resolution per axis (a quarter of the pixels, via a
  benchmark-only quality.forceScale). If a scene speeds up a lot there, pixel work or memory traffic limits it; if it
  does not and CPU time fills the frame, the CPU limits it; otherwise scheduling or GPU work that resolution does not scale.
- About 7.5 minutes for the six scenes (10 runs of 7.5 s each per scene).
- Analyser: scripts/v8-bench-analyse.mjs reads both formats, counts a cost only when it exceeds the two runs' spread,
  and names each scene's limit.

## Second run of the old benchmark (OWNER-DEVICE, Dec 20 20:02 UTC, still v8.2.0-exp.1)
The phone ran the cached v8.2.0-exp.1 (header and layout), not v8.2.1-exp.1 published at 19:56 (see below).
artifacts/v8/device/bench-v8.2.0-exp.1-2026-12-20-run2.txt.

| Scene | v7 run 1 / run 2 | v8 all run 1 / run 2 | no materials | no bounce |
|---|---|---|---|---|
| Crystal Garden | 57.4 / 36.8 | 60.1 / 29.9 | 31.7 / 30.1 | 60.1 / 58.0 |
| Self-Healing Bridge | 45.9 / 27.1 | 60.1 / 38.0 | 31.5 / 38.3 | 33.2 / 49.7 |
| Fire Lattice | 36.4 / 16.6 | 27.8 / 16.2 | 16.7 / 16.7 | 16.6 / 16.5 |
| Replicator Soup | 15.2 / 15.3 | 15.2 / 15.2 | 15.5 / 14.9 | 15.4 / 15.0 |
| Avalanche | 29.7 / 27.0 | 28.7 / 27.3 | 29.6 / 29.1 | 29.8 / 29.6 |
| Selection Pressure | 14.7 / 14.7 | 14.6 / 14.7 | 14.9 / 14.9 | 14.8 / 14.9 |

- The same configuration of the same build moved by up to 30 FPS between the two sessions (Crystal Garden v8 all
  60.1 -> 29.9, v7 57.4 -> 36.8; Fire Lattice v7 36.4 -> 16.6). The busy scenes (Replicator Soup, Selection
  Pressure, Avalanche) repeat within about 1-3 FPS.
- So in the old benchmark the differences between columns on Crystal Garden, Bridge and Fire Lattice are smaller than
  the run-to-run variation: they say nothing about the effects' costs. Run 2 also shows v8 all = v7 within noise.
- Fire Lattice at ~16 FPS in every column of run 2 (run 1 started at 36 and fell): heat or a busy-frame state that
  persists, not an effect cost.
- Why the update did not reach the phone: the service worker serves the cached build first and installs a new one in
  the background when the page loads; the page already open keeps the old code. A page opened before 19:56 (or opened
  once since) shows v8.2.0-exp.1 until it is fully closed and opened again.

## Fixed benchmark on the phone (OWNER-DEVICE, v8.2.1-exp.1, Dec 20 20:13 UTC)
artifacts/v8/device/bench-v8.2.1-exp.1-2026-12-20.txt; analysis bench-v8.2.1-exp.1-analysis.txt. Third benchmark
session in about an hour; busy-frame resolution drop and shedding held off; each cell two runs (mirrored).

| Scene | v8 all ms | vs v7 | materials | bounce | x at 50% res | pixel part | fixed part | CPU ms |
|---|---|---|---|---|---|---|---|---|
| Crystal Garden | 79.4 | n/a (v7 runs 28 and 13 FPS) | +4.2 | +2.4 | 1.51 | 35.6 | 43.7 | 13.1 |
| Self-Healing Bridge | 57.5 | +1.0 | +1.3 | +1.3 | 1.66 | 30.3 | 27.1 | 11.7 |
| Fire Lattice | 67.6 | +1.8 | +2.2 | +1.3 | 1.56 | 32.4 | 35.2 | 11.0 |
| Replicator Soup | 83.3 | +3.3 | +3.3 | +3.3 | 1.49 | 36.6 | 46.7 | 15.8 |
| Avalanche | 41.3 | +4.1 | +3.7 | +4.4 | 1.49 | 18.1 | 23.3 | 7.0 |
| Selection Pressure | 87.7 | +3.7 | +3.0 | +3.7 | 1.52 | 39.9 | 47.8 | 17.1 |

ms per frame from mean fps. "materials" / "bounce" = v8 all minus the run without it. Pixel and fixed parts from a
two-point fit (frame = fixed + pixel x share of pixels; 50% resolution per axis = a quarter of the pixels).

### What the device shows (DEVICE-MEASURED unless marked)
- The repeats agree: 29 of 30 cells within 0.4 FPS of their twin, so this session ranks configurations reliably.
  Exception: Crystal Garden v7 (28.1 then 13.3 FPS), the first and last runs of the session's first scene.
- v8 with all eight costs 1.0-4.1 ms per frame over v7 at fixed High (2-10%), in the 5 scenes that can be compared.
- Material models and Bounce light are that cost. Removing either one alone brings the frame back to v7 within about
  0.5 ms (for example Replicator Soup: v8 +3.3, without materials +0.0, without bounce +0.0). The two costs are not
  additive: only both together cost. INFERENCE (not measurable here): the combined surface shader crosses a GPU
  register or occupancy limit when both are compiled in; each alone stays under it.
- No scene is limited by the main-thread CPU (6-17 ms of 41-88 ms frames). Every scene is GPU-bound at fixed High:
  a quarter of the pixels gives only x1.5-1.7, so about half of each frame is pixel work and half is GPU work that
  does not scale with resolution (23-48 ms). INFERENCE: the fixed part is mostly the per-frame surface cache work on
  busy frames (v7 found busy scenes redraw the whole cache), which v8 does not change.
- Why every column is lower than the first session (v7 average 17.5 vs 33.2): on the busy scenes, holding the
  resolution drop off explains it (Replicator Soup: the drop to 80% would save 0.36 x 36.6 = 13 ms, 83 -> 67 ms =
  15 FPS, which is what session 1 read). Crystal Garden and Bridge fell further (57-60 -> 13-20 FPS); heat after three
  sessions likely contributes (Crystal Garden v7 itself fell from 28 to 13 within this session); the cause there is
  not separated.

### Default configuration (from device evidence)
All eight on at default strengths, with armed shedding as built. Device cost at fixed High 1-4 ms; shedding switches
Material models and Bounce light off on busy frames after missed frames, and the device shows removing either one
removes that cost, so under load the default costs about what v7 costs while calm frames keep full fidelity.

## Frame profile on the phone (OWNER-DEVICE, v8.2.2-exp.1, Dec 20 21:05 UTC)
artifacts/v8/device/profile-v8.2.2-exp.1-2026-12-20.txt. The profiled phases total 4-8 ms per frame against 41-88 ms
frames in the benchmark, and halving the resolution changes nothing. So the per-phase sync (a 1x1 readPixels from a
separate RGBA8 target) does not wait for the GPU on iOS Safari 18.7: each phase reads only its CPU submission time.
- DEVICE-MEASURED, valid as CPU time: submitting a frame costs 4-8 ms on the main thread, of which uploads are 3-6 ms
  (field conversion to half float and the texture uploads); every other phase submits in under 0.5 ms.
- Not measured: where the GPU's 41-88 ms go. Predictions P7a-c (cache share, surface halving, wait share) cannot be
  tested from this text; the method failed on the device, not the predictions.
- Fix (v8.2.3-exp.1): Profile v8 frame now takes one part of the frame away at a time (surface cache held, surface
  not drawn, microstructures and membrane not drawn, bloom off), each run twice in mirrored order, and reads the frame
  interval; the time a part's removal saves is its real cost, GPU included.

## Take-one-part-away profile (OWNER-DEVICE, v8.2.3-exp.1, Dec 20 21:54 UTC)
artifacts/v8/device/profile-v8.2.3-exp.1-2026-12-20.txt. Readable where the two runs agree (Bridge, Fire Lattice: all
spreads <= 0.8 FPS; Selection Pressure "no surface" pinned at 60). Crystal Garden and Replicator Soup repeats differ by
8-16 FPS (the phone's state changed between the two runs), so their savings, including negative ones, are not usable.
Avalanche ran at 60 FPS in every column (fits the frame on a rested phone; earlier sessions read 24-30).

| Part taken away | Bridge | Fire Lattice | Selection Pressure |
|---|---|---|---|
| surface cache redraw | 0.0 ms | 0.6 ms | (spread too wide) |
| surface (relief mesh) | 15.9 ms | 27.0 ms | >= 11.2 ms (hits 60) |
| microstructures + membrane | 14.7 ms | 13.6 ms | (spread too wide) |
| bloom | 1.0 ms | 0.7 ms | (spread too wide) |
| rest (frame minus the above) | 18.3 ms | 19.8 ms | |

- DEVICE-MEASURED: the surface cache redraw is not the cost (0-0.6 ms). Prediction P7a MISSED.
- DEVICE-MEASURED: drawing the relief surface (16-27 ms) and the microstructures plus membrane (14 ms) are most of
  the frame on the scenes that could be read.
- EMU + INFERENCE: the relief mesh is 221k triangles at High (2 vertices per cell; 442k with the membrane pass;
  plus 36 per nanotech instance, 2.5k-9k instances), about 6 pixels per triangle at 780x1688. Shading runs in 2x2
  pixel quads, so small triangles waste work, and at half resolution they shrink to ~1.5 pixels: that explains why a
  quarter of the pixels gave only x1.5 (the "fixed" half is mostly triangle count, not a resolution-free pass).

## Cycle 7 candidate: relief mesh at 1 vertex per cell (EMU, scripts/v8-density.mjs, artifacts/v8/cycle7)
- Triangles: surface 221k -> 55k; with the membrane pass 442k -> 111k (Replicator Soup); Bridge 478k -> 312k.
- EMU frame cost (frozen High, all eight, interleaved): -28% Crystal Garden, -18% Bridge, -26% Replicator Soup.
- Image: close-ups look the same (density-crystal-closeup.jpg), but silhouettes move by about a pixel, so a large
  share of values differ (up to 37% of channels, max 248 at edges). Crystal edges included: under the owner's crystal
  preservation rule this needs his visual judgement before it ships, not a silent change.

## Surface mesh switch (v8.2.4-exp.1, owner: "Add the switch", Dec 20 22:05 UTC)
- Menu > v8 rendering > Surface mesh: Fine (the level's mesh, 2 vertices per cell at High; default) or Light
  (1 vertex per cell, a quarter of the surface and membrane triangles). Remembered (morph.v8.mesh).
- Profile v8 frame: new "light mesh" column (all other columns on Fine), so one run measures the saving on the phone.
- Benchmark headers name the mesh in use.
- EMU checks: Fine image vs v8.2.3-exp.1 identical apart from the known run-to-run pixels (crystal garden 34 values,
  avalanche 7); all off = v7 24/24; menu 10/10; benchmark+profile 9/9; unit 65/65; Chromium 31/31; WebKit 15/15;
  coexist 13/13.
- Prediction (before the device run): Light saves at least half of the "no surface" saving on Bridge and Fire Lattice
  (>= 8 and >= 13 ms per frame), crystal edges look the same to the owner at normal viewing distance.

## Light mesh on the phone (OWNER-DEVICE, v8.2.4-exp.1 profile, Dec 20 23:50 UTC)
artifacts/v8/device/profile-v8.2.4-exp.1-2026-12-20.txt. Crystal Garden repeats differ by 6-13 FPS: not usable.
Selection Pressure's "no micro+shell" (±5.8) and "no bloom" columns sit in the middle of the mirrored order, where a
step change in the phone's state is not cancelled; their 40-49 ms are not credible (bloom is 1-5 ms elsewhere).

| Scene | full frame | Light mesh | saved | faster by | prediction |
|---|---|---|---|---|---|
| Self-Healing Bridge | 18.7 FPS (53.5 ms) | 24.7 FPS | 13.1 ms | 32% | >= 8 ms: HELD |
| Fire Lattice | 15.3 FPS (65.4 ms) | 18.0 FPS | 9.8 ms | 18% | >= 13 ms: MISSED |
| Replicator Soup | 11.9 FPS (84.3 ms) | 17.5 FPS | 27.0 ms | 47% | (none) |
| Selection Pressure | 11.8 FPS (85.0 ms) | 16.6 FPS | 24.8 ms | 41% | (none) |
| Avalanche | 28.6 FPS (34.9 ms) | 31.5 FPS | 3.2 ms | 10% | (none) |

- DEVICE-MEASURED: Light saves 3-27 ms per frame, most on the two slowest scenes, where the surface is drawn twice
  (relief + membrane). The triangle-count reading (finding 30) holds on the device.
- Fire Lattice saved less than predicted: its surface cost (31 ms) is mostly shading of many small lattice features,
  not triangles; Light leaves its 9k nanotech instances (microstructures, 15.8 ms) untouched.
- Also confirmed: cache redraw 0-7 ms; microstructures + membrane 15-17 ms on Bridge and Fire Lattice (nanotech
  instances), ~1 ms elsewhere; bloom 1-5 ms (Crystal Garden 8.5 with wide spread).
- The CPU column rises with the frame (Replicator Soup 32 ms full, 17 ms Light): main-thread time includes waiting for
  the GPU queue, so it is not pure CPU work at these frame rates.
- Visual (OWNER-OBSERVED, Dec 20 23:51 UTC): asked how the crystals looked on Light compared with Fine, the owner
  answered "Looked the same" (a suggested reply he chose; no further detail). Not a pixel comparison; EMU shows Light
  moves the relief silhouette slightly (artifacts/v8/cycle7/density-emu.json).
- Proposed default (needs the owner's yes): Light, with Fine kept selectable.

## v8.2.5-exp.1: Light is the default (owner "Publish it", Dec 20 23:55 UTC)
- Surface mesh default is Light (1 vertex per cell); Fine stays in the menu and a saved choice is kept.
- Light applies only while a v8 effect is on, so all eight off is still the exact v7 image (EMU: 24/24 identical
  to 253f831, every scene and quality level). The v7 column of Benchmark v8 effects therefore draws the v7 mesh.
- Checks (EMU): menu 11/11, bench+profile 9/9, unit 65/65, Chromium 31/31, WebKit 15/15, coexist 13/13.

## Lattice fix on the phone (OWNER-DEVICE, v8.2.6-exp.1 profile, Dec 21 02:00 UTC)
artifacts/v8/device/profile-v8.2.6-exp.1-2026-12-21.txt. Crystal Garden repeats differ by 2-21 FPS again: not usable.
Within-run cost of microstructures + membrane ("no micro+shell" column), against the v8.2.4 profile (Dec 20 23:50):

| Scene | micro+shell v8.2.4 | v8.2.6 | saved | prediction (P8c) |
|---|---|---|---|---|
| Self-Healing Bridge | 17.2 ms | 2.6 ms | 14.6 ms | >= 6 ms: HELD |
| Fire Lattice | 15.8 ms | 0.2 ms | 15.6 ms | >= 5 ms: HELD |
| Avalanche | 1.0 ms | 0.3 ms | 0.7 ms | (none) |

- Full frame (Fine) Bridge 53.5 -> 37.5 ms, Fire Lattice 65.4 -> 49.8 ms. Scenes without a lattice also ran 0.4-8 ms
  faster between sessions (Replicator Soup 84.3 -> 76.6), so part of the full-frame change is the phone's state;
  the within-run column is the reliable measure.
- Default (Light) now: Bridge 28.9 FPS, Fire Lattice 30.0, Avalanche 32.1, Replicator Soup 17.4, Selection Pressure 16.7.
- Fire Lattice's Light saving rose from 9.8 to 16.5 ms: with the lattice no longer the bottleneck, relief triangles are.
- Largest remaining cost: the surface pass, 13-45 ms at Fine (Replicator Soup 43, Selection Pressure 45).

## Diagnostic profile (OWNER-DEVICE, v8.2.7-exp.1, Dec 21 03:28 UTC)
artifacts/v8/device/profile-v8.2.7-exp.1-2026-12-21.txt.
- Unexplained step change: full frame on the same Light mesh rose from the 02:00 run (v8.2.6 "light mesh" column) to
  this run: Replicator Soup 17.4 -> 60.1 FPS, Bridge 28.9 -> 58.1, Fire Lattice 30.0 -> 53.8, Avalanche 32.1 -> 59.2;
  main-thread ms fell from 9-16 to 4-8. The source diff between v8.2.6 and v8.2.7 touches only the profile's columns,
  a test-only uniform (0 by default) and texts; the default image is identical in EMU. So the change is in the phone's
  state or the device, not the build. OWNER-REPORTED (Dec 21 03:38, chosen reply, no detail): "Nothing was different"
  about the phone for this run, so the step change stays unexplained.
- Most scenes now sit at the 60 FPS cap, where removing a part cannot show a saving: their columns rank nothing.
- Only Selection Pressure (35.0 FPS) is below the cap: flat living, no cell pattern, half res and no surface each
  bring it to the cap (saved >= 11.8-11.9 ms, a lower bound); flat plate 6.4 ms with a ±15 FPS spread (not credible).
- Predictions: P9a flat living >= 8 ms on living scenes: HELD on Selection Pressure (>= 11.9), not measurable on
  Replicator Soup (at cap); <= 2 ms elsewhere: held on Bridge 0.3 and Avalanche 0.3, Fire Lattice -2.0 (±7, noise).
  P9b no cell pattern >= 3 ms: HELD on Selection Pressure (>= 11.8). P9c flat plate <= 3 ms: held on Bridge, Fire,
  Avalanche; Crystal Garden and Selection rows not usable. P9d half res >= 10 ms: HELD on Selection (>= 11.9).
- Reading: on Selection Pressure the cell pattern alone (3x3 cell search with 18 sine hashes per pixel) accounts for
  all of the living-matter shading cost this run could see.

## Cell table on the phone (OWNER-DEVICE, v8.2.8-exp.1 profile, Dec 21 04:35 UTC)
artifacts/v8/device/profile-v8.2.8-exp.1-2026-12-21.txt.
- All scenes but Selection Pressure ran at the 60 FPS cap in every column (Crystal Garden's test columns read slower
  than its full frame, with ±13-15 FPS spreads: noise). Capped columns rank nothing.
- Selection Pressure: full frame 40.3±10.3 FPS (its two runs about 30 and 51 FPS); every other column 58-60 FPS.
  On v8.2.7 it was 35.0±5.0 with the same pattern.
- P9e (no cell pattern saves <= 3 ms; full frame >= 8 ms faster than on v8.2.7): MISSED as measured (7.6 ms saved;
  24.8 vs 28.6 ms, ~3.8 ms faster). Not conclusive: the full-frame column's two runs differ by 21 FPS, and it is
  the column that runs first and last for each scene (mirrored order).
- Method reading (THEORY): the first run after a scene loads is slower than the rest (Bridge, Fire Lattice and
  Avalanche full-frame columns were also the lowest in the v8.2.7 run). Every column then reads as a saving against an
  inflated full frame. A warm-up run per scene that is not counted would remove this bias.

## With warm-up (OWNER-DEVICE, v8.2.9-exp.1 profile, Dec 21 07:30 UTC)
artifacts/v8/device/profile-v8.2.9-exp.1-2026-12-21.txt. The owner ran Profile v8 frame (not the requested Benchmark
v8 effects), so there is no v7 column: P10a and P10b are NOT JUDGED.
- Full frame (v8 default: all eight effects, Light, fixed High): Avalanche 60.1, Selection Pressure 59.7±0.3,
  Bridge 59.2±0.4, Replicator Soup 57.8±2.2, Fire Lattice 54.8±4.7, Crystal Garden 45.1±14.9 (unstable, as in every run).
- Warm-up effect: Selection Pressure's full-frame spread fell from ±10.3 (v8.2.8, runs ~30/~51) to ±0.3, supporting
  finding 41 (first-run bias). Most columns now read at or near the cap and differ by noise only.
- P10c (Selection Pressure v8 >= 55 FPS): HELD (59.7), read from the profile's full-frame column.
- Remaining below 55 FPS: Fire Lattice (54.8±4.7, borderline) and Crystal Garden (spread too wide to classify).

## Milestone benchmark, run on Fine (OWNER-DEVICE, v8.2.10-exp.1 Benchmark v8 effects, Dec 22 17:52 UTC)
artifacts/v8/device/bench8-v8.2.10-exp.1-2026-12-22.txt.
- Surface mesh Fine: the benchmark uses the saved Surface mesh choice, and the build shows Fine only when that choice
  is saved as Fine (code: main.ts reads 'morph.v8.mesh' === 'fine'), so the owner's phone kept Fine from an earlier
  menu tap (INFERRED from code, not checked on the phone). Profile v8 frame forces Light, which is why every profile
  since v8.2.7 read Light. So v8 ran without its Light mesh here; v7 columns draw v7 exactly either way.
- Ten minutes earlier, Profile v8 frame (all Light) read 59-60 FPS on five scenes; this run (all columns on the Fine
  or v7 mesh) read 13-44 FPS. THEORY: the phone's speed state follows the run's own load (a heavier mix runs hotter or
  at lower clocks), which would also explain the Dec 21 "step change" (03:28, the first all-Light profile).
- v8 High vs v7 High (ms per frame saved): Bridge 13.9, Fire Lattice 10.5 (the lattice fix); Selection Pressure 1.7,
  Avalanche 0.6 (spreads ±13-15 FPS); Replicator Soup -2.4, Crystal Garden -5.6 (spread ±8-10).
- v8 Auto vs v7 Auto (FPS): Bridge +4.9, Fire Lattice +5.2, Avalanche +5.9, Selection Pressure +0.1, Crystal Garden
  -0.2, Replicator Soup -0.8. Averages: v7 High 23.9, v8 High 25.6, v7 Auto 27.7, v8 Auto 30.2.
- Flat plate (test-only) vs v8 High saved: Selection Pressure 8.4, Fire Lattice 6.6, Avalanche 6.0, Bridge 2.3,
  Crystal Garden 1.2, Replicator Soup 0.0 ms. The plate is a real per-frame cost on four scenes.
- Predictions (all confounded by Fine): P11a (v8 High >= 8 ms faster where v7 High < 55): HELD on Bridge and Fire
  Lattice, MISSED on Replicator Soup, Selection Pressure, Crystal Garden and Avalanche. P11b part 1 (v8 Auto within
  2 FPS of v7 Auto or better): HELD on 6 of 6. P11b part 2 (v8 Auto >= 55 FPS on 5 of 6): MISSED (0 of 6). P11c
  (Crystal Garden flat plate >= 55, spread <= 3): MISSED (22.3±7.7).

## Milestone benchmark on Light (OWNER-DEVICE, v8.2.10-exp.1 Benchmark v8 effects, Dec 22 18:14 UTC)
artifacts/v8/device/bench8-v8.2.10-exp.1-light-2026-12-22.txt. Owner switched Surface mesh to Light ("I'll rerun on
Light", 18:05); header confirms Light. First same-run measure of the v8 default against production v7.
- Averages: v7 High 29.1, v8 High 42.0, v7 Auto 34.5, v8 Auto 43.4 FPS. v8 is ahead of v7 on every scene in both modes.
- v8 High vs v7 High, ms per frame saved: Crystal Garden 16.8, Replicator Soup 15.9, Selection Pressure 15.2, Fire
  Lattice 9.7, Bridge 7.0 (v8 spread ±14.9), Avalanche 0.9 (spreads ±14-16).
- v8 Auto vs v7 Auto: Selection Pressure 60.1 vs 40.7, Fire Lattice 29.8 vs 18.2, Avalanche 60.1 vs 49.3, Bridge 31.0
  vs 24.6, Replicator Soup 19.5 vs 14.7, Crystal Garden 60.0 vs 59.3.
- Predictions: P11a (v8 High >= 8 ms faster where v7 High < 55 on Bridge, Fire Lattice, Replicator Soup, Selection
  Pressure): HELD on 3 of 4 (Fire 9.7, Soup 15.9, Selection 15.2), MISSED on Bridge (7.0, with a ±14.9 v8 spread).
  P11b part 1 (v8 Auto >= v7 Auto - 2 FPS): HELD 6 of 6 (v8 ahead everywhere). P11b part 2 (v8 Auto >= 55 FPS on 5 of
  6): MISSED, 3 of 6 (Crystal Garden, Avalanche, Selection Pressure at 60). P11c (Crystal Garden flat plate >= 55 FPS,
  spread <= 3): MISSED (45.2±14.8), while Crystal Garden's own v8 High and v8 Auto ran a steady 60.
- Flat plate on Light saved little except Avalanche (5.0 ms): the 6-8 ms it saved on the Fine run did not repeat, so the
  plate is not a consistent cost.
- Auto slower than fixed High: on Bridge (v7 24.6 vs 34.3; v8 31.0 vs 45.1) and Fire Lattice (v7 18.2 vs 23.0) the Auto
  run is slower than the fixed High run of the same build, in v7 production too. Auto settled at Medium or High 80% there.
- Still below 55 FPS in Auto: Bridge 31.0, Fire Lattice 29.8 (both at the 30 FPS step), Replicator Soup 19.5.

## v8.2.11-exp.1 Benchmark v8 effects, Light (OWNER, Dec 22 19:54 UTC)
Averages: v7 High 19.0, v8 High 27.3, v7 Auto 23.4, v8 Auto 28.8, v8 flat plate 29.7. Whole session about 35% slower than
18:14 on unchanged v7 code (finding 52). v8 Auto ended at Medium 80% on all six scenes with 2-3 steps in each measured
pass (finding 54). Raw text: artifacts/v8/device/bench8-v8.2.11-exp.1-light-2026-12-22.txt.

## v8.2.12-exp.1 Benchmark v8 effects, Light (OWNER, cooled phone, Dec 23 05:21 UTC)
Averages: v7 High 30.1, v8 High 40.8, v7 Auto 53.5, v8 Auto 56.3, v8 flat plate 46.2. v8 Auto settled on all six scenes
in 3.0-15.1 s with no step while measuring; v7 Auto did not settle in 20 s on four. v8 Auto 60 FPS on five scenes,
Replicator Soup 37.7 at Low 80% (findings 55-57). Raw text: artifacts/v8/device/bench8-v8.2.12-exp.1-light-2026-12-23.txt.
