#!/usr/bin/env bash
# Watch BayunS3 logcat and report SQA register/login outcomes (pass/fail).
set -euo pipefail

PKG="${1:-com.bayun.bayuns3}"
TIMEOUT_SEC="${2:-600}"

adb logcat -c
echo "Watching logcat for $PKG (timeout ${TIMEOUT_SEC}s). Run register → logout → login in the app."
echo "Use a NEW org/email if this account was created before the Shamir/PEM fix."

deadline=$(( $(date +%s) + TIMEOUT_SEC ))
reg_ok=0
login_ok=0
login_fail=0

adb logcat -v time BayunSDK:I BayunSDK-Native:I SecurityQuestionsActivity:I SecurityQuestionsActivity:E "*:S" 2>/dev/null | while IFS= read -r line; do
  echo "$line"
  case "$line" in
    *"Registration flow completed successfully"*) reg_ok=1; echo ">>> PASS: registration completed" ;;
    *"Could not load ECC private key"*|*"Security questions validation failed"*)
      login_fail=1; echo ">>> FAIL: SQA login validation" ;;
    *"validateSecurityQuestions"*Success*|*"responseCode: 1"*"loginWithoutPassword"*)
      ;;
    *"Member List Rendered"*)
      login_ok=1; echo ">>> PASS: Admin member list rendered" ;;
  esac
  if [[ $(date +%s) -ge $deadline ]]; then
    echo "Timeout reached."
    break
  fi
done

if [[ "$login_ok" -eq 1 ]]; then
  exit 0
fi
if [[ "$login_fail" -eq 1 ]]; then
  exit 1
fi
exit 2
