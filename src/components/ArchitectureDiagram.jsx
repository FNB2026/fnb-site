import React from "react";
import {
  Cpu,
  GitBranch,
  HardDrive,
  Layers,
  Network,
  Radio,
  Server,
  Shield,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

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
    federation: {
      overline: "DISTRIBUTED & FEDERATED · 分布式与联邦通讯",
      title: "各自独立运行，也能彼此安全互通",
      lead:
        "你不需要为了和家人朋友聊天，就把所有人搬进同一台大公司的服务器。FNB 用三层分工把「自己保管」和「互相联通」分开处理：平时各自守住隐私库，需要对话时只在共同房间里交换加密消息。",
      layers: [
        {
          step: "LAYER 01",
          tag: "你的主权圈",
          title: "多节点互备，换设备也不丢",
          desc: "常用电脑、家庭 NAS 和闲置旧手机可以组成同主权主备圈；主节点合盖或断网时手机自动切到备用节点，对话、照片与记忆持续同步留底。",
          Icon: Layers,
        },
        {
          step: "LAYER 02",
          tag: "跨主权联邦",
          title: "亲友各管各节点，按房间互通",
          desc: "朋友独立搭的节点和你的主节点之间默认硬隔离，彼此绝不读取对方私人档案；双方仅在共同加入的联邦房间里同步端到端加密消息，并附带因果校验防伪。",
          Icon: GitBranch,
        },
        {
          step: "LAYER 03",
          tag: "离线与分发",
          title: "弱网可接力，更新可熟人分发",
          desc: "当个人主力机休眠离线时，可由你信任的在线节点先替你暂存端到端密文，上线后静默补齐；软件更新包也支持在已建信的熟人圈内受控点对点分发，减少对单一镜像源的依赖。",
          Icon: Radio,
        },
      ],
      note:
        "身份认钥不认地址：节点不靠固定 IP 或域名证明自己，而是通过签名指纹互相校验。遇上不同主权节点时默认隔离保存并明确提示，未来也能随时从寄居节点按个人切片无损迁居到自己的新机器。",
    },
    milestones: [
      {
        status: "已经可以稳定使用",
        tone: "pos",
        items: [
          "「此刻」「关系」「记忆」「我的」四入口双端 App（Android 已开放下载，iOS 已进入 TestFlight 内测验证）",
          "AI 智能相册与多模态归档：支持人脸聚类、语义检索、三级缩略图、归档后释放手机原图，以及声纹与通话语音统一整理",
          "局域网零配置自动发现与扫码配对，支持主权圈分组、独立隔离保存与同邮箱跨节点防呆提醒",
          "每个账号独立加密与可验证抹除，支持多节点双活互备、分片存储及跨主权联邦房间隔离同步",
          "受信任熟人圈多源并发更新包分发，支持离线物理导入",
          "Mac / Windows 本地语音听写与长对话整理；旧手机节点支持 24 小时随身运行、多机语音算力协同与离线恢复码",
        ],
      },
      {
        status: "正在持续打磨",
        tone: "accent",
        items: [
          "寄居账号按个人切片无损迁居至独立新节点的完整体验",
          "服务端盲信箱接力已就绪，持续完善笔记本离线场景下的移动端本地收发衔接",
          "iOS 公测上架筹备与平板 / 折叠屏宽屏双列适配",
          "公开协议、TypeScript SDK 与双语开发者文档库持续完善",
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
    federation: {
      overline: "DISTRIBUTED & FEDERATED",
      title: "Independent by default, connected on your terms",
      lead:
        "You shouldn't have to move everyone onto one company's servers just to talk. FNB separates personal storage from cross-node messaging in three clear layers so each node keeps its private archive while exchanging encrypted rooms only where you invite each other.",
      layers: [
        {
          step: "LAYER 01",
          tag: "Your Sovereign Circle",
          title: "Multi-node backup & failover",
          desc: "Pair a desktop, home NAS, and spare phone into your own circle. When your primary node sleeps or goes offline, your phone fails over automatically while keeping chats, photos, and memories in sync.",
          Icon: Layers,
        },
        {
          step: "LAYER 02",
          tag: "Cross-Authority Federation",
          title: "Separate nodes, shared encrypted rooms",
          desc: "A friend's independent node stays strictly isolated from your private archive. Only shared federated rooms sync between nodes, using end-to-end encrypted payloads with causal hash verification.",
          Icon: GitBranch,
        },
        {
          step: "LAYER 03",
          tag: "Relay & Swarm Updates",
          title: "Reachable offline, resilient updates",
          desc: "When a laptop host sleeps, a trusted online peer can hold encrypted blind-drop envelopes until it wakes back up. Release packages can also propagate across trusted peers to reduce reliance on any single mirror.",
          Icon: Radio,
        },
      ],
      note:
        "Identity follows keys, not IP addresses: nodes verify each other via signed key fingerprints rather than fixed domains. Foreign nodes are isolated by default with clear warnings, and guest accounts can graduate to their own hardware via lossless personal migration.",
    },
    milestones: [
      {
        status: "Working in daily use",
        tone: "pos",
        items: [
          "Four-surface mobile apps (Flow, Node, Block, Me): Android APK live, iOS in TestFlight beta validation",
          "AI Photo Album & voice archive: face clustering, semantic search, 3-tier thumbnails, optional local original release, and voiceprint/call archiving",
          "Zero-config LAN auto-discovery & QR pairing with sovereignty-circle grouping, isolated node saving, and cross-node email warnings",
          "Per-account encryption with verifiable erasure, multi-node failover, sharded peer storage, and cross-authority federated rooms",
          "Trusted-peer multi-source update distribution with offline seed package import",
          "Local voice transcription on Mac & Windows, plus 24/7 Pocket Node with pooled ASR workers and offline recovery codes",
        ],
      },
      {
        status: "In active polish",
        tone: "accent",
        items: [
          "Guided single-user migration from a hosted node to your own sovereign hardware",
          "Server-side blind-drop relay is live; polishing seamless mobile catch-up for sleeping laptops",
          "iOS public release prep and widescreen two-column layouts for tablets & foldables",
          "Open protocol, TypeScript SDK preview, and bilingual self-hosting documentation",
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

      {copy.federation ? (
        <div className="fed-block" id="federation">
          <div className="fed-head">
            <span className="overline">{copy.federation.overline}</span>
            <h3>{copy.federation.title}</h3>
            <p>{copy.federation.lead}</p>
          </div>
          <div className="fed-grid">
            {copy.federation.layers.map(({ step, tag, title, desc, Icon }) => (
              <article key={step} className="fed-card">
                <div className="fed-card-top">
                  <span className="fed-step">
                    {step} · {tag}
                  </span>
                  <span className="fed-icon">
                    <Icon size={15} strokeWidth={1.85} />
                  </span>
                </div>
                <h4>{title}</h4>
                <p>{desc}</p>
              </article>
            ))}
          </div>
          <div className="fed-note">
            <ShieldCheck size={16} strokeWidth={1.9} aria-hidden="true" />
            <p>{copy.federation.note}</p>
          </div>
        </div>
      ) : null}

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
