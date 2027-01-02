# MORPH v13.10.0-exp.1: independent review

Jan 2 2027, by a separate Duet session that wrote none of this code. Duet's own review: **not device acceptance**. Everything below ran on a
cloud machine (EMU) unless it says THEORY. Nothing was published; branches v13 and v14, the live pages and production were not touched.

Reviewed: `release/v13.10.0-exp.1` = 7c05cb2 against `release/v12.9.0-exp.3` = 3f54ccb. Scripts: branch `review/v13`, folder `review/`.

## Verdict: CONDITIONAL PASS
The ten releases are there, water and nutrients stay exact, and the three engines agree. It should not be built on or published until F1, F2 and F3 are
fixed, because each breaks a promise of the directive: exact replay, switches that work on their own, and older worlds that behave as before.
F4 (plant kinds) is not solved, only slowed. It can go on into v14, but the record should say so.

| | Finding | Severity | State |
|---|---|---|---|
| F1 | Snowfield never replays, even untouched | High | reproduced, in the app too |
| F2 | With Wind off, a saved world goes on differently from the one that was saved | High | reproduced, in the app too |
| F3 | Older water worlds under high pressure no longer do what v12 did | High (rare) | reproduced |
| F4 | Kinds of plant still die out for good | Medium | reproduced |
| F5 | The Wind, Rain and Snow switches do not do what they say | Medium | reproduced |
| F6 | The tests pass with eight weather effects taken out, and cannot see F1 to F3 | Medium | reproduced |
| F7 | Heat view is covered by the painted sky, snow and night tint | Low | seen in the app |
| F8 | Some results are marked "held" more kindly than the numbers | Low | read and measured |
| F9 | Drying runs backwards on a very hot surface | Low | reproduced |
| F10 | Dormancy and the Climate slider ignore the Air temperature switch | Low | reproduced |

## Findings

### F1. Snowfield never replays (High)
- **Repeat:** open Snowfield, touch nothing, Menu > Replay & verify. "Replay mismatch: 0e888d4b != 6a5787e0" at tick 150. Or `node review/replay-plain.mjs`:
  Snowfield differs at ticks 2, 60 and 600 on seeds 1 and 2; the other six scenes match.
- **Where:** `src/sim/env.ts:93` makes the layer with `anySnow: false`; the Snowfield scene then writes snow straight into `e.snow`. `copyEnv` (line 102) and
  `restore` set it to `true`. `spreadHeat` (line 472) reads it before the first settling pass has looked. So the live world leaks heat through its snow for two ticks and every copy does not.
- **Effect:** the one scene about snow always reports a failed replay. After 6,000 ticks 2,146 cells hold something else than in the replay.
- **Fix:** start with `anySnow: true` (it is looked up at the next settling pass), or look it up where it is used. Checked in a scratch copy: Snowfield then replays.
- **Test to add:** every weather scene, `new Engine(id)`, no input, replay equals live at ticks 1, 2, 3, 4 and 600.

### F2. Wind off: a saved world goes on differently (High)
- **Repeat:** open Hillside, run 300 ticks, Weather > Parts > Wind off, run on, close the app, open it again, run 60 ticks, Replay & verify: mismatch
  (087c81e2 against 2723998e). Before the save the same run replays correctly. Or `node review/resume.mjs`: it differs within 2 to 6 ticks in Hillside, Dunes, Snowfield and Watershed (I stopped it there).
- **Where:** `dry()` in `src/sim/env.ts:255-262` uses `e.wind` and `shel` whether or not Wind is on. `shel` is worked out in `blow()`, which only runs with Wind on
  (line 157). Switched off, it keeps its last values; it is not saved, so a loaded world has zeros.
- This is the kind the record calls "worked out in one step and read in another". It says two were found; F1 and F2 are a third and a fourth.
- **Fix:** in `dry()`, `const a = e.rules & EV.wind ? Math.abs(e.wind) : 0`. That also mends part of F5.
- **More of this kind?** With F1 and F2 fixed in a scratch copy, 21 runs of 1,200 ticks with random tools, gravity, weather and switches, saved and loaded at random moments, showed no
  other difference, no lost water or nutrient, and a correct replay each time (`review/fuzz.mjs`).

### F3. Older water under high pressure parts from v12 (High, rare)
- **Repeat:** `node review/part.mjs <v13 bundle> terrarium 11 2700`: v12 and v13, each from its own source, v12's plant rules, no weather, the same hand. Equal to tick 2,444, different from tick 2,445.
- **Where:** `src/sim/fluid.ts:518`. The new limit on what ground takes in is meant to do nothing without weather, where `tight = FULL` (lines 165, 201). But v12 had no limit
  there, and under pressure more than one full cell moves in a pass. So old worlds are now limited too.
- **Effect:** P13.1 ("all older scenes keep their pins") is not true in general. A v12 save that has been through such pressure can be reported as a mismatch in v13. Found in 1 of 40 runs (20 scenes, 2 seeds), with upward
  gravity and a hand that pours a lot. Pouring water steadily in seven older scenes did not set it off.
- **Fix:** no limit when the part is off: `tight = 0x7fffffff` in both places. Checked: terrarium 11 then equals v12 for all 2,700 ticks.
- **Everything else older is right:** the other 39 runs gave v12's states, byte-equal saves, v12 saves that replay, and the same future after loading.

### F4. Kinds of plant still die out for good (Medium)
Meadow as built, 8 seeds, 100,000 ticks (`review/kinds.mjs`). My 50,000-tick figures for seeds 1 to 4 equal the record's (3, 4, 1, 2).

| seed | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| kinds growing at 50,000 | 3 | 4 | 1 | 2 | 3 | 2 | 3 | 4 |
| kinds growing at 100,000 | 2 | 2 | 3 | 2 | 2 | 2 | 2 | 3 |
| gone for good (no plant, no seed) at 100,000 | fern | fern | fern | fern, grass | fern | fern, flower | fern, tree | none |

- The record says "what one seed shows at one tick is a moment, not an end". For ferns it is an end. Its "all 4 kinds still have seeds in the ground" is true at 50,000 and false at 100,000 on all of its four seeds.
- Weather scenes, one seed each: Four Seasons keeps grass seeds, flowers and trees after 3 years; Living Valley loses grass, fern and lily within its first half year; Snowfield ends with grass and trees. Fern is gone from all three.
- By the record, v12's rules left one kind or none by 50,000 ticks (I did not repeat that run), and the test at 12,000 ticks shows more kinds with the new rules than without. The remedy is sound in direction and not enough.
- **Cause, measured** (`review/why.mjs`): 72 to 96% of lying seeds wait because it is too dark (median light 28 to 53 of 255; the gate asks 80 to 140). Waiting for a place, for damp or for fewer of its own kind hardly matters.
  1. **The seed bank is shorter than a tree's shade.** Seeds wait 9,000 steps (36,000 ticks). A tree lives about 6,700 to 16,500 steps with the new rule, which also made dark-leaved kinds live longer. Seeds can run out before the gap opens.
  2. **Shade was given to the tree, not the fern.** `PALE` is 40 for the tree and 60 for the fern, so from about 5 to 120 of 255 the tree uses light best and its seedlings ask for least (80, fern 95). The fern is best only between about 120 and 145. It has almost no niche.
  3. **Few plants.** 5 to 18 plants grow at once, mostly 1 to 7 of a kind, so chance alone ends a kind, and nothing helps a kind that has become rare.
- **Tried, not enough:** swapping shade between fern and tree (seeds 2 and 6, 60,000 ticks: 2 kinds each); no light gate (seeds 2 and 6, 40,000 ticks: 3 kinds and 1); a lower gate for rare kinds (100,000 ticks, seeds 1, 2, 5, 6: 3, 1, 3 and 2 kinds, fern gone in all four). No single number I tried mends it.
- **Suggestion for v14:** a seed bank longer than the longest shade; shade tolerance for the fern in both light use and sprouting; real help for rare kinds (more seed, or a few seeds arriving from outside, counted like forced rain);
  and judge it by **kinds gone for good at 150,000 ticks over 8 seeds**, not by kinds growing at one tick.

### F5. The Wind, Rain and Snow switches (Medium)
The sheet says "Switching a part off stops it in this world."
- **Snow off does not stop snow.** Snow off, Sky set to Snow, cold: 66 cells of snow lying and 506 flakes in the air after 1,500 ticks. `env.ts:298` lets asked-for snow through.
- **Rain off stops snow too.** Rain off, Snow on, Sky set to Snow: nothing falls, because `gather()` runs only with Rain. The sheet greys out the whole Sky row then, so there is no snow without rain.
- **Wind off leaves the wind blowing for drying and thirst.** After a storm, Wind off: 35.2 cells dried in 900 ticks, against 23.8 with Wind set to Calm. `plants.ts:354` (thirst) reads `e.wind` too, and the sheet still says "Wind 6 m/s to the right".
- **Fix:** Snow off turns asked-for snow to rain or leaves it as cloud; run `gather()` when Rain or Snow is on and check each kind inside; read wind through one helper that gives 0 when the part is off; say "calm". Or word the switches as they are.

### F6. What the tests would let through (Medium)
- **F1 and F2 are invisible to the save test.** `tests/v13.test.ts:71` compares a loaded world with `cloneWorld(a)`. A clone drops the same left-over values as a load, so both are wrong in the same way. Compare with the live world itself.
  It also runs with every part on, and the replay test uses only Living Valley.
- **Eight effects taken out at once, and all 43 v13 tests still pass** (`review/mutants.py`): storms tearing leaves; storms breaking stems; dry air making plants thirsty; wind carrying seeds; snow shading what is under it; dew and frost; wind waves; runoff
  carrying grains. Most of release 13.9 is unguarded. The test called "the wind at a storm tears leaves" never looks at a leaf. (A ninth, cooling by drying, was caught.)
- **Older tests were changed fairly.** `persist.test.ts` only moves the unknown version from 4 to 5, as version 4 now exists. `v12-rules.test.ts` was changed as well: it now asks for v12's rules by name. Its checks are as strict as before, but growth,
  roots and cutting are no longer tested with the rules that new worlds use.
- **Full run here:** 210 of 212. The two others ran out of time while I had other work running; both files passed when run again (13 of 13). Their limits leave little room on a busy machine.

### F7. Heat view (Low)
In the 3D view, Heat view still shows the painted sky, snow, flakes and the night tint over everything. Air temperature is new in v13, and this is where one would look for it. Classic leaves the weather out of Heat view. `src/engine/renderer.ts:1710-1790`: skip the weather layer while `heatView` is on.

### F8. Claims a little too kind (Low)
- P13.10 said "at most 0.40 ms a tick"; the record measured 0.30 to 0.44 and wrote "held" by taking off the heat pass it replaces. That is a fair second figure, but the prediction was missed. My own sampling agrees: 0.25 ms in Living Valley, Hillside and Dunes, 0.42 in Snowfield and 0.45 in Four Seasons in winter, of which 0.19 to 0.36 is the heat pass.
- V13-PLAN.md gives every part its own budget. The record gives no figure for any part, so "each within its budget" is not shown. Wind took 0.02 to 0.05 ms here (budget 0.08) and snow 0.02 at most (budget 0.06); the others were too small to sample apart.
- P13.1 was not held (F3). P13.9's "half held" is right at 50,000 ticks and too kind beyond.

### F9. Drying runs backwards on a very hot surface (Low)
`env.ts:262`: `lack >> 11` is a 32-bit shift and `lack` passes 2^31 above about 0.78 warmth, so it turns negative. Hot snow then takes 0.22 cells out of the air in a step instead of giving some (`review/arith.mjs`). Nothing is lost, and boiling keeps wet
ground below that. Fix: `Math.floor(lack / 2048)`; the same for `e.hum >> 9` and `over >> 3`.

### F10. Air temperature off (Low)
With Air temperature off, the Climate slider moves and does nothing to the warmth, while winter still sends plants and seeds to rest in a world that stays warm (`seasonWarmth` in `resting()` and `moveSeed()`). Grey the slider out, or tie rest to the part.

## Checked and right
- **Archive:** my own build of 7c05cb2 with the repository's lockfile gives the same zip, sha256 c3d3c47a…, byte for byte.
- **Determinism:** ten scenes, 600 ticks, tools and weather: same states in Node, Chromium and WebKit.
- **Exactness:** water and nutrients exact in every random run, here and in the tests.
- **Releases 13.1 to 13.10:** each does what its line in the roadmap says. Dunes walk both ways, snow insulates and melts, depth lags the surface, trees go bare and come back, roots hold a bank while they live.
- **Look:** opened in the built app: day, night, rain, snow, roots and rock read well. Small: snow can fall from a clear blue sky in full sun.
- **Touch, offline, saves:** the app check passes in Chromium in all three parts (touch, snow brush, replay, saves, older saves copied, offline, Classic, both benchmarks). The whole-app WebKit suite passes 15 of 15, offline start included. Of the 31 Chromium whole-app checks I ran the first 13, all passed, touch drawing included; I stopped there because the software drawing is slow.
- **Memory (THEORY):** about 0.15 MB more for a world with weather, and two small textures.
- **Live pages:** gh-pages is still e803b7b; nothing of v13 is there.

## Not checked
Any iPhone: speed, heat, battery, look, touch delay. Endurance over 30 minutes in the app. The 100,000-tick water claim with storms (I ran exactness only in shorter runs). The older-picture comparison. Drawing cost. The last 18 Chromium whole-app checks. How often F3 happens in real play. Ponds and Terrarium
over 100,000 ticks.

## v14 carries these too
v14 was built on this code. At ec4aac4 (v14.10.0-exp.2) the lines behind F1, F2, F3, F5 (snow) and F9 are unchanged, and the seed bank is still 9,000 steps. I read those lines only; I did not run or review v14.

## Order of work
1. F1, F2, F3: a few lines each. They change what v13 saves do, which is free now, because v13 was never published. Fix them on v14 as well.
2. F6's first point with them, so the same kind cannot come back. Then F5.
3. F4 inside v14.6 to v14.8. F7 to F10 when convenient.
