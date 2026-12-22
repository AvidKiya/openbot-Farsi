"use strict";
// Main Persianizer application (CLI + Persian WinForms GUI orchestration).
// Runs compiled by Bun for Windows x64; orchestration functions also run under plain Node.js
// for cross-platform testing against official OpenBot installations.

const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const { spawnSync, spawn } = require("node:child_process");
const readline = require("node:readline");

const { readHeaderFd, readNodeBuffer } = require("./asar.cjs");
const {
  sha256File,
  patchExeFile,
  patchAsarToFile,
  hasPersianizerMarker,
} = require("./patch-core.cjs");

const FA_DATA = {
  merged: require("../fa-merged.json"),
  mobile: require("../fa-mobile.json"),
};

const PREF_FILE_NAME = "openbot-language-preference-v1.json";
const TOOL_DIR_NAME = "OpenBotPersianizer";

function sleepSync(ms) {
  const arr = new Int32Array(new SharedArrayBuffer(4));
  Atomics.wait(arr, 0, 0, ms);
}

function writeFileAtomic(destPath, data, encoding) {
  const tmp = destPath + ".fa-wtmp-" + process.pid + "-" + Math.random().toString(36).slice(2, 7);
  if (Buffer.isBuffer(data)) fs.writeFileSync(tmp, data);
  else fs.writeFileSync(tmp, data, encoding || "utf8");
  try {
    fs.renameSync(tmp, destPath);
  } catch (e) {
    // Fallback (should rarely happen on Windows same-dir rename)
    try {
      fs.copyFileSync(tmp, destPath);
      fs.unlinkSync(tmp);
    } catch (e2) {
      try { fs.unlinkSync(tmp); } catch {}
      throw e;
    }
  }
}

function replaceInPlace(tmpPath, destPath) {
  let lastErr = null;
  for (let attempt = 0; attempt < 15; attempt++) {
    try {
      fs.renameSync(tmpPath, destPath);
      return;
    } catch (e) {
      lastErr = e;
      sleepSync(300);
    }
  }
  try {
    fs.copyFileSync(tmpPath, destPath);
    fs.unlinkSync(tmpPath);
    return;
  } catch (e) {
    throw lastErr || e;
  }
}

function readAsarVersion(asarPath) {
  let fd = null;
  try {
    fd = fs.openSync(asarPath, "r");
    const h = readHeaderFd(fd);
    const pj = h.header.files && h.header.files["package.json"];
    if (!pj || pj.unpacked || pj.offset === undefined) return "نامشخص";
    const buf = readNodeBuffer(fd, h.dataStart, pj);
    const pkg = JSON.parse(buf.toString("utf8"));
    return pkg.version ? String(pkg.version) : "نامشخص";
  } catch {
    return "نامشخص";
  } finally {
    if (fd !== null) fs.closeSync(fd);
  }
}

function defaultAppData() {
  return process.env.APPDATA || path.join(os.homedir(), "AppData", "Roaming");
}
function defaultLocalAppData() {
  return process.env.LOCALAPPDATA || path.join(os.homedir(), "AppData", "Local");
}

function prefFilePath(appDataDir) {
  return path.join(appDataDir || defaultAppData(), "OpenBot", PREF_FILE_NAME);
}

function toolPaths(localAppDataDir) {
  const base = path.join(localAppDataDir || defaultLocalAppData(), TOOL_DIR_NAME);
  return {
    base,
    backupsRoot: path.join(base, "backups"),
    mapFile: path.join(base, "map.json"),
    stateFile: path.join(base, "state.json"),
  };
}

function readJsonSafe(p, fallback) {
  try {
    return JSON.parse(fs.readFileSync(p, "utf8"));
  } catch {
    return fallback;
  }
}

function stopOpenBot(logger) {
  if (process.platform !== "win32") return;
  if (logger) logger("در حال بستن برنامهٔ OpenBot (در صورت اجرا بودن)…");
  try {
    spawnSync("taskkill.exe", ["/IM", "OpenBot.exe", "/T", "/F"], { stdio: "ignore", windowsHide: true, timeout: 20000 });
  } catch {}
  sleepSync(800);
}

function isValidInstallDir(dir) {
  if (!dir || typeof dir !== "string") return false;
  try {
    const abs = path.resolve(dir.replace(/^"|"$/g, ""));
    return (
      fs.existsSync(path.join(abs, "OpenBot.exe")) &&
      fs.existsSync(path.join(abs, "resources", "app.asar"))
    );
  } catch {
    return false;
  }
}

function regQueryAll(rootKey) {
  try {
    const res = spawnSync("reg.exe", ["query", rootKey, "/s"], {
      encoding: "utf8",
      windowsHide: true,
      maxBuffer: 32 * 1024 * 1024,
      timeout: 20000,
    });
    if (!res || res.error || !res.stdout) return "";
    return res.stdout;
  } catch {
    return "";
  }
}

function extractExeDir(val) {
  if (!val) return null;
  const m = val.match(/^"([^"]+\.exe)"/i) || val.match(/^([^\s"]+\.exe)/i) || val.match(/(.*\.exe)/i);
  if (m) return path.dirname(m[1]);
  return null;
}

function detectInstallCandidates() {
  const candidates = [];
  const push = (c) => {
    if (c && typeof c === "string") {
      const clean = path.resolve(c.trim().replace(/^"|"$/g, ""));
      candidates.push(clean);
    }
  };

  if (process.platform === "win32") {
    // 1) Folder where Persianizer itself is placed (if placed next to OpenBot.exe)
    try {
      const execDir = path.dirname(process.execPath);
      if (fs.existsSync(path.join(execDir, "OpenBot.exe"))) push(execDir);
    } catch {}

    // 2) Uninstall registry hives (HKCU per-user NSIS, HKLM per-machine)
    const roots = [
      "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall",
      "HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Uninstall",
      "HKLM\\SOFTWARE\\WOW6432Node\\Microsoft\\Windows\\CurrentVersion\\Uninstall",
    ];
    for (const root of roots) {
      const out = regQueryAll(root);
      if (!out) continue;
      const blocks = [];
      let cur = null;
      for (const rawLine of out.split(/\r?\n/)) {
        if (!rawLine.trim()) continue;
        if (/^HKEY_/i.test(rawLine.trim())) {
          if (cur) blocks.push(cur);
          cur = { key: rawLine.trim(), vals: {} };
          continue;
        }
        if (!cur) continue;
        const m = rawLine.match(/^\s{2,}([^\s]+)\s+(REG_\w+)\s*(.*)$/);
        if (m) cur.vals[m[1]] = m[3];
      }
      if (cur) blocks.push(cur);
      for (const b of blocks) {
        const dn = (b.vals.DisplayName || "") + " " + b.key;
        if (/openbot/i.test(dn)) {
          if (b.vals.InstallLocation) push(b.vals.InstallLocation);
          const viaIcon = extractExeDir(b.vals.DisplayIcon);
          if (viaIcon) push(viaIcon);
          const viaUn = extractExeDir(b.vals.UninstallString);
          if (viaUn) push(viaUn);
        }
      }
    }

    // 3) Standard NSIS install locations
    push(path.join(defaultLocalAppData(), "Programs", "OpenBot"));
    const pf = process.env.ProgramFiles || "C:\\Program Files";
    push(path.join(pf, "OpenBot"));
    if (process.env["ProgramFiles(x86)"]) push(path.join(process.env["ProgramFiles(x86)"], "OpenBot"));
  } else {
    // Non-Windows (used only for local tests when caller does not pass installDir explicitly)
    if (process.env.FA_TEST_INSTALL_DIR) push(process.env.FA_TEST_INSTALL_DIR);
  }

  const valid = [];
  const seen = new Set();
  for (const c of candidates) {
    const k = c.toLowerCase();
    if (!seen.has(k) && isValidInstallDir(c)) {
      seen.add(k);
      valid.push(c);
    }
  }
  return valid;
}

// Core apply + restore work on explicit paths (used by both GUI/CLI and tests).
function applyPersianCore(opts) {
  const installDir = path.resolve(opts.installDir);
  const appDataDir = opts.appDataDir || defaultAppData();
  const localAppDataDir = opts.localAppDataDir || defaultLocalAppData();
  const log = opts.log || ((s) => console.log(s));

  const instExe = path.join(installDir, "OpenBot.exe");
  const instAsar = path.join(installDir, "resources", "app.asar");
  if (!isValidInstallDir(installDir)) {
    throw new Error(
      "در پوشهٔ مشخص‌شده فایل‌های OpenBot یافت نشد. باید OpenBot.exe و resources\\app.asar در این پوشه وجود داشته باشند:\n" +
        installDir
    );
  }

  log("پوشهٔ نصب: " + installDir);
  const currentVersion = readAsarVersion(instAsar);
  log("نسخهٔ فعلی OpenBot: " + currentVersion);

  stopOpenBot(log);

  const tp = toolPaths(localAppDataDir);
  fs.mkdirSync(tp.backupsRoot, { recursive: true });

  const pFile = prefFilePath(appDataDir);
  const prefExistedNow = fs.existsSync(pFile);
  const prefContentNow = prefExistedNow ? fs.readFileSync(pFile, "utf8") : null;

  const map = readJsonSafe(tp.mapFile, {});
  const state = readJsonSafe(tp.stateFile, { states: {} });
  if (!state.states) state.states = {};
  const installKey = installDir.toLowerCase();
  const prevEntry = state.states[installKey] || {};

  const markerPresent = hasPersianizerMarker(instAsar);
  const curAsarSha = sha256File(instAsar);

  let pristineSha;
  let pristineDir;
  let origPrefExisted = prefExistedNow;
  let origPrefContent = prefContentNow;

  if (!markerPresent) {
    log("فایل app.asar فعلی نسخهٔ اصلی است؛ در حال پشتیبان‌گیری ایمن از فایل‌های اصلی…");
    pristineSha = curAsarSha;
    pristineDir = path.join(tp.backupsRoot, pristineSha);
    const bAsar = path.join(pristineDir, "app.asar");
    const bExe = path.join(pristineDir, "OpenBot.exe");
    fs.mkdirSync(pristineDir, { recursive: true });
    let needMeta = true;
    if (!(fs.existsSync(bAsar) && sha256File(bAsar) === pristineSha)) {
      fs.copyFileSync(instAsar, bAsar);
      needMeta = true;
    }
    if (!fs.existsSync(bExe) || sha256File(bExe) !== sha256File(instExe)) {
      fs.copyFileSync(instExe, bExe);
      needMeta = true;
    }
    const exeSha = sha256File(bExe);
    if (sha256File(bAsar) !== pristineSha || sha256File(bExe) !== exeSha) {
      throw new Error("پشتیبان‌گیری با خطا روبه‌رو شد؛ عملیات لغو شد و فایل‌ها دست نخورده ماندند.");
    }
    if (needMeta || !fs.existsSync(path.join(pristineDir, "meta.json"))) {
      writeFileAtomic(
        path.join(pristineDir, "meta.json"),
        JSON.stringify({ asarSha256: pristineSha, exeSha256: exeSha, version: currentVersion, installDir, savedAt: new Date().toISOString() }, null, 2),
        "utf8"
      );
    }
    // Preserve the very first original language preference seen for this install (unless previously saved).
    if (prevEntry && prevEntry.hasOwnProperty("originalPrefContent")) {
      origPrefExisted = prevEntry.originalPrefExisted;
      origPrefContent = prevEntry.originalPrefContent;
    }
    log("پشتیبان فایل‌های اصلی ذخیره شد (در پوشهٔ محلی کاربر).");
  } else {
    log("OpenBot قبلاً فارسی‌سازی شده است؛ برای جلوگیری از اعمال دوباره، روی نسخهٔ پشتیبان اصلی پچ می‌گذاریم.");
    const mEntry = map[curAsarSha];
    if (mEntry && mEntry.pristineSha) pristineSha = mEntry.pristineSha;
    else if (prevEntry.lastPristineSha) pristineSha = prevEntry.lastPristineSha;
    if (!pristineSha) {
      throw new Error("اطلاعات نسخهٔ اصلی پشتیبان در دسترس نیست. لطفاً ابتدا با گزینهٔ بازگردانی به نسخهٔ اصلی برگردانید یا OpenBot را به‌روزرسانی کنید.");
    }
    pristineDir = path.join(tp.backupsRoot, pristineSha);
    const bAsar = path.join(pristineDir, "app.asar");
    const bExe = path.join(pristineDir, "OpenBot.exe");
    if (!fs.existsSync(bAsar) || !fs.existsSync(bExe) || sha256File(bAsar) !== pristineSha) {
      throw new Error("فایل پشتیبان اصلی در دسترس نیست یا سالم نیست (" + pristineDir + ")");
    }
    if (prevEntry.hasOwnProperty("originalPrefContent")) {
      origPrefExisted = prevEntry.originalPrefExisted;
      origPrefContent = prevEntry.originalPrefContent;
    }
  }

  const pristineAsar = path.join(pristineDir, "app.asar");
  const pristineExe = path.join(pristineDir, "OpenBot.exe");

  log("در حال آماده‌سازی بستهٔ فارسی و فایل‌های برنامه…");
  const tmpAsar = path.join(installDir, "resources", "app.asar.fa-new-" + process.pid);
  const tmpExe = path.join(installDir, "OpenBot.exe.fa-new-" + process.pid);
  let res;
  try {
    try { fs.unlinkSync(tmpAsar); } catch {}
    try { fs.unlinkSync(tmpExe); } catch {}
    res = patchAsarToFile(pristineAsar, tmpAsar, FA_DATA);
    log("بررسی یکپارچگی بستهٔ برنامه تأیید شد (" + res.stats.modifiedFileList.length + " ماژول به‌روز شد).");
    patchExeFile(pristineExe, tmpExe, res.headerSha256);
    log("فایل OpenBot.exe با حفظ پروتکشن asar آماده شد.");

    const patchedAsarSha = sha256File(tmpAsar);
    map[patchedAsarSha] = { pristineSha: pristineSha, version: currentVersion };
    writeFileAtomic(tp.mapFile, JSON.stringify(map, null, 2), "utf8");

    // Replace binaries atomically while OpenBot is closed.
    log("در حال جایگزینی فایل‌های برنامه با نسخهٔ فارسی‌سازی‌شده…");
    replaceInPlace(tmpAsar, instAsar);
    replaceInPlace(tmpExe, instExe);

    // Verify installed files on disk.
    if (sha256File(instAsar) !== patchedAsarSha || !hasPersianizerMarker(instAsar)) {
      throw new Error("تأیید نهایی app.asar نصب‌شده ناموفق بود.");
    }

    // Write Persian language preference {version:1, language:"fa"}.
    const pDir = path.dirname(pFile);
    fs.mkdirSync(pDir, { recursive: true });
    writeFileAtomic(pFile, JSON.stringify({ version: 1, language: "fa" }, null, 2) + "\n", "utf8");
    log("زبان فارسی به عنوان زبان فعال OpenBot تنظیم شد (و «فارسی» هم در فهرست زبان‌ها قابل انتخاب است).");

    state.states[installKey] = {
      installDir,
      lastPristineSha: pristineSha,
      lastPatchedAsarSha: patchedAsarSha,
      version: currentVersion,
      originalPrefExisted: origPrefExisted,
      originalPrefContent: origPrefContent,
      updatedAt: new Date().toISOString(),
    };
    writeFileAtomic(tp.stateFile, JSON.stringify(state, null, 2), "utf8");
  } finally {
    try { fs.unlinkSync(tmpAsar); } catch {}
    try { fs.unlinkSync(tmpExe); } catch {}
  }

  return {
    ok: true,
    installDir,
    version: currentVersion,
    message:
      "فارسی‌سازی OpenBot با موفقیت انجام شد! (نسخهٔ " +
      currentVersion +
      ")\nOpenBot را اجرا کنید؛ رابط کاربری فارسی و راست‌به‌چپ خواهد بود.\nپس از هر به‌روزرسانی رسمی، این فایل را دوباره اجرا کنید.",
  };
}

function restoreCore(opts) {
  const installDir = path.resolve(opts.installDir);
  const appDataDir = opts.appDataDir || defaultAppData();
  const localAppDataDir = opts.localAppDataDir || defaultLocalAppData();
  const log = opts.log || ((s) => console.log(s));

  const instExe = path.join(installDir, "OpenBot.exe");
  const instAsar = path.join(installDir, "resources", "app.asar");
  if (!fs.existsSync(instAsar) || !fs.existsSync(instExe)) {
    throw new Error("فایل‌های OpenBot در پوشهٔ نصب پیدا نشدند:\n" + installDir);
  }

  log("بازگردانی OpenBot به نسخهٔ اصلی…");
  log("پوشهٔ نصب: " + installDir);

  stopOpenBot(log);

  const tp = toolPaths(localAppDataDir);
  const map = readJsonSafe(tp.mapFile, {});
  const state = readJsonSafe(tp.stateFile, { states: {} });
  const installKey = installDir.toLowerCase();
  const prevEntry = (state.states && state.states[installKey]) || {};

  const curAsarSha = sha256File(instAsar);
  let pristineSha = null;
  if (map[curAsarSha] && map[curAsarSha].pristineSha) pristineSha = map[curAsarSha].pristineSha;
  else if (prevEntry.lastPristineSha) pristineSha = prevEntry.lastPristineSha;

  // Fallback: search backups for a pristine backup recorded for this installDir
  if (!pristineSha && fs.existsSync(tp.backupsRoot)) {
    const dirs = fs.readdirSync(tp.backupsRoot, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => path.join(tp.backupsRoot, d.name));
    for (const d of dirs) {
      const meta = readJsonSafe(path.join(d, "meta.json"), null);
      if (meta && meta.installDir && path.resolve(meta.installDir) === installDir && meta.asarSha256 && sha256File(path.join(d, "app.asar")) === meta.asarSha256) {
        pristineSha = meta.asarSha256;
        break;
      }
    }
  }

  if (!pristineSha) {
    throw new Error("پشتیبان نسخهٔ اصلی برای این پوشهٔ نصب یافت نشد. برای بازگردانی می‌توانید OpenBot را با نصب‌کنندهٔ رسمی نصب مجدد کنید.");
  }

  const pristineDir = path.join(tp.backupsRoot, pristineSha);
  const pristineAsar = path.join(pristineDir, "app.asar");
  const pristineExe = path.join(pristineDir, "OpenBot.exe");
  const meta = readJsonSafe(path.join(pristineDir, "meta.json"), {});
  log("در حال بررسی سلامت فایل‌های پشتیبان اصلی…");
  if (!fs.existsSync(pristineAsar) || sha256File(pristineAsar) !== pristineSha) {
    throw new Error("فایل پشتیبان app.asar یافت نشد یا هش آن مطابقت ندارد!");
  }
  if (!fs.existsSync(pristineExe) || (meta.exeSha256 && sha256File(pristineExe) !== meta.exeSha256)) {
    throw new Error("فایل پشتیبان OpenBot.exe یافت نشد یا هش آن مطابقت ندارد!");
  }

  const tmpAsar = path.join(installDir, "resources", "app.asar.fa-orig-" + process.pid);
  const tmpExe = path.join(installDir, "OpenBot.exe.fa-orig-" + process.pid);
  try {
    fs.copyFileSync(pristineAsar, tmpAsar);
    fs.copyFileSync(pristineExe, tmpExe);
    replaceInPlace(tmpAsar, instAsar);
    replaceInPlace(tmpExe, instExe);
  } finally {
    try { fs.unlinkSync(tmpAsar); } catch {}
    try { fs.unlinkSync(tmpExe); } catch {}
  }

  // Restore original language preference file (or remove it if it did not exist).
  const pFile = prefFilePath(appDataDir);
  if (prevEntry.hasOwnProperty("originalPrefContent")) {
    if (prevEntry.originalPrefExisted) {
      fs.mkdirSync(path.dirname(pFile), { recursive: true });
      writeFileAtomic(pFile, prevEntry.originalPrefContent, "utf8");
    } else {
      try { fs.unlinkSync(pFile); } catch {}
    }
  }

  delete map[curAsarSha];
  writeFileAtomic(tp.mapFile, JSON.stringify(map, null, 2), "utf8");
  if (state.states && state.states[installKey]) {
    delete state.states[installKey];
    writeFileAtomic(tp.stateFile, JSON.stringify(state, null, 2), "utf8");
  }

  log("بازگردانی با موفقیت انجام شد و هش فایل‌ها با نسخهٔ اصلی یکی است.");
  return {
    ok: true,
    installDir,
    message: "فایل‌های اصلی OpenBot بازگردانی شدند و تنظیمات زبان به حالت قبلی برگشت.",
  };
}

function setConsoleVisible(show) {
  if (process.platform !== "win32") return;
  try {
    const compact =
      "Add-Type -MemberDefinition '[DllImport(\"kernel32.dll\")] public static extern IntPtr GetConsoleWindow(); [DllImport(\"user32.dll\")] public static extern bool ShowWindow(IntPtr h, int m);' -Name N -Namespace W; $h=[W.N]::GetConsoleWindow(); if($h -ne [IntPtr]::Zero){[W.N]::ShowWindow($h," + (show ? 5 : 0) + ")}";
    spawnSync("powershell.exe", ["-NoProfile", "-Command", compact], { stdio: "ignore", windowsHide: true, timeout: 15000 });
  } catch {}
}

async function runGui(guiOpts) {
  const opts = guiOpts || {};
  const { PS_SCRIPT } = require("./gui.cjs");
  const found = detectInstallCandidates();
  const initialInstall = opts.installDir || (found.length ? found[0] : "");

  const tmpBase = path.join(os.tmpdir(), `openbot-fa-gui-${process.pid}`);
  const logFile = tmpBase + ".log.txt";
  const statusFile = tmpBase + ".status.json";
  const state = { state: "idle", label: "آماده", msg: "" };

  const lines = [];
  const appendLog = (s) => {
    lines.push(String(s));
    // Keep last 400 lines so file stays small
    const view = lines.slice(-400).join("\r\n");
    writeFileAtomic(logFile, view, "utf8");
  };
  const writeStatus = (st) => {
    state.state = st.state;
    state.label = st.label;
    state.msg = st.msg || "";
    writeFileAtomic(statusFile, JSON.stringify(state), "utf8");
  };

  if (initialInstall) {
    const instAsar = path.join(initialInstall, "resources", "app.asar");
    const patched = fs.existsSync(instAsar) ? hasPersianizerMarker(instAsar) : false;
    appendLog("OpenBot در مسیر زیر پیدا شد:\n" + initialInstall + "\nنسخه: " + readAsarVersion(instAsar) + " — وضعیت: " + (patched ? "فارسی‌سازی شده" : "نسخهٔ اصلی") + "\n");
  } else {
    appendLog("OpenBot به‌صورت خودکار پیدا نشد. با دکمهٔ «انتخاب پوشه…» پوشهٔ نصب OpenBot (محل فایل OpenBot.exe) را انتخاب کنید.\n");
  }
  appendLog("فایل‌های اصلی قبل از تغییر در پوشهٔ محلی کاربر پشتیبان‌گیری می‌شوند تا بازگردانی در هر زمان ممکن باشد.");
  writeStatus({ state: "idle", label: initialInstall ? "آماده — OpenBot پیدا شد" : "آماده — پوشهٔ نصب را مشخص کنید" });

  setConsoleVisible(false);

  const zlib = require("node:zlib");
  const gzB64 = zlib.gzipSync(Buffer.from(PS_SCRIPT, "utf8"), { level: 9 }).toString("base64");
  const bootstrap =
    "Add-Type -AssemblyName System.IO.Compression; " +
    "$b=[Convert]::FromBase64String('" + gzB64 + "'); " +
    "$m=[System.IO.MemoryStream]::new($b); " +
    "$z=[System.IO.Compression.GzipStream]::new($m,[System.IO.Compression.CompressionMode]::Decompress); " +
    "$r=[System.IO.StreamReader]::new($z,[System.Text.Encoding]::UTF8); " +
    ". ([scriptblock]::Create($r.ReadToEnd()))";
  const b64 = Buffer.from(bootstrap, "utf16le").toString("base64");
  const child = spawn(
    "powershell.exe",
    ["-NoLogo", "-NoProfile", "-STA", "-ExecutionPolicy", "Bypass", "-EncodedCommand", b64],
    {
      stdio: ["ignore", "pipe", "pipe"],
      windowsHide: true,
      env: Object.assign({}, process.env, {
        FA_GUI_INSTALL: initialInstall,
        FA_GUI_LOGFILE: logFile,
        FA_GUI_STATUS: statusFile,
        FA_GUI_SELFTEST: opts.selfTest ? "1" : "",
        FA_GUI_SELFTEST_ACTION: opts.selfTestAction || "",
      }),
    }
  );

  let gotQuitOrAction = false;
  let selfTestExitCode = 1;
  let stderrText = "";
  child.stderr.setEncoding("utf8");
  child.stderr.on("data", (d) => {
    stderrText += d;
    if (stderrText.length > 8000) stderrText = stderrText.slice(-8000);
  });

  const rl = readline.createInterface({ input: child.stdout });
  rl.on("line", (lineRaw) => {
    const line = lineRaw.replace(/\r/g, "");
    const tab = line.indexOf("\t");
    const cmd = tab === -1 ? line : line.slice(0, tab);
    const dirArg = tab === -1 ? initialInstall : line.slice(tab + 1).trim();
    if (cmd === "APPLY" || cmd === "RESTORE") {
      gotQuitOrAction = true;
      writeStatus({ state: "busy", label: cmd === "APPLY" ? "در حال فارسی‌سازی OpenBot… لطفاً صبر کنید" : "در حال بازگردانی به نسخهٔ اصلی…", msg: "" });
      try {
        const targetDir = dirArg || initialInstall;
        const res = cmd === "APPLY"
          ? applyPersianCore({ installDir: targetDir, log: appendLog })
          : restoreCore({ installDir: targetDir, log: appendLog });
        selfTestExitCode = 0;
        writeStatus({ state: "done", label: cmd === "APPLY" ? "فارسی‌سازی کامل شد ✔" : "بازگردانی انجام شد ✔", msg: res.message });
        appendLog("\n" + res.message + "\n");
      } catch (err) {
        const msg = err && err.message ? err.message : String(err);
        appendLog("\nخطا: " + msg + "\n");
        writeStatus({ state: "error", label: "عملیات ناموفق بود", msg: "خطا در انجام عملیات:\n\n" + msg });
      }
    }
  });

  return new Promise((resolve) => {
    child.on("close", (code) => {
      try { rl.close(); } catch {}
      try { fs.unlinkSync(logFile); } catch {}
      try { fs.unlinkSync(statusFile); } catch {}
      // If PowerShell exited abnormally right away (WinForms blocked/unavailable), fallback to Persian console menu.
      if (opts.selfTest) {
        if (stderrText.trim()) console.error("[GUI PowerShell stderr]\n" + stderrText.trim());
        console.log("[GUI selftest] PowerShell exit code:", code, "selfTestExitCode:", selfTestExitCode);
        resolve(selfTestExitCode);
        return;
      }
      if (code !== 0 && !gotQuitOrAction) {
        setConsoleVisible(true);
        if (stderrText.trim()) console.error(stderrText.trim());
        runInteractiveCli().then(() => resolve(0));
        return;
      }
      resolve(code || 0);
    });
    child.on("error", () => {
      setConsoleVisible(true);
      runInteractiveCli().then(() => resolve(0));
    });
  });
}

async function runInteractiveCli(preselectedInstall) {
  setConsoleVisible(true);
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  try {
    console.log("=========================================================");
    console.log("          فارسی‌ساز اپلیکیشن OpenBot (نسخه‌های 0.92 و 0.94)");
    console.log("=========================================================");
    const found = preselectedInstall ? [preselectedInstall] : detectInstallCandidates();
    let installDir = found[0] || "";
    if (!installDir) {
      const ans = await rl.question("مسیر پوشهٔ نصب OpenBot را وارد کنید (شامل OpenBot.exe): ");
      installDir = (ans || "").trim().replace(/^"|"$/g, "");
    } else {
      console.log("پوشهٔ نصب یافت‌شده: " + installDir);
      console.log("نسخه: " + readAsarVersion(path.join(installDir, "resources", "app.asar")));
    }
    while (true) {
      console.log("\n۱) فارسی‌سازی OpenBot\n۲) بازگردانی به نسخهٔ اصلی (Restore)\n۳) خروج");
      const ch = (await rl.question("انتخاب شما (1 / 2 / 3): ")).trim();
      try {
        if (ch === "1" || ch === "۱") {
          const r = applyPersianCore({ installDir, log: (s) => console.log(s) });
          console.log("\n" + r.message);
        } else if (ch === "2" || ch === "۲") {
          const r = restoreCore({ installDir, log: (s) => console.log(s) });
          console.log("\n" + r.message);
        } else if (ch === "3" || ch === "۳") {
          break;
        }
      } catch (e) {
        console.error("\nخطا: " + (e && e.message ? e.message : String(e)));
      }
    }
  } finally {
    rl.close();
  }
}

function cliArgs(argv) {
  let s = 1;
  if (argv[1] && !argv[1].startsWith("-")) {
    if (
      /\.(cjs|mjs|js)$/i.test(argv[1]) ||
      /\$bunfs|~Bun|bunfs/i.test(argv[1]) ||
      path.resolve(argv[1]) === path.resolve(process.execPath)
    ) {
      s = 2;
    }
  }
  return argv.slice(s);
}

function parseCli(argv) {
  const args = cliArgs(argv);
  const has = (flags) => flags.some((f) => args.includes(f));
  let installDir = null;
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a.startsWith("--dir=")) installDir = a.slice("--dir=".length);
    else if (a === "--dir" && args[i + 1]) installDir = args[i + 1];
  }
  return {
    auto: has(["--auto", "--yes", "--apply"]),
    restore: has(["--restore"]),
    cli: has(["--cli"]),
    gui: has(["--gui"]),
    guiSelfTest: has(["--selftest-gui"]),
  };
}

async function main() {
  const mode = parseCli(process.argv);
  if (mode.auto || mode.restore) {
    const found = detectInstallCandidates();
    const installDir = modeInstallOverride(process.argv) || (found.length ? found[0] : process.env.FA_TEST_INSTALL_DIR);
    if (!installDir) {
      console.error("OpenBot روی این سیستم پیدا نشد. لطفاً ابتدا OpenBot را نصب کنید (یا از --dir=<مسیر پوشهٔ نصب> استفاده کنید).");
      process.exitCode = 2;
      return;
    }
    try {
      const res = mode.restore
        ? restoreCore({ installDir, log: (s) => console.log("[OpenBot-Persianizer]", s) })
        : applyPersianCore({ installDir, log: (s) => console.log("[OpenBot-Persianizer]", s) });
      console.log(res.message);
      process.exitCode = 0;
    } catch (e) {
      console.error("خطا: " + (e && e.stack ? e.stack : String(e)));
      process.exitCode = 1;
    }
    return;
  }
  if (mode.cli || process.platform !== "win32") {
    await runInteractiveCli(modeInstallOverride(process.argv) || process.env.FA_TEST_INSTALL_DIR);
    return;
  }
  if (mode.guiSelfTest) {
    const found = detectInstallCandidates();
    const inst = modeInstallOverride(process.argv) || (found.length ? found[0] : null);
    process.exitCode =
      (await runGui({ selfTest: true, selfTestAction: process.env.FA_GUI_SELFTEST_ACTION || "APPLY", installDir: inst })) || 0;
    return;
  }
  await runGui({ installDir: modeInstallOverride(process.argv) });
}

function modeInstallOverride(argv) {
  const args = cliArgs(argv);
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--dir" && args[i + 1]) return args[i + 1];
    if (args[i].startsWith("--dir=")) return args[i].slice(6);
  }
  return null;
}

module.exports = {
  applyPersianCore,
  restoreCore,
  detectInstallCandidates,
  isValidInstallDir,
  readAsarVersion,
};

if (require.main === module) {
  main().catch((e) => {
    console.error("Fatal error:", e && e.stack ? e.stack : e);
    process.exit(1);
  });
}
