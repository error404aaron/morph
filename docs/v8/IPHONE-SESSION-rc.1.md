# MORPH v8.2.15-rc.1: one iPhone acceptance session

For the owner's iPhone 16e, normal Safari. About 40 minutes, most of it the phone sitting still. Production /morph/
stays on v7.0.4-exp.2 throughout; nothing in this session changes it.

## What v8.2.15-rc.1 is
The build you tested (v8.2.15-exp.1, branch release/v8.2.15-exp.1 at 5ded482) with two additions and nothing else:
- Settings migration: at /morph/ the v8 settings have names of their own, so the effect strengths, surface mesh and
  run logs set on /morph/v8/ never carry into production. Production starts on v8's defaults (all eight effects, Light
  mesh). Quality, graphics and dynamics settings carry over from v7 as before. A rollback to v7 reads only those.
- Menu > Run > Touch test and Last touch test: per tap, the time to the first visual response (the dent under the
  finger) and, separately, to the matter the simulation places.
Rendering, Auto quality and the simulation are the tested build's code, unchanged (EMU: same image on all six scenes).
v8.2.16-exp.1 (the lighter Auto change) is not in it.

## Before you start
- Phone charged to at least 80%, then unplugged for the whole session. Low Power Mode off.
- Open https://error404aaron.github.io/morph/v8/, then Menu > Run > Update to latest build. Menu should show
  v8.2.15-rc.1 at the bottom.

## 1. Offline (about 3 minutes)
1. Close the MORPH tab, turn on Airplane mode, and open /morph/v8/ again.
2. Check that a scene runs, a finger stroke places matter, and another scene loads from the scene picker.
3. Open /morph/ the same way (that is production v7): it should open too.
4. Turn Airplane mode off.

## 2. Touch test (about 1 minute)
Menu > Run > Touch test, then tap the plate 20 times with one finger, about a second apart, the way you normally
would. The results open by themselves: tap Copy results and keep the text.

## 3. Thirty minutes on battery
Note the battery percentage, then Menu > Run > Sustained run (30 min). Leave the phone still with the screen on until
it finishes, then tap Copy results and note the battery percentage again.

## Send back
The touch test text, the sustained run text, the two battery percentages, and whether each offline step worked.

## How each result is judged (written before the session)
- Touch (roadmap target under 100 ms): judged on the first visual response, p95 under 100 ms. Matter appearing is
  reported beside it. It includes, by design, a wait of up to 70 ms after a finger lands so that a two-finger pinch
  never leaves a dab; lifting the finger sooner places matter at once. Prediction P18a: visual p50 at most 50 ms and
  p95 under 100 ms. P18b: matter p95 under 150 ms.
- Battery run: completes 30 minutes, no graphics context loss, every round average at least 55 FPS (your acceptable
  class), no scene-minute under 30 FPS, last round within 10% of the first. Prediction P18c: all of these hold.
- Offline: every step in part 1 works. Prediction P18d: holds.
- Settings migration and rollback: checked in emulation only, since checking them on the phone would mean changing
  production (rehearsal 13/13, artifacts/v8/promote/promote-rehearsal.json).

If all of these pass, the next step is your explicit yes to publish v8.2.15-rc.1 to /morph/.
