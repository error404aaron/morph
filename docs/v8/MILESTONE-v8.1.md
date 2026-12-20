# Next major milestone: v8.1 integrated rendering efficiency (plan, Dec 20 2026)

Basis: Aaron's qualification assessment (Dec 20 06:38 UTC): v8 accepted for consolidated physical qualification;
device frame rate consistent with v7 (OWNER-DEVICE, no per-scene figures); recommendation "Prioritize integrated
rendering efficiency before introducing additional graphical features". No v8 promotion without his explicit yes.
Constraints: keep the eight features and v7 production; zero cost; no extra branches (work on branch v8); one
consolidated owner test at the end.

Work items (each with a prediction written before it is built; EMU vs device labelled):
1. Per-feature Benchmark (device evidence in one owner run): Menu > Run > "Benchmark v8 effects" measures v7, v8 all,
   v8 without Material models, v8 without Bounce light per scene at fixed High. Answers "which feature costs what on
   the phone" without the owner switching anything. Safari has no GPU timers, so frame intervals are the measure.
2. Diffuse lighting from the baked cube: 9 spherical harmonic coefficients projected from the studio cube on bake,
   replacing the analytic diffuse term (consistency with reflections; fewer ALU per shading call). Predict: image
   change small and consistent; cost within noise or lower (EMU).
3. One crystal path when Crystal optics and Crystal flashes are both on: share the dispersion lookups (up to 9 cube
   fetches per crystal pixel down to about 4, MODEL). Predict: crystal-garden cost down 0-3% (EMU, likely within noise).
4. Armed shedding for busy scenes (v7 lesson 3): only after this session has missed frames in busy scenes, drop the
   costliest per-pixel v8 terms first (bounce, nanotech ripples), then v7's existing early busy resolution. Never on a
   phone that keeps up.
5. Every visual change: static parity (all off = v7, 24/24) plus motion qualification (docs/v8/MOTION-QUALIFICATION.md).

Consolidated owner milestone at the end: one run of "Benchmark v8 effects" plus a look; that sets the per-scene
default configuration from device figures. Scenes below 55 FPS get targeted work by cause (shader complexity,
bandwidth, resolution or frame scheduling), using the v7 debug overlay readings where needed.
