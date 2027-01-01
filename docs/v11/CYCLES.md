# MORPH v11: cycles

Labels: EMU emulation · MODEL calculated · THEORY reasoned · DEVICE / OWNER phone. Nothing in v11 is published.

Lessons applied from the knowledge base (v34): A1 and A2 (rendering never writes the simulation; one read-only adapter), Q1 (hashes are
the regression check), Q3 (wait for state), O1 (one test switch per rule), O9 (measure change rates before caching), O11 (pacing, not
averages), O34 (no large sines in shaders), O50 (Auto may change sharpness, never content), Q40/Q44/Q46 (open every frame, check it
against what the scene should show), O4 (no phone figure from emulation).

## Step 0: what the six scenes do today (Dec 27 2026)
`src/sim` is byte for byte the same in v8.2.15-rc.2 (production) and v10.10. Pinned in `tests/fixtures-v11-baseline.json`: hashes at
0, 300, 3,000 and 20,000 ticks, a 1,500-tick run with every tool in use, its replay, and the checksum of its version 1 save.

## Predictions, written before the code
- P11.1a: with no layer, all pinned hashes and save checksums hold on every commit. P11.1b: an empty layer leaves matter's hash alone.
- P11.2a: a U-tube levels to within 1% of its height. P11.2b: water units stay constant over 100,000 ticks of random input.
- P11.2c (THEORY): pressure stored as compression alone levels far too slowly (one cell a step, by diffusion). The flow needs a
  memory from the start, not as a later step. This changes the plan's order, not its model.
- P11.3a: a square blob without gravity ends with a width to height ratio of 0.9 to 1.1. P11.3b: thick liquid takes at least 5 times
  water's time to spread.
- P11.6a: melting holds its temperature level within 0.01 until the ice is gone.
- P11.9a (MODEL): at most 1.5 ms a tick on the phone with a quarter of the grid wet.

## What was built, and where it left the plan
Files: `src/sim/fluid.ts` (the layer), `src/engine/water11.ts` (how it is drawn), `src/sim/rel11.ts` (how far a release goes),
hooks in world, step, hash, inputs, serialize and experiments, the brush and scene list in `src/app/main.ts`.

| Plan | Built | Why |
|---|---|---|
| amounts of 4,096 a cell in 16 bits, flow memory only if needed | 1,048,576 a cell in 32 bits, a flow memory on every edge from the start | levelling by compression alone took minutes (P11.2c); small amounts must not round away |
| flow memory on cells (`mx`, `my`) | on edges (`fr`, `fd`) | an edge has one owner, so what leaves one cell is what enters the next |
| latent heat kept in an array (`lat`) | none: a cell past its mark turns only as much as its spare heat allows | the level temperature follows from that by itself |
| sleeping tiles (11.9) | row spans: each row works from its first to its last wet cell | tiles paid back little while water moves; not built |
| surface tension everywhere | only without gravity | with weight it was strong enough to hold a U-tube uneven |
| thick liquid called syrup | oil: it floats on water | the two never share a cell, so the thick one had to be the lighter one to look right |
| ice as a fixed solid | ice that nothing holds falls as one piece and floats | the first pictures showed ice hanging in the air |
| "Save without liquid" | not built | nobody has asked for it; the six scenes still save in the old format |

## Findings from looking at the pictures
1. Ice hung in the air after its icicle melted away above it. A piece now needs something to hold it.
2. The sand filter let through a tenth of a cell a tick, so nothing seemed to happen. Water between grains now has a (short) memory.
3. The still needed minutes to fill its right tank: steam spread like heat. Two passes a tick at the fastest safe rate: 5 times quicker.
4. Drips were there but too thin to see. Water now clings under a ledge until there is enough for a drop, and a falling drop is
   drawn with a short tail.
5. The river buried its own drain with sand and flooded the scene. A drain now takes the grains the water brings.
6. Bright orange walls in early frames were the frame script's, not the app's: it froze the glow of a scene that had just loaded.
7. Water shut inside oil took in steam until one cell held 52 cells' worth. Steam now condenses only where there is room.

## Predictions against results (Dec 27 2026, version 11.9.0-exp.1)
| | Result | Label |
|---|---|---|
| P11.1a hashes and version 1 saves | **held**: all six scenes at 0, 300, 3,000 and 20,000 ticks, driven run, replay, save checksum | EMU |
| P11.1b empty layer leaves matter alone | **held** | EMU |
| P11.2a U-tube within 1% | **held** | EMU |
| P11.2b constant over 100,000 ticks of random input | **held** in Open Basin on the final code, and in River and Thaw on the code before finding 7's one-line fix | EMU |
| P11.2c compression alone is too slow | **held**; flow memory was needed from the start | EMU |
| P11.3a blob ends 0.9 to 1.1 | **held**: widest to narrowest 1.07 after 20 s; it takes longer than first tested (400 ticks was too short, 800 is enough) | EMU |
| P11.3b thick liquid at least 5 times slower | **held** | EMU |
| P11.6a level temperature while melting | **held** | EMU |
| P11.9a 1.5 ms a tick on the phone, a quarter wet | **open**: needs the phone. On this machine 1.9 to 2.1 ms at a quarter wet, 3.4 ms in Thaw, 0.00 with no layer | EMU |

Other checks on 11.9.0-exp.1: 115 unit tests; WebKit suite 15 of 15; Chromium suite 31 of 31;
water app check 9 of 9 (picker, touch brush, replay, saves, copy of older saves, Classic, offline, benchmark); each of the nine builds opens
and runs its scenes. Thirteen scenes give the same hash in Node, Chromium and WebKit. Pictures of the old scenes against v10: 0 to 43 of 5.3 million
values differ by 1 to 4 steps, and v10 against itself differs by 17. Drawing the water added 0 to 8% to a software-drawn frame.

Unknown until the phone: frame rate and touch delay in the water scenes, how it looks there, whether replay matches there.

# Cycle 11.10: clean-up (Jan 1 2027, owner: "Start both")
Asked for: oil that pours smoothly, icicles that tip over, a water benchmark button that is not dead in Classic. Lessons used again from
the list above: Q1, O1 (each new rule has its own switch), Q40/Q44/Q46, O4.

## How old results are kept
The two new rules have rule bits of their own (256 pour, 512 topple). New worlds start with them; a save keeps the bits it was made with.
So no v11.9 result is re-recorded: `tests/fixtures-v11.9.json`, made by the v11.9 code before any change, holds hashes of all seven
scenes under tool input and two whole saves with their logs.

## Predictions, written before the code was tuned
- P11.10a: under v11.9's rules all seven scenes give the pinned hashes, and both saves load and replay exactly.
- P11.10b: while a poured disc of oil falls and lands, its top never has a spike of more than 3 cells (v11.9: 6.5).
- P11.10c: oil still takes at least 5 times water's time to spread.
- P11.10d: a 20-cell icicle dropped on its tip lies down within 2 seconds, on the ground and in a pool; no ice is gained or lost.
- P11.10e: the layer's cost in Thaw grows by at most 5%.
