# v8.2.0-exp.1 on iPhone: Benchmark v8 effects (OWNER-DEVICE, Dec 20 2026 19:17 UTC)

Source: the owner's pasted results text (artifacts/v8/device/bench-v8.2.0-exp.1-2026-12-20.txt). iOS 18.7 Safari,
390x844 @3x, all runs fixed High, 6 s per run after 1.5 s settle, all eight effects at default strengths. One session,
no retest runs. Analysis: artifacts/v8/device/bench-v8.2.0-exp.1-analysis.txt.

| Scene | v7 | v8 all | no materials | no bounce | run order |
|---|---|---|---|---|---|
| Crystal Garden | 57.4 (24) | 60.1 (18) | 31.7 (40) | 60.1 (18) | v7, all, no mat, no bounce |
| Self-Healing Bridge | 45.9 (39) | 60.1 (18) | 31.5 (40) | 33.2 (42) | no bounce, no mat, all, v7 |
| Fire Lattice | 36.4 (38) | 27.8 (62) | 16.7 (61) | 16.6 (62) | v7, all, no mat, no bounce |
| Replicator Soup | 15.2 (67) | 15.2 (67) | 15.5 (66) | 15.4 (66) | no bounce, no mat, all, v7 |
| Avalanche | 29.7 (39) | 28.7 (48) | 29.6 (39) | 29.8 (40) | v7, all, no mat, no bounce |
| Selection Pressure | 14.7 (70) | 14.6 (70) | 14.9 (69) | 14.8 (69) | no bounce, no mat, all, v7 |

fps (p95 frame ms). Average: v7 33.2, v8 all 34.4, no materials 23.3, no bounce 28.3.

## What the device shows
- v8 with all eight effects is not slower than v7 at fixed High in 5 of 6 scenes (equal within 1 fps in Replicator
  Soup, Avalanche, Selection Pressure; faster in Crystal Garden and Bridge). Fire Lattice: v8 all 27.8 vs v7 36.4.
- Scenes under 55 FPS at fixed High: Fire Lattice, Replicator Soup, Avalanche, Selection Pressure in every column,
  v7 included, and Bridge in v7. Their limit is not set by the v8 effects: switching v8 off (v7 column) gives the same
  15 / 30 FPS. Fixed High is a stress setting; the app runs Auto, which lowers resolution on these scenes.
- Frame rates sit on the 60 Hz display's steps (60, 30, 20, 15): a frame that misses 16.7 ms waits for the next refresh.

## What it cannot show
- Per-effect cost. Removing Material models or Bounce light never made a scene measurably faster; where the rate
  moved, it moved the wrong way (Crystal Garden, Bridge, Fire Lattice by 13-24 ms per frame), so those runs measured
  something else. On the 15 FPS scenes the differences (about 1 ms on 67 ms frames) are within one run's noise.
- Why runs of the same scene differ by a whole refresh step (60 vs 30). Likely cause (not device-verified): the
  benchmark leaves v7's early busy resolution (EBR) live. Once armed by missed busy frames it draws busy frames at
  80% resolution and sheds materials and bounce, and whether it engages in a given 6 s run depends on that run's busy
  frames. That splits otherwise equal runs into two steps. Heat may add to it: Fire Lattice falls with each run in
  order (36, 28, 17, 17).
- Whether the slow scenes are limited by shader work, memory bandwidth, resolution or CPU and scheduling: the text
  holds no resolution sweep and no CPU time (the benchmark records CPU work per run but does not print it).

## Default configuration (from this evidence)
All eight effects on at default strengths, with armed shedding as built. Device evidence: no loss against v7 at fixed
High in 5 of 6 scenes and the same average (34.4 vs 33.2). No per-effect cost was measurable, so there is no device
reason to switch Material models or Bounce light off by default. Fire Lattice stays open.

## Benchmark defects found
1. EBR and shedding are not held off during fixed-quality runs, so runs can land on different refresh steps.
2. CPU work per run is measured but not printed.
3. One run per configuration: no repeat to tell a refresh-step jump from a real cost.
4. The analyser reported negative costs as numbers; it now flags them as inconsistent.

## Benchmark fix (v8.2.1-exp.1, owner: "Fix the benchmark", Dec 20 19:20 UTC)
- Busy-frame resolution drop (EBR) and v8 shedding are held off during every run of Benchmark v8 effects and restored
  afterwards (off7 'ebr' and 'shed8'), so each run draws exactly the configuration it names.
- Each configuration runs twice, in mirrored order (v7, all, no materials, no bounce, 50%, then back), so steady
  warming affects both ends equally; each cell shows the mean and half the difference of its two runs.
- CPU time per frame (simulation step + draw submission on the main thread) is printed next to fps and p95.
- New run "v8 all 50% res": all eight at half the render resolution per axis (a quarter of the pixels, via a
  benchmark-only quality.forceScale). If a scene speeds up a lot there, pixel work or memory traffic limits it; if it
  does not and CPU time fills the frame, the CPU limits it; otherwise scheduling or GPU work that resolution does not scale.
- About 7.5 minutes for the six scenes (10 runs of 7.5 s each per scene).
- Analyser: scripts/v8-bench-analyse.mjs reads both formats, counts a cost only when it exceeds the two runs' spread,
  and names each scene's limit.

## Second run of the old benchmark (OWNER-DEVICE, Dec 20 20:02 UTC, still v8.2.0-exp.1)
The phone ran the cached v8.2.0-exp.1 (header and layout), not v8.2.1-exp.1 published at 19:56 (see below).
artifacts/v8/device/bench-v8.2.0-exp.1-2026-12-20-run2.txt.

| Scene | v7 run 1 / run 2 | v8 all run 1 / run 2 | no materials | no bounce |
|---|---|---|---|---|
| Crystal Garden | 57.4 / 36.8 | 60.1 / 29.9 | 31.7 / 30.1 | 60.1 / 58.0 |
| Self-Healing Bridge | 45.9 / 27.1 | 60.1 / 38.0 | 31.5 / 38.3 | 33.2 / 49.7 |
| Fire Lattice | 36.4 / 16.6 | 27.8 / 16.2 | 16.7 / 16.7 | 16.6 / 16.5 |
| Replicator Soup | 15.2 / 15.3 | 15.2 / 15.2 | 15.5 / 14.9 | 15.4 / 15.0 |
| Avalanche | 29.7 / 27.0 | 28.7 / 27.3 | 29.6 / 29.1 | 29.8 / 29.6 |
| Selection Pressure | 14.7 / 14.7 | 14.6 / 14.7 | 14.9 / 14.9 | 14.8 / 14.9 |

- The same configuration of the same build moved by up to 30 FPS between the two sessions (Crystal Garden v8 all
  60.1 -> 29.9, v7 57.4 -> 36.8; Fire Lattice v7 36.4 -> 16.6). The busy scenes (Replicator Soup, Selection
  Pressure, Avalanche) repeat within about 1-3 FPS.
- So in the old benchmark the differences between columns on Crystal Garden, Bridge and Fire Lattice are smaller than
  the run-to-run variation: they say nothing about the effects' costs. Run 2 also shows v8 all = v7 within noise.
- Fire Lattice at ~16 FPS in every column of run 2 (run 1 started at 36 and fell): heat or a busy-frame state that
  persists, not an effect cost.
- Why the update did not reach the phone: the service worker serves the cached build first and installs a new one in
  the background when the page loads; the page already open keeps the old code. A page opened before 19:56 (or opened
  once since) shows v8.2.0-exp.1 until it is fully closed and opened again.
