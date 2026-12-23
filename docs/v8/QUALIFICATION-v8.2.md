# MORPH v8 qualification summary (Dec 23 2026)

Purpose: the owner's promotion decision. This is a record, not a promotion. Nothing here is published, and /morph/
stays on v7.0.4-exp.2 until the owner says yes at that step.

Labels: OWNER = the owner's own iPhone 16e runs and words · EMU = emulation (relative only) · MODEL = controller or cost
model · THEORY = a reading not measured.

## Builds
| Build | Where | State |
|---|---|---|
| v7.0.4-exp.2 | /morph/ (gh-pages da351fa, cache morph-main-8943ffb492a4) | production |
| v8.2.15-exp.1 | /morph/v8/ (gh-pages 6fa2ae2, built from branch v8 5ded482, cache morph-v8-, sw 86c72fa45aed) | preview; the build behind the 30-minute run |
| v8.2.16-exp.1 | branch v8 2575c1c (docs to 19c7c66) | unpublished; lighter Auto change (cycle 15); no phone run |

v8 = v7.0.4-exp.2 plus eight switchable effects, each with a strength slider (Studio lighting, Tone and colour, Soft
bloom, Mirror plate, Crystal flashes, Crystal optics, Material models, Bounce light), the Light surface mesh by
default (Fine selectable), and its own Auto tuning (finer steps, Medium 100% skipped). All eight off draws v7's image
exactly (EMU 24/24, every scene and quality level). Simulation unchanged.

## Phone results against the roadmap targets
| Target (roadmap, proposed) | Evidence | Label | Status |
|---|---|---|---|
| iPhone 16e, prefer 60 FPS | Benchmark 05:21 (cool phone): v8 Auto 60 on five of six scenes, settled in 3-15 s with no step while measuring | OWNER | met on 5 of 6 |
| Minimum 30 FPS | Lowest v8 Auto scene in that run: Replicator Soup 37.7 (v7 Auto 37.9 in the same run) | OWNER | met |
| Not slower than v7 | v8 Auto average ahead of v7 Auto in all three Light benchmarks: 43.4 vs 34.5 (Dec 22 18:14), 28.8 vs 23.4 (19:54, slow session), 56.3 vs 53.5 (Dec 23 05:21) | OWNER | met |
| 30-minute sustained load | Dec 23 08:37: completed 30.1 min, round averages 59.2 / 59.3 / 59.7 / 59.1 / 59.3, last round +0.2% on the first, lowest scene-minute 55.4 | OWNER | met, phone plugged in and charging |
| No Safari termination | Same run: no reload, 0 graphics context losses, screen kept awake | OWNER | met for that run |
| No unintended graphics regression | All off = v7 image (EMU 24/24). Owner: crystal look accepted ("Glints", Dec 20); Light mesh "Looked the same" as Fine (Dec 20 23:51); "Scenes are consistent with v7 in regards to fps" (Dec 20 06:38) | EMU + OWNER | met as far as checked |
| Touch response under 100 ms | Not measured on v8. v7 has an app-side reading only (a lower bound) | none | open |
| Offline | Both installed together, online and offline, separate caches: coexist 13/13 each build | EMU | not owner-checked for v8 |
| Verified rollback | v7 rollback rehearsal 9/9 (EMU, Dec 19). v8 rollback is a revert of one gh-pages commit (below) | EMU | to rehearse at switch-over |
| $0 extra cost | Included plan usage only; no Actions, no paid services | (process) | met as far as I can see |

Benchmark 05:21 per scene, fps (v7 Auto / v8 Auto): Crystal Garden 57.4 / 60.1, Self-Healing Bridge 60.0 / 60.0, Fire
Lattice 57.0 / 60.0, Replicator Soup 37.9 / 37.7, Avalanche 60.1 / 60.0, Selection Pressure 48.5 / 60.1.

Same-run readings vary by up to a whole 60 Hz step between sessions on unchanged code (findings 44, 52, 55, 60):
compare columns within one run, not across runs.

## What is still open
1. Touch response under 100 ms: not measured on v8. The question from Dec 19 (does the target mean the dent, or matter
   appearing?) is unanswered.
2. Replicator Soup in Auto: sits at the 60 Hz edge and flips between 60 and 30 by chance (37.7 in the benchmark, 56-60
   in the sustained run). No single costly part was found (cycle 13, findings 58-62).
3. Battery: the 30-minute run was on charge. Auto's many low-quality minutes in that run look like a real heat response
   (MODEL, finding 65); an unplugged run is not done.
4. Offline on the phone: not checked by the owner for v8.
5. v8.2.16-exp.1 (lighter Auto change) is unpublished and unmeasured on the phone; it ships with the next real change.
6. Roadmap v8 items not built: dynamic shadows from microstructures, screen-space reflections, water, Display P3 output
   (planned later and cost-gated); haze and light shafts are in code and off.
7. Shared settings: the effect settings and surface mesh choice are stored for the whole site, so /morph/ would start
   with whatever was last set on /morph/v8/ (a saved Fine mesh choice made one benchmark run slow, Dec 22 17:52).

## Switch-over steps (proposal; each publishing step needs the owner's yes at that step)
1. Choose the build: v8.2.15-exp.1 (the one the phone tested; suggested) or v8.2.16-exp.1 (unmeasured on the phone).
2. Freeze it on a release branch (tags are refused): release/v8.2.15-exp.1 at 5ded482. Rebuild and check the files
   match the live /morph/v8/ build.
3. Build for the root: `MORPH_CACHE_PREFIX=morph-main- npx vite build --outDir dist-root` at that commit.
4. Checks before publishing (EMU): unit, all off = v7 image, coexist with the new root and every preview installed,
   online and offline, caches kept apart.
5. gh-pages: replace only the root files (index.html, assets, sw.js, manifest.webmanifest, icons); keep every vN
   folder; normal push, never force. Record the commit.
6. Live check in the cloud browser: /morph/sw.js shows the new morph-main- version; /morph/v8/ and /morph/v7/ unchanged.
7. Owner on the phone: open /morph/ twice (the old worker serves first), Menu shows v8.2.15-exp.1, then a quick look
   and an offline check.

## Rollback
- To v7: revert the switch-over commit on gh-pages with a new commit (no force). /morph/ goes back to v7.0.4-exp.2
  (sw morph-main-8943ffb492a4). On the phone, open /morph/ twice.
- Further back to v6: also revert da351fa (v6 sw 7bf7dd611064).
- Only on the owner's word.

## Records
docs/v8/CYCLES.md (cycles 1-15), docs/v8/DEVICE-v8.2.md, artifacts/v8/device (raw phone texts),
/mnt/project-files/MORPH/v8/V8-FINDINGS.md (findings 1-65), /mnt/project-files/MORPH/CHECKPOINT.md, archives in
/mnt/project-files/MORPH/archives (v8.2.11 to v8.2.15, each with .sha256; v8.2.16-exp.1 lives on branch v8).
