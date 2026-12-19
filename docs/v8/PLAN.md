# MORPH v8 — advanced rendering: plan (Dec 19 2026)

Base: v7 candidate release/v7.0.4-exp.2 (253f831), owner-reported "Passed on iPhone". Branch v8.
Scope source: Aaron's roadmap (Dec 19, v8 = PROPOSED, not approved). Priorities below are a proposal for his confirmation.
Labels: EMU emulation (relative only) · MODEL calculated · THEORY reasoned · OWNER-DEVICE iPhone 16e, owner-reported.

## What already exists (v4-v7 engine)
GGX metallic/roughness PBR with Schlick Fresnel, analytic studio environment, soft height-field shadows, field AO,
refracting crystal with dispersion and inclusions, organic translucency, ACES tone map, 2-level bloom.
So v8 is refinement of lighting, optics and image pipeline, not a new engine. Sim and adapter stay unchanged.

## Architecture rule
`renderer.look8` (0 = v7 exactly, no V8 define; 1..3 = prototypes) compiles a `V8` define into every program.
Look 0 must stay image-identical to v7 (frozen-frame check). Sim, adapter, v7 performance path untouched.

## Prototype directions (identical scenes, frozen frames, scripts/v8-shot.mjs)
- A Studio PBR: HDR studio environment (key softbox, panelled overhead softbox, rim strip, cyclorama, floor bounce),
  multiple-scattering energy compensation, specular occlusion, Khronos PBR Neutral tone map + gentle grade,
  wider controlled bloom, lit backdrop. Same passes as v7.
- B Atmosphere: A's materials + AgX filmic tone map with split-tone grade, haze veil and light shafts
  (12 taps of the 1/8 bloom buffer in the composite), stronger bloom.
- C Optics: A + clear lacquer layer (wet organic, coated metal), polished plate reflecting the studio,
  crystal colour fire and sparse glints.

## Proposed priority (confirm with Aaron)
1. Environment lighting, tone mapping, grading, controlled bloom (A) — biggest look change per millisecond.
2. Optics where they show: crystal fire, wet/coated surfaces, plate reflections (parts of C).
3. Atmosphere (B) — only if he likes it; costs a full-screen loop.
4. Later, cost-gated: dynamic shadows from microstructures, screen-space reflections, water, Display P3 output
   (WebGL on Safari can tag the canvas P3; true extended-range HDR output is not available to WebGL — THEORY, to verify).

## Budget
Device headroom is small (v7: 55-60 FPS mostly, dips ~40-49, OWNER-DEVICE). Every effect gets an EMU cost line per
scene vs look 0; target: A within +10% of a v7 busy frame (EMU ranking only). Any fidelity-reducing saving stays armed
only after the device misses frames (v7 lesson 3). Frame-pacing overlay (?debug) kept.

## Lessons applied (engineering-knowledge + V7-LESSONS)
- G1 prototype several directions on identical scenes; D1/Q2 show frames early, tests say nothing about look.
- O2 every layer has a cost, budget per level; v7 L8 emulation ranks only, device reading needed for any perf claim.
- v7 L4 frozen inputs for comparisons; look 0 vs v7 must be exact.
- v7 L6 own cache prefix per preview path (/morph/v8/, morph-v8-); never touch /morph/ root or its worker.
- A1/A2 deterministic sim and read-only adapter untouched (src/sim diff empty).

## Prediction (written before results)
- Look: A a clear but moderate improvement (livelier metals, cleaner colour, less mud). B divisive on a phone
  (haze can read as smear). C strongest on crystal scenes, small elsewhere.
- Cost (EMU, frozen High): A +3-12%, B +8-20%, C +10-30% on crystal-heavy frames.
- Risks: busy-scene dips worsen on device; the tone-map change alters every scene (owner may prefer v7 colours);
  NaN from optics (seen once in C: total internal reflection, fixed); exposure tuning differs from ACES.
