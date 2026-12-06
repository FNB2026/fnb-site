import React from "react";
import { Clock, Laptop, Monitor, Smartphone, Tablet, Terminal } from "lucide-react";

const DOWNLOAD_GROUPS = [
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
    groupLabel: "DESKTOP & NODE LAUNCHER · 桌面节点启动器与本地算力端",
    groupTitle: "FNB Node Launcher",
    items: [
      {
        platform: "Mac 平台（macOS）",
        detail: "Apple Silicon / Intel · 桌面节点启动器与本地算力协同",
        status: "内部发行验证中",
        actionLabel: "即将开放",
        Icon: Laptop,
      },
      {
        platform: "Windows 平台",
        detail: "Windows 10 / 11 · 图形化节点部署与后台常驻服务（需 Docker 环境，兼容 Docker Desktop 或 WSL2 内置 Docker）",
        status: "内部发行验证中",
        actionLabel: "即将开放",
        actionHint: "x64 安装包预留位",
        Icon: Monitor,
      },
      {
        platform: "Linux 平台",
        detail: "x86_64 / ARM64 · 私有主机与容器化一键部署镜像",
        status: "内部发行验证中",
        actionLabel: "即将开放",
        Icon: Terminal,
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
            {group.items.map(({ platform, detail, status, actionLabel, Icon }) => (
              <article key={platform} className="download-card">
                <div className="download-card-top">
                  <span className="download-icon">
                    <Icon size={17} strokeWidth={1.85} />
                  </span>
                  <span className="download-status">{status}</span>
                </div>
                <h4>{platform}</h4>
                <p>{detail}</p>
                <div className="download-card-foot">
                  <button type="button" className="download-btn" disabled aria-disabled="true">
                    <Clock size={13} />
                    <span>{actionLabel}</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      ))}

      <p className="download-note">
        目前处于封闭自用与内部三端发行验证阶段，暂不提供未验收的公开安装包。版本发布节奏与协议进展将同步更新于{" "}
        <a href="https://github.com/FNB2026/fnb-open" target="_blank" rel="noopener noreferrer">
          FNB Open ↗
        </a>
        。
      </p>
    </div>
  );
}
