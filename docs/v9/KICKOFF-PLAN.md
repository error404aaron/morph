# MORPH v9 kickoff plan (docs only, Dec 24 2026)

Status: PLANNING-ONLY. Owner directive Dec 24 11:24 UTC: phase 1 conditionally approved, to start only once v8 closes and
the owner authorizes; phase 2 HOLD; v8.2.16-exp.1 deferred as an experimental candidate (not in the v8 release).
Original status: No v9 code, branch or preview exists. Nothing here starts until the owner approves the plan, and v9
development does not start until v8 is closed (section 1). Roadmap basis: /roadmap.md (Dec 19), where v9 "Environment
engine: procedural terrain, vegetation, water, weather, atmosphere" is proposed, not approved.
Labels: OWNER device · EMU emulation · MODEL · THEORY.

## 1. What v8 must close first
1. v8.2.15-rc.2 touch retest passes on the phone (P19a matter p95 under 100 ms, P19b visual unchanged, P19c no pinch dab).
2. The owner's explicit yes to promote; promotion to /morph/ by the rehearsed steps (rehearsal 13/13 EMU on rc.2); live
   check; the owner opens /morph/ twice and sees v8 in the Menu.
3. Evidence archived (archives with .sha256 done for rc.1 and rc.2) and v8 findings 23-71 sent to the engineering
   knowledge base (1-22 were sent Dec 20).
4. The owner decides v8.2.16-exp.1 (lighter Auto change, unpublished): fold into the v9 baseline, or drop.
5. Rollback stays one revert of the promotion commit (v7.0.4-exp.2 as baseline, v6 behind it).

## 2. What v9 is (proposed scope)
An environment layer around the existing matter simulation, built the way v8's effects were: each part has a switch and a
strength, all parts off draws v8's image exactly, and the simulation stays unchanged in phase 1.

| Part | Phase 1 (visual only, no simulation change) | Phase 2 (needs the owner's yes: touches the simulation) |
|---|---|---|
| Atmosphere | sky gradient, sun, distance haze baked into a small lookup texture; v8's haze and light-shaft code (kept off) as a start | day/night or weather-driven light |
| Terrain | 2-3 parallax ridgeline layers behind the plate, generated once per scene into textures | terrain as matter the simulation can erode or build on |
| Weather | rain, snow and wind as instanced particles in depth layers; v8's wet-coat code (kept off) for wet surfaces | rain that feeds or cools matter |
| Water | none (needs a liquid) | a liquid material with surface reflection and refraction reusing Mirror plate and Crystal optics |
| Vegetation | decorative growth on matter surfaces drawn from the matter state (no new cells) | plants as living material |

Phase 2 means changing the simulation, which every version since v4 has kept fixed. That is the owner's call, after
phase 1 is measured.

## 3. Lessons that apply (from V7-LESSONS.md and V8-FINDINGS.md)
- Bake, don't compute per pixel: baking the studio into a small cube cost nothing measurable (v8 1, 17); a per-pixel cell
  pattern with 18 sine hashes was the costliest shading on the phone (v8 39). Terrain and sky noise go into textures once.
- Triangles are the iPhone's cost: the relief mesh at about 6 pixels per triangle was half of each frame; a quarter of
  the triangles saved 3-27 ms (v8 30, 32). Terrain and vegetation stay at a few thousand triangles.
- Switch per part; all off compiles nothing and is the exactness gate (v8 2, 8; v7 4).
- Under long load Auto holds 60 FPS by dropping quality (v8 64, 68): environment parts must be the first thing Auto sheds.
- Device method: compare only within one run, with a warm-up and mirrored repeats (v8 23, 33, 41); frame-interval
  ablation cannot see costs below the 60 FPS cap (v8 62), so cost is measured at a load that misses 60.
- One cache family and one settings name space per address (v7 6; v8 66): preview /morph/v9/, cache morph-v9-,
  settings morph.v9.*.
- Motion qualification for anything that moves or sparkles (v8 11, 12).
- Touch: matter must appear within 100 ms (owner, Dec 24); weather and parallax must not add input latency.

## 4. Predictions for phase 1 (to be tested, not results)
- P20a (EMU): all v9 parts off = v8 image, 24/24 frozen frames.
- P20b (EMU): atmosphere plus terrain backdrop cost at most 5% of a frozen High frame; weather at most 5% more.
- P20c (device, take-one-away at a load under 60 FPS): the terrain backdrop costs under 1 ms per frame.
- P20d (device, same-run benchmark): v9 Auto average with all parts on is within 2 FPS of v8 Auto.
- P20e (device, 30-minute run): rounds at least 55 FPS; touch test matter p95 under 100 ms.

## 5. Milestones (owner's sequence, Dec 24)
9.1 Sky and atmosphere: gradients, sunlight, horizon, environmental colour (one full-screen pass from a baked lookup).
9.2 Terrain: procedural landscape backdrop with depth (textured parallax layers).
9.3 Weather: rain, snow, visual wind (instanced, capped, shed first).
9.4 Vegetation: decorative procedural plants and their animation (drawn from matter state, no new cells).
9.5 Environmental integration: lighting consistency, combined effects, adaptive performance.
9.6 Engineering qualification: regression, performance, offline, physical acceptance (consolidated device session).
Owner requirements: exact v8 output with all new effects off; WebGL 2 and offline; 60 FPS target, 30 minimum on iPhone 16e;
independent controls and adaptive quality per effect; environment separate from simulation state; GPU efficiency,
procedural generation, minimal memory allocation; fidelity and efficiency weighted equally; build first, publish second.
Each: EMU cost gate, exactness gate, motion gate, then one device session per milestone, as in v8.

## 6. Decisions for the owner
1. Approve this plan (phase 1 only).
2. Later, after phase 1 is measured: whether v9 may change the simulation (phase 2: water, living plants, weather that
   acts on matter).
3. Whether a new showcase scene is wanted for the environment (a new scene is new world data, not new rules).

## 7. Constraints carried over
Zero extra cost; included plan usage only; no Actions, settings changes or force-push; previews on their own path;
/morph/ changes only on the owner's yes at that step; emulation never reported as device acceptance; owner device
sessions consolidated at milestones.
