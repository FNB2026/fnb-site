export const ROUTES = ["home", "features", "ideas", "developers", "ops-network"];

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
    cleaned === "highlights" ||
    cleaned === "downloads" ||
    cleaned === "download" ||
    cleaned === "onboarding"
  ) {
    return "home";
  }
  if (
    cleaned === "features" ||
    cleaned === "capabilities" ||
    cleaned === "paradigm" ||
    cleaned === "compare" ||
    cleaned === "architecture" ||
    cleaned === "federation" ||
    cleaned === "distributed"
  ) {
    return "features";
  }
  if (
    cleaned === "ideas" ||
    cleaned === "vision" ||
    cleaned === "philosophy" ||
    cleaned === "future" ||
    cleaned === "about" ||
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
  if (cleaned === "ops-network") {
    return "ops-network";
  }
  if (
    cleaned === "network" ||
    cleaned === "stats" ||
    cleaned === "beacon"
  ) {
    return "developers";
  }
  return "home";
}

export function routeHref(route) {
  if (route === "ops-network") return "#ops-network";
  return `#/${route}`;
}

const FNB_OPEN_BASE = "https://github.com/FNB2026/fnb-open";

export const SITE_COPY = {
  zh: {
    pageTitle: {
      home: "FNB — 让重要的人，重新成为关系的中心",
      features: "功能与架构 — FNB",
      ideas: "理念、愿景与公开文章 — FNB",
      developers: "开发者与社区 — FNB",
      "ops-network": "私有运营后台 — FNB",
    },
    skipToContent: "跳到内容",
    brandSub: "RELATIONSHIP OPERATING SYSTEM",
    brandSubShort: "RELATIONSHIP OS",
    nav: [
      { id: "home", label: "项目首页", mobileLabel: "首页" },
      { id: "features", label: "功能与架构", mobileLabel: "功能" },
      { id: "ideas", label: "理念与愿景", mobileLabel: "理念" },
      { id: "developers", label: "开发者与社区", mobileLabel: "开发者" },
    ],
    hero: {
      eyebrow: "LOCAL-FIRST · HUMAN-CENTERED",
      titleLine1: "让重要的人，",
      titleLine2: "重新成为",
      titleEm: "关系的中心。",
      intro:
        "FNB 是一套本地优先的个人记忆与关系系统。日常对话、原声、照片与地点都留在你自己掌控的设备里；AI 帮你整理线索，要不要记下来，永远等你点头。",
      primaryCta: "立即下载 v0.3.10",
      demoCta: "直接在线体验",
      featuresCta: "查看功能与架构",
      fine: "FNB 桌面节点 v0.3.10 已开放公开下载 · 支持 macOS / Windows / Linux ↓",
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
    },
    homeHighlights: {
      overline: "EXPLORE FURTHER · 深入了解 FNB",
      title: "从实际功能，到长期愿景与开放生态",
      lead: "首页集中提供客户端下载与在线体验；如果你想进一步看清差异、原理或参与自托管共建，可以按需进入以下三个板块。",
      items: [
        {
          route: "features",
          tag: "01 · 实在的功能与架构",
          title: "功能与架构：为什么选择 FNB",
          desc: "一表看清与传统云端软件的 6 项本质差异，了解 AI 智能相册、本地语音声纹、多节点互备与跨主权联邦通讯如何运转。",
          cta: "查看功能与架构 →",
        },
        {
          route: "ideas",
          tag: "02 · 哲学、底线与未来",
          title: "理念与愿景：把数字主体权还给人",
          desc: "不谈参数，只聊长期思考：写进架构的四条宪法、面向 AI 时代的三步未来图景，以及五篇公开文章。",
          cta: "阅读理念与愿景 →",
        },
        {
          route: "developers",
          tag: "03 · 开放协议与自托管",
          title: "开发者与社区：协议、文档与节点态势",
          desc: "浏览 FNB Open 公开协议与 TypeScript SDK 预览版、匿名在线节点计数、五篇中英双语部署指南与社区交流入口。",
          cta: "进入开发者与社区 →",
        },
      ],
    },
    comparison: {
      overline: "WHY CHOOSE FNB · 范式对比",
      title: "不只是换一个聊天软件，而是把数字生活搬回自己家",
      lead:
        "常规云端聊天与网盘让你把记录寄存在别人的服务器上；FNB 把通讯、记忆与本地 AI 合为一台属于你的私人节点。",
      mobileLead:
        "常规云端应用把记录留在平台服务器；FNB 把通讯、记忆与本地 AI 收回你自己的设备。",
      columns: {
        dim: "对比维度",
        chat: "常规云端聊天",
        chatSub: "平台中心化托管",
        cloud: "云盘 / 笔记 / 云 AI",
        cloudSub: "多工具割裂拼接",
        fnb: "FNB 个人节点",
        fnbSub: "本地优先 · 数据自主",
      },
      mobileLabels: {
        chat: "常规云端聊天",
        cloud: "云盘 / 笔记 / 云 AI",
        fnb: "FNB 个人节点",
      },
      rows: [
        {
          num: "01",
          dim: "数据归属",
          chat: "默认存于平台服务器；账号受限或服务调整时难以完整迁出",
          cloud: "分散在不同云厂商的孤岛里，换平台往往需要反复搬运",
          fnb: "默认落在你自己的电脑、旧手机或家庭主机；支持随时整库无损带走",
        },
        {
          num: "02",
          dim: "AI 隐私边界",
          chat: "调用外部机器人或云端助手时，对话通常需经第三方服务器处理",
          cloud: "上传文档与照片到云端推理，隐私边界依赖服务商条款承诺",
          fnb: "语音转写与记忆整理默认本地完成；接入外部模型时由你定规矩、可先脱敏",
        },
        {
          num: "03",
          dim: "记忆沉淀方式",
          chat: "聊天记录按时间流水往下刷，重要约定很快被新消息淹没",
          cloud: "需要你手动复制、整理、打标签，忙起来很快变成吃灰文件夹",
          fnb: "日常对话、原声与照片自动汇总为线索草稿，确认后沉淀为可追溯档案",
        },
        {
          num: "04",
          dim: "关系与上下文",
          chat: "停留在平面好友列表，缺少跨年互动脉络与长期记忆关联",
          cloud: "以文档和目录为中心，很难按“人”串联起照片、对话与约定",
          fnb: "以重要的人为中心，把对话、原声、地点与约定自然织成长期关系上下文",
        },
        {
          num: "05",
          dim: "算力与模型自由",
          chat: "绑定平台内置模型与订阅套餐，换模型往往意味着放弃历史上下文",
          cloud: "按云端会员与存储梯度长期续费，本地闲置显卡与算力用不上",
          fnb: "支持把家里电脑挂成专属算力，自由切换本地或云端模型，不锁死单一厂商",
        },
        {
          num: "06",
          dim: "长期持有与退出",
          chat: "平台改版、涨价或停服时缺乏主动权，关系与记录一同受制",
          cloud: "跨应用导出格式各异，原始时间戳、来源与关联关系容易丢失",
          fnb: "开放协议与透明数据结构，换设备可完整迁居，数据与记忆永远跟着人走",
        },
      ],
      footnote: "以上对比基于当前主流云端软件的普遍架构形态，不针对任何特定品牌或产品。",
    },
    features: {
      overline: "FEATURES & ARCHITECTURE · 功能与架构",
      title: "把实在的功能与自主的架构，装进你自己的设备",
      lead:
        "这里不谈空洞概念，只讲三件事：为什么值得从云端软件换到 FNB、现在已经能帮你做什么，以及本地节点与联邦网络是如何运转的。",
      capOverline: "WHAT FNB DOES TODAY · 核心能力",
      capTitle: "你现在就能用上的六项核心能力",
      capLead:
        "所有能力都围绕「留在自己设备里、随时查得到出处、不用手动折腾」来设计，已经在实际设备上稳定运转。",
      capabilities: [
        {
          num: "01",
          title: "四入口画布与离线记录",
          desc: "「此刻」「关系」「记忆」「我的」四屏各司其职；地铁或飞行模式照常发消息与记备忘，恢复联网后静默同步回家里节点。",
        },
        {
          num: "02",
          title: "AI 智能相册与原图释放",
          desc: "支持人脸聚类、自然语言语义找图与三级缩略图秒开；确认安全归档至家里节点后，可按需释放手机本地大体积原图。",
        },
        {
          num: "03",
          title: "本地语音转写、声纹与通话归档",
          desc: "日常语音与通话录音在自家电脑上自动听写并区分说话人，所有文字摘要都能直接点回原声片段核对。",
        },
        {
          num: "04",
          title: "电脑与旧手机 24 小时私人节点",
          desc: "支持 Mac / Windows / Linux 桌面节点、Docker 容器与旧安卓手机 Pocket Node；同局域网自动发现，家里电脑还可挂为专属 AI 算力。",
        },
        {
          num: "05",
          title: "账号独立加密与隐私边界",
          desc: "每名成员独立密钥加密并支持可验证抹除；AI 只产出整理草稿，哪些词绝不发往外部模型、谁能打扰你，全由你自己开关。",
        },
        {
          num: "06",
          title: "主权圈互备与跨主权联邦通讯",
          desc: "多台自有设备组成主备圈防单点丢失；与亲友各自独立的节点默认硬隔离，仅在共同加入的联邦房间里交换端到端加密消息。",
        },
      ],
      archOverline: "HOW IT WORKS · 架构与运转方式",
      archTitle: "存放在自己手里，计算在自己家里，通讯按边界互通",
      archLead:
        "手机负责随手聊天与记录，家里的电脑或旧手机负责 24 小时保管并由本地轻量 AI 持续整理上下文；需要更强算力或外部工具协作时，节点按你定好的脱敏规矩对外握手，既能单机闭环，也能与亲友节点安全联邦。",
      nextTitle: "想了解这套系统背后的哲学思考与未来愿景？",
      nextDesc: "看看写进架构的四条宪法、面向 AI 时代的长期愿景，以及五篇公开文章。",
      nextCta: "阅读理念与愿景 →",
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
    faq: {
      overline: "FAQ · 常见问题",
      title: "家庭主机升级与日常使用",
      lead: "这里收录最常被问到的问题；更多排查说明可查看支持页与诊断指南。",
      items: [
        {
          q: "为什么通过手机远程升级家庭主机有时需要几分钟？期间服务会中断吗？",
          a: "升级前主机会先自动完成一次本地数据备份，再从官方发布源校验签名并拉取新版本，通常需要 2–5 分钟；如果当前家庭宽带较慢、网络存在 IPv6 回退等待或历史数据量较大，耗时可能达到 10 分钟左右，属于正常现象。备份与下载期间原有服务始终正常运行，仅在最后切换重启的十几秒会短暂离线；若切换或自检异常，主机会自动退回原版本，不会丢失数据。",
        },
        {
          q: "FNB 和常用的笔记软件或个人知识库有什么区别？需要把笔记都搬过来吗？",
          a: "不需要搬家，FNB 不是块级文档编辑器，也不会替代你顺手的外部笔记工具。笔记与个人知识库更适合沉淀行业资料、技术方案与深度写作，而 FNB 专注保存亲历的对话、语音、照片、关系与事件脉络。FNB 通过只读汇流接入外部知识库，坚持「原文只读、意义可编」：绝不修改你的原始文档，未确认的资料会收纳在独立的「知识库」视图中，不打扰日常记忆时间流；需要时你可以将其作为原始出处关联到具体事件脉络中，也可以把沉淀成熟的脉络以「单向新建文档、绝不覆盖」的方式导出回外部笔记工具继续排版。",
        },
        {
          q: "外部 AI 助手接入 FNB 后，如何同时安全使用我的记忆与个人知识库？",
          a: "你只需为外部 AI 助手配置 FNB 的统一授权接口，即可在一次查询中同时检索个人亲历记忆与已汇流的外部知识库，无需在多个工具间反复配置零散权限。所有访问均由你的个人主机充当统一权限管家，支持按只读作用域、排除标签、最高敏感级别、时间窗口与出站屏蔽词逐条把关，并记录脱敏审计日志；你可以随时在手机端一键吊销任意令牌。",
        },
        {
          q: "把家里电脑或旧手机做成 24 小时节点，会不会被偷偷拿去跑 PCDN、挖矿，或变成公共算力池？",
          a: "绝对不会。FNB 在架构层面写死了三条硬红线——反 PCDN、反挖矿、反开放式公共算力池与公共中继：第一，反 PCDN：节点不会接入任何公开做种网络或变卖你的家庭上行宽带；可选的亲友圈安装包互助分发仅限经官方签名的正式版本，且带严格容量与限速上限，随时可一键关闭，绝不会在公网分发大模型或陌生人文件。第二，反挖矿：FNB 不发币、不挖矿，也不会消耗你家里设备的电量与硬盘去做全网共识或收益挂机。第三，反开放式公共算力池与公共中继：你的家庭主机、电脑算力与旧手机节点只为你自己和明确授权的亲友圈服务，绝不向陌生人开放算力共享、明文推理或公共流量中继。",
        },
      ],
      supportCta: "查看技术支持与常见问题 →",
      supportHref: "/support/",
    },
    ideas: {
      overline: "IDEAS & VISION · 理念与愿景",
      title: "把关系、记忆和决定权，交还给人",
      lead:
        "在 AI 能够读懂人生的时代，工具不该再以「留存时长」和「数据垄断」为目标。这里记录写进 FNB 架构的四条宪法、面向未来的长期愿景，以及我们的公开文章。",
      principlesTitle: "写进架构的四条宪法",
      principlesLead: "不靠好心，也不靠隐私条款里的小字。这四条直接写进代码和存储方式里，以后我们自己想反悔也改不动。",
      principles: [
        {
          title: "你的东西，谁都没资格扣着",
          desc: "聊过的话、拍过的照片、谁能找到你，都是你自己的事。哪天不想用 FNB 了，整套数据原样打包带走，不用求任何人，也不用看谁脸色。",
        },
        {
          title: "AI 只管打草稿，别替人拿主意",
          desc: "没有出处的话，不许替你下结论。AI 只能把线索整理好递到你面前，记不记、怎么改，永远等你自己点头。",
        },
        {
          title: "记下来的事，不许偷偷改写",
          desc: "每一段原声、照片、地点和每一次修改，都按原本的样子留着来路。时间久了，你随时能翻回当初到底发生了什么。",
        },
        {
          title: "数据留在你家里，不拿你的人生去喂模型",
          desc: "你的记录默认存在你自己的电脑、旧手机或家用主机里，各自加密。你能搜自己的过去，不代表任何人可以拿去训练外部模型。",
        },
      ],
      futureOverline: "LONG-TERM HORIZON · 未来图景",
      futureTitle: "从一块安静的个人领地，走向后平台的关系网络",
      futureLead:
        "我们不试图一夜之间颠覆世界，而是沿着一条清晰、可验证的路径，把数字生活的主动权一步步交还给每个普通人。",
      futureHorizons: [
        {
          stage: "STAGE 01 · 当下",
          title: "每个人的安静记忆底座",
          desc: "让一台旧手机或家用电脑就能承载个人与家庭十年的对话、照片与原声，不再担心账号失联、平台停服或记忆散落。",
        },
        {
          stage: "STAGE 02 · 演进",
          title: "亲友互通的联邦关系网",
          desc: "每个家庭各自守着自己的节点，却能像发邮件一样自然互通；寄居在朋友节点上的账号，随时可以带着完整切片迁居到自己的新机器。",
        },
        {
          stage: "STAGE 03 · 远景",
          title: "人本中心的 AI 协作时代",
          desc: "当外部智能体与模型越来越强，你的私人节点成为可信赖的记忆中枢与隐私守门人——AI 围着你的人生上下文服务，而不是反过来定义你。",
        },
      ],
      manifestoQuote: "我们不追求让人更长久地停留在系统之中，而追求让人更加自主地生活在世界之中。",
      manifestoSource: "—— 《FNB 宣言》",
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
          desc: "关系作为具备来源、时间、解释与治理边界的一等数字对象。",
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
        "收录 FNB 宣言、领域模型、冻结的 JSON Schema v0.1、OpenAPI 契约、TypeScript 对象交换 SDK 预览版，以及 v0.2 与 MCP 个人记忆协议草案——让你的本地节点成为可与外部 Agent、CLI 及云端模型受控协作的主权记忆底座。",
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
          title: "故障诊断与排障手册",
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
      networkCard: {
        overline: "NETWORK PULSE · 匿名网络信标",
        title: "正在运行的节点",
        lead: "来自已开启匿名网络信标的 FNB 节点汇总，不采集 IP、域名、公钥与任何个人数据。",
        active24h: "24 小时在线节点",
        active7d: "7 天活跃节点",
        active30d: "30 天活跃节点",
        updatedLabel: "最后更新",
        loading: "正在加载节点统计…",
        emptyTitle: "暂无可展示的节点统计",
        emptyText: "当前统计接口不可达，或尚未有节点上报。页面不会用任何模拟数据填充。",
        refresh: "刷新数据",
        privacyNote: "匿名在线计数默认开启，可在移动端「开发者选项」或环境变量 FNB_PUBLIC_BEACON=false 随时关闭；不采集 IP、域名、公钥与任何个人数据。",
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
      features: "Features & Architecture — FNB",
      ideas: "Ideas, Vision & Essays — FNB",
      developers: "Developers & Community — FNB",
      "ops-network": "Private Ops Console — FNB",
    },
    skipToContent: "Skip to content",
    brandSub: "RELATIONSHIP OPERATING SYSTEM",
    brandSubShort: "RELATIONSHIP OS",
    nav: [
      { id: "home", label: "Home", mobileLabel: "Home" },
      { id: "features", label: "Features & Arch", mobileLabel: "Features" },
      { id: "ideas", label: "Ideas & Vision", mobileLabel: "Ideas" },
      { id: "developers", label: "Developers", mobileLabel: "Devs" },
    ],
    hero: {
      eyebrow: "LOCAL-FIRST · HUMAN-CENTERED",
      titleLine1: "Put the people",
      titleLine2: "who matter back at",
      titleEm: "the center.",
      intro:
        "FNB is a local-first personal memory and relationship system. Your chats, voice notes, photos, and places stay on hardware you own. AI helps organize drafts — you always decide what stays.",
      primaryCta: "Download v0.3.10",
      demoCta: "Try Live Demo",
      featuresCta: "Features & Architecture",
      fine: "FNB Desktop Node v0.3.10 is live · Available for macOS, Windows & Linux ↓",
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
        "No install needed — try the FNB Desktop IM and the 1:1 interactive mobile canvas right below. Open any chat, send a test message, and switch between Flow, Node, Block, and Me.",
      mobileLead: "Try the live interactive mobile canvas right below — tap any chat or switch tabs.",
      concept: "Live Desktop IM & 1:1 Mobile Canvas · Supports Paper Day & Ink Night themes",
    },
    homeHighlights: {
      overline: "EXPLORE FURTHER",
      title: "From practical features to long-term vision & open specs",
      lead: "Home brings together downloads and the live demo. Dive into the section that matches what you want to explore next.",
      items: [
        {
          route: "features",
          tag: "01 · PRACTICAL & CONCRETE",
          title: "Features & Architecture: Why FNB",
          desc: "Compare FNB against mainstream cloud apps across 6 dimensions, explore AI Photo Album, local voice archiving, multi-node failover, and federated rooms.",
          cta: "Explore Features & Arch →",
        },
        {
          route: "ideas",
          tag: "02 · PHILOSOPHY & FUTURE",
          title: "Ideas & Vision: Digital Agency First",
          desc: "Four rules written into the code, a three-stage horizon for the AI era, and five long-form essays on relationships and memory.",
          cta: "Read Ideas & Vision →",
        },
        {
          route: "developers",
          tag: "03 · OPEN PROTOCOL & SELF-HOSTING",
          title: "Developers & Community",
          desc: "FNB Open schemas and TypeScript SDK preview, live anonymous node pulse, five bilingual deployment guides, and community channels.",
          cta: "Open Developers & Community →",
        },
      ],
    },
    comparison: {
      overline: "WHY CHOOSE FNB · PARADIGM COMPARISON",
      title: "Not just another chat app — bring your digital life back home",
      lead:
        "Conventional cloud messengers and storage tools keep your life on someone else's servers. FNB unites messaging, memory, and local AI on a personal node you own.",
      mobileLead:
        "Cloud apps host your history on platform servers; FNB brings chat, memory, and local AI home to your own hardware.",
      columns: {
        dim: "Dimension",
        chat: "Cloud Messengers",
        chatSub: "Platform-hosted silos",
        cloud: "Cloud Drives & AI",
        cloudSub: "Fragmented subscriptions",
        fnb: "FNB Personal Node",
        fnbSub: "Local-first · Sovereign",
      },
      mobileLabels: {
        chat: "Cloud Messengers",
        cloud: "Cloud Drives & AI",
        fnb: "FNB Personal Node",
      },
      rows: [
        {
          num: "01",
          dim: "Data Ownership",
          chat: "Stored on platform servers by default; hard to export cleanly if access changes",
          cloud: "Split across separate cloud vendors; switching services means manual migration",
          fnb: "Lives on your own computer, spare phone, or home server — export losslessly anytime",
        },
        {
          num: "02",
          dim: "AI Privacy Boundary",
          chat: "Third-party bots and cloud assistants typically route conversations off-device",
          cloud: "Uploading notes and photos for cloud inference relies on vendor policy promises",
          fnb: "Transcription and memory drafts run locally by default; external models follow your redaction rules",
        },
        {
          num: "03",
          dim: "How Memory Builds",
          chat: "Linear message streams bury promises and details under newer chats",
          cloud: "Requires manual copying, filing, and tagging — quickly turns into dusty folders",
          fnb: "Daily chats, voice notes, and photos surface as source-linked drafts; you confirm what stays",
        },
        {
          num: "04",
          dim: "Relationship Context",
          chat: "Flat contact lists with no multi-year thread linking conversations and life events",
          cloud: "Organized around files and folders rather than the people behind them",
          fnb: "Centered on the people who matter — weaving chats, voice, places, and commitments together",
        },
        {
          num: "05",
          dim: "Compute & Model Freedom",
          chat: "Locked to one platform's built-in AI and subscription tiers",
          cloud: "Recurring cloud storage and AI fees while your own home hardware sits idle",
          fnb: "Attach your own computer for local compute and switch between local or cloud models freely",
        },
        {
          num: "06",
          dim: "Longevity & Exit",
          chat: "Pricing shifts, redesigns, or shutdowns leave your history with little leverage",
          cloud: "Export formats vary across tools, often stripping original timestamps and links",
          fnb: "Open protocol and transparent data layout — migrate across devices cleanly as your life grows",
        },
      ],
      footnote:
        "This comparison reflects common architectural patterns of mainstream cloud software rather than any specific brand or product.",
    },
    features: {
      overline: "FEATURES & ARCHITECTURE",
      title: "Real capabilities on hardware you own",
      lead:
        "No buzzwords — just why FNB is different from cloud apps, what it already does today, and how your local nodes and federated rooms work under the hood.",
      capOverline: "WHAT FNB DOES TODAY",
      capTitle: "Six core capabilities ready in daily use",
      capLead:
        "Every feature is designed to stay on your own hardware, keep original sources traceable, and work without manual file wrangling.",
      capabilities: [
        {
          num: "01",
          title: "Four-Surface App & Offline Capture",
          desc: "Flow, Node, Block, and Me each have a clear role. Write messages and voice memos offline on flights or subways, syncing seamlessly when back online.",
        },
        {
          num: "02",
          title: "AI Photo Album & Original Release",
          desc: "Face clustering, semantic photo search, and instant 3-tier thumbnails — with optional release of heavy phone originals once safely archived on your node.",
        },
        {
          num: "03",
          title: "Local Transcription, Voiceprints & Calls",
          desc: "Voice memos and call recordings transcribe on your own computer with speaker separation, linking every summary straight back to the original audio.",
        },
        {
          num: "04",
          title: "24/7 Desktop & Spare-Phone Nodes",
          desc: "Run Desktop Node on macOS/Windows/Linux, Docker on a NAS, or Pocket Node on a spare Android phone, with LAN auto-discovery and attachable local AI compute.",
        },
        {
          num: "05",
          title: "Per-Account Encryption & Privacy Rules",
          desc: "Isolated keys per account with verifiable erasure. AI only drafts suggestions, while quiet hours and external-model redaction lists stay strictly under your control.",
        },
        {
          num: "06",
          title: "Sovereign Failover & Federated Rooms",
          desc: "Link multiple personal devices for automatic failover, while independent nodes of friends stay isolated and exchange end-to-end encrypted messages only in shared rooms.",
        },
      ],
      archOverline: "HOW IT WORKS",
      archTitle: "Stored in your hands, computed at home, federated by boundary",
      archLead:
        "Your phone captures daily conversations and moments, while your home computer or spare phone keeps everything safe 24/7 with lightweight local AI organizing context. When connecting to external models or friends' independent nodes, your node enforces your privacy rules.",
      nextTitle: "Want the philosophy and long-term vision behind FNB?",
      nextDesc: "Read the four rules written into our code, our three-stage future horizon, and five public essays.",
      nextCta: "Read Ideas & Vision →",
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
    faq: {
      overline: "FAQ",
      title: "Home-host upgrades and everyday use",
      lead: "Quick answers to the questions we hear most; find more troubleshooting notes on the support page and diagnostics guide.",
      items: [
        {
          q: "Why can a remote home-host upgrade take several minutes, and will my service stay offline the whole time?",
          a: "Before switching versions, your home host automatically creates a local data backup, verifies the official signature, and downloads the new release. This typically takes 2–5 minutes—or up to ~10 minutes on slower home networks, IPv6 fallback paths, or large archives—which is normal. Your existing service remains available throughout backup and download; downtime is limited to roughly 10–15 seconds during the final restart, and any failed health check automatically rolls back to the previous working version without data loss.",
        },
        {
          q: "How is FNB different from a note-taking app or personal knowledge base? Do I need to migrate my notes?",
          a: "No migration is required. FNB is not a block-level document editor and does not replace your external note-taking tools. Personal knowledge bases excel at industry research, technical specs, and long-form writing, whereas FNB focuses on lived personal context—conversations, voice, photos, relationships, and event timelines. FNB ingests external knowledge bases read-only (immutable originals, editable meaning): it never overwrites your source notes, keeps unconfirmed reference entries in a dedicated Knowledge Base view separate from your personal timeline, lets you link notes as original references inside your memory threads, and exports mature summaries back as one-way new drafts without overwriting existing documents.",
        },
        {
          q: "How do external AI assistants safely access both my personal memories and knowledge base through FNB?",
          a: "Connect your external AI assistant to FNB once and it can query both your personal memories and ingested external knowledge bases in a single pass—no fragmented permissions across separate tools. Your personal host acts as the unified permission steward, enforcing read-only scopes, excluded tags, sensitivity ceilings, time windows, and outbound blocklists with redacted audit logs, and any token can be revoked instantly from your phone.",
        },
        {
          q: "Will my home computer or spare-phone node ever be used for PCDN, crypto mining, or an open public compute pool?",
          a: "Never. FNB enforces three hard architectural boundaries—no PCDN, no mining, and no open public compute or relay pools. First, no PCDN: your node never joins public seeding networks or resells your home upload bandwidth; optional peer-assisted package delivery is strictly limited to officially signed releases among trusted peers, with strict storage and bandwidth caps and an instant off switch. Second, no mining: FNB has no token, never mines cryptocurrency, and never burns your hardware on yield schemes or global consensus. Third, no open public compute or relay pools: your home host, attached local compute, and spare-phone node serve only you and your explicitly authorized close circle—never strangers' inference jobs or open public traffic relays.",
        },
      ],
      supportCta: "See support & troubleshooting →",
      supportHref: "/support/",
    },
    ideas: {
      overline: "IDEAS & VISION",
      title: "Give relationships, memories, and agency back to people",
      lead:
        "In an era where AI can read our lives, software shouldn't optimize for screen time or data lock-in. Here are the four rules written into FNB's code, our long-term horizon, and our public essays.",
      principlesTitle: "Four rules written into the code",
      principlesLead: "Not good intentions, and not fine print in a privacy policy. These four rules are baked into how data is stored and encrypted—so even we couldn't quietly walk them back later.",
      principles: [
        {
          title: "Your life is yours. Nobody gets to hold it hostage.",
          desc: "Your messages, your photos, and who gets to reach you belong to you. If you ever leave FNB, take the whole thing with you cleanly—no begging, no lock-in.",
        },
        {
          title: "AI writes drafts. It doesn't speak for you.",
          desc: "If there's no real source behind it, it doesn't get to call the shots. AI lays out the threads; you decide what stays and what gets tossed.",
        },
        {
          title: "No quiet rewrites behind your back.",
          desc: "Every voice note, photo, place, and edit keeps its trail. Years from now, you can still flip back and see what actually happened.",
        },
        {
          title: "Stored at home, never used as training data.",
          desc: "Your records live encrypted on your own computer, spare phone, or home server. Searching your own past never means handing your life over to train someone else's model.",
        },
      ],
      futureOverline: "LONG-TERM HORIZON",
      futureTitle: "From a quiet personal space to a post-platform network",
      futureLead:
        "Rather than promising overnight disruption, we are building a calm, verifiable path that returns digital agency step by step.",
      futureHorizons: [
        {
          stage: "STAGE 01 · TODAY",
          title: "A quiet memory base for every person",
          desc: "Let an everyday computer or spare phone safeguard a decade of family chats, photos, and voice notes without worrying about lockouts or shutdowns.",
        },
        {
          stage: "STAGE 02 · NEXT",
          title: "Federated circles across households",
          desc: "Each household runs its own node yet connects as naturally as email — and guest accounts can graduate to their own hardware with their full personal slice anytime.",
        },
        {
          stage: "STAGE 03 · HORIZON",
          title: "Human-centered AI collaboration",
          desc: "As external agents and models grow more capable, your personal node serves as both memory anchor and privacy gatekeeper — AI adapts to your life, never the reverse.",
        },
      ],
      manifestoQuote: "We don't optimize for keeping people inside software longer — we help people live more autonomously in the world.",
      manifestoSource: "— The FNB Manifesto",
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
          desc: "Reinventing Relationship as a first-class digital object backed by source provenance and user boundaries.",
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
        "Houses the FNB Manifesto, domain model, frozen JSON Schema v0.1, OpenAPI contracts, the TypeScript Object Exchange SDK preview, and v0.2 / MCP Personal Memory Profile drafts—turning your local node into a sovereign memory substrate that collaborates safely with external agents, CLIs, and cloud models.",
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
      networkCard: {
        overline: "NETWORK PULSE · ANONYMOUS BEACON",
        title: "Nodes online",
        lead: "Aggregated from FNB nodes with the anonymous network beacon enabled. No IP addresses, domains, public keys, or personal data are collected.",
        active24h: "Online nodes (24h)",
        active7d: "Active nodes (7d)",
        active30d: "Active nodes (30d)",
        updatedLabel: "Last updated",
        loading: "Loading node stats…",
        emptyTitle: "No node stats available yet",
        emptyText: "The stats endpoint is currently unreachable, or no node has reported yet. This page never fills in simulated data.",
        refresh: "Refresh",
        privacyNote: "Anonymous online counts are on by default and can be turned off anytime in the mobile Developer Options or with FNB_PUBLIC_BEACON=false. We never collect IP addresses, domains, public keys, or personal data.",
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
