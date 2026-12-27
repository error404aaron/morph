# MORPH v10 cycles

Labels: EMU emulation (software GPU, relative only) · MODEL calculated · THEORY reasoned · DEVICE owner's iPhone 16e ·
OWNER seen by the owner. **There is no phone figure for anything from 9.4 onward**, so every cost here is EMU.
Design: ARCHITECTURE.md. Baseline: v9.9.0-exp.2 with all v9 parts on.

## Predictions (written Dec 26 2026, 12:20 UTC, before any cost or exactness run)

Cost = change in frame time against the same build with all v10 parts off, same run, both views, High, EMU.

| | Prediction | How it is checked |
|---|---|---|
| P10.0 | All v10 off = v9.9.0-exp.2: identical frames with v8 effects off; within the known 2 to 40 values with them on | v10-shot + v10-diff, six scenes, four qualities |
| P10.1 | Physical materials: -2 to +4% (two texture reads of the ambient cube replaced by a polynomial; a few more multiplies on metal) | v10-cost |
| P10.2 | Fine shadows alone: +0 to +2% in a still scene, +5 to +12% in a scene where every tile changes (the emulator pays for the light pass fully) | v10-cost, still and all-dirty |
| P10.4 | Occlusion on top of 10.2: under +2% still, +4 to +10% all-dirty (same pass, more steps) | as above |
| P10.3 | Reflections: +6 to +15% (a march of up to 12 steps for every bare plate pixel near matter) | v10-cost |
| P10.6 | Refraction and coloured light: +2 to +6% in the crystal scene, 0 to +2% elsewhere | v10-cost |
| P10.5 | Light in the air: +4 to +9% (1/16 of the pixels, 10 steps with 4 shadow reads each) | v10-cost |
| P10.7 | Steady reflections: under +2%. Smooth edges: +3 to +6%. Edge step contrast down by a third or more; glint count unchanged | v10-cost, edge measure, glint count |
| P10.8 | Wide colour: under +1%; colours inside sRGB move by no more than 1/255 with widening at 0 | v10-cost, unit test |
| P10.9 | All on: +20 to +40%; with the shed list fully applied: under +8% | v10-cost |
| P10.9b (added 16:10, before the run) | Cold first load in WebKit on one machine: v10 with every part off at least 25% faster than v9.9.0-exp.2 (one shader set instead of two); all v10 parts on within 15% of exp.2 | v9-webkit-cold |
| Risk I expect to be wrong about | 10.3: the emulator charges fetches differently from a phone, so its share there may be half or double | phone session |

## Found by looking (Dec 26, all fixed before any release was archived)

| Seen | Cause | Fix |
|---|---|---|
| The first frame after switching a shadow part on showed flat matter, and a still scene kept it | making the light target unbound the framebuffer that the height cache was about to be drawn into, so the heights went to the screen | the target is made before the cache is bound |
| The air turned the whole plate grey | far too dense for a view straight down, where every ray crosses the full layer | a fifth of the density, unlit air almost black |
| Cloudy blotches on a bare plate (Healing Bridge) | uneven polish (10.1) and uneven air (10.5), each fair alone | polish is even, air is even |
| Orange grain on brass beads | a bead's grains mirrored themselves at a hair's distance, and the last frame's brass was tinted by brass again | hits closer than one cell fade out; reflected colour is partly neutral |
| Reflections of living matter were hollow outlines | seen from above, a body's side wall is a thin dark rim, and that rim is what the ray read | the ray reads a little further inside the body it struck |
| Coloured shadows of a stone in the wrong colours | at a stone's edge the cell's gene can belong to its neighbour | only cells well inside a stone colour the light |

## Exactness (EMU)
Six scenes, stopped loop, fixed clock.
- v10 off, v8 effects off, v9 on, against v9.9.0-exp.2: 12/12 identical (Medium and High).
- v10 off, v9 on, all v8 effects on: 3/12 identical, the rest 2 to 17 colour values of 3.4 to 5.3 million, largest step 5: the
  run-to-run noise of v8's crystal edges, known since v8.
- v9 and v10 off, v8 effects off, against v8.2.15-rc.2: 12/12 identical (Low and High).
**P10.0 held.**

## One wasted shader set at every start, since v4
Reading the start-up path for 10.9 showed that the engine built a complete set of shaders in its constructor (every effect off,
no cache), then a second set with the chosen effects at the first frame. The first set was never drawn. v10 builds one set,
after the effects are known, and starts all compiles before asking for any result, so a driver with several compiler threads
can use them. Switching a v10 part while running builds the new set behind the running picture.

## Releases
One code base, nine builds: each offers the parts up to its own number (`REL10`), so a fault found later is fixed in all of
them, and exactness and cost come from one build with in-run switches. Frames: MORPH/v10/frames.

### 10.1 Physically based materials (`Physical materials`)
Measured reflectances for steel, brass and copper; Fresnel that keeps a metal's hue at grazing angles; energy that rough metal
used to lose is given back; ambient light comes from the same sky, land and studio the reflections show, as nine numbers worked
out once per change; worn bright edges on walls; a water film on living matter. Seen: metals and plate share one light, the
plate is a little cooler, nothing jumps out. That is the intent.

### 10.2 Dynamic microstructure shadows (`Fine shadows`)
A light pass over the *finished* heights in the cache, only on tiles that changed. Struts, beads, crystal steps and the cells of
living matter now cast shadows of their own shape. Seen: crisper contact, every bead sits on the plate.

### 10.3 Screen-space reflections (`Reflections of matter`)
A mirror ray marched through the cached heights, its colour read from the last frame. Matter stands mirrored in the plate, beads
in each other. Reflections of things outside the picture fade out. First version cost +44 to +60% (EMU); the ray now takes as
many steps as its way over the plate needs, which from above is a cell or two.

### 10.4 Ambient occlusion (`Ambient occlusion`)
Same light pass as 10.2: how open the sky is at each point and in which direction. Creases and the feet of bodies darken, and
reflections that would look into a wall are dimmed.

### 10.5 Volumetric light (`Light in the air`)
Thin air over the plate at a sixteenth of the pixels, six steps, shadowed by the cache, warmed by heat. Subtle by design: from
above, a dense haze only greys the picture. The slider goes to 200%.

### 10.6 Crystal refraction and dispersion (`Crystal refraction`)
A bent ray leaves the stone through its side and lands on what really stands there, red and blue a little apart. Light that went
through a stone colours its shadow. Facets, fire and glints are v8's and stay as accepted; the sheet shows both side by side.

### 10.7 Temporal stability and edges (`Steady reflections`, `Smooth edges`)
While the view moves, each point of matter blends its light with what it showed a frame ago (the engine knows exactly where it
was). A still view is never touched, so nothing smears at rest. Edges: one read of four neighbours, a blend only along real steps.

### 10.8 Display P3 (`Wide colour`)
On a wide-colour screen the picture is handed over in Display P3 and strongly coloured light may leave the sRGB range, by its own
saturation. Everything else keeps its sRGB colour. The emulator's screen is not wide: the conversion is checked in a test, the
look is not verified until the phone session.

### 10.9 Adaptive pipeline
Auto now gives up v10's marched parts in two steps before it lowers the resolution, eased over a third of a second, and takes
them back last. No v10 part on: the v8 ladder, step for step (unit test). Switching a part compiles behind the running picture.
One shader set at start instead of two.

## Cost, predicted against actual (EMU)
Median of paired ratios inside one run, 390 x 844 image at High, still scenes, 5 to 9 rounds. The machine was noisy: v9 against
itself came out at -2 to +1% by median, but single readings wander by about 15%, so differences under 10% are not resolved.

| | Crystal Garden | Healing Bridge | Selection Pressure | Mean | Prediction |
|---|---|---|---|---|---|
| 10.1 materials | +1 | +7 | +20 | +9% | -2 to +4%: **missed** |
| 10.2 + 10.4 light pass, still | +8 | +8 to +28 | +28 | +15% | under 4%: **missed** |
| 10.3 reflections | +28 to +38 | +3 | +40 | +24% | +6 to +15%: **missed** (first version +60% in the garden) |
| 10.6 refraction, coloured shadow | +20 | +14 | +35 | +23% | +2 to +6% in crystals: **missed** |
| 10.5 air | +8 | +15 | +9 | +11% | +4 to +9%: missed slightly |
| 10.7 smooth edges | +9 | -1 | +15 | +8% | +3 to +6%: missed slightly |
| 10.7 steady reflections, still view | +4 | | | +4% | under 2%: not resolved |
| all v10 on | +60 | +41 | +26 | **+42%** | +20 to +40%: **missed slightly** |
| all on, shed parts at 0 | +28 | +30 | +10 | **+23%** | under 8%: **missed** |

What the misses teach:
- The parts add up to far more one by one (about +95%) than together (+42%): each carries the same fixed charge.
- Part of that charge is code that does not run. Reflections at strength 0 still cost +8%, refraction at 0 about as much as at 1
  (Crystal Garden). A uniform branch skips the reads, not the weight of a longer shader. (EMU; a phone GPU may differ.)
- Keeping the last frame is nearly free: the smoothing part alone, which only adds the second target, is +4%.
- In a still scene the light pass draws nothing (0 of its texels, checked), so its cost there is one more texture read a pixel.

v9.9.0-exp.2 against v8 in the same runs (its baseline, asked for by the coordinator): +29% Crystal Garden, +16% Healing Bridge,
-5% Selection Pressure, mean about +13%.

## First load (EMU, WebKit, cold profile, two runs each, seconds to tick 30)
v9.9.0-exp.2: 21.9 and 18.6. v10 with no part offered: 22.5 and 19.1. v10 with all parts: 20.6 and 21.5 (+4%).
**P10.9b: first half missed, second half held.** Leaving out the unused first set saved nothing here: that set is the small one,
and the driver only pays in full for shaders it draws with. It stays, because it is simpler and frees memory, but it is no
speed-up on this evidence. Lesson: the time went into the first *drawn* set, so only a smaller or staged set can shorten it.
(The same build took 13 s earlier today on this machine; only runs of one session compare.)

## Busy scene (every tile of the cache redrawn, Selection Pressure, EMU)
Fine shadows +20%, shadows and occlusion together +8% by median (readings overlap; the two share one pass), everything +47%.
P10.2 (+5 to +12%) not resolved, P10.4 (+4 to +10% on top) not resolved.

(The cost runs used the build before the last two look changes: the air lost its unevenness, which makes it cheaper, and the
mirror ray takes up to 60% more steps, which makes it dearer.)

## Motion, edges and glints (EMU, scripts/v10-motion.mjs, Crystal Garden, zoom 2, middle of the picture)
Flicker = what still differs between two frames of a gliding view after matching them; steps = steep brightness steps between
neighbours; glints = small bright peaks.

| | Flicker | Steps | Glints |
|---|---|---|---|
| v9 | 7.08 | 4415 | 435 |
| v10 without 10.7 | 7.80 | 4354 | 341 |
| + steady reflections | 5.48 (-30%) | 3812 | 286 |
| + smooth edges, first version | 7.49 | 2721 (-38%) | **77** |
| + smooth edges, fixed | 7.91 | 3268 (-25%) | 294 |
| all, fixed | 5.75 (-19% against v9) | 3001 | 249 |

**P10.7: missed on glints at first.** The first smooth edges (exp.1) wiped out three quarters of the glints, which the eye had not
caught on the sheets and the count did. A pixel brighter than everything around it is now left alone (exp.2). Steps then fall by a
quarter, not the predicted third. All of v10 still shows about 40% fewer small peaks than v9 in this window, most of them on the
brass grains; counted on a crystal alone (zoom 4) v10 has slightly more: 7,812 against v9's 7,169.
Side by side: frames/exp3-crystal-close-up.

## Suites on v10.9 (EMU)
v10.9.0-exp.1: menu 11/11, touch 7/7, sky 5/5, weather 4/4, benchmark 4/4, Chromium 31/31, WebKit 15/15, v10 app 12/12, v10 beside
production and v9 9/9, unit 80/80. Chromium and WebKit needed their fixed waits stretched three times: a software-drawn v10 frame
takes about a second here, and at the old waits 13 and 4 steps ran out of time. The weather check compares two still frames; it now
does so with v10 off, because parts that read the last frame settle over a few frames (tested on its own: nothing visible moves
after four frames). exp.2 changes one line of the composite; it was checked with
the v10 app (13/13, benchmark included) and site (9/9) checks, the motion measure and fresh crystal frames.

## Two faults from the coordinator's frame check (Dec 26, 10.3 to 10.6 exp.2, 10.7 to 10.9 exp.3)
| Seen | Cause | Fix |
|---|---|---|
| Round green spots in a crystal's shadow | the colour was read cell by cell, and a stone's cells have gaps between them | how much colour comes from small mips (one soft patch), which colour from the nearest stone cells |
| Smoky patches and a dark band on the bare plate (Bridge, Fire Lattice, Avalanche) | real in the build, not only on old sheets: with reflections on, the plate mirrored the *empty studio* about twice as strongly too | where the mirror ray meets no matter the plate keeps v9's own shading |

Evenness of the bare plate (Healing Bridge, brightness across the plate, 0 to 255): v9 71.0 to 76.4, exp.2 69.3 to 78.5, now 73.2 to
77.7. The earlier entry above that called the blotches fixed was only partly right.
Checked on 10.9.0-exp.3 (EMU): v10 off = v9.9.0-exp.2 12/12 and v9 and v10 off = v8.2.15-rc.2 12/12 (v8 effects off); v10 app
12/12 (without the benchmark), site 9/9; glints on a crystal 7,245 against v9's 7,169, in the wider window 249 as before; cost in
Crystal Garden: reflections +35%, refraction +12%, all +39% (before: +28 to +38, +20, +60; noise about 15%). The older Chromium and
WebKit suites were not repeated. Sheets: frames/exp3-*.jpg (24 scene frames and the crystal close-up, all opened).

## Findings for the knowledge base (EMU unless marked)
1. **A height-field world already owns a G-buffer.** Reflections, occlusion, shadows and refraction can march the cached heights in
   grid space, so none of them needs a depth texture or a full-screen pass. (Design, built and working.)
2. **Creating a render target inside a pass silently unbinds the target being drawn.** The pass then draws to the screen and the
   cache keeps old data until something changes. Make targets before binding, and test the first frame after every switch.
3. **A uniform branch skips the reads, not the weight.** Parts at strength 0 still cost +8 to +20% in the emulator. Shed by strength
   for smoothness, but leave parts out of the build when they are off for good.
4. **Reading "what is there" from a picture taken from above needs an offset into the body.** Side walls are a dark rim there.
5. **Steps by path length, not a fixed number,** cut the reflections' extra cost from about +60% to about +28 to +38% in the garden.
6. **Uneven polish and uneven air read as dirt** on a large bare surface seen from above, even when each is realistic.
7. **Dropping an unused shader set did not shorten a cold start** in WebKit: the time goes into the first set that draws.
8. **Sums of single-part costs overstate the whole** (+95% against +42%), because each part carries the same fixed charge.
9. **Count what must not change.** An anti-aliasing filter took three quarters of the glints without looking wrong on a sheet.
10. **A noisy machine needs paired medians and a control:** the same build against itself read -2 to +1% by median but up to +16% by
   fastest frame.

## For the phone session (nothing here has a phone figure)
Frame rate with v10 on and what Auto settles on; whether the reflections earn their cost; the wide-colour picture; cold first load;
steady reflections while dragging. Steps: MORPH/v10/IPHONE-SESSION-10.md.

## Cycle 10.10: steady Auto and cheaper frames (Dec 26 2026, after the owner's first phone words on exp.3)
OWNER, qualitative (21:00 and 21:03 UTC): frame rate needs work; in Auto the fidelity drops and the scene can look completely
different; stability means "uneven framerate and the scene switches it's fidelity"; other modes struggle to hold 30 FPS.

Found before any change (EMU, exp.3, scripts/v10-shot.mjs with `auto`, scripts/v10-ladder-sheet.py):
- The busy-frame saver (v7.0.4) arms after three missed frames and then works in every mode, fixed High included. Since v9.2 and
  v10.9 it also takes away the hills, moves and halves the plants, and drops material models, bounce light, reflections,
  refraction and air, all in one frame, and gives them back 45 calm frames later. That is the "different scene" and the switching.
- Low draws crystals as flat dark shapes (detail 0), without bloom or membrane.
- The v10 light pass reads about 42 texels for each of 443,000 cache texels whenever most tiles change. That does not shrink with
  resolution, so Auto's steps cannot win it back.
- In today's view the valley floor below the plate is mostly behind the tool bars (21% of the screen), drawn at full cost.
- Plant blades use up to 40 large-argument sines per fragment, the pattern O34 found slow on this phone.

Lessons applied: O34, O41, O44, O47, O49 (compile out, budget from the combined run), O11, O37, Q36 (pacing, not averages),
O39 (Auto trades image for rate), A7, Q8, Q44 to Q46 (frames looked at against their own spec), O4 (no phone figure from EMU).

Predictions (written before the build):
- P10.10a: every Auto step shows the same hills, plants, crystals and materials as High; mean difference from High at most 6/255
  at 80% and 10/255 at the floor (exp.3: 21 to 32).
- P10.10b: modelled on recorded frame times, Auto changes step at most 4 times in the first 10 s of a scene and at most once a
  minute after (exp.3's saver flips several times a minute).
- P10.10c: new High costs at least 20% less than exp.3 High on busy scenes in EMU, and at most 10% more than v9 High.
- P10.10d: v10 off stays the v9 image exactly. Crystal glints within 10% of exp.3 without its ray parts.

### Phone screenshots (OWNER, DEVICE, Dec 26 21:04 to 21:07) sorted by cause
Reproduced at Low 80% and High with v8.2.15, v9.9 and v10.9 looks in one build (EMU).
| Fault | Cause | Since |
|---|---|---|
| Crystals flat, dark green and navy | Low switches crystal light off (detail 0): parts switched off, not resolution | v5, so also in production |
| Walls white and navy | v8 Material models: each panel mirrors one patch of the studio; v9's sky deepens the blue; few pixels break the edges | v8, all levels |
| Mesh speckle, feed mosaic | low resolution over detail finer than a pixel (cache 2 texels a cell, pebbles without smaller copies) | v8 at Low |
| Gold bands beside walls and across the frame | bounce light: walls share feed's "metal" class, so steel glowed gold; past the board's edge the last texel was repeated | v8, all levels |
| Clipped names, jumping top row | status box grew with its text | v8 |
| Black strip under the page | installed iOS page 47 px short, exactly the status bar | since v1, iOS dependent |
The faded top row could not be reproduced here; the bars are less transparent now, which should help. Unverified until seen on the phone.

### What was built (10.10.0-exp.1, branch v10)
- Auto changes the number of pixels only (100, 90, 80, 70, 60, 50% of High), glides over about half a second, starts a scene where it
  settled last time, goes down after four bad windows, up only after 15 s clean (then 30, 60...), never back to a step that failed.
  The busy-frame saver is out. "Even 30" exists only as a menu choice (owner 21:08: "No, keep 60").
- Low, Medium and High draw the same materials, light and scenery; they differ in pixels and shadow steps.
- Ray parts (reflections of matter, crystal refraction, steady reflections) off until chosen, and then compiled in.
- Same picture, less work: pebble table for 18 sines per feed pixel, noise table, plate light from the vertices, no plate under
  solid matter, light target at 2 texels a cell, the older duplicate shadow and occlusion skipped, surface cache 3 texels a cell,
  bounce bake a quarter, land behind the tool bars from the sky cube, plants without sines, no live blur behind the bars.
- With "All v10 parts" off everything is v9, its Auto included. Test switch off7 `lean10` = v10.9's way, used by the benchmark.

### Results (EMU unless marked)
- Cost, busy frame, three scenes, against v9 High in the same run (final build): exp.3 High +51%, new High -8%, at 80% -28%, at
  60% -40%. So new High is 39% cheaper than exp.3 High, the 80% step 52% and the 60% step 60%.
- Owner's one reading: 29 FPS, about 34 ms, at High. MODEL, if the same shares held: about 21 ms at High, 16 ms at 80%, 14 ms at 60%.
  The sines are nearly free in emulation, so the phone may gain more; part of its frame may also not follow these shares. A prediction
  until measured there.
- Auto, MODEL (scripts/v10-auto-model.ts, costs from the owner's two readings): old, 6 changes in 15 s, then 7 more in ten minutes,
  between Low and Medium, the border where the look changes; new, one change, then none; frames over 16.7 ms 2% and 0.1%.
- Look: every step within 10/255 of exp.3 High in all six scenes (exp.3's ladder reached 32). Mean colour of teal, gold and pale
  matter at Low and Medium within about 10% of High.
- v10 off against exp.3's v10 off: 18 of 24 frames identical, all 12 with v8 effects off; the other 6 inside v8's own repeat noise.
- Crystal glints, today's view: exp.3 9,960, without its ray parts 10,113, new 10,236; at Auto's 70% 6,028 (fewer pixels to hold them).
- Checks: unit 86/86; v10 app 13/13; page layout 18/18 (Safari size, installed and 47 px short, installed and full); levels and Auto
  in the running app; Chromium 30/31, the one failure a fixed wait that read the buffer before the first frame (test now waits for the
  frame; sizes confirmed by scripts/v10-levels.mjs, 429/585/780/1170). WebKit and the site check beside /morph/ and v9 not repeated.
Predictions: P10.10a at the floor HELD (9.9), at 80% MISSED in two scenes (7.3 and 7.7 against 6), HELD in the rest. P10.10b HELD (MODEL).
P10.10c HELD. P10.10d HELD in today's view (+3%), and in the close view 5% below exp.3 without rays.

### Findings for the knowledge base
1. A second, faster adaptive loop beside Auto undid Auto's care: it shed scenery and materials at once in every mode, fixed ones too.
   Adaptive parts may change sharpness, never content. (OWNER + EMU)
2. Low by switching features off changes hue and brightness, and an adaptive ladder that crosses that border reads as a different
   scene. Compare mean colour per material across levels, not only sharpness. (OWNER + EMU)
3. The sine pattern of O34 was still in the feed's pebbles, twice per frame. After a device finding, search every shader for the same
   pattern. (THEORY for its size on feed)
4. A later pass that replaces an older one must also switch it off: v10's light pass ran beside v8's shadow march. (code)
5. Texture edges clamp: anything baked over the board and read beside it smears its last texel. Fade it there. (DEVICE + EMU)

### Phone results
Published to /morph/v10/ on Dec 27 06:33 UTC (gh-pages 0a6bd73).

- **Auto, OWNER, Dec 27 07:30 UTC:** "Issue of fidelity and switching graphics settings in auto mode has been resolved." He did not name
  the version; taken as v10.10.0-exp.1, the build live at the time.
  Against the predictions: agrees with P10.10a (the scene keeps its look at every step) and P10.10b (Auto settles and stays), as seen by
  eye. He gave no step, count of changes or time to settle, so the MODEL figures (one change, then none) are not measured on the phone.
  Finding 1 and finding 2 above gain owner support: with the second loop gone and only sharpness changing, the complaint went away. Both
  changed in the same build, so this does not say which of the two mattered more.
- **Speed in Auto, OWNER, Dec 27 07:32 UTC:** "Yes around 55 - 60 fps", answering "Does the box at the top stay near 60 FPS in Crystal
  Garden?" Read off the box by eye, not a benchmark; Auto's step was not given. 55 to 60 fps is 16.7 to 18.2 ms a frame on average.
  The prediction was about 16 ms at 80%, which would hold 60 with almost no room to spare. The reading is close to that and a little
  slower at its low end. It can't be scored exactly without the step. By the owner's classes (60 optimal, 55 to 59 acceptable) the aim is met by eye in this scene. For
  comparison, exp.3 on the same phone showed 29 fps at High, and near 60 only at Low 80% with the changed look.
- **Still open:** Auto's settled step, sharpness at that step, share of uneven frames, the other scenes, and the black strip in the
  installed app.
