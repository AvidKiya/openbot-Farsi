"use strict";
// Minimal, dependency-free ASAR reader/writer that preserves every header property
// (including per-entry integrity on untouched entries and exact unpacked:true entries).
const fs = require("node:fs");
const crypto = require("node:crypto");
const { Pickle } = require("./pickle.cjs");

const BLOCK_SIZE = 4 * 1024 * 1024;

function readHeaderFd(fd) {
  const sizeBuf = Buffer.alloc(8);
  if (fs.readSync(fd, sizeBuf, 0, 8, 0) !== 8) {
    throw new Error("Could not read app.asar size pickle.");
  }
  const headerSize = Pickle.createFromBuffer(sizeBuf).createIterator().readUInt32();
  if (headerSize < 8 || headerSize > 64 * 1024 * 1024) {
    throw new Error("Unexpected app.asar header size: " + headerSize);
  }
  const headerBuf = Buffer.alloc(headerSize);
  if (fs.readSync(fd, headerBuf, 0, headerSize, 8) !== headerSize) {
    throw new Error("Could not read app.asar header.");
  }
  const headerString = Pickle.createFromBuffer(headerBuf).createIterator().readString();
  const header = JSON.parse(headerString);
  return { header, headerString, headerSize, dataStart: 8 + headerSize };
}

function computeIntegrity(buf) {
  const fileHash = crypto.createHash("sha256").update(buf).digest("hex");
  const blocks = [];
  for (let off = 0; off < buf.length; off += BLOCK_SIZE) {
    blocks.push(crypto.createHash("sha256").update(buf.subarray(off, Math.min(buf.length, off + BLOCK_SIZE))).digest("hex"));
  }
  if (buf.length === 0) blocks.push(crypto.createHash("sha256").update(Buffer.alloc(0)).digest("hex"));
  return { algorithm: "SHA256", hash: fileHash, blockSize: BLOCK_SIZE, blocks };
}

// Collect packed leaf file paths relative to asar root (posix separators, no leading slash).
function collectPackedJsPaths(header) {
  const out = [];
  function visit(node, parts) {
    if (!node || typeof node !== "object") return;
    if (node.files && typeof node.files === "object") {
      for (const name of Object.keys(node.files)) visit(node.files[name], parts.concat(name));
    } else if (!node.link && !node.unpacked) {
      const rel = parts.join("/");
      if (/^out\/.*\.(js|cjs|mjs|html)$/.test(rel)) out.push(rel);
    }
  }
  visit(header, []);
  return out;
}

function readNodeBuffer(fd, dataStart, node) {
  const size = node.size;
  const offset = Number(node.offset);
  if (!Number.isSafeInteger(offset) || offset < 0 || !Number.isSafeInteger(size) || size < 0) {
    throw new Error("Bad offset/size in asar entry");
  }
  const out = Buffer.alloc(size);
  let done = 0;
  while (done < size) {
    const n = fs.readSync(fd, out, done, size - done, dataStart + offset + done);
    if (n <= 0) throw new Error("Unexpected EOF while reading asar entry");
    done += n;
  }
  return out;
}

function getDirNode(rootHeader, dirParts, create) {
  let node = rootHeader;
  for (const part of dirParts) {
    if (!node.files) throw new Error("Expected directory at " + dirParts.join("/"));
    if (!node.files[part]) {
      if (!create) return null;
      node.files[part] = { files: {} };
    }
    node = node.files[part];
    if (node.unpacked === true) throw new Error("Refusing to add packed file inside unpacked dir " + dirParts.join("/"));
  }
  return node;
}

function writeAsar(options) {
  const { origAsarPath, destAsarPath, modifications, additions } = options;
  // modifications: Map<relPosix, Buffer> for existing packed files
  // additions: Map<relPosix, Buffer> for brand-new packed files (or overwrite allowed? keep only new files)
  const inFd = fs.openSync(origAsarPath, "r");
  let outFd = null;
  try {
    const orig = readHeaderFd(inFd);
    const newHeader = JSON.parse(orig.headerString);

    for (const rel of modifications.keys()) {
      const parts = rel.split("/");
      const parent = getDirNode(newHeader, parts.slice(0, -1), false);
      if (!parent || !parent.files || !parent.files[parts[parts.length - 1]]) {
        throw new Error("Modification target missing in asar header: " + rel);
      }
      if (parent.files[parts[parts.length - 1]].unpacked) {
        throw new Error("Modification target is marked unpacked (refusing to touch): " + rel);
      }
    }
    if (additions) {
      for (const rel of additions.keys()) {
        const parts = rel.split("/");
        const parent = getDirNode(newHeader, parts.slice(0, -1), true);
        const base = parts[parts.length - 1];
        if (parent.files[base]) throw new Error("Addition target already exists: " + rel);
        parent.files[base] = { size: 0, offset: "0" };
      }
    }

    // Flatten leaves in deterministic original insertion order (additions appended in their dirs).
    const ordered = [];
    function visit(node, parts) {
      if (node.files && typeof node.files === "object") {
        for (const name of Object.keys(node.files)) visit(node.files[name], parts.concat(name));
      } else if (!node.link && !node.unpacked) {
        ordered.push({ rel: parts.join("/"), node });
      }
    }
    visit(newHeader, []);

    // Find original node lookup from orig.header (unmodified) for byte ranges and integrity.
    function origLeaf(rel) {
      const parts = rel.split("/");
      let n = orig.header;
      for (const p of parts) {
        if (!n || !n.files || !n.files[p]) return null;
        n = n.files[p];
      }
      return n || null;
    }

    let curOffset = 0;
    const plan = [];
    for (const item of ordered) {
      const rel = item.rel;
      const modBuf = modifications.get(rel);
      const addBuf = additions ? additions.get(rel) : undefined;
      const newBuf = modBuf !== undefined ? modBuf : addBuf;
      let size;
      let integrity;
      if (newBuf !== undefined) {
        size = newBuf.length;
        integrity = computeIntegrity(newBuf);
      } else {
        const on = origLeaf(rel);
        if (!on || on.unpacked || on.offset === undefined) throw new Error("Missing original packed node for " + rel);
        size = on.size;
        integrity = on.integrity;
        if (!integrity) integrity = computeIntegrity(readNodeBuffer(inFd, orig.dataStart, on));
      }
      item.node.offset = String(curOffset);
      item.node.size = size;
      if (integrity !== undefined) item.node.integrity = integrity;
      curOffset += size;
      plan.push({ rel, node: item.node, newBuf: newBuf !== undefined ? newBuf : null });
    }

    const headerStrNew = JSON.stringify(newHeader);
    const hp = Pickle.createEmpty();
    hp.writeString(headerStrNew);
    const headerBufNew = hp.toBuffer();
    const sp = Pickle.createEmpty();
    sp.writeUInt32(headerBufNew.length);
    const sizeBufNew = sp.toBuffer();

    const outAbs = destAsarPath;
    outFd = fs.openSync(outAbs, "w");
    fs.writeSync(outFd, sizeBufNew, 0, sizeBufNew.length, null);
    fs.writeSync(outFd, headerBufNew, 0, headerBufNew.length, null);

    // Stream unchanged packed ranges directly from source; write patched/new buffers from memory.
    const chunkSize = BLOCK_SIZE;
    const scratch = Buffer.alloc(chunkSize);
    let writtenData = 0;
    for (const p of plan) {
      if (p.newBuf !== null) {
        let w = 0;
        while (w < p.newBuf.length) {
          const n = fs.writeSync(outFd, p.newBuf, w, p.newBuf.length - w, null);
          w += n;
        }
        writtenData += p.newBuf.length;
      } else {
        const on = origLeaf(p.rel);
        let remaining = on.size;
        let srcPos = orig.dataStart + Number(on.offset);
        while (remaining > 0) {
          const toRead = Math.min(scratch.length, remaining);
          const r = fs.readSync(inFd, scratch, 0, toRead, srcPos);
          if (r <= 0) throw new Error("Unexpected EOF copying " + p.rel);
          let w = 0;
          while (w < r) w += fs.writeSync(outFd, scratch, w, r - w, null);
          srcPos += r;
          remaining -= r;
          writtenData += r;
        }
      }
    }
    fs.closeSync(outFd);
    outFd = null;

    // Verify size and re-parse written header.
    const stat = fs.statSync(outAbs);
    const expectedSize = 8 + headerBufNew.length + writtenData;
    if (stat.size !== expectedSize) {
      throw new Error(`Written asar size mismatch: got ${stat.size}, expected ${expectedSize}`);
    }
    const vFd = fs.openSync(outAbs, "r");
    try {
      const vh = readHeaderFd(vFd);
      if (vh.headerString !== headerStrNew) throw new Error("Verification failed: header string mismatch");
      const cryptoMod = crypto;
      const origSha = cryptoMod.createHash("sha256").update(orig.headerString, "utf8").digest("hex");
      const newHdrSha = cryptoMod.createHash("sha256").update(vh.headerString, "utf8").digest("hex");
      return {
        headerString: vh.headerString,
        headerSha256: newHdrSha,
        originalHeaderSha256: origSha,
        packedLeaves: plan.length,
      };
    } finally {
      fs.closeSync(vFd);
    }
  } finally {
    fs.closeSync(inFd);
    if (outFd !== null) fs.closeSync(outFd);
  }
}

module.exports = {
  readHeaderFd,
  collectPackedJsPaths,
  readNodeBuffer,
  writeAsar,
  computeIntegrity,
};
