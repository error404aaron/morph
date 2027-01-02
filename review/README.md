Scripts of the independent review of v13.10.0-exp.1 (Jan 2 2027). Nothing here is part of the app. They read two bundles in /home/claude/rv:
v13.mjs, from `npx --no-install esbuild review/lib.ts --bundle --format=esm --outfile=/home/claude/rv/v13.mjs`, and v12.mjs, the same list of
exports (without scenes13 and env) from a checkout of release/v12.9.0-exp.3. Findings: MORPH/v13/REVIEW.md.
