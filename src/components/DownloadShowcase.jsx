import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Boxes,
  Clock,
  Download,
  Laptop,
  Monitor,
  Smartphone,
  Sparkles,
  Tablet,
  Terminal,
} from "lucide-react";
import { GooglePlayIcon } from "./StoreIcons";
import { getSiteCopy } from "../site-content";

export function detectDesktopPlatform() {
  if (typeof navigator === "undefined") return null;
  const ua = (navigator.userAgent || "").toLowerCase();
  const plat = (navigator.userAgentData?.platform || navigator.platform || "").toLowerCase();

  if (/iphone|ipad|ipod|android|mobile/.test(ua)) return null;

  if (plat.includes("mac") || ua.includes("mac os x") || ua.includes("macintosh")) {
    return "macos";
  }
  if (plat.includes("win") || ua.includes("windows")) {
    return "windows";
  }
  if (plat.includes("linux") || ua.includes("linux")) {
    return "linux";
  }
  return null;
}

export function detectMobilePlatform() {
  if (typeof navigator === "undefined") return null;
  const ua = (navigator.userAgent || "").toLowerCase();
  if (ua.includes("android")) return "android";
  if (ua.includes("iphone") || ua.includes("ipod")) return "ios";
  if (ua.includes("ipad") || (ua.includes("macintosh") && navigator.maxTouchPoints > 1)) return "ipad";
  return null;
}

export const DESKTOP_RELEASE_VERSION = "0.3.18";
export const MOBILE_RELEASE_VERSION = "1.0.14";

const PLATFORM_META = {
  ios: { Icon: Smartphone },
  android: {
    Icon: Smartphone,
    qrSrc: "/qr/google-play.svg",
    equalActions: true,
    actions: [
      {
        href: "https://play.google.com/store/apps/details?id=net.fnbapp.mobile",
        variant: "is-live is-play",
        external: true,
        icon: "google-play",
      },
      {
        href: "https://www.fnbapp.net/dl/latest/android",
        variant: "is-live",
      },
    ],
  },
  tablet: { Icon: Tablet },
  macos: {
    Icon: Laptop,
    actions: [{ href: "https://www.fnbapp.net/dl/latest/macos", variant: "is-live" }],
  },
  windows: {
    Icon: Monitor,
    actions: [{ href: "https://www.fnbapp.net/dl/latest/windows", variant: "is-live" }],
  },
  "pocket-node": {
    Icon: Smartphone,
    qrSrc: "/qr/pocket.svg",
    actions: [{ href: "https://www.fnbapp.net/dl/latest/pocket", variant: "is-live" }],
  },
  docker: {
    Icon: Boxes,
    equalActions: true,
    installCommand: "ghcr.io/fnb2026/fnb-api:latest",
    actions: [
      { href: "https://www.fnbapp.net/dl/latest/docker-compose.yml", variant: "is-live" },
      { href: "https://www.fnbapp.net/dl/docker/latest/env", variant: "is-live" },
    ],
  },
  linux: {
    Icon: Terminal,
    equalActions: true,
    installCommand: "curl -fsSL https://www.fnbapp.net/dl/latest/install.sh | sh",
    actions: [
      { href: "https://www.fnbapp.net/dl/latest/linux-amd64", variant: "is-live" },
      { href: "https://www.fnbapp.net/dl/latest/linux-arm64", variant: "is-live" },
    ],
  },
};

export function getDownloadGroups(lang = "zh-Hans") {
  const localized = getSiteCopy(lang).downloadsData.groups;
  return localized.map((group) => ({
    ...group,
    items: group.items.map((item) => {
      const meta = PLATFORM_META[item.platformId] || {};
      const actions = meta.actions && item.actions
        ? meta.actions.map((a, idx) => ({ ...a, label: item.actions[idx]?.label || "" }))
        : undefined;
      return {
        ...item,
        Icon: meta.Icon || Smartphone,
        equalActions: meta.equalActions || false,
        installCommand: meta.installCommand,
        qrSrc: item.platformId === "android"
          ? (lang === "zh-Hans" || lang === "zh-Hant" || lang === "zh" ? "/qr/android.svg" : "/qr/google-play.svg")
          : meta.qrSrc,
        actions,
      };
    }),
  }));
}

export const DOWNLOAD_GROUPS = getDownloadGroups("zh-Hans");

function DownloadQrTrigger({ id, src, items, copy }) {
  const [pinned, setPinned] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const isOpen = pinned || hovered || keyboardFocus;
  const isDual = Array.isArray(items) && items.length > 1;

  useEffect(() => {
    if (!pinned) return undefined;

    const onPointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) setPinned(false);
    };
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setPinned(false);
      setHovered(false);
      setKeyboardFocus(false);
      triggerRef.current?.blur();
    };

    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [pinned]);

  const togglePinned = () => {
    setPinned((current) => {
      if (current) {
        setHovered(false);
        setKeyboardFocus(false);
      }
      return !current;
    });
  };

  return (
    <div
      className={`download-qr${isOpen ? " is-open" : ""}${pinned ? " is-pinned" : ""}${isDual ? " is-dual" : ""}`}
      ref={rootRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <button
        type="button"
        ref={triggerRef}
        className="download-qr-trigger"
        aria-label={copy.trigger}
        aria-expanded={isOpen}
        aria-controls={`qr-popover-${id}`}
        onClick={togglePinned}
        onFocus={(event) => {
          if (event.currentTarget.matches(":focus-visible")) setKeyboardFocus(true);
        }}
        onBlur={() => setKeyboardFocus(false)}
      >
        <img src={src} alt="" width="26" height="26" decoding="async" />
      </button>
      <div
        className={`download-qr-pop${isDual ? " is-dual" : ""}`}
        id={`qr-popover-${id}`}
        role="dialog"
        aria-label={copy.title}
      >
        {isDual ? (
          <div className="download-qr-dual">
            {items.map((item) => (
              <div key={item.key} className="download-qr-col">
                <img
                  className="download-qr-image is-compact"
                  src={item.src}
                  alt={item.title}
                  width="136"
                  height="136"
                  decoding="async"
                />
                <strong>{item.title}</strong>
                <span className="download-qr-hint">{item.hint}</span>
              </div>
            ))}
          </div>
        ) : (
          <>
            <img className="download-qr-image" src={src} alt={copy.title} width="160" height="160" decoding="async" />
            <strong>{copy.title}</strong>
            <span className="download-qr-hint">{copy.hint}</span>
          </>
        )}
      </div>
    </div>
  );
}

export function DownloadShowcase({ lang = "zh-Hans" }) {
  const data = getSiteCopy(lang).downloadsData;
  const groups = getDownloadGroups(lang);
  const qrCopy = data.qr;
  const detectedOS = useMemo(() => detectDesktopPlatform(), []);
  const [copiedInstallId, setCopiedInstallId] = useState(null);
  const copyResetTimer = useRef(null);

  useEffect(
    () => () => {
      if (copyResetTimer.current) clearTimeout(copyResetTimer.current);
    },
    [],
  );

  const copyInstallCommand = async (platformId, command) => {
    try {
      if (!navigator?.clipboard?.writeText) return;
      await navigator.clipboard.writeText(command);
      setCopiedInstallId(platformId);
      if (copyResetTimer.current) clearTimeout(copyResetTimer.current);
      copyResetTimer.current = setTimeout(() => {
        copyResetTimer.current = null;
        setCopiedInstallId((current) => (current === platformId ? null : current));
      }, 1500);
    } catch {
      // ignore clipboard denial
    }
  };

  const desktopGroup = groups.find((g) => g.id === "desktop") || groups[1];
  const mobileGroup = groups.find((g) => g.id === "mobile") || groups[0];
  const orderedGroups = [desktopGroup, mobileGroup].filter(Boolean);

  const recommendedItem = detectedOS
    ? desktopGroup?.items.find((item) => item.platformId === detectedOS)
    : null;
  const recCopy = data.recommend;
  const recMeta = detectedOS ? recCopy[detectedOS] : null;

  return (
    <div className="download-groups">
      {recommendedItem && recMeta ? (
        <div className="download-recommend-bar" role="status">
          <div className="download-recommend-info">
            <span className="download-rec-pill">
              <Sparkles size={12} />
              <span>{recCopy.badge}</span>
            </span>
            <div>
              <strong>{recMeta.title}</strong>
              <p>{recMeta.desc}</p>
            </div>
          </div>
          {recommendedItem.actions ? (
            <div className="download-recommend-actions">
              {recommendedItem.actions.map(({ href, label }) => (
                <a key={href} className="btn btn-primary" href={href}>
                  <Download size={14} />
                  <span>{label}</span>
                </a>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}

      {orderedGroups.map((group) => (
        <div key={group.groupTitle} className="download-group">
          <div className="download-group-head">
            <span className="tile-label">{group.groupLabel}</span>
            <h3>{group.groupTitle}</h3>
          </div>
          <div className="download-grid">
            {group.items.map(
              ({
                platformId,
                platform,
                detail,
                size,
                status,
                actionLabel,
                actions,
                equalActions,
                installCommand,
                installHint,
                qrSrc,
                qrItems,
                Icon,
              }) => {
                const isRecommended = detectedOS && platformId === detectedOS;
                const hasQr = Boolean(qrSrc && qrCopy[platformId]);
                return (
                  <article
                    key={platform}
                    className={`download-card${isRecommended ? " is-recommended" : ""}`}
                  >
                    <div className="download-card-top">
                      <span className="download-icon">
                        <Icon size={17} strokeWidth={1.85} />
                      </span>
                      <div className="download-badges">
                        {isRecommended ? (
                          <span className="download-rec-badge">{recCopy.badge}</span>
                        ) : null}
                        <span className={`download-status${actions ? " is-live" : ""}`}>
                          {status}
                        </span>
                      </div>
                    </div>
                    <h4>{platform}</h4>
                    <p>{detail}</p>
                    {size ? <span className="download-size">{size}</span> : null}
                    <div
                      className={`download-card-foot${equalActions ? " is-split" : ""}${hasQr ? " has-qr" : ""}`}
                    >
                      {actions ? (
                        actions.map(({ href, label, variant, external, icon }) => (
                          <a
                            key={href}
                            className={`download-btn ${variant}`}
                            href={href}
                            target={external ? "_blank" : undefined}
                            rel={external ? "noopener noreferrer" : undefined}
                          >
                            {icon === "google-play" ? (
                              <GooglePlayIcon size={14} />
                            ) : (
                              <Download size={13} />
                            )}
                            <span>{label}</span>
                          </a>
                        ))
                      ) : (
                        <button type="button" className="download-btn" disabled aria-disabled="true">
                          <Clock size={13} />
                          <span>{actionLabel}</span>
                        </button>
                      )}
                      {hasQr ? (
                        <DownloadQrTrigger
                          id={platformId}
                          src={qrSrc}
                          items={qrItems}
                          copy={qrCopy[platformId]}
                        />
                      ) : null}
                    </div>
                    {installCommand ? (
                      <div className="download-install">
                        {installHint ? (
                          <span className="download-install-hint">{installHint}</span>
                        ) : null}
                        <div className="download-install-row">
                          <code title={installCommand}>{installCommand}</code>
                          <button
                            type="button"
                            className={`download-copy-btn${copiedInstallId === platformId ? " is-copied" : ""}`}
                            onClick={() => copyInstallCommand(platformId, installCommand)}
                            aria-label={data.copyAria}
                          >
                            {copiedInstallId === platformId ? data.copied : data.copy}
                          </button>
                        </div>
                      </div>
                    ) : null}
                  </article>
                );
              },
            )}
          </div>
        </div>
      ))}

      <p className="download-note">
        {data.notePrefix}
        <a
          href="https://www.fnbapp.net/dl/latest/sha256"
          target="_blank"
          rel="noopener noreferrer"
        >
          SHA256SUMS.txt ↗
        </a>
        {data.noteSuffix}
      </p>
    </div>
  );
}
