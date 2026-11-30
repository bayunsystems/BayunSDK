# Bayun Admin Integration Demo

Minimal demo of the Bayun JS SDK session API and the Bayun Admin Component.

## What this demo shows

1. **`Bayun.initialize`** — one app per page (`appId`, `appSecret`, `baseURL`, `serverPublicKey`)
2. **`app.signIn`** — agentic member login with passcode and `autoCreateMember: true`
3. **`session.lockText` / `session.unlockText`** — MEMBER encryption policy
4. **`BayunFullApp`** — Admin Component after sign-in
5. **`session.signOut`** — logout
6. **`app.restore`** — resume a persisted account on reload

## Setup

### 1. SDK + Admin Component (already copied)

```text
lib/bayun.js                          ← BayunSDK/JavaScript dist (BASE_KIT)
admincomponent/bayun-admin.es.js
admincomponent/bayun-admin-component.css
admincomponent/bayun-admin.umd.js     ← optional
```

Rebuild and copy:

```bash
# from bayun repo
(cd BayunSDK/JavaScript && npm run build)
(cd AdminComponent && npm run build)
cp BayunSDK/JavaScript/dist/js/bayun.js "Hello World/lib/bayun.js"
cp AdminComponent/dist/bayun-admin.es.js \
   AdminComponent/dist/bayun-admin-component.css \
   AdminComponent/dist/bayun-admin.umd.js \
   "Hello World/admincomponent/"
```

### 2. Configure credentials

Defaults in `config.example.js` match the WebRTC-E2EE test app. Optional override:

```bash
cp config.example.js config.js
```

| Field | Notes |
| --- | --- |
| `appId` | Was `bayunAppId` |
| `appSecret` | Was `bayunAppSecret` |
| `baseURL` | LMS base URL (https, or http on localhost) |
| `serverPublicKey` | Was `bayunServerPublicKey`; commas may replace newlines |

### 3. Run

```bash
npx --yes serve .
```

Open the URL shown (typically `http://localhost:3000`).

## API migration (old → new)

| Old | New |
| --- | --- |
| `BayunCore.init({ bayunAppId, bayunAppSecret, bayunServerPublicKey, ... })` | `Bayun.initialize({ appId, appSecret, serverPublicKey, baseURL, ... })` |
| `bayunCore.loginAgenticMember({ sessionId, ..., successCallback, failureCallback })` | `await app.signIn({ orgName, orgMemberId, passcode, autoCreateMember, staySignedIn })` |
| `bayunCore.loginUserMember(...)` | `await app.signIn({ orgName, orgMemberId })` (no passcode) |
| `bayunCore.logout({ sessionId })` | `await session.signOut()` |
| `bayunCore.lockText({ sessionId, text, ... })` | `await session.lockText({ text, ... })` |
| `bayunCore.unlockText({ sessionId, lockedText })` | `await session.unlockText({ lockedText })` |
| `BayunCore.EncryptionPolicy` | `Bayun.EncryptionPolicy` |
| Pass `sessionId` on every call | Session handle owns the id; do not pass `sessionId` |
| `LocalDataEncryptionMode.EXPLICIT_LOGOUT_MODE` | `staySignedIn: true` under `staySignedIn: "optional"` (or app policy `"always"`) |
| Authorization pending via `authorizeMemberCallback` | Builtin UI rejects with `Bayun.errors.ERROR_MEMBER_AUTHORIZATION_IS_PENDING`; then `app.authorizeMember` + sign in again |

## File layout

```text
Hello World/
├── index.html
├── app.js
├── config.example.js
├── admin-theme-overrides.css
├── styles.css
├── lib/
│   └── bayun.js
└── admincomponent/
    ├── bayun-admin.es.js
    ├── bayun-admin-component.css
    └── bayun-admin.umd.js
```
