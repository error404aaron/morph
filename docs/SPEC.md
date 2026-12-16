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

## v2 rendering (2.0.0)
Rendering is independent of the simulation: renderers read the world after each frame's ticks and
never write to it, and every visual effect that needs randomness uses `Math.random`, never the
simulation's RNG. A live run therefore hashes the same as a headless replay of its input log.

- **Enhanced (default):** WebGL 2. Pipeline per frame: pack the world into two small textures →
  animation pass at grid resolution (eases appearance, energy and heat, flags growth, repair, burn)
  → 2.5D scene pass (bevelled merged shapes with normals, a key light, a light that follows the
  finger, glow from hot and energetic matter, soft contact shadows) → CPU particles → selective
  bloom on emissive matter only → filmic tone map, vignette and dither.
- **Material looks** (simulation names unchanged): Mesh is drawn as violet *Alloy* plates joined
  by glowing clamps that carry its stored energy; Crystal as faceted, refractive branches with
  diagonal bridges and sparkle; Replicator as *Organic* membrane cells with a pulsing nucleus
  pointing along the genome's heading; Heater and burning matter as *Plasma* (blackbody colour,
  embers); Feed as loose pebbles; Wall as slate blocks.
- **Classic:** the v1 Canvas 2D renderer, kept as a setting and as the automatic fallback when
  WebGL 2 is missing or the GPU context is lost.
- **Camera:** pinch to zoom (1x to 8x) and pan with two fingers, mouse wheel on desktop, a reset
  button while zoomed. Drawing always maps to the cell under the finger. A touch waits 70 ms for
  a second finger before it draws, so a pinch never leaves a mark.
- **Adaptive quality:** Low, Medium, High and Ultra set the scene buffer's pixel ratio (1, 1.5, 2,
  native), bloom levels, particle cap and shader detail. Auto starts at High, steps down when the
  90th-percentile frame is over 20 ms in a 90-frame or 1.5 s window, and steps back up after 8 s
  under 17.6 ms, never retrying a level that failed in the last 30 s. The FPS pill shows the level.
- **Immersive view:** hides the controls and gives the grid the whole screen; a small button
  brings them back.
- Saves, replay logs and the save format are unchanged from v1 (`morph-save` version 1); v1 saves
  load and continue bit-exactly (tests/fixtures-v1-saves.json, made by v1.0.0 code).
