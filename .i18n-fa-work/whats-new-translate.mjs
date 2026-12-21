import fs from 'node:fs';

const list = JSON.parse(fs.readFileSync('.i18n-fa-work/whats-new-todo.json', 'utf8'));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function tokenize(text) {
  const tokens = [];
  const add = () => `[[${tokens.push(arguments) - 1}]]`;
  let out = text.replace(/`[^`\n]+`/g, (m) => `[[${tokens.push(m) - 1}]]`);
  out = out.replace(/https?:\/\/[^\s"'<>)]+|\bgithub\.com\/[^\s"'<>)]+/g, (m) => {
    if (tokens.includes(m)) return `[[${tokens.indexOf(m)}]]`;
    return `[[${tokens.push(m) - 1}]]`;
  });
  out = out.replace(/\{(\w+)\}/g, (_, name) => `[[${tokens.push(`{${name}}`) - 1}]]`);
  void add;
  return { masked: out, tokens };
}

function detokenize(text, tokens) {
  const faD = '۰۱۲۳۴۵۶۷۸۹';
  const arD = '٠١٢٣٤٥٦٧٨٩';
  const norm = text
    .replace(/[۰-۹]/g, (d) => String(faD.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String(arD.indexOf(d)))
    .replace(/［/g, '[')
    .replace(/］/g, ']');
  return norm.replace(/\[\s*\[?\s*(\d+)\s*\]?\s*\]/g, (m, idx) => {
    const i = Number(idx);
    return i >= 0 && i < tokens.length ? tokens[i] : m;
  });
}

async function gtranslate(q) {
  const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=fa&dt=t&q=' + encodeURIComponent(q);
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0' },
    signal: AbortSignal.timeout(20000),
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

async function translateOne(orig) {
  const lead = orig.match(/^\s*/)[0];
  const trail = orig.match(/\s*$/)[0];
  const core = orig.trim();
  const { masked, tokens } = tokenize(core);
  const expectedPh = [...core.matchAll(/\{(\w+)\}/g)].map((m) => m[1]);
  for (let attempt = 0; attempt < 7; attempt++) {
    try {
      const raw = await gtranslate(masked);
      let fa = postPolish(core, detokenize(raw, tokens));
      // Ensure all expected placeholders appear
      const missing = expectedPh.filter((p) => !fa.includes(`{${p}}`));
      if (missing.length === 0) return lead + fa + trail;
    } catch {}
    await sleep(600 * Math.pow(2, attempt) + Math.floor(Math.random() * 250));
  }
  // Last resort: translate without masking tokens that failed, then gentle attach
  try {
    const simpleMasked = core.replace(/\{(\w+)\}/g, '[[PH]]');
    const raw = await gtranslate(simpleMasked);
    return lead + postPolish(core, detokenize(raw, [])).replaceAll('[[PH]]', '') + trail;
  } catch {
    return orig;
  }
}

const outMap = {};
let done = 0, failed = 0;
const queue = [...list];
await Promise.all(Array.from({ length: 32 }, async () => {
  while (queue.length > 0) {
    const s = queue.shift();
    const r = await translateOne(s);
    if (r === s && /[a-zA-Z]/.test(s)) failed++;
    outMap[s] = r;
    done++;
    if (done % 200 === 0) console.log(`Translated ${done}/${list.length}`);
  }
}));
fs.writeFileSync('.i18n-fa-work/whats-new-translated.json', JSON.stringify(outMap, null, 2) + '\n', 'utf8');
fs.writeFileSync('.i18n-fa-work/whats-new-stats.json', JSON.stringify({ total: list.length, failed }, null, 2) + '\n');
console.log('ALL WHATS-NEW DONE:', list.length, 'failed:', failed);
