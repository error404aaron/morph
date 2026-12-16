#!/usr/bin/env bash
# Mirror source, git history bundle and a source archive to the persistent project folder.
# Usage: scripts/checkpoint.sh <label>
set -euo pipefail
LABEL="${1:?label}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DEST=/mnt/project-files/MORPH
mkdir -p "$DEST/src-mirror" "$DEST/archives"
cd "$ROOT"
git bundle create /tmp/morph.bundle --all >/dev/null 2>&1
cp /tmp/morph.bundle "$DEST/morph.git.bundle"
git archive --format=tar.gz --prefix=morph/ -o "/tmp/morph-$LABEL.tar.gz" HEAD
cp "/tmp/morph-$LABEL.tar.gz" "$DEST/archives/"
( cd "$DEST/archives" && sha256sum "morph-$LABEL.tar.gz" > "morph-$LABEL.tar.gz.sha256" )
# plain mirror of tracked files for browsing
rm -rf /tmp/morph-mirror && mkdir /tmp/morph-mirror && git archive HEAD | tar -x -C /tmp/morph-mirror
cp -r /tmp/morph-mirror/. "$DEST/src-mirror/"
echo "commit $(git rev-parse HEAD)"
cat "$DEST/archives/morph-$LABEL.tar.gz.sha256"
sha256sum "$DEST/morph.git.bundle"
