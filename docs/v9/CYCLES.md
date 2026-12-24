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
