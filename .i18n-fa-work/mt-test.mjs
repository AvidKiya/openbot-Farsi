import fs from 'node:fs';

const samples = [
  'Pooling on',
  'Pooling off',
  '{window} left',
  '{percent} left',
  'Resets in',
  'Could not read usage',
  'Did you mean {email}?',
  'Try again in {count} hours',
  'The {provider} account of the saved API key does not have enough credit for a reply from this model.',
  'Google must verify this account. Verify it in a browser.',
  'Your agents work in threads side by side.',
  'Add agents',
  'Search agents',
  'New chat',
  'Chat history',
  'Start thread',
  'Could not load the threads of this agent.',
  'Thread {title}',
  'The agent starts fresh and can still look up this chat when it needs to. Its setup stays.',
  'Sign in to OpenBot',
  'Settings → Voice',
  'Open {name} in Marketplace, Apps',
  '{reason}\n{detail}',
  'Remove {count} files from the vault',
  'Only the owner can change this setting.',
  'Checking for updates…',
  'Downloading OpenBot {version}',
  'OpenBot is up to date',
  'Restart to update OpenBot',
  'Update available',
  'Later',
  'Not now',
  'Enable usage pooling so team members can share remaining quota.',
  'Invite {name} to {server}',
  '{count} remaining',
  'You have reached your weekly limit',
  'Allow microphone access',
  'Untrusted certificate for {host}',
  'Enter the code shown on {device}',
  'Keep {name} private',
];

// 1) Google with {0},{1} numeric masks
async function googleBatch(list) {
  const allPh = new Set();
  const maskedList = list.map(s => s.replace(/\{(\w+)\}/g, (m, name) => {
    return `__${name}__`;
  }));
  const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=fa&dt=t&q=' + encodeURIComponent(maskedList.join(' ||| '));
  const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  const d = await r.json();
  const text = d[0].map(x => x[0]).join('');
  return text.split('|||').map(x => x.trim());
}

// 2) Edge auth
let token = null;
try {
  const r = await fetch('https://edge.microsoft.com/translate/auth', { signal: AbortSignal.timeout(15000) });
  token = await r.text();
  console.log('Edge token length:', token.length, 'starts with:', token.slice(0, 20));
} catch (e) {
  console.log('Edge auth failed:', String(e));
}

async function msBatch(list, html) {
  const body = list.map(s => {
    if (!html) return { Text: s };
    const withSpan = s.replace(/\{(\w+)\}/g, '<span class="notranslate">{$1}</span>');
    return { Text: withSpan };
  });
  const url = `https://api-edge.cognitive.microsofttranslator.com/translate?api-version=3.0&from=en&to=fa&textType=${html ? 'html' : 'plain'}`;
  const r = await fetch(url, {
    method: 'POST',
    headers: { 'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(20000),
  });
  const t = await r.text();
  if (!r.ok) throw new Error('MS HTTP ' + r.status + ' ' + t.slice(0, 200));
  return JSON.parse(t).map(x => x.translations[0].text);
}

const result = { msPlain: null, msHtml: null, gMask: null, msError: null, gError: null };
try { result.msPlain = await msBatch(samples, false); } catch (e) { result.msError = String(e); console.log(result.msError); }
try { result.msHtml = await msBatch(samples, true); } catch (e) { result.msError = (result.msError || '') + ' | html: ' + String(e); console.log(String(e)); }
try { result.gMask = await googleBatch(samples); } catch (e) { result.gError = String(e); console.log(result.gError); }

const rows = samples.map((s, i) => ({ en: s, msPlain: result.msPlain?.[i], msHtml: result.msHtml?.[i], gMask: result.gMask?.[i] }));
fs.writeFileSync('.i18n-fa-work/mt-test-result.json', JSON.stringify({ msError: result.msError, gError: result.gError, rows }, null, 2));
console.log(JSON.stringify(rows.slice(0, 5), null, 2));
