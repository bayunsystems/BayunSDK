#!/usr/bin/env python3
"""
Minimal Bayun Python SDK smoke run.

Offline mode (default): initialize SDK with sample app credentials and print version.
Live mode: set BAYUN_ORG_NAME / BAYUN_ORG_MEMBER_ID / BAYUN_PASSCODE (or use config_local)
  and pass --live to login + lock/unlock text.
"""

from __future__ import annotations

import argparse
import importlib
import os
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "src"))
sys.path.insert(0, str(ROOT / "tests"))


def _load_config():
    values = {
        "BASE_URL": os.environ.get("BAYUN_BASE_URL", ""),
        "APP_ID": os.environ.get("BAYUN_APP_ID", ""),
        "APP_SECRET": os.environ.get("BAYUN_APP_SECRET", ""),
        "BAYUN_SERVER_PUBLIC_KEY": os.environ.get("BAYUN_SERVER_PUBLIC_KEY", ""),
        "BAYUN_TEMP": os.environ.get("BAYUN_TEMP", ""),
        "ORG_NAME": os.environ.get("BAYUN_ORG_NAME", ""),
        "ORG_MEMBER_ID": os.environ.get("BAYUN_ORG_MEMBER_ID", ""),
        "PASSCODE": os.environ.get("BAYUN_PASSCODE", ""),
        "PASSPHRASE": os.environ.get("BAYUN_PASSPHRASE", ""),
    }
    for name in ("config_local", "config_example"):
        try:
            mod = importlib.import_module(name)
        except ImportError:
            continue
        for key in values:
            file_val = getattr(mod, key, None)
            if name == "config_local" and file_val not in (None, ""):
                values[key] = file_val
            elif not values[key] and file_val not in (None, ""):
                values[key] = file_val
    return values


def main() -> int:
    parser = argparse.ArgumentParser(description="Bayun Python SDK quickstart")
    parser.add_argument("--live", action="store_true", help="Login and lock/unlock text")
    args = parser.parse_args()

    from bayun import Bayun, BayunConfig, BayunException

    cfg = _load_config()
    missing = [k for k in ("BASE_URL", "APP_ID", "APP_SECRET", "BAYUN_SERVER_PUBLIC_KEY") if not cfg[k]]
    if missing:
        print("Missing app config:", ", ".join(missing))
        return 1

    Bayun.reset_instance()
    sdk = Bayun.initialize(
        config=BayunConfig(
            base_url=cfg["BASE_URL"],
            app_id=cfg["APP_ID"],
            app_secret=cfg["APP_SECRET"],
            bayun_server_public_key=cfg["BAYUN_SERVER_PUBLIC_KEY"],
            bayun_temp=cfg["BAYUN_TEMP"] or "",
        )
    )
    print("OK initialize — bayun", __import__("bayun").__version__, "native", sdk.library_version())

    if not args.live:
        print("Offline smoke done. Re-run with --live after setting user credentials.")
        return 0

    if not (cfg["ORG_NAME"] and cfg["ORG_MEMBER_ID"] and cfg["PASSCODE"]):
        print("Live mode needs ORG_NAME, ORG_MEMBER_ID, PASSCODE in env or tests/config_local.py")
        return 1

    try:
        session = sdk.login(
            org_name=cfg["ORG_NAME"],
            org_member_id=cfg["ORG_MEMBER_ID"],
            passcode=cfg["PASSCODE"],
            passphrase=cfg["PASSPHRASE"] or None,
        )
        locked = session.lock_text(plain_text="quickstart-hello")
        plain = session.unlock_text(locked_text=locked)
        assert plain == "quickstart-hello"
        print("OK login + lock/unlock — session", session.session_id[:8] + "…")
        session.logout()
        print("OK logout")
    except BayunException as exc:
        print("BayunException:", exc)
        return 2
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
