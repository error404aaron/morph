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

## Predictions, and which of them were real
Only P11.10a and P11.10e were written before their results were known. P11.10b to d were put down after the first runs of the oil and of
the icicle on a floor and in a pool had been seen, so they are targets that now stand as tests, not predictions that held.

| | Result | Label |
|---|---|---|
| P11.10a v11.9's rules give v11.9's results | **held**: all seven scenes at 200, 400 and 600 ticks under tool input; both saves load, and their replays end on the saved hash | EMU |
| P11.10e the layer's cost in Thaw grows by at most 5% | **held within noise**: median of four runs each, in turn, 4.14 ms for v11.9 and 4.02 ms now; single runs spread from 3.7 to 5.6 | EMU |
| target b: poured oil has no spike over 3 cells | met: 1 cell, v11.9 had 6 | EMU |
| target c: oil spreads at least 5 times slower than water | met: about 8 times | EMU |
| target d: a 20-cell icicle lies down within 2 s on the ground and in a pool, no ice lost | met: about 0.9 s from touching down, in all four gravity directions | EMU |

## What was found
1. Oil stood in spikes because only an eighth of a cell could fall per step while the sides were held back: columns fell at different
   speeds. Oil now falls as one body, and a face steeper than 45 degrees runs down instead of standing as a post.
2. An icicle turns as a whole with three whole-number shears, so every cell lands on a cell of its own and no device can disagree.
3. In Thaw the first version stopped half way: two one-cell ice stubs beside the icicle blocked it, and it froze there as a bent piece.
   It now breaks up to three ice cells a tick out of its way. They are kept: they move to the cells it leaves.
4. In the same scene a drop running past a falling icicle was taken for a water surface, so the icicle hung in the air and turned there.
   A long piece now counts as floating only when water stands along half of it.
5. The check "every benchmark button is off in Classic" passed while the picture showed buttons that looked live: switched-off buttons had
   no look of their own. They are now dimmed, the reason stands under them, and the check reads the dimming too.

## Which results changed
New worlds only. Left alone for 600 ticks: Drops and Thaw differ from v11.9 within 20 ticks; Dam, Filter, Still, River and Basin are equal.
With oil or ice poured in, all seven differ. The six old scenes are unchanged: hashes at 0, 300, 3,000 and 20,000 ticks, replay and version 1
save bytes equal v10's. The drawing code is not touched.
- v11.9 save or replay in v11.10: opens, keeps v11.9's rules, same results. Oil and ice in it behave as in v11.9.
- v11.10 save in v11.9: opens, but without the new rules, so its replay there reports a mismatch. From v11.10 on, a save with rules the app
  does not know is refused in words ("made by a newer MORPH; update to open it").

Other checks on the final build: 132 unit tests; Chromium suite 31 of 31; WebKit suite 15 of 15; water app check 10 of 10 (the new one is
Classic's menu); thirteen scenes hash the same in Node, Chromium and WebKit; Thaw for 12,000 ticks of random input, exact (run before the
button styling, same simulation code). Two unit runs reported runner errors ("Timeout calling onTaskUpdate") with every test passing: the
v11 test file never paused for over a minute. It is split in two and pauses between tests; the run after that is clean.
Pictures: MORPH/v11/frames/v11.10-oil.jpg and v11.10-icicle.jpg (v11.9 above, v11.10 below), v11.10-scenes.jpg. All opened.
