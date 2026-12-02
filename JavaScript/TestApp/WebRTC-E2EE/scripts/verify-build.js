/**
 * Verifies LMS config landed in dist/main.js after build.
 * Usage: node scripts/verify-build.js [appId]
 */
const fs = require("fs");
const path = require("path");
const { buildConfig } = require("../build-config");

const mainJs = path.join(__dirname, "..", "dist", "main.js");
const expectedAppId = process.argv[2] || buildConfig().BAYUN_APP_ID;

if (!fs.existsSync(mainJs)) {
  console.error("dist/main.js not found — run npm run build first");
  process.exit(1);
}

const bundle = fs.readFileSync(mainJs, "utf8");
const config = buildConfig();

if (!bundle.includes(expectedAppId)) {
  console.error("dist/main.js does not contain app id:", expectedAppId);
  console.error("Bundle may be stale or DefinePlugin injection failed.");
  process.exit(1);
}

if (!bundle.includes(config.BASE_URL)) {
  console.error("dist/main.js does not contain base URL:", config.BASE_URL);
  process.exit(1);
}

// The key is a PEM. Deployments pass it with commas in place of newlines, because a
// shell env var cannot keep the line breaks. The first base64 line is contiguous either way.
const keyMarker = config.BAYUN_SERVER_PUBLIC_KEY
  .replace(/-----BEGIN PUBLIC KEY-----/g, "")
  .replace(/-----END PUBLIC KEY-----/g, "")
  .split(/[\s,]+/)
  .find(Boolean);
if (!keyMarker || !bundle.includes(keyMarker)) {
  console.error("dist/main.js does not contain server signing public key body");
  process.exit(1);
}

console.log("verify-build OK:", expectedAppId, config.BASE_URL);
