# WebRTC-E2EE

Bayun end-to-end encryption for WebRTC media (SFrame), plus the Bayun Admin component.

## 1. Credentials

Register at [https://app.bayun.dev/dev-portal/](https://app.bayun.dev/dev-portal/) and create an app. You get a Base URL, Application Id, Application Secret, and Bayun Server Public Key.

Put them in `build-config.js` (the `YOUR_*` defaults), or set:

```bash
export BAYUN_APP_ID=...
export BAYUN_APP_SECRET=...
export BAYUN_BASE_URL=https://YOUR_LMS_HOST/
# optional: BAYUN_SERVER_PUBLIC_KEY_B64=<base64 of PEM>
```

App Id / App Secret can also be changed from the in-app settings icon after the page loads.

## 2. Run

```bash
npm install
npm start
```

Open [http://localhost:8081](http://localhost:8081) (`PORT` overrides the port).

`npm start` builds the app, then serves it. SDK and Admin files under `src/js/` are already included; they refresh from `BayunCoreSDK` automatically when that folder is present.
