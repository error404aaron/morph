# MORPH MATTER v4.2 qualification register

**Local actual-application integration PASS within tested scope; optional graphics cost risk and Chromium exact-pixel limitation retained; physical and production HOLD.** Engine and UI are the project's actual v9 entry point, not synthetic fixtures. WPE emulated-offline reload reported an internal navigation failure; the distinct actual stopped-origin/fresh-page control subsequently passed. No existing preview or production branch changed.

- Exact baseline source commit: 65f188dc9c314a19f21a3246da7344f9e53b9143.
- Candidate source commit: 8f60089a66ee3682796f708fc1d660cfdc3d5ff8, tree 0e81899c5bcd0fea9132a30d0dd642a63985b10c, branch dot/matter-v4-2; draft PR #1.
- MATTER 4.0 source commit 1ad4134ee2301205fe056c2cffc6a19f6696f9a9, SDK/GLSL library 1.0.0. 11/11 local SHA-256 and remote Git blob identity matches. Type declarations and terrain bridge are local adapter code rather than upstream MATTER files.
- Baseline TypeScript and Vite build PASS; 69/69 existing tests. Candidate TypeScript and Vite build PASS; 75/75 tests (six new focused tests). Lock dependency versions unchanged, only root package release metadata updated. All nine source files in src/sim are unchanged; no simulation engine changes.
- Two clean candidate Vite builds produced identical file SHA-256 manifests. Manifest digest: 515ef8c4aa4d77b6ebfaf3b188014d6b2adcb09f5441d3749c5432422e6ce1ab.
- Chromium 158.0.8127.0, actual entrypoint: 11/11 groups PASS. Planted shader compile fault recovered legacy rendering; four landscapes compared original, MATTER and return; actual UI import, rejected transparent material preserved prior value, exported hashed native envelope, context recovery, real offline browser reopen and no page errors.
- WebKit WPE reported 27.2, actual entrypoint: nine groups passed (same shader fault, landscape, native I/O and context recovery). The first browser-offline-emulation reload failed with internal WebKit navigation error, retained in the receipt. Targeted real stopped-origin/fresh-page check: four assertions passed (material imported/SW active; origin independently unreachable; fresh cached page restored the actual Engine, material and feature; zero page errors).
- Original/fallback pixel equality: WebKit 4/4 exactly 0 different bytes across original vs candidate and off→on→off. Chromium 4/4 within explicit visual tolerance (≤0.1% different bytes and mean absolute channel difference ≤0.03). Observed initial strict harness failures 26 then 19 differing bytes; these are preserved, not relabelled as exact equality. Final Chromium original parity 25–34 changed bytes of 1,014,000; fallback 22–34, shader-fault return 43. This supports near-equivalence, not strict pixel equality. The original GLSL branch is selected with no new effect define when off. Every landscape has intentional large image change under MATTER; simulation hash 165468a8 and three draw calls remained constant.
- Pixel/visual comparison: raw RGBA SHA digests in browser receipts; actual Chromium contact sheet in portable artifact. MORPH retains its original terrain geometry, height detail, atmosphere and lighting model; the selected material changes diffuse/specular PBR response. The shared shader functions are real frozen MATTER GLSL; host-adapted scalar lighting approximation, not full MATTER lab renderer or reference optics.

## Measured software-rendered comparison

Fixed seed 1 Crystal Garden, 90 ticks, frozen world, 390x650 DPR1, Low, five steady draw+readback timings per mode (compile/switch separately measured in receipts). **These are host-local software workload times, not iPhone FPS**, affected by host load and GPU implementation, and not a calibrated cross-engine comparison.

| Landscape | Chromium original → MATTER (ms) | WebKit original → MATTER (ms) |
|---|---:|---:|
| Highlands | 226.8 → 302.0 | 36 → 36 |
| Alpine | 240.6 → 293.5 | 42 → 38 |
| Dunes | 380.6 → 456.3 | 34 → 33 |
| Mesas | 265.7 → 267.0 | 36 → 38 |

The largest local Chromium median increase is ~33%, with raw samples revealing load variation. MATTER remains opt-in, not the recommended default until actual mobile qualification. No new full-screen pass, texture allocation or changed draw count. Existing busy-frame shedding keeps the terrain in the sky cube. Further work should measure GPU-only timers where supported, touch response, scoped mobile quality levels, and 30-minute iPhone 16e physical stability before promotion.

## Rollback and remaining gates

Turn MATTER off or retain original frozen v9. All candidate data uses separate preference, IndexedDB and cache namespaces; no production data or deployment changes. No new Cloudflare account, paid services, or expenditure. Browser receipts are local; actual terrain shader now validated independently from MATTER fixtures. No full optics, arbitrary graph/map import or live cross-application delivery is implied. Actual owner physical Safari device testing, review/merge authorization, and separately authorized isolated HTTPS preview remain outstanding.

Additional actual reflection validation: WebKit WPE direct GPU readPixels of existing 128×128 sky and studio reflection cubemap downward face — both digests changed upon MATTER enable and returned exactly to original upon switch off, zero GL errors and identical world hash throughout. See evidence/matter4/webkit-cubes.json. This is independent evidence of actual reflection-path integration, not merely DOM or fixture execution.
