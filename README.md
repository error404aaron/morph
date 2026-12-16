# MORPH

A 2D programmable-matter sandbox for iPhone. Every cell follows simple local rules, and
growth, bonding, self-repair, replication and mutation emerge from them. MORPH is an
installable, fully offline Progressive Web App (PWA) with no accounts, no network calls
and no cloud storage.

**Try it:** https://error404aaron.github.io/morph/ (open in Safari on iPhone, then Share > Add to Home Screen).

![Six experiments after 1800 ticks](artifacts/e2e/gallery-sheet.png)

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
npm test           # 29 deterministic simulation, persistence and replay tests (Vitest)
npm run bench      # simulation cost per experiment in Node
npm run e2e:chromium   # 14 browser checks in Chromium (see docs/QUALIFICATION.md for setup)
npm run e2e:webkit     # 9 browser checks in WebKitGTK via WebDriver
```

Results and evidence are in [docs/QUALIFICATION.md](docs/QUALIFICATION.md).

## Layout
- `src/sim/` deterministic simulation: RNG, materials, world state, step, inputs, experiments, engine, save format.
- `src/app/` the app: UI, renderer, storage, icons, styles.
- `tests/` unit tests. `e2e/` browser qualification. `scripts/` bench, icons, gallery, backup checkpoint.
- `artifacts/` captured evidence (e2e JSON results, screenshots, bench table).
