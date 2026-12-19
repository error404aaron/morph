# MORPH v7 consolidated engineering lessons (for the Shared Engineering Knowledge Base)

Labels: EMU = measured in emulation (SwiftShader/Chromium, relative only) · MODEL = calculated · THEORY = reasoned from how the hardware or browser works, not measured · OWNER-DEVICE = owner-reported on iPhone 16e.
Physical device results for the final candidate are pending; no lesson below claims a device gain.

## L-v7-1 Tile-based GPU optimisation
- THEORY: Apple GPUs render in tiles; a pass that starts without a clear loads the old target from memory, and depth kept after the last use is written back. Clearing first and invalidating dead depth (B1) removes that traffic without changing pixels.
- EMU: B1 image identical (24/24 frozen, 6/6 live); review found no added passes or syncs.
- OWNER-DEVICE: B1 55-60 FPS mostly, dips about 40, conditions not matched to the baseline; gain not shown.
- Lesson: load/store savings are free in image terms but cannot be seen in emulation; plan the device A/B before building them.

## L-v7-2 Render-target memory traffic reduction
- EMU: busy scenes change 20-22k of 22.5k cells per frame, so the surface cache redraws fully at any tile size; tile tracking only helps calm scenes. Half-refreshing busy frames (B2a) cut cache work about 52% and busy frames about 21%, at the cost of up to one frame of lighting lag while matter moves.
- MODEL: moving shading into the cache would save at most about 12% of a busy frame (material detail is 20-30% of the surface pass; per-pixel shading about 75% of it).
- Lesson: measure what changes per frame before designing an incremental cache; ablate shader parts before moving work between passes.

## L-v7-3 Early busy-scene resolution adjustment
- EMU: drawing busy frames at 80% saves 14-16% of a busy frame; the image softens as much as Auto's own 80% step. 90% changes the image almost as much for half the saving.
- THEORY: Auto quality judges 1.5 s windows, so it cannot catch single-frame dips; the tile change map is known before GPU work, so a busy frame can be cheapened in the same frame.
- Design: armed only after the device misses frames in busy scenes, so a device that keeps up never pays the fidelity cost.
- Lesson: gate fidelity-reducing savings on measured misses on the device itself.

## L-v7-4 Deterministic cross-build graphical comparison
- EMU: frozen-frame comparisons (fixed seed, 300 ticks, paused, fixed time, particles off, 4 draws) proved B1, B2a and EBR image-identical to their predecessors (24/24 each) and the newest v7 identical to v6 (24/24).
- Lesson: freeze every input (visual state and physics updates) before comparing render paths; an unfrozen two-page comparison gave false 45% differences. Disarm adaptive features (EBR) first, because a slow emulator triggers them.
- Lesson: keep a frame-readback test hook in production builds; v6 production has none, so v6 comparisons had to run in-build.

## L-v7-5 Frame pacing and touch response instrumentation
- THEORY: iOS Safari has no GPU timer queries and 1 ms performance.now(); CPU-side timings must be labelled CPU-only.
- EMU: the overlay reports p50/p95/p99 intervals, missed deadlines, dip episodes and causes, and touch response (event timestamp to the refresh after the frame that drew it).
- Lesson: an app-side touch figure is an estimated lower bound; physical touch-to-photon needs an external high-speed camera. A 70 ms pinch-grace delay means first-touch matter cannot appear in under about 85 ms; define which response a latency target means.

## L-v7-6 Offline service worker isolation
- EMU: seven builds share one origin; each path has its own cache family prefix and its worker deletes only its own older caches or a cache that served its own scope. Side-by-side checks passed 19/19 with all paths installed, online and offline.
- Lesson: one cache prefix per address, never a shared one; check coexistence with every earlier path installed in one profile.

## L-v7-7 Production promotion and rollback recovery
- EMU: rehearsal on a local copy of the site (promote with the main cache family, then git revert) passed 9/9: tree byte-identical after revert, v6 back online and offline, its cache family restored, a save made under v7 resumed in v6, previews untouched.
- THEORY/EMU: the first open after a switch shows the previous build from its offline copy; the second open shows the new one. An on-demand overlay file can be missing after a rollback in an already-open page.
- EMU: one first-launch delay under heavy machine load was not reproduced in 6 isolated runs (see FIRST-LAUNCH-INVESTIGATION.md).
- Lesson: rehearse rollback end to end, including saves and offline, before any promotion; keep releases on release/ branches because tag pushes are refused.

## L-v7-8 Limitations of emulated performance measurements
- EMU vs OWNER-DEVICE: emulation predicted v7 0.5-20% cheaper per scene; the device showed the same 55-60 FPS band as v6 with dips. SwiftShader cost ratios do not transfer to Apple GPUs; tile-GPU savings are invisible in emulation; the 30-minute emulated soak ran at Low 80% and shows no heat behaviour.
- EMU: a Node/V8 timing wrongly showed the adapter at 5-7 ms; JavaScriptCore showed 1-3 ms. Measure CPU cost in the target engine family.
- Lesson: use emulation for correctness, determinism and relative ranking only; every performance claim needs an owner-device reading under matched conditions (Low Power Mode off, same scene, same quality).

## Prediction record (v7 cycle)
Mid-cycle lesson predictions held 6/6 for correctness and image parity (EMU). Device performance predictions did not hold so far: improvement not shown on the device (OWNER-DEVICE, Dec 18-19).
