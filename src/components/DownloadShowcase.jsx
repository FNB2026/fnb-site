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

export function detectDesktopPlatform() {
  if (typeof navigator === "undefined") return null;
  const ua = (navigator.userAgent || "").toLowerCase();
  const plat = (navigator.userAgentData?.platform || navigator.platform || "").toLowerCase();

  // Exclude mobile/tablet UAs from desktop recommendation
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

/**
 * 识别移动端平台（UA 级），用于首页首屏直接给出对应安装包入口。
 * 桌面推荐仍由 detectDesktopPlatform 负责，二者互斥。
 */
export function detectMobilePlatform() {
  if (typeof navigator === "undefined") return null;
  const ua = (navigator.userAgent || "").toLowerCase();
  if (ua.includes("android")) return "android";
  if (ua.includes("iphone") || ua.includes("ipod")) return "ios";
  if (ua.includes("ipad") || (ua.includes("macintosh") && navigator.maxTouchPoints > 1)) return "ipad";
  return null;
}

/** 桌面端与移动端最新版本常量：供移动端 Tab 等处复用，避免硬编码漂移。 */
export const DESKTOP_RELEASE_VERSION = "0.3.17";
export const MOBILE_RELEASE_VERSION = "1.0.14";

/** 服务端核心镜像版本：与 server-images-release 的 docker/<ver>/ 产物保持一致。 */
const CORE_DOCKER_VERSION = "0.3.25";

const DOWNLOAD_GROUPS_BY_LANG = {
  zh: [
    {
      id: "mobile",
      groupLabel: "移动端与平板",
      groupTitle: "FNB 移动客户端",
      items: [
        {
          platformId: "ios",
          platform: "iPhone（iOS）",
          detail: "随手记录对话、原声、照片与地点，离线也能安心写，联网自动同步回家里节点。",
          status: "TestFlight 内测验证中",
          actionLabel: "即将开放",
          Icon: Smartphone,
        },
        {
          platformId: "android",
          platform: "Android 手机",
          qrSrc: "/qr/android.svg",
          qrItems: [
            {
              key: "apk",
              src: "/qr/android.svg",
              title: "APK 直装",
              hint: "手机浏览器扫码下载",
            },
            {
              key: "play",
              src: "/qr/google-play.svg",
              title: "Google Play",
              hint: "扫码直达应用商店",
            },
          ],
          detail: "完整的此刻画布、AI 智能相册、语音记忆与局域网自动发现，支持多节点自动切流。",
          size: "约 220.9 MB",
          status: "v1.0.14 可下载 · 更新于 2026-12-28",
          equalActions: true,
          actions: [
            {
              href: "https://play.google.com/store/apps/details?id=net.fnbapp.mobile",
              label: "Google Play 获取",
              variant: "is-live is-play",
              external: true,
              icon: "google-play",
            },
            {
              href: "https://www.fnbapp.net/dl/latest/android",
              label: "下载 APK 安装包",
              variant: "is-live",
            },
          ],
          Icon: Smartphone,
        },
        {
          platformId: "tablet",
          platform: "iPad / 平板",
          detail: "宽屏双列画布，更适合在书桌或客厅翻看长期记忆档案。",
          status: "宽屏适配中",
          actionLabel: "敬请期待",
          Icon: Tablet,
        },
      ],
    },
    {
      id: "desktop",
      groupLabel: "桌面端与私人节点",
      groupTitle: "FNB 桌面节点与旧手机节点",
      items: [
        {
          platformId: "macos",
          platform: "Mac（macOS）",
          detail: "FNB 桌面节点 · 支持 Apple Silicon 与 Intel，可同时作为本地语音转写与整理算力。",
          size: "约 68.9 MB",
          status: "v0.3.17 可下载 · 更新于 2026-12-28",
          actions: [
            {
              href: "https://www.fnbapp.net/dl/latest/macos",
              label: "下载 macOS (.dmg)",
              variant: "is-live",
            },
          ],
          Icon: Laptop,
        },
        {
          platformId: "windows",
          platform: "Windows",
          detail: "FNB 桌面节点 · Windows 10 / 11 图形化安装与后台常驻，默认内置免 Docker 本地引擎（SQLite + 本地存储），高级模式可选 Docker Compose。",
          size: "约 33.7 MB",
          status: "v0.3.17 可下载 · 更新于 2026-12-28",
          actions: [
            {
              href: "https://www.fnbapp.net/dl/latest/windows",
              label: "下载 Windows (.exe)",
              variant: "is-live",
            },
          ],
          Icon: Monitor,
        },
        {
          platformId: "pocket-node",
          platform: "旧手机节点（仅Android）",
          qrSrc: "/qr/pocket.svg",
          detail: "FNB 节点（旧手机版）· 把抽屉里的闲置安卓手机插上电，就是 24 小时私人节点，横放桌上是安静的桌面时钟与家庭相框。",
          size: "约 28.2 MB",
          status: "v0.3.16 可下载 · 更新于 2026-12-28",
          actions: [
            {
              href: "https://www.fnbapp.net/dl/latest/pocket",
              label: "下载 Android (.apk)",
              variant: "is-live",
            },
          ],
          Icon: Smartphone,
        },
        {
          platformId: "docker",
          platform: "Docker / 无头主机",
          detail: "面向 Mac mini 无头服务器、Windows Server、Unraid、飞牛 / 群晖 / QNAP 等容器环境，无需桌面 GUI 壳；填好 .env 后 docker compose up -d 即可。",
          status: `核心 v${CORE_DOCKER_VERSION} 可下载 · 更新于 2026-12-28`,
          equalActions: true,
          installCommand: "ghcr.io/fnb2026/fnb-api:latest",
          installHint: "镜像地址（amd64 / arm64，可一键复制）",
          actions: [
            {
              href: "https://www.fnbapp.net/dl/latest/docker-compose.yml",
              label: "下载 compose 模板",
              variant: "is-live",
            },
            {
              href: "https://www.fnbapp.net/dl/docker/latest/env",
              label: "下载 .env 示例",
              variant: "is-live",
            },
          ],
          Icon: Boxes,
        },
        {
          platformId: "linux",
          platform: "Linux",
          detail: "CLI 引导工具 · 自动生成并管理节点容器（需本机 Docker / Container Station）。",
          size: "约 13.4 MB",
          status: "v0.3.17 可下载 · 更新于 2026-12-28",
          equalActions: true,
          installCommand: "curl -fsSL https://www.fnbapp.net/dl/latest/install.sh | sh",
          installHint: "终端一键安装（自动识别 amd64 / arm64）",
          actions: [
            {
              href: "https://www.fnbapp.net/dl/latest/linux-amd64",
              label: "下载 amd64",
              variant: "is-live",
            },
            {
              href: "https://www.fnbapp.net/dl/latest/linux-arm64",
              label: "下载 arm64",
              variant: "is-live",
            },
          ],
          Icon: Terminal,
        },
      ],
    },
  ],
  en: [
    {
      id: "mobile",
      groupLabel: "MOBILE & TABLET",
      groupTitle: "FNB Mobile App",
      items: [
        {
          platformId: "ios",
          platform: "iPhone (iOS)",
          detail: "Capture chats, voice notes, photos, and places offline-first, syncing back to your home node.",
          status: "TestFlight beta testing",
          actionLabel: "Coming soon",
          Icon: Smartphone,
        },
        {
          platformId: "android",
          platform: "Android",
          qrSrc: "/qr/google-play.svg",
          qrItems: [
            {
              key: "play",
              src: "/qr/google-play.svg",
              title: "Google Play",
              hint: "Open in Play Store",
            },
            {
              key: "apk",
              src: "/qr/android.svg",
              title: "Direct APK",
              hint: "Scan with browser",
            },
          ],
          detail: "Full Flow canvas, AI Photo Album, voice memories, and LAN auto-discovery with automatic failover across nodes.",
          size: "~220.9 MB",
          status: "v1.0.14 Live · Updated 2026-12-28",
          equalActions: true,
          actions: [
            {
              href: "https://play.google.com/store/apps/details?id=net.fnbapp.mobile",
              label: "Google Play",
              variant: "is-live is-play",
              external: true,
              icon: "google-play",
            },
            {
              href: "https://www.fnbapp.net/dl/latest/android",
              label: "Download APK",
              variant: "is-live",
            },
          ],
          Icon: Smartphone,
        },
        {
          platformId: "tablet",
          platform: "iPad / Tablet",
          detail: "Two-column widescreen canvas built for browsing long-term memory archives.",
          status: "In progress",
          actionLabel: "Coming soon",
          Icon: Tablet,
        },
      ],
    },
    {
      id: "desktop",
      groupLabel: "DESKTOP & PERSONAL NODES",
      groupTitle: "FNB Desktop Node & Pocket Node",
      items: [
        {
          platformId: "macos",
          platform: "macOS",
          detail: "FNB Desktop Node for Apple Silicon & Intel — runs your local node and optional local AI compute.",
          size: "~68.9 MB",
          status: "v0.3.17 Live · Updated 2026-12-28",
          actions: [
            {
              href: "https://www.fnbapp.net/dl/latest/macos",
              label: "Download macOS (.dmg)",
              variant: "is-live",
            },
          ],
          Icon: Laptop,
        },
        {
          platformId: "windows",
          platform: "Windows",
          detail: "FNB Desktop Node for Windows 10 / 11 with guided setup and background service. Ships with a built-in Docker-free engine (SQLite + local storage); Docker Compose is optional in advanced mode.",
          size: "~33.7 MB",
          status: "v0.3.17 Live · Updated 2026-12-28",
          actions: [
            {
              href: "https://www.fnbapp.net/dl/latest/windows",
              label: "Download Windows (.exe)",
              variant: "is-live",
            },
          ],
          Icon: Monitor,
        },
        {
          platformId: "pocket-node",
          platform: "Pocket Node (Android only)",
          qrSrc: "/qr/pocket.svg",
          detail: "Turn a spare Android phone into a silent 24/7 personal node that doubles as a calm desk clock and photo frame.",
          size: "~28.2 MB",
          status: "v0.3.16 Live · Updated 2026-12-28",
          actions: [
            {
              href: "https://www.fnbapp.net/dl/latest/pocket",
              label: "Download Android (.apk)",
              variant: "is-live",
            },
          ],
          Icon: Smartphone,
        },
        {
          platformId: "docker",
          platform: "Docker / Headless Host",
          detail: "For Mac mini headless servers, Windows Server, Unraid, Feiniu / Synology / QNAP container hosts. No desktop GUI required — fill in .env and run docker compose up -d.",
          status: `Core v${CORE_DOCKER_VERSION} Live · Updated 2026-12-28`,
          equalActions: true,
          installCommand: "ghcr.io/fnb2026/fnb-api:latest",
          installHint: "Image reference (amd64 / arm64, click to copy)",
          actions: [
            {
              href: "https://www.fnbapp.net/dl/latest/docker-compose.yml",
              label: "Download compose",
              variant: "is-live",
            },
            {
              href: "https://www.fnbapp.net/dl/docker/latest/env",
              label: "Download .env",
              variant: "is-live",
            },
          ],
          Icon: Boxes,
        },
        {
          platformId: "linux",
          platform: "Linux",
          detail: "CLI bootstrap tool · generates and manages node containers (requires local Docker / Container Station).",
          size: "~13.4 MB",
          status: "v0.3.17 Live · Updated 2026-12-28",
          equalActions: true,
          installCommand: "curl -fsSL https://www.fnbapp.net/dl/latest/install.sh | sh",
          installHint: "One-line install (auto-detects amd64 / arm64)",
          actions: [
            {
              href: "https://www.fnbapp.net/dl/latest/linux-amd64",
              label: "Download amd64",
              variant: "is-live",
            },
            {
              href: "https://www.fnbapp.net/dl/latest/linux-arm64",
              label: "Download arm64",
              variant: "is-live",
            },
          ],
          Icon: Terminal,
        },
      ],
    },
  ],
};

const RECOMMEND_COPY = {
  zh: {
    badge: "当前设备推荐",
    macos: {
      title: "已识别你正在使用 macOS",
      desc: "推荐直接下载 FNB 桌面节点 v0.3.17（支持 Apple Silicon 与 Intel）",
    },
    windows: {
      title: "已识别你正在使用 Windows",
      desc: "推荐直接下载 FNB 桌面节点 v0.3.17 图形化安装包（支持 Windows 10 / 11）",
    },
    linux: {
      title: "已识别你正在使用 Linux",
      desc: "选择 amd64 或 arm64 安装包，或直接使用下方命令一键安装（v0.3.17）",
    },
  },
  en: {
    badge: "Recommended for you",
    macos: {
      title: "Detected macOS on this computer",
      desc: "Recommended: FNB Desktop Node v0.3.17 (.dmg for Apple Silicon & Intel)",
    },
    windows: {
      title: "Detected Windows on this computer",
      desc: "Recommended: FNB Desktop Node v0.3.17 installer (.exe for Windows 10 / 11)",
    },
    linux: {
      title: "Detected Linux on this computer",
      desc: "Choose amd64 or arm64 below, or use the one-line install command (v0.3.17)",
    },
  },
};

export const DOWNLOAD_GROUPS = DOWNLOAD_GROUPS_BY_LANG.zh;

export function getDownloadGroups(lang = "zh") {
  return DOWNLOAD_GROUPS_BY_LANG[lang] || DOWNLOAD_GROUPS_BY_LANG.zh;
}

/**
 * 电脑端安卓安装包卡片的扫码浮层文案。
 * 二维码为纯本地静态 SVG（public/qr/*.svg，纠错等级 M + 4 模块静区），零外部请求。
 */
const QR_POPOVER_COPY = {
  zh: {
    android: {
      trigger: "扫码下载 Android 客户端",
      title: "扫码下载 Android 客户端",
      hint: "请用手机相机或系统浏览器扫码",
    },
    "pocket-node": {
      trigger: "扫码下载旧手机节点",
      title: "扫码下载旧手机节点",
      hint: "请用手机相机或系统浏览器扫码",
    },
  },
  en: {
    android: {
      trigger: "Scan to download Android APK",
      title: "Scan to download Android APK",
      hint: "Scan with phone camera or browser",
    },
    "pocket-node": {
      trigger: "Scan to download Pocket Node",
      title: "Scan to download Pocket Node",
      hint: "Scan with phone camera or browser",
    },
  },
};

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
        // 点击收起时同步清空悬停态，避免鼠标仍停在入口上导致浮层无法关闭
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

export function DownloadShowcase({ lang = "zh" }) {
  const groups = getDownloadGroups(lang);
  const isEn = lang === "en";
  const qrCopy = QR_POPOVER_COPY[lang] || QR_POPOVER_COPY.zh;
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
      // 剪贴板权限被拒时保持「复制」态，不打断下载主流程。
    }
  };

  // Desktop page puts live Desktop downloads first, followed by Mobile clients
  const desktopGroup = groups.find((g) => g.id === "desktop") || groups[1];
  const mobileGroup = groups.find((g) => g.id === "mobile") || groups[0];
  const orderedGroups = [desktopGroup, mobileGroup].filter(Boolean);

  const recommendedItem = detectedOS
    ? desktopGroup?.items.find((item) => item.platformId === detectedOS)
    : null;
  const recCopy = RECOMMEND_COPY[lang] || RECOMMEND_COPY.zh;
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
                            aria-label={isEn ? "Copy install command" : "复制安装命令"}
                          >
                            {copiedInstallId === platformId
                              ? isEn
                                ? "Copied"
                                : "已复制"
                              : isEn
                                ? "Copy"
                                : "复制"}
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
        {isEn ? (
          <>
            Verify desktop installers with{" "}
            <a
              href="https://www.fnbapp.net/dl/latest/sha256"
              target="_blank"
              rel="noopener noreferrer"
            >
              SHA256SUMS.txt ↗
            </a>
            . iOS is in TestFlight beta validation and tablet layouts are in widescreen
            adaptation, not yet open to the public.
          </>
        ) : (
          <>
            下载后可通过{" "}
            <a
              href="https://www.fnbapp.net/dl/latest/sha256"
              target="_blank"
              rel="noopener noreferrer"
            >
              SHA256SUMS.txt ↗
            </a>{" "}
            核对安装包完整性；iOS 正在 TestFlight 内测验证，平板客户端仍在宽屏适配中，暂未对外开放。
          </>
        )}
      </p>
    </div>
  );
}
