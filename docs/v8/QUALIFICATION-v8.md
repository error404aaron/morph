# MORPH v8.0.0-exp.2 — qualification record (Dec 19 2026)

exp.2 (Dec 19 ~21:40 UTC, Aaron "Add crystal flashes"): fifth switch Crystal flashes (0-200%, default 100): colour
fringes of the studio through cut crystal plus sparse glints. Settings saved by exp.1 get it switched on at 100%.

Preview: https://error404aaron.github.io/morph/v8/ (own worker, cache family morph-v8-). /morph/ (v7.0.4-exp.2) unchanged.
Labels: EMU emulation (SwiftShader / WebKitGTK, relative only) · OWNER-DEVICE iPhone 16e, owner-reported.

## What v8.0.0-exp.2 is
v7.0.4-exp.2 plus five rendering effects, each with a switch and a strength slider (Menu > v8 rendering):
- Studio lighting (0-150%, default 100): HDR studio environment (key softbox, panelled overhead softbox, rim strip,
  cyclorama, floor bounce) baked once into a 128 px RGBM cube with one mip per roughness; multiple-scattering energy
  compensation; specular occlusion; lit backdrop.
- Tone and colour (0-100%, default 100): Khronos PBR Neutral tone map with a gentle contrast curve, blended with v7's ACES.
- Soft bloom (0-200%, default 100): smaller core, wider halo.
- Mirror plate (0-100%, default 70): a clear lacquer on the plate with a sharp reflection of the studio.
- Crystal flashes (0-200%, default 100): dispersion colour fringes and sparse glints on crystal (exp.2).
All five off compiles no v8 shader code: the image is v7's exactly. Settings persist (localStorage morph.v8.fx).
Benchmark (Menu > Run) now reports v7 High, v8 High and v8 Auto per scene. ?debug overlay kept; it names the effects.
Not included: wet coat, haze/light shafts (kept in code, off).

## Results (EMU)
- Exactness: all effects off vs the v7 candidate build, frozen frames, 6 scenes x 4 levels: 24/24 identical image and
  cache (scripts/v8-xbuild.mjs, artifacts/v8/xbuild.json).
- Unit 65/65 (2 new: no v8 code when all off). Chromium e2e 31/31 and WebKit e2e 15/15 (effects on by default).
- Menu check 8/8 (switches, sliders, persistence, context loss rebuilds the studio cube): artifacts/v8/menu-check.json.
- Coexistence 13/13 with /morph/, /morph/v7-ebr/, /morph/v7/, /morph/v6/ installed, online and offline: artifacts/v8/coexist-v8.json.
- Frame cost, frozen High frame, draw + readback median of 5 (noise about +-7%): v8 defaults vs v7 -3% to +6% across the six
  scenes (artifacts/v8/preview1/shots.json). Prototype history: first analytic studio was +15-29%; baking it fixed that.
- Frames: artifacts/v8/preview1 (v7 vs v8, six scenes); prototypes artifacts/v8/proto-r1.

## iPhone 16e checklist (owner, normal Safari)
1. Open /morph/v8/, wait for "Offline cache ready", reload once.
2. Look: compare a few scenes with Menu > v8 rendering switched all off (that is v7) and all on.
3. Sliders: move each; the change should show at once (studio strength takes a frame).
4. Menu > Run > Benchmark: send the text (v7 High vs v8 High vs v8 Auto per scene).
5. FPS bands (yours): 55-60 continue graphics, 45-54 minor optimisation, 30-44 engine optimisation, under 30 significant.
6. Offline: airplane mode, reopen /morph/v8/ and /morph/.

## v8.0.0-exp.3 (Dec 20 2026, Aaron's directive of 04:00 UTC)
Three new switches (Menu > v8 rendering), all on by default, each with a strength slider:
- Crystal optics (0-150%): clear absorbing stones, studio reflections in the facets, dispersed internal reflection,
  light scattering, facet anti-aliasing, no time-based twinkle.
- Material models (0-150%): brushed anisotropic metal with oxide colours when hot, organic subsurface light,
  nanotech thin-film colour with travelling actuation ripples.
- Bounce light (0-200%): coloured light from matter onto the plate.
Crystal flashes made stable (anti-aliased roughness). Details, predictions and results: docs/v8/CYCLES.md.

### Consolidated iPhone 16e milestone (owner, normal Safari) — one session covers exp.1 to exp.3
1. Open /morph/v8/, wait for "Offline cache ready", reload once.
2. Look: Crystal Garden zoomed on a stone, Healing Bridge, Fire Lattice, Replicator Soup; switch all eight off (= v7)
   and on. Note anything that flickers while the view is still or moving slowly.
3. Menu > Run > Benchmark with all on; send the text (v7 High vs v8 High vs v8 Auto per scene).
4. Only if any v8 High scene is under 55 FPS: switch Material models and Bounce light off and run Benchmark again.
5. Offline: airplane mode, reopen /morph/v8/ and /morph/.

### Owner result for v8.0.0-exp.3 (Dec 20 2026 06:38 UTC, OWNER-DEVICE, iPhone 16e)
- Aaron: "Scenes are consistent with v7 in regards to fps". No Benchmark text or per-scene figures were shared.
  v7 on the same phone was reported as 55-60 FPS mostly with occasional dips (about 40-49). So v8 with all eight
  effects is reported as no slower than v7; any scene-level dip below 55 is not identified.
- Aaron's disposition: "Ready for consolidated physical acceptance". v8 accepted for consolidated physical
  qualification; promotion to /morph/ needs his explicit yes (not given). /morph/ stays v7.0.4-exp.2.
- Default configuration decision (from this evidence): all eight effects on at their default strengths, as shipped
  in exp.3. Revisit only with per-scene device figures (next consolidated milestone).

## v8.1.0-exp.1 (Dec 20 2026, Aaron "Yes. Proceed with development")
Integrated efficiency milestone (docs/v8/MILESTONE-v8.1.md): per-feature Benchmark, armed shedding of Material models
and Bounce light on busy frames (only after missed frames), shared crystal path (optics + flashes), motion
qualification. The eight features and their defaults are unchanged; all off = v7.

### Consolidated iPhone 16e milestone (owner, one session)
1. Open /morph/v8/, wait for "Offline cache ready", reload once.
2. Menu > Run > Benchmark v8 effects; send the text (per scene: v7, v8 all, no materials, no bounce).
3. Glance at Crystal Garden (zoom on a stone and pan slowly) for anything that blinks rather than glints.
That run sets the per-scene default configuration from device figures; scenes under 55 FPS get targeted work.
- Dec 20 10:05 UTC, OWNER-DEVICE (iPhone 16e, v8.1.0-exp.1): Crystal Garden zoom-and-pan check: "Glints" (stones glint, no
  blinking reported). Confirms on device the motion qualification reading: the extra change in motion is
  scintillation, not flicker. Benchmark v8 effects text still pending.
- Dec 20 10:12 UTC, Aaron's visual qualification update: crystal rendering has preliminary visual acceptance
  (OWNER-observed glints); performance qualification pending. Directive: preserve the current crystal rendering (no
  corrective changes to visually successful effects); use the Benchmark v8 effects text to find bottlenecks and set the
  default configuration; keep fidelity while improving frame pacing and efficiency; no owner asks until a meaningful
  milestone. Formal visual and performance acceptance remain outstanding.
- Ready for his text: `node scripts/v8-bench-analyse.mjs <text>` classifies each scene by his FPS classes, gives the
  per-frame cost of Material models and Bounce light from the fps difference, and suggests a per-scene default.

## v8.2.0-exp.1 (Dec 20 2026, live at /morph/v8/ 19:07 UTC on the owner's "Publish it")
- Contents: cycle 5 (brushed-metal edge fix) and cycle 6 (baked bounce light); crystal rendering unchanged. See CYCLES.md.
- EMU: bounce light 0-2% of the all-eight frame (was 7-9%); image within 2 levels of v8.1; all off = v7 24/24.
- Checks: unit 65/65, Chromium 31/31, WebKit 15/15, menu 8/8, benchmark 6/6, coexist 13/13; gh-pages 2a9ea01, sw 4b5593b21b9d.
- Milestone (owner, one session): Menu > Run > Benchmark v8 effects with all eight on; copy the results text. If a
  scene reads under 55 FPS, retest it with Material models and Bounce light off. Analyse with
  `node scripts/v8-bench-analyse.mjs <text>`. Results are OWNER-DEVICE; nothing above is device-measured.
