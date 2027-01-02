# Lightning: a light of its own, apart from rain

Asked for by Aaron on Jan 2 2027. Ideas only: no Apple artwork, shader or code was looked at or used. Not published. Figures are EMU, none from a phone.

## What was found
**How the Weather app shows it**
- Reported when animated weather first came, in 2013: "thunderstorms will bring down strikes of lightning from the virtual sky", over an animation that fills the whole background ([AppleInsider](https://appleinsider.com/articles/13/06/18/inside-ios-7-apples-weather-app-gets-animated)).
- Today's backgrounds cover rain, clouds and storms, and change with the hour ([MacRumors guide](https://www.macrumors.com/guide/ios-15-weather-app)).
- **Not found:** any word from Apple on its lightning: how often, how bright, or how it lights the cloud and the cards. A video of it exists on YouTube but could not be opened from here. So what follows is built from real lightning and the same idea as the open sky, not copied from the app.

**Real lightning** ([US National Weather Service](https://www.weather.gov/mlb/what_is_lightning))
- One flash is one or many strokes down the same path, 20 to 50 milliseconds apart, mostly over in half a second. That is the flicker.

**What is safe**
- No more than three flashes in any second. A flash is a rise and fall of a tenth or more of full brightness ([WCAG 2.3.1](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html)). Real flicker, over a whole screen, breaks that.
- Apple has a Dim Flashing Lights setting, and asks apps to tone down flashes they draw themselves when it is on ([Apple](https://developer.apple.com/documentation/mediaaccessibility/flashing-lights.md)). THEORY: a web app has no way to read that setting; I found none. It can read Reduce Motion.

## What was built
**Setting:** Weather, Lightning: Off, Now and then (every 11 to 26 seconds), Often (4 to 9). It starts Off. It works with rain off, and rain works with it off.

For a moment, a strike changes everything in view:
- the cloud is lit from inside, round the place of the strike, and its heaps stand out dark;
- a bolt stands in the sky, behind walls and plants, in about seven of ten strikes; the rest are only a light in the cloud;
- land, water, plants and matter are seen in a cold, hard light, strongest near the bolt;
- falling rain and snow shine;
- the controls are lit from above.

It brings its own dark cloud, so it looks right over dry ground too. It stops when the world is paused.
For the eye only: in no save, hash or replay. Code: `src/engine/storm14.ts`.

**Limits held by tests:** at most two flashes in any second, over ten minutes at 60, 30 and 17 frames a second; strikes at least four seconds apart. With Reduce Motion on: one slow dim glow of three seconds, no bolt.

**Cost:** about 1% of a frame while it flashes, and about the same between flashes (3,336 against 3,303 ms, 3,323 against 3,290; within what two runs differ by).

## Strikes that act on the world
Asked for by Aaron the same day ("Yes, add it"). **Weather, Lightning, Strikes act on the world.** Off in every world until he switches it on. A world
where it was never on has no such layer: same states, same saves.

With it on, the order is turned round: the world strikes (`src/sim/strike.ts`), and the sky shows that bolt and no other, ending where it came down. It
has its own random numbers, goes into saves and replays, and comes as often as Lightning is set to. A bolt turns toward the tallest thing near it.

| It hits | What happens |
|---|---|
| a plant | the crown catches. Fire goes along branches and to what stands within two cells, faster upward, and much faster in dry air. Rain, snow and water put it out. What burns leaves its water and nutrients behind; the foot stays and grows again |
| dry sand | a branch of glass stays in the ground, red at first. Damp sand does not melt |
| water | it boils where it is hit and steam goes up |
| a built wall | it cracks |

**Predicted (before building) and measured (EMU)**

| P14.11 | Predicted | Measured |
|---|---|---|
| switched off | nothing changes | **held**: no layer, no change in any pin |
| saves and replays | exact, water and nutrients too | **held**: saved in the middle of fires and storms in three scenes; 7,000 stormy ticks on two seeds, exact |
| a dry tree loses over half within 600 ticks; in rain under a fifth | | **held**: 1% of it left; in rain over 80% |
| dry sand gives a branch of 4 to 9 cells, damp none | | **changed on purpose**: 17 cells. Nine could hardly be seen. Damp none, held |
| a pool gives off a cell or more of steam within 60 ticks | | **held**: about 17 |
| at most 0.03 ms a tick, 0.3 ms in any one | | **missed**: 0.04 ms on average with Often, 0.10 while something burns, 1 to 2 ms in one tick of a thousand |

**How much burns.** The first fire spread well in damp night air too: with Often on, Long Day fell from 1,368 living parts to 294 in 6,000 ticks and lost two of its
six kinds. Now it takes dry air to spread. The same storm leaves about 1,100 parts and five or six kinds.

**Flashing light:** the limit holds however fast the world runs. A bolt within four seconds of the last one still acts and is not shown.
Classic draws the fire and the glass, not the flash.

## Proposal, not built
**Thunder**, later the further away it strikes. MORPH has no sound yet.
