# MORPH v3 (3.0.0-rc.1) — Qualification record

Date: 2026-12-17. Environment: cloud Linux container, Node 22.23.5, **no GPU and no physical device**.
WebGL 2 ran on software rasterisers (SwiftShader in Chromium, Mesa in WebKitGTK). Nothing here is
physical iPhone acceptance, and no frame rate here predicts the iPhone 16e's GPU.
Baselines: v1.0.0 = commit c4f8541 (branch `release/v1.0.0`, live at /morph/); v2 candidate = branch
`v2` 7544f4e (preview at /morph/v2/). Both are untouched by this work.

## What v3 is
v3 replaces the renderer, not the simulation. The v2 renderer drew each cell as a lit tile; v3 draws
the same state as matter:

- **Matter tracker** (`src/render/v3/tracker.ts`, CPU, about 0.2 to 1 ms per frame): follows each
  particle of matter across ticks, so a grain that moves keeps its identity, shape and colour and
  glides from cell to cell (eased offsets) instead of blinking between cells. It reports births,
  deaths and transformations, which drive the effects below. It only reads the world.
- **Bodies** (`BODY_VS/FS`): one GPU instance per occupied cell, 20 bytes each, uploaded once per
  frame in a single buffer and drawn in one instanced call. Each material is a procedural
  signed-distance shape, shaded from its own height field with a key light, rim light, a finger
  light under the touch point, and light thrown by nearby glowing matter (last frame's bloom).
  Bonds come from the neighbourhood, so materials join up: stone slabs run flush, crystals form
  faceted shards joined by lattice struts, mesh forms a truss, replicators form a living membrane,
  heaters burn with flickering cores, grains are pebbles smeared along their motion.
  Detail fades with zoom (level of detail by pixels per cell).
- **Continuous animation between ticks**: newborn matter grows in, removed matter dissolves into
  particles, moving matter streaks; time comes from frame time, not ticks, so it stays smooth at any
  speed.
- **Effects**: additive particles (sparks on cuts, spores on replication, embers off hot matter,
  shards on crystal breakage), a half-resolution trail buffer with frame-rate-independent fade,
  two-level bloom from emissive matter only, heat distortion, ACES tone map, vignette and dither,
  a slowly moving substrate behind everything.
- **Adaptive quality**: Low, Medium, High (start) and Ultra, sharing v2's controller (steps down when
  the 90th-percentile frame passes 20 ms, up when it holds under 17.6 ms).

  | Level | Pixel ratio | Bloom | Particles | Detail | Trails | Distortion |
  |---|---|---|---|---|---|---|
  | Low | 1 | 1 level | 300 | none | off | off |
  | Medium | 1.5 | 2 levels | 900 | 0.6 | on | off |
  | High | 2 | 2 levels | 1800 | full | on | on |
  | Ultra | device | 2 levels | 2600 | full | on | on |

- **GPU context loss**: v3 waits up to 2.5 s for the context to come back and rebuilds its
  resources in place; if it never comes back it starts a fresh v3 renderer on a new canvas (at most
  twice), then falls back to Classic. The simulation never stops.
- **Renderers**: Menu > Graphics offers Living (v3, default), v2 and Classic (v1), switchable live.

Reused from PULSAR / PULSAR LIVE (read only, both Canvas 2D): preallocated structure-of-arrays
pools, frame-rate-independent trail fade with residue subtraction, the idea of a quality ladder,
and a service worker that answers navigation only for its own page. PRISM's repository holds only
a README, so it informed nothing concrete.

## Summary
| # | Criterion | Result | Evidence |
|---|---|---|---|
| C1 | Typecheck and production build | PASS | `npm run typecheck`, `npm run build`; JS 116.9 KB (38.8 KB gzip), no new dependencies |
| C2 | Simulation unchanged | PASS | `git diff c4f8541 -- src/sim` is empty; all v1 and v2 tests pass unchanged |
| C3 | Rendering never changes the simulation | PASS | renderer and tracker only read the world; unit test runs 400 tracked ticks and compares hashes; live frames vs headless replay match in Chromium and WebKit |
| C4 | Deterministic replay | PASS | Replay & verify passes in both engines; 42 of 42 soak segments match their replay |
| C5 | Save compatibility | PASS | v1-written saves load and continue bit-exactly (`tests/v2.test.ts`, unchanged); IndexedDB format unchanged |
| C6 | Visual change measured against v1 and v2 | PASS (pictures, video) | `artifacts/v3/compare-sheet.png` and `artifacts/v3/recordings/` (below) |
| C7 | Touch, zoom, layout, immersive view | PASS | Chromium 26/26 and WebKit 15/15 |
| C8 | Offline recovery | PASS | both engines reopen offline from the service worker |
| C9 | GPU context loss | PASS | restore in place, and rebuild when it never returns, in Chromium; restore in place in WebKit |
| C10 | Extended workload | PASS | 12-minute soak on v3 (below) |
| C11 | Normal-Safari blank page fixed for v3, without touching /morph/ | PASS in Chromium and WebKit | `scripts/v3-coexist.mjs` 10/10, `scripts/v3-coexist-webkit.mjs` 7/7 (below) |
| C12 | v1 and v2 preserved | PASS | gh-pages root and /morph/v2/ unchanged; branches `main`, `release/v1.0.0`, `v2` unchanged |
| C13 | 60 FPS target / 30 FPS minimum on iPhone 16e | **NOT MEASURED** | needs the device; see Performance |
| C14 | Physical iPhone 16e acceptance | **PENDING (owner's step)** | checklist below |

Unit tests: 44/44 (`npm test`). Chromium: 26/26. WebKit: 15/15. All on the final build (see Test runs).
The comparison sheet, recordings and soak were made one build earlier; the only change since is the
scroll fix in the app shell (CSS and four scroll listeners), which does not touch rendering.

## Test runs
- **Chromium 141** (`@sparticuz/chromium`, headless), 390x844 CSS px, DPR 3, touch through CDP,
  WebGL 2 on SwiftShader. `e2e/chromium.mjs`, results `artifacts/e2e/chromium.json`. Final build
  26/26. Two real defects were found and fixed on the way:
  - switching from v2 to v3 fell back to Classic, because disposing the v2 renderer fired its own
    lost-context handler (dispose now detaches the handler first);
  - in three of five earlier runs the touch-drawing checks failed: the test's tap on a half-hidden
    material chip scrolled the page body (overflow: hidden still allows a script to scroll it), which
    slid the tool bar over the grid, so the stroke landed on the tool bar. The shell now uses
    overflow: clip and pins every scroll position to zero. The final run passed 26/26.
- **WebKitGTK 2.52.6** (MiniBrowser under Xvfb, WebDriver), WebGL 2 on Mesa (reports "Apple GPU").
  `e2e/webkit.mjs`, results `artifacts/e2e/webkit.json`. Final build 15/15. An earlier run was 13/15:
  the save-slot and replay checks timed out waiting for the save list; a focused run of the same flow
  saved correctly, and every run since has passed 15/15.

## Visual comparison (v1 vs v2 vs v3)
`npm run v3:compare -- <v1 dist> <v2 dist> dist 600` loads each experiment with seed 1 in all three
builds, runs 600 ticks, **checks the three world hashes are identical**, then captures each screen and a
24x24-cell close-up of the busiest area (v1 enlarged from its screen; v2 and v3 at 3x camera zoom).
v1 and v2 were the exact files live on gh-pages (commit 2a9b2a2). Sheet: `artifacts/v3/compare-sheet.png`.

| Experiment | Tick | World hash (v1 = v2 = v3) |
|---|---|---|
| Crystal Garden | 600 | b835a591 |
| Self-Healing Bridge | 600 | bb40d3bc |
| Fire Lattice | 600 | 333aca6d |
| Replicator Soup | 600 | 8c3216e0 |
| Avalanche | 600 | edbe6944 |
| Selection Pressure | 600 | 2ad52317 |

## Recordings
`npm run v3:record -- dist artifacts/v3/recordings 4` records 4-second MP4 clips of real rendered
frames. The script drives the page's animation frames itself with exact 1/60 s timestamps, so every
video frame is a true 1/30 s of simulation and animation at 60 ticks per second, even though the
software GPU takes about a second to draw each one. Playback speed is therefore real time; the clips
say nothing about frame cost. Scripted events: a cut through the Self-Healing Bridge at 0.6 s (debris,
sparks, repair) and a heat burst in Selection Pressure at 1 s.

| Clip | Build | Ticks | v3 tracked moves / births / deaths (whole run so far) |
|---|---|---|---|
| `v3-crystal-garden.mp4` | v3 | 260 to 500 | 283,720 / 1,025 / 507 |
| `v3-healing-bridge.mp4` | v3 | 220 to 459 | 283,729 / 1,103 / 951 |
| `v3-fire-lattice.mp4` | v3 | 319 to 559 | 283,729 / 1,103 / 951 |
| `v3-replicator-soup.mp4` | v3 | 379 to 620 | 535,525 / 5,013 / 2,779 |
| `v3-avalanche.mp4` | v3 | 140 to 380 | 536,203 / 7,008 / 5,255 |
| `v3-selection-pressure.mp4` | v3 | 420 to 660 | 785,225 / 12,649 / 7,321 |
| `v2-healing-bridge.mp4` | v2 | 220 to 460 | — |
| `v2-replicator-soup.mp4` | v2 | 380 to 619 | — |
| `v1-classic-healing-bridge.mp4` | v1 | 220 to 460 | — |
| `v1-classic-replicator-soup.mp4` | v1 | 380 to 619 | — |

The v1 and v2 clips of the bridge and the replicators are matched to the v3 ones: same scene, same warm-up
and the same scripted cut, so they can be watched side by side (v1 and v2 end on the same world hash; the
v3 clip can sit one tick apart because of where the frame steps fall). The FPS pill inside the clips reads
"60 fps" because it measures the driven clock, not the real frame cost.

## Extended workload (soak)
`npm run v3:soak -- 12` ran the v3 renderer on real frames for 12 minutes, cycling all six experiments
with new seeds, scripted drawing, heating, erasing and pushing through the app's own brush path, at 4x
speed. Result (`artifacts/v3/soak.json`): 42 segments, 22,366 ticks, **every segment's live hash matched
its headless replay**, renderer stayed v3 throughout (at Low on this software GPU), no page errors,
particles at most 271 (cap 3000), JS heap 5.0 to 5.3 MB after GC (first half 5.2, second half 5.3: flat).
Fewer ticks than v2's soak (78,193) because frames are slower on SwiftShader and the recordings ran on
the same machine at the same time.

## Performance
### CPU cost (Node, `npm run bench`)
Simulation 0.26 to 0.62 ms per tick (unchanged code from v1). v3 tracker and bond packing: 0.19 to 0.91 ms
mean, p95 at most 1.12 ms per frame, at 1 and 4 ticks per frame (`artifacts/bench.md`). So the CPU side of a
v3 frame is a few milliseconds of a 16.7 ms budget, with no per-frame allocation (all buffers
preallocated; heap flat over the soak).

### Software GPU numbers (not device numbers)
Adaptive quality settled at Low everywhere, as designed for a slow GPU.

| Experiment | v3 Chromium FPS | v3 WebKit FPS | v3 WebKit ticks/s | v2 Chromium FPS | Classic Chromium FPS |
|---|---|---|---|---|---|
| Crystal Garden | 6.7 | 41.7 | 60.3 | 20 | 30 |
| Self-Healing Bridge | 8.6 | 43.5 | 60 | 20 | 30 |
| Fire Lattice | 5.5 | 40 | 60.3 | 20 | 30 |
| Replicator Soup | 5 | 37 | 60 | 20 | 30 |
| Avalanche | 10 | 41.7 | 60 | 20 | 30 |
| Selection Pressure | 4.3 | 37 | 60.3 | 20 | 30 |

What this shows and does not show:
- On SwiftShader v3 is the slowest renderer by far. Profiling showed the cost is per instance, not per
  pixel: quads 16 times smaller took the same time, and changing the screen resolution changed nothing.
  That is a property of a CPU emulating a GPU's vertex stage; a phone GPU processes 10 to 20 thousand
  small instances per frame in well under a millisecond. On SwiftShader the slow frames also cap the
  simulation (Chromium measured 28 to 55 ticks/s instead of 60).
- On WebKitGTK's Mesa renderer (multi-threaded, still software) v3 held 37 to 44 FPS at Low with the
  simulation at a full 60 ticks/s, and the CPU side of the frame (draw ms) was 7.5 to 11.5 ms.
- **Risk, stated plainly:** v3 asks more of the GPU than v2. The iPhone 16e should handle it (it starts
  at High and steps down only if frames run over 20 ms), but only the device can confirm the 60 FPS
  target and the 30 FPS floor. If Low on the phone cannot hold 30 FPS under load, v2 and Classic are one
  tap away in Menu > Graphics, and I would add an automatic step down to v2.

## The normal-Safari blank page
**Cause.** v1's service worker answers every page under /morph/ with v1's cached index.html. That page
loads its scripts by relative path, so at /morph/v2/ it asks for /morph/v2/assets/index-nmjz8q50.js,
which does not exist, and the page stays blank. Only a device that has opened v1 before is affected,
which is why a Private tab works.

**Fix, with no change to /morph/ or v1's service worker.** The v3 build ships two small files at exactly
the paths v1's page asks for (`assets/index-nmjz8q50.js` and `assets/index-XIUyGrt5.css`). When v1's
cached page loads at /morph/v3/, it runs this bridge, which registers v3's own service worker
(`/morph/v3/sw.js`, scope /morph/v3/ only) and reloads; the more specific scope then answers, and v3
starts. It tries at most twice, then shows a Try again button. v3's worker answers only its own page,
uses caches named `morph-v3-…`, and never deletes v1's cache.

**Checks** (the live gh-pages files served as GitHub Pages would, plus the v3 build at /morph/v3/):
- Chromium (`scripts/v3-coexist.mjs`, 10/10): v1 installs; /morph/v3/ on that profile starts v3 (about
  3 s, once); the second visit goes straight to v3; /morph/ is still v1; both reopen offline; caches
  separate; v3's worker ignores other paths; a fresh profile starts v3 directly; /morph/ still v1 there.
- WebKit (`scripts/v3-coexist-webkit.mjs`, 7/7): v1 installs; **control: /morph/v2/ shows the blank
  page** (`artifacts/v3/coexist-webkit-v1-browser-v2-blank.png`); /morph/v3/ starts v3 (about 1 s,
  `coexist-webkit-v1-browser-v3.png`); second visit direct; /morph/ still v1; both reopen with the
  server stopped; caches `morph-9c21b37f27a7` (v1) and `morph-v3-…` kept apart.

**Not fixed:** the v2 preview at /morph/v2/ still shows the blank page in normal Safari on a phone that
ran v1, because v2 was to stay as it is. The same bridge could be added to v2's build, which changes only
files under /morph/v2/; that is Aaron's call.

**One caution for later:** when anything replaces v1 at /morph/, its service worker must not delete
caches it does not own. v1's own worker deletes every `morph-` cache except its own, but only when a new
v1 worker installs, which no longer happens.

## Live preview check (Dec 17, 2026)
The v3 build of commit c8f3016 is published at https://error404aaron.github.io/morph/v3/ (gh-pages commit
92e11b1, which adds only files under v3/; the root v1 files and /morph/v2/ are unchanged against 2a9b2a2).
Checked in a cloud browser with no WebGL 2, so v3 ran its Classic fallback there:
- /morph/v3/ opened MORPH v3 (Graphics menu with Living, v2 and Classic; ticks advancing).
- /morph/ still served v1 (no Graphics menu) and installed v1's service worker.
- On that same browser, /morph/v2/ was then blank (the defect, reproduced live), while /morph/v3/ opened
  and resumed its save at tick 2686.
The living renderer itself was not seen live in that browser; that is step 1 of the iPhone checklist.

## Known limitations
- No GPU and no device: on-device frame rate, heat and memory are unmeasured.
- Neither engine is iOS Safari. Two-finger pinch was tested in Chromium only.
- WebKitGTK reports its renderer as "Apple GPU"; it is software rendering.
- The bridge needs one online visit to /morph/v3/ to install v3; offline before that, the page is blank
  as before.

## Physical iPhone 16e acceptance checklist (v3 preview)
Use **normal Safari** on the iPhone that already runs v1 (this is the case that used to be blank).
1. Open https://error404aaron.github.io/morph/v3/. You may see "Starting the v3 engine…" for a moment
   the first time; MORPH then opens with "fps · High" in the top-right pill. Open it again: it starts
   at once.
2. Load each experiment. Matter should look like materials, not tiles: pebble grains that slide and
   pile, stone slabs, faceted crystal shards joined by thin struts, a glowing violet truss on the bridge,
   a membrane of replicators, burning heaters.
3. Self-Healing Bridge: use Cut across the bridge. Sparks and falling debris, then the bridge grows back.
4. Pinch in on a Crystal Garden branch and pan with two fingers: shapes sharpen and show more detail.
   Draw while zoomed: the mark lands under your finger. Move a finger over glowing matter: a soft light
   follows it.
5. Watch the pill on Replicator Soup and Selection Pressure for 30 seconds each. Target 60 FPS; pass is
   30 FPS or more throughout. Note the level it shows (High, Medium or Low).
6. Menu > Graphics: switch to v2, then Classic, then back to Living. Each switches at once.
7. Make a few strokes, then Menu > Replay & verify: it reports a match.
8. Turn on Airplane Mode and reopen /morph/v3/: it opens offline. Turn it off.
9. Open https://error404aaron.github.io/morph/ (or the Home Screen icon): v1 still opens as before.

## Reproducing
```
npm ci && npm run typecheck && npm test && npm run build && npm run bench
npm run e2e:chromium
Xvfb :99 -screen 0 1280x1024x24 & DISPLAY=:99 WebKitWebDriver --port=4444 &
DISPLAY=:99 npm run e2e:webkit
git worktree add /tmp/ghp gh-pages        # the live v1 root and v2 preview, unchanged
npm run v3:compare -- <v1 files> /tmp/ghp/v2 dist 600
npm run v3:record -- dist artifacts/v3/recordings 4
npm run v3:soak -- 12
npm run v3:coexist -- /tmp/ghp dist
DISPLAY=:99 node scripts/v3-coexist-webkit.mjs /tmp/ghp dist
```
