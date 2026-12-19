# MORPH v7 release recommendation (Dec 19 2026)

Candidate: v7.0.4-exp.2, release/v7.0.4-exp.2 253f831, live as a preview at /morph/v7-ebr/.
Physical acceptance: **passed, owner-reported** (Aaron, iPhone 16e, Dec 19 19:30 UTC: "Passed on iPhone"). Per-criterion readings were not shared, so the table records the owner's overall pass.

| # | Criterion | Result |
|---|---|---|
| A1 | Busy-scene dips fewer and shorter than B2a | Pass (OWNER-DEVICE, overall) |
| A2 | Sustained about 60 FPS for 30 minutes | Pass (OWNER-DEVICE, overall) |
| A3 | No Safari reload or termination | Pass (OWNER-DEVICE, overall) |
| A4 | No unacceptable thermal slowdown | Pass (OWNER-DEVICE, overall) |
| A5 | Touch response p95 under 100 ms (estimated, app-side) | Pass (OWNER-DEVICE, overall) |
| A6 | No visible graphics regression | Pass (OWNER-DEVICE, overall) |
| A7 | Rollback to v6 available | Rehearsed 9/9 (EMU) |
Software qualification: unit 63/63 on six branches, v6 vs v7 image 24/24, replay 100/100, emulated 30-minute soak, coexistence 19/19 (EMU).

## Recommendation
Promote v7.0.4-exp.2 to /morph/, subject to the owner's explicit yes.

## Promotion (done)
Owner said "Promote" Dec 19 19:31 UTC. gh-pages da351fa pushed as a fast-forward from 0254aee (no force), root files only. Live check (cloud browser): /morph/sw.js PREFIX morph-main-, VERSION 8943ffb492a4; /morph/ loads and resumes its save; /morph/v7-b2a/sw.js unchanged (morph-v7b2a-7681f7257b5c).

## Prepared change
- Build: 253f831 with MORPH_CACHE_PREFIX=morph-main- (worker VERSION 8943ffb492a4).
- gh-pages local commit da351fa on top of 0254aee: root files only (index.html, assets/, sw.js changed); 0 files under any preview folder.
- On push: devices show v6 on the first open (offline copy) and v7 on the next; saves carry over (rehearsed).
- Rollback: `git revert da351fa` on gh-pages and push; /morph/sw.js returns to VERSION 7bf7dd611064 (RECOVERY.md section 3).
- The app's About line will read v7.0.4-exp.2 at /morph/ (candidate frozen as built; no relabel).

## After promotion (owner)
Open /morph/ twice on the iPhone and check Menu shows v7.0.4-exp.2; the previews stay as they are.
