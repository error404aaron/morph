#!/bin/sh
# Builds the app and packs it: pack.sh <out dir for the build> <archive dir> <YYYY-MM-DD>. Same source and date, same checksum.
set -eu
out=$1; arc=$2; day=$3
v=$(node -p "require('./package.json').version")
npx --no-install vite build --outDir "$out" --emptyOutDir > /dev/null
find "$out" -exec touch -d "$day 00:00:00 UTC" {} +
mkdir -p "$arc"; z="$arc/morph-v$v-web.zip"
[ -e "$z" ] && { echo "$z exists: releases are not replaced"; exit 1; }
(cd "$out" && find . -mindepth 1 | sed 's|^\./||' | LC_ALL=C sort | TZ=UTC zip -X -q -@ /tmp/pack-$$.zip) && mv /tmp/pack-$$.zip "$z"
(cd "$arc" && sha256sum "morph-v$v-web.zip" > "morph-v$v-web.zip.sha256" && cat "morph-v$v-web.zip.sha256")
