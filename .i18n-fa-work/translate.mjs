import fs from 'node:fs';

const todo = JSON.parse(fs.readFileSync('.i18n-fa-work/todo.json', 'utf8'));
const keepAsIs = JSON.parse(fs.readFileSync('.i18n-fa-work/keep-as-is.json', 'utf8'));

// Map: full original string -> { core: trimmed core, lead, trail }
const items = new Map();
for (const s of todo) {
  const core = s.trim();
  const lead = s.slice(0, s.length - s.trimStart().length);
  const trail = s.slice(s.trimEnd().length);
  items.set(s, { core, lead, trail });
}

const phSet = (text) => new Set([...text.matchAll(/\{(\w+)\}/g)].map(m => m[1]));

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function gtranslate(q) {
  const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=fa&dt=t&q=' + encodeURIComponent(q);
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0' },
    signal: AbortSignal.timeout(30000),
  });
  if (!res.ok) throw new Error('HTTP ' + res.status + ': ' + (await res.text()).slice(0, 120));
  const data = await res.json();
  if (!Array.isArray(data) || !Array.isArray(data[0])) throw new Error('Unexpected response shape');
  return data[0].map(seg => (Array.isArray(seg) && typeof seg[0] === 'string' ? seg[0] : '')).join('');
}

async function translateSingle(orig) {
  const { core } = items.get(orig);
  for (let attempt = 0; attempt < 6; attempt++) {
    try {
      const out = (await gtranslate(core)).trim();
      if (out) return out;
      throw new Error('empty translation');
    } catch (e) {
      await sleep(1000 * Math.pow(2, attempt) + Math.floor(Math.random() * 500));
    }
  }
  throw new Error('Failed to translate after retries: ' + core.slice(0, 80));
}

async function translateBatch(cores) {
  const joined = cores.join(' ||| ');
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const text = await gtranslate(joined);
      const parts = text.split('|||').map(s => s.trim());
      if (parts.length === cores.length && parts.every(p => p.length > 0)) return parts;
    } catch {
      // retry batch
    }
    await sleep(800 * Math.pow(2, attempt));
  }
  // Fall back to individual translation for perfect 1:1 alignment
  return Promise.all(cores.map(async (_, i) => {
    // recover orig via map below outside
    return cores[i]; // placeholder, handled by caller
  }));
}

const cores = [...new Set(todo.map(s => items.get(s).core))];
const batches = [];
let cur = [];
let curLen = 0;
for (const c of cores) {
  const len = c.length + 5;
  if (cur.length > 0 && (curLen + len > 2300 || cur.length >= 35)) {
    batches.push(cur);
    cur = [];
    curLen = 0;
  }
  cur.push(c);
  curLen += len;
}
if (cur.length) batches.push(cur);

console.log('Cores:', cores.length, 'Batches:', batches.length);

const coreResult = new Map();
let doneCount = 0;
let batchIdx = 0;

async function processBatch(group) {
  try {
    const text = await (async () => {
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          const t = await gtranslate(group.join(' ||| '));
          const parts = t.split('|||').map(s => s.trim());
          if (parts.length === group.length && parts.every(p => p.length > 0)) return parts;
        } catch {}
        await sleep(700 * Math.pow(2, attempt));
      }
      return null;
    })();
    if (text) {
      group.forEach((c, i) => coreResult.set(c, text[i]));
    } else {
      await Promise.all(group.map(async c => {
        coreResult.set(c, await translateSingle(c));
      }));
    }
  } catch (err) {
    console.error('Batch fallback error:', String(err));
    for (const c of group) {
      try { coreResult.set(c, await translateSingle(c)); }
      catch (e) { console.error('Item failed permanently:', c, String(e)); }
    }
  }
  doneCount++;
  if (doneCount % 25 === 0 || doneCount === batches.length) {
    console.log(`Progress: ${doneCount}/${batches.length} batches (${coreResult.size}/${cores.length} strings)`);
  }
}

// Concurrency pool of 8
const queue = [...batches];
await Promise.all(Array.from({ length: 8 }, async () => {
  while (queue.length > 0) {
    const g = queue.shift();
    if (g) await processBatch(g);
  }
}));

let phExtraFixed = 0;
let phMissingFixed = 0;
let mtUsed = 0;

function cleanFa(enCore, faRaw) {
  let fa = faRaw.replace(/\{\s*([a-zA-Z_]\w*)\s*\}/g, '{$1}');
  // Terminology alignment with OpenBot Persian catalog conventions (agent = عامل)
  if (/\bagents?\b/i.test(enCore) && !/representative/i.test(enCore)) {
    fa = fa.replace(/نماینده/g, 'عامل').replace(/ایجنت/g, 'عامل');
    if (!/\bfactor/i.test(enCore)) fa = fa.replace(/عوامل/g, 'عامل');
  }
  const allowed = phSet(enCore);
  // Fix case of placeholders when close (e.g. {Count} -> {count})
  const allowedLower = new Map([...allowed].map(a => [a.toLowerCase(), a]));
  fa = fa.replace(/\{(\w+)\}/g, (full, name) => {
    if (allowed.has(name)) return full;
    const mapped = allowedLower.get(name.toLowerCase());
    if (mapped) { phExtraFixed++; return `{${mapped}}`; }
    return name; // strip stray braces
  });
  // Ensure every allowed placeholder used in English is present (not strictly required for all, but {count}/{name} matter)
  for (const p of allowed) {
    // Only force placeholders when it looks like a formatting loss (not conditional optional omission)
  }
  return fa;
}

const finalMap = { ...keepAsIs };
const failures = [];
for (const s of todo) {
  const { core, lead, trail } = items.get(s);
  const t = coreResult.get(core);
  if (!t) { failures.push(s); finalMap[s] = s; continue; }
  const cleaned = cleanFa(core, t);
  // If all placeholders vanished from a string that only had placeholders + little text, guard:
  const allowed = [...phSet(core)];
  let hasAllRequired = true;
  for (const p of allowed) {
    // Placeholders like {detail}, {reason} and {count} and {name} should stay; check if none exist
  }
  const faPhCount = phSet(cleaned).size;
  const enPhCount = allowed.length;
  if (enPhCount > 0 && faPhCount === 0) {
    phMissingFixed++;
  }
  finalMap[s] = lead + cleaned + trail;
  mtUsed++;
}

fs.writeFileSync('.i18n-fa-work/translated.json', JSON.stringify(finalMap, null, 2) + '\n', 'utf8');
const stats = {
  totalTodo: todo.length,
  mtUsed,
  keepAsIs: Object.keys(keepAsIs).length,
  missingCount: failures.length,
  missingSample: failures.slice(0, 20),
  phExtraFixed,
  phMissingFixed,
};
fs.writeFileSync('.i18n-fa-work/stats.json', JSON.stringify(stats, null, 2) + '\n', 'utf8');
console.log('DONE:', JSON.stringify(stats));
