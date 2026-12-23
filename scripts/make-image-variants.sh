#!/usr/bin/env sh
# Writes smaller AVIF copies of an image next to it, so pages can offer them in `srcset`
# instead of letting the browser scale a large photo down.
#
#   scripts/make-image-variants.sh <image.avif> <width> [<width> ...]
#
# `public/assets/images/tax-preparation.avif 384 768` writes `tax-preparation-384.avif` and
# `tax-preparation-768.avif`. Service photos use 384 and 768 (SERVICE_IMAGE_WIDTHS in
# src/shared/constants/services.constants.ts); the header logo uses 600 and 1200.
#
# Uses `sips`, so it runs on macOS only. Quality 60 keeps the photos clean at display size.
set -eu

if [ "$#" -lt 2 ]; then
  echo "usage: $0 <image.avif> <width> [<width> ...]" >&2
  exit 1
fi

source_image=$1
shift
base=${source_image%.avif}

for width in "$@"; do
  sips -s format avif -s formatOptions 60 --resampleWidth "$width" "$source_image" \
    --out "$base-$width.avif" >/dev/null
  echo "wrote $base-$width.avif"
done
