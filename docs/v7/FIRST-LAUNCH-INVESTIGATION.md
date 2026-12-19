# First-launch delay (rollback rehearsal) — investigation

## Incident (EMU, Dec 19 ~17:05 UTC)
In the rollback rehearsal, the first open of /morph/ right after the promotion (T1) did not reach 10 sim ticks within 300 s; the next open worked (v7.0.4-exp.2 under /morph/sw.js) and every later check passed 9/9. At the time three other emulated browsers were running (30-minute soak at 3x scale, side-by-side check, cross-build check) on the same machine with software GPU.

## Isolated reproduction (scripts/v7q-firstlaunch.mjs, nothing else running)
| Variant | Runs | First open after promotion | Next open |
|---|---|---|---|
| Clean profile, v6 then promote | 3 | v6 from its offline copy, running in 2.1-2.3 s | v7.0.4-exp.2 in 8.5-13.5 s |
| Rehearsal sequence (previews installed, reopen from the running page), CPU 6x slower | 2 | v6, running in 9.0-11.5 s | v7 in 7.0-11.0 s |
| CPU 20x slower | 1 | v6, running in 12.1 s | v7 in 11.9 s |
No failed requests, no 404s, no page errors in any run. Not reproduced (0/6).

## Mechanism checked (unlikely, not impossible)
Suspected: the new root worker deletes the old cache family (same prefix morph-main-) while an old page is still loading its files, so a file would fall through to the network and 404. The browser starts the update check when the page is opened, but the new worker can only take over after it has downloaded and stored every file of the new build, and the old page asks for its own files straight after its HTML. In all six runs the old page's files were served first and the cache swap came seconds later (7-11 s after the old page was running in the 20x run). A 404 would need the old page's file requests to stall longer than the whole new-build download; no run came close. The incident run recorded no page errors, but it did not log failed requests, so this cannot be fully excluded for it.

## Remaining explanation (not proven)
Extreme contention for the software GPU: the probe's readiness test counts sim ticks, which advance only as frames are drawn; with four software-rendered browsers at once, frames took several seconds (the soak recorded 250 ms frame caps and Auto at Low 80%). An earlier rehearsal attempt also timed out at the T0 step under the same load. This points to the measurement condition, but it is inference.

## Residual risk and follow-up
- Real devices: a first open after a promotion shows the previous version (by design); the second shows the new one. Owner device check after any real promotion: open /morph/ twice and confirm the version in Menu.
- One real (minor) gap found: the on-demand ?debug overlay file of a promoted build is not available after a rollback in a page that was already open (see RECOVERY.md 3.4).
- If it recurs on a device: record time to first frame and the version shown; targeted fix candidates are keeping the previous cache family for one more generation, or a "new version ready" reload prompt.
