# MORPH v2 (2.0.0-rc.1) — Qualification record

Date: 2026-12-16. Environment: cloud Linux container, Node 22.23.5, **no GPU and no physical device**.
WebGL 2 ran on software rasterisers (SwiftShader in Chromium, Mesa in WebKitGTK). Nothing here is
physical iPhone acceptance, and no number here predicts iPhone 16e GPU frame rates.
Baseline for every comparison: v1.0.0 = commit c4f8541 (branch `release/v1.0.0`).

## Summary
| # | Criterion | Result | Evidence |
|---|---|---|---|
| B1 | Typecheck and production build | PASS | `npm run typecheck`, `npm run build` (JS 79.6 KB, 27.7 KB gzip; v1 was 35.6 KB) |
| B2 | Simulation correctness and determinism unchanged | PASS | `src/sim/` is byte-identical to v1.0.0 (`git diff c4f8541 -- src/sim` is empty); all 29 v1 tests unchanged and passing; live runs drawn by the WebGL 2 renderer hash the same as headless replays (Chromium, WebKit, soak) |
| B3 | Deterministic replay | PASS | Replay & verify passes in both engines; 40 of 40 soak segments match their replay |
| B4 | v1 save compatibility | PASS | `tests/v2.test.ts`: three saves written by v1.0.0 code (`tests/fixtures-v1-saves.json`) load and continue 600 ticks bit-exactly to the hashes v1 produced |
| B5 | Rendering never changes the simulation | PASS | renderers only read the world; effects use `Math.random`; checked live in both engines |
| B6 | Visual improvement measured against v1 | PASS (pictures) | `artifacts/v2/compare-sheet.png`: v1 and v2 at the same experiment, seed and tick with identical world hashes, plus same-window close-ups |
| B7 | Touch, zoom and layout | PASS | Chromium: touch drawing, pinch zoom and pan without drawing, drawing while zoomed lands on the cell under the finger, zoom reset, portrait and landscape, immersive view. WebKit: drawing while zoomed, immersive view |
| B8 | Offline recovery | PASS | both engines reopen offline from the service worker; save slots and autosave survive reloads |
| B9 | Fallback | PASS | losing the GPU context switches to Classic with the simulation still running; Enhanced comes back on request; Classic selectable in Menu > Graphics |
| B10 | Extended workload stability | PASS | 12-minute soak on the WebGL 2 renderer: 40 experiment segments, 78,193 ticks at 4x with scripted drawing, every hash matched, no page errors, JS heap 3.6 to 4.1 MB after GC (flat), particles well under cap |
| B11 | v1 live app protected during a preview | PASS | `scripts/coexist.mjs`, 6 of 6 (see Preview below) |
| B12 | Rendering performance on iPhone 16e | **NOT MEASURED** | needs the physical device; see Performance |
| B13 | Physical iPhone 16e acceptance | **PENDING (owner's step)** | checklist below |

Unit tests: 38/38 (`npm test`). Chromium: 22/22. WebKit: 14/14.

## Browser engines
- **Chromium 141.0.7390.0** (`@sparticuz/chromium`, headless), Playwright 1.56, 390x844 CSS px, DPR 3, touch via CDP. WebGL 2 on ANGLE SwiftShader (CPU). Script `e2e/chromium.mjs`, results `artifacts/e2e/chromium.json`.
- **WebKitGTK 2.52.6** (MiniBrowser under Xvfb) over WebDriver, 447x806 CSS px, DPR 1. WebGL 2 available (reports "Apple GPU"; it is Mesa software rendering underneath). Script `e2e/webkit.mjs`, results `artifacts/e2e/webkit.json`.

## Visual comparison (v1 vs v2)
`npm run v2:compare -- <v1 dist> dist 600` builds both apps, loads each experiment with seed 1,
runs 600 ticks, checks the two world hashes are identical, then screenshots both and a 24x24-cell
close-up of the busiest area (v1 enlarged from its screen; v2 at 3x camera zoom).
Sheet: `artifacts/v2/compare-sheet.png`; individual images and hashes in `artifacts/v2/`.

| Experiment | Tick | World hash (v1 = v2) |
|---|---|---|
| Crystal Garden | 600 | b835a591 |
| Self-Healing Bridge | 600 | bb40d3bc |
| Fire Lattice | 600 | 333aca6d |
| Replicator Soup | 600 | 8c3216e0 |
| Avalanche | 600 | edbe6944 |
| Selection Pressure | 600 | 2ad52317 |

## Performance
Every run held the fixed 60 Hz simulation (about 60 ticks per second) in every experiment, with
both renderers. Frame rates below are software-GPU numbers and say nothing reliable about an
iPhone's GPU; they are recorded so that later runs on this harness can be compared.

### Chromium, SwiftShader (CPU rasteriser)
Adaptive quality settled at Low in every experiment, as designed for a slow GPU. "draw ms" is
main-thread time per frame for the renderer (packing the world plus issuing GPU commands; on
SwiftShader some rasterising time leaks into it).

| Experiment | Enhanced FPS | level | draw ms 1x | draw ms 4x CPU | Classic FPS | Classic draw ms 1x | Classic draw ms 4x | ticks/s |
|---|---|---|---|---|---|---|---|---|
| Crystal Garden | 15 | Low | 6.38 | 5.32 | 30 | 0.33 | 2.04 | 60.3 |
| Self-Healing Bridge | 15 | Low | 0.52 | 6.73 | 30 | 0.23 | 1.02 | 60 |
| Fire Lattice | 15 | Low | 1.30 | 3.09 | 30 | 0.26 | 2.00 | 59.5 |
| Replicator Soup | 15 | Low | 1.90 | 9.84 | 30 | 0.40 | 2.02 | 60.5 |
| Avalanche | 15 | Low | 0.40 | 4.87 | 30 | 0.29 | 1.22 | 59.8 |
| Selection Pressure | 15 | Low | 1.73 | 4.38 | 29.9 | 0.34 | 4.02 | 60 |

### WebKitGTK, Mesa software rendering (1x)
| Experiment | FPS | level | ms/tick | draw ms | frame p95 ms |
|---|---|---|---|---|---|
| Crystal Garden | 38.5 | Low | 0.44 | 8.03 | 33 |
| Self-Healing Bridge | 38.5 | Low | 0.22 | 7.39 | 35 |
| Fire Lattice | 37 | Low | 0.45 | 7.71 | 32 |
| Replicator Soup | 38.5 | Low | 0.63 | 8.45 | 35 |
| Avalanche | 38.5 | Low | 0.24 | 5.70 | 37 |
| Selection Pressure | 37 | Low | 0.57 | 8.46 | 33 |

### What this does and does not show
- The simulation cost is unchanged from v1 and stays far inside the 16.7 ms budget.
- In software rendering, Enhanced costs more than Classic (15 vs 30 FPS in headless Chromium,
  where the harness caps Classic at about 30). The cost is in pixel shading, which a phone GPU
  does in hardware; a CPU emulating it is not a guide to the A18's GPU.
- Adaptive quality worked as designed: on a slow GPU it stepped down to Low within seconds and
  held there without oscillating. On the iPhone it starts at High (2x pixel ratio) and steps down
  only if the 90th-percentile frame goes over 20 ms.
- The 60 FPS target and the 30 FPS minimum on iPhone 16e can only be confirmed on the device.
  The FPS pill now shows the quality level beside the rate (for example "60 fps · High").

## Preview hosting and v1 protection
v1 lives at https://error404aaron.github.io/morph/ and its service worker answers **every page
under /morph/** with v1's cached page. So a preview at /morph/v2/ cannot be opened on a phone that
already runs v1: it shows v1's page with missing scripts (blank). It does not change v1.
`scripts/coexist.mjs` serves both builds as GitHub Pages would and checks:
- A1 to A3 (a device that runs v1): v1 installs and runs; /morph/v2/ gets v1's page and registers
  nothing new; v1 still reopens offline.
- B1 to B3 (a fresh profile, like a Safari Private tab): /morph/v2/ runs v2 with a worker scoped to
  /morph/v2/ only, caches named `morph-v2-…`, reopens offline, and leaves /morph/ alone.
v2's worker reads only its own cache and deletes a v1 cache only when it served the same address
(that is, when v2 later replaces v1 at /morph/). One edge case stays: if v1 is installed fresh on
a profile that already holds the v2 preview, v1's own worker deletes the preview's offline copy;
the preview re-caches on its next online visit.

### Live preview
gh-pages commit 2a9b2a2 adds the build of v2 7544f4e under `v2/`; the root files (v1, bff1fbb)
are byte-for-byte unchanged (`git diff bff1fbb 2a9b2a2` touches only `v2/`). In a cloud browser on
2026-12-16: https://error404aaron.github.io/morph/ served v1 (no immersive button, no Graphics
menu) and https://error404aaron.github.io/morph/v2/ served v2. That browser has no WebGL 2, so v2
ran on its Classic fallback there (the FPS pill showed no quality level).

## Known limitations
- No GPU and no device: on-device frame rate, thermal behaviour and memory are unmeasured.
- Neither engine is iOS Safari. WebKitGTK shares WebKit but not iOS's GPU driver, compositor,
  touch stack or Home Screen container. Pinch was tested in Chromium only (WebDriver's touch
  actions in WebKitGTK cannot send two fingers); WebKit's zoom check sets the zoom directly.
- WebKitGTK masks its renderer string as "Apple GPU"; it is software rendering.
- A finger that lands and lifts within 70 ms still places matter (as a tap), but a stroke starts
  70 ms after the finger lands unless it moves to a new cell first.

## Physical iPhone 16e acceptance checklist (v2 preview)
In Safari on the iPhone 16e, in a **Private** tab (so v1's offline copy does not answer):
1. Open https://error404aaron.github.io/morph/v2/. MORPH opens with "fps · High" in the top-right pill.
2. Load each experiment. Materials look distinct: violet Alloy plates with glowing joints, glassy
   Crystal branches, glowing Organic cells, fiery Heater and burning matter, pebble Feed.
3. Pinch to zoom in on a Crystal Garden branch, pan with two fingers, then draw while zoomed: the
   mark lands under your finger and the pinch itself drew nothing. Tap the zoom-out button.
4. Watch the pill on Replicator Soup and Selection Pressure for 30 seconds. Target 60 FPS; pass is
   30 FPS or more throughout. Note the level it shows (High, Medium or Low).
5. Tap the expand button: the controls hide and the grid fills the screen. Tap the small button
   top right to bring them back.
6. Menu > Graphics > Classic: the v1 look returns at once; switch back to Enhanced.
7. Make a few strokes, then Menu > Replay & verify. It reports a match.
8. Turn the phone sideways and back: the controls move to the side and the grid stays clear.
Then open https://error404aaron.github.io/morph/ in a normal tab or from the Home Screen icon:
v1 still opens as before.

## Reproducing
```
npm ci && npm run typecheck && npm test && npm run build
npm run e2e:chromium
Xvfb :99 -screen 0 1280x1024x24 & DISPLAY=:99 WebKitWebDriver --port=4444 &
DISPLAY=:99 npm run e2e:webkit
git worktree add /tmp/v1 release/v1.0.0 && (cd /tmp/v1 && npm ci && npx vite build --outDir /tmp/v1dist)
npm run v2:compare -- /tmp/v1dist dist 600
npm run v2:soak -- 12
npm run v2:coexist -- /tmp/v1dist dist
```
