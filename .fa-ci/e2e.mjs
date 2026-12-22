import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { spawn, spawnSync } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const WS = process.env.FA_WS_MODULE || "ws";
const WebSocket = require(WS);

const ROOT = process.env.GITHUB_WORKSPACE || process.cwd();
const OUT_DIR = process.env.FA_OUT_DIR || path.join(ROOT, "fa-out");
const PERSIANIZER = path.join(ROOT, "Persianizer.exe");
const LOCALAPPDATA = process.env.LOCALAPPDATA || path.join(process.env.USERPROFILE || "C:\\Users\\runneradmin", "AppData", "Local");
const APPDATA = process.env.APPDATA || path.join(process.env.USERPROFILE || "C:\\Users\\runneradmin", "AppData", "Roaming");
const PREF_FILE = path.join(APPDATA, "OpenBot", "openbot-language-preference-v1.json");
const BACKUPS_ROOT = path.join(LOCALAPPDATA, "OpenBotPersianizer", "backups");

const OFFICIAL = {
  v092: {
    label: "0.92.0",
    url: "https://github.com/openbot-hub/openbot/releases/download/v0.92.0/OpenBot-0.92.0-x64.exe",
    installer: "OpenBot-0.92.0-x64.exe",
    exeSha: "5e176c4c45488c739e7d71ebe9ee5b23ecdd0054e461ac547e18096c2d9ba822",
    asarSha: "4d7363f48fda85a736d67beb9afa2da16b98b9e9da9a0e026dd3b1083b87804c",
    exeSize: 250793080,
    asarSize: 196864683,
  },
  v094: {
    label: "0.94.0",
    url: "https://github.com/openbot-hub/openbot/releases/download/v0.94.0/OpenBot-0.94.0-x64.exe",
    installer: "OpenBot-0.94.0-x64.exe",
    exeSha: "abe04b51be7f9f7b6b68d2ab3967f740eaa5a7f164aaf4de5583297f2df7ac5d",
    asarSha: "2e4e00da3c8c0ce4486cf31d7af0ac631b30a7259e6af158bdb8b87a13977990",
    exeSize: 250917496,
    asarSize: 240432970,
  },
};

fs.mkdirSync(OUT_DIR, { recursive: true });
const summary = { steps: [], cdpResults: {}, startedAt: new Date().toISOString() };

function log(...a) {
  console.log(...a);
}
function sha256(p) {
  const h = crypto.createHash("sha256");
  const fd = fs.openSync(p, "r");
  try {
    const buf = Buffer.allocUnsafe(4 * 1024 * 1024);
    let n;
    while ((n = fs.readSync(fd, buf, 0, buf.length, null)) > 0) h.update(buf.subarray(0, n));
  } finally {
    fs.closeSync(fd);
  }
  return h.digest("hex");
}
function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}
function assert(cond, msg) {
  if (!cond) throw new Error("ASSERT FAILED: " + msg);
}

function runTool(label, cmd, args, opts = {}) {
  log(`\n$ [${label}] ${cmd} ${args.join(" ")}`);
  const r = spawnSync(cmd, args, Object.assign({ encoding: "utf8", timeout: 600000, maxBuffer: 64 * 1024 * 1024, windowsHide: true }, opts));
  if (r.stdout) log(r.stdout.trim());
  if (r.stderr) log("[stderr] " + r.stderr.trim());
  if (r.error) log("[spawn error] " + r.error.message);
  log(`[exit=${r.status} signal=${r.signal}]`);
  if (opts.allowFail !== true && r.status !== 0) {
    throw new Error(`Command failed (${label}): ${cmd} exited ${r.status}`);
  }
  return r;
}

function killOpenBot() {
  spawnSync("taskkill.exe", ["/IM", "OpenBot.exe", "/T", "/F"], { stdio: "ignore", timeout: 30000 });
}

function candidateInstallDirs() {
  const dirs = [
    path.join(LOCALAPPDATA, "Programs", "OpenBot"),
    path.join(process.env.ProgramFiles || "C:\\Program Files", "OpenBot"),
  ];
  if (process.env["ProgramFiles(x86)"]) dirs.push(path.join(process.env["ProgramFiles(x86)"], "OpenBot"));
  try {
    const reg = spawnSync("reg.exe", ["query", "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall", "/s"], { encoding: "utf8", timeout: 30000, windowsHide: true });
    if (reg.stdout) {
      for (const line of reg.stdout.split(/\r?\n/)) {
        const m = line.match(/^\s+(InstallLocation|DisplayIcon)\s+REG_\w+\s+(.+)$/);
        if (m) {
          let p = m[2].trim().replace(/^"|"$/g, "");
          if (p.toLowerCase().endsWith(".exe")) p = path.dirname(p);
          if (p) dirs.push(p);
        }
      }
    }
  } catch {}
  return Array.from(new Set(dirs));
}

function findDirWithHashes(exeSha, asarSha) {
  for (const d of candidateInstallDirs()) {
    const ex = path.join(d, "OpenBot.exe");
    const ar = path.join(d, "resources", "app.asar");
    if (fs.existsSync(ex) && fs.existsSync(ar)) {
      try {
        const sAr = sha256(ar);
        if (sAr === asarSha) {
          const sEx = sha256(ex);
          if (sEx === exeSha) return d;
          log(`Dir ${d} has matching asar but exe sha=${sEx}`);
        }
      } catch {}
    }
  }
  return null;
}

async function waitForAsarAtLeastOnce(dirHint) {
  // Wait until resources\app.asar exists and is non-trivial size and stable
  const deadline = Date.now() + 120000;
  while (Date.now() < deadline) {
    for (const d of candidateInstallDirs()) {
      if (dirHint && d.toLowerCase() !== dirHint.toLowerCase()) continue;
      const ar = path.join(d, "resources", "app.asar");
      const ex = path.join(d, "OpenBot.exe");
      if (fs.existsSync(ar) && fs.existsSync(ex) && fs.statSync(ar).size > 150000000) {
        const s1 = fs.statSync(ar).size;
        await sleep(2500);
        if (fs.existsSync(ar) && fs.statSync(ar).size === s1) return d;
      }
    }
    await sleep(3000);
  }
  return null;
}

async function downloadInstallers() {
  const dlDir = path.join(process.env.RUNNER_TEMP || "C:\\Temp", "fa-dl");
  fs.mkdirSync(dlDir, { recursive: true });
  for (const k of ["v092", "v094"]) {
    const info = OFFICIAL[k];
    info.localInstaller = path.join(dlDir, info.installer);
    runTool("download " + k, "curl.exe", ["-fL", "--retry", "4", "--connect-timeout", "30", "-sS", "-o", info.localInstaller, info.url]);
    const st = fs.statSync(info.localInstaller);
    log(`Downloaded ${info.installer}: ${st.size} bytes`);
    assert(st.size > 200000000, "installer size plausible for " + k);
  }
  // Also download SHA256SUMS-windows.txt for traceability
  for (const tag of ["v0.92.0", "v0.94.0"]) {
    const outF = path.join(OUT_DIR, `SHA256SUMS-${tag}-windows.txt`);
    runTool("sha sums " + tag, "curl.exe", ["-fL", "--retry", "3", "-sS", "-o", outF, `https://github.com/openbot-hub/openbot/releases/download/${tag}/SHA256SUMS-windows.txt`], { allowFail: true });
  }
}

async function nsisInstall(key) {
  const info = OFFICIAL[key];
  killOpenBot();
  await sleep(1500);
  log(`\n=== Silent NSIS install for ${info.label} (/S) ===`);
  // Use PowerShell Start-Process -Wait so child NSIS processes are also awaited.
  const psCmd = `$p = Start-Process -FilePath '${info.localInstaller.replace(/'/g, "''")}' -ArgumentList '/S' -PassThru -Wait; Write-Host ('NSIS exit code: ' + $p.ExitCode)`;
  runTool("NSIS /S " + key, "powershell.exe", ["-NoLogo", "-NoProfile", "-Command", psCmd], { allowFail: true, timeout: 420000 });
  let found = findDirWithHashes(info.exeSha, info.asarSha);
  if (!found) {
    const d = await waitForAsarAtLeastOnce(null);
    await sleep(5000);
    found = findDirWithHashes(info.exeSha, info.asarSha);
  }
  if (!found) {
    log("NSIS silent install did not produce expected pristine hashes in candidate dirs. Trying 7z extraction of app-64.7z as fallback...");
    const destDir = path.join(process.env.RUNNER_TEMP || "C:\\Temp", "fa-nsis-7z-" + key);
    fs.rmSync(destDir, { recursive: true, force: true });
    fs.mkdirSync(destDir, { recursive: true });
    const sevenZ = "C:\\Program Files\\7-Zip\\7z.exe";
    runTool("7z extract app-64.7z", sevenZ, ["e", "-y", info.localInstaller, "app-64.7z", `-o${destDir}`], { allowFail: true });
    const pkg7z = path.join(destDir, "app-64.7z");
    assert(fs.existsSync(pkg7z), "app-64.7z extracted from installer");
    const installDir = path.join(process.env.RUNNER_TEMP || "C:\\Temp", "fa-7z-install", key);
    fs.rmSync(installDir, { recursive: true, force: true });
    fs.mkdirSync(installDir, { recursive: true });
    runTool("7z unpack app-64", sevenZ, ["x", "-y", pkg7z, `-o${installDir}`]);
    const ex = path.join(installDir, "OpenBot.exe");
    const ar = path.join(installDir, "resources", "app.asar");
    log("7z-installed hashes: exe=" + sha256(ex) + " asar=" + sha256(ar));
    assert(sha256(ex) === info.exeSha, "7z-extracted OpenBot.exe sha matches official " + key);
    assert(sha256(ar) === info.asarSha, "7z-extracted app.asar sha matches official " + key);
    summary.steps.push(`${key} installed via 7z fallback into ${installDir} (exact official hashes)`);
    return installDir;
  }
  log(`Installed official ${info.label} at ${found} — OpenBot.exe and app.asar SHA-256 match official releases EXACTLY.`);
  summary.steps.push(`${key} NSIS installed at ${found} (exact official hashes)`);
  return found;
}

function runPersianizer(label, args, envExtra = {}) {
  log(`\n=== Run Persianizer [${label}]: ${args.join(" ")} ===`);
  const r = spawnSync(PERSIANIZER, args, {
    encoding: "utf8",
    timeout: 360000,
    windowsHide: false,
    env: Object.assign({}, process.env, envExtra),
    maxBuffer: 32 * 1024 * 1024,
  });
  log(r.stdout || "");
  if (r.stderr) log("[Persianizer stderr]\n" + r.stderr);
  if (r.error) log("[Persianizer spawn error] " + r.error.stack);
  log(`[Persianizer exit=${r.status}]`);
  assert(r.status === 0, `Persianizer [${label}] exited with ${r.status}`);
  return r;
}

function assertDirPatched(installDir, origExeSha, origAsarSha, label) {
  const ex = path.join(installDir, "OpenBot.exe");
  const ar = path.join(installDir, "resources", "app.asar");
  const exSha = sha256(ex);
  const arSha = sha256(ar);
  log(`[${label}] installed OpenBot.exe sha=${exSha}`);
  log(`[${label}] installed app.asar sha=${arSha}`);
  assert(arSha !== origAsarSha, `${label}: app.asar was modified by patcher`);
  assert(exSha !== origExeSha, `${label}: OpenBot.exe was modified by patcher (integrity hash updated)`);
  assert(fs.existsSync(PREF_FILE), "language preference file exists at " + PREF_FILE);
  const pref = JSON.parse(fs.readFileSync(PREF_FILE, "utf8"));
  assert(pref && pref.version === 1 && pref.language === "fa", "pref JSON is {version:1, language:'fa'}: " + JSON.stringify(pref));
}

function assertDirOriginal(installDir, exeSha, asarSha, label) {
  const ex = path.join(installDir, "OpenBot.exe");
  const ar = path.join(installDir, "resources", "app.asar");
  const exShaNow = sha256(ex);
  const arShaNow = sha256(ar);
  log(`[${label}] restored OpenBot.exe sha=${exShaNow}`);
  log(`[${label}] restored app.asar sha=${arShaNow}`);
  assert(exShaNow === exeSha, `${label}: restored OpenBot.exe SHA-256 matches official pristine EXACTLY`);
  assert(arShaNow === asarSha, `${label}: restored app.asar SHA-256 matches official pristine EXACTLY`);
}

function dumpOpenBotLogs() {
  try {
    const logDir = path.join(APPDATA, "OpenBot", "logs");
    if (!fs.existsSync(logDir)) {
      log("[OpenBot logs] directory not present: " + logDir);
      return;
    }
    const files = fs.readdirSync(logDir).map((f) => ({ f, mtime: fs.statSync(path.join(logDir, f)).mtimeMs }))
      .sort((a, b) => b.mtime - a.mtime).slice(0, 2);
    for (const { f } of files) {
      const txt = fs.readFileSync(path.join(logDir, f), "utf8");
      log(`--- tail of ${f} (last 6000 chars) ---\n` + txt.slice(-6000));
    }
  } catch (e) {
    log("[OpenBot logs read error] " + e.message);
  }
}

const EVAL_EXPR = `JSON.stringify((() => {
  try {
    const txt = (document.body && document.body.innerText) || '';
    const allText = document.body ? document.body.textContent || '' : '';
    return {
      url: location.href,
      title: document.title,
      lang: document.documentElement.lang,
      dir: document.documentElement.dir,
      computedDir: document.body ? getComputedStyle(document.body).direction : null,
      faCharsVisible: (txt.match(/[\\u0600-\\u06FF]/g) || []).length,
      faCharsDom: (allText.match(/[\\u0600-\\u06FF]/g) || []).length,
      hasFarsiWord: txt.includes('\\u0641\\u0627\\u0631\\u0633\\u06cc') || allText.includes('\\u0641\\u0627\\u0631\\u0633\\u06cc'),
      hasBrand: !!document.querySelector('.fa-brand'),
      brandRan: !!window.__faBrandRan,
      hasLogoImg: !!document.querySelector('img.account-login-logo'),
      vazirLoaded: document.fonts ? document.fonts.check('16px VazirFA') : null,
      sample: txt.replace(/\\s+/g, ' ').slice(0, 400)
    };
  } catch (e) {
    return { error: String(e) };
  }
})())`;

async function evaluateOnTarget(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl, { perMessageDeflate: false, handshakeTimeout: 10000 });
    let nextId = 1;
    const pending = new Map();
    const timer = setTimeout(() => {
      try { ws.terminate(); } catch {}
      reject(new Error("WS/CDP timeout on " + wsUrl));
    }, 15000);
    ws.on("message", (raw) => {
      let msg;
      try { msg = JSON.parse(raw.toString()); } catch { return; }
      if (msg.id && pending.has(msg.id)) {
        const { res, rej } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) rej(new Error(JSON.stringify(msg.error)));
        else res(msg.result);
      }
    });
    ws.on("error", (e) => { clearTimeout(timer); reject(e); });
    ws.on("open", async () => {
      const call = (method, params = {}) => new Promise((res, rej) => {
        const id = nextId++;
        pending.set(id, { res, rej });
        ws.send(JSON.stringify({ id, method, params }));
      });
      try {
        await call("Runtime.enable");
        await call("Page.enable");
        const r = await call("Runtime.evaluate", { expression: EVAL_EXPR, returnByValue: true });
        const val = r && r.result && r.result.value ? JSON.parse(r.result.value) : null;
        resolve({
          close: () => { clearTimeout(timer); try { ws.close(); } catch {} },
          capturePng: async (filePath) => {
            const shot = await call("Page.captureScreenshot", { format: "png" });
            if (shot && shot.data) fs.writeFileSync(filePath, Buffer.from(shot.data, "base64"));
          },
          val,
        });
      } catch (e) {
        clearTimeout(timer);
        try { ws.close(); } catch {}
        reject(e);
      }
    });
  });
}

async function verifyPersianViaCdp(port, label, installDir) {
  log(`\n================ LAUNCHING PATCHED OpenBot FOR CDP CHECK [${label}] (port ${port}) ================`);
  killOpenBot();
  await sleep(1500);
  const exe = (installDir ? [path.join(installDir, "OpenBot.exe")] : []).concat(candidateInstallDirs().map((d) => path.join(d, "OpenBot.exe"))).find((p) => fs.existsSync(p));
  assert(exe, "OpenBot.exe found for launching");
  const outLog = fs.openSync(path.join(OUT_DIR, label + "-stdout.log"), "w");
  const child = spawn(exe, [`--remote-debugging-port=${port}`, "--remote-debugging-address=127.0.0.1"], {
    stdio: ["ignore", outLog, outLog],
    env: Object.assign({}, process.env),
  });
  let exited = null;
  child.on("exit", (code, sig) => { exited = { code, sig }; });

  const deadline = Date.now() + 150000;
  let targets = [];
  let connected = [];
  let lastGood = null;

  try {
    while (Date.now() < deadline) {
      if (exited) {
        log(`[${label}] OpenBot.exe exited early: ${JSON.stringify(exited)}`);
        break;
      }
      try {
        const res = await fetch(`http://127.0.0.1:${port}/json/list`);
        if (res.ok) {
          targets = await res.json();
          const pages = targets.filter((t) => t.type === "page" && t.webSocketDebuggerUrl);
          const nextConnected = [];
          for (const t of pages) {
            try {
              const handle = await evaluateOnTarget(t.webSocketDebuggerUrl);
              nextConnected.push(handle);
            } catch (e) {
              log(`[${label}] target connect error (${t.url}): ${e.message}`);
            }
          }
          connected.forEach((h) => h.close());
          connected = nextConnected;
          if (pages.length > 0 && connected.length > 0) {
            const states = [];
            for (const h of connected) {
              states.push(h.val);
              if (h.val && h.val.lang === "fa" && h.val.dir === "rtl" && (h.val.faCharsVisible > 0 || h.val.faCharsDom > 0) && h.val.hasBrand && h.val.hasLogoImg) {
                lastGood = { handle: h, val: h.val };
                break;
              }
            }
            log(`[${label}] CDP page states: ${JSON.stringify(states)}`);
            if (lastGood) break;
          }
        }
      } catch {}
      await sleep(2500);
    }

    const pngPath = path.join(OUT_DIR, label + ".png");
    if (lastGood) {
      try {
        await lastGood.handle.capturePng(pngPath);
        log(`[${label}] Screenshot saved: ${pngPath} (${fs.statSync(pngPath).size} bytes)`);
      } catch (e) {
        log(`[${label}] Screenshot failed: ${e.message}`);
      }
      summary.cdpResults[label] = lastGood.val;
      log(`[${label}] VERIFIED: document.documentElement.lang=${lastGood.val.lang}, dir=${lastGood.val.dir}, Persian chars visible=${lastGood.val.faCharsVisible}, hasFarsiWord=${lastGood.val.hasFarsiWord}`);
    } else {
      summary.cdpResults[label] = { ok: false };
      throw new Error(`CDP verification failed for ${label}: did not observe html lang='fa', dir='rtl' with Persian text.`);
    }
  } finally {
    connected.forEach((h) => h.close());
    killOpenBot();
    try { child.kill("SIGKILL"); } catch {}
    try { fs.closeSync(outLog); } catch {}
    await sleep(1500);
    if (lastGood === null) dumpOpenBotLogs();
  }
}

async function testPowerShellScriptParse() {
  const { PS_SCRIPT } = require(path.join(ROOT, ".fa-ci", "src", "gui.cjs"));
  const psFile = path.join(process.env.RUNNER_TEMP || "C:\\Temp", "fa-gui-check.ps1");
  fs.writeFileSync(psFile, PS_SCRIPT, "utf8");
  const cmd =
    `$code = [System.IO.File]::ReadAllText('${psFile.replace(/'/g, "''")}', [System.Text.Encoding]::UTF8); ` +
    `$sb = [scriptblock]::Create($code); ` +
    `Write-Output ('PS_PARSE_OK scriptchars=' + $code.Length + ' tokens=' + ($sb.ToString().Length))`;
  const r = spawnSync("powershell.exe", ["-NoLogo", "-NoProfile", "-Command", cmd], { encoding: "utf8", timeout: 60000, windowsHide: true });
  log(r.stdout || "");
  if (r.stderr) log("[PS parse stderr] " + r.stderr);
  assert(r.status === 0 && (r.stdout || "").includes("PS_PARSE_OK"), "PS_SCRIPT parses cleanly under Windows PowerShell 5.1");
  summary.steps.push("PS_SCRIPT syntax verified in Windows PowerShell 5.1");
}

async function main() {
  log("Environment summary: " + JSON.stringify({
    node: process.version,
    platform: process.platform,
    arch: process.arch,
    APPDATA,
    LOCALAPPDATA,
    PREF_FILE,
  }));
  await testPowerShellScriptParse();
  await downloadInstallers();

  // 1) Official 0.92 -> patch -> CDP Persian check
  let installDir = await nsisInstall("v092");
  log("Install dir: " + installDir);
  runPersianizer("apply 0.92 auto-detect", ["--auto"]);
  assertDirPatched(installDir, OFFICIAL.v092.exeSha, OFFICIAL.v092.asarSha, "0.92 CLI");
  await verifyPersianViaCdp(9222, "patched-092", installDir);
  summary.steps.push("0.92.0 patched via --auto auto-detect, Persian RTL verified via CDP in real OpenBot.exe");

  // 2) Official NSIS 0.94 upgrade over patched 0.92 -> Persian gone -> re-run same Persianizer -> Persian restored on 0.94
  killOpenBot();
  await sleep(2000);
  log("\n=== Upgrading patched 0.92 -> official 0.94.0 via NSIS ===");
  const installDir94 = await nsisInstall("v094");
  log("Install dir after 0.94 NSIS upgrade: " + installDir94 + " (was " + installDir + ")");
  assertDirOriginal(installDir94, OFFICIAL.v094.exeSha, OFFICIAL.v094.asarSha, "after NSIS 0.94 update (before re-patch)");
  summary.steps.push("Official NSIS 0.94 upgrade overwrote patched files with pristine official 0.94 (exact sha256)");

  // Ensure pref file state may have been touched; Persianizer must re-apply cleanly and create fresh backup for 0.94
  runPersianizer("re-apply after update to 0.94", ["--auto"]);
  assertDirPatched(installDir94, OFFICIAL.v094.exeSha, OFFICIAL.v094.asarSha, "0.94 re-applied CLI");
  const bAsar = path.join(BACKUPS_ROOT, OFFICIAL.v094.asarSha, "app.asar");
  assert(fs.existsSync(bAsar) && sha256(bAsar) === OFFICIAL.v094.asarSha, "fresh pristine backup of 0.94 app.asar exists and sha matches");
  await verifyPersianViaCdp(9223, "patched-094", installDir94);
  summary.steps.push("0.94.0 re-patched by SAME Persianizer after update (fresh backup), Persian RTL verified via CDP");

  // 3) Restore on 0.94 via CLI -> exact official SHA-256
  runPersianizer("restore 0.94 CLI", ["--restore"]);
  assertDirOriginal(installDir94, OFFICIAL.v094.exeSha, OFFICIAL.v094.asarSha, "0.94 restore CLI");
  assert(!fs.existsSync(PREF_FILE), "language pref removed on restore when none existed originally");
  summary.steps.push("Restore (--restore) returned OpenBot.exe and app.asar to exact official 0.94.0 SHA-256");

  // 4) Full GUI self-test (WinForms Persian window opens, clicks button, patches, closes with status done)
  runPersianizer("GUI selftest apply on 0.94", ["--selftest-gui", "--dir=" + installDir94], { FA_GUI_SELFTEST_ACTION: "APPLY" });
  assertDirPatched(installDir94, OFFICIAL.v094.exeSha, OFFICIAL.v094.asarSha, "0.94 GUI apply");
  summary.steps.push("WinForms Persian GUI selftest applied Persian successfully (GUI -> PowerShell -> core pipeline)");

  // 5) GUI self-test RESTORE path (RESTORE action -> confirm skipped in test mode -> exact restore)
  runPersianizer("GUI selftest restore on 0.94", ["--selftest-gui", "--dir=" + installDir94], { FA_GUI_SELFTEST_ACTION: "RESTORE" });
  assertDirOriginal(installDir94, OFFICIAL.v094.exeSha, OFFICIAL.v094.asarSha, "0.94 GUI restore");
  summary.steps.push("GUI restore path returned exact official 0.94.0 hashes");

  // Also verify 0.92 restore exactness quickly by reinstalling 0.92 -> apply -> restore
  const installDir092b = await nsisInstall("v092");
  runPersianizer("apply 0.92 for 0.92-restore check", ["--auto", "--dir=" + installDir092b]);
  assertDirPatched(installDir092b, OFFICIAL.v092.exeSha, OFFICIAL.v092.asarSha, "0.92 b");
  runPersianizer("restore 0.92 CLI", ["--restore", "--dir=" + installDir092b]);
  assertDirOriginal(installDir092b, OFFICIAL.v092.exeSha, OFFICIAL.v092.asarSha, "0.92 restore CLI");
  summary.steps.push("Restore on 0.92.0 also returned exact official 0.92.0 SHA-256 for both OpenBot.exe and app.asar");

  summary.ok = true;
  fs.writeFileSync(path.join(OUT_DIR, "summary.json"), JSON.stringify(summary, null, 2));
  const pSha = sha256(PERSIANIZER);
  fs.writeFileSync(path.join(OUT_DIR, "Persianizer.exe.sha256"), `${pSha}  Persianizer.exe\n`);
  log("\n====================================");
  log("ALL WINDOWS E2E CHECKS PASSED!");
  log(`Persianizer.exe sha256 = ${pSha}, size = ${fs.statSync(PERSIANIZER).size}`);
  log("====================================");
}

main().catch((e) => {
  console.error("\nE2E FAILED: " + (e && e.stack ? e.stack : String(e)));
  summary.ok = false;
  summary.error = e && e.stack ? e.stack : String(e);
  try { fs.writeFileSync(path.join(OUT_DIR, "summary.json"), JSON.stringify(summary, null, 2)); } catch {}
  try { dumpOpenBotLogs(); } catch {}
  killOpenBot();
  process.exit(1);
});
