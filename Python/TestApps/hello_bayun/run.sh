#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
WHEEL_DIR="$(cd ../../BayunCoreSDK/wheels && pwd)"
shopt -s nullglob
WHLS=("$WHEEL_DIR"/bayun-*.whl)
if [[ ${#WHLS[@]} -eq 0 ]]; then
  echo "No bayun-*.whl in $WHEEL_DIR"
  exit 1
fi
WHL="${WHLS[0]}"
PY="${BAYUN_PYTHON:-}"
if [[ -z "$PY" ]]; then
  for c in /opt/homebrew/opt/python@3.12/bin/python3.12 /usr/local/opt/python@3.12/bin/python3.12 "$(command -v python3.12 || true)" "$(command -v python3 || true)"; do
    [[ -n "$c" && -x "$c" ]] || continue
    PY="$c"
    break
  done
fi
if [[ -z "${PY}" ]]; then
  echo "Need python3.12 (or set BAYUN_PYTHON)"
  exit 1
fi
echo "Installing $WHL"
"$PY" -m pip install --quiet --upgrade "$WHL"
if [[ ! -f config_local.py ]]; then
  cp config_example.py config_local.py
  echo "Created config_local.py — fill YOUR_* placeholders, then re-run."
  exit 0
fi
exec "$PY" hello_bayun.py "$@"
