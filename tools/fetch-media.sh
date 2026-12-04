#!/usr/bin/env bash
# ---------------------------------------------------------------
# Downloads every image and video off Cargo into media/, converts
# iPhone .HEIC photos into .jpg, and repoints js/content.js at the
# local copies.
#
# Run it ONCE, from the top folder of the repo:
#     bash tools/fetch-media.sh
#
# Until this has run, the site still pulls images from Cargo, so
# keep that account alive until it has.
# ---------------------------------------------------------------
set -euo pipefail
cd "$(dirname "$0")/.."

CONTENT=js/content.js
[ -f "$CONTENT" ] || { echo "Run this from the repo root."; exit 1; }
mkdir -p media
cp "$CONTENT" "$CONTENT.backup"
echo "Backed up $CONTENT -> $CONTENT.backup"

grep -o 'https://freight\.cargo\.site/[^"]*' "$CONTENT" | sort -u > /tmp/cargo-urls.txt
total=$(wc -l < /tmp/cargo-urls.txt | tr -d ' ')
echo "$total files to fetch."
: > /tmp/cargo-map.tsv
fail=0; i=0

while IFS= read -r url; do
  i=$((i+1))
  base="${url##*/}"
  id="${url%/*}"; id="${id##*/}"; id="${id:0:4}"   # 4 chars of Cargo's id keeps same-named files apart
  name="${id}-${base}"

  if [ ! -f "media/$name" ]; then
    printf "[%2d/%s] %s\n" "$i" "$total" "$name"
    if ! curl -fsSL --retry 3 --retry-delay 2 "$url" -o "media/$name"; then
      echo "   !! FAILED $url"; fail=$((fail+1)); rm -f "media/$name"; continue
    fi
  fi

  final="$name"
  case "$name" in
    *.HEIC|*.heic)   # Cargo transcoded these on the fly; browsers will not
      jpg="${name%.*}.jpg"
      if [ ! -f "media/$jpg" ]; then
        if   command -v sips         >/dev/null 2>&1; then sips -s format jpeg "media/$name" --out "media/$jpg" >/dev/null
        elif command -v heif-convert >/dev/null 2>&1; then heif-convert -q 88 "media/$name" "media/$jpg" >/dev/null
        elif command -v magick       >/dev/null 2>&1; then magick "media/$name" "media/$jpg"
        else echo "   !! cannot convert $name (need sips, heif-convert or magick)"; fail=$((fail+1)); continue
        fi
        echo "         converted -> $jpg"
      fi
      rm -f "media/$name"
      final="$jpg"
      ;;
  esac
  printf '%s\t%s\n' "$url" "media/$final" >> /tmp/cargo-map.tsv
done < /tmp/cargo-urls.txt

python3 - "$CONTENT" /tmp/cargo-map.tsv <<'PY'
import sys
content, mapfile = sys.argv[1], sys.argv[2]
s = open(content, encoding='utf-8').read()
n = 0
for line in open(mapfile, encoding='utf-8'):
    line = line.rstrip('\n')
    if not line: continue
    old, new = line.split('\t')
    if old in s:
        s = s.replace(old, new); n += 1
open(content, 'w', encoding='utf-8').write(s)
print(f"Repointed {n} links in {content}.")
PY

left=$(grep -c 'freight\.cargo\.site' "$CONTENT" || true)
echo
echo "media/ now holds $(ls media | wc -l | tr -d ' ') files. Failures: $fail"
echo "Remaining Cargo links in content.js: $left"
if [ "$left" = "0" ] && [ "$fail" = "0" ]; then
  echo "Nothing points at Cargo any more - that account can be closed."
else
  echo "Some links still point at Cargo. Keep that account alive and re-run."
fi
echo "Check the site, then commit. To undo:  mv $CONTENT.backup $CONTENT"
