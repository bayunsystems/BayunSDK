#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

# Prefer Homebrew over PATH: conda/miniconda python3.12 often wins on PATH and
# produces a mixed venv that segfaults in email.utils.formatdate.
is_conda_python() {
  case "$1" in
    *conda*|*miniconda*|*anaconda*|*mambaforge*|*micromamba*) return 0 ;;
  esac
  return 1
}

PY=""
for candidate in \
  "${BAYUN_PYTHON:-}" \
  /opt/homebrew/opt/python@3.12/bin/python3.12 \
  /opt/homebrew/bin/python3.12 \
  /usr/local/opt/python@3.12/bin/python3.12 \
  /usr/local/bin/python3.12 \
  "$(command -v python3.12 2>/dev/null || true)" \
  "$(command -v python3 2>/dev/null || true)"
do
  [[ -n "$candidate" && -x "$candidate" ]] || continue
  if is_conda_python "$candidate"; then
    echo "Skipping conda Python: $candidate"
    continue
  fi
  ver="$("$candidate" -c 'import sys; print(f"{sys.version_info.major}.{sys.version_info.minor}")' 2>/dev/null || true)"
  if [[ "$ver" == "3.12" ]]; then
    PY="$candidate"
    break
  fi
done
if [[ -z "$PY" ]]; then
  echo "ERROR: need Python 3.12 (brew install python@3.12 on macOS)."
  exit 1
fi

# Pick a wheel compatible with this platform (pip will error if none match).
WHEEL="$("$PY" - <<'PY'
import sys
from pathlib import Path
wheels = sorted(Path("wheels").glob("bayun-*.whl"))
if not wheels:
    sys.exit("No wheels/bayun-*.whl found")
# Prefer tags that mention this OS
plat = sys.platform
prefer = []
if plat == "darwin":
    prefer = ["macosx", "darwin"]
elif plat.startswith("linux"):
    prefer = ["linux", "manylinux", "musllinux"]
elif plat == "win32":
    prefer = ["win_amd64", "win32"]
chosen = None
for w in wheels:
    name = w.name.lower()
    if any(p in name for p in prefer):
        chosen = w
        break
if chosen is None:
    chosen = wheels[0]
print(chosen)
PY
)"

echo "==> Creating .venv with $PY"
rm -rf .venv
"$PY" -m venv .venv
# shellcheck disable=SC1091
source .venv/bin/activate
python - <<'PY'
import email.utils, sys
from pathlib import Path
ssl_path = Path(__import__("_ssl").__file__).as_posix()
if "conda" in ssl_path or "miniconda" in ssl_path or "anaconda" in ssl_path:
    raise SystemExit(f"Broken venv: _ssl from conda ({ssl_path}). Recreate with non-conda Python 3.12.")
email.utils.formatdate()
print("venv ok", sys.executable)
PY
python -m pip install -q -U pip
echo "==> Installing $WHEEL"
pip install -q "$WHEEL"
echo "==> Smoke import"
python - <<'PY'
import bayun
from bayun import Bayun, BayunConfig
print("bayun", bayun.__version__, "native", bayun.get_library_version())
print("facade OK")
PY
echo
echo "Ready. Activate with:  source .venv/bin/activate"
