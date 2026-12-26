# MORPH v10 cycles

Labels: EMU emulation (software GPU, relative only) · MODEL calculated · THEORY reasoned · DEVICE owner's iPhone 16e ·
OWNER seen by the owner. **There is no phone figure for anything from 9.4 onward**, so every cost here is EMU.
Design: ARCHITECTURE.md. Baseline: v9.9.0-exp.2 with all v9 parts on.

## Predictions (written Dec 26 2026, 12:20 UTC, before any cost or exactness run)

Cost = change in frame time against the same build with all v10 parts off, same run, both views, High, EMU.

| | Prediction | How it is checked |
|---|---|---|
| P10.0 | All v10 off = v9.9.0-exp.2: identical frames with v8 effects off; within the known 2 to 40 values with them on | v10-shot + v10-diff, six scenes, four qualities |
| P10.1 | Physical materials: -2 to +4% (two texture reads of the ambient cube replaced by a polynomial; a few more multiplies on metal) | v10-cost |
| P10.2 | Fine shadows alone: +0 to +2% in a still scene, +5 to +12% in a scene where every tile changes (the emulator pays for the light pass fully) | v10-cost, still and all-dirty |
| P10.4 | Occlusion on top of 10.2: under +2% still, +4 to +10% all-dirty (same pass, more steps) | as above |
| P10.3 | Reflections: +6 to +15% (a march of up to 12 steps for every bare plate pixel near matter) | v10-cost |
| P10.6 | Refraction and coloured light: +2 to +6% in the crystal scene, 0 to +2% elsewhere | v10-cost |
| P10.5 | Light in the air: +4 to +9% (1/16 of the pixels, 10 steps with 4 shadow reads each) | v10-cost |
| P10.7 | Steady reflections: under +2%. Smooth edges: +3 to +6%. Edge step contrast down by a third or more; glint count unchanged | v10-cost, edge measure, glint count |
| P10.8 | Wide colour: under +1%; colours inside sRGB move by no more than 1/255 with widening at 0 | v10-cost, unit test |
| P10.9 | All on: +20 to +40%; with the shed list fully applied: under +8% | v10-cost |
| P10.9b (added 16:10, before the run) | Cold first load in WebKit on one machine: v10 with every part off at least 25% faster than v9.9.0-exp.2 (one shader set instead of two); all v10 parts on within 15% of exp.2 | v9-webkit-cold |
| Risk I expect to be wrong about | 10.3: the emulator charges fetches differently from a phone, so its share there may be half or double | phone session |

## Found by looking (Dec 26, all fixed before any release was archived)

| Seen | Cause | Fix |
|---|---|---|
| The first frame after switching a shadow part on showed flat matter, and a still scene kept it | making the light target unbound the framebuffer that the height cache was about to be drawn into, so the heights went to the screen | the target is made before the cache is bound |
| The air turned the whole plate grey | far too dense for a view straight down, where every ray crosses the full layer | a fifth of the density, unlit air almost black |
| Cloudy blotches on a bare plate (Healing Bridge) | uneven polish (10.1) and uneven air (10.5), each fair alone | polish varies by 0.025 instead of 0.13, air by a fifth instead of a factor of three |
| Orange grain on brass beads | a bead's grains mirrored themselves at a hair's distance, and the last frame's brass was tinted by brass again | hits closer than one cell fade out; reflected colour is partly neutral |
| Reflections of living matter were hollow outlines | seen from above, a body's side wall is a thin dark rim, and that rim is what the ray read | the ray reads a little further inside the body it struck |
| Coloured shadows of a stone in the wrong colours | at a stone's edge the cell's gene can belong to its neighbour | only cells well inside a stone colour the light |

## Exactness (EMU)
Six scenes, stopped loop, fixed clock.
- v10 off, v8 effects off, v9 on, against v9.9.0-exp.2: 12/12 identical (Medium and High).
- v10 off, v9 on, all v8 effects on: 3/12 identical, the rest 2 to 17 colour values of 3.4 to 5.3 million, largest step 5: the
  run-to-run noise of v8's crystal edges, known since v8.
- v9 and v10 off, v8 effects off, against v8.2.15-rc.2: 12/12 identical (Low and High).
**P10.0 held.**

## One wasted shader set at every start, since v4
Reading the start-up path for 10.9 showed that the engine built a complete set of shaders in its constructor (every effect off,
no cache), then a second set with the chosen effects at the first frame. The first set was never drawn. v10 builds one set,
after the effects are known, and starts all compiles before asking for any result, so a driver with several compiler threads
can use them. Switching a v10 part while running builds the new set behind the running picture.
