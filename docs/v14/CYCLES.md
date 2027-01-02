# MORPH v14: cycles

Labels: EMU emulation (this cloud machine, Node and software-drawn browsers) · MODEL calculated · THEORY reasoned · DEVICE / OWNER phone.
**Nothing here was measured on a phone.** Not published. Production v8 and every preview page are as they were.

Version 14.10.0-exp.3, Jan 2 2027. Base: v13.10.0-exp.2 (99bacd5). exp.1 and exp.2 were packed and never handed over: exp.1 drew soil under a young thread web too
pale, exp.2 had neither the strikes nor the faults found in the v13 review put right.

## What was built
One optional layer, `world.ext.life`, nine parts, each with its own switch, stored with the world and changeable while it runs. Eight new scenes under
Emergence; no older scene gets it. No model, service or network decides anything: every result comes from local rules in each cell. Plus two things for the eye only: the open sky (OPEN-SKY.md) and lightning with its own setting (LIGHTNING.md).

| Release | What it adds | Code |
|---|---|---|
| 14.1 adaptive matter | loaded parts of a wall grow stronger, idle ones leaner; the binder comes from its neighbours | frame.ts |
| 14.2 self-healing | cracks close; lost cells are rebuilt from grains, to the remembered shape | frame.ts |
| 14.3 load and failure | load flows through every bond; what carries too much cracks; what has no hold falls in one piece and breaks | frame.ts |
| 14.4 networks | 420 carriers and the threads they leave; brings the plants' nutrients from rich ground to hungry roots | web.ts |
| 14.5 copying with errors | a four-part genome (warmth, pace, giving, how often it errs) | cells.ts |
| 14.6 plant variation | no two seeds alike; families too far apart no longer cross | plants.ts |
| 14.7 selection | fit to the place decides who has offspring | cells.ts, plants.ts |
| 14.8 giving | some feed their neighbours at a cost | cells.ts |
| 14.9 own rules | up to eight, picked from lists, never written as code | custom.ts |
| 14.10 replay and checks | save version 5; switches and rules are inputs, so a replay makes them too | serialize.ts, tests |

Scenes: Long Bridge, Arch and Beam, Mending Wall, Thread Web, Two Climates, Givers and Takers, Rule Bench, First City.

## Predictions against results (all EMU)
| | Result |
|---|---|
| P14.0 older scenes keep their states; no parts, no change | **held**: 27 scenes pinned to 1,000 ticks; a layer with every part off changes nothing in four worlds |
| P14.1 a trained bridge bears at least 30% more with the same binder | **held**: 10 layers against 6 |
| P14.2 a 5x5 hole closes within 1,500 ticks to the old shape; unfed it stays | **held**: closed within 300; same shape cell for cell |
| P14.3 a beam breaks at a length that grows with depth; an arch of the same cells spans 1.5 times a flat beam | **first half held, second missed**: shelves 1 deep stand to 36 cells, 2 to 52, 3 to 68. An arch 3 deep spans 96, 1.41 times the beam of its depth, but with 2.3 times its cells. Loads flow here as in a net, without bending, so bending a beam up gains nothing by itself |
| P14.4 80% of the loads in under 30% of the first web; back to 70% within 3,000 ticks of a cut | **held**: 12, 15 and 20% over three seeds; after a cut across the busiest way, 92 to 102% within 1,000 ticks |
| P14.5, 14.7 halves of a cool and warm dish differ by 20% of the range; controls under 7% | **held**: 27%. Same warmth 0%, no selection 2%, one founder and no errors 0%. Without errors but with sixty different founders 20%: selection sorts what is already there |
| P14.6 the same for plants, by 10% in 30,000 ticks | **missed**: five generations in that time, and capillary water evened out the two banks. With a warmth gradient and 100,000 ticks: one seed reached 44% of the range (57 against 169), the other 3%; selection off 0%. Few plants live at once, so chance weighs as much as fit |
| P14.8 giving spreads when offspring stay near, is lost when stirred; 3 of 4 seeds | **held, 4 of 4 each way**: from 102 to 130-136 at rest, to 65-70 stirred |
| P14.9 rules repeat after a save, a replay and in three engines; none can lose water or nutrients | **held**: random tools, switches and rules over 16,000 ticks; eleven scenes equal in Node, Chromium and WebKit |
| P14.10 at most 0.45 ms in a scene; drawing at most +8% | **held in sum**: 0.05 to 0.25 ms. **Missed for one part**: replicators cost 0.22 to 0.25 in a full dish, budget 0.06. Drawing structure and threads 0 to 4% |

## A kind of plant is no longer lost for good (14.6 to 14.8)
The v13 review showed that ferns died out for good in 7 of 8 meadows by tick 100,000. New rule `rare`, stored with the world like the others, on in
new worlds, off in every older save:
- a kind's last five seeds keep for as long as they must;
- while two plants of it or fewer grow, its seeds make do with half the light and its plants thrive by half again: what lives on a kind goes when the kind does;
- the last plant of a kind leaves one seed where it stood, out of the water and nutrients it held.

| Meadow at 100,000 ticks | v13, from the review | v14 |
|---|---|---|
| kinds gone for good, seeds 1 to 8 | fern, fern, fern, fern and grass, fern, fern and flower, fern and tree, none | **none, in all eight** |
| time with all four kinds growing, seeds 1 to 4 then 5 to 8 | not measured | 95, 99, 80 and 89%; seeds 5 to 8: 5, 59, 61 and 69% (three kinds nearly all the rest) |

Measured with `scripts/v14-kinds.ts`. Water and nutrients exact throughout.

## Found on the way
1. A pressure that spreads through soil gives a fan, never a web. Carriers that leave a trail do. The first design was thrown away.
2. Bonds that broke after their part had already been relabelled left a count wrong by a few. The check that the binder adds up found it within a minute.
3. After a part moves, everything worked out from its old place has to be worked out again, in the same step.
4. Sweeping loads in alternate directions settled far slower than always the same way.
5. Stiffness has to differ up and across, or two towers joined by a bridge trade load through it.
6. "No mutation" was the wrong control for sorting: sixty founders already differ. One founder is the right one.
7. Costs by switching parts off were wrong again, even negative. Sampled instead.
8. The open sky made frames cheaper, because the detailed landscape behind it is no longer drawn.

## Checks
Vitest 310 of 310 (two that ran out of time while eight programs shared four cores passed when run again alone). App check in Chromium: all parts (water, plants, weather with the open sky, matter). Older saves, replay, offline and both benchmarks included.
Eleven scenes equal in three engines. Type check clean. Whole-app touch checks on the packed v14.10.0-exp.3: Chromium 31 of 31, WebKit 15 of 15.

## Open
- Arches gain less than real ones (no bending).
- Plants adapt slowly and not always.
- Replicators in a full dish cost four times their budget, though the whole tick stays under 1 ms.
- The edge of a sand dune shows steps against the sky.
- Cost on the phone unknown until the session after v15.

## Open sky, lightning and strikes
Asked for by Aaron while v14 was being built. See OPEN-SKY.md and LIGHTNING.md. The sky and the lightning are for the eye only; strikes are part of the world and start off.
