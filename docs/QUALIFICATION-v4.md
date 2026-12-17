# MORPH v4 (4.0.0-rc.1) — Qualification record

Date: 2026-12-17. Environment: cloud Linux container, Node 22, **no GPU and no physical device**.
WebGL 2 ran on software rasterisers (SwiftShader in Chromium, Mesa in WebKitGTK). Nothing here is
physical iPhone acceptance, and no frame rate here predicts the iPhone 16e's GPU.
Baselines, all untouched by this work: v1.0.0 = commit c4f8541 (branch `release/v1.0.0`, live at /morph/);
v2 = branch `v2` 7544f4e (/morph/v2/); v3 = branch `v3` 243a93d (/morph/v3/). gh-pages before v4: 92e11b1.

## What v4 is
v4 replaces how MORPH is drawn, not what it simulates. v1 to v3 drew the 128×176 cell grid as tiles,
dots or instanced bodies; v4 draws it as one continuous, lit 3D surface of material, built by a
purpose-built renderer, the **MORPH Engine** (`src/engine/`, about 2,100 lines, no runtime dependencies).

Pipeline: **simulation → visual state adapter → geometry + particles → materials + lighting → GPU passes
(+ adaptive quality) → 3D viewport.**

- **Visual state adapter** (`adapter.ts`): the only part that reads the simulation, and it never writes it.
  Per cell it keeps an eased *presence* (matter grows in over about 65 ms and melts out over about 50 ms),
  remembers the material of fading cells, carries a heat field, closes one-cell gaps and fillets inside
  corners in the *visual* field only, and reports structural events: fragments when matter is cut away,
  assembly when it regrows. It packs this into two small textures.
- **Geometry** (`geometry.ts`, `shaders/surface.ts`): a relief mesh (1 to 3 vertices per cell by quality)
  displaced in the vertex shader from a cubic B-spline reconstruction of the field (4 bilinear fetches,
  GPU Gems 2 ch. 20). Neighbouring cells fuse into one C2-smooth solid with bevelled edges; single cells
  become beads; granular matter gets jittered pebble relief so piles never read as a lattice.
- **Materials** (`materials.ts`): physically based (GGX/Smith/Schlick). Walls are brushed dark steel,
  feed is gold granules, crystals are a dark dielectric gem with planar facets and the four lattice colours
  v1 to v3 use (ice, mint, violet, white), mesh is a polished purple alloy truss, replicators are eight
  anodised alloys by genome so lineages stay readable, heaters glow. Materials blend across cell borders
  by coverage, so a boundary is a seam in one solid, not a tile edge.
- **Lighting**: procedural studio environment (warm key softbox, cool strip light, top panel, floor
  bounce, frontal panel), soft contact shadows marched over the field (4 to 11 steps by quality, with
  per-pixel jitter so edges are grain, not stairs), ambient occlusion from the field's mip pyramid,
  emissive heat with bloom, HDR (RGBA16F) with ACES tone mapping. A heat view overlay shows temperature.
- **Animation / physical effects**: eased growth and melting between ticks, fragment shards with gravity
  and spin when structures are cut, sparks at fractures, assembly glints when matter regrows, a touch
  dent under the finger. Time comes from frame time, so it stays smooth at any simulation speed.
- **Camera** (`camera3d.ts`): a perspective camera whose picking plane matches v1's fitted rectangle at
  zoom 1 (with a slight base tilt for depth), tilting further as you zoom in, so drawing still lands on
  the cell under the finger. Pinch, pan and reset work as before.
- **Adaptive quality**: Low, Medium, High (start), Ultra, driven by the shared frame-time controller.

  | Level | Pixel ratio | Mesh density (vertices/cell) | Shadow steps | Bloom | Detail | Shards / sparks |
  |---|---|---|---|---|---|---|
  | Low | 1 | 1 | 5 | off | none | 250 / 300 |
  | Medium | 1.6 | 2 | 7 | on | 0.6 | 600 / 700 |
  | High | 2 | 3 | 9 | on | full | 1000 / 1200 |
  | Ultra | device | 3 | 11 | on | full | 1600 / 2000 |

- **Fallbacks**: without float colour buffers the engine draws straight to the screen with in-shader tone
  mapping and an 8-bit field (checked, `artifacts/v4/direct-fallback.png`); without WebGL 2 it uses Classic.
  GPU context loss: restored in place, or rebuilt as a fresh engine when it never returns, else Classic.
  The simulation never stops.
- **Renderers**: Menu > Graphics offers Engine (v4, default), v3, v2 and Classic, switchable live.
  v4 keeps its own renderer preference key, so it does not change what v1 to v3 remember.

Reuse: PULSAR's structure-of-arrays particle pool pattern (read only); PRISM's lesson of allocating GPU
resources once and rebuilding them on context loss; the app's own GL helpers and quality controller.
Library research and why no engine library was adopted: `docs/ENGINE-RESEARCH.md`.

## How the design was chosen
Three prototypes were built on the real simulation, with identical scenes and cameras (overview, macro,
orbit), and compared on rendered frames and frame cost (`artifacts/v4/proto-sheet-1.jpg`, `-2.jpg`,
`artifacts/v4/perf-*`):
- **A, continuous metallic matter**: one fused, bevelled, lit surface. Chosen: it is the only one that
  reads as physical matter at every zoom.
- **B, organic**: translucent soft bodies; at phone scale it read flat and cartoonish.
- **C, nanotech instancing**: micro meshes per cell; up close it was convincing, but the overview read
  as a dot grid again, which is what v2 and v3 were criticised for.
A was then built out in a standalone lab (`lab.html`, `npm run lab:build`) before integration.

## Summary
| # | Criterion | Result | Evidence |
|---|---|---|---|
| C1 | Typecheck and production build | PASS | `npm run typecheck`, `npm run build`; JS 175.7 KB (60.1 KB gzip), no new runtime dependencies |
| C2 | Simulation unchanged | PASS | `git diff c4f8541 -- src/sim` is empty; all v1, v2 and v3 tests pass unchanged |
| C3 | Rendering never changes the simulation | PASS | adapter only reads the world (unit test over all six experiments, 120 ticks each); live frames vs headless replay match in Chromium and WebKit |
| C4 | Deterministic replay | PASS | Replay & verify passes in both engines; every soak segment matches its replay (below) |
| C5 | Save compatibility | PASS | v1-written saves load and continue bit-exactly (`tests/v2.test.ts`, unchanged); format unchanged |
| C6 | Visual departure from v1 to v3, measured on real frames | PASS (pictures) | `artifacts/v4/compare/compare-sheet.png`: same experiment, seed and tick, identical hashes (below) |
| C7 | Touch, zoom, layout, landscape, immersive view | PASS | Chromium and WebKit runs below |
| C8 | Offline recovery | PASS | both engines reopen offline from the service worker |
| C9 | GPU context loss | PASS | restore in place and rebuild-when-never-restored for the engine in Chromium; restore in place in WebKit |
| C10 | Extended workload | PASS | 12-minute soak on the engine (below) |
| C11 | Separate preview at /morph/v4/ without touching /morph/, v2 or v3 | PASS (emulation) | `scripts/v4-coexist.mjs` 11/11; `scripts/v4-coexist-webkit.mjs` 8/8 |
| C12 | v1, v2 and v3 preserved | PASS | gh-pages root, /morph/v2/ and /morph/v3/ unchanged; branches `main`, `release/v1.0.0`, `v2`, `v3` unchanged |
| C13 | 60 FPS normal / 30 FPS minimum on iPhone 16e | **NOT MEASURED** | needs the device; see Performance and Risks |
| C14 | Physical iPhone 16e acceptance | **PENDING (owner's step)** | checklist below |

Unit tests: 53/53 (`npm test`). Chromium e2e 31/31; WebKit e2e 15/15; soak 41 segments, all hashes match.

## Test runs
| Run | Result | Record |
|---|---|---|
| Unit (Vitest) | 53/53 | `npm test` |
| Chromium e2e (headless Chromium 141, WebGL 2 on SwiftShader, 390×844 DPR 3) | 31/31 | `artifacts/e2e/chromium.json`, 2026-12-17 17:46 UTC |
| WebKit e2e (WebKitGTK MiniBrowser 2.52.6, WebGL 2 on Mesa, reports "Apple GPU") | 15/15 | `artifacts/e2e/webkit.json`, 2026-12-17 17:49 UTC |
| Soak, engine, 12 minutes | PASS | `artifacts/v4/soak.json` |
| Preview coexistence, Chromium | 11/11 | `artifacts/v4/coexist-v4.json` |
| Preview coexistence, WebKit | 8/8 | `artifacts/v4/coexist-webkit-v4.json` |
| Direct fallback (no float colour buffers) | PASS | `artifacts/v4/direct-fallback.png`: engine active, 8-bit field, no GL errors |
| Cut-and-regrow sequence | 10 frames, 0 errors | `artifacts/v4/seq/` |

Earlier runs on the way here failed and were fixed, not retried until green: slow software-GPU frames left the
simulation at about 5 ticks a second (fixed in the main loop, so this helps slow phones too), the quality
controller stepped down too slowly (fixed), and several tests waited fixed times instead of for state (fixed).

## Visual comparison (v1 vs v2 vs v3 vs v4)
`npm run v4:compare -- dist 600` loads each experiment with seed 1 in each renderer of the v4 build
(Classic draws exactly as v1 did), runs 600 ticks, **checks the world hashes are identical**, captures the
screen and a 3× camera-zoom close-up of the busiest window, and composes `artifacts/v4/compare/compare-sheet.png`.
High quality, DPR 3, headless Chromium on SwiftShader: rendered frames, not mock-ups, and not device frames.

| Experiment | Tick | World hash (v1 = v2 = v3 = v4) |
|---|---|---|
| Crystal Garden | 600 | b835a591 |
| Self-Healing Bridge | 600 | bb40d3bc |
| Fire Lattice | 600 | 333aca6d |
| Replicator Soup | 600 | 8c3216e0 |
| Avalanche | 600 | edbe6944 |
| Selection Pressure | 600 | 2ad52317 |

These match v3's recorded table exactly. What the sheet shows: v1 to v3 draw squares, dots or instanced
cells on a flat ground; v4 draws a lit, shadowed solid with bevelled, fused edges (the bridge is a single
machined beam, the avalanche a granular dune, crystals faceted gems). Judging whether that is the look
Aaron wants is his call; passing tests says nothing about it.

## Animation: cut, shatter and regrow
`artifacts/v4/seq/seq-sheet.jpg` shows the lab's Self-Healing Bridge demo at a 3× camera, ticks 55 to 420
(`seq.json` has the world hash for every frame). At ticks 55 to 61 the beam is whole with feed matter above it;
at 63 a cut removes a section and the engine turns the removed cells into lit metal shards; 66 to 90 the shards
scatter and fade while the cut ends glow and round off; by 160 the ends have grown stubs; 220 and 300 show the
two halves reaching toward each other; at 420 the beam is one piece again with a visible seam. The regrowth is
the simulation's own behaviour, unchanged; the engine only draws it.

## Extended workload (soak)
`npm run v4:soak -- 12 dist artifacts/v4`: the six experiments in rotation for 12 minutes in headless Chromium
with the engine renderer. 41 segments, 31,262 ticks in total; **every segment's live hash matched a headless
replay**; the renderer stayed on the engine the whole time; heap 6.2 to 6.6 MB (first half average 6.3, second
half 6.4, so no growth beyond noise); up to 377 particles; no errors.

## Performance
### Software GPU numbers (not device numbers)
Frame time per quality level, engine, Self-Healing Bridge, Chromium on SwiftShader at DPR 3 (`npm run v4:drawms`):

| Level | Buffer | Median frame (ms) | v3 at the same level (ms) |
|---|---|---|---|
| Low | 390×844 (was 488×1055 before the Low change) | about 550–630 | 100 |
| Medium | 624×1350 | 800 | 117 |
| High | 780×1688 | 1,517 | 150 |
| Ultra | 1170×2532 | 2,617 | 267 |

Profiling on SwiftShader at Low (`scripts/v4-costs.mjs`): no shadows 500 ms vs 550; mesh density 1 instead of 2,
350 ms; quarter the pixels, 183 ms. Both triangles and pixels cost on a CPU-emulated GPU.

E2E performance checks (adaptive quality settles at Low on both software GPUs):
| Engine | Renderer | FPS | Sim ticks/s | Quality settled |
|---|---|---|---|---|
| Chromium, no throttle | v4 Engine | 4 | 30–45 | Low |
| Chromium, 4× CPU throttle | v4 Engine | 4 | 41–49 | Low |
| Chromium, no throttle | v3 Living | 4.3–8.6 | 45–60 | Low |
| Chromium, no throttle | v2 Enhanced | 15 | 60 | Low |
| Chromium, no throttle | Classic | 20–30 | 60 | n/a |
| WebKit (Mesa) | v4 Engine | 7.3–8.9 | 60–62 | Low |

On SwiftShader the engine holds 4 FPS and the simulation keeps near real time. These are software-GPU
numbers and say nothing direct about the iPhone.

What this shows and does not show:
- **v4 is the heaviest renderer MORPH has had**: on SwiftShader about 5 to 6 times v3's cost per frame.
  It does per-pixel surface reconstruction (about 20 texture fetches for the surface and normal), PBR,
  marched shadows and occlusion, which a phone GPU is built for and a CPU emulating one is not. A
  hardware GPU like the iPhone 16e's is typically hundreds of times faster than SwiftShader here, which
  would put Low and Medium well inside 16.7 ms, but **that is an estimate, not a measurement**.
- Fixes made because of this (they help any slow device): the simulation now keeps real-time speed down
  to about 4 FPS (up to 16 ticks per frame instead of 8; ticks are deterministic however they are
  grouped), the quality controller steps down after three frames of 100 ms or more instead of waiting
  for ten, Low uses pixel ratio 1 and a 1-vertex-per-cell mesh, and the surface normal takes three
  reconstructions instead of four.
- If the phone cannot hold 30 FPS at Low under load, v3, v2 and Classic are one tap away in Menu > Graphics.

## The /morph/v4/ preview and the blank page
v1's service worker answers every page under /morph/ with v1's cached index.html, which asks for
`assets/index-nmjz8q50.js` relative to the page. v4, like v3, ships a small bridge at exactly that path
(and `index-XIUyGrt5.css`): when v1's page loads at /morph/v4/, the bridge registers v4's own worker
(`/morph/v4/sw.js`, scope /morph/v4/, caches `morph-v4-…`) and reloads, and v4 starts. Nothing under
/morph/, /morph/v2/ or /morph/v3/ changes.

Checks with the live gh-pages files (92e11b1) served as GitHub Pages would, plus the v4 build at /morph/v4/:
- Chromium (`npm run v4:coexist -- <gh-pages tree> dist`, 11/11): v1 installs; v3 runs through its own
  bridge; /morph/v4/ on that profile starts v4 (about 13 s on this software GPU, once); the second visit goes
  straight to v4; /morph/ is still v1 and /morph/v3/ still v3; all three reopen offline; caches
  `morph-9c21b37f27a7` (v1), `morph-v3-…` and `morph-v4-…` stay separate; v4's worker ignores other paths;
  a fresh profile starts v4 directly and /morph/ is still v1 there.
- WebKit: `DISPLAY=:99 npm run v4:coexist-webkit -- <gh-pages tree> dist`, 8/8: v1 installs at /morph/; in that
browser /morph/v2/ shows the blank page (the defect, reproduced as a control); /morph/v4/ starts v4 (1.3 s) and
the second visit goes straight to v4; /morph/ is still v1 and /morph/v3/ still v3; both reopen with the server
stopped; caches `morph-9c21b37f27a7`, `morph-v3-…` and `morph-v4-…` stay separate.

### Live check (2026-12-17, after publishing gh-pages b64dfc7)
Checked in a cloud browser (Chromium without WebGL 2): https://error404aaron.github.io/morph/v4/ serves
v4.0.0-rc.1; with no WebGL 2 it falls back to Classic and the menu says "The MORPH Engine needs WebGL 2; using
Classic." (the fallback working as designed; the engine itself was not visible there). /morph/ is still v1 and
/morph/v3/ still starts v3 through its bridge. Every gh-pages file outside v4/ is byte-identical to 92e11b1.

## Known limitations
- Device frame rate is unmeasured (C13). This is the main open risk of v4.
- The v2 preview at /morph/v2/ still shows the blank page in normal Safari after v1 (unchanged by design).
- The look is one style (metallic programmable matter). The organic and nanotech styles exist in the
  engine and the lab, but are not offered in the app.
- Recorded animation clips were not made for v4; animation evidence is the frame sequence above.

## iPhone 16e checklist (normal Safari, not Private)
Open https://error404aaron.github.io/morph/v4/ in Safari.
1. The app opens (no blank page) and the HUD shows the engine; Menu > Graphics has Engine selected.
2. The scene looks like solid, lit 3D material, not tiles or dots. Pinch to zoom: edges stay smooth and
   the camera tilts into the surface.
3. Self-Healing Bridge: Cut across the beam; fragments fly, sparks show, and the beam regrows.
4. Draw, erase, heat and push land where your finger is, at zoom 1 and zoomed in.
5. Frame rate: Menu shows the FPS and quality. Note the FPS in Replicator Soup and Selection Pressure
   (the busiest scenes) and which quality level it settles on. Target 60, minimum 30.
6. Put the phone in airplane mode and reopen /morph/v4/: it opens offline. /morph/ still opens v1.
7. Switch Graphics to v3 and back to Engine: it switches live and the simulation keeps running.

## Reproducing
`npm ci`; `npm run typecheck`; `npm test`; `npm run build`; `npm run e2e:chromium`;
WebKit: `apt-get install -y --no-install-recommends webkit2gtk-driver xvfb xauth`, `Xvfb :99 &`,
`DISPLAY=:99 WebKitWebDriver --port=4444 &`, `DISPLAY=:99 npm run e2e:webkit`;
`npm run v4:compare -- dist 600`; `npm run v4:soak -- 12 dist artifacts/v4`;
`npm run v4:coexist -- <gh-pages tree> dist`; `DISPLAY=:99 npm run v4:coexist-webkit -- <gh-pages tree> dist`;
`npm run v4:direct`; `npm run lab:build` then
`npm run v4:sequence -- dist-lab <outDir> metal cut '{"zoom":3,"gx":64,"gy":100}' 55,61,63,66,72,90,160` (and `220,300,420` for the regrowth).
