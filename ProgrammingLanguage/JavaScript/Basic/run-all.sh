#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

for f in $(find . -type f \( -name "*.js" -o -name "*.mjs" \) | sort); do
  echo "==> $f"
  node "$f"
  echo
 done
