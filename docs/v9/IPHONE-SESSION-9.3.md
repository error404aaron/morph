# MORPH v9.3 phone session (replaces the 9.2 session), iPhone 16e, about 20 minutes

Address: https://error404aaron.github.io/morph/v9/
Version check: open the page, tap Menu (the ⋯ button, top right) and scroll to the bottom: the version line just above
Update to latest build must start with v9.3.0-exp.3. If it shows an older version, tap Update to latest build (or close and reopen the page) until it does.
Charger: either. Phone cool. Screen on.

1. Look at the four landscapes (about 3 minutes; results are OWNER-observed)
   - Menu > v9 environment: tap Highlands, Alpine, Dunes, Mesas in turn. On each, look at the strip above the plate
     (summits and plateau tops should sit below the top edge with sky above them) and the ground below the plate.
   - Turn Wider view on and look at all four again (the plate gets smaller, the horizon and both sides show). Try a few
     taps on the plate in Wider view. Then turn Wider view off again.
   - One line in your words: does each landscape read as its type (hills, peaks with snow, dunes, flat-topped mesas)?
     Anything that flickers or shimmers? Wider view worth keeping as an option?
   Decides: owner's visual verdict on the four landscapes and on Wider view as an option.

2. Rain, quick look (about 1 minute; rough, OWNER-observed)
   - Open Self-Healing Bridge. Read the fps number (top right, under tick) for about 15 seconds with Weather Off.
   - Menu > v9 environment > Weather > Rain. Read the fps number again for about 15 seconds.
   - Note both numbers (for example "60 then 52"). Then set Weather back to Off.
   Decides (roughly): P23d, rain at default intensity costs no visible FPS on Self-Healing Bridge.

3. Put these back before the benchmark: Highlands selected, Wider view off, Weather Off. Leave the other v9 environment
   settings as they are. (The benchmark always runs in today's view, but it uses the selected landscape and the weather
   setting, and it measures only that one landscape: Highlands, the default.)

4. Menu > Run > Benchmark v9 environment (about 10 minutes; phone still, screen on). When it ends, tap Copy results and
   paste them in the chat.
   Decides:
   - P20c: terrain costs under 1 ms per frame (v9 High vs v9 no terrain, in scenes under 60 FPS).
   - P20d: v9 Auto average within 2 FPS of v8 Auto.
   - P21e: the sky's cost is not visible (v9 no terrain within the run-to-run spread of v8 High).
   - The frame-budget answer for the 9.3 terrain (EMU cost was inconclusive, about +-15% noise).

5. Menu > Run > Touch test, 20 taps as before (today's view). Tap Copy results and paste them in the chat.
   Decides: matter appears with p95 under 100 ms (true p95 is printed).

The 30-minute sustained run waits for 9.6 qualification. Other landscapes and snow are not benchmarked in this session.
