import fs from 'node:fs';

const samples = [
  '{window} left',
  '{percent} left',
  'Did you mean {email}?',
  'Remove {count} files from {folder} and {name}',
  '{reason}\n{detail}',
  'Keep {name} private',
  'Thread {title}',
  '{first} and {last}',
  'Error {code}: {reason} in {service}',
  'Invite {name} to {server}',
  'Your {model} limit resets in {time}',
  '{count}',
  'Open {name}',
  'Agents running: {count}',
  '{name} added {count} skills to {workspace}',
  '{count} agents, {count} channels',
];

function maskPlaceholders(text) {
  const names = [];
  for (const m of text.matchAll(/\{(\w+)\}/g)) {
    if (!names.includes(m[1])) names.push(m[1]);
  }
  const masked = text.replace(/\{(\w+)\}/g, (_, n) => `[[${names.indexOf(n)}]]`);
  return { masked, names };
}

function restorePlaceholders(maskedOut, names) {
  // convert persian digits to latin, normalize braces/spaces
  const faDigits = '۰۱۲۳۴۵۶۷۸۹';
  const arDigits = '٠١٢٣٤٥٦٧٨٩';
  let s = maskedOut
    .replace(/[۰-۹]/g, d => String(faDigits.indexOf(d)))
    .replace(/[٠-٩]/g, d => String(arDigits.indexOf(d)));
  // find [[0]], [ [0] ], {{0}}, (0), etc.? Let's see raw first!
  const restored = s.replace(/\[\s*(\d+)\s*\]/g, (_, idx) => {
    const i = Number(idx);
    return i >= 0 && i < names.length ? `{${names[i]}}` : _;
  });
  return restored;
}

const rows = [];
for (const s of samples) {
  const { masked, names } = maskPlaceholders(s);
  const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=fa&dt=t&q=' + encodeURIComponent(masked);
  const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  const d = await r.json();
  const out = d[0].map(x => x[0]).join('');
  rows.push({ en: s, masked, raw: out, restored: restorePlaceholders(out, names) });
}
fs.writeFileSync('.i18n-fa-work/ph-test-result.json', JSON.stringify(rows, null, 2));
