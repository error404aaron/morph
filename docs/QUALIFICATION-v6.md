# MORPH v6 (6.0.0-rc.1) — Qualification record

Date: 2026-12-18. Environment: cloud Linux container, Node 22, **no GPU and no physical device**.
WebGL 2 ran on software rasterisers (SwiftShader in Chromium, Mesa in WebKitGTK). Nothing here is
physical iPhone acceptance, and no frame rate here predicts the iPhone 16e's GPU.
Baselines, all untouched by this work: v1.0.0 = c4f8541 (branch `release/v1.0.0`, live at /morph/);
v2 = branch `v2` (/morph/v2/); v3 = branch `v3` (/morph/v3/); v4 = branch `v4` (/morph/v4/);
v5 = branch `v5` ae2a6d8 (/morph/v5/, accepted on iPhone 16e by the owner, average 55 to 60 FPS).
gh-pages before v6: f0dc110.

## What v6 is
v6 adds **physically dynamic matter** to the v5 engine; it is not a rewrite. The simulation is untouched.
A new CPU stage, **MatterDynamics** (`src/engine/physics.ts`), sits between the visual state adapter and the GPU:

**simulation → visual state adapter → matter dynamics (visual only) → geometry + particles → materials + lighting → GPU passes**

Each frame it reads the world (type, temperature, energy) and the adapter's events, and writes two small
textures (128×176 RGBA8 each): **phys** (displacement x/y, stress, damage) and **flow** (energy, thermal front,
healing, melt). The shaders read them only when dynamics are on; with dynamics off they compile to exactly the
v5 shaders. Nothing flows back into the simulation, so hashes, replays and saves are unchanged.

| Milestone | Commit | What it did |
|---|---|---|
| M1 Baseline and benchmark | 776081d | Per-scene v5 frame cost on the software GPU (heaviest: Fire Lattice). An **in-app benchmark** (Menu > Run > Benchmark) that runs all six scenes with the v5 look and with v6 dynamics at fixed High quality and reports FPS, 95th-percentile frame time, frame CPU and dynamics cost, with a Copy button, so the device baseline can be measured on the phone itself. A **Matter dynamics** switch (Menu > Graphics) turns v6 off for an exact v5 look. |
| M2 Dynamic deformation | 776081d | An elastic displacement field per cell (spring to rest, coupling only to neighbouring matter so free surfaces do not pull), integrated at fixed 60 Hz steps: the finger presses matter away and drags it along the stroke; heat pushes matter away from hotter neighbours (thermal expansion); soft and molten matter **sags** under gravity; hot crystal, mesh and tissue **melt** (stiffness drops, the surface slumps and glows). The surface is drawn through a backward warp, so it bends and stretches rather than moving cells. Surface tension rounds molten edges. |
| M3 Fracture dynamics | 776081d | Fragment events start **crack walkers** that run along cleavage directions (long straight fissures in crystal, short ones in mesh), cross gaps in sparse lattices, branch, and cut **damage** into the material; cracked cells stop transmitting shear, so the two sides separate. Fissures are dark with a bright rim in crystal. Damage throws debris and **heals**: assembly events zip cracks closed and damage decays per material. Strain shows as **stress**: photoelastic fringes in crystal, a cool sheen on metal and mesh. |
| M4 Volumetric materials and internal energy | da2d761 | **Thermal fronts** (the difference between a fast and a slow temperature) glow as a moving band; **energy** from mesh and replicators spreads through connected matter and is drawn as directional streaks that keep each lineage's colour; internal **cavities** and **laminations** under crystal and metal; organelles deeper in tissue with rims. |
| M5 Qualification | this record | Tests, coexistence, soak, comparison, performance, publication at /morph/v6/. |

Costs were kept down as the work went: the thermal, energy and melt fields update every other row per frame
(each at double step), the phys texture is RGBA8 rather than float, the packing writes one 32-bit word per cell,
and when everything is at rest the uploads are skipped. Dynamics CPU per frame, Node on this container's CPU,
sim playing with touch strokes half the time (`npx vite-node scripts/v6-phys-bench.ts`), before → after
optimisation: about 2.3–3.9 ms → **1.0–3.2 ms** (Replicator Soup 2.2, Selection Pressure 2.5–3.2, Crystal
Garden 1.7, Fire Lattice 1.2–1.3, Self-Healing Bridge 1.0–1.1, Avalanche 1.0). On the same CPU the simulation and
adapter take 8.6–11.6 ms, so dynamics add roughly 10–30% to the CPU work of a frame. In a browser under load the
figure is higher (1.5–6.6 ms with the soak running alongside, `scripts/v6-dynprobe.mjs`); the texture uploads cost
0.1–0.7 ms on SwiftShader.

## Summary
| # | Criterion | Result | Evidence |
|---|---|---|---|
| C1 | Typecheck and production build | PASS | `npm run typecheck`, `npm run build`; JS 229.8 KB (77.2 KB gzip; v5 206.5 / 68.9), no new runtime dependencies |
| C2 | Simulation unchanged | PASS | `git diff c4f8541 -- src/sim` and `git diff ae2a6d8 -- src/sim` are empty |
| C3 | Rendering and dynamics never change the simulation | PASS | unit test (hashes with and without dynamics); live frames vs headless replay match in Chromium and WebKit |
| C4 | Deterministic replay | PASS | Replay & verify in both engines; every soak segment matches its replay |
| C5 | Save compatibility | PASS | v1-written saves load bit-exactly (`tests/v2.test.ts`, unchanged); format unchanged |
| C6 | Dynamics behave physically and settle | PASS | `tests/v6.test.ts`: a touch deforms and the field stays bounded and settles to rest; a crystal cut cracks and the damage heals to zero; Fire Lattice produces a heat front and melt |
| C7 | Visual change vs v5, on real frames | PASS (pictures) | `artifacts/v6/seq/*` (dynamics off vs on: crack, cut, heat, press, looks); `artifacts/v6/compare/compare-v5-v6.jpg` at identical hashes |
| C8 | Touch, zoom, layout, landscape, immersive view | PASS | Chromium and WebKit e2e |
| C9 | Offline recovery | PASS | both engines reopen offline from the service worker |
| C10 | GPU context loss | PASS | restore in place and rebuild in Chromium; restore in place in WebKit |
| C11 | Extended workload | PASS | 12-minute soak, 41 segments, every hash matches, heap flat |
| C12 | Separate preview at /morph/v6/ without touching /morph/ or v2 to v5 | PASS (emulation and live) | `scripts/v6-coexist.mjs` 12/12; `scripts/v6-coexist-webkit.mjs` 9/9 |
| C13 | v1 to v5 preserved | PASS | gh-pages root and v2/ to v5/ unchanged; branches `main`, `release/v1.0.0`, `v2` to `v5` unchanged |
| C14 | In-app benchmark works and leaves the session as it was | PASS | `scripts/v6-bench-check.mjs` 5/5 (`artifacts/v6/bench-check.json`, `bench-sheet.png`) |
| C15 | 60 FPS normal / 30 FPS minimum on iPhone 16e | **OWNER-REPORTED: "55-60 fps mostly"** | Dec 18 2026 06:50 UTC, owner on iPhone 16e; per-scene benchmark text and settled quality not provided |
| C16 | Physical iPhone 16e acceptance | **PASSED (owner-reported)** | Dec 18 2026 06:52 UTC, owner: "All passed" (items 1 to 8; frame rate in C15) |

## Test runs
| Run | Result | Record |
|---|---|---|
| Unit (Vitest) | 58/58 | `npm test` (5 new in `tests/v6.test.ts`) |
| Chromium e2e (Chromium 141, WebGL 2 on SwiftShader, 390×844 DPR 3) | 31/31 | `artifacts/v6/e2e-chromium.json` |
| WebKit e2e (WebKitGTK MiniBrowser, WebGL 2 on Mesa) | 15/15 | `artifacts/v6/e2e-webkit.json` |
| Soak, engine, 12 minutes | PASS | `artifacts/v6/soak.json` |
| Preview coexistence, Chromium | 12/12 | `artifacts/v6/coexist-v6.json` |
| Preview coexistence, WebKit | 9/9 | `artifacts/v6/coexist-webkit-v6.json` |
| Benchmark end to end | 5/5 | `artifacts/v6/bench-check.json` |

## Visual evidence
`scripts/v6-seq.mjs` drives the lab build through short sequences with dynamics off (the v5 look) and on, at the
same state, and `artifacts/v6/seq/` holds the pairs:
- `crack-off-vs-dyn.jpg`, `crack-close-t8-t40.png`: a cut through Crystal Garden. With dynamics, dark fissures with
  bright rims run out from the cut, fringes show the stress, debris flies, and the cracks close again over time.
- `cut-heat-off-vs-dyn.jpg`, `heat-press-off-vs-dyn.jpg`: heating Fire Lattice and pressing a finger into matter.
  With dynamics the lattice warps away from the heat, a glowing thermal front moves through it, and matter
  dents under the finger and springs back.
- `organic-mesh-off-vs-dyn.jpg`, `selection-pressure-off-vs-dyn.png`: tissue and lattice at rest. The differences
  here are subtle (energy streaks in lineage colours, deeper organelles); most of v6 is in motion, not in a still.

`artifacts/v6/compare/compare-v5-v6.jpg` puts the v5 frames from v5's qualification next to v6 frames of the same
experiments at tick 600, seed 1, High, with world hashes that match v5's (below).

| Experiment | Tick | World hash (v5 = v6) |
|---|---|---|
| Crystal Garden | 600 | b835a591 |
| Self-Healing Bridge | 600 | bb40d3bc |
| Fire Lattice | 600 | 333aca6d |
| Replicator Soup | 600 | 8c3216e0 |
| Avalanche | 600 | edbe6944 |
| Selection Pressure | 600 | 2ad52317 |

These are the hashes v3, v4 and v5 recorded. In these stills, captured with the simulation paused after a few
rendered frames, v5 and v6 look almost the same: the visible differences are crystal cavities, energy streaks and
organelles. Scenes at rest carry little deformation or damage, so the pairs in `artifacts/v6/seq/` are the real
evidence for v6.

Whether this is the look Aaron wants is his call; passing tests says nothing about it.

## Extended workload (soak)
`R=engine node scripts/soak.mjs 12 dist artifacts/v6`: the six experiments in rotation with drawing, 4× speed,
12 minutes. 41 segments, 22,486 ticks; **every segment's live hash matched a headless replay**; renderer stayed
on the engine (adaptive quality settled at Low on the software GPU); heap 7.9 to 8.4 MB (first half average 8.3,
second half 8.4: no growth); up to 529 particles; no errors.

## Performance
### Software GPU (SwiftShader), not device numbers
`scripts/v6-perf.mjs`: median frame interval with the simulation paused at tick 300, quality fixed, Chromium on
SwiftShader at DPR 3, 390×844, v5 and v6 builds run one after the other in the same container. Run-to-run noise is
about ±15%.

| Scene | Level | v5 (ms) | v6 (ms) | Change | Triangles v5 → v6 |
|---|---|---|---|---|---|
| Replicator Soup | Low | 400 | 400 | +0% | 55k → 55k |
| Replicator Soup | Medium | 1,183 | 1,483 | +25% | 442k → 442k |
| Replicator Soup | High | 1,650 | 2,100 | +27% | 442k → 442k |
| Selection Pressure | Low | 333 | 450 | +35% | 55k → 55k |
| Selection Pressure | Medium | 1,133 | 1,517 | +34% | 442k → 442k |
| Selection Pressure | High | 1,733 | 2,250 | +30% | 442k → 442k |
| Crystal Garden | Low | 383 | 450 | +17% | 55k → 55k |
| Crystal Garden | Medium | 1,033 | 1,300 | +26% | 221k → 221k |
| Crystal Garden | High | 1,583 | 1,967 | +24% | 221k → 221k |
| Fire Lattice | Low | 700 | 917 | +31% | 386k → 386k |
| Fire Lattice | Medium | 1,600 | 1,933 | +21% | 551k → 551k |
| Fire Lattice | High | 2,367 | 2,750 | +16% | 551k → 551k |
| Self-Healing Bridge | Low | 483 | 483 | +0% | 147k → 147k |
| Self-Healing Bridge | Medium | 1,350 | 1,483 | +10% | 313k → 313k |
| Self-Healing Bridge | High | 2,100 | 2,133 | +2% | 477k → 477k |
| Avalanche | Low | 383 | 450 | +17% | 69k → 69k |
| Avalanche | Medium | 1,050 | 1,117 | +6% | 234k → 234k |
| Avalanche | High | 1,683 | 1,800 | +7% | 259k → 259k |

What this shows: with the simulation paused the dynamics fields are mostly at rest, so this is the cost of the v6
shader paths (warped surface lookups, the crack, stress, front and streak terms), not of motion. v6 costs 0 to 35%
more per frame than v5 on this software GPU, most in the organic scenes at Medium and High (+25 to +34%) and least
in Self-Healing Bridge and Avalanche (+2 to +17%). A software rasteriser makes texture lookups especially
expensive, so the share on a phone GPU may be smaller, but that is an estimate. The CPU cost of the dynamics comes
on top of this when matter moves (see What v6 is).

### Device (iPhone 16e)
**Owner-reported, Dec 18 2026 06:50 UTC: "55-60 fps mostly".** This is the owner's own reading on his iPhone 16e,
not a measurement taken by this project, and the per-scene benchmark results were not shared. On the owner's
acceptance table (55-60 continue, 45-54 minor optimisation, 30-44 engine optimisation, below 30 significant
optimisation) this is the top band. The owner recommends that the next cycle (v7) be performance-first, without a
major feature expansion, and that v1 stay in production until the preferred successor passes physical acceptance.

Pre-device note, kept for the record: v5 on the same phone was reported at an average of 55 to 60 FPS. v6 adds roughly 10–30% CPU
per frame for the dynamics and some shader work; whether the phone still holds 60 is exactly what the in-app
benchmark answers. If the phone cannot hold 30 FPS under load, the adaptive controller steps down quality, and the
Matter dynamics switch restores the exact v5 look and cost.

### Reading the in-app benchmark
Menu > Run > Benchmark runs each of the six scenes twice at fixed High quality, 1× speed (1.5 s settle, 6 s
measure each): first with the v5 look (dynamics off), then with v6 dynamics. It then restores your scene, tick,
play state, speed, quality setting and dynamics switch. The sheet shows per scene: FPS and 95th-percentile frame
time (ms) for both, the average CPU time of a v6 frame, and the dynamics share. Copy puts the whole text on the
clipboard. On the software GPU here the FPS column is meaningless (frames are paced by SwiftShader, not the
display) and the dynamics column is inflated by SwiftShader using the same CPU; on a phone both are real readings.

## The /morph/v6/ preview
Like v3 to v5, v6 ships a small bridge at v1's asset names so that on a phone that already ran v1 (whose
service worker answers every page under /morph/), /morph/v6/ installs v6's own worker (scope /morph/v6/,
caches `morph-v6-…`) and reloads instead of showing a blank page. v6 keeps its own preferences
(`morph.v6.renderer`, `morph.v6.dynamics`). Nothing under /morph/ or /morph/v2/ to /morph/v5/ changes.

Checks with the live gh-pages files (f0dc110) served as GitHub Pages would, plus the v6 build at /morph/v6/:
- Chromium, 12/12: v1 installs; v3 and v5 run through their own bridges; /morph/v6/ on that profile starts v6
  (about 13 s once, on this software GPU); the second visit goes straight to v6; /morph/ is still v1, /morph/v3/
  v3 and /morph/v5/ v5; all four reopen offline; caches `morph-9c21b37f27a7` (v1), `morph-v3-…`, `morph-v5-…`
  and `morph-v6-…` stay separate; v6's worker ignores other paths; a fresh profile starts v6 directly.
- WebKit, 9/9: v1 installs; /morph/v2/ shows the blank page (the old defect, reproduced as a control);
  /morph/v6/ starts v6 on the engine and the second visit goes straight to it; /morph/ is still v1, /morph/v3/ v3,
  /morph/v5/ v5; v6 and v1 reopen with the server stopped; caches stay separate.

## Known limitations
- Device frame rate with dynamics is owner-reported as "55-60 fps mostly" (C15); which scenes fall below 55 is not yet known.
- Much of v6 shows in motion (cracks spreading and healing, matter denting and springing back, fronts moving);
  still frames of scenes at rest change less.
- Energy streaks and deeper organelles are subtle; stress fringes in crystal show only under strain.
- The dynamics run on the CPU, on the main thread; on a busy frame they compete with the simulation.
- The v2 preview still shows the blank page in normal Safari after v1 (unchanged by design).

## iPhone 16e checklist (normal Safari, not Private)
Open https://error404aaron.github.io/morph/v6/ in Safari.
1. The app opens (no blank page), Menu > Graphics has Engine selected and **Matter dynamics** switched on.
2. Crystal Garden: cut across a crystal with erase. Dark cracks run out from the cut, glinting debris flies,
   coloured stress bands flash, and over a few seconds the cracks close again.
3. Press and hold a finger on matter, then drag: the surface dents under the finger, smears along the stroke and
   springs back when you lift.
4. Fire Lattice: heat a part of the lattice. A glowing front moves through it, the lattice warps away from the
   heat, and hot parts sag and melt.
5. Replicator Soup and Self-Healing Bridge: energy shows as faint moving streaks in each colony's own colour;
   cut the bridge and watch it crack, separate and heal.
6. Frame rate: Menu > Run > Benchmark (about 1.5 minutes, keep the phone still and the screen on). Press Copy and
   paste the results back. Target 60 FPS with dynamics, minimum 30.
7. Menu > Graphics > Matter dynamics off: the look returns to v5. Switch it back on.
8. Airplane mode, reopen /morph/v6/: it opens offline. /morph/ still opens v1 and /morph/v5/ still opens v5.

## Reproducing
`npm ci`; `npm run typecheck`; `npm test`; `npm run build`; `npm run e2e:chromium`;
WebKit: `Xvfb :99 &`, `DISPLAY=:99 WebKitWebDriver --port=4444 &`, `DISPLAY=:99 npm run e2e:webkit`;
`R=engine node scripts/soak.mjs 12 dist artifacts/v6`;
`node scripts/v6-coexist.mjs <gh-pages tree> dist`; `DISPLAY=:99 node scripts/v6-coexist-webkit.mjs <gh-pages tree> dist`;
`node scripts/v6-bench-check.mjs dist`; `npx vite-node scripts/v6-phys-bench.ts`; `node scripts/v6-dynprobe.mjs`;
build v5 (`git worktree add <dir> v5`, `npx vite build --outDir <v5dist>`), then
`node scripts/v6-perf.mjs <v5dist> v5-run` and `node scripts/v6-perf.mjs dist v6-run`;
`node scripts/v6-compare.mjs dist v6`, `python3 scripts/v6-sheet.py`;
`npm run lab:build`, then `node scripts/v6-seq.mjs <dist-lab> artifacts/v6/seq <crack|cut|heat|press|look-<experiment>>` with and without `DYN=0`.

## Live check (2026-12-18, after publishing gh-pages 2f08abf)
gh-pages 2f08abf adds `v6/` only; `git diff f0dc110 2f08abf -- . ':!v6'` is empty, so the root (v1) and v2/ to v5/
are byte-identical. Checked in a cloud browser (Chromium without WebGL 2): https://error404aaron.github.io/morph/v6/
serves this build (its `sw.js` has prefix `morph-v6-`, version `7bf7dd611064`, and precaches `index-eZHa62NQ.js`,
the build of da2d761); the menu shows the Matter dynamics switch and the Benchmark button. With no WebGL 2 there the
app runs on Classic, the designed fallback, so the engine itself was not visible in that browser. /morph/ still
serves v1's worker (`morph-9c21b37f27a7`) and /morph/v5/ still serves v5's (`morph-v5-7b660098aa4a`).

## Moving v6 to /morph/ (rehearsal, 2026-12-18)

The owner chose v6 for the main address /morph/ (06:55 UTC, "v6"). Nothing is published until the owner confirms the staged change.

**What changes on gh-pages.** Only the root files: `index.html`, `sw.js` and `assets/` (v6's app files plus the two bridge files at v1's asset names). `icons/`, `manifest.webmanifest`, `.nojekyll` and `v2/` to `v6/` are byte-identical. The app script is the same file the owner accepted at /morph/v6/ (`index-eZHa62NQ.js`, sha256 c24f407f…). v1 stays on branch `release/v1.0.0` and in the archives.

**Root build.** `MORPH_CACHE_PREFIX=morph-main- npx vite build --outDir dist-root`. Without the variable the build keeps the `morph-v6-` prefix. The /morph/ worker uses its own cache family (`morph-main-`) so it and the /morph/v6/ preview worker never delete each other's offline copy.

**Defect found and fixed in the rehearsal.** The first rehearsal failed (9/11): GitHub Pages lets browsers keep files for 10 minutes, so the new worker precached v1's page from the browser's HTTP cache and the phone kept showing v1, even offline. The worker template now precaches with `cache: 'reload'`. The live /morph/v6/ preview keeps its published worker; it was never affected, because no other build had used its address.

| Check | Chromium | WebKit (MiniBrowser 2.52.6) |
|---|---|---|
| Before: v1 installed at /morph/ (Chromium: with a saved game), v5 and v6 previews installed | pass | pass |
| After the switch: opens of /morph/ until v6 shows | 2 (v1, v6) | 3 (v1, v1, v6) |
| Game saved in v1 loads in v6 at /morph/ with the same tick and hash | pass | not run |
| v5 and v6 previews still open as themselves | pass (also v2, v3) | pass |
| /morph/, /morph/v5/, /morph/v6/ reopen offline | pass | pass |
| v1 offline copy replaced by `morph-main-`; preview copies kept | pass | pass |
| /morph/ worker answers only its own page (/morph/nope is 404) | pass | not run |
| Fresh profile: /morph/ starts v6 directly, worker scope /morph/, offline reopen | pass | not run |
| Total | 11/11 | 6/6 |

Scripts: `scripts/v6-promote.mjs` and `scripts/v6-promote-webkit.mjs` (`<old-tree> <new-tree>`). Records: `artifacts/v6/promote/`.

**What a phone that runs v1 will see.** The first one or two opens of /morph/ (or the home-screen icon) after the push can still show v1 while the new worker installs. From then on /morph/ is v6, also offline, with existing saves. A phone that never opened MORPH gets v6 straight away.

**Rollback.** Revert the gh-pages commit (a new commit, no force-push). A rolled-back root would carry v1's worker again, which deletes every other `morph-` cache on activation, so previews re-download once.

## Published at /morph/ (2026-12-18)

The owner replied "Publish v6" at 07:06 UTC. gh-pages 91bfbe3 pushed at about 07:07 UTC as a fast-forward from 2f08abf (no force-push). Live check in a cloud browser at about 07:08 UTC:
- /morph/sw.js is the new worker: cache family `morph-main-`, version 7bf7dd611064, precaches `index-eZHa62NQ.js`, precache with `cache: 'reload'`.
- /morph/ opens v6 (Menu shows Matter dynamics and Benchmark). The cloud browser has no WebGL 2, so it showed the Classic fallback, as in earlier live checks. It resumed an earlier autosave in that browser.
- /morph/v6/sw.js is unchanged (`morph-v6-`, same version).

Device check (owner's step, normal Safari): open /morph/ (or the home-screen icon) twice; confirm v6 shows, saves are listed, and the v5 and v6 previews still open. **Owner-reported 2026-12-18 07:49 UTC: "All good".** MORPH v6 is the production version at /morph/.
