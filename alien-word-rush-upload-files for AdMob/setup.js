// Run with:  node setup.js   (npm run setup / npm run update do this for you)
const fs = require("fs");
const path = require("path");
const cfg = JSON.parse(fs.readFileSync("app-config.json", "utf8"));

fs.writeFileSync(
  path.join("www", "admob-config.js"),
  "window.AWR_ADMOB = " + JSON.stringify({
    testing: !!cfg.testing,
    bannerAdUnitId: cfg.bannerAdUnitId
  }) + ";\n"
);
console.log("Wrote www/admob-config.js");

const manifestPath = path.join("android", "app", "src", "main", "AndroidManifest.xml");
if (!fs.existsSync(manifestPath)) {
  console.log("No android folder yet - skipping AndroidManifest step.");
  process.exit(0);
}
let m = fs.readFileSync(manifestPath, "utf8");
m = m.replace(/\s*<meta-data[^>]*com\.google\.android\.gms\.ads\.APPLICATION_ID[^>]*\/>/g, "");
m = m.replace(/<application([^>]*)>/, (all) =>
  all + '\n        <meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="' + cfg.appId + '"/>');
if (!m.includes("com.google.android.gms.permission.AD_ID")) {
  m = m.replace(/<manifest([^>]*)>/, (all) =>
    all + '\n    <uses-permission android:name="com.google.android.gms.permission.AD_ID"/>');
}
fs.writeFileSync(manifestPath, m);
console.log("AndroidManifest.xml updated with AdMob App ID: " + cfg.appId);
