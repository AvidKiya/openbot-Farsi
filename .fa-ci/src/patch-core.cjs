"use strict";
// Core Persianizer patching logic (pure Node APIs so it runs under both Node.js and Bun-compiled .exe).
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { readHeaderFd, collectPackedJsPaths, readNodeBuffer, writeAsar, computeIntegrity } = require("./asar.cjs");
const { injectIntoIndexHtml, rendererAdditions } = require("./brand-inject.cjs");
const { ICON_ICO_B64 } = require("./brand-assets.cjs");
const INDEX_HTML_RE = /(^|\/)renderer\/index\.html$/;

const FA_MARKER = "OPENBOT_FA_PERSIANIZER_1";
const SENTINEL = Buffer.from("dL7pKGdnNz796PbbjQWNKmHXBZaB9tsX", "latin1");
const INTEGRITY_PREFIX = Buffer.from('[{"file":"resources\\\\app.asar","alg":"SHA256","value":"', "latin1");

function sha256Hex(buf) {
  return crypto.createHash("sha256").update(buf).digest("hex");
}

function sha256File(filePath) {
  const hash = crypto.createHash("sha256");
  const fd = fs.openSync(filePath, "r");
  try {
    const size = fs.fstatSync(fd).size;
    const chunk = Buffer.alloc(4 * 1024 * 1024);
    let pos = 0;
    while (pos < size) {
      const want = Math.min(chunk.length, size - pos);
      const n = fs.readSync(fd, chunk, 0, want, pos);
      if (n <= 0) break;
      hash.update(chunk.subarray(0, n));
      pos += n;
    }
  } finally {
    fs.closeSync(fd);
  }
  return hash.digest("hex");
}

// Safe JS string literal from a JS string value.
function jsLiteral(value) {
  return JSON.stringify(value)
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

function countLiteral(text, needle) {
  return text.split(needle).length - 1;
}

function replaceAllCounted(text, needle, replacement) {
  const parts = text.split(needle);
  return { text: parts.join(replacement), count: parts.length - 1 };
}

// Scan file bytes in overlapping chunks to find exact occurrences of needle (Buffer).
function findAllInFile(filePath, needle, overlapBytes = 4096) {
  const fd = fs.openSync(filePath, "r");
  try {
    const fileSize = fs.fstatSync(fd).size;
    const chunkSize = 32 * 1024 * 1024;
    const positions = [];
    let filePos = 0;
    let carry = Buffer.alloc(0);
    while (filePos < fileSize) {
      const toRead = Math.min(chunkSize, fileSize - filePos);
      const buf = Buffer.alloc(carry.length + toRead);
      if (carry.length) carry.copy(buf, 0);
      const n = fs.readSync(fd, buf, carry.length, toRead, filePos);
      if (n <= 0) break;
      const full = n === toRead ? buf : buf.subarray(0, carry.length + n);
      const baseOffset = filePos - carry.length;
      let idx = full.indexOf(needle, 0);
      while (idx !== -1) {
        const abs = baseOffset + idx;
        if (!positions.length || positions[positions.length - 1] !== abs) positions.push(abs);
        idx = full.indexOf(needle, idx + 1);
      }
      carry = full.subarray(Math.max(0, full.length - overlapBytes));
      filePos += n;
    }
    return positions;
  } finally {
    fs.closeSync(fd);
  }
}

// Patch OpenBot.exe from a pristine copy into destExePath (does not modify origExePath).
// Replace every RT_GROUP_ICON in the exe with the Persian brand icon (resource-only edit, done before fuse patching).
function applyExeIcon(exePath) {
  const { NtExecutable, NtExecutableResource, Resource, Data } = require("resedit");
  // Official OpenBot.exe is Authenticode-signed; the fuse patch invalidates that signature anyway.
  const exe = NtExecutable.from(fs.readFileSync(exePath), { ignoreCert: true });
  const res = NtExecutableResource.from(exe);
  const groups = Resource.IconGroupEntry.fromEntries(res.entries);
  if (groups.length === 0) throw new Error("OpenBot.exe has no icon group resource; cannot apply brand icon.");
  const images = Data.IconFile.from(Buffer.from(ICON_ICO_B64, "base64")).icons.map((i) => i.data);
  for (const g of groups) {
    Resource.IconGroupEntry.replaceIconsForResource(res.entries, g.id, g.lang, images);
  }
  res.outputResource(exe);
  fs.writeFileSync(exePath, Buffer.from(exe.generate()));
  return { iconGroups: groups.length, iconImages: images.length };
}

function patchExeFile(origExePath, destExePath, newHeaderSha256) {
  if (!/^[0-9a-f]{64}$/.test(newHeaderSha256)) {
    throw new Error("Invalid sha256 header hash for exe integrity record.");
  }
  if (path.resolve(origExePath) !== path.resolve(destExePath)) {
    fs.copyFileSync(origExePath, destExePath);
  }
  const iconInfo = applyExeIcon(destExePath);

  // 1. Fuses: disable EnableEmbeddedAsarIntegrityValidation (index 4), keep OnlyLoadAppFromAsar (index 5).
  const sentinelOffsets = findAllInFile(destExePath, SENTINEL);
  if (sentinelOffsets.length !== 1) {
    throw new Error(`Expected 1 fuse sentinel in OpenBot.exe, found ${sentinelOffsets.length}`);
  }
  const sOff = sentinelOffsets[0];
  const fd = fs.openSync(destExePath, "r+");
  try {
    const fuseMeta = Buffer.alloc(11); // bytes s+32 .. s+42
    if (fs.readSync(fd, fuseMeta, 0, fuseMeta.length, sOff + 32) !== fuseMeta.length) {
      throw new Error("Could not read fuse block in OpenBot.exe.");
    }
    const fuseCount = fuseMeta[1];
    if (fuseMeta[0] !== 1 || fuseCount !== 9) {
      throw new Error(`Unexpected fuse wire header: version=${fuseMeta[0]}, count=${fuseCount}`);
    }
    const fuseStr = fuseMeta.subarray(2, 11).toString("latin1");
    if (fuseStr[4] !== "1" || fuseStr[5] !== "1") {
      throw new Error(`Unexpected fuse states at indices 4/5: "${fuseStr}"`);
    }
    // Byte position of fuse index 4 in file: s + 32 + 2 + 4 = s + 38.
    const idx4Pos = sOff + 32 + 2 + 4;
    const oneByte = Buffer.from("0", "latin1");
    fs.writeSync(fd, oneByte, 0, 1, idx4Pos);

    // 2. Integrity record JSON (ascii hash of header string). Updating keeps exe record consistent too.
    const prefixOffsets = findAllInFile(destExePath, INTEGRITY_PREFIX, INTEGRITY_PREFIX.length + 64);
    if (prefixOffsets.length !== 1) {
      throw new Error(`Expected 1 app.asar integrity record in OpenBot.exe, found ${prefixOffsets.length}`);
    }
    const valPos = prefixOffsets[0] + INTEGRITY_PREFIX.length;
    const hexBuf = Buffer.from(newHeaderSha256, "latin1");
    fs.writeSync(fd, hexBuf, 0, 64, valPos);

    // Verify on-disk bytes written.
    const verify = Buffer.alloc(11);
    fs.readSync(fd, verify, 0, verify.length, sOff + 32);
    const newFuseStr = verify.subarray(2, 11).toString("latin1");
    if (newFuseStr[4] !== "0" || newFuseStr[5] !== "1") {
      throw new Error("Fuse verification failed after patching OpenBot.exe.");
    }
    const verifyHex = Buffer.alloc(64);
    fs.readSync(fd, verifyHex, 0, 64, valPos);
    if (verifyHex.toString("latin1") !== newHeaderSha256) {
      throw new Error("Integrity value verification failed in OpenBot.exe.");
    }
    return { originalFuses: fuseStr, patchedFuses: newFuseStr, originalHeaderHashOffset: valPos, iconInfo };
  } finally {
    fs.closeSync(fd);
  }
}

function hasPersianizerMarker(asarPath) {
  // Fast scan for our marker string inside asar data (marker lives in a patched packed JS file).
  const hits = findAllInFile(asarPath, Buffer.from(FA_MARKER, "latin1"), 1024);
  return hits.length > 0;
}

function buildAsarPatches(asarPath, faData) {
  // faData: { merged: {app, source, format}, mobile: {...} } (JS objects)
  const mergedJson = JSON.stringify(faData.merged);
  const mobileJson = JSON.stringify(faData.mobile);

  const fd = fs.openSync(asarPath, "r");
  let packedPaths;
  let origHeader;
  const textMap = new Map();
  try {
    const h = readHeaderFd(fd);
    origHeader = h.header;
    packedPaths = collectPackedJsPaths(h.header);
    // Only read files that could possibly contain at least one of our target snippets (fast Buffer search).
    const needles = [
      Buffer.from("APP_LANGUAGES = [", "latin1"),
      Buffer.from("TRANSLATED_LOCALES = [", "latin1"),
      Buffer.from('["ar", "he"]', "latin1"),
      Buffer.from('ar: "العربية",', "utf8"),
      Buffer.from('label: "العربية",', "utf8"),
      Buffer.from('ar: "SA",', "latin1"),
      Buffer.from("var loaded = ", "latin1"),
      Buffer.from("// packages/i18n/src/mobile-catalogs.ts", "latin1"),
      Buffer.from("function appTranslation(", "latin1"),
      Buffer.from("var catalogFiles = {", "latin1"),
    ];
    for (const rel of packedPaths) {
      // Walk origHeader to get node
      const parts = rel.split("/");
      let n = origHeader;
      for (const p of parts) n = n.files[p];
      const buf = readNodeBuffer(fd, h.dataStart, n);
      if (needles.some((nd) => buf.includes(nd)) || INDEX_HTML_RE.test(rel)) {
        textMap.set(rel, buf.toString("utf8"));
      }
    }
  } finally {
    fs.closeSync(fd);
  }

  const modifications = new Map();
  const additions = new Map();
  const stats = {
    appLanguages: 0,
    translatedLocales: 0,
    rtlArray: 0,
    labelStrings: 0,
    labelObjects: 0,
    flagRegion: 0,
    rendererLoaded: 0,
    mainEagerFiles: 0,
    mainDiskFiles: 0,
    mobileTagFiles: 0,
    mobileInMainPatched: 0,
    modifiedFileList: [],
    indexHtml: 0,
  };

  for (const [rel, origText] of textMap.entries()) {
    let txt = origText;

    // 0. Renderer index.html: Vazir font + Persian login-screen branding (see brand-inject.cjs).
    if (INDEX_HTML_RE.test(rel)) {
      stats.indexHtml++;
      txt = injectIntoIndexHtml(txt);
      const dirPrefix = rel.slice(0, rel.length - "index.html".length);
      for (const [k, v] of rendererAdditions(dirPrefix)) additions.set(k, v);
    }

    // 1. APP_LANGUAGES arrays (main/index.js, preload/index.cjs, styles-*.js)
    if (txt.includes("APP_LANGUAGES = [")) {
      txt = txt.replace(/APP_LANGUAGES = \[([^\]]*)\]/g, (whole, inner) => {
        if (inner.includes('"fa"')) return whole;
        if (!inner.includes('"system"') || !inner.includes('"ar"')) return whole;
        stats.appLanguages++;
        return "APP_LANGUAGES = [" + inner.replace('"ar"', '"ar", "fa"') + "]";
      });
    }

    // 2. TRANSLATED_LOCALES arrays (download-url-*.js, styles-*.js)
    if (txt.includes("TRANSLATED_LOCALES = [")) {
      txt = txt.replace(/TRANSLATED_LOCALES = \[([^\]]*)\]/g, (whole, inner) => {
        if (inner.includes('"fa"')) return whole;
        if (!inner.includes('"en"') || !inner.includes('"ar"')) return whole;
        stats.translatedLocales++;
        return "TRANSLATED_LOCALES = [" + inner.replace('"ar"', '"ar", "fa"') + "]";
      });
    }

    // 3. RTL sets/lists: ["ar", "he"] -> ["ar", "he", "fa"]
    if (txt.includes('["ar", "he"]')) {
      const r = replaceAllCounted(txt, '["ar", "he"]', '["ar", "he", "fa"]');
      txt = r.text;
      stats.rtlArray += r.count;
    }

    // 4. Labels ("فارسی" label in language menus & settings).
    if (txt.includes('ar: "العربية",')) {
      const r = replaceAllCounted(txt, 'ar: "العربية",', 'ar: "العربية", fa: "فارسی",');
      txt = r.text;
      stats.labelStrings += r.count;
    }
    if (txt.includes('label: "العربية",')) {
      const re = /ar:\s*\{\s*id:\s*"ar",\s*label:\s*"العربية",\s*lang:\s*"ar"\s*\},/g;
      txt = txt.replace(re, (m) => {
        stats.labelObjects++;
        return m + '\n\tfa: {\n\t\tid: "fa",\n\t\tlabel: "فارسی",\n\t\tlang: "fa"\n\t},';
      });
    }

    // 5. Flag region for onboarding/language wheel.
    if (txt.includes('ar: "SA",')) {
      const r = replaceAllCounted(txt, 'ar: "SA",', 'ar: "SA", fa: "IR",');
      txt = r.text;
      stats.flagRegion += r.count;
    }

    // 6. Renderer lazy-catalogs pre-populated Map so localeLoaded("fa") is immediately true.
    if (txt.includes("var loaded = ")) {
      const reLoaded = /var loaded = (?:\/\* @__PURE__ \*\/\s*)?new Map\(\[\["en", \{\s*app:\s*([\w$]+),\s*source,\s*format:\s*([\w$]+)\s*\}\]\]\);/g;
      txt = txt.replace(reLoaded, (m, appVar, fmtVar) => {
        stats.rendererLoaded++;
        const faInit = `var __faR_${FA_MARKER} = JSON.parse(${jsLiteral(mergedJson)});`;
        return `${faInit}\n${m.replace(/new Map\(\[\["en", /, 'new Map([["en", ').replace(/\]\]\);$/, `], ["fa", { app: __faR_${FA_MARKER}.app, source: __faR_${FA_MARKER}.source, format: __faR_${FA_MARKER}.format }]]);`)}`;
      });
    }

    // 7. Main process catalogs.
    // 7a. main/index.js mobile-catalogs.ts map (Dynamic Island / phone & watch fallback strings).
    if (txt.includes("// packages/i18n/src/mobile-catalogs.ts")) {
      const tagCount = countLiteral(txt, "// packages/i18n/src/mobile-catalogs.ts");
      if (tagCount === 1 && /function mobileCatalog\(locale\)/.test(txt)) {
        stats.mobileTagFiles++;
        const tagIdx = txt.indexOf("// packages/i18n/src/mobile-catalogs.ts");
        const fnIdx = txt.indexOf("function mobileCatalog(locale)", tagIdx);
        const mcRe = /function mobileCatalog\(locale\)\s*\{\s*return ([\w$]+)\[locale\];/;
        const mcM = txt.slice(fnIdx, fnIdx + 200).match(mcRe);
        if (!mcM) throw new Error("Could not find mobileCatalog map var in " + rel);
        const mapVar = mcM[1];
        const declStr = "var " + mapVar + " = {";
        const declIdx = txt.indexOf(declStr, tagIdx);
        if (declIdx === -1 || declIdx > fnIdx) {
          throw new Error(`Could not locate "${declStr}" before mobileCatalog in ${rel}`);
        }
        const inject =
          `function __faMob_${FA_MARKER}(){if(!globalThis.__faMobData)globalThis.__faMobData=JSON.parse(${jsLiteral(mobileJson)});return globalThis.__faMobData;}\n` +
          declStr + `\n\tfa: __faMob_${FA_MARKER}(),`;
        txt = txt.slice(0, declIdx) + inject + txt.slice(declIdx + declStr.length);
        stats.mobileInMainPatched++;
      }
    }

    // 7b. Eager main i18n catalogs (OpenBot 0.92.0, 0.94.0)
    if (txt.includes("function appTranslation(") && txt.includes("function formatTranslation(") && txt.includes("function sourceTranslation(")) {
      const getFnMap = (name) => {
        const re = new RegExp("function " + name + "\\(\\w+\\)\\s*\\{\\s*return ([\\w$]+)\\[\\w+\\];\\s*\\}", "g");
        const ms = [...txt.matchAll(re)];
        if (ms.length !== 1) throw new Error(`Expected 1 ${name}() in ${rel}, found ${ms.length}`);
        return ms[0][1];
      };
      const varApp = getFnMap("appTranslation");
      const varFmt = getFnMap("formatTranslation");
      const varSrc = getFnMap("sourceTranslation");

      const insertUnique = (input, anchor, replacement) => {
        const c = countLiteral(input, anchor);
        if (c !== 1) throw new Error(`Expected exactly 1 "${anchor}" in ${rel}, found ${c}`);
        return input.replace(anchor, replacement);
      };

      txt = insertUnique(
        txt,
        "var " + varApp + " = {",
        `function __faM_${FA_MARKER}(k){if(!globalThis.__faMainData_${FA_MARKER})globalThis.__faMainData_${FA_MARKER}=JSON.parse(${jsLiteral(mergedJson)});return globalThis.__faMainData_${FA_MARKER}[k];}\nvar ${varApp} = {\n\tfa: __faM_${FA_MARKER}("app"),`
      );
      txt = insertUnique(txt, "var " + varFmt + " = {", "var " + varFmt + " = {\n\tfa: __faM_" + FA_MARKER + '("format"),');
      txt = insertUnique(txt, "var " + varSrc + " = {", "var " + varSrc + " = {\n\tfa: __faM_" + FA_MARKER + '("source"),');
      stats.mainEagerFiles++;
    }

    // 7c. Disk-based main i18n catalogs (newer main-branch / 0.94.1+ builds reading out/main/languages/*.json)
    if (txt.includes("var catalogFiles = {") && txt.includes("function catalogReader(")) {
      if (countLiteral(txt, "var catalogFiles = {") !== 1) {
        throw new Error("Multiple catalogFiles definitions in " + rel);
      }
      txt = txt.replace("var catalogFiles = {",
        "var catalogFiles = {\n" +
        `\t"app/fa": new URL("../languages/app-fa.json", import.meta.url).href, /* ${FA_MARKER} */\n` +
        '\t"source/fa": new URL("../languages/source-fa.json", import.meta.url).href,\n' +
        '\t"format/fa": new URL("../languages/format-fa.json", import.meta.url).href,\n' +
        '\t"mobile/fa": new URL("../languages/mobile-fa.json", import.meta.url).href,'
      );
      additions.set("out/main/languages/app-fa.json", Buffer.from(JSON.stringify(faData.merged.app), "utf8"));
      additions.set("out/main/languages/source-fa.json", Buffer.from(JSON.stringify(faData.merged.source), "utf8"));
      additions.set("out/main/languages/format-fa.json", Buffer.from(JSON.stringify(faData.merged.format), "utf8"));
      additions.set("out/main/languages/mobile-fa.json", Buffer.from(JSON.stringify(faData.mobile), "utf8"));
      stats.mainDiskFiles++;
    }

    if (txt !== origText) {
      modifications.set(rel, Buffer.from(txt, "utf8"));
      stats.modifiedFileList.push(rel);
    }
  }

  // Strict global assertions so unexpected bundle layouts fail loudly BEFORE touching install files.
  const errors = [];
  if (stats.appLanguages !== 3) errors.push(`APP_LANGUAGES count expected 3, got ${stats.appLanguages}`);
  if (stats.translatedLocales !== 2) errors.push(`TRANSLATED_LOCALES count expected 2, got ${stats.translatedLocales}`);
  if (stats.rtlArray !== 3) errors.push(`["ar", "he"] count expected 3, got ${stats.rtlArray}`);
  const labelsOk =
    (stats.labelStrings === 2 && stats.labelObjects === 0) ||
    (stats.labelStrings === 0 && stats.labelObjects === 2);
  if (!labelsOk) errors.push(`Labels counts unexpected: strings=${stats.labelStrings}, objects=${stats.labelObjects}`);
  if (stats.flagRegion !== 1) errors.push(`FLAG_REGION ar: "SA" count expected 1, got ${stats.flagRegion}`);
  if (stats.rendererLoaded !== 1) errors.push(`Renderer loaded Map count expected 1, got ${stats.rendererLoaded}`);
  if (stats.indexHtml !== 1) errors.push(`Renderer index.html count expected 1, got ${stats.indexHtml}; html files seen: ${packedPaths.filter((x) => x.endsWith(".html")).join(", ") || "(none)"}`);
  if (stats.mainEagerFiles + stats.mainDiskFiles !== 1) {
    errors.push(`Main catalog mode expected exactly one of eager(1)/disk(1), got eager=${stats.mainEagerFiles}, disk=${stats.mainDiskFiles}`);
  }
  if (stats.mobileTagFiles !== stats.mobileInMainPatched || stats.mobileTagFiles > 1) {
    errors.push(`Mobile catalogs tag/patched mismatch: ${stats.mobileTagFiles}/${stats.mobileInMainPatched}`);
  }
  if (errors.length) {
    const err = new Error("OpenBot layout verification failed (version may not be supported yet):\n" + errors.join("\n"));
    err.details = stats;
    throw err;
  }

  return { modifications, additions, stats };
}

// Patch pristine app.asar -> destAsarPath (atomic outside via temp+rename by caller) and verify fully.
function patchAsarToFile(origAsarPath, destAsarPath, faData) {
  const { modifications, additions, stats } = buildAsarPatches(origAsarPath, faData);
  const res = writeAsar({
    origAsarPath,
    destAsarPath,
    modifications,
    additions,
  });

  // Full post-write verification: unpack set untouched, every packed entry's integrity hash matches its bytes on disk.
  const oFd = fs.openSync(origAsarPath, "r");
  const nFd = fs.openSync(destAsarPath, "r");
  try {
    const oh = readHeaderFd(oFd);
    const nh = readHeaderFd(nFd);
    const collectLeaves = (hdrObj) => {
      const unpackedMap = new Map();
      const packedList = [];
      function w(n, parts) {
        if (n.files && typeof n.files === "object") {
          for (const k of Object.keys(n.files)) w(n.files[k], parts.concat(k));
        } else if (!n.link) {
          const rel = parts.join("/");
          if (n.unpacked) unpackedMap.set(rel, JSON.stringify(n));
          else packedList.push([rel, n]);
        }
      }
      w(hdrObj, []);
      return { unpackedMap, packedList };
    };
    const oL = collectLeaves(oh.header);
    const nL = collectLeaves(nh.header);
    if (oL.unpackedMap.size !== nL.unpackedMap.size) throw new Error("Unpacked file count changed!");
    for (const [k, v] of oL.unpackedMap) {
      if (nL.unpackedMap.get(k) !== v) throw new Error("Unpacked node metadata changed for " + k);
    }
    const expectedPackedCount = oL.packedList.length + additions.size;
    if (nL.packedList.length !== expectedPackedCount) {
      throw new Error(`Packed file count mismatch: got ${nL.packedList.length}, expected ${expectedPackedCount}`);
    }
    for (const [rel, node] of nL.packedList) {
      const buf = readNodeBuffer(nFd, nh.dataStart, node);
      const integ = computeIntegrity(buf);
      if (!node.integrity || node.integrity.hash !== integ.hash) {
        throw new Error("Asar integrity.hash mismatch for packed file " + rel);
      }
      const modOrAdd = modifications.get(rel) || (additions.get(rel) || null);
      if (modOrAdd) {
        if (!modOrAdd.equals(buf)) throw new Error("Modified file bytes mismatch on re-read: " + rel);
      } else {
        // Compare against original bytes hash via original integrity
        if (node.integrity.hash !== undefined) {
          const origParts = rel.split("/");
          let on = oh.header;
          for (const p of origParts) on = on.files[p];
          if (!on || on.unpacked || node.integrity.hash !== on.integrity.hash) {
            throw new Error("Unmodified file integrity hash differs from original for " + rel);
          }
        }
      }
    }
    return { ...res, stats };
  } finally {
    fs.closeSync(oFd);
    fs.closeSync(nFd);
  }
}

module.exports = {
  FA_MARKER,
  sha256Hex,
  sha256File,
  patchExeFile,
  patchAsarToFile,
  buildAsarPatches,
  hasPersianizerMarker,
};
