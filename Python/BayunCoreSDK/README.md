# Bayun Python SDK 2.0.0

Self-contained wheels with bundled native libs. Recipients do **not** need BayunCPP.

## Requirements

- Python **3.12**
- A wheel matching your OS/arch under `wheels/` (macOS, Linux, or Windows)

## Install

```bash
cd bayun-python-sdk-2.0.0
./install_and_verify.sh          # macOS / Linux
# Windows (PowerShell):
#   py -3.12 -m venv .venv
#   .\.venv\Scripts\pip install (Get-ChildItem wheels\bayun-*-win_*.whl | Select-Object -First 1).FullName
```

Or pick the wheel for your platform manually from `wheels/`.

## Use in your app

```python
from bayun import Bayun, BayunConfig, BayunException

sdk = Bayun.initialize(
    config=BayunConfig(
        base_url="https://your-lms-host/",
        app_id="YOUR_APP_ID",
        app_secret="YOUR_APP_SECRET",
        bayun_server_public_key="-----BEGIN PUBLIC KEY-----,…,-----END PUBLIC KEY-----,",
    )
)

session = sdk.sign_in(org_name="org", org_member_id="memberId", passcode="passcode")  # passphrase=… if needed
locked = session.lock_text(plain_text="hello")
assert session.unlock_text(locked_text=locked) == "hello"
session.logout()
```

Interactive API console (same idea as C++ sdk-console)::

```bash
python examples/hello_bayun.py
# 1=Initialize, 4=register (email OTP), 12=lock text, 99=quit
# Non-interactive: python examples/hello_bayun.py --smoke  (needs ORG_*/PASSCODE in config)
```

## Building wheels (developers)

On each OS machine (after BayunCPP is built for that OS):

```bash
# macOS / Linux
./scripts/build_sdk_wheel.sh
# Windows
python scripts\build_sdk_wheel.py
# or:  .\scripts\build_sdk_wheel.ps1
```

The script auto-finds `BayunCPP/build-{mac|linux|windows}/staging` — no path edits.
Copy each resulting `dist/bayun-*.whl` into this share folder's `wheels/` (or re-run `./scripts/prepare_sdk_share.sh` after collecting them under `dist/`).
