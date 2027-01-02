# Open sky: weather to the edges of the display

Asked for by Aaron on Jan 2 2027 with two screenshots of the iPhone Weather app and one of Tetris 99. Ideas only: no Apple artwork, shader or code was
looked at or used. Everything here is MORPH's own drawing. Not published. All figures are EMU (software drawing in the cloud), none from a phone.

## What the Weather app does
**Documented**
- The backgrounds follow the real sun position, cloud and precipitation ([Apple, iOS 15](https://www.apple.com/newsroom/2021/09/ios-15-is-available-today/)). They need an iPhone XS, XR or later ([Apple Support](https://support.apple.com/en-md/108051)).
- Controls should be a material that lets colour pass through from behind, so people "retain a sense of place", and a bright background should be dimmed under them so letters stay readable ([Apple's interface guidelines](https://developer.apple.com/design/human-interface-guidelines/materials.md)).

**Reported by others**
- There are thousands of variations, and they change through day and night ([MacRumors guide](https://www.macrumors.com/guide/ios-15-weather-app)).
- Rain and snow land on the top of the information box "as if it was a real solid obstacle"; on an older phone the rain only fell behind it ([MacRumors forum](https://forums.macrumors.com/threads/apples-attention-to-detail-the-weather-app.2299694)).

**Seen in Aaron's own screenshots**
- One sky fills the display, behind the clock and every card. No border anywhere.
- Cloud is heaviest at the top, and the lower half is calm, so cards are easy to read.
- Rain has depths: many short faint streaks, a few long bright ones.
- Small bursts sit along the top edge of the first card only. Cards below it are sheltered.
- The cards are the sky's colour, a little lighter. Letters are white.

**My reading, not documented:** the sky is the place and the controls are things in it. Nothing says how Apple draws it, and I did not find a source that does.

## What MORPH does now
In every world with weather:
1. **One sky.** The same sun, moon, stars, cloud and hour go on past the glass to every edge. One function draws both, so there is no seam. The dark bench is gone.
2. **Land below it**, by season, white under snow, wet under rain, darker behind the controls.
3. **Rain and snow in depth**, leaning with the world's own wind and as heavy as the world's own weather. They stop when the world is paused.
4. **The controls are in the weather.** Drops burst on the top edges and drip from the lower ones. Snow settles on them and thaws above freezing. What falls on a control ends there.
5. **The controls take the sky's colour**, kept dark enough for white letters.
6. Rain cloud is heavier than in v13, and the sun goes behind it.

Switch: Weather, Fill the screen. Off gives v13's picture, value for value. A phone set to reduce motion keeps the sky and loses the falling drops.
For the eye only: nothing of it is in a save, a hash or a replay. Code: `src/engine/open14.ts`. Cost control: half the drops when a frame is short of time.

## Checks (EMU)
| | Result |
|---|---|
| Cost of a frame in rain | 15 to 20% **less** than with the switch off (1,159 against 1,437 ms; 1,181 against 1,412): the detailed landscape behind it is no longer drawn |
| Switch off | Living Valley and Snowfield equal v13's pictures exactly |
| Older scenes | River and Meadow equal exactly. Crystal Garden differs in 12 to 16 of 5.3 million values; v13 differs from itself by up to 6,325 between two runs |
| Shapes | upright and sideways |

## Limits
- Worlds without weather (the first scenes, the water and plant scenes of v11 and v12) keep their look.
- The cost on the phone is not known until the session after v15.
