"use strict";
// Persian branding for the OpenBot renderer (injected into renderer/index.html of app.asar).
// - Vazir font for lang="fa"
// - Language/login screen: OpenBot logo replaced by the custom logo; credit line + KiyaHub link + slogan.
const { LOGO_PNG_B64, VAZIR_REGULAR_WOFF2_B64, VAZIR_BOLD_WOFF2_B64 } = require("./brand-assets.cjs");

const BRAND = {
  line1: "فارسی‌سازی شده توسط کیاهاب",
  linkText: "KiyaHub",
  link: "https://github.com/KiyaHub",
  line2: "جاوید شاه 👑",
};

const STYLE = [
  '@font-face{font-family:"VazirFA";src:url(data:font/woff2;base64,' + VAZIR_REGULAR_WOFF2_B64 + ') format("woff2");font-weight:400;font-style:normal;font-display:block}',
  '@font-face{font-family:"VazirFA";src:url(data:font/woff2;base64,' + VAZIR_BOLD_WOFF2_B64 + ') format("woff2");font-weight:700;font-style:normal;font-display:block}',
  'html[lang="fa"] body{font-family:"VazirFA",Vazir,Tahoma,sans-serif}',
  'html[lang="fa"] button,html[lang="fa"] input,html[lang="fa"] textarea,html[lang="fa"] select{font-family:inherit}',
  ".fa-brand{display:flex;flex-direction:column;align-items:center;gap:8px;margin-top:20px;text-align:center;direction:rtl}",
  ".fa-brand-line{margin:0;font-size:14px;opacity:.8}",
  ".fa-brand-slogan{font-size:15px;font-weight:700;opacity:1}",
  ".fa-brand-link{display:inline-block;padding:6px 18px;border-radius:999px;border:1px solid currentColor;color:inherit;text-decoration:none;font-weight:700}",
  ".fa-brand-link:hover{opacity:.75}",
].join("\n");

// Runs inside the renderer. Receives its config as an argument (no closure), so it can be stringified.
function faRuntime(cfg) {
  window.__faBrandRan = true;
  function isFa() {
    return document.documentElement.getAttribute("lang") === "fa";
  }
  function removeBrand() {
    var old = document.querySelectorAll(".fa-brand");
    for (var i = 0; i < old.length; i++) old[i].remove();
  }
  function sync() {
    if (!isFa()) {
      removeBrand();
      return;
    }
    var svgLogo = document.querySelector(".account-login-logo, svg.app-logo, .app-logo");
    if (svgLogo && svgLogo.tagName && svgLogo.tagName.toLowerCase() === "svg") {
      var img = document.createElement("img");
      img.src = cfg.logo;
      img.alt = "OpenBot";
      img.className = svgLogo.getAttribute("class") || "";
      img.setAttribute("draggable", "false");
      svgLogo.replaceWith(img);
    }
    var anchor = document.querySelector(".language-wheel-continue");
    if (!anchor) {
      var buttons = document.querySelectorAll("button");
      for (var b = 0; b < buttons.length; b++) {
        if ((buttons[b].textContent || "").indexOf("ادامه") !== -1) {
          anchor = buttons[b];
          break;
        }
      }
    }
    var host = anchor ? anchor.parentNode : null;
    if (host && !host.querySelector(".fa-brand")) {
      var box = document.createElement("div");
      box.className = "fa-brand";
      var p1 = document.createElement("p");
      p1.className = "fa-brand-line";
      p1.textContent = cfg.line1;
      var a = document.createElement("a");
      a.className = "fa-brand-link";
      a.href = cfg.link;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = cfg.linkText;
      var p2 = document.createElement("p");
      p2.className = "fa-brand-line fa-brand-slogan";
      p2.textContent = cfg.line2;
      box.appendChild(p1);
      box.appendChild(a);
      box.appendChild(p2);
      anchor.parentNode.insertBefore(box, anchor.nextSibling);
    }
  }
  var queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    Promise.resolve().then(function () {
      queued = false;
      sync();
    });
  }
  new MutationObserver(schedule).observe(document.documentElement, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ["lang"],
  });
  sync();
}

function buildRuntimeScript() {
  const cfg = { ...BRAND, logo: "./fa-logo.png" };
  return "(" + faRuntime.toString() + ")(" + JSON.stringify(cfg) + ");\n";
}

const RUNTIME_FILE = "fa-brand.js";
const LOGO_FILE = "fa-logo.png";

// Files to add next to renderer/index.html (external script avoids inline-script CSP issues).
function rendererAdditions(dirPrefix) {
  return new Map([
    [dirPrefix + RUNTIME_FILE, Buffer.from(buildRuntimeScript(), "utf8")],
    [dirPrefix + LOGO_FILE, Buffer.from(LOGO_PNG_B64, "base64")],
  ]);
}

// Injects style + external script before </head>. Throws if the document shape is unexpected.
function injectIntoIndexHtml(html) {
  const marker = "</head>";
  if (html.split(marker).length !== 2) throw new Error("renderer index.html: expected exactly one </head>");
  if (html.includes("FA_BRAND_MARKER")) throw new Error("renderer index.html already patched");
  const block =
    "<!-- FA_BRAND_MARKER -->\n<style>" + STYLE + '</style>\n<script src="./' + RUNTIME_FILE + '"></script>\n';
  return html.replace(marker, block + marker);
}

module.exports = { injectIntoIndexHtml, rendererAdditions, BRAND, STYLE, RUNTIME_FILE, LOGO_FILE };
