# C++

Standalone C++ SDK (iOS/Android apps should use `iOS/` and `Android/`, not these folders).

| Folder | Contents |
|--------|----------|
| `macOS/` | `include/`, `lib/` (`libbayunrest.dylib` + deps), `test_sdk.cc` |
| `Linux/` | `include/`, `lib/` (`libbayunrest.so` + deps) |

Samples link against the `lib/` next to them (SDK already present). Fill LMS
`YOUR_*` placeholders before running. Prefer `BayunCore::registerMember` /
`BayunCore::signIn`.
