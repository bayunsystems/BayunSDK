# Python

## SDK (for your own app)

Prebuilt wheels in `BayunCoreSDK/wheels/` (native libs bundled).

```bash
cd BayunCoreSDK
./install_and_verify.sh   # Python 3.12, macOS/Linux
```

## Test script (SDK from BayunCoreSDK)

```bash
cd TestApps/hello_bayun
./run.sh                  # installs wheel from ../../BayunCoreSDK/wheels, then runs
# or: cp config_example.py config_local.py  # fill YOUR_* then python hello_bayun.py
```

Public API: `sdk.register(...)` / `sdk.sign_in(...)`.
