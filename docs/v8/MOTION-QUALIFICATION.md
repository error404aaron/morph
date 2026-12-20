# Motion-based visual qualification (MORPH v8 onward)

Why: static frozen-frame comparisons prove image identity and show the look, but cannot establish temporal
stability (v8 cycle 1: a still frame looked better while the stones changed more in motion). Every visual cycle now
runs both.

Static (unchanged): frozen inputs, all switches off vs predecessor build, 24 frames (scripts/v8-xbuild.mjs).

Motion (scripts/v8-motion.mjs), two modes, reference configuration listed first:
1. Still camera, time running at 60 fps (STATIC=1): anything that blinks on its own. Target: 0 reversals.
2. Slow orbit (yaw step 0.004 rad per frame, zoomed in): counts pixels whose luminance goes up then down (or down then
   up) by more than 24/255 in consecutive frames ("reversals"), plus large jumps (>48/255). An edge sliding past a
   pixel changes it once; a blinking highlight reverses. The mask (crystal colours, or the whole frame with
   MASK=all) comes from the first configuration and is reused, so counts compare within one run only.
3. Evidence: first frame and a reversal heat map per configuration (written next to motion.json), viewed by eye.
   Treat counts as relative; a rise can be real scintillation (moving reflections), so inspect the map before
   calling it instability.

Acceptance for a visual change: still-camera reversals 0; orbit reversals not above the reference by more than the
reference's own run-to-run spread unless the map shows them as moving reflections; any blinking source found by
ablation is fixed or justified in the cycle record.
Limits: emulation only (SwiftShader); a phone's display and GPU timing are not modelled; perceived flicker is the
owner's judgement on device.
