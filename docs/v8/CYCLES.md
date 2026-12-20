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
