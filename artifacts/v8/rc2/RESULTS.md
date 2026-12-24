# v8.2.15-rc.2 emulation results (Dec 24 2026)
EMU only; relative, never device acceptance. rc.2 = rc.1 with the pinch wait (PINCH_GRACE_MS) cut from 70 to 30 ms, for the
touch criterion only (owner: the under-100 ms target is judged on matter appearing). No rendering, Auto, simulation or
settings change, so the picture checks of rc.1 stand.
- Touch check 7/7 (artifacts/v8/touch-check.json), incl. T7: a pinch with both fingers together, or the second 10 ms later,
  places no matter. Unit 65/65. Menu 11/11. Chromium e2e 31/31 (incl. "pinch zooms and pans without drawing"). WebKit e2e
  15/15. Coexist 13/13 with rc.2 at /morph/v8/.
- Production-root rehearsal on a local copy of gh-pages (promote rc.2, then revert): 13/13 (../promote-rc2/promote-rehearsal.json).
- Preview and production builds differ only in sw.js; rebuild from this commit to be checked before publishing.
