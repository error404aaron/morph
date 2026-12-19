# MORPH v7 qualification evidence index

All in the repository (branch v7-qual unless noted) and in the archive (see RECOVERY.md section 4).
| Evidence | Where | Label |
|---|---|---|
| RC exactness v6 vs v7, lessons predicted vs actual | artifacts/v7/ (branch v7) | EMU |
| Debug build, dip reproduction, allocation and adapter checks | artifacts/v7-debug/ (branch v7-debug) | EMU / MODEL |
| Fix A step parity, cache and image checks, coexistence | artifacts/v7-fix/ (branch v7-fix) | EMU |
| B1 cross-build, live parity, coexistence | artifacts/v7-b1/ (branch v7-b1) | EMU |
| B2a lockstep cost and image, probe, coexistence | artifacts/v7-b2a/ (branch v7-b2a) | EMU |
| Shading-into-cache ablation and flat floor | artifacts/v7-shading/ (research/v7-shading) | EMU / MODEL |
| Early busy resolution cost, image vs Auto step, probe | artifacts/v7-ebr/ (research/v7-ebr) | EMU |
| EBR build: cross-build 24/24, arming 5/5, e2e 31/31, coexistence 19/19 | artifacts/v7-ebr/ (branch v7-ebr) | EMU |
| Device-free qualification: soak, unit x6, v6 vs v7 24/24, rollback 9/9, touch reading, coexistence | artifacts/v7-qual/RESULTS.md and files beside it | EMU |
| First-launch probe runs | artifacts/v7-qual/firstlaunch*.json | EMU |
| Owner device reports | project memory and this thread (Dec 18 20:16 v7; Dec 19 07:21 B1) | OWNER-DEVICE |
| Physical acceptance of v7.0.4-exp.2 | pending | OWNER-DEVICE |
