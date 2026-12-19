# Touch measurement review (v7.0.4-exp.2 ?debug overlay)

## What the reading measures (ESTIMATED input-to-presentation)
- Start: the PointerEvent's timeStamp for a finger-down or a finger-move that changes the touch dent (the browser's time for the event; 1 ms resolution on WebKit).
- End: the start of the display refresh (requestAnimationFrame timestamp) after the frame that first drew that input.
- It is an estimate of when the frame is shown, measured by the app itself.

## What it does not measure (needs PHYSICAL touch-to-photon)
- Time before the event exists: touchscreen sampling, the digitizer and iOS input delivery.
- Time after the refresh starts: Safari/iOS compositing (often one more refresh, not visible to the page), display scan-out and pixel response.
- So physical latency is the reading plus those parts; the reading is a lower bound, not the physical figure.

## A design detail that matters for "under 100 ms"
- The dent under the finger appears at once (that is what the reading times).
- A first touch places matter only after a 70 ms wait (PINCH_GRACE_MS), so a two-finger pinch never drops a dab. Matter from a first touch therefore appears at least 70 ms plus one to two frames after contact. Strokes after that respond at once.
- Q-TOUCH should say which response counts: the visible dent (recommended: it is the immediate feedback) or matter placement.

## How to get a physical figure (owner, optional)
- Film the screen and finger with a second phone in slow motion (240 fps gives about 4 ms per frame), drag in a busy scene, and count frames from contact to the first visible change. Average 10 touches.
- Without that, report the overlay figure as "estimated input-to-presentation (lower bound)".

## Change proposed (not made: candidate frozen)
- Label the overlay line "touch (estimated, app-side)" and add a separate "first-touch matter" timing. Only after physical acceptance, and only if the owner wants it.
