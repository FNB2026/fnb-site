import React from "react";
import { Clock, Download, Laptop, Monitor, Smartphone, Tablet, Terminal } from "lucide-react";

export const DOWNLOAD_GROUPS = [
  {
    groupLabel: "MOBILE & TABLET · 移动与平板客户端",
    groupTitle: "FNB App 客户端",
    items: [
      {
        platform: "iOS（iPhone）",
        detail: "原生客户端 · 此刻画布、语音记忆与双节点自动切流",
        status: "真机自用验证中",
        actionLabel: "即将开放",
        Icon: Smartphone,
      },
      {
        platform: "Android",
        detail: "原生客户端 · 离线草稿队列、位置选点与加密同步",
        status: "真机自用验证中",
        actionLabel: "即将开放",
        Icon: Smartphone,
      },
      {
        platform: "iPadOS / 平板",
        detail: "宽屏双列自适应画布与长期记忆档案浏览",
        status: "宽屏适配中",
        actionLabel: "敬请期待",
        Icon: Tablet,
      },
    ],
  },
  {
    groupLabel: "桌面端与私人节点",
    groupTitle: "FNB 桌面节点",
    items: [
      {
        platform: "Mac 平台（macOS）",
        detail: "Apple Silicon / Intel · 桌面节点启动器与本地算力协同",
        status: "v0.3.6 可下载",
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
        platform: "Windows 平台",
        detail: "Windows 10 / 11 · 图形化节点部署与后台常驻服务（需 Docker 环境，兼容 Docker Desktop 或 WSL2 内置 Docker）",
        status: "v0.3.6 可下载",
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
        platform: "Linux 平台",
        detail: "x86_64 / ARM64 · 私有主机与 NAS 容器部署镜像",
        status: "v0.3.6 可下载",
        actions: [
          {
            href: "https://www.fnbapp.net/dl/latest/linux-amd64",
            label: "下载 amd64",
            variant: "is-live",
          },
          {
            href: "https://www.fnbapp.net/dl/latest/linux-arm64",
            label: "arm64",
            variant: "is-secondary",
          },
        ],
        Icon: Terminal,
      },
      {
        platform: "旧手机节点（Android）",
        detail: "FNB 节点（旧手机版）· 抽屉里的闲置安卓手机，插上电就是你的 24 小时私人节点，横放桌上是安静的桌面时钟与家庭相框。",
        status: "真机自用验证中",
        actionLabel: "即将开放",
        Icon: Smartphone,
      },
    ],
  },
];

export function DownloadShowcase() {
  return (
    <div className="download-groups">
      {DOWNLOAD_GROUPS.map((group) => (
        <div key={group.groupTitle} className="download-group">
          <div className="download-group-head">
            <span className="tile-label">{group.groupLabel}</span>
            <h3>{group.groupTitle}</h3>
          </div>
          <div className="download-grid">
            {group.items.map(({ platform, detail, status, actionLabel, actions, Icon }) => (
              <article key={platform} className="download-card">
                <div className="download-card-top">
                  <span className="download-icon">
                    <Icon size={17} strokeWidth={1.85} />
                  </span>
                  <span className={`download-status${actions ? " is-live" : ""}`}>{status}</span>
                </div>
                <h4>{platform}</h4>
                <p>{detail}</p>
                <div className="download-card-foot">
                  {actions ? (
                    actions.map(({ href, label, variant }) => (
                      <a key={href} className={`download-btn ${variant}`} href={href}>
                        <Download size={13} />
                        <span>{label}</span>
                      </a>
                    ))
                  ) : (
                    <button type="button" className="download-btn" disabled aria-disabled="true">
                      <Clock size={13} />
                      <span>{actionLabel}</span>
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      ))}

      <p className="download-note">
        桌面端 FNB 桌面节点 v0.3.7 已开放公开下载，可使用{" "}
        <a href="https://www.fnbapp.net/dl/latest/sha256" target="_blank" rel="noopener noreferrer">
          SHA256SUMS.txt ↗
        </a>{" "}
        校验安装包完整性；移动端仍在双真机闭环验证中，暂不对外开放。版本发布节奏与协议进展将同步更新于{" "}
        <a href="https://github.com/FNB2026/fnb-open" target="_blank" rel="noopener noreferrer">
          FNB Open ↗
        </a>
        。
      </p>
    </div>
  );
}
