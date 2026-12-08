import React from "react";
import { Cpu, HardDrive, Network, Smartphone, Server, Shield } from "lucide-react";

const ARCH_COPY = {
  zh: {
    ariaLabel: "FNB 本地优先分布式架构图",
    clientLabel: "随身手机端",
    clientTitle: "FNB 移动客户端",
    clientDesc: "断网也能正常记录，联网后自动与家里的节点保持同步",
    conn1: "加密直连",
    homeLabel: "你的私人主节点",
    homeStatus: "24 小时在线",
    homeTitle: "家用电脑 / 旧手机 / NAS",
    homeDesc: "对话、原声与照片都留在这里，支持双节点互备，不怕单台故障",
    conn2: "按需协作",
    computeLabel: "本地智能算力",
    computeTitle: "Mac / Windows 电脑",
    computeDesc: "在自己家里的电脑上完成语音听写与整理，算完即清、不留副本",
    storageLabel: "加密备份副本",
    storageTitle: "本地盘 ↔ 加密云端副本",
    storageDesc: "文件离开家之前先加密，既防硬盘损坏，也不让外人看到内容",
    pillars: [
      {
        tag: "DECENTRALIZED COMM",
        title: "关系不被单一平台锁死",
        desc: "不依赖中心服务器托管你的社交关系；支持两台私人节点互相备份，一台断网时手机自动切到另一台。",
        Icon: Network,
      },
      {
        tag: "LOCAL COMPUTE",
        title: "语音和整理就在家里算",
        desc: "录下的语音和长对话优先交给自己信得过的电脑在本地听写与整理，算完立刻销毁临时文件。",
        Icon: Cpu,
      },
      {
        tag: "ENCRYPTED STORAGE",
        title: "每份回忆都加密留底",
        desc: "照片、原声与附件默认存在自己硬盘里；开启外部备份时先在本地加密再同步，随时都能完整带走。",
        Icon: HardDrive,
      },
    ],
    milestones: [
      {
        status: "已经可以稳定使用",
        tone: "pos",
        items: [
          "「此刻」「关系」「记忆」「我的」四入口双端 App（iPhone / Android 真机日常自用）",
          "每个账号独立加密，注销时可彻底抹除密文，支持本地与外部加密备份",
          "手机扫码连接桌面与旧手机节点，主人签发限时邀请码即可拉入家人朋友",
          "「我的」隐私与边界控制，随时管理谁能打扰你、哪些词绝不发往外部模型",
          "多节点双活互备，主节点离线时客户端自动切换",
          "Mac 与 Windows 本地语音自动听写与长对话整理，失败支持手动重试",
          "旧手机变身 24 小时随身节点，横放桌上就是安静的桌面时钟与相框",
        ],
      },
      {
        status: "正在持续打磨",
        tone: "accent",
        items: [
          "双端真机日常细节打磨与平板宽屏双列适配",
          "多人协作与多边对话的更细腻边界控制",
          "FNB 桌面节点 v0.3.7 已开放下载，在线免注册社区论坛即将上线",
          "公开协议与双语开发者文档库持续完善",
        ],
      },
    ],
  },
  en: {
    ariaLabel: "FNB Local-First Distributed Architecture",
    clientLabel: "Daily Clients",
    clientTitle: "FNB Mobile App",
    clientDesc: "Capture offline anytime and sync seamlessly back to your own node",
    conn1: "Encrypted Sync",
    homeLabel: "Your Private Home Node",
    homeStatus: "Always On",
    homeTitle: "Desktop / Spare Phone / NAS",
    homeDesc: "Chats, voice memos, and photos live here, with optional two-node backup",
    conn2: "On-Demand",
    computeLabel: "Local AI Compute",
    computeTitle: "Mac / Windows Host",
    computeDesc: "Transcribes audio and drafts summaries locally, leaving no stray copies",
    storageLabel: "Encrypted Backup",
    storageTitle: "Local Disk ↔ Encrypted Replica",
    storageDesc: "Files are encrypted before leaving home — resilient against disk loss",
    pillars: [
      {
        tag: "DECENTRALIZED COMM",
        title: "Never locked into one platform",
        desc: "Your relationships aren't owned by a central server. Run two personal nodes for automatic failover if one goes offline.",
        Icon: Network,
      },
      {
        tag: "LOCAL COMPUTE",
        title: "Voice & summaries stay at home",
        desc: "Voice transcription and conversation summaries run on your own trusted computer, discarding temporary audio right after.",
        Icon: Cpu,
      },
      {
        tag: "ENCRYPTED STORAGE",
        title: "Encrypted from the ground up",
        desc: "Photos, recordings, and files live on your disk first. Optional cloud replicas are encrypted locally before upload.",
        Icon: HardDrive,
      },
    ],
    milestones: [
      {
        status: "Working in daily use",
        tone: "pos",
        items: [
          "Four-surface iOS & Android apps (Moment, Relations, Memory, Me) in daily real-device use",
          "Per-account encryption with verifiable erasure and optional encrypted off-disk backup",
          "QR pairing for desktop & spare-phone nodes, with owner-issued time-limited invites",
          "Personal privacy controls for quiet boundaries and private blocklists",
          "Two-node active-active backup with automatic client failover",
          "Local voice transcription and conversation drafting on Mac & Windows, with one-tap retry",
          "Spare Android phone Pocket Node with calm desk clock & photo frame mode",
        ],
      },
      {
        status: "In active polish",
        tone: "accent",
        items: [
          "Daily mobile polish and two-column tablet layout",
          "Finer boundaries for multi-party group spaces",
          "Desktop Node v0.3.7 live; registration-free community forum opening soon",
          "Bilingual open protocol and self-hosting documentation",
        ],
      },
    ],
  },
};

export const PILLARS = ARCH_COPY.zh.pillars;
export const MILESTONES = ARCH_COPY.zh.milestones;

export function getArchitectureCopy(lang = "zh") {
  return ARCH_COPY[lang] || ARCH_COPY.zh;
}

export function ArchitectureDiagram({ lang = "zh" }) {
  const copy = getArchitectureCopy(lang);
  return (
    <div className="arch-shell">
      <div className="arch-topology" aria-label={copy.ariaLabel}>
        <div className="arch-col">
          <div className="arch-node">
            <div className="arch-node-head">
              <Smartphone size={15} />
              <span>{copy.clientLabel}</span>
            </div>
            <strong>{copy.clientTitle}</strong>
            <p>{copy.clientDesc}</p>
          </div>
        </div>

        <div className="arch-connector" aria-hidden="true">
          <span>{copy.conn1}</span>
          <i className="arch-line" />
        </div>

        <div className="arch-col is-center">
          <div className="arch-node is-primary">
            <div className="arch-node-head">
              <Server size={15} />
              <span>{copy.homeLabel}</span>
              <em className="arch-status-dot">{copy.homeStatus}</em>
            </div>
            <strong>{copy.homeTitle}</strong>
            <p>{copy.homeDesc}</p>
          </div>
        </div>

        <div className="arch-connector" aria-hidden="true">
          <span>{copy.conn2}</span>
          <i className="arch-line" />
        </div>

        <div className="arch-col">
          <div className="arch-node">
            <div className="arch-node-head">
              <Cpu size={15} />
              <span>{copy.computeLabel}</span>
            </div>
            <strong>{copy.computeTitle}</strong>
            <p>{copy.computeDesc}</p>
          </div>
          <div className="arch-node">
            <div className="arch-node-head">
              <Shield size={15} />
              <span>{copy.storageLabel}</span>
            </div>
            <strong>{copy.storageTitle}</strong>
            <p>{copy.storageDesc}</p>
          </div>
        </div>
      </div>

      <div className="arch-pillars">
        {copy.pillars.map(({ tag, title, desc, Icon }) => (
          <article key={tag} className="arch-pillar-card">
            <div className="arch-pillar-top">
              <span className="tile-label">{tag}</span>
              <span className="arch-pillar-icon">
                <Icon size={16} strokeWidth={1.8} />
              </span>
            </div>
            <h3>{title}</h3>
            <p>{desc}</p>
          </article>
        ))}
      </div>

      <div className="milestone-grid">
        {copy.milestones.map((group) => (
          <div key={group.status} className="milestone-card">
            <div className="milestone-head">
              <span className={`milestone-pill is-${group.tone}`}>{group.status}</span>
            </div>
            <ul>
              {group.items.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
