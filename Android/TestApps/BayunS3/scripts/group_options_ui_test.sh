#!/usr/bin/env bash
# Headed UI Automator: MANAGE Options (Upload / Group Members / Add / Remove / Leave).
# Optionally rebuilds SDK AAR first when REBUILD_SDK=1.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

if ! adb devices | awk 'NR>1 && $2=="device" {found=1} END {exit !found}'; then
  echo "No adb device in 'device' state. Start an emulator or connect hardware." >&2
  exit 1
fi

if [[ "${REBUILD_SDK:-0}" == "1" ]]; then
  echo "Rebuilding C++ → AAR → BayunS3..."
  ./scripts/sqa_flow_build_install.sh
fi

echo "Clearing app data (must run outside instrumentation)..."
adb shell pm clear com.bayun.bayuns3 >/dev/null 2>&1 || true

echo "Building, installing, and running GroupOptionsFlowTest (headed on device)..."
./gradlew :app:installDebug :app:connectedDebugAndroidTest \
  -Pandroid.testInstrumentationRunnerArguments.class=com.bayun.bayuns3.GroupOptionsFlowTest
