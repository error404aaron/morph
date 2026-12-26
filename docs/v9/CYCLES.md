# MORPH v9 cycles

Labels: OWNER device (iPhone 16e, owner-reported) · EMU emulation (SwiftShader, relative only) · MODEL calculated · THEORY reasoned.
Owner authorization: "Start 9.1" (Dec 24 2026 11:40 UTC), under the "v8 Closure and v9 Development Directive" (11:24 UTC).
Phase 2 (anything that changes the simulation) is on HOLD. Build first, publish second.

## 9.1 Sky and atmosphere (cycle 1, Dec 24)

Base: release/v8.2.15-rc (code = production v8.2.15-rc.2, b27af7a). Branch v9.
The v8.2.16-exp.1 lighter Auto change (branch v8) is deferred and not in v9.
The engineering knowledge base in the harness channel could not be opened from this build thread (no cross-channel read
tool here); lessons below come from the copies in this channel: MORPH/v7-closure/V7-LESSONS.md, MORPH/v8/V8-FINDINGS.md
(1-76) and the v9 kickoff plan section 3.

### Composition facts that shape the sky (MODEL, from camera3d.ts)
- The plate is a vertical slab (world Y up, the simulation's gravity is -Y) seen from the front. At zoom 1 the camera looks
  11.5 degrees down with a 34 degree field of view, so the horizon sits behind the top of the plate: the strip above the
  plate shows sky from 0 to about +5.5 degrees, the area below it shows ground from about -17 to -28 degrees.
- Zooming in tilts the camera further down (macro view), so zoomed views show no sky at all. The app has no orbit control.
- The Mirror plate and metals reflect what is behind the viewer: horizon and ground. So most of what a sky changes on
  screen is in reflections and ambient light, not in the backdrop.

### Lessons applied and predictions (written before measuring)
| Lesson (source) | Applied as | Prediction |
|---|---|---|
| Bake, don't compute per pixel (v8 1, 17, 39) | sky baked into a 128 px RGBM cube only when look or key light changes; backdrop = 1 fetch + sun-disc test; sky-lit part bakes into the existing v8 reflection cube | P21a (EMU): one sky bake at start, none per frame after |
| All-off exactness gate (v7 4; v8 2, 8) | every v9 line behind V9_* defines; with fx9 = 0 no v9 code is compiled | P21b (EMU): fx9 = 0 gives the v8.2.15-rc.2 image, 24/24 frozen frames, with v8 all-on and all-off |
| Triangles are the iPhone's cost (v8 30, 32) | sky adds no geometry | P21c (EMU): draw calls and triangles unchanged with the sky on |
| Bake keeps per-frame cost flat (v8 1, 17) | as above | P21d (EMU): backdrop-only sky costs at most 2% of a frozen High frame; sky-lit at most 3% |
| Sub-60 costs are invisible to frame-interval ablation (v8 62) | no device performance claim for 9.1 alone | P21e (THEORY): the sky's device cost is below what the phone can show; it is measured with 9.2 in one consolidated session |
| One cache family and settings name space per address (v7 6; v8 66) | preview /morph/v9/, cache morph-v9-, settings morph.v9p.* | P21f (EMU): coexistence with /morph/ and /morph/v8/ installed passes |
| Motion qualification for anything that moves (v8 11, 12) | the sky is static for a given light; nothing animates | P21g (EMU): two frames of a still scene are identical with the sky on |
| Touch: environment must not add input latency (owner, Dec 24) | no input path touched | P21h (EMU): touch check passes as on rc.2 |
| Percentile method defect (v8 73) | touch test text uses nearest-rank percentiles | P21i (unit): 20 taps -> p95 is the 19th value |
| Benchmarks compare like with like (v8 23, 41) | v7/v8 benchmark columns run with v9 off | P21j: v8 benchmark text unchanged apart from the version |

### Prototypes (EMU, identical frozen frames: seed 1, 600 ticks, paused, particles off, High, default view and zoom 3)
| Direction | What it is | EMU cost vs v8 all-on (crystal / bridge / selection) | Look |
|---|---|---|---|
| A Backdrop sky (fx9 1, Clear afternoon) | sky behind the plate only | +0 / +3 / +1% | pale blue strip above the plate, bright hazy land below; studio reflections unchanged, so matter and backdrop disagree |
| B Sky-lit (fx9 3, Clear afternoon) | A + the sky replaces the studio surroundings in reflections and ambient light | +1 / +2 / +3% | metals and the plate turn cooler and lighter; the bright land below draws the eye |
| C Sky-lit, Deep atmosphere (fx9 3, look 1) | B with a darker high-altitude sky: deep blue fading to a violet-warm band, dark land | +1 / +1 / +6% | keeps v8's contrast and glints; a dusk-coloured strip above the plate, warmer metal reflections |
Costs: median of 7 interleaved rounds (scripts/v9-cost.mjs); SwiftShader noise is about +-7% (v8), so all three are within
noise. Zoomed views show no sky in any direction (camera tilts down); there only reflections change. Frames:
artifacts/v9/sky-directions-9.1.jpg (copy MORPH/v9/proto-9.1/).
Pick (this build): C as the default look, Clear afternoon selectable in the Menu; the sky-lit part has its own switch
("Sky lights the scene"), so direction A is the sky with that switch off. Owner's choice of default is asked with the
preview.

### Build v9.1.0-exp.1 (branch v9)
- src/engine/sky9.ts (sky model, looks, bake); renderer: fx9 mask, s9 strengths, skyLook, sky cube bake on change, backdrop
  pass and reflection-cube variant behind V9_* defines; app Menu "v9 environment": Sky and atmosphere (switch, 0-150%),
  Sky lights the scene (switch), look (Clear afternoon / Deep atmosphere). Defaults: on, 100%, Deep atmosphere.
- Settings at /morph/v9/: morph.v9p.* (v8 preview settings untouched); cache family morph-v9-.
- Benchmarks (v7/v8 effects, profiles) run with the sky off, so their columns stay comparable with v8 runs.
- Touch test text: nearest-rank percentiles (v8 finding 73); per-tap times unchanged.
- Adaptive quality: the sky's per-frame cost is one cube fetch on uncovered pixels and nothing on covered ones (the
  reflection cube is baked on change), so there is nothing for Auto to shed yet; shedding rules for environment layers
  come with the layers that cost per frame (9.2 terrain, 9.3 weather) and are tuned in 9.5.

### Results against predictions (EMU)
- P21a HELD: one sky bake at start, none over 60 running frames (sky check S1).
- P21b HELD: all v9 effects off = v8.2.15-rc.2 image, 24/24 frozen frames with v8 effects all off (replicator soup Low:
  hash mismatch with 0 values differing, as in every v8 run). With v8 all eight on: 18/24 identical, crystal garden
  15-29 values (max 12) and avalanche 6-11 values (max 10), the same scenes and size as v8's own same-build repeat noise
  (v8 CYCLES "Run-to-run differences"); a same-build control is in artifacts/v9/xbuild-control.json.
- P21c HELD: draw calls and triangles unchanged with the sky on (S2).
- P21d PARTLY: backdrop 0-3%, sky-lit 1-6%; above the 2% / 3% predicted in two of six cells but inside SwiftShader noise.
  Not a device claim.
- P21e open: device cost to be read in the consolidated session with 9.2.
- P21f HELD: coexistence 14/14 (with /morph/ v8 production, /morph/v8/, /morph/v7/ installed; offline on all four;
  v8 preview settings kept).
- P21g HELD: still scene draws the same frame twice with the sky on (control with the sky off also exact) (S3).
- P21h HELD: touch check 7/7.
- P21i HELD: unit test (20 taps: p95 = 19th value).
- P21j HELD by construction: benchmarks force fx9 = 0 and restore it.
- Other suites: unit 69/69, menu 11/11, Chromium 31/31, WebKit 15/15 (a first WebKit run beside an exactness run went
  12/15 on timeouts; alone it passed 15/15).

### Published (Dec 24 15:16 UTC)
- Owner: "Publish with Deep" (15:14 UTC). gh-pages 10204ce adds v9/ only (build of 63f662b, sw morph-v9-9bd4970958f2,
  Deep atmosphere default). Deployment success. Live check in the cloud browser: /morph/v9/sw.js = 9bd4970958f2,
  /morph/v9/ opens the app with the v9 environment section in the Menu (the cloud browser draws with Classic, so the
  sky itself was not seen live); /morph/sw.js still morph-main-0a8d045eb18a (v8.2.15-rc.2). Rollback of the preview:
  revert 10204ce.

## 9.2 Terrain backdrop (cycle 2, Dec 24)

Started after the 9.1 publish ("Publish with Deep", 15:14 UTC), under the same directive. Base: branch v9 1cd5890.

### Design (from the 9.1 view facts)
- The strip above the plate shows 0 to +5.5 degrees, so ridgelines that rise a few degrees above the horizon show there.
- The area below the plate looks 17-28 degrees down, so a valley floor far below fills it (ground plane 1000 units under
  the plate, about 1.1-2 km away along those rays).
- Both are procedural and baked once per context (lesson: bake, don't compute per pixel): a 2048 x 1 ridge profile
  (three layers) and a 512 x 512 tiling, mipmapped ground (ridged height, slopes, colour variation). The backdrop reads
  one texel of each; the sky cube and the v8 reflection cube take the terrain in, so reflections show it.
- Adaptive quality: while early busy resolution is engaged (v7.0.4 EBR, armed only after the phone misses busy
  frames), the terrain detail is skipped and the sky cube, which holds the terrain at its own resolution, stands in.
- Menu: Terrain (switch, 0-100%), Valley floor (switch). Both need the sky; the sky switch turns all parts on or off.

### Predictions (written after the first prototype frames, before the cost and exactness runs)
| Lesson (source) | Prediction |
|---|---|
| Bake once (v8 1, 17) | P22a (EMU): terrain textures baked once per context; detail shed while EBR is engaged |
| Exactness gate (v7 4; v8 2, 8) | P22b (EMU): terrain off = the 9.1 image; all v9 off = v8.2.15-rc.2 image 24/24 |
| Environment cost budget (kickoff plan P20b) | P22c (EMU): sky + terrain at most 5% of a frozen High frame over v8 |
| Derivatives in uniform flow (v8 cycle 8) | P22d (EMU): textureGrad with derivatives taken before the branch gives no run-to-run differences in terrain pixels |
| One address, settings carried (v8 66) | P22e (EMU): a phone on 9.1 at /morph/v9/ moves to 9.2 with its sky settings kept and the terrain added |
| Device cost below the 60 cap (v8 62) | P20c (device, kickoff plan): terrain under 1 ms per frame, judged in the consolidated session |

### Prototypes and cost (EMU, frozen High frames, 7 interleaved rounds)
| Direction | crystal / bridge / selection vs v8 all-on |
|---|---|
| 9.1 sky (Deep, sky-lit) | +4 / +2 / +1% |
| R Ridgelines only | +5 / +6 / +4% |
| RG Ridgelines + valley floor | +4 / +2 / 0% |
First RG draft (ground and ridges evaluated on every uncovered pixel) cost +12 / +6 / +2%; branching per pixel with
derivatives taken first brought it to the figures above. SwiftShader noise is about +-7%.
Frames: artifacts/v9/terrain-directions-9.2.jpg (copy MORPH/v9/proto-9.2/). Pick: RG (ridgelines and valley floor) on by
default, valley floor switchable.

### Results against predictions (EMU)
- P22a HELD: terrain textures baked once; terrain detail off while EBR is engaged and back on after (sky check S5).
- P22b HELD: terrain off = 9.1 image, 12/12 frozen frames with the sky backdrop only (v8 effects off; replicator soup
  Low: hash mismatch with 0 values differing); with v8 all-on and the sky lit, 4/6 identical, crystal garden 17 values
  (max 3) and avalanche 4 values (max 2), inside v8's same-build noise. All v9 off = v8.2.15-rc.2 image 24/24.
- P22c HELD: sky + terrain +0 to +4% over v8 all-on (ridgelines only +4 to +6%), within noise. Not a device claim.
- P22d HELD: a still healing bridge frame with the terrain on draws identically twice (sky check S3, with the sky-off
  control also exact).
- P22e HELD: upgrade check 4/4: a 9.1 phone at /morph/v9/ (sky 80%, Clear afternoon) moves to 9.2 with one morph-v9-
  cache, keeps its sky settings and gets the terrain at full strength.
- Final build (v9.2.0-exp.1 with the v9 environment benchmark): unit 69/69, sky 5/5, touch 7/7, coexistence 14/14,
  upgrade 4/4, v9 benchmark check 4/4, Chromium 31/31, WebKit 15/15, menu 11/11 (the surface-mesh step needed longer
  waits in the emulator: the bigger backdrop shader compiles between those frames; the check's waits went from 1.5 s
  to 4 s; with 1.5 s it read the mesh before the new frame was drawn).

### Phone session (next, owner's step)
Menu > Run > Benchmark v9 environment (new): v8 High, v9 High, v9 no terrain, v8 Auto, v9 Auto, mirrored repeats, one
warm-up per scene. Sheet: docs/v9/IPHONE-SESSION-9.2.md (copy MORPH/v9/IPHONE-SESSION-9.2.md). Decides P20c, P20d, P21e.

### Published (Dec 24 17:50 UTC)
- Owner: "Publish it" (17:49 UTC). gh-pages b9dac89 replaces v9/ only (archived build of a5d153b, identical to
  archives/morph-v9.2.0-exp.1-web.zip; sw morph-v9-85d9e1ac4945). Deployment success. Live check in the cloud browser:
  /morph/v9/sw.js = 85d9e1ac4945; /morph/v9/ opens with Terrain, Valley floor and Benchmark v9 environment in the Menu;
  /morph/sw.js still morph-main-0a8d045eb18a. Preview rollback: revert b9dac89 (back to v9.1.0-exp.1).

## 9.3 Terrain variety and weather (cycle 3, Dec 24)

Owner: "Variety of terrain should be the next development cycle. Weather too." (17:55 UTC). Visual only; phase 2 HOLD.
Base: branch v9 faa70d4 (v9.2.0-exp.1, live on /morph/v9/ while the owner's phone session runs).

### What changed
- Landscapes (Menu, under Terrain): Highlands (9.2's land, unchanged), Alpine (sharp ridged peaks with snow caps, snow
  on high ground), Dunes (wind-aligned sand crests, low rolling ridges), Mesas (terraced red uplands, flat-topped
  ridges). Each is a set of bake parameters and colour multipliers of the sky look's ground colour; changing landscape
  rebakes the two terrain textures and the sky and reflection cubes once.
- Weather (Menu): Off / Rain / Snow, intensity 5-100%, wind 0-100%. Instanced quads whose positions are a pure function
  of index and clock (no buffers, no per-frame CPU work), in a frustum volume from 0.15x to 3x the plate distance,
  depth-tested (behind matter and the plate they are hidden), no depth writes. Rain: up to 1400 thin additive streaks;
  snow: up to 900 soft flakes. Wind leans and drifts them. Count halves while early busy resolution is engaged (shed
  first). Weather compiles into its own program only: switching it never recompiles the scene shaders. Default Off.

### Predictions (written after the first frames, before exactness and suites)
- P23a (EMU): Highlands with weather off = the 9.2 image; all v9 off = v8.2.15-rc.2 image 24/24.
- P23b (EMU): landscapes cost the same as 9.2 per frame (bake only on change).
- P23c (EMU): weather counts follow intensity, halve under EBR, are 0 when off; a frozen frame repeats exactly.
- P23d (device, later): rain at 60% intensity costs under 1 ms per frame on the phone.

### Cost (EMU, frozen High frames, 7 rounds, % over v8 all-on; noise about +-7%)
| Scene | 9.2 | Rain 80% | Snow 80% | Alpine |
|---|---|---|---|---|
| Crystal garden | -3 | -2 | -3 | -4 |
| Healing bridge | +2 | +13 | +5 | +8 |
| Selection pressure | +7 | +8 | +7 | +5 |
Rain is the one visible cost here (+11% over 9.2 in healing bridge, where many streaks overlap the plate); SwiftShader
blends in software, so this overstates a GPU's cost. Not a device claim.

Frames: artifacts/v9/landscapes-weather-9.3.jpg (copy MORPH/v9/proto-9.3/).

### Results against predictions (EMU)
- P23a HELD: all v9 off = v8.2.15-rc.2 image 24/24; Highlands, weather off = 9.2 image 12/12 (on the build before the
  dunes and weather-define changes) and 6/6 on the final build.
- P23b HELD within noise: Alpine -4 / +8 / +5% vs v8, 9.2 -3 / +2 / +7%.
- P23c HELD: weather check 4/4 (counts 0 / 1400 / 900 / 700 at half intensity; 700 under EBR; frozen rain and snow
  frames repeat exactly, with the no-weather control exact too; the clock moves the drops).
- P23d open: device cost of rain, for the next phone session.
- Method finding: with weather bits in the shared shader defines, every weather switch rebuilt every scene program and
  invalidated the surface cache (a visible hitch on a phone, and frame-to-frame differences in the check); weather now
  has its own program and switches without a rebuild.
- Final build suites: unit 69/69, menu 11/11, touch 7/7, sky 5/5, weather 4/4, coexistence 14/14, upgrade 9.2 -> 9.3
  4/4 (settings kept; landscape Highlands, weather Off), benchmark 4/4, Chromium 31/31, WebKit 15/15.

## 9.3 terrain rework (cycle 3b, Dec 24, owner's terrain specification 19:07 UTC)

v9.3.0-exp.1 was held (not published). The owner's assessment: distinguishable textures, but no pronounced geological
silhouettes, depth or scale. This rework targets geometry first, then procedural materials, atmospheric perspective and
lighting consistency. Weather stays an independent layer. Visual only; phase 2 stays on HOLD.

### Causes found (EMU, frames)
- The portrait view sees about 16 degrees of horizon. The 9.2 ridge profile (2048 texels, about 14 hills per full turn)
  put under one hill in view, at about 9 px per texel, so silhouettes were flat or striped.
- The sky cube (128 px) holds the land too, so the backdrop showed a dark halo above sharp silhouettes.
- The terrain bake used a sin() hash, which gives different values on different GPUs (the landscape on the phone would
  not match the frames).

### What changed
- Ridge profile 4096 x 2 (row 0 four layer heights, row 1 their slopes found in float), repeated 8 times round the horizon;
  whole-number feature counts per layer; each layer's phase chosen offline so the fixed view frames a full feature on the
  near layer with a dip that shows the ranges behind.
- Per-type geometry: Highlands rounded uneven hills; Alpine two ridged octaves for peaks plus small jagged detail; Dunes
  long windward rise and short slip face; Mesas flat tops, abrupt faces, scree at the foot, a higher tier on some buttes.
- Materials: only the nearest covering layer is shaded; rock noise on rotated axes plus erosion runnels; strata on mesa
  faces; gentle upper slopes take the high palette colour (grass, ice, bright sand); Alpine snow above an elevation that
  wanders and runs down gullies.
- Atmospheric perspective: haze by layer (0.7, 0.5, 0.28, 0.08 far to near) and valley mist.
- With terrain detail on, the sky just above the land comes from the sky function (no halo); the cube still serves
  reflections and the shed path.
- Integer (PCG) hash in the terrain bake: the same landscape on every GPU. Valley floors therefore differ from 9.2.
- Vista framing option (camera, default off = unchanged view): plate drawn at 72% and lowered, same pitch, so picking
  maps the same way; shows the horizon and the land on both sides.

### Predictions (written before the trimmed cost run; the untrimmed first run measured +6 to +16%)
- P23r-a: all v9 off = v8 exactly (24/24 exactness).
- P23r-b: vista 0 = the current view exactly.
- P23r-c: EMU cost of any landscape within +8% of v8 all-on on all three scenes.
- P23r-d: vista costs less than the current view on EMU (fewer plate pixels).

### Cost (EMU, frozen High frames, 7 rounds, % over v8 all-on; noise about +-7%; build r7, trimmed to two noise reads)
| scene | Highlands | Alpine | Dunes | Mesas | Alpine vista vs v8 current view | v8 vista vs v8 current view |
|---|---|---|---|---|---|---|
| crystal garden | +6 | +5 | +11 | +6 | -15 | -26 |
| healing bridge | +10 | +8 | +10 | +13 | -6 | -19 |
| selection pressure | +9 | +3 | +3 | +5 | -14 | -18 |
Untrimmed first run (r6): +6 to +16%. 9.3 first try for comparison: -4 to +8%. artifacts/v9/cost-9.3-rework*.json.

### Results against predictions (EMU)
- P23r-a held: all v9 off = v8, 24/24 (artifacts/v9/xbuild-rework-fx0.json). With all eight v8 effects on, three scenes
  identical, Replicator Soup pixel-identical (0 channels differ), Crystal Garden (22 channels, max 1) and Avalanche
  (5 channels, max 2) within the same-build control noise (xbuild-control.json: up to 27 channels, max 10).
- P23r-b held: vista 0 is part of the exact comparison above (default view unchanged).
- P23r-c missed: 6 of 12 cells over +8% (worst +13%, Mesas on Healing Bridge). Theory: the ridge band's noise and the
  analytic sky run on every backdrop pixel, including those behind the plate. Device cost unknown until the 9.2 phone
  session; EMU is CPU-bound and is not device evidence.
- P23r-d held: vista is 6 to 15% cheaper than v8's current view with Alpine on (smaller plate, fewer plate pixels).

### Round 2 (Dec 25, owner's "Resume"; fixes suggested in the main channel)
- Alpine: slate grey and cool blue palette; grey (not brown) land bounce for every landscape, so palettes keep their colours.
- Heights cut so near peaks fit today's view (strip above the plate shows up to about +5.5 degrees): Highlands 1.0,
  Alpine 0.95, Dunes 0.7, Mesas 1.0.
- Vista: ridges stand on the horizon (the band drawn below it left a hard line); ridge feet and far ground meet in the
  same mist colour; ground haze three times longer.
- Each landscape has its own air: haze hue at the look's horizon brightness, also tinting the low sky (Highlands
  blue-grey mist, Alpine thin cold blue air, Dunes golden dust, Mesas rust dust).

Predictions (written before the round 2 cost run):
- P23r-e: cost within 3 points of round 1 per cell (+3 to +13%; the changes add only a few arithmetic operations).
- P23r-f: all v9 off = v8, 24/24.

Cost, round 2 (v9.3.0-exp.2 build, EMU, 7 rounds, % over v8 all-on; the container ran slower than in round 1 and unit
tests overlapped the first scene; noise about +-7%):
| scene | Highlands | Alpine | Dunes | Mesas | Alpine vista vs v8 current view | v8 vista vs v8 current view |
|---|---|---|---|---|---|---|
| crystal garden | +4 | +7 | 0 | +6 | -20 | -19 |
| healing bridge | +8 | +2 | +1 | +4 | -9 | -25 |
| selection pressure | +7 | +9 | +9 | +12 | -16 | -22 |
- P23r-e missed as worded: 7 of 12 cells moved more than 3 points from round 1 (in both directions, -11 to +7). The
  range is the same as round 1 (0 to +12% against +3 to +13%), so the swings read as EMU noise; no cost added or saved is
  claimed. artifacts/v9/cost-9.3-exp2.json.

Results, round 2 (v9.3.0-exp.2, sw morph-v9-fab433146abe, EMU):
- P23r-f held: all v9 off = v8. 23/24 identical on the first frame; Replicator Soup Low differed on the first frame and
  matched on re-render (0 channels differ), the known run-to-run behaviour (artifacts/v9/xbuild-exp2-fx0.json).
- Unit 69/69, menu 11/11, touch 7/7, sky 5/5, weather 4/4, benchmark 4/4, coexist 14/14, Chromium 31/31, upgrade from
  9.2 4/4 (first upgrade run used 9.1 settings by mistake, 3/4; rerun with 9.2 settings 4/4).
- WebKit not verified: its page process crashed on load in this container on Dec 25, also with the 9.3.0-exp.1 build that
  passed 15/15 on Dec 24, so the crash is in the test environment, not in the build (inference from that control).
- Archive MORPH/archives/morph-v9.3.0-exp.2-web.zip (+ .sha256, verified).

### Round 3 (Dec 25, coordinator's frame check before any publish ask)
- Two exp.2 sheets were blank: the sheet tool built cells only from the last run's shots.json, and per-scene runs had
  overwritten it. The captures were fine; no result used the sheets (exactness and cost use their own scripts). Tool
  fixed (reads earlier runs' files, fails on a missing frame) and kept in the repo as scripts/v9-sheet.py.
- Measured today's view (elevation probe in v9-shot.mjs, same in all six scenes): top row +2.94 degrees, plate top row
  about -0.42 degrees. So ridges are drawn at 48% height in today's view (tallest near summit about 2.2 degrees, sky
  above) and full height in the wider view (top row +5.85 degrees).
- Wider view is now a menu switch (v9 environment > Wider view), off by default, saved with the v9 settings; benchmarks
  run with today's view so their columns stay comparable.
- Vista: ridge-foot mist depth varies along the range and per layer, and is exactly the far-ground colour at the horizon.

Predictions (written before the round 3 cost run and checks):
- P23r-g: cost no higher than round 2 in any cell beyond noise: every cell at or below +12% over v8.
- P23r-h: all v9 off = v8 (24/24, allowing the known first-frame run-to-run case).

Results, round 3 (v9.3.0-exp.3, sw morph-v9-941e13c0dd0e, EMU):
- P23r-h held: all v9 off = v8, 24/24 identical (artifacts/v9/xbuild-exp3-fx0.json).
- Unit 69/69, menu 11/11, touch 7/7, sky 5/5, weather 4/4, benchmark 4/4, coexist 14/14, Chromium 31/31, upgrade from
  9.2 4/4 (first run lost the quotes of its settings string in the shell, rerun 4/4), WebKit 15/15.
- WebKit: with a fresh browser profile the page process no longer crashed (the exp.1 control then ran 12/15 under a
  leftover test server). A leftover preview server from the crashed runs kept port 4173 open, which failed the
  offline check; stopped, then 15/15.
- Today's view checked in all six scenes (Alpine and Mesas): summits and plateau tops below the top edge with sky above.
- Archive MORPH/archives/morph-v9.3.0-exp.3-web.zip (+ .sha256 verified); exp.2 archive kept and re-verified.
- Cost first run (7 rounds): -10% to +29% over v8, with per-config min-max spreads of about +-30% on a machine running
  about twice as slow as round 1; not usable for the prediction. artifacts/v9/cost-9.3-exp3.json.
- Cost repeat (11 rounds): crystal garden -4/+6/+4/+4, healing bridge +12/+5/+21/-2, selection pressure +8/-7/-5/+14
  (Highlands/Alpine/Dunes/Mesas). The same configs changed sign between the two runs (e.g. Mesas on selection pressure
  -10 then +14), so EMU noise today is about +-15%. P23r-g inconclusive: no reliable EMU cost reading on Dec 25; the
  owner's device benchmark decides. The wider view stayed cheaper than v8's current view in the first run (-9 to -24%
  in 2 of 3 scenes, +1% in selection pressure). artifacts/v9/cost-9.3-exp3-repeat.json.

### Published (Dec 26 01:50 UTC, owner's "Publish it" 01:37)
- /morph/v9/ = v9.3.0-exp.3: gh-pages 01c1138 (v9/ only, 4 files; build matched the archived zip). Checked live in the
  cloud browser: /morph/v9/sw.js VERSION 941e13c0dd0e, page shows the v9.3 menu (Wider view, four landscapes);
  /morph/sw.js still 0a8d045eb18a (v8.2.15-rc.2). Back to 9.2: revert 01c1138 on gh-pages (restores v9.2.0-exp.1).
- Phone session: docs/v9/IPHONE-SESSION-9.3.md (replaces the 9.2 session).

## 9.4 Procedural vegetation and decorative objects (Dec 26, owner's Uninterrupted Development Directive)

Visual only (nothing grows; growth is gated simulation work). Shapes after the branching-plant drawings in
Prusinkiewicz and Lindenmayer, The Algorithmic Beauty of Plants (own simplified version: curved blades), noise hash
after Inigo Quilez's articles; no third-party code or assets.

### What changed
- Vegetation (new switch + density slider, on by default): instanced grass tufts, heather/flowers/dry stems and boulders
  on the valley floor, chosen per landscape (Highlands grass and heather; Alpine cushions and many boulders, none above
  the snow line; Dunes sparse dry grass in troughs; Mesas desert shrubs and red boulders). Where things grow follows the
  ground texture (height, slope). Lit and hazed with the terrain's own sun, ambient and distance haze. Wind slider sways
  blades. Stateless: positions from a world-fixed grid over the floor the camera sees (CPU finds the footprint per
  frame); the floor is beyond the camera's far plane, so card depth is squeezed into the last sliver before it, ordered by
  distance, and the plate hides what stands behind it. Up to 6000 cards, 3000 while early busy resolution sheds.
- Settings: g (density) saved with the v9 settings; older settings get vegetation added on.

### Predictions (written before the cost run and checks)
- P24a: all v9 off = v8 (24/24).
- P24b: vegetation costs at most +8% over 9.3's image (same build, vegetation off) in today's view on EMU, Highlands.
- P24c: in the wider view vegetation costs more than in today's view (more floor visible), still under +15%.
- P24d: no plant or rock shows in front of the plate or matter (depth squeeze works) in any frame.

### Cost (EMU, frozen High frames, 9 interleaved rounds; % of the vegetation-off image on the same build, Highlands)
| scene | exp.1 today's view | exp.2 today's view | exp.2 wider view |
|---|---|---|---|
| crystal garden | +25 | +11 | +9 |
| healing bridge | +16 | +7 | +16 |
| selection pressure | +11 | +8 | +3 |
exp.2 skips cards wholly behind the plate in the vertex shader and draws 7 to 10 blades per tuft (was 9 to 13).
artifacts/v9/cost-v94.json (exp.1), cost-v94e2.json (exp.2).

### Results against predictions (EMU)
- P24a held: all v9 off = v8, 24/24 on exp.1 (xbuild-v94-fx0.json) and 6/6 High on exp.2 (xbuild-v94e2-fx0.json).
- P24b missed: exp.1 cost +11 to +25% over 9.3's image against at most +8%; exp.2 +7 to +11% (one of three within).
- P24c partly held: the wider view costs +3 to +16%, under +15% in two of three scenes; not always more than today's.
- P24d held: no plant or rock in front of the plate or matter in any of the 24 frames.
- Checks (exp.1): menu 11/11, touch 7/7, sky 5/5, weather 4/4, upgrade 9.3 -> 9.4 4/4, coexist 14/14, Chromium 31/31,
  unit 69/69; benchmark check 2/4 because the script expected 9.3's default parts (27); script now takes the build's
  default; exp.2 4/4 with 155. exp.2 caught a shader name clash (cards failed to compile) that the type check cannot see:
  the cost run's page error found it.
- Finding (EMU, reasoning from GPU behaviour): alpha-tested cards (discard) behind an opaque object still run their
  fragment shader, because discard stops early depth rejection; culling them per instance against the occluder's screen
  rectangle in the vertex shader removed about half of the vegetation's cost.
## 9.5 Weather-dependent lighting, clouds and atmospheric integration (Dec 26)

### What changed
- Clouds (new switch + cover slider, on by default at 35%): a cloud deck of fractal value noise (after Inigo Quilez's
  articles on noise and fbm; own code) drawn in the analytic sky near the horizon, where both views look. They crowd and
  thin toward the horizon, fade into its haze, take the sun on their edges, darken where thick, and drift with the wind
  slider. Compiled in only when on (V9_CLOUDS); the sky cube bakes them too (reflections), without drift.
- Weather-dependent light: with Rain or Snow on, the sky greys and darkens, the sun on the land dims (up to 60%), the
  haze thickens and cloud cover rises, all scaled by weather intensity (snow 70% of rain). Weather off gives the look
  exactly as before. Matter's key light is unchanged (the environment only).
- The analytic sky band is used with clouds on even when terrain is off.

### Predictions (written before the cost run and checks)
- P25a: all v9 off = v8 (24/24).
- P25b: with clouds off and weather off, 9.5 draws 9.4's image exactly (same frames, 9.4 build vs 9.5 build).
- P25c: clouds cost at most +3% over 9.4 on EMU (only the strip near the horizon runs the noise).
- P25d: rain with storm light costs no more than rain alone did in 9.3 (+5 to +13%), i.e. the storm light is free
  (uniforms only).

### Cost (EMU, SwiftShader, 9 interleaved rounds, frozen High frame, % over v8; artifacts/v9/cost-v95.json)
| scene | 9.4 all on | 9.5 all on (clouds) | 9.4 + rain | 9.5 + rain (storm light) |
|---|---|---|---|---|
| Crystal Garden | +14% | +19% | +18% | +20% |
| Healing Bridge | +14% | +18% | +19% | +20% |
| Selection Pressure | +15% | +20% | +20% | +18% |

### Results (EMU unless marked)
- P25a held: all v9 off = v8, 24/24 (artifacts/v9/xbuild-v95-fx0.json).
- P25b held within one level: clouds and weather off, 9.4 build vs 9.5 build at High with all eight v8 effects: 4 of 6
  scenes identical; Crystal Garden 15 and Avalanche 6 colour channels differ by 1 level out of 5.3 million (rounding in
  the reworked sky uniforms; not visible). artifacts/v9/xbuild-v95-vs-v94-fx155.json.
- P25c missed: clouds cost +4 to +5 points over 9.4, not at most +3. The noise runs on every pixel of the horizon strip,
  including the part the ridges cover (fixed in 9.9: the sky is skipped where land covers it).
- P25d held: storm light with rain costs -2 to +2 points over 9.4 rain; rain itself +4 to +5 points.
- Checks: menu 11/11, touch 7/7, sky 5/5, weather 4/4, bench 4/4 (default 411), upgrade from 9.3 exp.3 4/4,
  coexistence with /morph/ and offline 14/14, Chromium 31/31, unit 69/69.
- Frames (both views, 3 scenes, 4 landscapes) opened: clouds sit as banks above the ridges; rain greys and darkens sky
  and land; nothing missing or broken.
- Finding (EMU): an analytic sky term evaluated before the terrain test is paid on pixels the terrain then covers;
  test coverage first (one texture read) and skip the sky there.
## 9.6 Volcanic, tundra, grassland, canyon and lunar terrain (Dec 26)

### What changed
- Five landscapes added (nine in all), each with its own ridge geometry, valley floor, palette, air and vegetation set:
  - Volcanic: stratovolcano cones with concave flanks and crater notches over a lava plain; valley floor of cooled basalt
    cells with lava glowing in the seams (cellular noise), brighter in the low flows; dark basalt boulders; smoky air.
  - Tundra: low rolling ground; frost polygons (patterned ground) with snow patches; moss and lichen cushions, frost-heaved
    stones; cold pale air.
  - Grasslands: broad gentle swells; open plain with tall wind-swept grass and yellow flowers; soft blue air.
  - Canyons: a high level rim cut by deep gorges with a bench before each; benches and a winding river channel on the
    floor; shrubs and fallen boulders; warm dusty air.
  - Lunar: worn rounded hills and crater rims; regolith with craters at two scales; rocks only; no air: near-black sky,
    no haze, crisp far ridges.
- Each new ridge set framed for today's view like the first four (phases scored offline, rk2.py in the cycle notes).
- Landscape buttons wrap onto two rows in the menu.

### Predictions (written before the cost run and checks)
- P26a: all v9 off = v8 (24/24).
- P26b: Highlands, Dunes and Mesas draw exactly as in 9.5 (9.5 build vs 9.6 build, all v9 parts on); Alpine changes
  because haze now scales the ridges' atmospheric perspective (its thin air keeps far ridges crisper).
- P26c: each new landscape costs within 4 points of Highlands on EMU (same shader paths; lava and craters are baked).

### Cost (EMU, 9 interleaved rounds, frozen High frame, all v9 parts on (411), % over v8; artifacts/v9/cost-v96.json)
| scene | Highlands | Volcanic | Tundra | Grasslands | Canyons | Lunar |
|---|---|---|---|---|---|---|
| Crystal Garden | +18% | +9% | +13% | +16% | +5% | +7% |
| Healing Bridge | +22% | +22% | +17% | +26% | +23% | +20% |
| Selection Pressure | +13% | +14% | +12% | +16% | +12% | +21% |

### Results (EMU unless marked)
- P26a held: all v9 off = v8 (24 of 24 colour-identical; one Replicator Soup Low frame was flagged by its hash with 0
  channels differing on the byte compare: a harness oddity, not a pixel difference). artifacts/v9/xbuild-v96-fx0.json.
- P26b not tested: no 9.5-vs-9.6 frame compare was run (later builds were compared with their predecessor instead,
  see 9.8 and 9.9).
- P26c partly held: 10 of 15 cells within 4 points of Highlands; the rest are cheaper (Crystal Garden: Volcanic -9,
  Canyons -13, Lunar -11, Tundra -5; sparser vegetation) except Lunar on Selection Pressure +8. The spread between
  scenes (Highlands +13 to +22) is as large as the prediction's band, so EMU cannot rank landscapes more finely.
- Checks: menu 11/11, touch 7/7, sky 5/5, weather 4/4, bench 4/4 (411), upgrade from 9.3 exp.3 4/4, coexistence with
  /morph/ and offline 14/14, Chromium 31/31, unit 69/69.
- Frames: 5 landscapes x 2 views x 3 scenes, all opened (MORPH/v9/proto-9.6): lava in seams, frost polygons, grass
  plain, canyon rim and river benches, lunar craters and black sky; nothing missing or broken.

## 9.7 Terrain geometry, erosion patterns and geological stratification (Dec 26)

### What changed (all scenery; the simulation is untouched, nothing erodes over time)
- Strata: bedding planes on ridge faces are gently folded and broken by the rock noise, with thin partings between beds;
  contrast set per landscape (strong in Mesas and Canyons, faint in Alpine gneiss and Volcanic flows). Terraced beds on the
  valley floor follow the same contrast.
- Erosion on ridge faces: gullies cut down steep slopes (darker troughs in the runnel noise) and lighter talus aprons at
  the feet of steep faces. Amount per landscape (none for Dunes and Lunar).
- Geometry: foothills and aprons baked into the ridge profile, so a slope never falls below 90% of its local average and
  spreads at its foot (not Dunes or Mesas, whose feet are already shaped).
- Valley floor: a branching drainage pattern cut into Highlands, Alpine, Tundra and Grasslands ground.
- Technique credits: domain-warped noise contours after Inigo Quilez's articles on warping and fbm; own code.

### Predictions
- P27a: all v9 off = v8 (24/24).
- P27b: cost within 3 points of 9.6 on every scene (the new terms are a few ALU ops in shaders that already run; the apron
  bake runs once per landscape change).
- P27c: Dunes draws exactly as in 9.6 (no erosion, no strata, apron bake skipped).

### Cost (EMU, 9 interleaved rounds, all v9 parts on (411), % over v8; artifacts/v9/cost-v97.json)
| scene | Highlands | Alpine | Mesas | Canyons |
|---|---|---|---|---|
| Crystal Garden | +22% | +15% | +18% | +17% |
| Healing Bridge | +19% | +19% | +20% | +19% |
| Selection Pressure | +21% | +17% | +17% | +17% |

### Results (EMU unless marked)
- P27a held: all v9 off = v8, 24/24 (artifacts/v9/xbuild-v97-fx0.json).
- P27b inconclusive: the 9.6 and 9.7 builds can only be compared across runs (each against v8 in its own run).
  Highlands +18/+22/+13 in 9.6 against +22/+19/+21 in 9.7, Canyons +5/+23/+12 against +17/+19/+17: on average +3 to
  +4 points, single cells -4 to +12. The run-to-run spread is larger than the 3-point prediction, so this needs an
  in-run switch to settle (none was built, since strata and erosion are per-landscape values).
- P27c not tested (no Dunes frame compare between 9.6 and 9.7 was run).
- Checks (light set for this release): menu 11/11, bench 4/4, upgrade from 9.3 exp.3 4/4, unit 69/69. Touch, sky,
  weather, coexistence and Chromium end-to-end were run on 9.6 and are run again on 9.9.
- Frames: 5 landscapes x 2 views x 3 scenes, all opened (MORPH/v9/proto-9.7): folded strata in Mesas and Canyons, wider
  cone feet on Volcanic, gullies on Alpine faces, drainage lines on the Highlands floor; nothing missing or broken.
- Finding (EMU): per-landscape shading values cannot be ablated inside one run; give each new term a test switch so its
  cost is measured interleaved.

## 9.8 Environmental shadows and distance-based detail (Dec 26)

### What changed
- Shadows (own switch, FX9 bit 512, on by default):
  - Valley floor: a short march toward the sun through the baked ground height (7 samples, coarser mips further out);
    the ground is lit where its horizon toward the sun stays under the sun's elevation, with soft edges that widen away
    from the occluder. Height per texture unit matches the floor's lighting normal, so shadows agree with the shading.
  - Hollows: ground below its broad surroundings (a coarse mip) sees less sky and gets less ambient light.
  - Ridges: each layer shades itself where a higher stretch toward the sun's side rises above the sun's line.
  - Plants and rocks take the shadow of the ground they stand on (4 samples per card, not under load).
  - Not in the sky cube bake (reflections and the under-load fallback keep the 9.7 look).
- Distance detail (own switch, FX9 bit 1024, on by default):
  - Far valley floor: 3 shadow samples beyond half haze, none past 85% haze.
  - The two farthest ridge layers use one noise read instead of two and skip the ridge shadow.
  - Far plants draw four blades instead of seven to ten, slightly wider.
- Both switches off give exactly the 9.7 image; all v9 off gives v8.
- Technique credit: heightfield horizon soft shadows after Inigo Quilez's soft-shadow articles; own code.

### Predictions
- P28a: all v9 off = v8 (24/24); shadows and detail off = 9.7 (same scene, same build).
- P28b: shadows cost under 5 points over 9.7 on every scene (EMU, interleaved).
- P28c: distance detail saves at least 1 point with shadows on (EMU).

### Cost (EMU, 9 interleaved rounds, Highlands, % over v8; artifacts/v9/cost-v98.json)
| scene | both off (411) | shadows only | detail only | both on (1947) | both on, Wider view |
|---|---|---|---|---|---|
| Crystal Garden | +12% | +26% | +23% | +18% | +2% |
| Healing Bridge | +23% | +32% | +26% | +26% | +16% |
| Selection Pressure | +26% | +24% | +18% | +20% | -1% |
| mean | +20 | +27 | +22 | +21 | +6 |

### Results (EMU unless marked)
- P28a held: all v9 off = v8 (24 of 24 colour-identical; the same Replicator Soup Low hash oddity with 0 channels
  differing). Shadows and detail off = 9.7 image exactly (Highlands, both views; checked during the build).
- P28b missed for shadows alone: mean +7 points over both off (cells -2 to +14). With distance detail on, shadows cost
  about +1 point on the mean, which is the default.
- P28c held: with shadows on, distance detail saves 3 to 6 points per scene (mean 6). Detail alone reads +2 on the mean,
  within this run's noise (both-off cells range +12 to +26 between scenes).
- Wider view costs less than today's view here (smaller plate, but the probe frame is mostly sky and haze).
- Checks (light set): menu 11/11, bench 4/4 (default 1947), upgrade from 9.3 exp.3 4/4 (older settings gain shadows
  and detail), unit 69/69.
- Frames: 4 landscapes x 2 views x 3 scenes, all opened (MORPH/v9/proto-9.8): ridge valleys shaded on the side away
  from the sun, darker hollows and channels on the floor, plants in shade; nothing missing or broken.
- Finding (EMU): with a high sun, heightfield shadows on a gentle floor are subtle; most of the visible gain is on
  ridges and in hollows (ambient occlusion from one coarse mip is cheap and reads well).

## 9.9 Integrated rendering optimization (Dec 26)

### Where the time goes (EMU, from the 9.4 and 9.5 cost runs, % over v8 at High)
- Sky, atmosphere, terrain and valley floor (9.3): small; vegetation +7 to +11 points (9.4 exp.2); clouds +4 to +5
  points (9.5); rain +4 to +5 points. 9.8 shadows and distance detail: measured in this cycle's runs.

### What changed (the picture stays the same)
- Vegetation draws before the backdrop in the v7 order, so the backdrop's terrain shader is not run on pixels that plants
  and rocks cover (they are opaque and nearer, so the image is unchanged).
- With distance detail on, the analytic sky (and its clouds) is skipped on pixels the land covers: a one-texel coverage
  test by the same rules the terrain uses, before the sky is evaluated. Fixes the P25c miss.
- Test-only switches (off7 'veg9late', 'cov9') put each change back, so the saving is measured inside one interleaved run.
- Already in place and kept: under load the backdrop falls back to the sky cube (with land and clouds), vegetation halves
  its card count and drops its shadows.
- EMU exactness: 9.9 vs 9.8 at all v9 parts on, four landscapes, both views: identical except one colour channel by one
  level in one frame (Canyons, Wider view).
- Test-harness finding: the frame tool's first configuration's compile time changes the bridge's animated state in every
  later frame of that run; comparisons between builds now start with a warm-up configuration.

### Predictions
- P29a: all v9 off = v8 (24/24).
- P29b: vegetation before the backdrop saves at least 1 point with vegetation on (EMU, inside one run).
- P29c: the sky skip saves at least 2 points with clouds on (EMU, inside one run).
- P29d: 9.9 all on (shadows and detail on) costs no more than 9.5 all on did (+18 to +20 points over v8).

### Cost (EMU, 9 interleaved rounds, Highlands, % over v8; artifacts/v9/cost-v99.json)
| scene | 9.9 all on (1947) | plants after backdrop | no sky skip | both put back (9.8 order) | 9.5 settings (411) |
|---|---|---|---|---|---|
| Crystal Garden | +17% | +16% | +18% | +17% | +10% |
| Healing Bridge | +19% | +22% | +19% | +22% | +15% |
| Selection Pressure | +12% | +6% | +13% | +11% | +6% |

### Results (EMU unless marked)
- P29a held: all v9 off = v8, 24/24 (artifacts/v9/xbuild-v99-fx0.json).
- P29b missed on EMU: plants before the backdrop show no consistent saving (-6 to +3 points between scenes). SwiftShader
  is a software rasterizer, so whether depth rejection before shading pays here says little about the iPhone's GPU
  (THEORY: tile GPUs reject hidden pixels before shading, so the saving, if any, shows on the device).
- P29c missed: the sky skip saves 0 to 1 point (mean under 1), not 2. The horizon strip the land covers is small in
  this frame (most covered pixels were already outside the analytic band).
- P29d held: 9.9 with every v9 part on (+12 to +19, mean +16) costs less than 9.5 all on did (+18 to +20, mean +19),
  although it adds five landscapes, erosion, shadows and distance detail. Measured across runs, each against v8.
- Picture: 9.9 vs 9.8 at all parts on, four landscapes, both views: identical but one channel by one level (checked
  with a warm-up first, see the harness finding above).
- Checks (full set): menu 11/11, touch 7/7, sky 5/5, weather 4/4, bench 4/4 (1947), upgrade from 9.3 exp.3 4/4,
  coexistence with /morph/ and offline 14/14, Chromium 31/31, unit 69/69, WebKit 15/15 once its first-load wait is
  raised (13/15 with the usual 15 s wait: the first two checks time out).
- Frames: 9 landscapes x 2 views x 3 scenes, all 54 opened (MORPH/v9/proto-9.9); nothing missing or broken.
- WebKit first load (EMU, WebKitGTK on a software renderer, cold shader cache): 9.3 9 s, 9.5 9 s, 9.6 13 to 16 s,
  9.7 60 s, 9.8 55 s, 9.9 56 to 77 s; with the shader cache warm, 9.9 loads in 2 s. JavaScript-side compiles total under
  5 s and the terrain bake draw itself takes 60 ms, so the time goes to the software renderer building shader code on
  first use. 9.7's foothill bake (each ridge point worked out 60 times, all inlined) is the step that grew it. A
  three-pass rewrite of that bake drew the same in Chromium but loaded slower still in WebKit (over 9 minutes cold), so
  it was not kept (kept as a stash on the worktree, not committed).
- Risk for the phone session (THEORY): first load on iPhone after an update may be slower than 9.5's because Safari
  compiles the larger terrain shaders once; later loads use its shader cache. Measure on the device before deciding
  whether to split the bake shader.
- Finding (EMU): software-rendered WebKit builds shader code at first draw, so first-load time measures shader size;
  clear the shader cache (XDG cache folder) before timing, or the numbers are not comparable.

## 9.9 look fixes (v9.9.0-exp.2, Dec 26, thread "Build MORPH v10 rendering architecture")

The coordinator opened the 9.9 sheets and listed five faults. All five were real. Visual only; the simulation is untouched.

| Seen | Cause | Fix |
|---|---|---|
| Lunar: brown cloud bands | clouds were drawn whatever the landscape, and only 90% of the warm horizon colour was removed | no clouds without air; horizon and zenith go neutral and near black |
| Alpine: tallest peak cut flat | the profile rose above 1 and was clamped; its rounded top also sat in the framed view | profile scaled so no summit reaches 1 (max 0.95), stronger jagged detail near summits, near layer turned so a sharp summit is framed, landscape height raised to match |
| Grasslands: grass ends on a line | the card grid was rounded up to whole rows, then the count cut at 6000, which dropped the nearest rows | whole rows only (a few per cent over 6000), and rows just below the bottom edge added, since tall grass there reaches into the picture |
| Canyons and Mesas floors alike | Canyons used the mesas' plain with a river cut in, and near-equal colours | own floor: a level plateau cut by a winding gorge and side canyons with stepped, banded walls; paler buff and cream rock |
| Tundra and Grasslands: no land on the horizon in today's view | every ridge is drawn at 48% height in today's view to keep tall summits inside its strip; these low lands then stayed under the plate's edge | low landscapes keep 80 to 90% of their height there (also Lunar); decided on the frames: a low line of land shows |
Also fixed on the way: volcano craters had a bump where the notch should be.

### Cold first load in software WebKit
Same machine, fresh profile and shader cache, time to tick 30 (scripts/v9-webkit-cold.mjs, EMU, one or two runs each):
9.3 exp.3 9.3 s, 9.5 10.5 s, 9.9 exp.1 31.0 s, 9.9 exp.2 12.9 and 13.6 s.
- The ridge profile is now worked out in JavaScript (src/engine/ridge9.ts, about 10 ms per landscape in Node) with the same
  integer hash and uploaded as half float, instead of a shader that ran the profile sixty times per texel.
- The valley-floor bake is compiled for one landscape at a time (a constant in place of a uniform), not all nine at once.
- Ridges of Highlands, Dunes, Mesas, Tundra and Canyons keep their shapes (compared by eye with exp.1 in today's view).
- (The earlier record's 56 to 77 s came from a slower machine; only figures from one machine compare.)

### Exactness (EMU)
New frame tool scripts/v10-shot.mjs: the app's loop is stopped and the visual state settled with a fixed clock and a reset
visual random sequence, so v8-off frames repeat exactly between runs (the earlier tool compared animated states).
- v9 off, v8 effects off, against v8.2.15-rc.2: 24/24 frames identical (6 scenes, 4 qualities).
- v9 off, all eight v8 effects on: 8/24 identical, the rest 1 to 39 colour values of 1.3 to 5.3 million (max step 23), v8's
  known run-to-run noise in crystal edges.

### Suites on v9.9.0-exp.2 (EMU, run one after another with nothing beside them)
menu 11/11, touch 7/7, sky 5/5, weather 4/4, benchmark 4/4, Chromium 31/31, coexist 14/14, upgrade 9.3 to 9.9 4/4,
WebKit 15/15, unit 69/69. Two of these took a second run on the same build: the benchmark check had been started without its
expected-effects setting, and one Chromium step (a screenshot in the offline test) had run out of time. The second Chromium
run was stopped once that step had passed; the other 30 are from the first, full run.
Frames: nine landscapes, two views, three scenes = 54, all opened (MORPH/v9/proto-9.9-exp2).

### Cost of v9.9.0-exp.2 (EMU, measured on Dec 26 in the first v10 cost runs, all v10 parts off)
All v9 parts on against all off, still scenes, 390 x 844 at High, paired inside one run: +29% Crystal Garden, +16% Healing Bridge,
-5% Selection Pressure, mean about +13% (single readings wander by about 15% on this machine). exp.1 was +12 to +19%, so the look
fixes did not change the cost by more than the noise.
