import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Globe, X } from "lucide-react";
import { LOCALES, TIERS, getLocaleMeta, getSiteCopy } from "../site-content";

export function LanguageSwitcher({ lang, onChangeLang, compact = false }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const menuId = useId();
  const activeMeta = getLocaleMeta(lang);
  const copy = getSiteCopy(lang).switcher;

  const groupedTiers = useMemo(
    () =>
      TIERS.map((tier) => ({
        ...tier,
        label: copy.tiers?.[tier.id] || tier.shortLabel,
        items: LOCALES.filter((item) => item.tier === tier.id),
      })),
    [copy],
  );

  useEffect(() => {
    if (!open) return undefined;

    const onPointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const handleSelect = (code) => {
    onChangeLang(code);
    setOpen(false);
    buttonRef.current?.focus();
  };

  return (
    <div className={`lang-picker${compact ? " is-compact" : ""}${open ? " is-open" : ""}`} ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className="lang-trigger"
        aria-label={copy.ariaLabel}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-controls={menuId}
        onClick={() => setOpen((current) => !current)}
      >
        <Globe size={compact ? 14 : 15} strokeWidth={1.85} aria-hidden="true" />
        <span className="lang-trigger-label">{activeMeta.nativeName}</span>
        <ChevronDown size={13} strokeWidth={2} className="lang-trigger-chev" aria-hidden="true" />
      </button>

      {open ? (
        <>
          {compact ? (
            <div className="lang-backdrop" aria-hidden="true" onClick={() => setOpen(false)} />
          ) : null}
          <div
            id={menuId}
            className="lang-popover"
            role="dialog"
            aria-label={copy.title}
          >
            <div className="lang-popover-head">
              <div>
                <strong>{copy.title}</strong>
                <span>{copy.subtitle}</span>
              </div>
              <button
                type="button"
                className="lang-close-btn"
                aria-label={copy.closeAria}
                onClick={() => setOpen(false)}
              >
                <X size={15} />
              </button>
            </div>

            <div className="lang-popover-body">
              {groupedTiers.map((group) => (
                <section key={group.id} className="lang-tier">
                  <div className="lang-tier-title">{group.label}</div>
                  <div className="lang-tier-grid">
                    {group.items.map((item) => {
                      const active = item.code === activeMeta.code;
                      const isFallback = item.coverage !== "full";
                      return (
                        <button
                          key={item.code}
                          type="button"
                          className={`lang-option${active ? " is-active" : ""}${isFallback ? " is-fallback" : ""}`}
                          lang={item.htmlLang}
                          dir={item.dir}
                          aria-pressed={active}
                          onClick={() => handleSelect(item.code)}
                        >
                          <span className="lang-option-main">
                            <span className="lang-option-native">{item.nativeName}</span>
                            <span className="lang-option-region">{item.region}</span>
                          </span>
                          <span className="lang-option-meta">
                            {isFallback ? (
                              <span className="lang-fallback-pill">{copy.fallbackTag}</span>
                            ) : null}
                            {active ? <Check size={14} strokeWidth={2.4} aria-hidden="true" /> : null}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
