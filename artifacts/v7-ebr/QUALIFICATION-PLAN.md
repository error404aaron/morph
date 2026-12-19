# MORPH v7 final qualification plan (additions, Dec 19 2026)

Source: Aaron's roadmap (Dec 19 10:16 UTC; targets proposed, not approved). Added on his "Continue" (15:55 UTC).
Device checks are the owner's step on iPhone 16e; emulation is never device acceptance.

## Q-SUST 30-minute intensive workload (OWNER-DEVICE)
- Build: the candidate chosen for promotion (one of /morph/v7/, v7-fix, v7-b1, v7-b2a, v7-ebr), Low Power Mode off, Auto quality, charger state noted.
- Scene: Selection Pressure or Crystal Garden after it fills (busiest scenes in EMU), Matter dynamics on.
- Run 30 minutes with the ?debug overlay; Copy readings at 0, 10, 20 and 30 min.
- Pass (proposed): no Safari reload or termination; p95 frame interval stays near 16.7 ms; dips fewer and shorter than v6 baseline; any sustained-load hold or resolution drop noted; no visible graphics regression.
- EMU pre-check (thread): 30-minute soak in emulation for crashes, memory growth and determinism only (not performance).

## Q-TOUCH touch response under 100 ms (MODEL + OWNER-DEVICE)
- What counts: time from a finger touching the matter to the first frame that shows its effect.
- Pipeline model: input event -> next sim tick (<=16.7 ms) -> next draw (<=16.7 ms) -> display (one vsync) = about 33-50 ms at 60 Hz; B2a and EBR never act while a finger is down (verified EMU).
- Thread work: add a touch-latency reading to the ?debug overlay (event timestamp to the presented frame that first draws it), check it in emulation.
- Owner step: drag in a busy scene for 30 s and Copy readings. Pass (proposed): p95 under 100 ms.
