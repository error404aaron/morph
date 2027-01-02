# MORPH v13: cycles

Labels: EMU emulation (this cloud machine, Node and software-drawn browsers) · MODEL calculated · THEORY reasoned · DEVICE / OWNER phone.
**Nothing here was measured on a phone.** Not published. Production v8 and every preview page are as they were.

Version 13.10.0-exp.1, Jan 2 2027. Base: v12.9.0-exp.3 (3f54ccb).

## What was built
One optional layer, `world.ext.env` (`src/sim/env.ts`), over v11's water and v12's plants. Eight parts, each with its own switch, stored with the
world and changeable while it runs. Seven new scenes; no older scene is given any weather. Drawing: `src/engine/weather13.ts`.

| Release | What it adds | Checked against |
|---|---|---|
| 13.1 framework | the layer, its own random numbers, save version 4, replay of weather controls | 20 older scenes pinned; every part off changes nothing |
| 13.2 wind | gusts, shelter behind hills, sand hops, waves, drifting snow and steam | still air; damp sand; mirrored wind |
| 13.3 rain | ponds, ground and leaves dry into the air, cloud, rain, runoff; only forced rain brings water in | rain off; a closed valley |
| 13.4 snow | flakes, drifts, cover, melting with the heat there is | snow off; ground swept bare |
| 13.5 warmth and damp | air temperature, ground that lags, dew and frost, snow as a blanket | surface against twelve cells down |
| 13.6 soil | splash, runoff and slips move bare ground, roots hold it, rain soaks in only so fast | part off; planted against bare half |
| 13.7 day | sun and shade move, nights cool, plants rest | always-day |
| 13.8 year | four seasons of two days | trees bare in winter, in leaf in spring |
| 13.9 weather on plants | rain feeds them, storms tear leaves, snow rests on branches; **niches** (below) | niches off |
| 13.10 optimisation | the heat pass crosses each border once (0.36 to 0.60 ms down to about 0.25) | profile before and after |

Scenes: Hillside, Dunes, Snowfield, Watershed, Long Day, Four Seasons, Living Valley.

## The v12 imbalance
Cause: every kind was limited by the same two things, light and nutrients, and seeds were capped over all kinds together, so whichever seeded fastest
took every place. In Meadow flowers held 99 of 160 places at tick 5,000; by 50,000 one kind was left or none.
Remedy, in the plants' own rules (bit `niche`, on in new plant worlds, off in every older save):
each kind uses light and damp differently, suffers most from its own kind nearby, has its own share of places and its own seed bank, and seeds wait for light.

| after 50,000 ticks | v12 rules | v13 rules |
|---|---|---|
| Meadow, seeds 1 to 4 | 1 kind, none, none, not run | 3, 4, 1, 2 kinds growing; all 4 kinds still have seeds in the ground |
| Terrarium, seeds 1 to 4 | 1, 1, not run, not run | 4, 4, 4, 4 kinds |

Numbers of each kind go up and down; what one seed shows at one tick is a moment, not an end.

## Predictions against results
| | Result | Label |
|---|---|---|
| P13.1 pins of all 20 older scenes; no parts, no change | **held**. Plant scenes with v12's rules; new plant worlds start with niches, so they grow differently on purpose | EMU |
| P13.2 dune moves 5 cells or more in 6,000 ticks; damp sand under a tenth | **half held**: 9.9 cells right, 8.8 left. Damp sand moved 3.0: it holds for 2,500 ticks, then a dry wind dries it and it goes | EMU |
| P13.3 water exact over 100,000 ticks with storms; rain every day in Living Valley | **held** on water. Rain or snow on 23 of 24 days over three seeds: one winter day was dry | EMU |
| P13.4 snow lies, is gone within a day above 5 C, and keeps the ground warmer | **held**: 0.86 cells on average after half a day; gone in a quarter day; ground 1.0 C warmer than swept ground | EMU |
| P13.5 swing at 12 cells under a quarter of the surface's | **held**: 2.5 C against 13.9 C, 18% | EMU |
| P13.6 the planted half loses under half of the bare half | **held while the plants stand**: 12 against 34 and 10 against 45 grains. When they die of age their roots go and so does the bank | EMU |
| P13.7 plants live through ten nights | **held** (Four Seasons, 16 nights) | EMU |
| P13.8 bare in winter, in leaf in spring, second year with 3 kinds | **held**: leaves 604, 36, 30, 608; second year began with 3 kinds and ended with 3 | EMU |
| P13.9 at least 3 kinds in 3 of 4 seeds after 50,000 ticks | **half held**: Terrarium 4 of 4, Meadow 2 of 4 at that tick, 3 of 4 at tick 40,000 | EMU |
| P13.10 at most 0.40 ms a tick; drawing at most +10% | **held**: weather code 0.30 to 0.44 ms, of which about 0.22 replaces v1's own heat pass, so 0.1 to 0.2 ms more; drawing 0 to 4% | EMU |

Same states in Node, Chromium and WebKit: ten scenes, 600 ticks each, with tools and weather controls. Older scenes' pictures: two of four equal to v12's, the other two
differ by 1 of 255 in 2 and 4 of 5.3 million values.

## Found on the way
1. Raising the sun without clouds thinning it, and rain that soaked straight in, gave no ponds: ground needs a limit on how fast it takes water in.
2. Trees died in their first winter: with no leaves nothing was carried up. Buds now carry a little.
3. Gusts at storm strength broke whole stands. Storms tear leaves first; stems break only at three times the load.
4. What is worked out in one step and read in another is wrong after a load. Two such values were found before they shipped (`green`, `known`), by reading, and a
   save at each of the four phases now guards it.
5. Measuring by switching a part off also changes what the world does next, so it blames the part for that. Costs here are sampled, not subtracted.
6. A test of damp sand failed because the test wetted it with oil. The control found it: both runs moved alike.
7. The test runner made every tick 1.7 times as slow as the app; tests now run the bundled simulation.
8. The hint at the start of a scene stood behind the new weather line.

9. The cloud's Chromium stopped by itself four times while three ran side by side (an internal check of its own, not a page error); each check passed when run again.

## Checks
Vitest 212 of 212 after the last rule change. App check in Chromium 20 of 20: picker, weather sheet, snow brush, replay, saves, older
saves copied, Classic, offline, both benchmarks. Type check clean. Three engines equal. 100,000 ticks exact.
Whole-app touch checks on the packed build: Chromium 31 of 31, WebKit 15 of 15. (WebKit's first run failed one offline check because a server left over from another run
still answered on the same port; clean on the second run with that server stopped.)

## Open
- Meadow can drop to one or two kinds for a while. v14 gives plants genes that fit them to their place.
- Whole ticks in the fullest worlds are 2.2 to 3.4 ms here, mostly ground water (v12 already). v15 is where that is worked on.
- Cost on the phone unknown until the session after v15.
