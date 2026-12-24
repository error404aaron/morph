# MORPH v8.2.15-rc.2: short iPhone retest (touch only)

For the owner's iPhone 16e, normal Safari. About 2 minutes. Production /morph/ stays on v7.0.4-exp.2.

## What changed from rc.1 (touch criterion only)
The owner judges the under-100 ms touch target on matter appearing (Dec 24). On rc.1 matter appeared after p50 119 ms,
p95 129 ms, mostly the 70 ms wait that stops a two-finger pinch from leaving a dab. rc.2 shortens that wait to 30 ms.
Nothing else changed: rendering, Auto, the simulation and the settings migration are rc.1's code. The 30-minute battery
run (about 3% battery) and the offline steps on rc.1 stand; input timing does not affect them.

## Steps
1. Open /morph/v8/, Menu > Run > Update to latest build. Menu shows v8.2.15-rc.2.
2. Touch test: Menu > Run > Touch test, 20 taps with one finger about a second apart, as normal. Copy results.
3. Pinch: pinch-zoom in and out five times in a normal way, then reset the zoom. Note whether any pinch left a dab of
   matter where a finger landed.

## Send back
The touch test text and whether any pinch left a dab.

## How each result is judged (written before the retest)
- P19a: matter appearing p50 at most 85 ms and p95 under 100 ms (from rc.1's phone figures: about 49 / 59 ms plus the wait).
- P19b: first visual response unchanged: p95 under 100 ms.
- P19c: no pinch in five leaves a dab. A second finger landing more than 30 ms after the first can leave a small dab;
  if that happens in normal use, that is a finding and the trade-off goes back to the owner.

## Outcome (Dec 24)
Touch (owner, 11:27): matter p50 72 ms, 19 of 20 under 100 ms, corrected p95 99 ms; visual p95 66 ms. Pinch: no dabs.
P19a-c held. Promoted to /morph/ at 11:35 UTC on the owner's "Promote v8" (gh-pages 6b0de32).
