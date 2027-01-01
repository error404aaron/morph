# MORPH v12: living plants (plan)

Jan 1 2027. Written before any v12 code. Aaron's "Start both" (Jan 1 19:52 UTC) starts v12 inside the proposal he answered: plants are
an optional layer, in new scenes only, and drink v11's water. Publishing, production, v13 and v14 are not covered.
Labels: MODEL calculated · THEORY reasoned · EMU emulation · DEVICE / OWNER phone.

## In short
A plant is a small graph of joined segments (stems, roots, leaves, flowers) that grows by whole-number rules. It drinks from
v11's water, takes light from above, moves sugar and nutrients along its own branches, and returns everything when it dies. It is drawn
as smooth tubes and curved leaves, not as grid cells. A world without plants never reaches this code.

## 1. The main choice: what a plant is
| Option | For | Against |
|---|---|---|
| A. Plant cells (a new kind of matter) | least code; digs, burns and falls like matter | reads as blobs or stairs at phone size (KB G2); a branch thinner than a cell is impossible; adds a case to matter's own loop, which the old scenes share |
| **B. Graph of segments, whole-number positions (chosen)** | real branches, thickening trunks, leaves and roots; each plant has its own flows and genome; smooth when drawn; about 4,000 small records instead of 22,528 cells | needs its own renderer; contact with matter has to be written by hand |
| C. L-system (rewriting rules) | pretty shapes for little code | the shape is scripted: it does not answer to light, water or a cut |
| D. Space colonisation toward light and water points | natural crowns and roots | needs a neighbour search; growth is not paid for by anything, so there is nothing to compete over |
| E. Reaction-diffusion | pretty patterns | no organs, no transport, floats everywhere |
B, with D's idea kept as steering: each growing tip compares a few directions and takes the best for light (shoots) or water (roots).

## 2. State (`world.ext.plants`, only beside `world.ext.fluid`)
- **Nodes** (4,096 at most): position in 1/64 cell, parent, plant, kind (stem, root, flower), direction (256 steps), length grown, girth, leaf
  size, water, sugar, nutrients, stress, age, branch order, and one random byte for the drawing. A child always has a higher number than its
  parent and removal keeps that order, so one loop down and one loop up the list carry sap through every plant in a single step.
- **Plants and seeds** (160 at most): state, 12-byte genome, collar, age, hardiness, seed position.
- **Ground**: dissolved nutrients and litter for each cell. **Air**: one whole number, the water that leaves have given off.
- **Its own random generator.** Matter's and water's are never drawn from.
- MODEL: 4,096 x 31 bytes + 160 x 32 + 22,528 x 8 = about 312 kB a world.
Everything is whole numbers. Directions come from a fixed table, not from sines, which browsers may round differently.

## 3. One plant step (every 4th tick, 15 a second)
1. Light falls row by row from above, dimmed by leaves, grains, mesh and water. Worked out on the spot and never stored, so a save loses nothing.
2. Young roots drink water and take up dissolved nutrients from their cell.
3. Surplus runs to the collar, then out to wherever it is wanted, never more than the thickness of a branch lets through.
4. Leaves make sugar from light and water and give water off to the air. Every node pays upkeep.
5. Tips lengthen when they can pay. A full segment starts the next one, with a leaf and a bud; buds wake when the tip above is far or gone.
6. Branches thicken with what hangs on them. What cannot pay its upkeep wilts, browns, dies and becomes litter.
7. Seeds fall, glide, float, sprout or rot. Litter rots into nutrients. Moist air returns as dew.

## 4. The nine releases
| Release | Adds | Done when (each with a control beside it) |
|---|---|---|
| 12.1 Architecture | layer, save version 3, hash part, generator, seed brush, own path and save list | 13 scenes keep their pins; an empty layer leaves matter and water as they were |
| 12.2 Growth and branching | shoots, leaves, buds, girth, light | a seed reaches its height; a cut tip wakes the bud below; a shoot bends to light from one side; no light, no growth |
| 12.3 Roots | roots, drinking, steering to water | roots turn to the wet side; water in ground + plants + air is constant; without roots a plant dries |
| 12.4 Transport | nutrients in the ground and plant, girth limits, litter | nutrients constant; a ringed or thin stem starves what is above; poor soil gives a smaller plant |
| 12.5 Adaptation | shade stretch, root to shoot balance, thrift in drought, cold hardening | a shaded plant is taller and thinner; a dry one has more root for its shoot; a hardened plant lives through a cold that kills an unhardened one |
| 12.6 Reproduction | flowers, crossing, mutation, gliding and floating seeds | a second generation stands from seed; no flowers without the rule; with no mutation children match parents |
| 12.7 Competition | shared light, water and nutrients | two plants close together each stay smaller than one alone; with the rule off they do not |
| 12.8 Ecosystem | rot, dew, roots that hold grains, turnover | a closed scene keeps its water and nutrients for 50,000 ticks and still has living plants; a rooted bank loses fewer grains |
| 12.9 Optimisation | cost, buffers, level of detail | the budget in section 8 |

## 5. Scenes (new; the picker gets a Plants group)
First Sprout (one tree), Root Cellar (deep soil, stones, water low down), Frost Line (warm to cold), Meadow (six kinds crowd each other),
Lily Pond (floating leaves, reeds, drifting seeds), Terrarium (closed, a warm pool), Garden Bed (empty soil, yours to sow).
Starting kinds: grass, fern, flower, tree, vine, lily. They are only genomes; after that, seeds do what they do.

## 6. Defaults I chose inside the scope
- Light comes from above (a scene may slant it). Day and night belong to 13.7.
- Sugar is made from light and air and is not conserved. Water and nutrients are, exactly.
- Water from leaves goes to one number for the air, not to v11's steam: thin steam over every leaf would grey the picture and keep the
  steam rule running everywhere. It comes back as dew.
- Plants pass in front of each other; they compete through shade and ground, not by blocking.
- The old living matter (replicators) neither eats plants nor is eaten. Nothing in the proposal asks for it.

## 7. Drawing (reads the layer, never writes it)
Stems and roots: curved, tapered tubes, one instance a segment. Leaves and petals: a folded, curved leaf mesh with its outline in the
geometry, so nothing is discarded (KB O44). Light: the scene's own key light and studio reflections, light through leaves, a soft shadow on the plate
from a small mask. Under water they take the water's tint. Wind is a slight sway in the shader only. No large-number sines in shaders (KB O34).
Classic draws stems, leaves and roots as cells. Test switches: `plants`, `leaves`, `plantshadow` (KB O1, Q41).

## 8. Cost budget
| | Budget | Estimate |
|---|---|---|
| plant step, averaged over ticks | 0.4 ms a tick on the phone at 2,500 nodes | THEORY 0.1 to 0.3 ms |
| packing for the GPU | 0.5 ms a frame | THEORY 0.2 ms |
| drawing | 2 ms a frame at Auto's usual sharpness | not known; v11's own cost on the phone is not known either |
Budget rule: if the v11 phone benchmark shows less than 2.5 ms free in Dam or River, scenes get fewer plants before anything is published.

## 9. Saves and isolation
- Plants make a save **version 3**; v11 and older refuse it by number. Water without plants is still version 2 and the old scenes version 1, byte for byte.
- Branch v12, path /morph/v12/, worker family morph-v12-, settings morph.v12p., save list morph-v12. Older lists are only copied from, on request.

## 10. Tests
Pins for all 13 scenes first. Then: whole-number totals of water and nutrients every tick under random input; replay equals live; save and go on equals
not saving; the table in section 4; the same hash in Node, Chromium and WebKit; old pictures equal v11's; every picture opened (KB Q40, Q44, Q46).

## 11. Risks
| Risk | What limits it |
|---|---|
| The phone has little time to spare | measured with a switch in one run; fewer nodes is one number; Auto lowers sharpness only (KB O50) |
| Plants look like wire or like clip art | tubes with real girth, folded leaves, light through them; look judged on opened pictures before the release is called done |
| Growth too slow to watch, or everything dies | first leaves within about 5 s, a full plant in 30 to 60 s, turnover without extinction; tested at 50,000 ticks |
| v11.10 changes water under the plants | few lines in fluid.ts; merge v11.10, record the seven water scenes again |
| Ground dries from the top, because v11's grains do not hold water against gravity | scenes start with a high water table; seeds and roots look a few cells down |

## 12. Rollback
Leave branch v12 unused. Nothing published depends on it. If a page is ever published at /morph/v12/, removing that folder undoes it.

## 13. Predictions (Jan 1 2027, before code)
- P12.1a pins hold for all 13 scenes on every commit. P12.1b an empty layer leaves matter and water bit for bit.
- P12.2a first leaf within 300 ticks of sowing. P12.2b the tree passes 60 cells within 3,600 ticks. P12.2c with light from one side the tip ends on that side.
- P12.3a water constant over 100,000 ticks of random input. P12.3b at least 60% of new root length goes to the wet half.
- P12.4a nutrients constant likewise. P12.5a shaded plants at least 15% taller for their girth.
- P12.6a a second generation within 6,000 ticks in Meadow. P12.7a at close spacing each plant has under 75% of the leaf area of one alone.
- P12.8a Terrarium alive after 50,000 ticks. P12.8b (THEORY, least sure) a rooted bank loses under half the grains of a bare one.
- P12.9a plant step at most 0.25 ms a tick on this machine at 2,500 nodes. P12.9b drawing adds at most 15% to a software-drawn frame (past cost
  predictions were nearly all too low, KB L6 and O49, so this one is set above my first guess of 10%).

## 14. Knowledge base lessons applied
A1, A2, A13 (optional layer, pins first), A14 (transport must not rely on slow diffusion: here one pass carries sap the whole way), A15 (whole numbers with room), A16
(limit each change by what is there), A17 (forces that fight), G2, G25, O1, O34, O44, O47 (compile out what is off), O50, Q1, Q3, Q40 to Q42, Q44 to Q46.
