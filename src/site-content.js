export const ROUTES = ["home", "ideas", "developers", "network"];

export function parseRouteFromHash(rawHash = "") {
  const cleaned = String(rawHash || "")
    .replace(/^#\/?/, "")
    .trim()
    .toLowerCase();

  if (
    !cleaned ||
    cleaned === "top" ||
    cleaned === "home" ||
    cleaned === "product" ||
    cleaned === "experience" ||
    cleaned === "downloads" ||
    cleaned === "download" ||
    cleaned === "onboarding"
  ) {
    return "home";
  }
  if (
    cleaned === "ideas" ||
    cleaned === "vision" ||
    cleaned === "about" ||
    cleaned === "architecture" ||
    cleaned === "articles"
  ) {
    return "ideas";
  }
  if (
    cleaned === "developers" ||
    cleaned === "docs" ||
    cleaned === "community" ||
    cleaned === "geek"
  ) {
    return "developers";
  }
  if (
    cleaned === "network" ||
    cleaned === "stats" ||
    cleaned === "beacon"
  ) {
    return "network";
  }
  return "home";
}

export function routeHref(route) {
  if (route === "network") return "#network";
  return `#/${route}`;
}

const FNB_OPEN_BASE = "https://github.com/FNB2026/fnb-open";

export const SITE_COPY = {
  zh: {
    pageTitle: {
      home: "FNB — 让重要的人，重新成为关系的中心",
      ideas: "理念、架构与公开文章 — FNB",
      developers: "开发者与社区 — FNB",
      network: "网络态势 · FNB",
    },
    skipToContent: "跳到内容",
    brandSub: "RELATIONSHIP OPERATING SYSTEM",
    brandSubShort: "RELATIONSHIP OS",
    nav: [
      { id: "home", label: "项目首页", mobileLabel: "首页" },
      { id: "ideas", label: "理念与架构", mobileLabel: "理念" },
      { id: "developers", label: "开发者与社区", mobileLabel: "开发者" },
      { id: "network", label: "网络态势", mobileLabel: "网络" },
    ],
    hero: {
      eyebrow: "LOCAL-FIRST · HUMAN-CENTERED",
      titleLine1: "让重要的人，",
      titleLine2: "重新成为",
      titleEm: "关系的中心。",
      intro:
        "FNB 是一套本地优先的个人记忆与关系系统。日常对话、原声、照片与地点都留在你自己掌控的设备里；AI 帮你整理线索，要不要记下来，永远等你点头。",
      primaryCta: "立即下载 v0.3.7",
      demoCta: "直接在线体验",
      ideasCta: "了解背后理念",
      fine: "FNB 桌面节点 v0.3.7 已开放公开下载 · 支持 macOS / Windows / Linux ↓",
      pills: [
        { label: "数据只留在你手里", detail: "存在你自己的电脑、旧手机或家庭主机" },
        { label: "每段记忆都有出处", detail: "原声、照片、地点与每次修改都留痕" },
        { label: "草稿归 AI，落定归人", detail: "只提建议，不替你做决定" },
        { label: "随时无损带走", detail: "不绑定平台，不拿你的生活训练模型" },
      ],
    },
    experience: {
      overline: "LIVE DUAL-DEVICE DEMO · 在线实时体验",
      title: "从日常生活，到长期关系",
      lead:
        "不必下载，直接在下方体验 FNB 桌面端 IM 与手机端 1:1 实机画布。点开任意对话发一句消息、切换「此刻 / 关系 / 记忆 / 我的」，感受日常对话如何自然沉淀为可追溯的长期档案。",
      mobileLead: "无需下载，直接在下方手机画布中点击对话、切换四入口，体验真实交互。",
      concept: "桌面端 IM 与手机端「此刻画布」实时交互演示 · 支持宣纸白 / 砚台黑切换",
      nextTitle: "想了解这套系统背后的设计理念？",
      nextDesc: "没有晦涩术语，用通俗的话讲清楚数据主权、四条底线，以及我们的五篇公开文章。",
      nextCta: "阅读理念与架构 →",
    },
    downloads: {
      overline: "CLIENTS & QUICK START",
      title: "客户端下载与新手指引",
      lead:
        "你不需要懂服务器，也不用买昂贵硬件。常用电脑、抽屉里的闲置安卓手机，或者家里的 NAS，都能成为你安静可靠的私人节点。",
      guideOverline: "QUICK START · 三步上手",
      guideTitle: "第一次用 FNB，按这三步就好",
      guideLead: "没有复杂的云端注册流程，也不需要把聊天记录交给第三方平台。",
      steps: [
        {
          num: "01",
          title: "选一台常开的设备，装好节点",
          desc: "电脑端安装「FNB 桌面节点」，或用抽屉里的闲置安卓手机装「FNB 节点（旧手机版）」；家里有 NAS 或 Linux 主机也可以直接跑容器版。",
        },
        {
          num: "02",
          title: "手机扫码，连上这台机器",
          desc: "第一个登录的账号会自动成为这台节点的主人。之后只有凭你发出的限时邀请码，家人和朋友才能加入进来。",
        },
        {
          num: "03",
          title: "照常聊天、录音与记事",
          desc: "日常对话、语音备忘和照片都直接存在你自己的设备里。AI 会在本机帮你听写和整理成草稿，留不留、怎么改，全由你决定。",
        },
      ],
      devLinkHint: "准备在 Linux / NAS 上自行部署，或接入本地大模型与语音转写？",
      devLinkCta: "查看开发者文档与部署指南 →",
    },
    ideas: {
      overline: "IDEAS & ARCHITECTURE",
      title: "把关系、记忆和决定权，交还给人",
      lead:
        "这里没有晦涩的术语。我们只想把一件事讲清楚：在 AI 可以读懂人生的时代，为什么你更需要一块完全属于自己的安静地方。",
      principlesTitle: "四条不会退让的底线",
      principlesLead: "无论产品形态如何演进，这四条原则写入系统设计，不会因商业化或便利性而让步。",
      principles: [
        {
          title: "人优先于平台",
          desc: "由你决定记下什么、对谁保持安静，以及什么时候把全部记录完整带走。",
        },
        {
          title: "没有依据，不替你下结论",
          desc: "AI 只能拿出带出处的整理建议，确认权和修改权永远握在你手里。",
        },
        {
          title: "记忆保留来处与修改痕迹",
          desc: "每一段原声、照片、地点和每一次校对，都能顺着时间线翻回原貌。",
        },
        {
          title: "本地优先，绝不拿生活喂模型",
          desc: "你的记录默认留在本机并独立加密，允许自己检索，绝不等于拿去训练外部模型。",
        },
      ],
      archOverline: "HOW IT WORKS · 它是怎么运转的",
      archTitle: "存放在自己手里，计算也在自己家里",
      archLead:
        "以前的个人笔记总像一摞静静落灰的文件，而 FNB 让记忆真正活了起来。你的手机负责随手聊天与记录，家里的电脑或旧手机负责 24 小时保管并由本地轻量 AI 持续整理上下文；需要更强算力或外部工具帮忙时，你的节点会按你定好的隐私规矩去握手与协作——什么能给、什么脱敏、什么绝不出门，全由它替你守住。",
      articlesOverline: "PUBLIC ESSAYS · 公开文章",
      articlesTitle: "从技术问题，回到人的问题",
      articlesLead: "记录 FNB 的思想起点、数字主体权讨论，以及我们对关系与记忆的长期思考。",
      articles: [
        {
          num: "01",
          title: "AI 时代关系哲学：从信息社会到关系社会",
          desc: "一份关于人、关系、记忆与技术文明的长期思考。",
          href: "./articles/relation-philosophy.html",
        },
        {
          num: "02",
          title: "人的数字主体权：在 AI 时代，谁拥有你的数据、记忆与关系？",
          desc: "当 AI 可以解读人生，人应当保有哪些不可让渡的权利？",
          href: "./articles/digital-subject-rights.html",
        },
        {
          num: "03",
          title: "从信息流到人生流：Flow、Node、Block 如何重新组织数字生活",
          desc: "Flow 记录发生，Node 形成结构，Block 保留值得铭记的意义。",
          href: "./articles/flow-node-block.html",
        },
        {
          num: "04",
          title: "关系不是好友列表：AI 时代，我们需要重新发明 Relationship",
          desc: "关系作为具有证据、时间、解释与治理边界的一等数字对象。",
          href: "./articles/relationship-first-class.html",
        },
        {
          num: "05",
          title: "FNB 宣言：让重要的人，重新成为关系的中心",
          desc: "我们不追求让人更长久地停留在系统之中，而追求让人更加自主地生活在世界之中。",
          href: "./articles/manifesto.html",
        },
      ],
    },
    developers: {
      overline: "FOR DEVELOPERS & SELF-HOSTERS",
      title: "开发者与社区",
      lead:
        "面向自托管运维者、协议研究者与开源贡献者。这里集中收录 FNB Open 公开协议仓库、五篇双语架构与运维指南，以及社区交流入口。",
      repoBadge: "OPEN PROTOCOL · v0.1.0-preview.1",
      repoTitle: "FNB Open 公开协议与文档仓库",
      repoDesc:
        "收录 FNB 宣言、领域模型、冻结的 JSON Schema v0.1、OpenAPI 契约与 MCP 个人记忆协议草案——让你的本地节点成为可与外部 Agent、CLI 及云端模型受控协作的主权记忆底座。",
      repoPrimaryCta: "访问 FNB Open (GitHub) ↗",
      repoDocsCta: "浏览文档总索引 ↗",
      guidesOverline: "TECHNICAL GUIDES · 五篇核心技术指南",
      guidesTitle: "从系统拓扑到排障手册，一篇读透",
      guidesLead: "所有指南均提供中英双语版本，并接入自动化脱敏门禁，可直接用于自托管部署与二次开发参考。",
      guides: [
        {
          num: "01",
          title: "系统全景与组件字典",
          desc: "四平面架构、核心 API / im-worker / 分布式 worker 分工、语音转写闭环、S3 密文副本与 Postgres / SQLite 对比。",
          href: `${FNB_OPEN_BASE}/blob/main/docs/guide/01-system-architecture.zh-CN.md`,
        },
        {
          num: "02",
          title: "多形态自托管部署指南",
          desc: "桌面节点、Linux Docker 与旧手机 Pocket Node 选型，s3 与 worker 可选 Profile 启用时机及 L1/L2 回滚规范。",
          href: `${FNB_OPEN_BASE}/blob/main/docs/guide/02-self-hosting-deployment.zh-CN.md`,
        },
        {
          num: "03",
          title: "本地 AI 与分布式算力扩展",
          desc: "Ollama、Qwen3-ASR、SenseVoice、ffmpeg 门禁、桌面端环境探测与 SHA-256 模型复用，以及账号算力委派策略。",
          href: `${FNB_OPEN_BASE}/blob/main/docs/guide/03-compute-and-ai-workers.zh-CN.md`,
        },
        {
          num: "04",
          title: "开发者本地环境与仿真沙箱",
          desc: "本机端口分配地图、快速单测与本地 fnb_dev 数据库测试、多端构建链，以及 Sim Studio 隔离仿真与 Colima 说明。",
          href: `${FNB_OPEN_BASE}/blob/main/docs/guide/04-developer-local-setup.zh-CN.md`,
        },
        {
          num: "05",
          title: "常见问题与诊断指南",
          desc: "语音转写卡住与重试恢复、Worker 历史注册记录说明、本机容器与端口冲突、以及健康检查与隧道诊断。",
          href: `${FNB_OPEN_BASE}/blob/main/docs/guide/05-diagnostics.zh-CN.md`,
        },
      ],
      forumOverline: "COMMUNITY & FEEDBACK · 在线社区",
      forumBadge: "即将上线",
      forumTitle: "免注册在线论坛与 Bug 反馈板",
      forumDesc:
        "我们正在准备一个轻量的在线论坛：届时无需注册账号，就可以直接留言交流使用体验、提出想法或提交 Bug。在论坛正式上线前，欢迎先通过以下渠道联系我们。",
      forumChannels: [
        {
          label: "GitHub Discussions",
          desc: "架构讨论、协议提案与使用交流",
          href: `${FNB_OPEN_BASE}/discussions`,
        },
        {
          label: "GitHub Issues",
          desc: "提交问题复现、文档勘误与功能建议",
          href: `${FNB_OPEN_BASE}/issues`,
        },
        {
          label: "邮件联系",
          desc: "yao@fnbapp.net（私密反馈或安全报告）",
          href: "mailto:yao@fnbapp.net",
        },
      ],
    },
    network: {
      overline: "NETWORK PULSE · 自愿匿名信标",
      title: "网络态势",
      lead:
        "这里只展示自愿开启匿名信标的 FNB 节点汇总态势：不采集 IP 地址、域名、公钥、账号或个人数据，也没有任何静默遥测。信标默认关闭，开启方式见页面底部说明。",
      statusNote: "仅统计过去 30 天内至少发送过一次心跳的自愿节点。",
      loading: "正在加载网络态势…",
      kpis: {
        active24h: { label: "24 小时在线节点", hint: "24 小时内上报过心跳" },
        active7d: { label: "7 天活跃节点", hint: "7 天内上报过心跳" },
        active30d: { label: "30 天活跃节点", hint: "30 天内上报过心跳" },
        federationRatio: { label: "联邦互联节点占比", hint: "24 小时活跃节点中已建立联邦互联的比例" },
      },
      distributions: {
        nodeClassTitle: "节点形态分布",
        nodeClassLead: "按 7 天活跃节点统计",
        versionTitle: "服务端版本与系统架构分布",
        versionLead: "按 7 天活跃节点统计，展示前 6 名，其余归入 other",
        versionLabel: "服务端版本",
        osArchLabel: "系统架构",
        empty: "暂无分布数据",
        otherLabel: "其他",
      },
      nodeClassLabels: {
        nas_server: "NAS 服务器",
        desktop_native: "桌面端",
        pocket_node: "旧手机节点",
        other: "其他",
      },
      emptyTitle: "暂无统计数据",
      emptyText: "当前尚无自愿上报节点，或统计接口暂不可达",
      emptyHint: "请稍后再试，或检查当前网络连接。页面不会用任何模拟数据填充。",
      transparency: {
        title: "零静默遥测与隐私声明",
        points: [
          "匿名信标默认关闭；只有节点主人显式设置环境变量后，节点才会每 6 小时发送一次心跳。",
          "上报内容严格限定为 6 个白名单字段：协议版本、匿名信标 ID（由本地随机盐单向哈希生成）、服务端版本、节点形态、系统架构、是否已建立联邦互联。",
          "不采集、不存储、不展示 IP 地址、域名、公钥、节点名称、账号数量、记忆数量或任何个人数据。",
          "聚合统计仅保留 30 天滚动窗口；超过 30 天未心跳的记录自动过期，官网只展示汇总结果。",
        ],
        enableTitle: "如何自愿开启",
        enableDesc: "在节点环境变量或 .env 文件中设置以下配置后重启节点即可：",
        envExample: "FNB_PUBLIC_BEACON=true",
        disableNote: "如需关闭，删除该变量或设为 false。信标请求失败会被静默忽略，绝不影响节点主业务。",
        updatedLabel: "最后更新时间",
        refresh: "刷新数据",
        loadingShort: "加载中…",
        unavailableTime: "暂不可用",
        copy: "复制",
        copied: "已复制",
      },
    },
    footer: {
      legal: "© 2026 FNB · 关系，是人存在的方式。",
      links: [
        { label: "隐私政策", href: "/privacy" },
        { label: "用户协议", href: "/terms" },
        { label: "删除账号", href: "/account-deletion" },
      ],
    },
  },
  en: {
    pageTitle: {
      home: "FNB — Put the people who matter back at the center",
      ideas: "Ideas, Architecture & Essays — FNB",
      developers: "Developers & Community — FNB",
      network: "Network · FNB",
    },
    skipToContent: "Skip to content",
    brandSub: "RELATIONSHIP OPERATING SYSTEM",
    brandSubShort: "RELATIONSHIP OS",
    nav: [
      { id: "home", label: "Project Home", mobileLabel: "Home" },
      { id: "ideas", label: "Ideas & Vision", mobileLabel: "Ideas" },
      { id: "developers", label: "Developers & Community", mobileLabel: "Devs" },
      { id: "network", label: "Network", mobileLabel: "Network" },
    ],
    hero: {
      eyebrow: "LOCAL-FIRST · HUMAN-CENTERED",
      titleLine1: "Put the people",
      titleLine2: "who matter back at",
      titleEm: "the center.",
      intro:
        "FNB is a local-first personal memory and relationship system. Your chats, voice notes, photos, and places stay on hardware you own. AI helps organize drafts — you always decide what stays.",
      primaryCta: "Download v0.3.7",
      demoCta: "Try Live Demo",
      ideasCta: "Read Our Ideas",
      fine: "FNB Desktop Node v0.3.7 is live · Available for macOS, Windows & Linux ↓",
      pills: [
        { label: "Data stays with you", detail: "Stored on your own computer, spare phone, or home server" },
        { label: "Traceable memories", detail: "Voice, photos, places, and edits keep their source" },
        { label: "AI drafts, you decide", detail: "Suggests structure without taking over" },
        { label: "Leave anytime", detail: "No platform lock-in, no model training on your life" },
      ],
    },
    experience: {
      overline: "LIVE DUAL-DEVICE DEMO",
      title: "From daily life to lasting relationships",
      lead:
        "No install needed — try the FNB Desktop IM and the 1:1 interactive mobile canvas right below. Open any chat, send a test message, and switch between Moment, Relations, Memory, and Me.",
      mobileLead: "Try the live interactive mobile canvas right below — tap any chat or switch tabs.",
      concept: "Live Desktop IM & 1:1 Mobile Moment Canvas · Supports Paper Day & Ink Night themes",
      nextTitle: "Want the story behind how FNB is built?",
      nextDesc: "Read our four non-negotiable principles, plain-language architecture, and five public essays.",
      nextCta: "Explore Ideas & Vision →",
    },
    downloads: {
      overline: "CLIENTS & QUICK START",
      title: "Downloads & Quick Start",
      lead:
        "You don't need server skills or expensive gear. Your regular computer, a spare Android phone in a drawer, or a home NAS can serve as your quiet personal node.",
      guideOverline: "QUICK START · 3 STEPS",
      guideTitle: "New to FNB? Start in three simple steps",
      guideLead: "No third-party cloud signup required — your conversations stay at home from day one.",
      steps: [
        {
          num: "01",
          title: "Pick a device and install your node",
          desc: "Install FNB Desktop Node on macOS, Windows, or Linux — or turn a spare Android phone into a silent 24/7 Pocket Node. Home NAS and Docker are supported too.",
        },
        {
          num: "02",
          title: "Scan the QR code from your phone",
          desc: "The first account automatically claims ownership of the node. After that, family and friends can join only through time-limited invites you issue.",
        },
        {
          num: "03",
          title: "Talk, record, and remember as usual",
          desc: "Messages, voice memos, and photos save straight to your own machine. Local AI transcribes and drafts summaries, and you always have the final say.",
        },
      ],
      devLinkHint: "Deploying on Linux / NAS with Docker, or attaching local Ollama / ASR compute?",
      devLinkCta: "Open Developer Docs & Guides →",
    },
    ideas: {
      overline: "IDEAS & ARCHITECTURE",
      title: "Give relationships, memories, and agency back to people",
      lead:
        "No dense jargon here — just the straightforward reason why, in an era where AI can read our lives, everyone deserves a quiet digital space that belongs only to them.",
      principlesTitle: "Four principles we don't compromise on",
      principlesLead: "Built into the architecture from day one — never traded away for convenience or growth.",
      principles: [
        {
          title: "People before platforms",
          desc: "You decide what to record, who stays quiet, and when to export everything without loss.",
        },
        {
          title: "No evidence, no conclusions",
          desc: "AI only proposes source-backed suggestions; confirmation and edits always stay with you.",
        },
        {
          title: "Every memory keeps its source",
          desc: "Every recording, photo, location, and correction stays traceable along the original timeline.",
        },
        {
          title: "Local-first, never training fodder",
          desc: "Your records stay encrypted on your own hardware; searching your own life never means training outside models.",
        },
      ],
      archOverline: "HOW IT WORKS",
      archTitle: "Stored in your hands, computed at home",
      archLead:
        "Personal notes used to sit like quiet stacks of files gathering dust; FNB brings your memory to life. Your phone captures daily conversations and moments, while your home computer or spare phone keeps everything safe 24/7 with lightweight local AI organizing context in the background. When you bring in stronger cloud models or external tools, your node handles the handshake under your privacy rules—deciding what can be shared, what gets redacted, and what never leaves home.",
      articlesOverline: "PUBLIC ESSAYS",
      articlesTitle: "From technical questions back to human ones",
      articlesLead: "Essays on our philosophical roots, digital subject rights, and long-term design thinking (currently published in Chinese).",
      articles: [
        {
          num: "01",
          title: "Philosophy of Relationships in the AI Era (ZH)",
          desc: "Long-term reflections on people, memory, and moving from an information society to a relational society.",
          href: "./articles/relation-philosophy.html",
        },
        {
          num: "02",
          title: "Digital Subject Rights in the AI Era (ZH)",
          desc: "When AI can interpret a human life, which rights must remain inalienable?",
          href: "./articles/digital-subject-rights.html",
        },
        {
          num: "03",
          title: "From Feeds to Life Flows: Flow, Node, and Block (ZH)",
          desc: "Flow captures what happens, Node shapes structure, and Block preserves lasting meaning.",
          href: "./articles/flow-node-block.html",
        },
        {
          num: "04",
          title: "Relationships Are Not Friend Lists (ZH)",
          desc: "Reinventing Relationship as a first-class digital object backed by evidence and user boundaries.",
          href: "./articles/relationship-first-class.html",
        },
        {
          num: "05",
          title: "The FNB Manifesto (ZH)",
          desc: "We don't optimize for keeping people inside software longer — we help people live more autonomously in the world.",
          href: "./articles/manifesto.html",
        },
      ],
    },
    developers: {
      overline: "FOR DEVELOPERS & SELF-HOSTERS",
      title: "Developers & Community",
      lead:
        "Built for self-hosters, protocol researchers, and contributors. Find the FNB Open repository, our five bilingual technical guides, and community channels here.",
      repoBadge: "OPEN PROTOCOL · v0.1.0-preview.1",
      repoTitle: "FNB Open Protocol & Documentation Repo",
      repoDesc:
        "Houses the FNB Manifesto, domain model, frozen JSON Schema v0.1, OpenAPI contracts, and MCP Personal Memory Profile drafts—turning your local node into a sovereign memory substrate that collaborates safely with external agents, CLIs, and cloud models.",
      repoPrimaryCta: "Open FNB Open on GitHub ↗",
      repoDocsCta: "Browse Docs Index ↗",
      guidesOverline: "TECHNICAL GUIDES · 5 MODULES",
      guidesTitle: "System topology, deployment & troubleshooting",
      guidesLead: "All five guides are maintained in parallel English and Chinese and guarded by automated sanitization checks.",
      guides: [
        {
          num: "01",
          title: "System Architecture & Component Map",
          desc: "Four-plane topology, Core API / im-worker / distributed worker boundaries, voice transcription loop, S3 encrypted replicas, and Postgres vs. SQLite.",
          href: `${FNB_OPEN_BASE}/blob/main/docs/guide/01-system-architecture.en.md`,
        },
        {
          num: "02",
          title: "Self-Hosting & Deployment Guide",
          desc: "Choosing Desktop Launcher, Linux Docker, or Pocket Node; optional s3 & worker profiles; minimal env checklist and L1/L2 rollback.",
          href: `${FNB_OPEN_BASE}/blob/main/docs/guide/02-self-hosting-deployment.en.md`,
        },
        {
          num: "03",
          title: "Local AI & Compute Workers",
          desc: "Ollama, Qwen3-ASR, SenseVoice, ffmpeg capability guard, Desktop Launcher probing & SHA-256 reuse, and account compute delegation.",
          href: `${FNB_OPEN_BASE}/blob/main/docs/guide/03-compute-and-ai-workers.en.md`,
        },
        {
          num: "04",
          title: "Developer Local Environment & Simulation",
          desc: "Local port map, unit vs. fnb_dev Postgres integration tests, multi-platform builds, and isolated Sim Studio sandbox with Colima.",
          href: `${FNB_OPEN_BASE}/blob/main/docs/guide/04-developer-local-setup.en.md`,
        },
        {
          num: "05",
          title: "Diagnostics & Common Issues",
          desc: "Voice transcription stuck/retry recovery, stale worker_registrations rows, container runtime & port conflicts, and health checks.",
          href: `${FNB_OPEN_BASE}/blob/main/docs/guide/05-diagnostics.en.md`,
        },
      ],
      forumOverline: "COMMUNITY & FEEDBACK",
      forumBadge: "Coming Soon",
      forumTitle: "Registration-Free Online Forum & Bug Board",
      forumDesc:
        "We are preparing a lightweight online forum where anyone can leave feedback, ask questions, or submit bug reports without creating an account. Until it opens, reach us through the channels below.",
      forumChannels: [
        {
          label: "GitHub Discussions",
          desc: "Architecture discussions, RFC proposals, and Q&A",
          href: `${FNB_OPEN_BASE}/discussions`,
        },
        {
          label: "GitHub Issues",
          desc: "Bug reports, doc fixes, and feature suggestions",
          href: `${FNB_OPEN_BASE}/issues`,
        },
        {
          label: "Email",
          desc: "yao@fnbapp.net (private feedback or security reports)",
          href: "mailto:yao@fnbapp.net",
        },
      ],
    },
    network: {
      overline: "NETWORK PULSE · OPT-IN ANONYMOUS BEACON",
      title: "Network",
      lead:
        "Aggregated status from FNB nodes that explicitly opted into the anonymous beacon: no IP addresses, domains, public keys, accounts, or personal data, and no silent telemetry. The beacon is off by default; see the notes at the bottom for how to enable it.",
      statusNote: "Only opt-in nodes that sent at least one heartbeat in the last 30 days are counted.",
      loading: "Loading network status…",
      kpis: {
        active24h: { label: "Nodes online (24h)", hint: "Reported a heartbeat within 24 hours" },
        active7d: { label: "Active nodes (7d)", hint: "Reported a heartbeat within 7 days" },
        active30d: { label: "Active nodes (30d)", hint: "Reported a heartbeat within 30 days" },
        federationRatio: { label: "Federated node ratio", hint: "Share of 24h active nodes with federation enabled" },
      },
      distributions: {
        nodeClassTitle: "Node form distribution",
        nodeClassLead: "Counted among 7-day active nodes",
        versionTitle: "Server version & OS/architecture distribution",
        versionLead: "Counted among 7-day active nodes; top 6 shown, the rest grouped as other",
        versionLabel: "Server version",
        osArchLabel: "OS / architecture",
        empty: "No distribution data yet",
        otherLabel: "Other",
      },
      nodeClassLabels: {
        nas_server: "NAS server",
        desktop_native: "Desktop node",
        pocket_node: "Spare-phone node",
        other: "Other",
      },
      emptyTitle: "No stats yet",
      emptyText: "No opt-in nodes have reported yet, or the stats endpoint is temporarily unreachable.",
      emptyHint: "Please try again later or check your connection. This page never fills in simulated data.",
      transparency: {
        title: "Zero silent telemetry & privacy statement",
        points: [
          "The anonymous beacon is off by default. A node sends a heartbeat every 6 hours only after its owner explicitly enables the environment variable.",
          "The payload is limited to 6 whitelisted fields: schema version, anonymous beacon ID (a one-way hash of a local random salt), server version, node form, OS/architecture, and whether federation is active.",
          "We never collect, store, or display IP addresses, domains, public keys, node names, account counts, memory counts, or any personal data.",
          "Aggregates use a rolling 30-day window; records with no heartbeat for 30 days expire automatically and only the summary is shown on this site.",
        ],
        enableTitle: "How to opt in",
        enableDesc: "Set the following environment variable in your node configuration or .env file, then restart the node:",
        envExample: "FNB_PUBLIC_BEACON=true",
        disableNote: "To opt out, remove the variable or set it to false. Beacon failures are ignored silently and never affect core node operations.",
        updatedLabel: "Last updated",
        refresh: "Refresh",
        loadingShort: "Loading…",
        unavailableTime: "Unavailable",
        copy: "Copy",
        copied: "Copied",
      },
    },
    footer: {
      legal: "© 2026 FNB · Relationships are how we exist.",
      links: [
        { label: "Privacy", href: "/privacy" },
        { label: "Terms", href: "/terms" },
        { label: "Delete Account", href: "/account-deletion" },
      ],
    },
  },
};
