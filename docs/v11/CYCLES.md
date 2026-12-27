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
