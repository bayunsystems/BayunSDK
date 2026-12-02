#!/usr/bin/env bash
# Optional maintainer helper — `npm start` / `npm run build` already syncs via scripts/sync-sdk.js.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
node scripts/sync-sdk.js
