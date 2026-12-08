import React from "react";

export function LanguageSwitcher({ lang, onChangeLang }) {
  return (
    <div className="lang-switch" role="group" aria-label="Language switcher">
      <button
        type="button"
        className={`lang-btn${lang === "zh" ? " is-active" : ""}`}
        aria-pressed={lang === "zh"}
        onClick={() => onChangeLang("zh")}
      >
        中文
      </button>
      <button
        type="button"
        className={`lang-btn${lang === "en" ? " is-active" : ""}`}
        aria-pressed={lang === "en"}
        onClick={() => onChangeLang("en")}
      >
        EN
      </button>
    </div>
  );
}
