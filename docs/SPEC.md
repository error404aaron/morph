# MORPH v1 — Product specification

MORPH is an iPhone-first, offline-capable PWA that simulates 2D programmable matter.
Every cell follows local rules; growth, bonding, repair and replication emerge from them.

## Scope (v1)
- 2D cellular simulation on a fixed 128 x 176 grid (portrait, device-independent so saves and replays are portable).
- Canvas 2D rendering, nearest-neighbour scaled to fill the screen. No WebGL, 3D, accounts, cloud, network APIs or multiplayer.
- TypeScript, typed-array state, fixed 60 Hz simulation timestep, seeded xoshiro128** RNG, no transcendental math in the step (bit-exact across engines).

## Materials
| Material | Behaviour |
|---|---|
| Feed | Loose matter. Falls with gravity, follows pushes, random-walks when gravity is off. Raw material for everything else. |
| Crystal | Growth / self-assembly. Captures touching feed along its lattice directions (4 lattice genes) while cool; melts back to feed when hot. Diffusion-limited dendrites form in a feed bath. |
| Mesh | Bonding and repair. Bonded mesh is rigid; an isolated mesh cell falls. Mesh absorbs touching feed as stored energy, shares energy across bonds, and rebuilds missing cells of its blueprint. Burns to feed debris when hot; repairs when cool. |
| Replicator | Replication and mutation. Gains energy over time, copies its 8-bit genome into adjacent feed when charged, mutates with the set rate, dies back into feed. Genome sets colour, preferred heading, heat tolerance (costs energy) and replication threshold. |
| Wall | Inert, static, conducts heat. |
| Heater | Static heat source. |

## Interaction
Tools: Draw (any material), Erase (removes matter and blueprint), Cut (damages matter, blueprint kept, so mesh repairs), Heat, Cool, Push (force along the drag direction). Brush sizes 1-4. Gravity: down, up, left, right, off. Mutation rate slider.

## Experiments (6)
1. Crystal Garden — dendritic growth from seeds in a feed bath.
2. Self-Healing Bridge — cut the bridge; it regrows from absorbed feed.
3. Fire Lattice — heat a mesh lattice; it burns and rebuilds as it cools.
4. Replicator Soup — replication, mutation and lineage drift.
5. Avalanche — gravity, forces and loose matter.
6. Selection Pressure — a hot zone selects heat-tolerant lineages.

## Controls
Play/pause, single step, speed 0.25x-4x, reset experiment.

## Layout
Portrait: HUD at the top, controls docked at the bottom, grid scaled to fill the space between. Landscape on a phone: controls move to a column on the right. Safe-area insets (notch, home indicator) are respected in both.

## Persistence
- Save slots + autosave in IndexedDB. Versioned format (`morph-save`, version 1), gzip-compressed JSON; unknown versions are rejected with a clear message.
- Deterministic replay: every input is logged with its tick. Replay restores the recording base and re-runs the log; the resulting state hash must equal the live hash.

## Acceptance criteria
| # | Criterion | Evidence |
|---|---|---|
| A1 | `tsc --noEmit` and `vite build` pass | build log |
| A2 | Same seed + same inputs => identical state hash; different seeds diverge | unit tests |
| A3 | Save -> restore -> continue equals uninterrupted run; replay reproduces hash; bad versions rejected | unit tests |
| A4 | Each material behaviour measurably works (growth, repair, burn+repair, replication+mutation, melt, gravity, push) | unit tests |
| A5 | All 6 experiments load and evolve without errors | unit + browser tests |
| A6 | Touch drawing, tool switching and layout at 390x844 pass in a real browser engine | Chromium + WebKit e2e |
| A7 | App reopens offline from the service worker; saved state survives reload | Chromium + WebKit e2e |
| A8 | Performance measured: sim step cost per experiment (Node) and frame rate in browser engines, incl. 4x CPU throttle | bench report |
| A9 | Physical iPhone 16e acceptance listed separately; emulation is never presented as device acceptance | delivery report |

Target 60 FPS; 30 FPS sustained is the minimum on the primary device.
