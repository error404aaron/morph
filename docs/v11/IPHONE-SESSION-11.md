# MORPH v11 phone session, iPhone 16e, about 12 minutes (published Jan 1 2027)

Version check: Menu, bottom line starts with v11.9.0-exp. Quality **Auto**, Frame pace **60**. Phone cool, screen on.

1. **Water (2 minutes).** Scene list, **The Dam**. Pick **Cut** and open the dam at its foot. Does the water look and move like water?
   What does the box at the top say while it runs (for example "High 70%" and "60 fps")?
2. **Drops (1 minute).** Open **Drops**, watch the square turn round, push two drops together.
3. **Ice and steam (2 minutes).** Open **Thaw**, then **The Still**. In Thaw, hold **Heat** on an icicle until it falls.
4. **Brush (1 minute).** Open **Open Basin**. Pour Water, Oil and Ice. Does it follow your finger without a delay you notice?
5. **Menu > Run > Benchmark water (about 4 minutes).** Then **Copy results** and paste them.
6. **Replay (1 minute).** In Open Basin, Menu > **Replay & verify**. It should say the replay matched exactly.
7. **One old scene (1 minute).** Open Crystal Garden. Same picture and speed as v10?

| Result | Next step |
|---|---|
| benchmark: full frame near 60, "no simulation" saves under 2 ms | done; P11.9a holds |
| "no simulation" saves more than 3 ms in Thaw | the layer is too dear there: sleeping tiles |
| "water not drawn" saves more than 3 ms | simplify the water sheet (its second ripple layer first) |
| replay does not match | stop: a rule depends on the device; nothing else matters until that is found |

## If v11.10 is published before you run this (1 minute more)
The bottom line of the menu then starts with v11.10.0-exp. Two things to look at on the way:
- Step 3, **Thaw**: an icicle that falls should tip over and lie down, or lean on something. One that stays upright on its tip is wrong.
- Step 4, **Open Basin**: poured Oil should fall as a smooth blob and sink into a mound, with no spikes on top.
