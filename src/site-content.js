import {
  LOCALE_BUNDLES,
  getSiteCopy,
  normalizeLocale,
  getLocaleMeta,
  resolveContentCode,
  detectInitialLocale,
  LANG_STORAGE_KEY,
  FULL_LOCALE_CODES,
  TIERS,
  LOCALES,
} from "./locales/index.js";

export const ROUTES = ["home", "features", "ideas", "developers", "contact", "donate", "sponsorship", "ops-network"];

export function parseRouteFromHash(rawHash = "") {
  const cleaned = String(rawHash || "")
    .replace(/^#\/?/, "")
    .trim()
    .toLowerCase();

  if (
    !cleaned ||
    cleaned === "top" ||
    cleaned === "home" ||
    cleaned === "product" ||
    cleaned === "experience" ||
    cleaned === "highlights" ||
    cleaned === "downloads" ||
    cleaned === "download" ||
    cleaned === "onboarding"
  ) {
    return "home";
  }
  if (
    cleaned === "features" ||
    cleaned === "capabilities" ||
    cleaned === "paradigm" ||
    cleaned === "compare" ||
    cleaned === "architecture" ||
    cleaned === "federation" ||
    cleaned === "distributed"
  ) {
    return "features";
  }
  if (
    cleaned === "ideas" ||
    cleaned === "vision" ||
    cleaned === "philosophy" ||
    cleaned === "future" ||
    cleaned === "about" ||
    cleaned === "articles"
  ) {
    return "ideas";
  }
  if (
    cleaned === "developers" ||
    cleaned === "docs" ||
    cleaned === "community" ||
    cleaned === "geek"
  ) {
    return "developers";
  }
  if (cleaned === "donate" || cleaned === "donation") {
    return "donate";
  }
  if (cleaned === "sponsor" || cleaned === "sponsorship") {
    return "sponsorship";
  }
  if (
    cleaned === "contact" ||
    cleaned === "cooperation" ||
    cleaned === "partner" ||
    cleaned === "partners"
  ) {
    return "contact";
  }
  if (cleaned === "ops-network") {
    return "ops-network";
  }
  if (cleaned === "network" || cleaned === "stats" || cleaned === "beacon") {
    return "developers";
  }
  return "home";
}

export function routeHref(route) {
  if (route === "ops-network") return "#ops-network";
  return `#/${route}`;
}

// Keep explicit zh/en literal blocks for backward compatibility with
// fnb/scripts/check-l10n.mjs and fnb-site/scripts/check-sync-with-open.mjs.
export const SITE_COPY = {
  zh: {
    ...LOCALE_BUNDLES["zh-Hans"],
  },
  en: {
    ...LOCALE_BUNDLES.en,
  },
  "zh-Hans": LOCALE_BUNDLES["zh-Hans"],
  "zh-Hant": LOCALE_BUNDLES["zh-Hant"],
  ja: LOCALE_BUNDLES.ja,
  ko: LOCALE_BUNDLES.ko,
  de: LOCALE_BUNDLES.de,
  fr: LOCALE_BUNDLES.fr,
  es: LOCALE_BUNDLES.es,
  ru: LOCALE_BUNDLES.ru,
  ar: LOCALE_BUNDLES.ar,
};

export {
  getSiteCopy,
  normalizeLocale,
  getLocaleMeta,
  resolveContentCode,
  detectInitialLocale,
  LANG_STORAGE_KEY,
  FULL_LOCALE_CODES,
  TIERS,
  LOCALES,
};
