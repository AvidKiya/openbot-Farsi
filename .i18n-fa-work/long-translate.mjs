import fs from 'node:fs';

const long = JSON.parse(fs.readFileSync('.i18n-fa-work/long-todo.json', 'utf8'));
const outPath = '.i18n-fa-work/long-translated.json';
const statsPath = '.i18n-fa-work/long-stats.json';

let existing = {};
if (fs.existsSync(outPath)) {
  try { existing = JSON.parse(fs.readFileSync(outPath, 'utf8')) || {}; } catch { existing = {}; }
}
const outMap = { ...existing };

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function tokenize(text, spaced) {
  const tokens = [];
  const put = (val) => `[[${tokens.push(val) - 1}]]`;
  const tok = (inner) => (spaced ? ` ${inner} ` : inner);

  let out = text.replace(/`[^`\n]+`/g, (m) => tok(put(m)));
  out = out.replace(/\{\{\s*\w+\s*\}\}/g, (m) => tok(put(m)));
  out = out.replace(/https?:\/\/[^\s"'<>)]+|\bgithub\.com\/[^\s"'<>)]+/g, (m) => {
    if (tokens.includes(m)) {
      const idx = tokens.indexOf(m);
      return tok(`[[${idx}]]`);
    }
    return tok(put(m));
  });
  out = out.replace(/\{(\w+)\}/g, (_, name) => tok(put(`{${name}}`)));
  return { masked: out, tokens };
}

function detokenize(text, tokens) {
  const faD = '۰۱۲۳۴۵۶۷۸۹';
  const arD = '٠١٢٣٤٥٦٧٨٩';
  const norm = String(text)
    .replace(/[۰-۹]/g, (d) => String(faD.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String(arD.indexOf(d)))
    .replace(/［/g, '[')
    .replace(/］/g, ']');
  const restored = norm.replace(/\[\s*\[?\s*(\d+)\s*\]?\s*\]/g, (m, idx) => {
    const i = Number(idx);
    return i >= 0 && i < tokens.length ? tokens[i] : m;
  });
  // collapse 3+ spaces (from spaced fallback), keep single/double spaces intact
  return restored.replace(/ {3,}/g, '  ');
}

async function gtranslate(q) {
  const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=fa&dt=t&q=' + encodeURIComponent(q);
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0' },
    signal: AbortSignal.timeout(12000),
  });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const data = await res.json();
  if (!Array.isArray(data) || !Array.isArray(data[0])) throw new Error('bad shape');
  return data[0].map((seg) => (Array.isArray(seg) && typeof seg[0] === 'string' ? seg[0] : '')).join('');
}

function postPolish(en, fa) {
  let out = fa.trim();
  if (/\bagents?\b/i.test(en) && !/representative/i.test(en)) {
    out = out
      .replace(/نماینده‌ها/g, 'عامل‌ها')
      .replace(/نمایندگان/g, 'عامل‌ها')
      .replace(/نماینده/g, 'عامل')
      .replace(/ایجنت‌ها/g, 'عامل‌ها')
      .replace(/ایجنت/g, 'عامل');
    if (!/\b(factor|cause)\b/i.test(en)) out = out.replace(/عوامل/g, 'عامل');
  }
  return out;
}

function phSets(core) {
  const phAllowed = new Set([...core.matchAll(/\{(\w+)\}/g)].map((m) => m[1]));
  const dblExpected = (core.match(/\{\{\s*\w+\s*\}\}/g) || []).map((s) => s.replace(/\s+/g, ''));
  const singleExpected = [...core.replace(/\{\{\s*\w+\s*\}\}/g, '').matchAll(/\{(\w+)\}/g)].map((m) => m[1]);
  return { phAllowed, dblExpected, singleExpected };
}

function validate(core, faRaw) {
  const fa = postPolish(core, faRaw);
  if (!fa) return null;
  const { phAllowed, dblExpected, singleExpected } = phSets(core);
  const usedPh = [...fa.matchAll(/(?<!\{)\{(\w+)\}(?!\})/g)].map((m) => m[1]);
  const badPh = usedPh.filter((p) => !phAllowed.has(p));
  const missingPh = singleExpected.filter((p) => !fa.includes(`{${p}}`));
  const faFlat = fa.replace(/\s+/g, '');
  const missingDbl = dblExpected.filter((d) => !faFlat.includes(d));
  if (badPh.length > 0 || missingPh.length > 0 || missingDbl.length > 0) return null;
  return fa;
}

async function translateOne(orig) {
  const lead = orig.match(/^\s*/)[0];
  const trail = orig.match(/\s*$/)[0];
  const core = orig.trim();
  if (!core) return orig;

  const plans = [
    tokenize(core, false),
    tokenize(core, false),
    tokenize(core, true),
    tokenize(core, true),
  ];
  for (let i = 0; i < plans.length; i++) {
    try {
      const raw = await gtranslate(plans[i].masked);
      const fa = validate(core, detokenize(raw, plans[i].tokens));
      if (fa !== null) return lead + fa + trail;
    } catch {}
    await sleep(350 * (i + 1) + Math.floor(Math.random() * 200));
  }
  // Fallback without masking (Google sometimes preserves {name} directly)
  try {
    const raw = await gtranslate(core);
    const fa = validate(core, raw);
    if (fa !== null) return lead + fa + trail;
  } catch {}
  return null;
}

const todo = long.filter((s) => {
  if (!(s in outMap)) return true;
  const v = outMap[s];
  return validate(s, v) === null;
});

console.log(`Starting long pass: ${todo.length} remaining of ${long.length}`);
let done = 0;
const queue = [...todo];

await Promise.all(Array.from({ length: 48 }, async () => {
  while (queue.length > 0) {
    const s = queue.shift();
    const r = await translateOne(s);
    if (r !== null) outMap[s] = r;
    else delete outMap[s];
    done++;
    if (done % 250 === 0) console.log(`Translated ${done}/${todo.length} in this pass`);
  }
}));

const ordered = {};
let missing = 0;
for (const s of long) {
  if (s in outMap && outMap[s]) ordered[s] = outMap[s];
  else missing++;
}
fs.writeFileSync(outPath, JSON.stringify(ordered, null, 2) + '\n', 'utf8');
fs.writeFileSync(statsPath, JSON.stringify({ total: long.length, translated: Object.keys(ordered).length, failed: missing }, null, 2) + '\n', 'utf8');
console.log(`Long pass finished: ${Object.keys(ordered).length}/${long.length}, missing: ${missing}`);
process.exit(missing > 0 ? 1 : 0);
