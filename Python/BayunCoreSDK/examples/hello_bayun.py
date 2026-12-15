#!/usr/bin/env python3
"""
Interactive Bayun Python SDK console (same idea as C++ examples/sdk-console).

Prerequisites: install the bayun wheel (or ``make setup`` / ``pip install -e .`` from
the Python repo with a built BayunCPP staging).

Credentials (first match wins):
  1) Environment: BAYUN_BASE_URL, BAYUN_APP_ID, BAYUN_APP_SECRET,
     BAYUN_SERVER_PUBLIC_KEY, BAYUN_TEMP, and optionally BAYUN_ORG_NAME /
     BAYUN_ORG_MEMBER_ID / BAYUN_PASSCODE / BAYUN_PASSPHRASE
  2) tests/config_local.py (optional copy of tests/config_example.py)
  3) YOUR_LMS test defaults below (for local smoke only)

Run interactive menu::

  python examples/hello_bayun.py

Non-interactive smoke (login with config user + lock/unlock)::

  python examples/hello_bayun.py --smoke

Requires ORG_NAME / ORG_MEMBER_ID / PASSCODE in config_local.py (or env).
"""

from __future__ import annotations

import argparse
import os
import sys
import tempfile
import time
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any, Optional

ROOT = Path(__file__).resolve().parents[1]
# Dev tree: prefer src/; share package: bayun comes from the installed wheel.
if (ROOT / "src" / "bayun").is_dir():
    sys.path.insert(0, str(ROOT / "src"))
# config_local.py may live in tests/ (dev) or package root (share zip).
for _cfg_dir in (ROOT / "tests", ROOT, Path.cwd()):
    if _cfg_dir.is_dir():
        sys.path.insert(0, str(_cfg_dir))

# ---------------------------------------------------------------------------
# YOUR_LMS Meet test defaults (same as iOS BayunS3 / Android Meet).
# Override via env / config_local.py for your app.
# ---------------------------------------------------------------------------
DEFAULT_BASE_URL = "https://YOUR_LMS_HOST/"
DEFAULT_APP_ID = "YOUR_APP_ID"
DEFAULT_APP_SECRET = "YOUR_APP_SECRET"
DEFAULT_SERVER_PUBLIC_KEY = (
    "-----BEGIN PUBLIC KEY-----,YOUR_BAYUN_SERVER_PUBLIC_KEY_BASE64,-----END PUBLIC KEY-----,"
)


def _env(key: str, default: str = "") -> str:
    return (os.environ.get(key) or default).strip()


def _load_config() -> dict[str, str]:
    cfg = {
        "BASE_URL": _env("BAYUN_BASE_URL", DEFAULT_BASE_URL),
        "APP_ID": _env("BAYUN_APP_ID", DEFAULT_APP_ID),
        "APP_SECRET": _env("BAYUN_APP_SECRET", DEFAULT_APP_SECRET),
        "BAYUN_SERVER_PUBLIC_KEY": _env(
            "BAYUN_SERVER_PUBLIC_KEY", DEFAULT_SERVER_PUBLIC_KEY
        ),
        "BAYUN_TEMP": _env("BAYUN_TEMP", ""),
        # Optional — used by share-package ``--smoke`` (login existing user).
        "ORG_NAME": _env("BAYUN_ORG_NAME", ""),
        "ORG_MEMBER_ID": _env("BAYUN_ORG_MEMBER_ID", ""),
        "PASSCODE": _env("BAYUN_PASSCODE", ""),
        "PASSPHRASE": _env("BAYUN_PASSPHRASE", ""),
    }
    try:
        import config_local as local  # type: ignore

        for key in list(cfg.keys()):
            val = getattr(local, key, None)
            if val:
                cfg[key] = str(val)
    except ImportError:
        pass
    if not cfg["BAYUN_TEMP"]:
        cfg["BAYUN_TEMP"] = str(
            Path(tempfile.gettempdir()) / f"bayun_hello_{os.getpid()}"
        )
    Path(cfg["BAYUN_TEMP"]).mkdir(parents=True, exist_ok=True)
    return cfg


try:
    from bayun import (  # noqa: E402
        Bayun,
        BayunAuthError,
        BayunAuthResponseCode,
        BayunConfig,
        BayunCore,
        BayunEncryptionPolicy,
        BayunError,
        BayunException,
        BayunKeyGenerationPolicy,
        GroupParticipant,
        GroupType,
        SecurityQuestionAnswer,
        user_facing_message,
    )
    from bayun.session import Session  # noqa: E402
except ModuleNotFoundError as exc:
    if getattr(exc, "name", "") != "bayun" and "bayun" not in str(exc):
        raise
    sys.stderr.write(
        "ModuleNotFoundError: no module named 'bayun'.\n"
        "Install the Bayun wheel into this Python first, then re-run.\n\n"
        "Share package (recommended):\n"
        "  cd bayun-python-sdk-2.0.0\n"
        "  ./install_and_verify.sh\n"
        "  source .venv/bin/activate\n"
        "  python examples/hello_bayun.py\n\n"
        "Or manually:\n"
        "  python3.12 -m venv .venv && source .venv/bin/activate\n"
        "  pip install wheels/bayun-*-manylinux*.whl   # pick your platform wheel\n"
        f"This interpreter: {sys.executable}\n"
    )
    raise SystemExit(1) from None


@dataclass
class AppState:
    sdk: Optional[Bayun] = None
    session: Optional[Session] = None
    last_group_id: str = ""
    # Last ciphertext from menu 12 — paste default for unlock-as-other-member.
    last_locked_text: str = ""
    # LMS questions from last BayunAuthError (VerifySecurityQuestions / EnableTwoFA).
    pending_security_questions: list = field(default_factory=list)
    cfg: dict[str, str] = field(default_factory=dict)


def _is_group_policy(policy: BayunEncryptionPolicy) -> bool:
    return policy in (
        BayunEncryptionPolicy.Group,
        BayunEncryptionPolicy.Group_Asymmetric,
    )


def _answers_from_lms_questions(
    questions: list, *, default_answer_prefix: str = "Answer"
) -> list[SecurityQuestionAnswer]:
    """Build validate/set answers using LMS question_id when present."""
    out: list[SecurityQuestionAnswer] = []
    for i, q in enumerate(questions, start=1):
        qid = str(getattr(q, "question_id", None) or i)
        qtext = str(getattr(q, "question", None) or f"Q{i}?")
        answer = prompt(f"answer for [{qid}] {qtext}", f"{default_answer_prefix}{i}")
        out.append(SecurityQuestionAnswer(qid, qtext, answer))
    return out


def prompt(label: str, default: str = "") -> str:
    if default:
        raw = input(f"{label} [{default}]: ").strip()
        return raw if raw else default
    return input(f"{label}: ").strip()


def prompt_yes_no(label: str, default: bool = False) -> bool:
    d = "y" if default else "n"
    v = prompt(f"{label} (y/n)", d).lower()
    return v.startswith("y")


def prompt_int(label: str, default: int = 0) -> int:
    try:
        return int(prompt(label, str(default)))
    except ValueError:
        return default


def require_init(state: AppState) -> Bayun:
    if state.sdk is None:
        raise BayunException("Initialize first (menu 1).")
    return state.sdk


def require_session(state: AppState) -> Session:
    require_init(state)
    if state.session is None or not state.session.session_id:
        raise BayunException("No session — authenticate first, or set sessionId (menu 2).")
    return state.session


def print_session(session: Session) -> None:
    print(
        f"sessionId={session.session_id} responseCode={session.response_code}"
    )
    if session.member_public_key:
        print(f"memberPublicKey(len)={len(session.member_public_key)}")


def prompt_enc_policy() -> BayunEncryptionPolicy:
    print("EncryptionPolicy: 0=NONE 1=DEFAULT 2=ORG 3=MEMBER 4=GROUP 5=GROUP_ASYMMETRIC")
    return {
        0: BayunEncryptionPolicy.NONE,
        1: BayunEncryptionPolicy.DEFAULT,
        2: BayunEncryptionPolicy.ORG,
        4: BayunEncryptionPolicy.GROUP,
        5: BayunEncryptionPolicy.GROUP_ASYMMETRIC,
    }.get(prompt_int("policy", 3), BayunEncryptionPolicy.MEMBER)


def prompt_key_policy() -> BayunKeyGenerationPolicy:
    print("KeyGenerationPolicy: 0=Default 1=Static 2=Envelope 3=Chain")
    return {
        1: BayunKeyGenerationPolicy.Static,
        2: BayunKeyGenerationPolicy.Envelope,
        3: BayunKeyGenerationPolicy.Chain,
    }.get(prompt_int("policy", 0), BayunKeyGenerationPolicy.Default)


def prompt_security_answers(n: int = 5, *, for_set: bool = False) -> list[SecurityQuestionAnswer]:
    """Collect SQA. for_set=True: question+answer only (JS parity). Else ask for server questionId."""
    out: list[SecurityQuestionAnswer] = []
    for i in range(1, n + 1):
        if for_set:
            q = prompt(f"question text {i}", f"Q{i}?")
            a = prompt(f"answer {i}", f"Answer{i}")
            out.append(SecurityQuestionAnswer.for_set(q, a))
        else:
            qid = prompt(f"questionId {i}", str(i))
            q = prompt(f"question text {i} (optional)", f"Q{i}?")
            a = prompt(f"answer {i}", f"Answer{i}")
            out.append(SecurityQuestionAnswer(qid, q, a))
    return out


def print_menu() -> None:
    print(
        """
======== Bayun Python SDK Console ========
 0) Show menu
 1) Initialize Bayun
 2) Set sessionId
 3) Register agentic member (passcode)
 4) Register user member (no passcode)
 5) Login agentic member
 6) Login user member
 7) Validate passphrase
 8) Validate security questions
 9) Authorize member
10) Change passcode
11) Logout
12) Lock / unlock text
33) Unlock text only (paste lockedText — use after login as another member)
13) Lock / unlock data
14) Lock / unlock file
15) Get locking key
16) Create group
17) My groups
18) Unjoined public groups
19) Group by id
20) Join public group
21) Add group participant
22) Add group participants (batch)
23) Remove group participant
24) Remove group participants (batch)
25) Remove participants except list
26) Leave group
27) Delete group
28) Show LMS tokens / state
29) Restore LMS tokens (stay-signed-in)
30) Email verification OTP
31) getEmployeeLockbox
32) Recovery key serialize/deserialize
35) logout_all
99) Quit
"""
    )


def cmd_initialize(state: AppState) -> None:
    cfg = state.cfg
    base_url = prompt("baseURL", cfg.get("BASE_URL", ""))
    app_id = prompt("appId", cfg.get("APP_ID", ""))
    app_secret = prompt("appSecret", cfg.get("APP_SECRET", ""))
    server_key = prompt(
        "bayunServerPublicKey (commas for newlines OK)",
        cfg.get("BAYUN_SERVER_PUBLIC_KEY", ""),
    )
    bayun_temp = prompt("bayunTemp", cfg.get("BAYUN_TEMP", ""))
    Path(bayun_temp).mkdir(parents=True, exist_ok=True)

    Bayun.reset_instance()
    state.sdk = Bayun.initialize(
        config=BayunConfig(
            base_url=base_url,
            app_id=app_id,
            app_secret=app_secret,
            bayun_server_public_key=server_key,
            bayun_temp=bayun_temp,
        )
    )
    state.session = None
    print(
        f"Bayun initialized. libraryVersion={Bayun.library_version()} "
        f"temp={bayun_temp}"
    )


def cmd_set_session(state: AppState) -> None:
    require_init(state)
    sid = prompt("sessionId", state.session.session_id if state.session else "")
    if not sid:
        raise BayunException("sessionId cannot be empty")
    state.session = Session(sid, sdk=state.sdk)
    print("sessionId set")


def cmd_register_agentic(state: AppState) -> None:
    sdk = require_init(state)
    session = sdk.register(
        org_name=prompt("orgName"),
        org_member_id=prompt("orgMemberId"),
        passcode=prompt("passcode"),
    )
    print_session(session)
    state.session = session


def cmd_register_user(state: AppState) -> None:
    sdk = require_init(state)
    org = prompt("orgName")
    member = prompt("orgMemberId")
    email = prompt("email", member)
    # Set SQA: for_set is fine — C++ registerWithoutPassword assigns questionId 1..N.
    answers = prompt_security_answers(5, for_set=True)
    passphrase = prompt("passphrase (optional)", "")
    try:
        session = sdk.register(
            org_name=org,
            org_member_id=member,
            email=email,
            is_org_owned_email=prompt_yes_no("isOrgOwnedEmail", True),
            questions_answers=answers,
            passphrase=passphrase,
            total_questions=len(answers),
            minimum_correct_questions=3,
        )
    except BayunAuthError as err:
        if err.response_code == BayunAuthResponseCode.EnableTwoFA:
            if err.session_id:
                state.session = Session(err.session_id, sdk=sdk)
            questions = list(err.security_questions or [])
            state.pending_security_questions = questions
            if questions:
                # Prefer LMS question_id when present; C++ set remaps to 1..N.
                answers = _answers_from_lms_questions(questions)
            session = sdk.register(
                org_name=org,
                org_member_id=member,
                email=email,
                is_org_owned_email=True,
                questions_answers=answers,
                passphrase=passphrase,
                total_questions=max(len(answers), 5),
                minimum_correct_questions=3,
                session_id=err.session_id or "",
            )
        else:
            raise
    if session.response_code == BayunAuthResponseCode.VerifyPassphrase and passphrase:
        session = sdk.validate_passphrase(session=session, passphrase=passphrase)
    elif session.response_code == BayunAuthResponseCode.VerifySecurityQuestions:
        questions = list(getattr(session, "security_questions", None) or [])
        if questions:
            state.pending_security_questions = questions
            answers = _answers_from_lms_questions(questions)
        session = sdk.validate_security_questions(session=session, answers=answers)
    print_session(session)
    state.session = session


def cmd_login_agentic(state: AppState) -> None:
    sdk = require_init(state)
    session = sdk.login(
        org_name=prompt("orgName"),
        org_member_id=prompt("orgMemberId"),
        passcode=prompt("passcode"),
        auto_create=prompt_yes_no("autoCreateMember", False),
        passphrase=prompt("passphrase if prompted later (optional)", "") or None,
    )
    print_session(session)
    state.session = session


def cmd_login_user(state: AppState) -> None:
    sdk = require_init(state)
    try:
        session = sdk.sign_in(
            org_name=prompt("orgName"),
            org_member_id=prompt("orgMemberId"),
            passphrase=prompt("passphrase if needed (optional)", "") or None,
        )
    except BayunAuthError as err:
        if err.session_id:
            state.session = Session(err.session_id, sdk=sdk)
        state.pending_security_questions = list(err.security_questions or [])
        print_session(Session(err.session_id or "", sdk=sdk) if err.session_id else Session("", sdk=sdk))
        print(
            f"BayunAuthError: {err} response_code={err.response_code} "
            f"(use menu 7/8 with saved session / LMS questions)"
        )
        if state.pending_security_questions:
            print(f"LMS returned {len(state.pending_security_questions)} security question(s)")
        return
    print_session(session)
    state.session = session
    state.pending_security_questions = list(
        getattr(session, "security_questions", None) or []
    )
    if session.response_code == BayunAuthResponseCode.VerifySecurityQuestions:
        print("Need menu 8 (validate security questions) using LMS question list.")
    elif session.response_code == BayunAuthResponseCode.VerifyPassphrase:
        print("Need menu 7 (validate passphrase).")


def cmd_validate_passphrase(state: AppState) -> None:
    sdk = require_init(state)
    session = require_session(state)
    session = sdk.validate_passphrase(session=session, passphrase=prompt("passphrase"))
    print_session(session)
    state.session = session


def cmd_validate_security_questions(state: AppState) -> None:
    sdk = require_init(state)
    session = require_session(state)
    questions = list(state.pending_security_questions or [])
    if not questions:
        questions = list(getattr(session, "security_questions", None) or [])
    if questions:
        print(f"Using {len(questions)} LMS security question(s):")
        for i, q in enumerate(questions, start=1):
            print(
                f"  [{getattr(q, 'question_id', i)}] "
                f"{getattr(q, 'question', '')}"
            )
        answers = _answers_from_lms_questions(questions)
    else:
        print(
            "No LMS questions cached — enter questionId/text/answer manually "
            "(prefer login menu 6 first so LMS returns the list)."
        )
        answers = prompt_security_answers(prompt_int("number of answers", 5), for_set=False)
    session = sdk.validate_security_questions(session=session, answers=answers)
    print_session(session)
    state.session = session
    state.pending_security_questions = []

def cmd_authorize_member(state: AppState) -> None:
    sdk = require_init(state)
    org = prompt("orgName")
    member = prompt("orgMemberId")
    pk = prompt("memberPublicKey (empty=fetch unauthorized)", "")
    if not pk:
        pk = sdk.unauthorized_member_public_key(
            org_name=org, org_member_id=member
        )
        print(f"fetched unauthorized key len={len(pk)}")
    code = sdk.authorize_member(
        member_public_key=pk, org_name=org, org_member_id=member
    )
    print(f"authorizeMember code={code}")


def cmd_change_passcode(state: AppState) -> None:
    session = require_session(state)
    resp = session.change_passcode(
        current_passcode=prompt("currentPasscode"),
        new_passcode=prompt("newPasscode"),
    )
    print(f"change_passcode ok={resp is not None}")


def cmd_logout(state: AppState) -> None:
    session = require_session(state)
    session.logout()
    print("logout called")
    if prompt_yes_no("Clear local session?", True):
        state.session = None


def cmd_logout_all(state: AppState) -> None:
    session = require_session(state)
    session.logout_all()
    print("logout_all called")
    if prompt_yes_no("Clear local session?", True):
        state.session = None


def cmd_lock_unlock_text(state: AppState) -> None:
    session = require_session(state)
    text = prompt("plainText", "hello-from-bayun")
    policy = prompt_enc_policy()
    key_pol = prompt_key_policy()
    group_id = ""
    if _is_group_policy(policy):
        group_id = prompt("groupId", state.last_group_id)
    locked = session.lock_text(
        plain_text=text,
        encryption_policy=policy,
        key_generation_policy=key_pol,
        group_id=group_id,
    )
    state.last_locked_text = locked
    print(f"lockedText=\n{locked}")
    if prompt_yes_no("Unlock now?", True):
        print(f"plain=\n{session.unlock_text(locked_text=locked)}")


def cmd_unlock_text_only(state: AppState) -> None:
    session = require_session(state)
    locked = prompt("lockedText (paste)", state.last_locked_text)
    if not locked:
        raise BayunException("lockedText is empty")
    print(f"plain=\n{session.unlock_text(locked_text=locked)}")


def cmd_lock_unlock_data(state: AppState) -> None:
    session = require_session(state)
    text = prompt("binary as text", "binary-hello")
    data = text.encode("utf-8")
    policy = prompt_enc_policy()
    key_pol = prompt_key_policy()
    group_id = ""
    if _is_group_policy(policy):
        group_id = prompt("groupId", state.last_group_id)
    locked = session.lock_data(
        data=data,
        encryption_policy=policy,
        key_generation_policy=key_pol,
        group_id=group_id,
    )
    print(f"lockedDataLen={getattr(locked, 'length', len(getattr(locked, 'data', b'')))}")
    if prompt_yes_no("Unlock now?", True):
        unlocked = session.unlock_data(locked_data=locked.data)
        print(f"plain=\n{unlocked.data.decode('utf-8', errors='replace')}")


def cmd_lock_unlock_file(state: AppState) -> None:
    session = require_session(state)
    path = Path(prompt("file path", str(Path(tempfile.gettempdir()) / "bayun_hello.txt")))
    if not path.is_file():
        path.write_text("file-hello-from-bayun", encoding="utf-8")
        print(f"created {path}")
    policy = prompt_enc_policy()
    key_pol = prompt_key_policy()
    group_id = ""
    if _is_group_policy(policy):
        group_id = prompt("groupId", state.last_group_id)
    locked_path = session.lock_file(
        file_path=str(path),
        encryption_policy=policy,
        key_generation_policy=key_pol,
        group_id=group_id,
    )
    print(f"lockedPath={locked_path}")
    if prompt_yes_no("Unlock now?", True):
        unlocked = session.unlock_file(file_path=locked_path)
        print(f"unlockedPath={unlocked}")
        print(Path(unlocked).read_text(encoding="utf-8"))


def cmd_get_locking_key(state: AppState) -> None:
    session = require_session(state)
    policy = prompt_enc_policy()
    key_pol = prompt_key_policy()
    group_id = ""
    if _is_group_policy(policy):
        group_id = prompt("groupId", state.last_group_id)
    keys = session.get_locking_key(
        encryption_policy=policy,
        key_generation_policy=key_pol,
        group_id=group_id,
    )
    print(f"key len={len(getattr(keys, 'key', '') or '')}")


def cmd_create_group(state: AppState) -> None:
    session = require_session(state)
    name = prompt("groupName", "hello-bayun-group")
    gtype = GroupType.Public if prompt_yes_no("Public group?", False) else GroupType.Private
    created = session.create_group(group_name=name, group_type=gtype)
    gid = created.get_group_id() if hasattr(created, "get_group_id") else ""
    state.last_group_id = gid or state.last_group_id
    print(f"groupId={gid}")


def cmd_get_my_groups(state: AppState) -> None:
    session = require_session(state)
    my = session.get_my_groups()
    groups = list(my.get_groups()) if hasattr(my, "get_groups") else []
    print(f"count={len(groups)}")
    for g in groups:
        gid = getattr(g, "group_id", "")
        print(f"  {gid} name={getattr(g, 'name', '')}")
        if gid:
            state.last_group_id = gid


def cmd_unjoined_public(state: AppState) -> None:
    sdk = require_init(state)
    session = require_session(state)
    resp = sdk.unjoined_public_groups(session=session)
    groups = list(resp.get_groups()) if hasattr(resp, "get_groups") else []
    print(f"count={len(groups)}")
    for g in groups:
        print(f"  {getattr(g, 'group_id', '')}")


def cmd_get_group_by_id(state: AppState) -> None:
    session = require_session(state)
    gid = prompt("groupId", state.last_group_id)
    details = session.get_group_by_id(group_id=gid)
    print(f"groupId={details.get_group_id() if hasattr(details, 'get_group_id') else gid}")


def cmd_join_public(state: AppState) -> None:
    sdk = require_init(state)
    session = require_session(state)
    # Creator org/member optional (JS parity); LMS publicGroupKey supplies them.
    resp = sdk.join_public_group(
        session=session,
        group_id=prompt("groupId", state.last_group_id),
    )
    print(f"joinPublicGroup ok={resp is not None}")


def _prompt_participant() -> GroupParticipant:
    return GroupParticipant(prompt("orgMemberId"), prompt("orgName"))


def cmd_add_participant(state: AppState) -> None:
    sdk = require_init(state)
    session = require_session(state)
    gid = prompt("groupId", state.last_group_id)
    p = _prompt_participant()
    resp = sdk.add_group_participant(
        session=session,
        group_id=gid,
        org_member_id=p.org_member_id,
        org_name=p.org_name,
    )
    print(f"addParticipant ok={resp is not None}")


def cmd_add_participants(state: AppState) -> None:
    sdk = require_init(state)
    session = require_session(state)
    gid = prompt("groupId", state.last_group_id)
    n = prompt_int("how many participants", 1)
    parts = [_prompt_participant() for _ in range(max(n, 1))]
    resp = sdk.add_group_participants(session=session, group_id=gid, participants=parts)
    print(f"addParticipants ok={resp is not None}")


def cmd_remove_participant(state: AppState) -> None:
    sdk = require_init(state)
    session = require_session(state)
    gid = prompt("groupId", state.last_group_id)
    p = _prompt_participant()
    resp = sdk.remove_group_participant(
        session=session,
        group_id=gid,
        org_member_id=p.org_member_id,
        org_name=p.org_name,
    )
    print(f"removeParticipant ok={resp is not None}")


def cmd_remove_participants(state: AppState) -> None:
    session = require_session(state)
    gid = prompt("groupId", state.last_group_id)
    n = prompt_int("how many participants", 1)
    parts = [_prompt_participant() for _ in range(max(n, 1))]
    resp = BayunCore.remove_group_participants(session.session_id, gid, parts)
    print(f"removeParticipants ok={resp is not None}")


def cmd_remove_except_list(state: AppState) -> None:
    session = require_session(state)
    gid = prompt("groupId", state.last_group_id)
    n = prompt_int("keep how many participants", 1)
    parts = [_prompt_participant() for _ in range(max(n, 1))]
    remove_self = prompt_yes_no("also remove calling participant?", False)
    resp = BayunCore.remove_group_participants_except_list(
        session.session_id, gid, parts, remove_self
    )
    print(f"removeExceptList ok={resp is not None}")


def cmd_leave_group(state: AppState) -> None:
    session = require_session(state)
    gid = prompt("groupId", state.last_group_id)
    resp = session.leave_group(group_id=gid)
    print(f"leaveGroup ok={resp is not None}")


def cmd_delete_group(state: AppState) -> None:
    session = require_session(state)
    gid = prompt("groupId", state.last_group_id)
    resp = session.delete_group(group_id=gid)
    print(f"deleteGroup ok={resp is not None}")
    if gid == state.last_group_id:
        state.last_group_id = ""


def cmd_show_state(state: AppState) -> None:
    require_init(state)
    print(f"libraryVersion={Bayun.library_version()}")
    print(f"sessionId={state.session.session_id if state.session else ''}")
    print(f"lastGroupId={state.last_group_id}")
    try:
        print(f"lmsAuthToken(len)={len(BayunCore.get_lms_auth_token() or '')}")
        print(f"lmsAccountKey(len)={len(BayunCore.get_lms_account_key() or '')}")
    except Exception as exc:  # noqa: BLE001
        print(f"(token helpers unavailable: {exc})")


def cmd_restore_tokens(state: AppState) -> None:
    require_init(state)
    auth = prompt("authToken")
    refresh = prompt("refreshToken")
    BayunCore.set_lms_auth_tokens_for_restored_session(auth, refresh)
    print("tokens set for restored session")
    if prompt_yes_no("Also set sessionId now?", True):
        cmd_set_session(state)


def cmd_email_otp(state: AppState) -> None:
    sdk = require_init(state)
    email = prompt("email")
    skipped = sdk.send_email_verification_otp(email=email)
    if not skipped and prompt_yes_no("Verify OTP now?", True):
        sdk.verify_email_otp(email=email, otp=prompt("otp"))
        print("verify_email_otp ok")


def cmd_get_lockbox(state: AppState) -> None:
    sdk = require_init(state)
    session = require_session(state)
    ok = sdk.get_employee_lockbox(session=session)
    print(f"getEmployeeLockbox ok={ok}")


def cmd_recovery_key(_state: AppState) -> None:
    if prompt_yes_no("Serialize a recovery key?", True):
        key = prompt("recoveryKey", "sample-recovery-key")
        kid = prompt_int("recoveryKeyId", 7)
        # Native returns base64 thrift string (JS parity), not bytes.
        blob = BayunCore.serialize_user_recovery_key_file(key, kid)
        preview = blob if len(blob) <= 64 else f"{blob[:64]}…"
        print(f"blob len={len(blob)} preview={preview}")
        if prompt_yes_no("Deserialize same blob?", True):
            print(BayunCore.deserialize_user_recovery_key_file(blob))
    else:
        content = prompt("serialized content (base64 thrift string)")
        print(BayunCore.deserialize_user_recovery_key_file(content))



def _smoke_lock_unlock_and_group(session: Session) -> None:
    plain = "hello-from-bayun"
    locked = session.lock_text(
        plain_text=plain,
        encryption_policy=BayunEncryptionPolicy.ORG,
        key_generation_policy=BayunKeyGenerationPolicy.Default,
    )
    assert session.unlock_text(locked_text=locked) == plain
    print("OK lock_text / unlock_text (ORG)")

    created = session.create_group(
        group_name="hello-bayun-group", group_type=GroupType.Private
    )
    gid = created.get_group_id()
    print(f"OK create_group {gid[:12]}…")
    session.delete_group(group_id=gid)
    print("OK delete_group")




HANDLERS = {
    0: lambda _s: print_menu(),
    1: cmd_initialize,
    2: cmd_set_session,
    3: cmd_register_agentic,
    4: cmd_register_user,
    5: cmd_login_agentic,
    6: cmd_login_user,
    7: cmd_validate_passphrase,
    8: cmd_validate_security_questions,
    9: cmd_authorize_member,
    10: cmd_change_passcode,
    11: cmd_logout,
    12: cmd_lock_unlock_text,
    13: cmd_lock_unlock_data,
    14: cmd_lock_unlock_file,
    15: cmd_get_locking_key,
    16: cmd_create_group,
    17: cmd_get_my_groups,
    18: cmd_unjoined_public,
    19: cmd_get_group_by_id,
    20: cmd_join_public,
    21: cmd_add_participant,
    22: cmd_add_participants,
    23: cmd_remove_participant,
    24: cmd_remove_participants,
    25: cmd_remove_except_list,
    26: cmd_leave_group,
    27: cmd_delete_group,
    28: cmd_show_state,
    29: cmd_restore_tokens,
    30: cmd_email_otp,
    31: cmd_get_lockbox,
    32: cmd_recovery_key,
    33: cmd_unlock_text_only,
    35: cmd_logout_all,
}


def run_interactive(state: AppState) -> int:
    print(f"bayun_sdk_console {Bayun.library_version()}")
    print_menu()
    while True:
        try:
            choice = int(prompt("choice"))
        except ValueError:
            print("enter a number")
            continue
        if choice == 99:
            return 0
        handler = HANDLERS.get(choice)
        if handler is None:
            print("unknown choice")
            continue
        try:
            handler(state)
        except BayunAuthError as exc:
            if exc.session_id and state.sdk is not None:
                state.session = Session(exc.session_id, sdk=state.sdk)
            if exc.security_questions:
                state.pending_security_questions = list(exc.security_questions)
            print(
                f"BayunAuthError: {exc} response_code={exc.response_code} "
                f"native_code={exc.code} error={exc.error}"
            )
            print(f"user_message={exc.user_message()}")
            if state.pending_security_questions:
                print(
                    f"cached {len(state.pending_security_questions)} LMS "
                    f"security question(s) for menu 8"
                )
        except BayunException as exc:
            print(f"BayunException: {exc} native_code={exc.code} error={exc.error}")
            print(f"user_message={exc.user_message()}")
            if exc.error == BayunError.ERROR_INVALID_PASSCODE:
                print("(matched BayunError.ERROR_INVALID_PASSCODE)")
            elif exc.message:
                print(f"user_facing_message={user_facing_message(exc)}")
        except Exception as exc:  # noqa: BLE001
            print(f"Error: {exc}")
            print(f"user_facing_message={user_facing_message(exc)}")


def run_smoke(state: AppState) -> int:
    """Non-interactive: initialize, login with config user, crypto, quit.

    Does not register a new user (email OTP cannot be completed non-interactively).
    Put ORG_NAME / ORG_MEMBER_ID / PASSCODE in config_local.py (or env) first.
    """
    cfg = state.cfg
    missing = [k for k in ("BASE_URL", "APP_ID", "APP_SECRET", "BAYUN_SERVER_PUBLIC_KEY") if not cfg.get(k)]
    if missing:
        print("Missing credentials:", ", ".join(missing))
        return 1
    org = (cfg.get("ORG_NAME") or "").strip()
    member = (cfg.get("ORG_MEMBER_ID") or "").strip()
    passcode = (cfg.get("PASSCODE") or "").strip()
    if not org or not member or not passcode:
        print(
            "Non-interactive --smoke needs ORG_NAME, ORG_MEMBER_ID, and PASSCODE "
            "(register once via the interactive menu with a real email OTP)."
        )
        return 1
    Bayun.reset_instance()
    state.sdk = Bayun.initialize(
        config=BayunConfig(
            base_url=cfg["BASE_URL"],
            app_id=cfg["APP_ID"],
            app_secret=cfg["APP_SECRET"],
            bayun_server_public_key=cfg["BAYUN_SERVER_PUBLIC_KEY"],
            bayun_temp=cfg["BAYUN_TEMP"],
        )
    )
    print(f"OK initialize bayun native {Bayun.library_version()}")
    try:
        session = state.sdk.login(org_name=org, org_member_id=member, passcode=passcode)
        if session.response_code == BayunAuthResponseCode.VerifyPassphrase:
            passphrase = (cfg.get("PASSPHRASE") or "").strip()
            if not passphrase:
                raise BayunException("Login needs PASSPHRASE in config for this account")
            session = state.sdk.validate_passphrase(session=session, passphrase=passphrase)
        elif session.response_code == BayunAuthResponseCode.VerifySecurityQuestions:
            raise BayunException(
                "Login needs security-question answers; use the interactive menu for this account"
            )
        if session.response_code != BayunAuthResponseCode.Success:
            raise BayunException(f"login finished with code {session.response_code}")
        state.session = session
        print_session(session)
        _smoke_lock_unlock_and_group(session)
        session.logout()
        print("OK logout")
        print("All hello_bayun --smoke checks passed.")
        return 0
    except (BayunException, BayunAuthError, AssertionError) as exc:
        print(f"FAIL smoke: {exc}")
        return 2



def main(argv: Optional[list[str]] = None) -> int:
    parser = argparse.ArgumentParser(description="Bayun Python SDK interactive console")
    parser.add_argument(
        "--smoke",
        action="store_true",
        help="Non-interactive login (config user) + crypto/groups smoke test",
    )
    args = parser.parse_args(argv)
    state = AppState(cfg=_load_config())
    if args.smoke:
        return run_smoke(state)
    return run_interactive(state)


if __name__ == "__main__":
    raise SystemExit(main())
