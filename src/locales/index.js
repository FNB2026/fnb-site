import { zhHans } from "./zh-Hans.js";
import { en } from "./en.js";
import { zhHant } from "./zh-Hant.js";
import { ja } from "./ja.js";
import { ko } from "./ko.js";
import { de } from "./de.js";
import { fr } from "./fr.js";
import { es } from "./es.js";
import { ru } from "./ru.js";
import { hi } from "./hi.js";
import { my } from "./my.js";
import { vi } from "./vi.js";
import { th } from "./th.js";
import { id } from "./id.js";
import { ar } from "./ar.js";
import { fa } from "./fa.js";
import { he } from "./he.js";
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
  hi,
  my,
  vi,
  th,
  id,
  ar,
  fa,
  he,
};

export function getSiteCopy(code) {
  const resolved = resolveContentCode(code);
  const bundle = LOCALE_BUNDLES[resolved] || en;
  if (bundle.contact) return bundle;
  return {
    ...bundle,
    contact: en.contact,
  };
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
  hi,
  my,
  vi,
  th,
  id,
  ar,
  fa,
  he,
  LANG_STORAGE_KEY,
  FULL_LOCALE_CODES,
  TIERS,
  LOCALES,
  normalizeLocale,
  getLocaleMeta,
  resolveContentCode,
  detectInitialLocale,
};
