/**
 * Build-time configuration for the WebRTC test app.
 *
 * Values are injected into the webpack bundle via DefinePlugin (see defineEntries).
 * Override with BAYUN_* / BAYUN_E2E_* / GUEST_GROUP_* environment variables.
 *
 * For BAYUN_SERVER_PUBLIC_KEY_B64: pass base64 of the PEM. Decoding runs in Node so
 * newlines do not need shell quoting; comma-separated PEM is also accepted by Bayun.initialize.
 */

function decodeServerPublicKey(encoded) {
  if (!encoded) {
    return DEFAULT_SERVER_PUBLIC_KEY;
  }
  let pem = Buffer.from(encoded.trim(), "base64").toString("utf8");
  // Some exporters print newlines as the two-character sequence \n.
  if (pem.includes("\\n")) {
    pem = pem.replace(/\\n/g, "\n");
  }
  pem = pem.replace(/\n+$/, "\n");
  if (!pem.includes("BEGIN PUBLIC KEY")) {
    throw new Error(
      "BAYUN_SERVER_PUBLIC_KEY_B64 / BAYUN_E2E_SERVER_PUBLIC_KEY_B64 did not decode to a PEM public key.",
    );
  }
  return pem;
}

// Default developer portal. Override with BAYUN_DEV_PORTAL_URL / BAYUN_E2E_DEV_PORTAL_URL.
const DEFAULT_DEV_PORTAL_URL = "https://app.bayun.dev/dev-portal/";

// LMS credentials — set via env or the in-app settings popup.
const DEFAULT_APP_ID = "YOUR_APP_ID";
const DEFAULT_APP_SECRET = "YOUR_APP_SECRET";
const DEFAULT_BASE_URL = "https://YOUR_LMS_HOST/";
const DEFAULT_SERVER_PUBLIC_KEY =
  "-----BEGIN PUBLIC KEY-----,YOUR_BAYUN_SERVER_PUBLIC_KEY_BASE64,-----END PUBLIC KEY-----,";

// Guest SFrame keys — set GUEST_GROUP_* env vars to enable guest join.
const DEFAULT_GUEST_GROUP_KEY = "YOUR_GUEST_GROUP_AES_KEY_BASE64";
const DEFAULT_GUEST_GROUP_PUBLIC_KEY =
  "-----BEGIN PUBLIC KEY-----\nYOUR_GUEST_GROUP_PUBLIC_KEY\n-----END PUBLIC KEY-----";
const DEFAULT_GUEST_GROUP_PRIVATE_KEY =
  "-----BEGIN PRIVATE KEY-----\nYOUR_GUEST_GROUP_PRIVATE_KEY\n-----END PRIVATE KEY-----";

function readDeployEnv(name, e2eName) {
  return process.env[e2eName] || process.env[name] || "";
}

function buildConfig() {
  const appId =
    readDeployEnv("BAYUN_APP_ID", "BAYUN_E2E_APP_ID") || DEFAULT_APP_ID;
  const appSecret =
    readDeployEnv("BAYUN_APP_SECRET", "BAYUN_E2E_APP_SECRET") ||
    DEFAULT_APP_SECRET;
  let baseUrl =
    readDeployEnv("BAYUN_BASE_URL", "BAYUN_E2E_BASE_URL") || DEFAULT_BASE_URL;
  if (!baseUrl.endsWith("/")) {
    baseUrl += "/";
  }

  let devPortalUrl =
    readDeployEnv("BAYUN_DEV_PORTAL_URL", "BAYUN_E2E_DEV_PORTAL_URL") ||
    DEFAULT_DEV_PORTAL_URL;
  if (devPortalUrl && !devPortalUrl.endsWith("/")) {
    devPortalUrl += "/";
  }

  return {
    BAYUN_APP_ID: appId,
    BAYUN_APP_SECRET: appSecret,
    BASE_URL: baseUrl,
    DEV_PORTAL_URL: devPortalUrl,
    BAYUN_SERVER_PUBLIC_KEY: decodeServerPublicKey(
      process.env.BAYUN_E2E_SERVER_PUBLIC_KEY_B64 ||
        process.env.BAYUN_SERVER_PUBLIC_KEY_B64,
    ),
    GUEST_GROUP_KEY:
      process.env.GUEST_GROUP_KEY || DEFAULT_GUEST_GROUP_KEY,
    GUEST_GROUP_PUBLIC_KEY:
      process.env.GUEST_GROUP_PUBLIC_KEY || DEFAULT_GUEST_GROUP_PUBLIC_KEY,
    GUEST_GROUP_PRIVATE_KEY:
      process.env.GUEST_GROUP_PRIVATE_KEY || DEFAULT_GUEST_GROUP_PRIVATE_KEY,
  };
}

function logBuildConfig(config) {
  const usingDefaults =
    config.BAYUN_APP_ID === DEFAULT_APP_ID &&
    config.BAYUN_APP_SECRET === DEFAULT_APP_SECRET &&
    config.BASE_URL === DEFAULT_BASE_URL;

  console.log("[webrtc build-config]");
  console.log("  app id  :", config.BAYUN_APP_ID);
  console.log("  base URL:", config.BASE_URL);
  console.log("  dev portal:", config.DEV_PORTAL_URL || "(unset)");
  console.log(
    "  server key:",
    config.BAYUN_SERVER_PUBLIC_KEY === DEFAULT_SERVER_PUBLIC_KEY
      ? "default"
      : "custom",
  );

  if (process.env.BAYUN_E2E_REQUIRE_DEPLOY_ENV === "1" && usingDefaults) {
    throw new Error(
      "BAYUN_E2E_REQUIRE_DEPLOY_ENV=1 but no BAYUN_E2E_APP_ID / BAYUN_E2E_APP_SECRET / " +
        "BAYUN_E2E_BASE_URL set. Export them before npm run build.",
    );
  }
}

/** DefinePlugin replacements (JSON-stringified for textual substitution). */
function defineEntries() {
  const config = buildConfig();
  logBuildConfig(config);
  return {
    "process.env.BAYUN_APP_ID": JSON.stringify(config.BAYUN_APP_ID),
    "process.env.BAYUN_APP_SECRET": JSON.stringify(config.BAYUN_APP_SECRET),
    "process.env.BAYUN_BASE_URL": JSON.stringify(config.BASE_URL),
    "process.env.BAYUN_DEV_PORTAL_URL": JSON.stringify(config.DEV_PORTAL_URL),
    "process.env.BAYUN_SERVER_PUBLIC_KEY": JSON.stringify(
      config.BAYUN_SERVER_PUBLIC_KEY,
    ),
    "process.env.GUEST_GROUP_KEY": JSON.stringify(config.GUEST_GROUP_KEY),
    "process.env.GUEST_GROUP_PUBLIC_KEY": JSON.stringify(
      config.GUEST_GROUP_PUBLIC_KEY,
    ),
    "process.env.GUEST_GROUP_PRIVATE_KEY": JSON.stringify(
      config.GUEST_GROUP_PRIVATE_KEY,
    ),
  };
}

module.exports = { buildConfig, defineEntries };
