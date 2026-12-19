# MORPH v7 release manifest (frozen Dec 19 2026)

Status: physical acceptance passed (owner-reported, Dec 19 19:30 UTC). **Promoted to /morph/ on Dec 19 19:31 UTC (gh-pages da351fa).** Rollback: revert da351fa.
Acceptance candidate (frozen by owner, Dec 19 18:20 UTC): **v7.0.4-exp.2** at /morph/v7-ebr/.

## Live site (gh-pages da351fa)
| Path | Build | Source | Cache family (service worker) | File tree hash* |
|---|---|---|---|---|
| /morph/ (production since Dec 19 19:31 UTC) | v7.0.4-exp.2 | release/v7.0.4-exp.2 253f831 | morph-main-8943ffb492a4 | (root rebuilt) |
| previous production (rollback target) | v6.0.0-rc.1 | v6 87f12d9 (code = origin/v6 20e1067) | morph-main-7bf7dd611064 | 8d7b393720fa15da |
| /morph/v7/ | v7.0.0-rc.1 (RC) | v7 ab5c1a8 | morph-v7-a8a3eb627fc6 | b654a24d0ac16c60 |
| /morph/v7-debug/ | v7.0.0-rc.1+debug | v7-debug f2365b7 | morph-v7dbg-06046570502b | d0c7155e830c37f9 |
| /morph/v7-fix/ | v7.0.1-rc.1 (Fix A) | v7-fix a5f489b | morph-v7fix-991cb825081b | 528cf5a4d6f0d2fc |
| /morph/v7-b1/ | v7.0.2-rc.1 (Fix A + B1) | v7-b1 ae5df52 | morph-v7b1-731f5303ac46 | 86f774e4a6718cc9 |
| /morph/v7-b2a/ | v7.0.3-exp.1 (+ B2a) | v7-b2a 8873a76 | morph-v7b2a-7681f7257b5c | 1425a8c83d57a31b |
| /morph/v7-ebr/ | **v7.0.4-exp.2** (+ early busy resolution, touch reading) | **release/v7.0.4-exp.2 253f831** | morph-v7ebr-8943ffb492a4 | 0a967e39d7d486e3 |
\* sha256 of the sorted per-file sha256 list of that path (subfolders of other paths excluded), first 16 hex.

## Candidate contents (v7.0.4-exp.2 vs v6)
- v7 engine path: shader early-outs, draw order, back-face culling, shell rows only, tiled surface cache, upload skipping (RC).
- Fix A: keep the surface cache on resolution-only Auto steps.
- B1: clear-before-draw and depth invalidation (tile-GPU load/store savings, image identical).
- B2a: on busy frames (>= 60% tiles changed, no touch) alternate cache tile rows wait one frame (not image-exact while moving; converges).
- EBR: once armed (3 missed busy frames within 120), busy frames draw the scene at 80% and scale up; lifts after 45 calm frames; never during touch; resets on new scene.
- ?debug overlay: pacing, P95/P99, dips, Cap/Isolate tests, v7 part switches (incl. B1, B2a, EBR), touch response reading.

## Reproduce the candidate build
`git checkout 253f831 && npm ci && MORPH_CACHE_PREFIX=morph-v7ebr- npx vite build` gives files byte-identical to /morph/v7-ebr/ (checked Dec 19).
For a production promotion the same commit is built with `MORPH_CACHE_PREFIX=morph-main-` (see RECOVERY.md).

## Branches
release/v1.0.0 c4f8541 · v6 20e1067 · v7 ab5c1a8 · v7-debug f2365b7 · v7-fix 530834c (records; code a5f489b) · v7-b1 ae5df52 · v7-b2a 8873a76 · v7-ebr 66cd5ee · release/v7.0.4-exp.2 253f831 · v7-qual (records and these documents) · research/v7-shading 0a09af9 · research/v7-ebr d9de0ac (unpublished research).
