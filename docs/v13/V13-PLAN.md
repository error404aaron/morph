# MORPH v13: weather, soil and seasons (plan)

Jan 2 2027. Written before any v13 code. Aaron's "v13-v15 Development Directive" (Jan 2, 06:25 UTC) starts v13 to v15. Publishing and
production stay his decisions. Labels: MODEL calculated · THEORY reasoned · EMU emulation · DEVICE / OWNER phone. iPhone checks come after v15.

## In short
One new optional layer, `world.ext.env`, holds the sky: clock, season, wind, air temperature, damp in the air, cloud, drops and flakes in
flight, and lying snow. It sits beside v11's water and v12's plants and talks to them through a few hooks. Water stays exact: what leaves and
ponds give off becomes damp air, then cloud, then rain or snow on the same ground. A world without the layer never reaches this code.

## 1. Main choices
| Question | Chosen | Why not the other way |
|---|---|---|
| Where does rain come from? | the scene's own evaporated water; it rains once enough cloud has gathered. Forced rain brings water from outside and counts it | a timer with free water would flood every scene, or need drains, and the cycle would mean nothing |
| How does a drop fall? | its own small list (512 at most), handed to the water layer where it lands | as wet cells it would make every row wet, which costs the full 3.4 ms of v11 (KB O51) |
| What is wind? | one free wind, and a shelter value for each cell swept downwind, filled again from above | a pressure solver is 20 passes a tick and floats; a bare uniform wind gives no lee side, so no dunes |
| What is snow? | an amount per cell, one fifth of water's density, that settles, slides, drifts and melts | v11's ice falls as rigid pieces: right for ice, wrong for snow |
| Night for plants | light keeps its meaning of "share of full sun"; the sun's strength is a factor on sugar only | v12 drops leaves where light is low, so every plant would lose its leaves every night |
| Temperature | air follows day and season; ground follows only through its surface, so depth lags | v1 pulls every cell to the air alike: frost would reach deep roots at once |

Scale for reading: 0.10 freezes and 0.62 boils, so one degree C is 0.0052, and the old 0.20 is 19 C.

## 2. Modules, switches and budgets
Every row is one bit in `env.rules`, stored in the save, and can be changed while running (the change is an input, so replay keeps it).
Budget: this machine (Node), mean a tick in the busiest scene, over the same scene with the switch off.

| Release | Module | Switch | Budget |
|---|---|---|---|
| 13.1 | framework: clock, surface map, save version 4, hash, replay, inputs | the layer | 0.03 ms |
| 13.2 | wind: shelter, sand, waves, drift of drops, seeds, steam and snow, bent and broken stems | `wind` | 0.08 ms |
| 13.3 | rain: cloud, drops, soaking in, running off, pooling | `rain` | 0.05 ms |
| 13.4 | snow: falling, lying, sliding, melting, holding ground warm | `snow` | 0.06 ms |
| 13.5 | air temperature and damp: drying, dew, frost | `heat` | 0.06 ms |
| 13.6 | soil: splash, wash, slipping of soaked slopes | `soil` | 0.04 ms |
| 13.7 | day and night: sun path and strength | `day` | 0.01 ms |
| 13.8 | seasons: day length, warmth, leaf fall, resting seeds | `year` | 0.01 ms |
| 13.9 | weather and plants: drought, lodging, niches (below) | `eco`, plant rule `niche` | 0.05 ms |
| 13.10 | optimisation and qualification | | all together at most 0.40 ms; drawing at most +10% of a frame |
If a module misses its budget it is made cheaper or ships switched off.

## 3. The biodiversity fault (v12)
Cause as read from the code, to be checked first: (a) 160 places are shared by plants and seeds, and whoever seeds most fills them, so others
cannot set seed; (b) every kind uses light, warmth and damp with the same curve, so one is best everywhere; (c) nothing holds back a kind that is
already common. Remedy, as plant rule 128 (`niche`):
1. each kind has a share of the places it cannot exceed while others live;
2. shade, damp and warmth curves that differ by kind, each with a price: who does well in shade gains less in full sun, who stands wet feet wilts sooner dry;
3. root depth decides who gets which water; crowding among one's own kind costs more than crowding among others (soil pests do this in real fields).
New worlds of Meadow and Terrarium start with it; with the bit off, and in every v12 save, they run as in v12.

## 4. State, save and replay
Arrays: snow (one whole number a cell), 512 drops (place, speed, amount, kind). Numbers: clock, wind and its target, damp, cloud, rain on or off, climate.
Own random generator. Everything else is worked out again from these in the step that uses it, never carried over, so a save at any tick goes on
exactly. Save version 4; worlds without the layer keep versions 1 to 3 byte for byte. Path /morph/v13/, own worker family, settings and save list.

## 5. Scenes (new group: Weather)
Hillside (rain, runoff, a pond that fills), Dunes (dry sand, stones, wind), Snowfield (snow, thaw), Watershed (a slope that washes away, half of it
planted), Long Day (one day over a garden), Four Seasons (a year), Living Valley (everything).

## 6. Tests
Pins first: 20 older scenes, hashes and saves. Then: water and nutrients exact in every tick range under random tools and weather; grains exact; each
rule with a control; mirrored wind gives mirrored shelter; save at each of the four tick phases goes on the same; replay with weather and switch
changes; same hash in Node, Chromium and WebKit; old pictures equal v12's; every picture opened.

## 7. Predictions (before code)
- P13.1 all 20 older scenes keep their pins; an env layer with no rules leaves matter, water and plants bit for bit.
- P13.2 a dune: with wind, the sand's centre moves downwind by at least 5 cells in 6,000 ticks; damp sand moves under a tenth of that.
- P13.3 water exact over 100,000 ticks with storms and tools. It rains at least once a day in Living Valley without any help.
- P13.4 snow cover of at least 1 cell forms on a cold day and is gone within a day above 5 C; ground under it stays warmer than bare ground.
- P13.5 daily swing at 12 cells depth under a quarter of the swing at the surface.
- P13.6 planted half of Watershed loses under half the grains of the bare half (least sure: v12's bank gave 56%).
- P13.7 plants live through ten nights; P13.8 trees are bare in winter and in leaf again in spring; a second year begins with at least 3 kinds.
- P13.9 after 50,000 ticks Meadow and Terrarium each keep at least 3 kinds in at least 3 of 4 seeds (v12: one kind wins).
- P13.10 all modules at most 0.40 ms a tick; drawing at most +10%. Past cost predictions were nearly all too low (KB L6, O49), so budgets are about twice my first guess.

## 8. Lessons applied (knowledge base)
A1, A2, A13, A18, A20 (optional layers, a bit a rule, pins first), A15 (whole numbers, exact totals), A16 (limit by what is there), A17 (forces that fight: wind against
damp and roots), A21 (spread of lifespans), O34 (no large sines in shaders), O44, O47 (compile out what is off), O50 (Auto changes sharpness only, never content), O51, O52 (what
a rule skips, earlier passes must leave alone), Q40, Q44, Q46 (open every picture), Q47, Q48 (predictions before results), Q49 (run closed cycles as long as they must last; measure variety).

## 9. Risks
| Risk | Limit |
|---|---|
| Rain keeps every row wet and doubles the water cost | drops are not wet cells; soaked ground at rest is skipped; measured with and without rain |
| Nights or winter kill everything | sugar kept for the night, rest in the cold, seeds that wait; run for two years |
| A closed cycle dries out or floods | totals are exact, so it can only move; 100,000 ticks |
| Too much at once for the phone | each module has a switch; not known until the phone |

## 10. Rollback
Branch v13 is separate; nothing published depends on it. No page is changed.
