#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../../.." && pwd)"
SRC="$ROOT/Android/BayunCoreSDK/Bayun.aar"
DST="$(cd "$(dirname "$0")" && pwd)/app/libs/Bayun.aar"
mkdir -p "$(dirname "$DST")"
cp "$SRC" "$DST"
echo "Copied $SRC -> $DST"
