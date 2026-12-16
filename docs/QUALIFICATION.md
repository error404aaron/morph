# MORPH v1 — Qualification record

Date: 2026-12-16. Environment: cloud Linux container, Node 22.23.5, no GPU, no physical device.
Everything below was run in that environment; nothing here is physical iPhone acceptance.

## Summary against acceptance criteria
| # | Criterion | Result | Evidence |
|---|---|---|---|
| A1 | Typecheck and production build | PASS | `npm run typecheck`, `npm run build` (JS 35.6 KB, 13.4 KB gzip) |
| A2 | Deterministic simulation | PASS | `tests/sim.test.ts`: same seed and inputs give identical hashes for all 6 experiments; different seeds diverge |
| A3 | Save, restore and replay | PASS | `tests/persist.test.ts`: save, gzip, load, continue equals an uninterrupted run; replay reproduces the hash; version 2, foreign, corrupt, wrong-size and hash-mismatch saves are rejected |
| A4 | Material behaviours | PASS | `tests/sim.test.ts`: gravity, push, crystal growth and melt, mesh rigidity, bridge repair, fire burn and rebuild, replication with mutation and matter conservation, zero-mutation fidelity, heat selection (hot side keeps over 80% heat-tolerant lineages) |
| A5 | All experiments load and evolve | PASS | unit tests + both browser suites; screenshots `artifacts/e2e/*-<experiment>.png`, `gallery-sheet.png` |
| A6 | Touch and layout in real engines | PASS | Chromium 14/14 (390x844 portrait and 844x390 landscape, DPR 3, touch); WebKit 9/9 (touch pointer actions) |
| A7 | Offline reopen and save recovery | PASS | Chromium: network set offline, page reloads from the service worker. WebKit: preview server stopped, page reloads from the service worker. Both: save slot survives reload with an exact hash match; Chromium: autosave resumes after reload |
| A8 | Performance measured | PASS (emulated) | tables below |
| A9 | Physical iPhone 16e acceptance | PASS (owner-reported) | see Physical iPhone 16e result below |

Unit tests: 29/29 pass (`npm test`, about 45 s).

## Browser engines used
- **Chromium 141.0.7390.0** (`@sparticuz/chromium` build, headless, software rendering), driven by Playwright 1.56. iPhone-like context: 390x844 CSS px, DPR 3, `isMobile`, `hasTouch`; touch drags sent as CDP touch events. Script: `e2e/chromium.mjs`, results `artifacts/e2e/chromium.json`.
- **WebKitGTK 2.52.6** (MiniBrowser, under Xvfb), driven over W3C WebDriver (`WebKitWebDriver`). Drawing uses pointer actions with `pointerType: touch`. Window 447x806 CSS px, DPR 1. Script: `e2e/webkit.mjs`, results `artifacts/e2e/webkit.json`.
- Playwright's own browser downloads are blocked in this environment, which is why these builds were used.

## Performance
All runs keep the fixed 60 Hz simulation rate (about 60 ticks per second) in every experiment.
`projected 60 Hz frame` is the measured cost of one simulation tick plus one draw, against the 16.7 ms budget of a 60 FPS frame.

### Simulation only (Node, `npm run bench`, 600 ticks after 600 warm-up, grid 128x176)
| Experiment | mean ms/tick | p95 ms/tick |
|---|---|---|
| Crystal Garden | 0.43 | 0.60 |
| Self-Healing Bridge | 0.40 | 0.57 |
| Fire Lattice | 0.60 | 0.67 |
| Replicator Soup | 1.00 | 1.11 |
| Avalanche | 0.55 | 0.60 |
| Selection Pressure | 0.89 | 0.96 |

### WebKitGTK (1x)
| Experiment | FPS | ms/tick | draw ms | projected 60 Hz frame ms |
|---|---|---|---|---|
| Crystal Garden | 52.6 | 0.67 | 0.85 | 1.53 |
| Self-Healing Bridge | 55.6 | 0.33 | 0.95 | 1.28 |
| Fire Lattice | 50 | 0.24 | 1.07 | 1.31 |
| Replicator Soup | 52.6 | 0.42 | 0.89 | 1.31 |
| Avalanche | 58.8 | 0.37 | 0.85 | 1.21 |
| Selection Pressure | 55.6 | 0.49 | 0.85 | 1.34 |

### Chromium (1x and 4x CPU throttle)
Headless Chromium here paints at 20 to 30 FPS whatever the load (software compositor, no display vsync), so its FPS column measures the harness, not MORPH. The per-frame work is the useful number.

| Experiment | ms/tick 1x | draw ms 1x | frame ms 1x | ms/tick 4x | draw ms 4x | frame ms 4x |
|---|---|---|---|---|---|---|
| Crystal Garden | 0.54 | 0.36 | 0.90 | 1.59 | 1.07 | 2.66 |
| Self-Healing Bridge | 0.44 | 0.36 | 0.79 | 1.76 | 0.75 | 2.51 |
| Fire Lattice | 0.71 | 0.31 | 1.02 | 1.74 | 0.85 | 2.60 |
| Replicator Soup | 0.83 | 0.31 | 1.14 | 3.41 | 2.78 | 6.19 |
| Avalanche | 0.38 | 0.20 | 0.58 | 1.48 | 1.35 | 2.83 |
| Selection Pressure | 0.75 | 0.76 | 1.51 | 4.15 | 1.74 | 5.89 |

Even with the CPU slowed 4x, the worst projected frame in this run (Replicator Soup, 6.2 ms) fits inside the 16.7 ms budget for 60 FPS. Timings vary between runs on this shared machine: an earlier run of the same code measured up to 10.0 ms (Selection Pressure, 4x), still inside the budget. Canvas 2D was kept; the numbers give no reason to move to WebGL2.

## Known limitations
- No physical device was available. Neither engine above is iOS Safari: WebKitGTK shares the WebKit engine but not iOS's compositor, touch stack, memory limits or Home Screen web-app container.
- Browser FPS figures come from headless or virtual-display rendering without a GPU. On-device FPS must be measured on the iPhone.
- The WebKit window could not be set to exactly 390x844 (it ran at 447x806, DPR 1); the 390x844 layout check is from Chromium.
- In the Chromium harness, a touch drag started within a few milliseconds of a previous tap was dropped by the headless build; the test waits 120 ms between gestures. No such issue appeared in WebKit.
- Saves are local to the device and browser profile. iOS may clear website data for web apps that go unused for several weeks; use save slots as working copies, not archives.
- Saves are portable between devices only through the same app build (format `morph-save` version 1; future versions must migrate it).

## Live deployment
GitHub Pages serves the `gh-pages` branch (commit bff1fbb, the build of main 5d83976) at https://error404aaron.github.io/morph/. GitHub reported the deployment successful at 2026-12-16 18:46 UTC. In a cloud Chromium browser the live page loaded and ran, and a request for `sw.js` came back as the app page, which shows the service worker was installed and serving the cached app. Offline reopening was verified on the same files served from a local `/morph/` path; this environment's network blocks direct requests to github.io, so it could not be repeated against the live host.

## Physical iPhone 16e result (owner-reported)
On 2026-12-16 at 18:51 UTC the owner reported, after running the checklist below on his iPhone 16e against https://error404aaron.github.io/morph/: "All six passed" and "60" (frames per second on Replicator Soup and Selection Pressure).
This is the owner's own report, not instrument-measured evidence: no device logs, frame traces or screenshots were captured, and the checklist he ran was the six-step version sent in chat (install, experiments and touch tools, frame rate, saves, offline reopen, replay and sideways layout).

## Physical iPhone 16e acceptance checklist
On the iPhone 16e, in Safari:
1. Open https://error404aaron.github.io/morph/, tap Share > Add to Home Screen, and open MORPH from the new icon. It opens full screen with no Safari bars.
2. Load each of the six experiments from the picker; each one moves within a second or two.
3. Draw Wall and Mesh with a finger; erase and cut them. Strokes follow the finger without gaps.
4. Use Heat on Fire Lattice and watch the lattice burn and rebuild; use Push on Avalanche.
5. Watch the FPS readout in the top-right pill on Replicator Soup and Selection Pressure at 1x for 30 seconds. Target 60 FPS; pass is 30 FPS or more throughout.
6. Save to a slot, swipe MORPH away in the app switcher, reopen it, and load the slot. The tick and picture match.
7. Turn on Airplane Mode, close MORPH fully, reopen it from the Home Screen. It opens and runs.
8. Make a few strokes, then Menu > Replay & verify. It reports a match.
9. Turn the phone sideways: the controls move to a column on the right and the grid stays clear of them, the notch and the home indicator. Turn it back upright.

## Reproducing the browser runs
```
npm ci && npm run build
# Chromium: uses the @sparticuz/chromium build installed by npm
npm run e2e:chromium
# WebKit: needs WebKitGTK's WebDriver and a virtual display (Debian/Ubuntu)
sudo apt-get install -y webkit2gtk-driver xvfb
Xvfb :99 -screen 0 1280x1024x24 &
DISPLAY=:99 WebKitWebDriver --port=4444 &
npm run e2e:webkit
```
Each run writes `artifacts/e2e/<engine>.json` and screenshots. `node scripts/gallery.mjs 1800` renders every experiment after 1800 ticks.
