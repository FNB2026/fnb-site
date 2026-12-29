import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  LOCALES,
  TIERS,
  FULL_LOCALE_CODES,
  LANG_STORAGE_KEY,
  normalizeLocale,
  detectInitialLocale,
  getLocaleMeta,
  resolveContentCode,
} from "../../src/locales/registry.js";
import { LOCALE_BUNDLES } from "../../src/locales/index.js";
import { SITE_COPY } from "../../src/site-content.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_ROOT = path.resolve(__dirname, "../..");

const ZAWGYI_RE = /[\u1060-\u1097\u1033\u1034\u107D-\u1085]/;
const FORBIDDEN_RE = /微信|钉钉|飞书|企业微信|小红书|抖音|腾讯云|阿里云|字节跳动|华为|小米|\bWeChat\b|\bWeixin\b|\bDingTalk\b|\bSlack\b|\bNotion\b|\bObsidian\b|\bOpenAI\b|\bChatGPT\b|\bClaude\b|\bQQ\b|群聊|群组|Group Chat|证据|\bEvidence\b/gi;

function createStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
  };
}

function collectKeys(obj, prefix = "", out = new Set()) {
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) return out;
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    out.add(key);
    if (v && typeof v === "object" && !Array.isArray(v)) {
      collectKeys(v, key, out);
    }
  }
  return out;
}

test("registry defines 17 locales across 4 tiers with 3 RTL locales", () => {
  assert.equal(LOCALES.length, 17);
  assert.equal(TIERS.length, 4);
  assert.equal(FULL_LOCALE_CODES.length, 17);
  for (const loc of LOCALES) {
    assert.equal(loc.coverage, "full", `Locale ${loc.code} should be full coverage`);
    assert.equal(loc.fallbackTo, null, `Locale ${loc.code} should not fall back`);
  }
  const rtl = LOCALES.filter((l) => l.dir === "rtl").map((l) => l.code).sort();
  assert.deepEqual(rtl, ["ar", "fa", "he"]);
  assert.equal(getLocaleMeta("he").ltrProgress, true);
  assert.equal(resolveContentCode("my"), "my");
  assert.equal(resolveContentCode("fa"), "fa");
  assert.equal(resolveContentCode("he"), "he");
  assert.equal(resolveContentCode("de"), "de");
  assert.equal(normalizeLocale("in-ID"), "id");
  assert.equal(normalizeLocale("iw-IL"), "he");
});

test("detectInitialLocale respects URL, storage, .cn host priority, and navigator languages", () => {
  // .cn host defaults to zh-Hans even with en-US browser
  const cnRes = detectInitialLocale({
    isCnHost: true,
    search: "",
    storage: createStorage(),
    languages: ["en-US", "fr"],
  });
  assert.equal(cnRes.locale, "zh-Hans");
  assert.equal(cnRes.source, "cn-host");

  // .net host matches navigator.languages and requests persistence
  const netDe = detectInitialLocale({
    isCnHost: false,
    search: "",
    storage: createStorage(),
    languages: ["de-AT", "en-US"],
  });
  assert.equal(netDe.locale, "de");
  assert.equal(netDe.shouldPersist, true);

  // Legacy saved "zh" maps to "zh-Hans"
  const savedZh = detectInitialLocale({
    isCnHost: false,
    search: "",
    storage: createStorage({ [LANG_STORAGE_KEY]: "zh" }),
    languages: ["ja"],
  });
  assert.equal(savedZh.locale, "zh-Hans");
  assert.equal(savedZh.source, "storage");

  // URL ?lang= overrides storage and host
  const fromUrl = detectInitialLocale({
    isCnHost: true,
    search: "?lang=ar",
    storage: createStorage({ [LANG_STORAGE_KEY]: "en" }),
    languages: ["zh-CN"],
  });
  assert.equal(fromUrl.locale, "ar");
  assert.equal(fromUrl.source, "url");

  assert.equal(normalizeLocale("zh-TW"), "zh-Hant");
  assert.equal(normalizeLocale("zh_SG"), "zh-Hans");
  assert.equal(normalizeLocale("en-GB"), "en");
});

test("all 17 full site locale bundles match en schema keys and pass brand/script redlines", () => {
  const baseKeys = collectKeys(LOCALE_BUNDLES.en);
  for (const code of FULL_LOCALE_CODES) {
    const bundle = LOCALE_BUNDLES[code];
    assert.ok(bundle, `Missing bundle ${code}`);
    const keys = collectKeys(bundle);
    const missing = [...baseKeys].filter((k) => !keys.has(k));
    assert.deepEqual(missing, [], `Locale ${code} missing keys: ${missing.join(", ")}`);

    const raw = JSON.stringify(bundle);
    const hits = raw.match(FORBIDDEN_RE);
    assert.equal(hits, null, `Locale ${code} contains forbidden terms: ${hits?.join(", ")}`);
    if (code === "my") {
      assert.equal(ZAWGYI_RE.test(raw), false, "Burmese site bundle must use pure Unicode");
    }
    if (code === "fa") {
      assert.equal(raw.includes("\u200c"), true, "Persian site bundle must preserve ZWNJ (U+200C)");
    }
  }
  assert.ok(SITE_COPY.zh.hero.primaryCta.includes("v0.3.17"));
  assert.ok(SITE_COPY.en.hero.primaryCta.includes("v0.3.17"));
});

test("unified demo engine removed demo-en.js and provides 17 valid JSON packs", () => {
  assert.equal(
    fs.existsSync(path.join(SITE_ROOT, "public/demo/demo-en.js")),
    false,
    "public/demo/demo-en.js must be removed after unifying demo.js",
  );

  for (const loc of LOCALES) {
    const jsonPath = path.join(SITE_ROOT, "public/demo/i18n", `${loc.code}.json`);
    assert.ok(fs.existsSync(jsonPath), `Missing demo pack: ${loc.code}.json`);
    const raw = fs.readFileSync(jsonPath, "utf8");
    const pack = JSON.parse(raw);

    assert.equal(pack.meta.code, loc.code);
    assert.equal(pack.meta.dir, loc.dir);
    if (loc.code === "he") {
      assert.equal(pack.meta.ltrProgress, true);
    }
    if (loc.code === "en") {
      assert.deepEqual(pack.chrome.tabs, {
        flow: "Flow",
        node: "Node",
        block: "Block",
        settings: "Me",
      });
    }
    if (loc.code === "my") {
      assert.equal(ZAWGYI_RE.test(raw), false, "Burmese demo pack must use pure Unicode");
    }
    assert.equal(FORBIDDEN_RE.test(raw), false, `Demo pack ${loc.code}.json violated brand redlines`);
    FORBIDDEN_RE.lastIndex = 0;
  }
});
