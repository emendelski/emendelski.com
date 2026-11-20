#!/bin/sh
# Deploys one site over SSH with rsync.
#
#   scripts/deploy.sh <emendelski|frontlabs>          dry run: build and list what would change
#   scripts/deploy.sh <emendelski|frontlabs> --yes    upload for real
#
# public_html holds other projects too (lista.php, opinions/, privacy-policy.html, …), so files
# are only added or replaced, never deleted. Old assets/ files stay in place.
set -eu

host="${DEPLOY_HOST:-hostingowa}"
site="${1:-}"

case "$site" in
  emendelski) domain=emendelski.com ;;
  frontlabs) domain=frontlabs.pl ;;
  *)
    echo "Usage: $0 <emendelski|frontlabs> [--yes]" >&2
    exit 1
    ;;
esac

target="domains/$domain/public_html"

cd "$(dirname "$0")/.."
npm run "build:$site"

if [ "${2:-}" != "--yes" ]; then
  echo "Dry run for $host:$target (nothing is uploaded; add --yes to deploy):"
  rsync -rlvz --checksum --dry-run "dist/$site/" "$host:$target/"
  exit 0
fi

stamp=$(date +%Y%m%d-%H%M%S)
echo "Backing up $target/index.html to index.html.bak-$stamp"
ssh "$host" "if [ -f '$target/index.html' ]; then cp -p '$target/index.html' '$target/index.html.bak-$stamp'; fi"

rsync -rlvz --checksum --chmod=D755,F644 "dist/$site/" "$host:$target/"
echo "Deployed https://$domain/"
