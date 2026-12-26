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
| Risk I expect to be wrong about | 10.3: the emulator charges fetches differently from a phone, so its share there may be half or double | phone session |
