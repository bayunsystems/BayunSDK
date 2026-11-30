#!/usr/bin/env bash
# Rebuild C++ → BayunSDK AAR → BayunS3 app and install on connected device/emulator.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
CPP_DIR="${BAYUN_CPP_DIR:-/Users/varun/Documents/Projects/CPP/bitbucket/bayuncpp/BayunCPP}"
SDK_APP_DIR="${BAYUN_SDK_APP_DIR:-/Users/varun/Documents/Projects/Android/BayunSDKApp}"

echo "== BayunCPP Android =="
(cd "$CPP_DIR" && ./build.sh android)

echo "== libbayunrest.so → BayunSDKApp =="
"$SDK_APP_DIR/build_cpp_library.sh"

echo "== BayunSDK AAR → bayuns3android =="
BAYUN_SDK_APP_DIR="$SDK_APP_DIR" "$ROOT/copy_bayunsdk_aar.sh"

echo "== Install BayunS3 debug =="
(cd "$ROOT" && ./gradlew :app:installDebug --no-daemon)

echo "Done. Use scripts/sqa_flow_watch_logcat.sh while testing register → logout → login."
