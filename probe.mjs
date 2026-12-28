import fs from "node:fs";
import path from "node:path";
const root = process.argv[2];
const out = [];
const needles = [
  "APP_LANGUAGES = [", "APP_LANGUAGES=[", "TRANSLATED_LOCALES", "\"ar\", \"he\"", "\"ar\",\"he\"", "new Set([\"ar\"",
  "var loaded", "new Map([[\"en\"", "function appTranslation(", "catalogFiles", "mobile-catalogs", "mobileCatalog",
  "localeLoaded", "loadLocale", "ar: \"SA\"", "ar: \"العربية\"", "label: \"العربية\"", "\"fa\"", "<div id=\"root\">", "</head>",
];
function walk(d, acc = []) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p, acc); else acc.push(p);
  }
  return acc;
}
const files = walk(root).filter((f) => /\.(js|cjs|mjs|html)$/.test(f));
out.push(`FILES(js/html): ${files.length}`);
for (const f of files) {
  const rel = path.relative(root, f).replace(/\\/g, "/");
  const txt = fs.readFileSync(f, "utf8");
  for (const n of needles) {
    let idx = txt.indexOf(n), count = 0;
    while (idx !== -1) {
      count++;
      if (count <= 2) out.push(`[${rel}] "${n}" @${idx}: ${JSON.stringify(txt.slice(Math.max(0, idx - 120), idx + 160))}`);
      idx = txt.indexOf(n, idx + 1);
    }
    if (count) out.push(`COUNT [${rel}] "${n}" = ${count}`);
  }
}
fs.writeFileSync(process.argv[3], out.join("\n"), "utf8");
console.log("probe lines", out.length);
