# v7.0.1-rc.1 (Fix A) evidence

Change: `src/engine/renderer.ts` applyQuality keeps the surface cache when Auto changes only the render resolution
inside a level (v7 path). The cache is in grid space; its size depends on the level's cache density, not on resolution.

- step-cost-fix.json: SwiftShader, relative only. Step frame vs steady, v7 path. Compare with v7-debug
  artifacts/v7-debug/rep-switch.json (release candidate: every step frame redraws the whole cache).
- step-parity.json: kept cache vs full recompute after a step to 90% and back to 100%, 6 scenes: 12/12 exact.
- verify-fix.json: v7 vs v6 image and incremental vs full cache, 6 scenes x 4 levels: cache 24/24 exact; image 23/24
  exact, replicator-soup Ultra 2 of 11,849,760 channels off by 1 in the first pass; exact on two reruns, and the
  published release candidate is exact on the same rerun (not on the Fix A code path: fixed quality, no steps).
