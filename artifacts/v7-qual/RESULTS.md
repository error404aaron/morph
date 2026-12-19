# MORPH v7 qualification without the device (Dec 19 2026, after Aaron's "Resume")

All EMU (SwiftShader, Chromium) unless marked. Emulation is never device acceptance.

| Check | Result |
|---|---|
| Touch response reading (?debug overlay, Copy readings) | Works: 41 drag samples read back, no errors (latency values meaningless at emulator frame rates) |
| 30-minute soak (scripts/soak.mjs, R=engine, dpr 3, all six scenes cycled with drawing, 4x speed) | Pass: 100 segments, every live hash matches a headless replay, WebGL 2 throughout, JS heap 8.6-9.4 MB (flat), no errors. Ran at Low 80% (emulator slow), so GPU thermal load is not represented |
| Unit tests on every v7 branch (v7, v7-fix, v7-b1, v7-b2a, v7-ebr, v7-qual) | 63/63 each |
| v6 path vs newest v7 path, one frozen frame, 6 scenes x 4 levels (RC method, EBR disarmed) | Image identical 24/24. Cache incremental-vs-full differs by design under the dt=0 freeze (B2a), as recorded for B2a |
| Rollback rehearsal (local copy of gh-pages; promote v7 to root with morph-main-, then git revert) | 9/9: reverted tree byte-identical to today; /morph/ returns to v6 online and offline; v6 cache family returns and the v7 root cache is removed; a save made under v7 resumes in v6; previews untouched; no page errors. Note: the first open after the promotion did not finish loading within 5 min under heavy emulator load; the reload did |
| Side by side, all paths with the updated /morph/v7-ebr/ | 19/19 |

Still owner-device: Q-SUST 30-minute intensive workload on iPhone 16e; Q-TOUCH p95 under 100 ms on iPhone 16e; busy-scene dips with /morph/v7-ebr/ vs /morph/v7-b2a/.
