#!/usr/bin/env bash
# Register linked member, confirm pending-approval blocks login until SA approves.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

if ! adb devices | awk 'NR>1 && $2=="device" {found=1} END {exit !found}'; then
  echo "No adb device in 'device' state. Start an emulator or connect hardware." >&2
  exit 1
fi

echo "Clearing app data (must run outside instrumentation)..."
adb shell pm clear com.bayun.bayuns3 >/dev/null

echo "Building, installing, and running LinkedMemberPendingApprovalLoginTest..."
./gradlew :app:installDebug :app:connectedDebugAndroidTest \
  -Pandroid.testInstrumentationRunnerArguments.class=com.bayun.bayuns3.LinkedMemberPendingApprovalLoginTest
