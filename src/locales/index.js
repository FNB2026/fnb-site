import { zhHans } from "./zh-Hans.js";
import { en } from "./en.js";
import { zhHant } from "./zh-Hant.js";
import { ja } from "./ja.js";
import { ko } from "./ko.js";
import { de } from "./de.js";
import { fr } from "./fr.js";
import { es } from "./es.js";
import { ru } from "./ru.js";
import { ar } from "./ar.js";
import {
  LANG_STORAGE_KEY,
  FULL_LOCALE_CODES,
  TIERS,
  LOCALES,
  normalizeLocale,
  getLocaleMeta,
  resolveContentCode,
  detectInitialLocale,
} from "./registry.js";

export const LOCALE_BUNDLES = {
  "zh-Hans": zhHans,
  en,
  "zh-Hant": zhHant,
  ja,
  ko,
  de,
  fr,
  es,
  ru,
  ar,
};

export function getSiteCopy(code) {
  const resolved = resolveContentCode(code);
  return LOCALE_BUNDLES[resolved] || en;
}

export {
  zhHans,
  en,
  zhHant,
  ja,
  ko,
  de,
  fr,
  es,
  ru,
  ar,
  LANG_STORAGE_KEY,
  FULL_LOCALE_CODES,
  TIERS,
  LOCALES,
  normalizeLocale,
  getLocaleMeta,
  resolveContentCode,
  detectInitialLocale,
};
