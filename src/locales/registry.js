export const LANG_STORAGE_KEY = "fnb-site-lang";

export const FULL_LOCALE_CODES = [
  "zh-Hans",
  "en",
  "zh-Hant",
  "ja",
  "ko",
  "de",
  "fr",
  "es",
  "ru",
  "hi",
  "my",
  "vi",
  "th",
  "id",
  "ar",
  "fa",
  "he",
];

const FULL_LOCALE_SET = new Set(FULL_LOCALE_CODES);

export const TIERS = [
  { id: "T1", shortLabel: "T1 · CJK" },
  { id: "T2", shortLabel: "T2 · Europe / Cyrillic" },
  { id: "T3", shortLabel: "T3 · South & SE Asia" },
  { id: "T4", shortLabel: "T4 · Middle East RTL" },
];

export const LOCALES = [
  {
    code: "zh-Hans",
    htmlLang: "zh-CN",
    nativeName: "简体中文",
    enName: "Simplified Chinese",
    region: "中国大陆 / 新加坡",
    tier: "T1",
    dir: "ltr",
    minLineHeight: 1.55,
    fontStack: '"PingFang SC", "Noto Sans CJK SC", "Source Han Sans SC", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    fontHref: null,
    coverage: "full",
    fallbackTo: null,
    ltrProgress: false,
    tagline: "把记忆留在自己手里，把打扰留在门外。",
  },
  {
    code: "zh-Hant",
    htmlLang: "zh-Hant",
    nativeName: "繁體中文",
    enName: "Traditional Chinese",
    region: "台灣 / 香港 / 澳門",
    tier: "T1",
    dir: "ltr",
    minLineHeight: 1.55,
    fontStack: '"PingFang TC", "Noto Sans CJK TC", "Source Han Sans TC", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    fontHref: null,
    coverage: "full",
    fallbackTo: null,
    ltrProgress: false,
    tagline: "把記憶留在自己手裡，把打擾留在門外。",
  },
  {
    code: "ja",
    htmlLang: "ja",
    nativeName: "日本語",
    enName: "Japanese",
    region: "日本",
    tier: "T1",
    dir: "ltr",
    minLineHeight: 1.65,
    fontStack: '"Hiragino Sans", "Noto Sans CJK JP", "BIZ UDPGothic", -apple-system, BlinkMacSystemFont, sans-serif',
    fontHref: null,
    coverage: "full",
    fallbackTo: null,
    ltrProgress: false,
    tagline: "記憶は自分の手元に、ノイズは扉の外に。",
  },
  {
    code: "ko",
    htmlLang: "ko",
    nativeName: "한국어",
    enName: "Korean",
    region: "대한민국",
    tier: "T1",
    dir: "ltr",
    minLineHeight: 1.6,
    fontStack: '"Apple SD Gothic Neo", "Pretendard", "Noto Sans CJK KR", -apple-system, BlinkMacSystemFont, sans-serif',
    fontHref: null,
    coverage: "full",
    fallbackTo: null,
    ltrProgress: false,
    tagline: "기억은 내 손안에, 방해는 문밖에 두세요.",
  },
  {
    code: "en",
    htmlLang: "en",
    nativeName: "English",
    enName: "English",
    region: "Global",
    tier: "T2",
    dir: "ltr",
    minLineHeight: 1.45,
    fontStack: '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Roboto, sans-serif',
    fontHref: null,
    coverage: "full",
    fallbackTo: null,
    ltrProgress: false,
    tagline: "Keep your memories in your hands, and noise outside the door.",
  },
  {
    code: "de",
    htmlLang: "de",
    nativeName: "Deutsch",
    enName: "German",
    region: "Deutschland / Österreich / Schweiz",
    tier: "T2",
    dir: "ltr",
    minLineHeight: 1.5,
    fontStack: '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontHref: null,
    coverage: "full",
    fallbackTo: null,
    ltrProgress: false,
    tagline: "Deine Erinnerungen bleiben bei dir, Störungen bleiben draußen.",
  },
  {
    code: "fr",
    htmlLang: "fr",
    nativeName: "Français",
    enName: "French",
    region: "France / Canada / Francophonie",
    tier: "T2",
    dir: "ltr",
    minLineHeight: 1.5,
    fontStack: '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontHref: null,
    coverage: "full",
    fallbackTo: null,
    ltrProgress: false,
    tagline: "Gardez vos souvenirs entre vos mains et les distractions dehors.",
  },
  {
    code: "es",
    htmlLang: "es",
    nativeName: "Español",
    enName: "Spanish",
    region: "España / Latinoamérica",
    tier: "T2",
    dir: "ltr",
    minLineHeight: 1.5,
    fontStack: '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontHref: null,
    coverage: "full",
    fallbackTo: null,
    ltrProgress: false,
    tagline: "Guarda tus recuerdos en tus manos y deja el ruido afuera.",
  },
  {
    code: "ru",
    htmlLang: "ru",
    nativeName: "Русский",
    enName: "Russian",
    region: "Русскоязычный регион",
    tier: "T2",
    dir: "ltr",
    minLineHeight: 1.5,
    fontStack: '"Inter", "Noto Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontHref: null,
    coverage: "full",
    fallbackTo: null,
    ltrProgress: false,
    tagline: "Храните воспоминания у себя, а лишний шум — за порогом.",
  },
  {
    code: "hi",
    htmlLang: "hi",
    nativeName: "हिन्दी",
    enName: "Hindi",
    region: "भारत",
    tier: "T3",
    dir: "ltr",
    minLineHeight: 1.65,
    fontStack: '"Noto Sans Devanagari", "Kohinoor Devanagari", "Inter", sans-serif',
    fontHref: "https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap",
    coverage: "full",
    fallbackTo: null,
    ltrProgress: false,
    tagline: "अपनी यादें अपने हाथ में रखें, शोर को दरवाज़े के बाहर।",
  },
  {
    code: "my",
    htmlLang: "my",
    nativeName: "မြန်မာဘာသာ",
    enName: "Burmese",
    region: "မြန်မာ",
    tier: "T3",
    dir: "ltr",
    minLineHeight: 1.8,
    fontStack: '"Noto Sans Myanmar", "Padauk", "Pyidaungsu", sans-serif',
    fontHref: "https://fonts.googleapis.com/css2?family=Noto+Sans+Myanmar:wght@400;500;600;700&display=swap",
    coverage: "full",
    fallbackTo: null,
    ltrProgress: false,
    tagline: "သင့်မှတ်ဉာဏ်များကို သင့်လက်ထဲတွင်သာ ထားရှိပါ။",
  },
  {
    code: "vi",
    htmlLang: "vi",
    nativeName: "Tiếng Việt",
    enName: "Vietnamese",
    region: "Việt Nam",
    tier: "T3",
    dir: "ltr",
    minLineHeight: 1.55,
    fontStack: '"Be Vietnam Pro", "Plus Jakarta Sans", "Inter", "Noto Sans", sans-serif',
    fontHref: "https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap",
    coverage: "full",
    fallbackTo: null,
    ltrProgress: false,
    tagline: "Giữ ký ức trong tay bạn, để mọi phiền nhiễu ngoài cánh cửa.",
  },
  {
    code: "th",
    htmlLang: "th",
    nativeName: "ภาษาไทย",
    enName: "Thai",
    region: "ประเทศไทย",
    tier: "T3",
    dir: "ltr",
    minLineHeight: 1.7,
    fontStack: '"Noto Sans Thai", "IBM Plex Sans Thai", "Sarabun", sans-serif',
    fontHref: "https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@400;500;600;700&display=swap",
    coverage: "full",
    fallbackTo: null,
    ltrProgress: false,
    tagline: "เก็บความทรงจำไว้ในมือคุณ ปล่อยเสียงรบกวนไว้นอกประตู",
  },
  {
    code: "id",
    htmlLang: "id",
    nativeName: "Bahasa Indonesia",
    enName: "Indonesian",
    region: "Indonesia",
    tier: "T3",
    dir: "ltr",
    minLineHeight: 1.5,
    fontStack: '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, Roboto, sans-serif',
    fontHref: null,
    coverage: "full",
    fallbackTo: null,
    ltrProgress: false,
    tagline: "Simpan kenangan di tanganmu, biarkan gangguan di luar pintu.",
  },
  {
    code: "ar",
    htmlLang: "ar",
    nativeName: "العربية",
    enName: "Arabic",
    region: "MENA",
    tier: "T4",
    dir: "rtl",
    minLineHeight: 1.7,
    fontStack: '"IBM Plex Sans Arabic", "Noto Sans Arabic", "SF Arabic", sans-serif',
    fontHref: "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap",
    coverage: "full",
    fallbackTo: null,
    ltrProgress: false,
    tagline: "احتفظ بذكرياتك بين يديك، واترك الضجيج خارج الباب.",
  },
  {
    code: "fa",
    htmlLang: "fa",
    nativeName: "فارسی",
    enName: "Persian",
    region: "فارسی‌زبانان",
    tier: "T4",
    dir: "rtl",
    minLineHeight: 1.7,
    fontStack: '"Vazirmatn", "IBM Plex Sans Arabic", "Noto Sans Arabic", sans-serif',
    fontHref: "https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700&display=swap",
    coverage: "full",
    fallbackTo: null,
    ltrProgress: false,
    tagline: "خاطره‌هایت را در دست خودت نگه دار و شلوغی را پشت در بگذار.",
  },
  {
    code: "he",
    htmlLang: "he",
    nativeName: "עברית",
    enName: "Hebrew",
    region: "ישראל",
    tier: "T4",
    dir: "rtl",
    minLineHeight: 1.55,
    fontStack: '"IBM Plex Sans Hebrew", "Noto Sans Hebrew", "Heebo", sans-serif',
    fontHref: "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Hebrew:wght@400;500;600;700&display=swap",
    coverage: "full",
    fallbackTo: null,
    ltrProgress: true,
    tagline: "שמור את הזיכרונות בידיים שלך, ואת הרעש מחוץ לדלת.",
  },
];

const LOCALE_MAP = new Map(LOCALES.map((item) => [item.code, item]));

export function normalizeLocale(raw) {
  if (!raw) return null;
  const cleaned = String(raw).trim().replace(/_/g, "-").toLowerCase();
  if (!cleaned) return null;

  if (
    cleaned === "zh" ||
    cleaned === "zh-cn" ||
    cleaned === "zh-sg" ||
    cleaned.startsWith("zh-hans")
  ) {
    return "zh-Hans";
  }
  if (
    cleaned === "zh-tw" ||
    cleaned === "zh-hk" ||
    cleaned === "zh-mo" ||
    cleaned.startsWith("zh-hant")
  ) {
    return "zh-Hant";
  }
  if (cleaned === "en" || cleaned.startsWith("en-")) {
    return "en";
  }
  if (cleaned === "in" || cleaned.startsWith("in-")) {
    return "id";
  }
  if (cleaned === "iw" || cleaned.startsWith("iw-")) {
    return "he";
  }

  const base = cleaned.split("-")[0];
  const matched = LOCALES.find((item) => item.code.toLowerCase() === cleaned || item.code.toLowerCase() === base);
  return matched ? matched.code : null;
}

export function getLocaleMeta(code) {
  const normalized = normalizeLocale(code) || "zh-Hans";
  return LOCALE_MAP.get(normalized) || LOCALES[0];
}

export function resolveContentCode(code) {
  const normalized = normalizeLocale(code) || "en";
  return FULL_LOCALE_SET.has(normalized) ? normalized : "en";
}

export function detectInitialLocale({
  isCnHost = false,
  search = "",
  storage = null,
  languages = [],
} = {}) {
  if (search) {
    try {
      const params = new URLSearchParams(search);
      const fromUrl = normalizeLocale(params.get("lang"));
      if (fromUrl) {
        return { locale: fromUrl, source: "url", shouldPersist: false };
      }
    } catch {
      // ignore malformed query strings
    }
  }

  if (storage && typeof storage.getItem === "function") {
    try {
      const saved = normalizeLocale(storage.getItem(LANG_STORAGE_KEY));
      if (saved) {
        return { locale: saved, source: "storage", shouldPersist: false };
      }
    } catch {
      // ignore storage errors
    }
  }

  if (isCnHost) {
    return { locale: "zh-Hans", source: "cn-host", shouldPersist: false };
  }

  const candidates = Array.isArray(languages) ? languages : [];
  for (const tag of candidates) {
    const matched = normalizeLocale(tag);
    if (matched) {
      return { locale: matched, source: "navigator", shouldPersist: true };
    }
  }

  return { locale: "en", source: "default", shouldPersist: true };
}
