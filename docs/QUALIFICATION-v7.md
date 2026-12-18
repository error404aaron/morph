# MORPH v7 (7.0.0-rc.1) — Qualification record

Date: 2026-12-18. Environment: cloud Linux container, Node 22, **no GPU and no physical device**.
WebGL 2 ran on software rasterisers (SwiftShader in Chromium, Mesa in WebKitGTK). Nothing here is
physical iPhone acceptance, and no frame rate here predicts the iPhone 16e's GPU.
Baselines, all untouched by this work: v1.0.0 = c4f8541 (branch `release/v1.0.0`); v2 to v5 on their branches and
previews; v6 = branch `v6` (production at /morph/ since gh-pages 91bfbe3, preview at /morph/v6/; owner-reported
on iPhone 16e "55-60 fps mostly"). gh-pages before v7: 91bfbe3.

## What v7 is
v7 is a **performance-first** release of the v6 engine, with no new features and no change to the look. Every
optimisation had to give the same image as v6, pixel for pixel, on the same scene; anything that changed a pixel
was cut back or removed. The v6 engine path is still inside the build (the in-app benchmark uses it to compare
both on the same scene), so v7 is one switch away from v6.

Where v6 spends its time (SwiftShader, High, `artifacts/v7/profile-v6.json`, `matbench-v6.json`): the relief
surface pass (about 900–1,000 ms of a 1,400–2,200 ms frame), the surface cache prepass (about 260–330 ms, redone
every frame in every scene), and in scenes with nanotech mesh the instanced micro meshes (a block of mesh alone:
1.58 million triangles, 3,640 ms of 5,200 ms).

| Change | What it does | Kept? | Evidence |
|---|---|---|---|
| Tiled incremental surface cache | The cache is split into 16-cell tiles. Each frame v7 compares the visual state with the last frame (heights, classes, dynamics, deformation, occupancy, the organic membrane and the touch reach) and recomputes only tiles whose inputs changed, plus one tile around them. The redraw uses a scissor over the same full-target quad, so each texel is computed exactly as a full pass would. | Yes | cache bit-identical to a full recompute in all six scenes at all four levels; cache phase in calm scenes 271 → 85 ms, 285 → 54 ms, 266 → 0.3 ms |
| Upload skipping | Textures are uploaded only when their contents changed. | Yes | same images; uploads were already small (4–8 ms) |
| Surface early-out on bare plate | Where no matter covers a point the result is the bare plate; v7 skips the material work that multiplies into a weight of exactly 0. | Yes | exact images; with the draw order below, surface pass 1–11% cheaper |
| Nanotech fragment shader | Skips lighting terms that are always zero for the micro meshes. | Yes | exact images |
| Draw order | Micro meshes first, then the surface with a depth test; background drawn at the far plane without depth writes, so hidden pixels can be rejected early. | Yes (neutral here) | exact images; on SwiftShader the micro pass grows as much as the surface pass shrinks (net about 0). Apple GPUs remove hidden pixels in hardware, so the device effect is unknown. |
| Organic membrane only where needed | The membrane pass draws only the rows near organic matter. | Yes | exact images |
| Back-face culling | Skips the back faces of the micro meshes. | Only for bead and crystal meshes | culling the chamfered and hull meshes changed pixels in Self-Healing Bridge and Fire Lattice (those meshes are not watertight as built), so it is off for them |
| Plate skip under full coverage | Skip the plate shading where matter covers a point fully. | **Removed** | changed 1 of 5.3 million colour values by 1/255 in three scenes (GLSL `mix(a, b, 1)` is not always exactly `b`), with no measurable gain |
| Program-set cache | Switching between the v6 and v7 paths reuses compiled shaders instead of recompiling. | Yes | benchmark switches paths per scene without a compile stall |
| Adaptive quality, finer steps | In Auto, v7 first lowers the render resolution (100% → 90% → 80%) before dropping a quality level, and climbs back the same way. After a drop that follows a minute of sustained load it holds for two minutes (sustained-load hold), and a step that fails twice in five minutes is not retried. The status bar shows the resolution when below 100%. | Yes | `tests/v7.test.ts` (5 tests); soak settled at Low 80% on the software GPU with no flapping |
| In-app benchmark | Menu > Run > Benchmark runs each scene three ways on identical state: v6 path at High, v7 path at High, v7 path on Auto (and reports where Auto settles). The order of the two High runs alternates per scene so a phone warming up does not favour either. | Yes | `scripts/v7-bench-check.mjs` 5/5 |
| Own preview family | Worker scope /morph/v7/, caches `morph-v7-…`, preferences `morph.v7.*`, bridge key `morph.v7.bridge`. | Yes | coexistence 11/11 and 7/7 |

Not done in v7: a per-material budget for the nanotech micro meshes (the single largest cost found). Lowering
their density at High would change the look, which v7 was not allowed to do. Whether it is needed depends on the
phone's benchmark (see Next steps in the report).

## Summary
| # | Criterion | Result | Evidence |
|---|---|---|---|
| C1 | Typecheck and production build | PASS | `npm run typecheck`, `npm run build`; JS 240.9 KB (80.2 KB gzip; v6 229.8 / 77.2), no new runtime dependencies |
| C2 | Simulation unchanged | PASS | `git diff c4f8541 -- src/sim` and `git diff origin/v6 -- src/sim` are empty |
| C3 | World hashes equal v6 | PASS | tick 600, seed 1: b835a591, bb40d3bc, 333aca6d, 8c3216e0, edbe6944, 2ad52317 (`artifacts/v7/hashes-tick600.txt`), the same as v3 to v6 |
| C4 | Deterministic replay | PASS | every soak segment's live hash matches a headless replay; Chromium and WebKit replay checks |
| C5 | Save compatibility | PASS | save format unchanged; v1 saves load bit-exactly (`tests/v2.test.ts`); save/slot/reload e2e |
| C6 | Same image as v6 | PASS | `scripts/v7-verify.mjs`: frozen state, v6 path vs v7 path, 24 of 24 (6 scenes × Low, Medium, High, Ultra) with 0 differing colour values and a bit-identical cache (`artifacts/v7/verify-final-*.jsonl`) |
| C7 | Faster than v6 on identical scenes (emulation) | PASS, small | final build, interleaved A/B, High: v7 cheaper in all six scenes, 0.5% to 19.6% (table below) |
| C8 | Touch, zoom, layout, landscape, immersive view, context loss, offline | PASS | Chromium 31/31, WebKit 15/15 |
| C9 | Sustained load | PASS | 12-minute soak alone, 41 segments, 27,049 ticks, every hash matches, heap 8.7–9.3 MB (flat), no errors, always on the v7 path |
| C10 | Separate preview at /morph/v7/, /morph/ (v6) and v2 to v6 previews untouched | PASS (emulation; live below) | `scripts/v7-coexist.mjs` 11/11; `scripts/v7-coexist-webkit.mjs` 7/7; gh-pages diff outside `v7/` empty |
| C11 | In-app benchmark works and restores the session | PASS | `scripts/v7-bench-check.mjs` 5/5 |
| C12 | 60 FPS normal / 30 FPS minimum on iPhone 16e | **NOT YET MEASURED** | owner's in-app benchmark |
| C13 | Physical iPhone 16e acceptance | **PENDING (owner)** | checklist below |

## Test runs
| Run | Result | Record |
|---|---|---|
| Unit (Vitest) | 63/63 | `npm test` (5 new in `tests/v7.test.ts`) |
| Chromium e2e (Chromium 141, WebGL 2 on SwiftShader, 390×844 DPR 3) | 31/31 | `artifacts/v7/e2e-chromium.json` |
| WebKit e2e (WebKitGTK MiniBrowser 2.52.6, WebGL 2 on Mesa) | 15/15 | `artifacts/v7/e2e-webkit.json` |
| Image parity v6 vs v7 | 24/24 exact | `artifacts/v7/verify-final-high.jsonl`, `verify-final-low-medium-ultra.jsonl` |
| Soak, 12 minutes, alone | PASS | `artifacts/v7/soak.json`, `soak.log` |
| Preview coexistence, Chromium | 11/11 | `artifacts/v7/coexist-v7.json` |
| Preview coexistence, WebKit | 7/7 | `artifacts/v7/coexist-webkit-v7.json` |
| Benchmark end to end | 5/5 | `artifacts/v7/bench-check.json`, `bench-sheet.png` |

One Chromium run (the second of three) failed one check, "save to slot, reload, load slot": the loaded tick was
107 instead of 342. It ran while another CPU-heavy job was running in the container; the check waits a fixed 200 ms
after tapping Load. The same check passed in the first run and in the third run with nothing else running. v7
does not touch saving or loading. Kept as `artifacts/v7/e2e-chromium-run2-under-load.log`.

## Performance
### Software GPU (SwiftShader), not device numbers
`scripts/v7-ab.mjs`: the same build, the same scene state (tick 300, sim playing), the v6 path and the v7 path
alternating within each round (2 warm-up and 4 GPU-synced frames each), medians of 3 rounds, High, DPR 3,
390×844, nothing else running. Run-to-run noise is about ±15%.

| Scene | v6 path (ms/frame) | v7 path (ms/frame) | Change | Cache pass v6 → v7 (ms) |
|---|---|---|---|---|
| Crystal Garden | 1,817 | 1,795 | −1.2% | 268 → 277 |
| Self-Healing Bridge | 2,470 | 2,228 | −9.8% | 271 → 85 |
| Fire Lattice | 2,952 | 2,719 | −7.9% | 285 → 54 |
| Replicator Soup | 1,938 | 1,928 | −0.5% | 265 → 269 |
| Avalanche | 1,777 | 1,429 | −19.6% | 266 → 0.3 |
| Selection Pressure | 2,166 | 2,066 | −4.6% | 282 → 287 |

Earlier runs during development on a build that still had the plate skip: calm scenes −16% to −24%; animated
scenes +3.9% to −7.4% across a 3-round and a 6-round run (`ab-f.json`, `ab-f6.jsonl`). Taken together: the gain
is real and steady in calm scenes (Self-Healing Bridge, Fire Lattice, Avalanche), where most of the surface stays
still and the cache barely redraws; in the animated scenes (Crystal Garden, Replicator Soup, Selection Pressure)
the whole surface moves every frame, every cache tile redraws, and the result is within noise of v6 (no
regression, no reliable gain).

### Device (iPhone 16e)
Not measured. v6 was owner-reported at "55-60 fps mostly". The in-app benchmark (checklist item 3) measures v6 and
v7 on the same phone, scene by scene, and says where Auto settles.

### Reading the in-app benchmark
Menu > Run > Benchmark: each of the six scenes three times, 1× speed, 1.5 s settle (3 s for Auto) and 6 s
measured: **v6 High** (the v6 engine path), **v7 High** (the v7 path, same look), **v7 Auto** (automatic quality,
and the level and resolution it settles on, for example "High" or "Medium 90%"). About 2.5 minutes. Afterwards it
restores your scene, tick, play state, speed and quality setting. Copy puts the text on the clipboard. On the
software GPU here the FPS columns are meaningless (frames are paced by SwiftShader, not the display).

## The /morph/v7/ preview
Like v3 to v6, v7 ships a small bridge at v1's asset names so a phone whose older worker still answers pages under
/morph/ installs v7's own worker (scope /morph/v7/, caches `morph-v7-…`) and reloads instead of showing a blank
page. v7 keeps its own preferences (`morph.v7.renderer`, `morph.v7.dynamics`). Nothing under /morph/ (v6) or
/morph/v2/ to /morph/v6/ changes.

Checks with the live gh-pages files (91bfbe3) served as GitHub Pages would, plus the v7 build at /morph/v7/:
- Chromium, 11/11: /morph/ (v6) installs; the v6 preview runs; /morph/v7/ on that profile starts v7 (about 14 s
  once on this software GPU); the second visit goes straight to v7; /morph/ and /morph/v6/ are still v6; all three
  reopen offline; caches `morph-main-…`, `morph-v6-…` and `morph-v7-…` stay separate; a fresh profile starts v7
  directly with one worker scoped to /morph/v7/ and reopens offline; /morph/ still serves v6.
- WebKit, 7/7: the same on a browser that already runs /morph/ and the v6 preview, including reopening all three
  with the server stopped.

## Known limitations
- No device numbers yet; C12 and C13 are the owner's steps.
- In animated scenes the incremental cache redraws everything, so v7 is about as costly as v6 there.
- The draw-order change is neutral on the software GPU; its effect on the phone is unknown.
- The nanotech micro meshes remain the largest single cost (unchanged, by design: reducing them changes the look).
- v7 has no user-facing switch to the v6 path; the benchmark uses it internally, and /morph/ is v6 for side-by-side
  comparison.

## iPhone 16e checklist (normal Safari, not Private)
Open https://error404aaron.github.io/morph/v7/ in Safari.
1. The app opens (no blank page) on Crystal Garden; the status line shows FPS and a quality level.
2. Look: compare a few scenes with /morph/ (v6) in another tab. They should look the same; v7 changes speed only.
3. Frame rate: Menu > Run > Benchmark (about 2.5 minutes; keep the phone still, screen on, not charging if you
   can). Press Copy and paste the results back. For each scene it gives v6 High, v7 High and where v7 Auto settles.
4. Sustained load: play Fire Lattice or Self-Healing Bridge for 5 minutes on Auto while drawing now and then.
   Note whether the status line shows a resolution such as "High 90%" or "sustained-load hold", and whether
   motion stays smooth.
5. Touch, zoom, cut and heat still behave as in v6 (cracks, dents, heat fronts).
6. Airplane mode, reopen /morph/v7/: it opens offline. /morph/ still opens v6.

## Reproducing
`npm ci`; `npm run typecheck`; `npm test`; `npm run build`; `npm run e2e:chromium`;
WebKit: `apt-get install -y webkit2gtk-driver xvfb xauth`, `Xvfb :99 &`, `DISPLAY=:99 WebKitWebDriver --port=4444 &`,
`DISPLAY=:99 npm run e2e:webkit`;
`ENGINE=v7 R=engine node scripts/soak.mjs 12 dist artifacts/v7` (alone);
`git worktree add <tree> origin/gh-pages`, `node scripts/v7-coexist.mjs <tree> dist`,
`DISPLAY=:99 node scripts/v7-coexist-webkit.mjs <tree> dist`;
`node scripts/v7-bench-check.mjs dist`; `npx vite-node scripts/v7-hashes.ts`;
`QS=0,1,2,3 node scripts/v7-verify.mjs dist` (image parity); `ROUNDS=3 node scripts/v7-ab.mjs dist <label>` (A/B, alone);
`node scripts/v7-profile.mjs`, `node scripts/v7-matbench.mjs` (per pass and per material).

## Live check (2026-12-18, after publishing gh-pages 6a52cc1)
gh-pages 6a52cc1 adds `v7/` only (a normal fast-forward push from 91bfbe3); `git diff 91bfbe3 6a52cc1 -- . ':!v7'` is
empty, so /morph/ (v6) and /morph/v2/ to /morph/v6/ are byte-identical. Checked in a cloud browser (Chromium
without WebGL 2): https://error404aaron.github.io/morph/v7/sw.js is this build (prefix `morph-v7-`, version
`a8a3eb627fc6`, precaches `index-PBU3KSjp.js`, the build of 9d05bd7); /morph/v7/ opens, and its menu has Engine,
Auto/Low/Medium/High/Ultra, Matter dynamics and Benchmark. Without WebGL 2 that browser shows the Classic look, so
it says nothing about the engine on a phone. https://error404aaron.github.io/morph/sw.js is still v6 (prefix
`morph-main-`, version `7bf7dd611064`). Rollback: revert 6a52cc1 on gh-pages (removes `v7/` only).
