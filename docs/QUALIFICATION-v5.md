# MORPH v5 (5.0.0-rc.1) — Qualification record

Date: 2026-12-17. Environment: cloud Linux container, Node 22, **no GPU and no physical device**.
WebGL 2 ran on software rasterisers (SwiftShader in Chromium, Mesa in WebKitGTK). Nothing here is
physical iPhone acceptance, and no frame rate here predicts the iPhone 16e's GPU.
Baselines, all untouched by this work: v1.0.0 = c4f8541 (branch `release/v1.0.0`, live at /morph/);
v2 = branch `v2` 7544f4e (/morph/v2/); v3 = branch `v3` 243a93d (/morph/v3/); v4 = branch `v4` 6a58096
(/morph/v4/). gh-pages before v5: b64dfc7.

## What v5 is
v5 evolves the v4 MORPH Engine; it is not a rewrite. The pipeline is still
**simulation → visual state adapter → geometry + particles → materials + lighting → GPU passes → 3D viewport**,
and the simulation is untouched. What changed, milestone by milestone (all on branch `v5`):

| Milestone | Commit | What it did |
|---|---|---|
| M1 Optimise v4 | a9c9480 | Profiled by ablation first. Surface reconstruction was the dominant cost, so the height, normal, shadow and occlusion now come from a view-independent **surface cache** (one MRT pass per frame at 2 to 5 texels per cell) instead of per-pixel marching; granule relief stays per pixel from an analytic gradient so beads stay crisp. High drops to 2 vertices per cell. |
| M2 Material systems | 66b315d | A new default look, **materials**, where each material has its own shading system, not a colour: **metal** (steel panels with seams, bolts, per-panel temper and brushing; brass granules; copper heaters with coils), **crystal** (dielectric with Fresnel, two-wavelength dispersion, an inner reflection bounce, Beer-Lambert absorption, three layers of inclusions, depth glow and facet sparks), **organic** (replicators as cellular tissue: compartments with walls and nuclei, wrapped diffuse and transmission, a clear coat, energy pulsing along the walls, eight pigments by genome), **nanotech** (mesh as a dark carrier with sockets and conductive channels). v4's prototype B (organic) and C (nano) ideas are now real systems inside one engine. |
| M3 Volumetric geometry | 712bae0 | A translucent **membrane shell** (second, depth-tested surface with thin-film iridescence) that wraps organic colonies and fills the gaps between them; nanotech as an instanced **node-and-strut lattice** standing on the surface (low-poly nodes and struts when there are many); **crystal terraces** (stepped growth layers); **vent bays** with slats recessed into 30% of metal panels. |
| M4 Lighting, deformation, animation | e36324b | Light from hot matter (direction from the heat gradient), a cool rim light, a stronger macro tilt for perspective, and a **damped wave field** in the adapter: assembly and fracture events and the finger send ripples and a flash through the surface. |
| M5 Material-specific effects | 44f298a | Particles by material: crystal fractures into flat hexagonal slivers with star glints; living matter bursts into translucent jelly droplets and spores that drift upward; nanotech disassembles into cube debris and assembles from square motes that home in on the site; metal keeps sparks and embers. v4's looks keep exactly their old particles. |
| M6 Qualification | this record | Tests, coexistence, soak, comparison, performance, publication at /morph/v5/. |

Quality levels (adaptive, start at High):

| Level | Pixel ratio | Mesh density (vertices/cell) | Shadow steps | Surface cache (texels/cell) | Detail | Membrane shell |
|---|---|---|---|---|---|---|
| Low | 1 | 1 | 5 | 2 | none | off |
| Medium | 1.6 | 2 | 7 | 3 | 0.6 | on |
| High | 2 | 2 (v4: 3) | 9 | 4 | full | on |
| Ultra | device | 3 | 11 | 5 | full | on |

Fallbacks are as in v4: without float colour buffers the engine draws direct (no cache); without WebGL 2, Classic;
context loss is restored in place or rebuilt. Menu > Graphics still offers Engine, v3, v2 and Classic; the lab
(`lab.html`) offers metal, organic, nano (the v4 looks) and v5 materials.

Reuse, read only: PULSAR's structure-of-arrays particle pool; PRISM's allocate-once, rebuild-on-loss GPU
resource handling. Neither project was modified.

## Summary
| # | Criterion | Result | Evidence |
|---|---|---|---|
| C1 | Typecheck and production build | PASS | `npm run typecheck`, `npm run build`; JS 206.5 KB (68.0 KB gzip; v4 175.7 / 60.1), no new runtime dependencies |
| C2 | Simulation unchanged | PASS | `git diff c4f8541 -- src/sim` is empty; all earlier unit tests pass unchanged |
| C3 | Rendering never changes the simulation | PASS | adapter only reads the world (unit test); live frames vs headless replay match in Chromium and WebKit |
| C4 | Deterministic replay | PASS | Replay & verify in both engines; every soak segment matches its replay |
| C5 | Save compatibility | PASS | v1-written saves load bit-exactly (`tests/v2.test.ts`, unchanged); format unchanged |
| C6 | Visual change vs v4, on real frames at identical state | PASS (pictures) | `artifacts/v5/compare/compare-v4-v5.jpg`, all six hashes identical (below) |
| C7 | Touch, zoom, layout, landscape, immersive view | PASS | Chromium and WebKit e2e |
| C8 | Offline recovery | PASS | both engines reopen offline from the service worker |
| C9 | GPU context loss | PASS | restore in place and rebuild in Chromium; restore in place in WebKit |
| C10 | Extended workload | PASS | 12-minute soak, 40 segments, every hash matches |
| C11 | Separate preview at /morph/v5/ without touching /morph/, v2, v3 or v4 | PASS (emulation) | `scripts/v5-coexist.mjs` 12/12; `scripts/v5-coexist-webkit.mjs` 9/9 |
| C12 | v1 to v4 preserved | PASS | gh-pages root, v2/, v3/, v4/ unchanged; branches `main`, `release/v1.0.0`, `v2`, `v3`, `v4` unchanged |
| C13 | 60 FPS normal / 30 FPS minimum on iPhone 16e | **OWNER-REPORTED: average 55 to 60 FPS** | Dec 18 2026, owner on iPhone 16e; scenes and settled quality not stated; see Performance |
| C14 | Physical iPhone 16e acceptance | **PASSED (owner-reported)** | Dec 18 2026 04:53 UTC, owner: "All passed" (items 1 to 7) |

## Test runs
| Run | Result | Record |
|---|---|---|
| Unit (Vitest) | 53/53 | `npm test` |
| Chromium e2e (Chromium 141, WebGL 2 on SwiftShader, 390×844 DPR 3) | 31/31 | `artifacts/v5/e2e-chromium.json` |
| WebKit e2e (WebKitGTK MiniBrowser 2.52.6, WebGL 2 on Mesa) | 15/15 | `artifacts/v5/e2e-webkit.json` |
| Soak, engine, 12 minutes | PASS | `artifacts/v5/soak.json` |
| Preview coexistence, Chromium | 12/12 | `artifacts/v5/coexist-v5.json` |
| Preview coexistence, WebKit | 9/9 | `artifacts/v5/coexist-webkit-v5.json` |
| Material effects after a cut | frames | `artifacts/v5/m5/fx-*-cut.png` (`scripts/v5-fxshot.mjs`) |

The first WebKit run failed one check (offline: "server still reachable") because a preview server left over
from an earlier script still held the port; after stopping it the full run passed 15/15. Nothing in the app changed.

## Visual comparison (v4 vs v5)
`scripts/v5-compare.mjs` runs each experiment with seed 1 for 600 ticks in each build at its default look
(v4: metal, v5: materials), High quality, DPR 3, headless Chromium on SwiftShader, and captures the screen and a
3× close-up of the busiest region. `scripts/v5-sheet.py` composes `artifacts/v5/compare/compare-v4-v5.jpg`.
Earlier milestone frames are in `artifacts/v5/m1` to `m5`.

| Experiment | Tick | World hash (v4 = v5) |
|---|---|---|
| Crystal Garden | 600 | b835a591 |
| Self-Healing Bridge | 600 | bb40d3bc |
| Fire Lattice | 600 | 333aca6d |
| Replicator Soup | 600 | 8c3216e0 |
| Avalanche | 600 | edbe6944 |
| Selection Pressure | 600 | 2ad52317 |

These are the same hashes v3 and v4 recorded. In v4 every material is a variant of one polished metal; in v5
crystals read as transparent gems with depth, replicators as living tissue under a membrane, the bridge as a
nanotech lattice, walls as machined panels. Whether this is the look Aaron wants is his call; passing tests
says nothing about it.

## Extended workload (soak)
`R=engine node scripts/soak.mjs 12 dist artifacts/v5`: the six experiments in rotation with drawing, 4× speed,
12 minutes. 40 segments, 7,683 ticks; **every segment's live hash matched a headless replay**; renderer stayed on
the engine; heap 6.7 to 7.6 MB (first half average 6.9, second half 6.9: no growth); up to 513 particles; no
errors. The tick total is lower than v4's soak (31,262) because two comparison renders ran on the same 4 CPUs
at the same time; it is a load figure for this container, not a property of v5.

## Performance
### Software GPU (SwiftShader), not device numbers
`scripts/v5-perfcmp.mjs`: median frame interval with the simulation paused at tick 300, quality fixed,
Chromium on SwiftShader at DPR 3, 390×844, mean of two runs per build, same container and conditions.
Run-to-run noise is about ±15%.

| Scene | Level | v4 (ms) | v5 (ms) | Change | Triangles v4 → v5 |
|---|---|---|---|---|---|
| Crystal Garden | Low | 384 | 375 | −2% | 55k → 55k |
| Crystal Garden | Medium | 1,184 | 1,050 | −11% | 221k → 221k |
| Crystal Garden | High | 2,075 | 1,558 | −25% | 498k → 221k |
| Replicator Soup (demanding) | Low | 384 | 408 | +7% | 55k → 55k |
| Replicator Soup | Medium | 1,100 | 1,225 | +11% | 221k → 442k |
| Replicator Soup | High | 2,108 | 1,750 | −17% | 498k → 442k |
| Selection Pressure (demanding) | Low | 383 | 433 | +13% | 55k → 55k |
| Selection Pressure | Medium | 1,142 | 1,358 | +19% | 221k → 442k |
| Selection Pressure | High | 2,158 | 1,750 | −19% | 498k → 442k |

What this shows: the M1 cache paid for the new materials. At High (the start level) v5 is 17 to 25% cheaper
than v4 while drawing much more. At Medium the membrane shell (a second surface pass over organic matter) costs
11 to 19% in the organic scenes; at Low the shell is switched off and v5 is within noise to 13% of v4. Feature
ablation at M1 (`artifacts/v5/ablate-*.json`): High full frame 2,050 → 1,017 ms, Low 433 → 250 ms on that run.

E2E performance checks (adaptive quality settles at Low on both software GPUs): Chromium v5 engine 4 FPS with the
simulation at 7.5 to 30 ticks/s, the same FPS v4 recorded; WebKit (Mesa) 4.0 to 5.2 FPS at Low.

### Device (iPhone 16e)
**Owner-reported, Dec 18 2026 04:51 UTC: "FPS is average 55 to 60".** This is the owner's own reading on his
iPhone 16e, not a measurement taken by this project; the scenes and the settled quality level were not stated, and the
owner reported the full checklist (items 1 to 7) "All passed" at 04:53 UTC. It meets the 30 FPS minimum and sits just under the 60 FPS target.

Pre-device estimate, kept for the record: A phone GPU is built for exactly this work (texture fetches, PBR, instancing) and is typically
hundreds of times faster than SwiftShader here, which would put Medium and High well inside 16.7 ms, but **that is
an estimate, not a measurement**. If the phone cannot hold 30 FPS under load, the adaptive controller steps down
to Low (no membrane, 1 vertex per cell, no detail) and Menu > Graphics still offers v3, v2 and Classic.

## The /morph/v5/ preview
Like v3 and v4, v5 ships a small bridge at v1's asset names so that on a phone that already ran v1 (whose
service worker answers every page under /morph/), /morph/v5/ installs v5's own worker (scope /morph/v5/,
caches `morph-v5-…`) and reloads instead of showing a blank page. v5 keeps its own renderer preference
(`morph.v5.renderer`). Nothing under /morph/, /morph/v2/, /morph/v3/ or /morph/v4/ changes.

Checks with the live gh-pages files (b64dfc7) served as GitHub Pages would, plus the v5 build at /morph/v5/:
- Chromium, 12/12: v1 installs; v3 and v4 run through their own bridges; /morph/v5/ on that profile starts v5
  (about 15 s once, on this software GPU); the second visit goes straight to v5; /morph/ is still v1, /morph/v3/
  v3 and /morph/v4/ v4; all four reopen offline; caches `morph-9c21b37f27a7` (v1), `morph-v3-…`, `morph-v4-…`
  and `morph-v5-…` stay separate; v5's worker ignores other paths; a fresh profile starts v5 directly.
- WebKit, 9/9: v1 installs; /morph/v2/ shows the blank page (the old defect, reproduced as a control);
  /morph/v5/ starts v5 and the second visit goes straight to it; /morph/ is still v1, /morph/v3/ v3,
  /morph/v4/ v4; v5 and v1 reopen with the server stopped; caches stay separate.

## Known limitations
- Device frame rate is owner-reported at an average of 55 to 60 FPS (C13); which scenes and quality level it covers is not yet known.
- At Medium the membrane shell costs 11 to 19% in organic scenes on the software GPU.
- Crystal edges still show a slight sawtooth at the silhouette (also in v4); vent slat highlights are bright;
  organic cell walls are fairly prominent at macro zoom.
- The v2 preview still shows the blank page in normal Safari after v1 (unchanged by design).

## iPhone 16e checklist (normal Safari, not Private)
Open https://error404aaron.github.io/morph/v5/ in Safari.
1. The app opens (no blank page) and Menu > Graphics has Engine selected.
2. Crystal Garden: crystals look like transparent gems with depth and flashing facets; walls look like machined
   metal panels. Pinch to zoom: the camera tilts into the surface and edges stay smooth.
3. Replicator Soup: colonies look like living tissue (cells with walls and nuclei) under a thin shimmering membrane.
4. Self-Healing Bridge: the beam is a lattice of nodes and struts. Cut across it: cube fragments fly, the surface
   ripples, and the beam regrows. Cut a crystal: glinting slivers. Cut a colony: droplets and drifting spores.
5. Draw, erase, heat and push land where your finger is, at zoom 1 and zoomed in.
6. Frame rate: Menu shows FPS and quality. Note the FPS and settled quality in Replicator Soup and Selection
   Pressure (the busiest scenes). Target 60, minimum 30.
7. Airplane mode, reopen /morph/v5/: it opens offline. /morph/ still opens v1 and /morph/v4/ still opens v4.

## Reproducing
`npm ci`; `npm run typecheck`; `npm test`; `npm run build`; `npm run e2e:chromium`;
WebKit: `Xvfb :99 &`, `DISPLAY=:99 WebKitWebDriver --port=4444 &`, `DISPLAY=:99 npm run e2e:webkit`;
`R=engine node scripts/soak.mjs 12 dist artifacts/v5`;
`node scripts/v5-coexist.mjs <gh-pages tree> dist`; `DISPLAY=:99 node scripts/v5-coexist-webkit.mjs <gh-pages tree> dist`;
build v4 (`git worktree add <dir> v4`, `npx vite build --outDir <v4dist>`), then
`node scripts/v5-compare.mjs <v4dist> v4` and `node scripts/v5-compare.mjs dist v5`, `python3 scripts/v5-sheet.py artifacts/v5/compare <out.jpg>`;
`node scripts/v5-perfcmp.mjs <v4dist> v4` and `node scripts/v5-perfcmp.mjs dist v5`;
`node scripts/v5-fxshot.mjs <prefix> crystal-garden,replicator-soup,healing-bridge 3 2`.

## Live check (2026-12-17, after publishing gh-pages f0dc110)
gh-pages f0dc110 adds `v5/` only; `git diff b64dfc7 f0dc110 -- . ':!v5'` is empty, so the root (v1), v2/, v3/ and
v4/ are byte-identical. Checked in a cloud browser (Chromium without WebGL 2): https://error404aaron.github.io/morph/v5/
serves this build (its `sw.js` has prefix `morph-v5-` and precaches `index-R0X7O4d3.js`, the build of 26b6026); with no
WebGL 2 there the app runs on Classic, the designed fallback, so the engine itself was not visible in that browser.
/morph/v4/ still serves v4's worker (`morph-v4-c9ce15703f08`).
