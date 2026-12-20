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
