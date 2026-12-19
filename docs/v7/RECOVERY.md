# MORPH v7 recovery package

Nothing here has been run against the live site. Every step that changes /morph/ needs the owner's explicit yes at that step.

## 1. Remove or restore a preview (any /morph/v7-*/ path)
1. `git checkout gh-pages && git revert <commit that added or changed the path>` (never force-push).
2. Check `git diff --name-only HEAD~1 HEAD` lists only that path, then `git push origin gh-pages`.
3. Devices: the next open of that path fetches the reverted worker; its cache family is separate, so no other path is affected.

## 2. Promotion (only on owner approval)
1. Build the approved commit with the main cache family: `MORPH_CACHE_PREFIX=morph-main- npx vite build`.
2. In a gh-pages worktree, replace only root files (index.html, assets/, icons/, manifest.webmanifest, sw.js); never touch v*/ folders.
3. Check: changed files are root-only; `sw.js` has PREFIX morph-main-; commit, push fast-forward.
4. Live check in the cloud browser: /morph/sw.js VERSION is the new build; previews unchanged.
5. Expected on devices (rehearsed, EMU): the first open after the push still shows v6 (served from its offline copy while the new worker installs); the next open shows v7. Saves carry over.

## 3. Rollback to v6 (rehearsed 9/9, EMU, local copy only)
1. `git revert <promotion commit>` on gh-pages, push fast-forward (no force).
2. Live check: /morph/sw.js VERSION = 7bf7dd611064 (v6) again; previews unchanged.
3. Expected on devices: first open shows the promoted build from its offline copy, the next open shows v6; the v6 cache family returns and the promoted root cache is removed; a save made under v7 resumes in v6; v6 opens offline.
4. Known limit: a page already open on the promoted build with ?debug may fail to load its debug overlay file after the revert (the overlay file is loaded on demand and is gone); a reload fixes it. The app itself is not affected.
5. Rehearse again any time: `node scripts/v7q-rollback.mjs <local gh-pages copy> <T0> <T1> <T2>` (see the script header).

## 4. Restore from archive (if the repository were lost)
/mnt/project-files/MORPH/archives/v7/ holds: a git bundle of all branches, a tarball of the gh-pages tree at 0254aee, the evidence archive, each with a .sha256. `git clone morph-v7.bundle morph` restores every branch.
