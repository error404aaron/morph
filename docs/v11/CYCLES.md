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
