import React, { useCallback, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { DesktopSite } from "./components/DesktopSite";
import { MobileSite } from "./components/MobileSite";
import { isCnBeianHost } from "./components/CnBeianBar";
import {
  LANG_STORAGE_KEY,
  detectInitialLocale,
  getLocaleMeta,
  getSiteCopy,
  normalizeLocale,
  parseRouteFromHash,
  routeHref,
} from "./site-content";
import "./styles.css";
import "./styles-v2.css";

function getInitialLocaleState() {
  if (typeof window === "undefined") {
    return { locale: "zh-Hans", source: "ssr", shouldPersist: false };
  }
  const navLanguages = Array.isArray(window.navigator?.languages) && window.navigator.languages.length > 0
    ? window.navigator.languages
    : window.navigator?.language
      ? [window.navigator.language]
      : [];
  let storage = null;
  try {
    storage = window.localStorage;
  } catch {
    storage = null;
  }
  return detectInitialLocale({
    isCnHost: isCnBeianHost(),
    search: window.location.search,
    storage,
    languages: navLanguages,
  });
}

function syncOptionalFontLink(meta, isCnHost) {
  const existing = document.head.querySelector("link[data-fnb-font]");
  if (!meta.fontHref || isCnHost) {
    if (existing) existing.remove();
    return;
  }
  if (existing && existing.getAttribute("href") === meta.fontHref) {
    return;
  }
  if (existing) existing.remove();
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = meta.fontHref;
  link.dataset.fnbFont = meta.code;
  document.head.appendChild(link);
}

function useIsMobileViewport(breakpoint = 768) {
  const query = `(max-width: ${breakpoint}px)`;
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia(query).matches : false,
  );

  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = (event) => setIsMobile(event.matches);
    setIsMobile(mql.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);

  return isMobile;
}

function RootApp() {
  const isMobile = useIsMobileViewport(768);
  const [initialState] = useState(getInitialLocaleState);
  const [lang, setLang] = useState(initialState.locale);
  const [route, setRoute] = useState(() =>
    typeof window !== "undefined" ? parseRouteFromHash(window.location.hash) : "home",
  );

  useEffect(() => {
    if (!initialState.shouldPersist) return;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, initialState.locale);
    } catch {
      // ignore storage access errors
    }
  }, [initialState]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseRouteFromHash(window.location.hash));
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    const meta = getLocaleMeta(lang);
    const copy = getSiteCopy(lang);
    const root = document.documentElement;
    root.lang = meta.htmlLang;
    root.dir = meta.dir;
    root.dataset.locale = meta.code;
    root.dataset.ltrProgress = meta.ltrProgress ? "true" : "false";
    root.style.setProperty("--locale-font-sans", meta.fontStack);
    root.style.setProperty("--locale-line-height", String(meta.minLineHeight));
    document.title = copy.pageTitle[route] || copy.pageTitle.home;

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta && copy.hero?.intro) {
      descMeta.setAttribute("content", copy.hero.intro);
    }

    syncOptionalFontLink(meta, isCnBeianHost());
  }, [lang, route]);

  const handleChangeLang = useCallback((nextLang) => {
    const normalized = normalizeLocale(nextLang) || "en";
    setLang(normalized);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, normalized);
    } catch {
      // ignore storage access errors
    }
  }, []);

  const handleNavigate = useCallback((nextRoute) => {
    const targetHash = routeHref(nextRoute);
    setRoute(nextRoute);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  if (isMobile) {
    return (
      <MobileSite
        route={route}
        lang={lang}
        onNavigate={handleNavigate}
        onChangeLang={handleChangeLang}
      />
    );
  }

  return (
    <DesktopSite
      route={route}
      lang={lang}
      onNavigate={handleNavigate}
      onChangeLang={handleChangeLang}
    />
  );
}

createRoot(document.getElementById("root")).render(<RootApp />);
