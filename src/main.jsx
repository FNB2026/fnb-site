import React, { useCallback, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { DesktopSite } from "./components/DesktopSite";
import { MobileSite } from "./components/MobileSite";
import { SITE_COPY, parseRouteFromHash, routeHref } from "./site-content";
import "./styles.css";
import "./styles-v2.css";

const LANG_STORAGE_KEY = "fnb-site-lang";

function getInitialLang() {
  if (typeof window === "undefined") return "zh";
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === "zh" || saved === "en") return saved;
  } catch {
    // ignore storage access errors
  }
  const navLang = (window.navigator?.language || "").toLowerCase();
  return navLang.startsWith("zh") ? "zh" : "zh";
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
  const [lang, setLang] = useState(getInitialLang);
  const [route, setRoute] = useState(() =>
    typeof window !== "undefined" ? parseRouteFromHash(window.location.hash) : "home",
  );

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseRouteFromHash(window.location.hash));
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    const copy = SITE_COPY[lang] || SITE_COPY.zh;
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
    document.title = copy.pageTitle[route] || copy.pageTitle.home;
  }, [lang, route]);

  const handleChangeLang = useCallback((nextLang) => {
    const normalized = nextLang === "en" ? "en" : "zh";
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
