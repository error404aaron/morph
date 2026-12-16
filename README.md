# MORPH

A 2D programmable-matter sandbox for iPhone. Every cell follows simple local rules, and
growth, bonding, self-repair, replication and mutation emerge from them. MORPH is an
installable, fully offline Progressive Web App (PWA) with no accounts, no network calls
and no cloud storage.

**Try it:** https://error404aaron.github.io/morph/ (open in Safari on iPhone, then Share > Add to Home Screen).
That address serves v1.0.0. This branch (`v2`) is the 2.0.0 release candidate; see below.

## v2: graphics (2.0.0 release candidate)
v2 keeps v1's simulation, saves and replay exactly and replaces how the world is drawn:
a WebGL 2 renderer with 2.5D shaded materials (violet Alloy plates joined by energy clamps,
faceted Crystal, Organic membrane cells, Plasma heat), bonds between cells, growth, repair and
burn animation, a finger-following light, selective bloom and particles, pinch zoom up to 8x,
adaptive quality (Low, Medium, High, Ultra) and an immersive full-screen view. The v1 Canvas
renderer stays available as **Classic** (Menu > Graphics) and takes over automatically if WebGL 2
is missing or the GPU context is lost. Details: [docs/SPEC.md](docs/SPEC.md#v2-rendering-200);
evidence: [docs/QUALIFICATION-v2.md](docs/QUALIFICATION-v2.md).

![v1 and v2 drawing the same states](artifacts/v2/compare-sheet.png)

## What you can do
- **Materials:** Feed, Crystal, Mesh, Replicator, Wall, Heater (see [docs/SPEC.md](docs/SPEC.md)).
- **Tools:** Draw, Erase, Cut, Heat, Cool, Push, with brush sizes 1 to 4.
- **Experiments:** Crystal Garden, Self-Healing Bridge, Fire Lattice, Replicator Soup, Avalanche, Selection Pressure.
- **Controls:** play/pause, single step, speed 0.25x to 4x, reset, gravity direction, mutation rate, heat view, reseed.
- **Saves:** named slots plus autosave (IndexedDB), versioned and gzip-compressed.
- **Replay & verify:** every input is logged with its tick; replay re-runs the log from the recording base and checks the state hash matches the live one.

## Run it
Requires Node 22 and npm.

```
npm ci
npm run dev        # development server
npm run build      # production build in dist/ (static files, service worker included)
npm run preview    # serve the production build on http://localhost:4173
```

The service worker (offline support, Add to Home Screen) only works from `localhost` or an
HTTPS origin. To use MORPH on an iPhone, host the contents of `dist/` on any static HTTPS
host, open it in Safari, then Share > Add to Home Screen.

## Verify it
```
npm run typecheck  # TypeScript, strict
npm test           # 38 tests: simulation, persistence, replay, v1 save compatibility, camera, quality (Vitest)
npm run bench      # simulation cost per experiment in Node
npm run e2e:chromium   # 22 browser checks in Chromium (see docs/QUALIFICATION.md for setup)
npm run e2e:webkit     # 14 browser checks in WebKitGTK via WebDriver
npm run v2:compare -- <v1-dist> dist   # matched v1 vs v2 pictures at the same tick and hash
npm run v2:soak -- 12                  # 12-minute workload on the WebGL 2 renderer
npm run v2:coexist -- <v1-dist> dist   # v1 at /morph/ and a v2 preview at /morph/v2/ on one origin
```

Results and evidence are in [docs/QUALIFICATION.md](docs/QUALIFICATION.md) (v1) and
[docs/QUALIFICATION-v2.md](docs/QUALIFICATION-v2.md) (v2).

## Layout
- `src/sim/` deterministic simulation: RNG, materials, world state, step, inputs, experiments, engine, save format.
- `src/app/` the app: UI, Classic (Canvas 2D) renderer, storage, icons, styles.
- `src/render/` v2 rendering: camera, adaptive quality, particles, WebGL 2 renderer and shaders (`gl/`).
- `tests/` unit tests. `e2e/` browser qualification. `scripts/` bench, icons, gallery, backup checkpoint.
- `artifacts/` captured evidence (e2e JSON results, screenshots, bench table).
