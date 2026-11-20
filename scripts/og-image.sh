#!/bin/sh
# Renders sites/<site>/og-image.png (1200x630) from scripts/og-image.html with headless Chrome.
# Usage: scripts/og-image.sh [emendelski|frontlabs]   (both when no site is given)
set -eu

cd "$(dirname "$0")/.."
chrome="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"

for site in "${@:-emendelski frontlabs}"; do
  for name in $site; do
    "$chrome" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
      --allow-file-access-from-files --window-size=1200,630 --virtual-time-budget=3000 \
      --screenshot="$PWD/sites/$name/og-image.png" \
      "file://$PWD/scripts/og-image.html?site=$name" 2>/dev/null
    echo "sites/$name/og-image.png"
  done
done
