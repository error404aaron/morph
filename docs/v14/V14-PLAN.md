# MORPH v14: emergent behaviour, plan

Jan 2 2027. Base: v13.10.0-exp.1. Status: source only, not published. Labels as in docs/v13/CYCLES.md.

## Choices
- **One optional layer**, `world.ext.life` (`src/sim/life.ts`, with `frame.ts`, `cells.ts`, `web.ts`, `custom.ts`), only ever with a liquid layer. Own random numbers,
  own switches stored with the world, own hash part, save version 5. Older scenes never get it.
- **Nothing outside the app decides anything.** No model, no network, no learning from a server. "Intelligence" here is local rules whose results nobody wrote down:
  each cell sees itself and its neighbours.
- **No new material.** Walls that stand in the layer's `frame` are structure and can bear, crack and fall; walls that are not are bedrock, as ever. Replicators in a
  world with the layer read a longer genome from it. So every older rule, picture and brush keeps working.
- **Conserved and counted.** Matter: cells are moved or changed into grains, never made from nothing. Binder (what healing spends) and the network's
  nutrients are whole numbers with a total that must stay put.

## Modules, each with a switch
| | Part | Rule in one line | Budget ms/tick |
|---|---|---|---|
| 14.1 | adaptive matter | a frame cell grows stronger where it is loaded for long and leaner where it idles; the binder for it comes from its neighbours | .04 |
| 14.2 | self-healing | cracks close while the load is off; lost cells are built back from the body's own memory of its shape, out of stored material, from the living edge inward | .04 |
| 14.3 | stress and failure | the load of every frame cell flows through its bonds to what holds it; a bond carrying more than it can bear breaks; a part with no hold left falls in one piece and breaks on landing | .15 |
| 14.4 | self-organising network | threads through soil widen where much flows and fade where little does, so a web of few strong paths is left between rich and hungry places; cut it and it finds another way | .08 |
| 14.5 | replication and mutation | replicators with a four-part genome copied with errors; how often it errs is itself inherited | .06 |
| 14.6 | plant variation | each plant has its own best warmth, damp and light; children inherit from both parents, and far relatives no longer cross | .02 |
| 14.7 | selection and diversity | who leaves offspring depends on fit to the place; the record of lines and a measure of diversity | .02 |
| 14.8 | competition and cooperation | replicators may feed kin or keep everything; plants trade through the web | .02 |
| 14.9 | own rules | up to eight rules made in the app from fixed lists: this touching that, in such a place, with such a chance, becomes that | .04 |
| 14.10 | replay, qualification | everything above replays and saves exactly | |
Together at most 0.45 ms in any one scene (no scene uses all of it). Drawing at most +8%.

## Predictions (written before any code)
- P14.0 all 27 older scenes keep their states; a layer with every part off changes nothing.
- P14.1 a bridge trained under load for 3,000 ticks bears at least 30% more than one that was not, with no more binder in it.
- P14.2 a hole of 5x5 in a fed wall is closed within 1,500 ticks and the shape is the old one cell for cell; unfed it stays open.
- P14.3 a beam fixed at one end breaks at a length that grows with its thickness; an arch of the same cells spans at least 1.5 times what a flat beam spans. (least sure: loads flow here as in a net, without bending, so the arch may gain less)
- P14.4 after 6,000 ticks at least 80% of the flow runs in under 30% of the first web's cells; after a cut flow is back to 70% within 3,000 ticks.
- P14.5 and 14.7 in a dish warm on one side and cool on the other, mean heat preference of the two halves differs by at least 20% of its range after 20,000 ticks; with mutation off, or the same warmth on both sides, by under 7%.
- P14.6 the same for plants between a dry and a wet bank after 30,000 ticks, by at least 10%. (slow: few generations)
- P14.8 sharing with kin spreads when offspring stay close and is lost when they are stirred. At least 3 of 4 seeds each way.
- P14.9 a rule set gives the same state after a save, a replay and in three engines; no rule set can lose water or nutrients.
- P14.10 costs as budgeted. Past cost guesses were too low (KB L6, O49).

## Scenes
Long Bridge, Arch and Beam, Mending Wall, Thread Web, Two Climates (dish), Givers and Takers, Rule Bench, First City (several together).

## Risks
Loads found by repeated passes settle slowly over long spans: start from last tick's answer, sweep both ways, and break only after a load has stood for a while.
Falling parts must never overlap or lose water: whole-part moves are all or nothing and use the same exchange as any moving cell.
Rollback: branch v14 only; v13 unaffected.
