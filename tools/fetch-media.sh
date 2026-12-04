#!/usr/bin/env bash
# ---------------------------------------------------------------
# Downloads every image and video off Cargo into media/, makes sure
# each one has the extension its actual contents deserve, and
# repoints js/content.js at the local copies.
#
# Run it ONCE, from the top folder of the repo:
#     bash tools/fetch-media.sh
#
# Until this has run, the site still pulls images from Cargo, so
# keep that account alive until it has.
# ---------------------------------------------------------------
set -uo pipefail          # deliberately NOT -e: one bad file must not kill the run

CONTENT=js/content.js
cd "$(dirname "$0")/.."
[ -f "$CONTENT" ] || { echo "Run this from the repo root."; exit 1; }
mkdir -p media
cp "$CONTENT" "$CONTENT.backup"
echo "Backed up $CONTENT -> $CONTENT.backup"

grep -o 'https://freight\.cargo\.site/[^"]*' "$CONTENT" | sort -u > /tmp/cargo-urls.txt
total=$(wc -l < /tmp/cargo-urls.txt | tr -d ' ')
echo "$total files to fetch."
: > /tmp/cargo-map.tsv
fail=0; i=0; renamed=0; converted=0

# What is this file really? Cargo's resizer hands back JPEGs with
# .HEIC still on the name, so the extension cannot be trusted.
real_ext() {
  case "$(file --mime-type -b "$1" 2>/dev/null)" in
    image/jpeg)      echo jpg  ;;
    image/png)       echo png  ;;
    image/gif)       echo gif  ;;
    image/webp)      echo webp ;;
    image/avif)      echo avif ;;
    image/heic|image/heif) echo heic ;;
    video/mp4)       echo mp4  ;;
    video/quicktime) echo mov  ;;
    video/webm)      echo webm ;;
    *)               echo ""   ;;
  esac
}

while IFS= read -r url; do
  i=$((i+1))
  base="${url##*/}"
  id="${url%/*}"; id="${id##*/}"; id="${id:0:4}"   # keeps same-named files apart
  name="${id}-${base}"
  printf "[%2d/%s] %s\n" "$i" "$total" "$name"

  if [ ! -f "media/$name" ]; then
    if ! curl -fsSL --retry 3 --retry-delay 2 "$url" -o "media/$name"; then
      echo "         !! download failed"; fail=$((fail+1)); rm -f "media/$name"; continue
    fi
  fi

  ext="$(real_ext "media/$name")"
  stem="${name%.*}"
  given="$(echo "${name##*.}" | tr 'A-Z' 'a-z')"
  [ "$given" = "jpeg" ] && given=jpg
  final="$name"

  if [ -z "$ext" ]; then
    echo "         ?? unrecognised file type, keeping as-is"
  elif [ "$ext" = "heic" ]; then
    # genuinely HEIC: browsers cannot show it, so convert
    jpg="$stem.jpg"
    if [ ! -f "media/$jpg" ]; then
      if   command -v sips         >/dev/null 2>&1; then sips -s format jpeg "media/$name" --out "media/$jpg" >/dev/null 2>&1
      elif command -v heif-convert >/dev/null 2>&1; then heif-convert -q 88 "media/$name" "media/$jpg"        >/dev/null 2>&1
      elif command -v magick       >/dev/null 2>&1; then magick "media/$name" "media/$jpg"                    >/dev/null 2>&1
      fi
    fi
    if [ -s "media/$jpg" ]; then
      rm -f "media/$name"; final="$jpg"; converted=$((converted+1))
      echo "         converted HEIC -> $jpg"
    else
      echo "         !! could not convert $name (need sips, heif-convert or magick)"
      fail=$((fail+1)); rm -f "media/$jpg"
    fi
  elif [ "$ext" != "$given" ]; then
    # e.g. Cargo served a JPEG but called it .HEIC
    mv -f "media/$name" "media/$stem.$ext"
    final="$stem.$ext"; renamed=$((renamed+1))
    echo "         actually $ext -> $final"
  fi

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
echo "media/ holds $(ls media 2>/dev/null | wc -l | tr -d ' ') files."
echo "  renamed to their true type: $renamed"
echo "  converted from HEIC:        $converted"
echo "  failures:                   $fail"
echo "Remaining Cargo links in content.js: $left"
if [ "$left" = "0" ] && [ "$fail" = "0" ]; then
  echo "Nothing points at Cargo any more - that account can be closed."
  exit 0
else
  echo "Still incomplete. Keep the Cargo account alive and re-run."
  exit 1
fi
