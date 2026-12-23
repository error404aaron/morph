# v8.2.15-rc.1 emulation results (Dec 23 2026)
EMU only (SwiftShader / WebKitGTK); relative, never device acceptance.
- Unit 65/65. Menu 11/11. Step 6/6. Sustain 6/6. Touch test 6/6 (new). Chromium e2e 31/31. WebKit e2e 15/15.
  Coexist 13/13 (all installed paths, online and offline, rc.1 at /morph/v8/).
- All eight effects off = v7.0.4-exp.2 image: 24/24 (xbuild-alloff-vs-v7.json).
- All eight effects on, rc.1 against the tested v8.2.15-exp.1: the same pairs differ as when the tested build is compared
  with itself (crystal garden, avalanche: up to 26 channels; Soup Low and Fire Lattice Medium: hash differs with 0 channels
  differing, the known capture glitch). Rendering code is unchanged (xbuild-effects-vs-tested.json, xbuild-tested-vs-itself.json).
- Benchmark check 10/11: the Soup profile check fails because the emulator ran Soup at 2-4 FPS today, leaving columns with no
  frames. The tested build fails the same check the same way in the same session (bench-on-tested-build.log), so it is the
  emulator, not the candidate. The profile code is unchanged from the tested build.
- Production-root rehearsal (local copy of gh-pages, promote then revert): 13/13 (../promote/promote-rehearsal.json).
- Preview and production builds differ only in sw.js (cache family morph-v8- vs morph-main-); the app files are identical.
