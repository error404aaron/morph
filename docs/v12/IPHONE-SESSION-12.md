# MORPH v12 phone session, iPhone 16e, about 12 minutes

Page: https://error404aaron.github.io/morph/v12/ (published Jan 1 2027). The v11 check does not have to come first.

Version check: Menu, bottom line starts with v12.9.0-exp.3. Quality **Auto**, Frame pace **60**. Phone cool, screen on.

1. **Meadow (2 minutes).** Scene list, under Plants, **Meadow**. Set the speed to 4x for half a minute, then back to 1x. Do the plants
   look right, and does it stay smooth? What does the box at the top say (for example "High 70%" and "60 fps")?
2. **Garden Bed (2 minutes).** Pick **Tree**, tap the ground twice. Pick **Flower** and drag along the ground. Do you see the seeds
   land at once? At 4x, do they come up?
3. **Cut (1 minute).** Cut a tree half way up. Does the top go, and does the stump grow again within a minute at 4x?
4. **Lily Pond and Terrarium (2 minutes).** Look at each for a minute. Anything that looks wrong?
5. **Menu > Run > Benchmark plants (about 5 minutes).** Then **Copy results** and paste them.
6. **Replay (1 minute).** In Garden Bed, Menu > **Replay & verify**. It should say the replay matched exactly.

| Result | Next step |
|---|---|
| benchmark: full frame near 60 in all three scenes | done |
| "plants not drawn" saves more than 3 ms | draw one leaf a twig instead of three, earlier (a switch that exists already) |
| "no plant shadow" saves more than 1 ms | redraw the shadow map every eighth tick |
| "no simulation" saves more than 4 ms | the ground water is the larger part: leave still, soaked ground out as damp ground is now |
| replay does not match | stop: a rule depends on the device; nothing else matters until that is found |
