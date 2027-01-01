# MORPH v12: cycles

Labels: EMU emulation · MODEL calculated · THEORY reasoned · DEVICE / OWNER phone. Nothing here was measured on a
phone.

**Published** Jan 1 2027 at /morph/v12/ (gh-pages e803b7b, v12/ only) on Aaron's "Only v12": v12.9.0-exp.3, archive sha256 f80b6c54,
worker morph-v12-160805d91056.

Version 12.9.0-exp.3, Jan 1 2027. Base: v11.10.0-exp.1 (merged from branch v11, 2544994).

## What was built
A plant is a graph of segments, not a pattern of cells. Files: `src/sim/plants.ts` (the layer), `src/sim/scenes12.ts` (seven scenes),
`src/sim/rel12.ts` (how far a release goes), `src/engine/plants12.ts` (how plants are drawn), small hooks in world, step, hash, inputs,
serialize and fluid, and the scene list, seed buttons, Classic view and plant benchmark in `src/app`.

| Release | What it adds | Checked against |
|---|---|---|
| 12.1 architecture | the layer, seeds, save version 3, replay, own saves and settings | 13 older scenes pinned; an empty layer changes nothing |
| 12.2 growth and branching | shoots, leaves, buds, a cut stem grows again | rule off; no light; grass does not branch |
| 12.3 roots | roots toward water, drinking | dry on one side against even ground; no roots |
| 12.4 nutrients | nutrients taken up and carried, all of it counted | poor ground; rule off |
| 12.5 adapting | stretching in shade, smaller leaves in drought, hardening to cold | shade against light, each with the rule off |
| 12.6 flowers and seeds | pollen, seeds, inherited genes, mutation | rule off; no mutation |
| 12.7 competition | plants shade one another | alone against crowded, with the rule off |
| 12.8 ecosystem | litter rots, water given off comes back, roots hold a bank | rule off; bare bank |
| 12.9 optimisation | damp ground at rest is skipped by the water | water and nutrients exact in random runs |

Scenes: First Sprout, Root Cellar, Frost Line, Meadow, Lily Pond, Terrarium, Garden Bed.

## Predictions against results
| | Result | Label |
|---|---|---|
| P12.1a pins hold for the 13 older scenes | **held**: six to 20,000 ticks with driven run, replay and save checksum; seven water scenes to 6,000 ticks against v11.10 | EMU |
| P12.1b an empty layer leaves matter and water bit for bit | **held**, after the damp-ground rule was tied to there being nutrients in the world | EMU |
| P12.2a first leaf within 300 ticks | **held**: 125 | EMU |
| P12.2b tree past 60 cells within 3,600 ticks | **held**: about 1,700 | EMU |
| P12.2c light from one side draws the tip there | **held**, both sides, three seeds | EMU |
| P12.3a water constant over 100,000 ticks of random tools | **held** in Lily Pond and Meadow on 12.9.0-exp.1; 60,000 ticks in Meadow on exp.2 | EMU |
| P12.3b at least 60% of new root in the wet half | **held** over four seeds | EMU |
| P12.4a nutrients constant likewise | **held**, same runs | EMU |
| P12.5a at least 15% taller for its girth in shade | **held** over three seeds | EMU |
| P12.6a second generation within 6,000 ticks in Meadow | **held**: about 2,050 | EMU |
| P12.7a under 75% of the leaf of a plant alone | **held** over two seeds | EMU |
| P12.8a Terrarium alive after 50,000 ticks | **held** in the scene as it opens (28 plants, 15 generations), but by then all of them are grass: it lasts, it does not stay varied | EMU |
| P12.8b a rooted bank loses under half the grains | **missed**: it loses 56% of what a bare one does (four seeds, 52 to 61%). With the rule off, roots hold nothing | EMU |
| P12.9a plant step at most 0.25 ms a tick at 2,500 nodes | **missed**: 0.27 ms at 1,900 nodes, which makes about 0.35 at 2,500 (MODEL) | EMU |
| P12.9b drawing adds at most 15% to a frame | **held**: 8 to 11%, 1.1 ms of packing every fourth tick | EMU |

Whole simulation on grown scenes, this machine, Node: Meadow 2.2 ms a tick, Lily Pond 2.7, Terrarium 2.3, First Sprout 1.7. Ground water is
the largest part. Skipping damp ground at rest took Meadow's water from 1.37 to 0.80 ms.

## Found on the way
1. **A lost drop.** Skipping ground at rest lost one unit of water in 3 x 10^9: a crumb swept into a skipped cell woke it two cells outside
   what the next step looked at. A random-tools run caught it. What a rule may skip, every earlier pass must leave alone too.
2. **The closed case dried out.** Old films under the lid blocked new drips, so after 28,000 ticks 400 cells of water hung in the air, and one of
   two seeds died out. The short test had passed. Drips now add to a film, and come faster when there is more in the air.
3. **The meadow died in one go.** Plants of one kind had one length of life. It now varies by plant, 0.7 to 1.7 of its kind's.
4. Water from a dead plant rained down in mid-air. What stood in the air now dries off and comes back as dew.
5. Frost Line first had no ice and then no living plants. exp.2 gave it a frozen pond on the left and a
   warm pipe on the right, but by 6,000 ticks it was bare. In exp.3 the pond lies in a walled basin and the pipe is gentler: 15 to 21 plants
   and about 285 cells of pond to 12,000 ticks (EMU). Late on it is mostly grass.
6. Sown seeds could not be seen on dark ground, and not at all while paused. They are paler, larger and drawn at once.
7. Fine roots broke into dashes at Low. They are never drawn thinner than a pixel now, and exp.3 makes that
   minimum a little fuller (0.75 of a pixel in radius, was 0.62). An app picture from before the fix had stayed in frames/; it is replaced.
8. One scratch build used esbuild 0.28.2, which npx fetched outside the lockfile. It and what it built were deleted, and everything was
   rebuilt with the lockfile's 0.25.12. Nothing published came from it. `npx --no-install` from now on.

## Looks odd, left as it is
- A thin sliver of ice can float above the pond in Frost Line as it melts down (v11's rule).
- Young shoots that die in dry ground stand for a while as thin brown sticks (Root Cellar).
- Roots in Root Cellar spread under the trees and do not reach the wet ground below within 6,000 ticks.
- In the long run one kind tends to win: flowers in Meadow, grass in Terrarium.

## Checks run
| | 12.9.0-exp.1 | 12.9.0-exp.2 | 12.9.0-exp.3 (published) |
|---|---|---|---|
| Unit tests | 169 of 169 | 169 of 169 | 169 of 169 |
| Chromium suite | 31 of 31 (replay ran out of time beside other work, passed when run alone with SLOW=3) | not rerun | 31 of 31 |
| WebKit suite | 15 of 15 | 15 of 15 | 15 of 15 |
| App check by touch, plant half | all passed | all passed | all passed |
| Same hashes in Node, Chromium and WebKit, seven plant scenes | same | same | same |
| Pictures | 28 opened | 12 opened, frames/ has all 28 | Frost Line at six ages and the app pictures |
| Old scenes' pictures against v11.10 | differ by less than two v11.10 runs differ from each other | not rerun | not rerun |
| Archive against the build, checksum | same | same | same |
| Live page | | | opens, Meadow grows (Classic view), "Available offline" |

One test was changed: "rejects unknown save versions" now uses version 4, because version 3 is v12's own.
exp.2 differs from exp.1 in findings 3 and 4, the drip speed in 2, the water line and blurb of Root Cellar, and nothing else. exp.3 differs from exp.2 in the Frost Line scene, the minimum root
width and the version number.

## Not verified
Speed, heat and touch on an iPhone; what the plants cost there; replay on the phone. The live page was opened in a
browser without WebGL 2, so its 3D picture was not seen there, only the same files run locally.
