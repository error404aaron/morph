# MORPH v8 development cycles (from Aaron's directive, Dec 20 2026 04:00 UTC)

Governing brief: substantial graphics upgrade; keep the five features (studio lighting, tone and colour, soft bloom,
mirror plate, crystal flashes); new techniques independently selectable; one consolidated iPhone milestone.
Labels: EMU emulation (relative only) · MODEL · THEORY · OWNER-DEVICE. KB consulted: LESSONS.md (G1, G3, G5, O2, Q2),
MORPH v7 consolidated lessons (1 tile GPU, 4 frozen comparisons, 6 cache prefix, 8 emulation limits), DOT-003/004
(cost in context, "do nothing" allowed; parity and workload counters catch different regressions), PORT-005-T03
(ablation with null and all-off controls).

Measurement methods (EMU):
- Cost: frozen High frame, draw + readback median of 5 (scripts/v8-shot.mjs). Noise about +-7% between runs, so
  each cost claim uses at least two runs or same-run pairs.
- Stability: scripts/v8-motion.mjs renders a slow orbit (yaw steps of 0.004 rad, zoom 2) and counts pixels whose
  luminance jumps by more than 48/255 between consecutive frames ("pops"). Smooth parallax moves pixels a little;
  a glint that switches on or off pops.
- Exactness: all v8 switches off vs the v7 candidate build (scripts/v8-xbuild.mjs), 24 frozen frames.

## Cycle 1 — crystal optics (new switch "Crystal optics", FX8.gem)
Technique: crystal shading rebuilt on the baked studio cube. Reflection and the key-light highlight come from the
cube itself at the facet's roughness (no pow() glint), the refracted ray reflects off the stone's floor and leaves
through the top at three refractive indices (dispersion from geometry, not a hash), forward scattering of the key
light through the body (Henyey-Greenstein phase), and specular anti-aliasing: roughness widened by the screen-space
change of the normal, so facets narrower than a pixel stop sparkling. Time-based twinkle is removed under this switch.
Crystal flashes are kept and made stable the same way (cube lobe + normal-variance roughness instead of pow 400).
Predictions: (P1) pops on crystal-garden orbit fall by at least 50% vs exp.2 defaults; (P2) frozen-frame cost on
crystal-garden within +5% of exp.2 (3 extra cube fetches per crystal pixel only); other scenes within noise;
(P3) all-off still 24/24 identical.

## Cycle 2 — material models (new switch "Material models", FX8.mat)
Techniques: brushed metal with anisotropic reflection (bent normal along the brushing, stretched roughness);
organic subsurface scattering (thickness-weighted transmission of the key light with a red-shifted deep colour and a
back-light lobe); nanotech thin-film interference (view-angle iridescence) with travelling actuation ripples.
Predictions: (P4) distinct class colours/highlights visible in a same-scene comparison; (P5) cost within +8% on
the busiest mixed scene; (P6) no change to all-off parity.

## Cycle 3 — light and depth (new switch "Bounce light", FX8.bounce)
Technique: one-bounce indirect light from the matter onto the plate and neighbours, read from existing field mips
(coverage, class weights, heat): coloured glow and darker contact zones, no new pass.
Predictions: (P7) visible coloured bounce under bright bodies; (P8) cost within +4%; no extra render pass.

## Cycle 4 — cost matrix and quality scaling
Each switch alone and all together on all six scenes; flag combinations above +10% (EMU); Low quality drops the
costliest parts. Then one preview and one consolidated iPhone milestone.

### Cycle 1 results (Dec 20, EMU)
- Built: Crystal optics switch (FX8.gem 256, strength u_fx8b.y): clear stone with Beer-Lambert absorption from the
  stone colour, plate seen through it unboosted, cube reflection at anti-aliased roughness (no pow() highlight, no
  time-based twinkle), floor reflection leaving at three refractive indices with a smooth blend into total internal
  reflection near the critical angle, Henyey-Greenstein scattering of the key light, facet and table-cell edges
  anti-aliased over one pixel. Crystal flashes: glint now a cube lobe at anti-aliased roughness, fringes at
  anti-aliased roughness (with Studio lighting on). Overhead softbox gaps widened to several cube texels.
- Look: stones read as clear, deep, cut gems (facets alternate light and dark, colour fire follows the cut) instead
  of a milky glow. Frames: artifacts/v8/cycle1.
- P1 (motion pops -50%): MISSED. At rest no configuration blinks (0 spikes in 10 frames for v7, exp.2, gem: the old
  time-based twinkle changes too slowly at 60 fps to register). In a slow orbit the gem shows MORE brightness
  reversals than exp.2 (about +50%, mask-dependent; method sensitive to the mask): the stones now have high facet
  contrast and reflect the studio's structure, which changes as the view moves (scintillation, a property of real
  cut stones). Ablation: most of the extra came from Crystal flashes' sharp fringes over the darker stones (fixed
  with anti-aliased roughness), the TIR switch line (fixed with a smooth blend) and facet edges (anti-aliased).
- P2 (cost within +5%): HELD. Crystal garden +1% (two same-run pairs), selection pressure within noise.
- Method lesson: a luminance-reversal count needs a fixed mask and the same reference across runs; with a
  colour-derived mask the counts shift by tens of percent between runs. Treat as relative within one run only.

### Cycle 2 results (Dec 20, EMU)
- Built: Material models switch (FX8.mat 512, strength u_fx8b.z). Metal: anisotropic reflection by bent normal across
  the brushing (per panel direction), anti-aliased grain roughness, thin-film oxide colours on heated metal. Organic:
  per-colour wrap (red wraps furthest), thin parts transmit key light (back lobe), dense cores darker and more
  saturated. Nanotech: travelling actuation ripples tilt the carrier, first-order thin-film interference on carrier
  and node shells (anodised gold/violet/blue; the first try at a thicker film read as an oil-slick rainbow).
- P4 (distinct classes): HELD for metal and nanotech (clearly different highlights and colour); PARTLY for organic
  (change visible only on close crops; top-lit thin colonies show little transmission).
- P5 (cost within +8%): see cycle 4 matrix (single-shot timings in this cycle were +3..+8%, within the noise band).

### Cycle 3 results (Dec 20, EMU)
- Built: Bounce light switch (FX8.bounce 1024, strength u_fx8b.w): key light reflected from nearby matter onto the
  plate in the matter's class colour, from existing class-weight and coverage mips (3 fetches, no pass).
- First version (two footprints, 0.16 gain) was too faint for its cost; DOT-003 applied ("do nothing" allowed): kept
  only after making it visible (single wide footprint, 0.45 gain, excluded under the matter's own footprint).
- P7 (visible coloured bounce): HELD (violet under the nanotech lattice, teal between organic cells, warm/teal around
  crystals). P8 (cost within +4%): see cycle 4 matrix; single-shot timings were too noisy (same setting varied 15%).
- Method lesson: single-shot frozen-frame timings in this container vary up to 15% between identical runs; the cost
  matrix interleaves all configurations in rounds and takes medians (scripts/v8-cost.mjs).

### Cycle 4 results (Dec 20, EMU, scripts/v8-cost.mjs, 7 interleaved rounds, artifacts/v8/cost-matrix.json)
Frozen High frame, draw + readback median, % vs v7 in the same run:

| Scene | env | tone | bloom | plate | flashes | optics | materials | bounce | exp.2 (5 on) | all 8 |
|---|---|---|---|---|---|---|---|---|---|---|
| Crystal garden | -4 | -8 | -4 | -8 | -10 | -9 | -7 | -3 | -6 | +3 |
| Healing bridge | -3 | -5 | -1 | +4 | 0 | -1 | -2 | +2 | +5 | +13 |
| Selection pressure | +11 | +5 | +10 | +10 | +8 | +2 | +7 | +6 | +9 | +15 |

- Each feature alone is within the run-to-run band (about +-10%); no single feature stands out as expensive.
- The full set is the expensive combination: +3/+13/+15% vs v7, and the three new switches add about +6..+8% over
  exp.2 on the two heavier scenes. Above the +10% emulated target in 2 of 3 scenes; whether that matters is a device
  question (v7 on iPhone 16e: 55-60 FPS mostly with dips, OWNER-DEVICE), so the consolidated milestone asks for the
  Benchmark with all on and, if under 55, with Material models and Bounce light off.
- Quality scaling: Low (detail 0) skips the crystal dispersion block; other features are per-pixel and cheap.
- No new render passes or render targets in any feature (all work inside existing passes); the only new GPU
  resource is the 128 px RGBM studio cube (6 mips, ~0.4 MB), baked on light or strength change.
- Incompatible combinations: none found in the sets tested (each alone, exp.2, all; plus the menu check switching
  them in sequence). The other on/off combinations were not each compiled and rendered. Plate, flashes, optics and materials use the baked cube when Studio lighting is on and
  v7's analytic studio when it is off.


## Cycle 5 (Dec 20, device-free, after the owner's "Resume"; EMU unless marked)
Scope: integrated efficiency and frame stability while the owner's Benchmark v8 effects text is pending; crystal
rendering preserved (owner preliminary visual acceptance, Dec 20 10:12 UTC); no new preview, no owner asks.

### Leave-one-out cost (scripts/v8-cost.mjs, v8.1.0-exp.1 build, 7 interleaved rounds, % vs all eight on)
Prediction: not written before the run (recorded as a method miss; the remaining steps of this cycle wrote theirs first).

| Scene | no studio | no tone | no bloom | no plate | no flashes | no optics | no materials | no bounce | v7 |
|---|---|---|---|---|---|---|---|---|---|
| Crystal garden | -1 | -2 | +3 | +5 | +1 | 0 | -6 | -7 | -16 |
| Healing bridge | -2 | -4 | +5 | +4 | +5 | +2 | -2 | -9 | -8 |
| Selection pressure | -5 | +5 | +4 | -3 | 0 | 0 | +5 | -9 | -8 |

- Bounce light is most of what the eight cost together on the two busy scenes (removing it brings them to v7 level);
  materials 6% at most; the other six are within the run-to-run band (about +-5% here). This supports the two extra
  configurations already in Benchmark v8 effects (no materials, no bounce) as the right ones to read on the phone.

### Bounce light early exit (tried, taken back out)
- Change: skip the bounce fetches where coverage is 0 or the matter's own footprint is >= 0.9 (term exactly 0 there).
- Prediction (written before the cost run): saves 2-4% on crystal garden, <= 2% on the busy scenes.
- Result: bounce share after 13/6/6% vs 7/9/9% before (separate runs, within noise): no measurable saving. MISSED.
  Likely cause: in SIMD execution an early exit only saves work when a whole group of pixels agrees, and plate pixels
  near matter rarely do. DOT-003 ("do nothing" allowed): removed, the bounce code is as in v8.1.0-exp.1.

### Run-to-run differences with all eight on (found and fixed for materials)
- Found: the same build rendering the same frozen frame twice gave 30-1144 differing channel values per frame with all
  eight on (0 of 11 frames identical); with all off it was exact. Bisect by effect: Material models (hundreds),
  Crystal optics (3 pixels, 9-16 values). Bisect inside materials: brushed metal only; inside it, the specular
  anti-aliasing derivative.
- Cause: fwidth(N) taken inside per-material branches and after v7's empty-plate early return. GLSL ES 3.0 8.13.1:
  derivatives are undefined when some pixels of the 2x2 quad don't execute them; the emulator reads stale values
  there. On a GPU the same pixels can sparkle at metal borders and at the edge of matter.
- Prediction: hoisting the derivative into uniform control flow and skipping the widening in quads that straddle the
  matter edge makes Material models repeat exactly. Result: HELD in fire lattice and healing bridge (exact); crystal
  garden 20 values (max 7), all on one lane of the quad; not resolved further.
- Fix (metal only): g_dN8 = fwidth(N0) in main before any material branch; g_quad8 checks in uniform flow, before the
  early return, that the whole quad takes the full path; degenerate tangent and bent normal guarded against normalize(0).
- All eight on, same build twice: 16 of 24 frames identical (was 0 of 11); crystal garden 30-53 values and avalanche
  5-7 values still differ (crystal optics' own 3 pixels plus the metal lane above).
- Crystal rendering: crystal shader code unchanged (git diff touches only the metal block, two globals and one
  helper); studio + flashes + optics, old build vs new: 10-25 values per frame, the same as the crystal path's own
  run-to-run noise. All off vs v7 (253f831 build): 24 of 24 with 0 differing values (replicator soup Low: hash mismatch, 0 values differ, as before).
- Visual effect: none away from metal borders; at the borders the widening that was undefined is now absent.
- Method lesson: an exactness oracle for a configuration needs a same-build repeat control first; a cross-build
  difference smaller than the control is noise, not a regression (scripts/v8-xbuild.mjs FX=, S6=, EXPS=, QS=, POS=).


## Cycle 6 (Dec 20, device-free, after the owner's second "Resume"; EMU unless marked)
Target from cycle 5: Bounce light carries most of the combined cost. Technique: baked illumination / shared calculation
(owner's research list, Dec 20 06:38): the bounce term is view independent apart from the shadow factor, so it is
baked once per field or class change into a small texture and the plate reads it with one fetch.

### Predictions (written before measuring)
- P6a: bounce share of the all-eight frame drops from 7-9% to 4% or less (interleaved, bake forced every frame).
- P6b: image vs the cycle 5 build with all eight on: at most 4 levels; crystal configurations unchanged within the
  crystal path's own run-to-run noise.
- P6c: all off = v7, 24 of 24.

### Built
- BOUNCE8_BAKE_FS: class colour x coarse coverage x falloff under the matter's own footprint, the same expression as
  before, evaluated per texel of a grid-resolution texture (RGBA16F where float targets work, else RGBA8). One small
  pass after the uploads, only when the field or class textures changed (bake8Always test hook), skipped while
  shedding. Plate: one textureLod (explicit LOD, because plateColor also runs inside per-pixel branches).
- Resolution sweep (bounce only, High, max difference vs cycle 5): 1 texel per cell 10-12 levels (5% of values),
  2 per cell 5 levels, 4 per cell 2 levels (under 0.5% of values). Kept 4 per cell (128 x 176 grid -> 512 x 704,
  about 2.9 MB written per bake at half float).

### Results
- P6a HELD: bounce share with the bake every frame 2/2/0% (crystal garden / healing bridge / selection pressure),
  was 7/9/9% (cycle 5 leave-one-out) and 13/6/6% (cycle 5 early-exit run). All eight vs v7 in the same run:
  +11/+9/+10%.
- P6b HELD: healing bridge, fire lattice, selection pressure within 2 levels (selection pressure and replicator soup
  identical). Crystal garden and avalanche Low also show values up to 15-17 levels, but only as many over 2 levels
  as the same build shows against itself (crystal garden 13 vs 14, avalanche 3 vs 3; THR=2): those are the pixels
  that already vary run to run, not the bake.
  Crystal-only configurations do not include bounce, so their shader code is unchanged.
- P6c HELD: all off = v7 24 of 24 (replicator soup Low hash mismatch with 0 values differing, as before).
- Suites: unit 65/65, typecheck, WebKit 15/15, Chromium 31/31 (a first run had one button-tap timeout while the
  image checks loaded the machine; 31/31 alone).
- Device question: the bake trades per-pixel fetches for one small pass per field change. On a busy scene the field
  changes every frame, so the phone pays the pass every frame; emulation says that is cheaper, the iPhone has not
  measured it (Benchmark v8 effects at the next milestone).

## Cycle 8: lattice node and strut shapes (Dec 21)
Target: Aaron's v8.2.4 profile put microstructures + membrane at 17.2 ms (Bridge) and 15.8 ms (Fire Lattice) per frame.
- Measured (EMU, scripts/v8-micro.mjs): the membrane is small; the cost is the nanotech lattice. Bridge draws 944 nodes
  and 1622 struts at 100 triangles each (256k triangles, against 55k for the Light relief); Fire Lattice 3618 + 5569 at
  the 36-triangle low forms (330k).
- Found: hull() keyed each face plane by the raw cross product, so opposite parallel faces shared a group and were
  fanned together across the inside. A chamfered node, heater or strut was 100 triangles, only 6 of them on its
  surface; its area was 6.8x the true surface, and half the triangles were wound inward, so it could not be culled.
- Fix: microMeshes(true) keys planes by the outward normal: 44 triangles (chamfered), 12 (plain box), closed and wound
  outward, so back faces are culled (CULLABLE8). Used only while a v8 effect is on (renderer.micro8); the v7 meshes stay
  for all eight off. off7 'hull8' draws the v7 meshes with effects on, for comparison.
- Predictions (written before measuring) and results:
  - P8a fix is image-exact: MISSED. The old shapes show mostly their inside triangles; the true hulls differ in 0.6% of
    Bridge pixels by more than 8 levels (lattice detail only, crystals unaffected). Hence the v7 meshes are kept for
    all off, which is exact again.
  - P8b EMU lattice cost on Bridge falls by 40% or more: HELD. Frozen High frame, all eight on, Light, 5 rounds
    interleaved (artifacts/v8/cycle8/micro-emu.json): lattice cost Bridge ~900 -> ~0 ms (within noise of no lattice),
    Fire Lattice ~1590 -> ~220 ms; Avalanche ~260 -> ~200. Triangles Bridge 312k -> 168k.
  - P8c device saving on Bridge >= 6 ms and Fire Lattice >= 5 ms per frame: pending the owner's profile.
- Checks on v8.2.6-exp.1 candidate (EMU): all off = v7 24/24, unit 65/65, menu 11/11, benchmark+profile 9/9,
  Chromium 31/31, WebKit 15/15. Crystal Garden with all eight on vs v8.2.5: 12 values differ by at most 2 (the crystal
  path's known run-to-run noise), so the crystals are untouched. Close-up: artifacts/v8/cycle8/bridge-lattice-old-vs-fixed.png.
- Membrane: under 1 EMU frame-percent on Replicator Soup; Selection Pressure's earlier 40 ms reading is not credible
  (finding 33). Left alone this round.

## Cycle 9: the surface on living scenes (Dec 21), part 1: measure
Target: Replicator Soup and Selection Pressure, ~17 FPS on Light; device surface pass 43-45 ms at Fine.
- EMU (scripts/v8-surf.mjs, frozen High frame, Light): surface cost Replicator ~1.0 s vs Bridge ~0.85 s; builds that
  remove each part of the living-matter shading (cell pattern, plate seen through the body, organelles, wet coat, heat
  glow, dynamics, or all of it flat) move that cost by no more than run-to-run noise, although that shading covers ~10%
  of the frame's values. EMU cannot rank per-pixel shading cost here.
- Device reasoning (THEORY): Light saved 19 ms on Replicator Soup but 2.9 on Bridge with the same triangle count, which
  fits 2x2-quad overshading on small triangles multiplying an expensive per-pixel term that only living scenes have.
- v8.2.7-exp.1 candidate: Profile v8 frame now runs, all on Light: full frame, flat living (test-only flat shading of
  living matter), no cell pattern, flat plate (test-only bare plate), half res, no surface. renderer.dbg8 is a uniform in
  v8 builds only; default 0 gives the v8.2.6 image (Replicator identical; Crystal Garden 25 values <= 1, known noise).
- Predictions (written before the device run): P9a flat living saves >= 8 ms on Replicator Soup and Selection
  Pressure, <= 2 ms on Bridge/Fire/Avalanche; P9b no cell pattern saves >= 3 ms on Replicator/Selection; P9c flat
  plate saves <= 3 ms everywhere; P9d half res saves >= 10 ms on Replicator/Selection.
- Checks (EMU): all off = v7 24/24, unit 65/65, menu 11/11, benchmark+profile 9/9, Chromium 31/31, WebKit 15/15.

## Cycle 9 part 2: the cell pattern from a table (Dec 21)
- Device (v8.2.7 diagnostic profile, finding 39): on Selection Pressure the living-matter cell pattern alone cost
  >= 11.8 ms per frame. Each pixel ran a 3x3 cell search with two large-argument sine hashes per neighbour (18 sines).
- Change: the per-cell jitter is baked once per context into a small float table (CELL8_BAKE_FS, the same expression,
  RG32F where the context can render to 32-bit float, else RG16F; texture unit 11) and read with texelFetch. Compiled
  in (define CELL8) only while a v8 effect is on, so all off stays v7; off7 'cell8' restores the per-pixel sines.
- EMU: image identical to v8.2.7 with all eight on (Replicator Soup, Selection Pressure); all off = v7 24/24; unit
  65/65, menu 11/11, benchmark+profile 9/9, Chromium 31/31, WebKit 15/15.
- Prediction P9e (written before the device run): in the next profile, "no cell pattern" saves <= 3 ms on Selection
  Pressure (was >= 11.8), and Selection Pressure's full frame is >= 8 ms faster than on v8.2.7 within that run's
  columns (readable only below the 60 FPS cap). The profile keeps the v8.2.7 columns so the two runs compare directly.

## v8.2.9-exp.1: warm-up before measuring (Dec 21)
- Benchmark v8 effects and Profile v8 frame start each scene with one uncounted warm-up run of the first column
  (finding 41: the first run after a scene loads read slower). Drawing code unchanged (main.ts only).
- Checks (EMU): benchmark+profile 9/9 (warm-up seen, not counted), menu 11/11, unit 65/65, Chromium 31/31, coexist 13/13.
- Predictions for the owner's Benchmark v8 effects run (written before it): P10a v8 all >= v7 FPS on every scene
  (within 2 FPS where both sit at the 60 FPS cap); P10b wherever v7 reads below 55 FPS on Bridge, Fire Lattice,
  Replicator Soup or Selection Pressure, v8 all is >= 8 ms per frame faster; P10c Selection Pressure v8 all >= 55 FPS.

## Cycle 10: the milestone benchmark in normal use (Dec 22)
- Device reading (v8.2.9 profile): Crystal Garden's full frame is bimodal (its two runs ~30 and ~60 FPS, shown as
  45±15): its frame sits right at the 16.7 ms limit, so a run locks at 60 or 30. "Flat plate" (test-only) held it at a
  steady 60; Fire Lattice (54.8±4.7) is near the same edge. A row split of the plate (own light shader for empty rows)
  was checked and dropped: every grid row holds wall cells, so no mesh row is plate-only (EMU, all scenes).
- v8.2.10-exp.1: Benchmark v8 effects now runs v7 High | v8 High (fixed High, adaptive held off: cost) | v7 Auto | v8
  Auto (as in normal use: auto quality, busy-frame resolution drop and shedding armed from scratch each run) | v8 flat
  plate (test-only). It prints the quality each Auto run settled at; the session's own arming state is restored.
  Drawing code unchanged (main.ts only).
- Checks (EMU): benchmark+profile 9/9, menu 11/11, unit 65/65, Chromium 31/31.
- Predictions (written before the device run): P11a wherever v7 High < 55 FPS on Bridge, Fire Lattice, Replicator Soup
  or Selection Pressure, v8 High is >= 8 ms per frame faster; P11b v8 Auto >= v7 Auto - 2 FPS on every scene and
  >= 55 FPS on at least 5 of 6 scenes; P11c Crystal Garden v8 flat plate >= 55 FPS with spread <= 3.

## Cycle 11: Auto against fixed High, and Replicator Soup (Dec 22)
- KB applied: O1 (take one thing away at a time), O4 (emulated absolute times mean nothing), Q3 (wait for state), the
  v7 EBR lessons, finding 30 (half the frame does not scale with resolution on the phone).
- Predictions (written before measuring): P12a (MODEL) the ladder makes >= 2 changes inside the benchmark's 9 s Auto
  window: HELD. P12b (EMU) a step frame costs >= 3x a normal frame: MISSED (<= 1.2x). A no-gain stop was modelled and
  rejected (findings 47-48).
- Reread of the 18:14 run: the Auto-vs-High gap is mostly run-to-run phone state; only v7 Bridge shows a real gap
  (finding 49). Replicator Soup: bimodal across runs, same CPU per second in both states, not fed by catch-up ticks,
  and heavier later in the run (findings 50-51).
- v8.2.11-exp.1 (v8 effects on only; all off still draws and steps exactly as v7):
  - Auto's resolution steps draw into part of the level's buffers (as EBR does), so a step inside a level reallocates
    nothing (renderer.sub8; off7 'sub8' restores the old way). A fixed scale (benchmark half res) still resizes.
  - The ladder skips Medium 100% (same pixels as High 80%): High 80% -> Medium 90%, and Medium 90% climbs to High 80%.
    Resolution steps settle 150 ms and may follow after 1 s (was 500 ms and 2 s); level steps unchanged (off7 'ng8').
  - Benchmark v8 effects prints the Auto steps that fell inside each measured 6 s pass.
  - MODEL: the ladder reaches its level in about half the time (Bridge-like 11.4 s vs 20.3 s; pixel-bound 6.3 s vs 13.4).
- Checks (EMU): all off = v7 24/24, unit 65/65, menu 11/11, benchmark 9/9, step check 6/6 (new: canvas kept on a v8
  Auto step, v7 Auto still resizes, forced scale still resizes, v8 ladder skips Medium 100%, v7 ladder unchanged).
- Predictions for the next device Benchmark v8 effects run (written before it): P12c v8 Auto shows <= 1 step while
  measuring per pass on at least 5 of 6 scenes; P12d v8 Auto >= the slower of the two v8 High runs - 1 FPS on every
  scene; P12e Replicator Soup stays below 30 FPS in every Benchmark column (its slow state is not addressed yet).
- v7 proposal only (nothing touches /morph/): the same two ladder changes would apply to production v7's Auto.

- Dec 22 19:30 UTC: v8.2.11-exp.1 live at /morph/v8/ (gh-pages f2ade9f, worker c90c5a39505d) on the owner's "Publish it".
- Device result (OWNER run, v8.2.11-exp.1, Light, Dec 22 19:54 UTC; findings 52-54): the whole session ran about 35%
  slower than 18:14 on unchanged v7 code, so only same-run columns are compared. Predictions: P12c (<= 1 Auto step
  while measuring on 5 of 6 scenes) MISSED: 2-3 steps per pass on all six, ending at Medium 80% (the cycle 11 model had
  already shown 3 steps in the window). P12d (v8 Auto >= slower v8 High run - 1 FPS) HELD 6/6. P12e (Replicator Soup
  below 30 FPS in every column) HELD. v8 ahead of v7 in both modes except Crystal Garden Auto (bimodal v7 pair).

## Cycle 12: the benchmark waits for Auto to settle; update button (Dec 23)
- Owner: "Start cycle 12" (benchmark-only change as proposed) and "Needs an update to latest build button too".
- KB applied: Q3 (wait for state, not fixed time), Q6 (owner reports come from a measuring tool), O4, findings 49/52/54.
- Predictions (written before building): P13a (EMU) every Auto run reports a settle time and settled level; a pass that
  settles before the cap measures with 0 Auto steps; drawing unchanged. P13b (device) v8 Auto has 0 steps while
  measuring in both passes on >= 5 of 6 scenes. P13c (device) v8 Auto settles in <= 12 s on >= 5 of 6 scenes and its
  FPS is >= v8 High on every scene in the same run. P13d (device) v8 Auto settles faster than v7 Auto wherever v7
  takes >= 3 steps.
- v8.2.12-exp.1:
  - Benchmark v8 effects: each Auto run waits at least 3 s, then until Auto has kept one level for 3 s and judged it
    twice without a step (at most 20 s), then measures 6 s. The summary prints "settled after X s" per pass (time of the
    last step) or "not settled in 20 s". Quality controller: a read-only counter of windows that kept the level.
  - Menu > Run > "Update to latest build": checks this page's own service worker for a newer build, waits for it, and
    reloads into it (session autosaved and resumed); says "Already on the latest build" or, offline, that it could not
    check. Touches only the v8 page's worker and cache family (morph-v8-).
- Checks (EMU): all off = v7 24/24, unit 65/65, menu 11/11, benchmark 10/10 (new: settle reported; emulated frames never settle in 20 s, so the cap path is what runs), step 6/6, update 8/8 (new), Chromium 31/31, WebKit 15/15, coexist 13/13.

- Dec 23 ~05:06 UTC: v8.2.12-exp.1 live at /morph/v8/ (gh-pages 2215806, worker 3db2c8e9661b) on the owner's "Publish it".
- Device result (OWNER run on a cooled phone, v8.2.12-exp.1, Light, Dec 23 05:21 UTC; findings 55-57): averages v7 High
  30.1, v8 High 40.8, v7 Auto 53.5, v8 Auto 56.3; v8 Auto 60 FPS on five scenes, Replicator Soup 37.7.
  Predictions: P13a (settle time reported; a pass settled before the cap measures with no step) HELD for v8 on every
  pass; one v7 pass (Fire Lattice, settled at 10.6 s) took 1 step while measuring. P13b (v8 Auto 0 steps while measuring
  in both passes on >= 5 of 6) HELD 6/6. P13c MISSED as a whole: settle <= 12 s on both passes on only 3 of 6 scenes
  (Soup 15.1, Avalanche 13.5, Selection 15.1 s); its second part (v8 Auto >= v8 High FPS on every scene) HELD 6/6.
  P13d (v8 settles faster than v7 wherever v7 takes >= 3 steps) HELD on all five such scenes (v7 did not settle in 20 s
  on four, and took 10.6 s or more on Fire Lattice).

## Cycle 13: where Replicator Soup's frame goes (Dec 23)
- Owner: "Start cycle 13" (Replicator Soup only: a short Soup-only device profile, then fix the largest part in v8).
- KB applied: O1 (ablation), the v8.2.3 device attribution method (take one part away, mirrored repeats, read the
  frame interval), finding 30 (half the frame does not scale with resolution), findings 41-42 (warm-up), 44/52/55
  (compare only inside one run), 50-51 and 57 (Soup bimodal, heavier later, 37.7 FPS at Low 80%).
- Predictions (written before building): P14a (device) "no cache redraw" saves >= 8 ms per frame at fixed High;
  P14b (device) "half res" reads <= 40 FPS (>= 25 ms does not scale with resolution); P14c (device) "no sim, no cache"
  saves >= 3 ms more than "no cache redraw" (simulation and uploads); P14d (EMU) the profile runs five columns twice
  with a warm-up and restores the session.
- v8.2.13-exp.1: Menu > Run > "Profile Replicator Soup" (about 2 minutes): full frame | no cache redraw | no sim, no
  cache | half res | no surface, all eight effects, fixed High, Light, mirrored twice after a warm-up. Drawing unchanged.
- EMU: the profile runs and restores the session (P14d held). Emulated split (relative only, per-pixel bound): no
  cache -13%, half res -53%, no surface -66%; the membrane's breathing redraws Soup's cache tiles even when paused
  (finding 58), which is why the sim column also holds the cache.
- Checks (EMU): all off = v7 24/24, unit 65/65, menu 11/11, benchmark 11/11, step 6/6, Chromium 31/31, WebKit 15/15,
  coexist 13/13.

- Dec 23 ~06:42 UTC: v8.2.13-exp.1 live at /morph/v8/ (gh-pages d7a0ddd, worker b0750fc5810c) on the owner's "Publish it".
- Device result (OWNER run, v8.2.13-exp.1, Dec 23 06:43 UTC; findings 59-60): full frame 46.1±14.0 (runs ~60 and ~32),
  no cache redraw 45.1±15.0, no sim and no cache 41.4±0.7, half res 58.3±1.5, no surface 59.8±0.1. P14a (cache
  >= 8 ms) MISSED (-0.5 ms); P14b (>= 25 ms resolution-independent) MISSED (half res held ~58); P14c (sim >= 3 ms)
  MISSED (-2.5 ms); P14d (EMU) HELD. Soup sits at the 60 Hz edge; surface pixel work tips it, not the cache or the sim.
  The Benchmark's deep slow state (13-20 FPS) was not reproduced in this profile.
- Part 2 (owner: "Option 1"): v8.2.14-exp.1 adds four surface-part columns to Profile Replicator Soup: flat living,
  no cell pattern, flat plate (test-only shading) and no membrane (membrane layer skipped). Run about 3 minutes.
  Drawing unchanged. Predictions (written before building): P15a at least one of the four holds Soup at >= 57 FPS with
  spread <= 2; P15b flat living saves the most of the four; P15c no membrane saves <= 2 ms; P15d flat plate saves
  <= 2 ms. Checks (EMU): all off = v7 24/24, unit 65/65, menu 11/11, benchmark 11/11, step 6/6, Chromium 31/31,
  WebKit 15/15, coexist 13/13.
- Dec 23 ~07:26 UTC: v8.2.14-exp.1 live at /morph/v8/ (gh-pages 040eea7, worker c64f9788c72d) on the owner's "Publish it".
- Device result part 2 (OWNER run, v8.2.14-exp.1, Dec 23 07:28 UTC; findings 61-62): full frame 60.0±0.0, so no
  column could show a saving; four columns (no cache redraw, no sim and no cache, half res, no cell pattern) had one
  run lock at about 30, half res included. P15a held trivially; P15b untestable; P15c and P15d held. Conclusion: Soup
  at fixed High sits just under the 60 Hz edge in a fresh session; its 60/30 flips are chance lock-in, not one costly
  part, and frame-interval ablation cannot rank costs below the cap on this phone. No Soup fix is indicated.

## Cycle 14: 30-minute sustained run (Dec 23)
- Owner: "Start the 30-min run" (Soup closed: no single part identifiable, findings 61-62). Roadmap acceptance target:
  stable 30-minute intensive workload, no Safari termination, no unacceptable thermal degradation.
- Predictions (written before building): P16a (device) the run completes 30 minutes with no reload, Safari termination
  or graphics context loss; P16b (device) average v8 Auto FPS in round 5 is within 10% of round 1; P16c (device)
  Auto's level in round 5 is at most one step below round 1 on >= 4 of 6 scenes; P16d (EMU) a short run produces the
  report, saves progress each scene, and a reload mid-run shows it as not finished.
- v8.2.15-exp.1: Menu > Run > "Sustained run (30 min)": v8 as in normal use (effects and mesh as set, Auto running the
  whole time across scenes, resolution drop and shedding armed, sim 1x), each scene 1 minute, six scenes, five rounds;
  per scene-minute FPS, p95, CPU ms, Auto's level, Auto steps, sustained-load hold, hidden time; screen wake lock;
  context-loss count; progress saved to the device after every scene-minute; "Last sustained run" shows the last run,
  complete or as far as it got. Drawing unchanged.
- Checks (EMU): sustain check 6/6 (new; P16d held), unit 65/65, menu 11/11, benchmark 11/11, step 6/6, Chromium 31/31,
  WebKit 15/15, coexist 13/13. All off = v7: 23/24 by first capture; the one mismatch (Replicator Soup Low) rechecked
  to 0 differing channels, and a targeted rerun matched (also seen once between two v8 builds on Soup Ultra), so it is a
  capture flake; renderer code is unchanged since v8.2.14 (only the app menu and run code changed).
- Dec 23 ~08:34 UTC: v8.2.15-exp.1 live at /morph/v8/ (gh-pages 6fa2ae2, worker 86c72fa45aed) on the owner's "Publish it".
- Device result (OWNER run, v8.2.15-exp.1, Dec 23 08:37 UTC; findings 63-64; phone plugged in and charging, per the owner): completed 30.1
  minutes, screen awake, no context loss; round averages 59.2/59.3/59.7/59.1/59.3 FPS (+0.2% last against first);
  Auto 82 steps, end-of-minute levels swinging between High and Low on the same scene; three sustained-load holds.
  P16a (completes, no reload or context loss) HELD; P16b (round 5 within 10% of round 1) HELD (+0.2%); P16c (round 5
  at most one level below round 1 on >= 4 of 6) HELD 5/6 (Bridge High 80% -> Low), but round 1 already ended at Low on
  four scenes, so P16c says little about heat.

## Cycle 15: Auto across scene changes (Dec 23)
- Owner: "Start cycle 15" (v8 only: Auto starts each scene fresh; model first, then one device run).
- Predictions (written before modelling): P17a (MODEL) fresh-start Auto makes >= 30% fewer steps and ends more
  scene-minutes at High; P17b (EMU) all off = v7 unchanged and v7 Auto's ladder unchanged; P17c (device) <= 50 Auto steps
  in 30 minutes, round averages >= 58 FPS; P17d (device) no heat hold on a scene's first minute.
- Model (finding 65): P17a MISSED. Full fresh start: 41 -> 81 steps (no heat), 55 -> 127 (heat), High minutes 3 -> 4.
  Lite (restart only the heat rule and lift its hold; keep the retry limits): same steps and levels, 4 -> 0 heat holds.
  With heat the model falls to Low like the phone did, so the sustained run's Low levels look like a real response.
- v8.2.16-exp.1 (branch only, not published): the lite version (quality.sceneChanged, called on a scene change while a
  v8 effect is on; off7 'fresh8' restores the old way). P17b: step check 7/7 (new S7: heat hold lifted on a v8 scene
  change, unchanged with all off), unit 65/65, benchmark 11/11, sustain 6/6.
- Closed Dec 23 09:29 on the owner's "Option 1": v8.2.16-exp.1 stays unpublished on branch v8 and ships with the next
  meaningful change. P17c/P17d not run. /morph/v8/ stays v8.2.15-exp.1; /morph/ stays v7.0.4-exp.2.

## Final qualification (Dec 23, owner directive 09:40 "Conditional GO", production HOLD)
- Release candidate v8.2.15-rc.1 on branch release/v8.2.15-rc (f2875ec): v8.2.15-exp.1 (frozen on
  release/v8.2.15-exp.1 at 5ded482) plus the settings migration at /morph/ (findings 66) and Menu > Run > Touch test
  (finding 67). Rendering, Auto and simulation are the tested build's code; v8.2.16-exp.1 not included.
- EMU: see artifacts/v8/rc1/RESULTS.md on the release branch (all checks pass except the Soup profile check, which the
  tested build fails identically on today's slow emulator); local promote + rollback rehearsal 13/13.
- One iPhone session prepared: docs/v8/IPHONE-SESSION-rc.1.md on the release branch (offline, touch test, 30 minutes on
  battery; P18a-d written before the session). Publishing rc.1 to /morph/v8/ waits for the owner's yes.
- Archives: MORPH/archives/morph-v8.2.15-rc.1-web.zip and -root-web.zip, each with .sha256.

## v8 closed (Dec 24 2026)
- 11:35 UTC v8.2.15-rc.2 promoted to /morph/ on the owner's "Promote v8" (gh-pages 6b0de32, sw morph-main-0a8d045eb18a;
  code frozen on release/v8.2.15-rc.2 = b27af7a). 11:39 OWNER: "Menu shows rc.2" on /morph/.
- Acceptance on the phone: 30-minute battery run (59.0-59.8 FPS per round, ~3% battery, 0 context losses), offline on both
  addresses, touch matter p50 72 ms / corrected p95 99 ms (19 of 20 under 100), visual p95 66 ms, no pinch dabs.
- Rollback: revert 6b0de32 (v7.0.4-exp.2), then da351fa (v6). Deferred: v8.2.16-exp.1 (experimental). Known: touch-test
  p95 label prints the largest tap (report text only; fix in the next build). v9 phase 1 waits for the owner's go-ahead.
