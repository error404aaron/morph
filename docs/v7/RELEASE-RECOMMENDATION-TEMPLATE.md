# MORPH v7 release recommendation (to complete after physical acceptance)

Candidate: v7.0.4-exp.2 (/morph/v7-ebr/, release/v7.0.4-exp.2 253f831). Device: iPhone 16e, Low Power Mode off.
Targets are the owner's proposed roadmap targets (Dec 19); they become pass marks only when the owner confirms them.

## Acceptance criteria and readings to fill in
| # | Criterion (proposed) | Reading source | Result |
|---|---|---|---|
| A1 | Busy-scene dips fewer and shorter than B2a in Crystal Garden | Copy readings: dips per minute, longest dip, p95/p99 interval, both builds | pending |
| A2 | Sustained about 60 FPS for 30 minutes | Copy readings at 0/10/20/30 min: fps, p95, missed deadlines | pending |
| A3 | No Safari reload or termination in 30 minutes | Owner observation | pending |
| A4 | No unacceptable thermal slowdown | Readings at 20/30 min vs 0 min; "sustained-load hold" line | pending |
| A5 | Touch response p95 under 100 ms | Overlay touch line (estimated, lower bound) | pending |
| A6 | No visible graphics regression | Owner view of busy scenes, EBR switch on vs off | pending |
| A7 | Rollback to v6 available | Rehearsed 9/9 (EMU) | met (EMU) |

## Decision rule
- All of A1-A6 met: recommend promotion of 253f831 built with the main cache family, following RECOVERY.md section 2, on the owner's explicit yes.
- Any criterion missed: no promotion; apply only the targeted correction for that criterion below, as a new preview, then re-run that criterion only.

## Targeted corrections by failed criterion (no general optimisation)
- A1 dips not better than B2a: read the overlay's long-frame causes. If "early busy resolution" never shows armed, lower the arming bar (for example 2 misses). If armed and dips stay, the dips are not busy-frame GPU cost: target the named cause (late start, 2+ sim ticks, JS) instead.
- A2 below 60 sustained: compare minute-by-minute p95 with the "on now" state; if dips cluster when EBR lifts, lengthen the calm hold (45 frames) rather than lowering resolution further.
- A3 reload or termination: memory pressure is the likely cause; reduce render-target memory (cache targets at the current level) and re-run the 30 minutes.
- A4 thermal slowdown: tune the sustained-load hold timings (SUSTAINED_MS, THERMAL_BLOCK_MS) so quality steps down once and stays, instead of oscillating.
- A5 touch over 100 ms: if the excess is first-touch matter, shorten the 70 ms pinch grace or show the dab immediately and cancel it on a pinch; if it is frame time during drags, keep B2a/EBR off while touching (already) and check what the overlay shows as late start.
- A6 visible softening: switch EBR off (fall back to B2a, v7.0.3-exp.1) or raise its scale to 90%.
