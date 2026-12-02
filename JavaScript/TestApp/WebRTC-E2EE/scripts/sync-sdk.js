/**
 * Refresh bayun.js / admin artifacts from BayunCoreSDK when present.
 * If CoreSDK is missing, keep the copies already under src/js/ so the sample still builds.
 */
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const core = path.join(root, "..", "..", "BayunCoreSDK");

const copies = [
  {
    from: path.join(core, "lib", "bayun.js"),
    to: path.join(root, "src", "js", "bayun.js"),
  },
  {
    from: path.join(core, "admin-component", "bayun-admin.es.js"),
    to: path.join(root, "src", "js", "bayunAdmin", "bayun-admin.es.js"),
  },
  {
    from: path.join(core, "admin-component", "bayun-admin-component.css"),
    to: path.join(root, "src", "js", "bayunAdmin", "bayun-admin-component.css"),
  },
];

let synced = 0;
for (const { from, to } of copies) {
  if (!fs.existsSync(from)) {
    if (!fs.existsSync(to)) {
      console.error("Missing SDK file and no local copy:", to);
      process.exit(1);
    }
    continue;
  }
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(from, to);
  synced += 1;
}

if (synced === copies.length) {
  console.log("Synced Bayun SDK + Admin from BayunCoreSDK");
} else if (synced === 0) {
  console.log("Using committed src/js SDK + Admin copies");
} else {
  console.log(`Synced ${synced}/${copies.length} files (rest kept local)`);
}
