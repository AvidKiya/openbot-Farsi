import fs from 'node:fs';

const long = JSON.parse(fs.readFileSync('.i18n-fa-work/long-todo.json', 'utf8'));

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

function maskPh(text) {
  const names = [];
  for (const m of text.matchAll(/\{(\w+)\}/g)) {
    if (!names.includes(m[1])) names.push(m[1]);
  }
  const masked = text.replace(/\{(\w+)\}/g, (_, n) => `[[${names.indexOf(n)}]]`);
  return { masked, names };
}

function restorePh(text, names) {
  const faD = '۰۱۲۳۴۵۶۷۸۹';
  const arD = '٠١٢٣٤٥٦٧٨٩';
  const normDigits = text
    .replace(/[۰-۹]/g, (d) => String(faD.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String(arD.indexOf(d)));
  return normDigits.replace(/\[\s*\[?\s*(\d+)\s*\]?\s*\]/g, (m, idx) => {
    const i = Number(idx);
    return i >= 0 && i < names.length ? `{${names[i]}}` : m;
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
  const leadMatch = orig.match(/^\s*/)[0];
  const trailMatch = orig.match(/\s*$/)[0];
  const core = orig.trim();
  const { masked, names } = maskPh(core);
  const phAllowed = new Set([...core.matchAll(/\{(\w+)\}/g)].map(m => m[1]));
  const allowedUrls = core.match(/https?:\/\/[^\s"')\]]+/g) || [];

  for (let attempt = 0; attempt < 6; attempt++) {
    try {
      const raw = await gtranslate(masked);
      const restored = restorePh(raw, names);
      const checkedFa = postPolish(core, restored);
      // verify placeholders
      const usedPh = [...checkedFa.matchAll(/\{(\w+)\}/g)].map(m => m[1]);
      const badPh = usedPh.filter(p => !phAllowed.has(p));
      const missingPh = [...phAllowed].filter(p => !checkedFa.includes(`{${p}}`));
      if (badPh.length === 0 && missingPh.length === 0) {
        return leadMatch + checkedFa + trailMatch;
      }
      // retry on placeholder mismatch
    } catch {
      // retry
    }
    await sleep(700 * Math.pow(2, attempt) + Math.floor(Math.random() * 300));
  }
  // Last-resort: one more attempt, then gentle placeholder fix
  try {
    const raw = await gtranslate(masked);
    let fixed = postPolish(core, restorePh(raw, names));
    // strip unknown braces contents that look like words not allowed
    fixed = fixed.replace(/\{(\w+)\}/g, (m, n) => (phAllowed.has(n) ? m : n));
    for (const p of phAllowed) {
      if (!fixed.includes(`{${p}}`)) fixed = fixed + ` {${p}}`;
    }
    return leadMatch + fixed + trailMatch;
  } catch {
    return null;
  }
}

const outMap = {};
let done = 0;
let failed = 0;
const queue = [...long];

await Promise.all(Array.from({ length: 12 }, async () => {
  while (queue.length > 0) {
    const s = queue.shift();
    const r = await translateOne(s);
    if (r === null) { failed++; outMap[s] = s; } else outMap[s] = r;
    done++;
    if (done % 300 === 0) console.log(`Translated ${done}/${long.length}`);
  }
}));

fs.writeFileSync('.i18n-fa-work/long-translated.json', JSON.stringify(outMap, null, 2) + '\n', 'utf8');
fs.writeFileSync('.i18n-fa-work/long-stats.json', JSON.stringify({ total: long.length, failed }, null, 2) + '\n');
console.log('ALL LONG DONE:', long.length, 'failed:', failed);
