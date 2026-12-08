(() => {
  'use strict';

  /* ========================================================================
   * 1. Curated Realistic Mobile App State (Zero Raw Sandbox Dump)
   * ======================================================================== */

  const PEOPLE = [
    {
      id: 'linzhou',
      name: '林舟',
      short: '舟',
      av: 1,
      role: '伴侣',
      dim: 'close',
      roomId: 'room-linzhou',
      lastTime: '14:48',
      bio: '一起住在杭州城南，最近在跟进新居水电与复查安排。',
      blocksCount: 14,
      orbit: {
        now: { a: -35, r: 0.34 },
        '30d': { a: -32, r: 0.33 },
        '1y': { a: -28, r: 0.32 },
        '8y': { a: -25, r: 0.34 },
      },
    },
    {
      id: 'mingyuan',
      name: '陈明远',
      short: '远',
      av: 0,
      role: '研发伙伴',
      dim: 'work',
      roomId: 'room-mingyuan',
      lastTime: '13:20',
      bio: '一起打磨 FNB 双活同步与桌面节点，偏爱本地优先架构。',
      blocksCount: 9,
      orbit: {
        now: { a: 42, r: 0.42 },
        '30d': { a: 38, r: 0.46 },
        '1y': { a: 48, r: 0.56 },
        '8y': { a: 55, r: 0.68 },
      },
    },
    {
      id: 'suqing',
      name: '苏晴',
      short: '晴',
      av: 3,
      role: '产品伙伴',
      dim: 'work',
      roomId: 'room-suqing',
      lastTime: '昨天',
      bio: '负责视觉与官网交互体验，坚持「纸、墨、印」克制审美。',
      blocksCount: 6,
      orbit: {
        now: { a: 145, r: 0.54 },
        '30d': { a: 140, r: 0.52 },
        '1y': { a: 132, r: 0.60 },
        '8y': { a: 128, r: 0.74 },
      },
    },
    {
      id: 'zhouyang',
      name: '周扬',
      short: '扬',
      av: 4,
      role: '老同学 · 茶友',
      dim: 'close',
      roomId: 'room-tea',
      lastTime: '昨天',
      bio: '大学室友，定居杭州，隔三差五约在梅家坞喝茶聊天。',
      blocksCount: 8,
      orbit: {
        now: { a: -138, r: 0.68 },
        '30d': { a: -142, r: 0.60 },
        '1y': { a: -145, r: 0.48 },
        '8y': { a: -148, r: 0.38 },
      },
    },
    {
      id: 'mom',
      name: '妈',
      short: '妈',
      av: 2,
      role: '家人',
      dim: 'close',
      roomId: 'room-family',
      lastTime: '周三',
      bio: '每周都会在家庭群叮嘱按时吃饭、周末回家喝排骨汤。',
      blocksCount: 11,
      orbit: {
        now: { a: -95, r: 0.56 },
        '30d': { a: -92, r: 0.50 },
        '1y': { a: -90, r: 0.44 },
        '8y': { a: -88, r: 0.36 },
      },
    },
    {
      id: 'laozhou',
      name: '老周监理',
      short: '周',
      av: 5,
      role: '装修监理',
      dim: 'work',
      roomId: 'room-renovation',
      lastTime: '11:05',
      bio: '城南新居独立第三方监理，盯水电和弱电箱走线很细。',
      blocksCount: 4,
      orbit: {
        now: { a: 96, r: 0.62 },
        '30d': { a: 92, r: 0.66 },
        '1y': { a: 98, r: 0.84 },
        '8y': { a: 102, r: 0.90 },
      },
    },
  ];

  // L3 Shadow Entities (mentioned in memories, not IM contacts)
  const SHADOW_ENTITIES = [
    {
      id: 'shadow-grandma',
      name: '外婆',
      short: '婆',
      av: 2,
      kind: '提及人物 · L3',
      dim: 'silent',
      note: '在 2019–2025 年 17 条家庭记忆中被提及，非即时通讯联系人。',
      orbit: {
        now: { a: 175, r: 0.92 },
        '30d': { a: 175, r: 0.88 },
        '1y': { a: 172, r: 0.78 },
        '8y': { a: 168, r: 0.52 },
      },
    },
    {
      id: 'shadow-tangyuan',
      name: '汤圆',
      short: '圆',
      av: 4,
      kind: '宠物 · 橘猫',
      dim: 'silent',
      note: '2021 年领养，关联疫苗记录与 9 条生活记忆。',
      orbit: {
        now: { a: -172, r: 0.86 },
        '30d': { a: -170, r: 0.82 },
        '1y': { a: -168, r: 0.72 },
        '8y': { a: -165, r: 0.62 },
      },
    },
    {
      id: 'shadow-home',
      name: '城南新居',
      short: '居',
      av: 3,
      kind: '空间 · 资产',
      dim: 'silent',
      note: '关联水电验收、橱柜定稿与搬家报价 6 个记忆块。',
      orbit: {
        now: { a: 12, r: 0.78 },
        '30d': { a: 14, r: 0.74 },
        '1y': { a: 16, r: 0.66 },
        '8y': { a: 18, r: 0.80 },
      },
    },
  ];

  const ROOMS = {
    'room-linzhou': {
      id: 'room-linzhou',
      title: '林舟',
      subtitle: '伴侣 · 本地主权加密',
      type: 'direct',
      av: 1,
      short: '舟',
      relatedBlockId: 'blk-checkup',
      autoReply: '收到啦，那我先把下周三上午的号在日历里留出来，晚上回来细聊。',
      messages: [
        { id: 'm1', sender: '林舟', me: false, time: '14:22', text: '刚从诊室出来，片子医生看了，说恢复比预期快很多。' },
        { id: 'm2', sender: '我', me: true, time: '14:25', text: '太好了！医生有没有说接下来还需要注意什么？' },
        { id: 'm3', sender: '林舟', me: false, time: '14:31', kind: 'voice', dur: '0:16', text: '他说前两周别提重物，下周三上午再来拍一次复查片，确认完全长稳就可以停药了。' },
        { id: 'm4', kind: 'tombstone', text: '林舟 撤回了一条消息' },
        { id: 'm5', sender: '林舟', me: false, time: '14:48', text: '复查结果出来了，医生说恢复得不错，下周三记得再拍个片。' },
        { id: 'm6', kind: 'block-link', blockId: 'blk-checkup', title: '陪小舟医院复查与后续安排', meta: '已生成待确认记忆草稿 · 点击查看逻辑链' },
      ],
    },
    'room-mingyuan': {
      id: 'room-mingyuan',
      title: '陈明远',
      subtitle: '研发伙伴 · 双活节点',
      type: 'direct',
      av: 0,
      short: '远',
      relatedBlockId: 'blk-dual-node',
      autoReply: '好，我这边把安装脚本版本号同步一下，等会直接在群里发测试链接。',
      messages: [
        { id: 'm1', sender: '陈明远', me: false, time: '11:40', text: '刚才把 NUC 朋友节点的 Postgres 卷和每天凌晨 03:30 的自动备份都测通了。' },
        { id: 'm2', sender: '我', me: true, time: '12:05', text: '主节点 NAS 那边完全隔离了吧？以后主节点就不清库了，当正式账本跑。' },
        { id: 'm3', sender: '陈明远', me: false, time: '13:20', text: '飞牛NAS 那套双活同步跑稳了，晚上把 v0.3.6 发出去。' },
      ],
    },
    'room-renovation': {
      id: 'room-renovation',
      title: '城南新居装修群',
      subtitle: '3 人 · 群聊（林舟、老周监理、我）',
      type: 'group',
      cluster: [
        { short: '舟', av: 1 },
        { short: '周', av: 5 },
      ],
      relatedBlockId: 'blk-renovation',
      autoReply: '老周监理：没问题，周六上午 10 点我在门口等你们，激光测距仪和图纸我都带齐。',
      messages: [
        { id: 'm1', sender: '老周监理', me: false, av: 5, short: '周', time: '10:12', text: '水电开槽刚刚复核完，强弱电交叉处都包了锡箔纸，书房多留了两根六类网线给 NAS 机柜。' },
        { id: 'm2', sender: '林舟', me: false, av: 1, short: '舟', time: '10:34', text: '橱柜台面颜色我们最后还是选了暖白石英石，和宣纸墙面更搭。' },
        { id: 'm3', sender: '我', me: true, time: '10:50', text: '太细了老周，那弱电箱走线我们周六上午 10 点一起去现场核对一遍？' },
        { id: 'm4', sender: '老周监理', me: false, av: 5, short: '周', time: '11:05', text: '可以，周六上午 10:00 现场核对弱电箱走线，顺便把封槽单签了。' },
        { id: 'm5', kind: 'block-link', blockId: 'blk-renovation', title: '城南新居水电验收与橱柜定稿', meta: '已沉淀记忆块 · 6 节点逻辑链' },
      ],
    },
    'room-tea': {
      id: 'room-tea',
      title: '周末茶叙 · 梅家坞',
      subtitle: '3 人 · 群聊（周扬、林舟、我）',
      type: 'group',
      cluster: [
        { short: '扬', av: 4 },
        { short: '舟', av: 1 },
      ],
      relatedBlockId: 'blk-tea',
      autoReply: '周扬：那下次雨停了再约一壶明前龙井！',
      messages: [
        { id: 'm1', sender: '周扬', me: false, av: 4, short: '扬', time: '昨天 15:10', text: '我在梅家坞村 142 号院子里泡好茶了，靠窗那桌风很舒服。' },
        { id: 'm2', sender: '我', me: true, time: '昨天 15:18', text: '快到村口了，带了点刚烤的核桃酥。' },
        { id: 'm3', sender: '林舟', me: false, av: 1, short: '舟', time: '昨天 16:30', text: '今天这趟太解压了，顺便把年底回老家的时间也敲定了。' },
      ],
    },
    'room-suqing': {
      id: 'room-suqing',
      title: '苏晴',
      subtitle: '产品伙伴',
      type: 'direct',
      av: 3,
      short: '晴',
      relatedBlockId: 'blk-dual-node',
      autoReply: '收到！我用手机浏览器直接点开看看手感，尤其是底部 4 个 Dock 图标的朱砂点睛。',
      messages: [
        { id: 'm1', sender: '苏晴', me: false, time: '昨天 19:15', text: '官网交互体验版发我看看，手机端直接点，不用下载就能先体验「此刻 / 关系 / 记忆 / 我的」。' },
        { id: 'm2', sender: '我', me: true, time: '昨天 19:22', text: '已经在按 1:1 移动端界面重构了，一会儿发你链接。' },
      ],
    },
    'room-family': {
      id: 'room-family',
      title: '家庭群',
      subtitle: '4 人 · 家人',
      type: 'group',
      cluster: [
        { short: '妈', av: 2 },
        { short: '舟', av: 1 },
      ],
      relatedBlockId: 'blk-checkup',
      autoReply: '妈：好嘞，那我周六一早去菜场买新鲜排骨和莲藕！',
      messages: [
        { id: 'm1', sender: '妈', me: false, av: 2, short: '妈', time: '周三 18:10', text: '周末回家吃饭，炖了排骨汤，顺便带两罐外婆腌的萝卜干回去。' },
        { id: 'm2', sender: '我', me: true, time: '周三 18:24', text: '好呀妈，周六中午核对完新房走线我们就直接过去。' },
      ],
    },
  };

  const BLOCKS = {
    'blk-checkup': {
      id: 'blk-checkup',
      title: '陪小舟医院复查与后续安排',
      stratum: 'recent',
      month: '本月',
      timeSpan: '今天 14:22 – 14:48',
      important: true,
      status: '生效中',
      summary: '复查结果恢复良好，医嘱前两周避免提重物，下周三上午再拍一次复查片确认停药。',
      participants: [
        { name: '林舟', short: '舟', av: 1 },
        { name: '我', short: '我', av: 'self' },
      ],
      spine: [
        { kind: '触发', text: '林舟复查结束走出诊室，第一时间同步医生读片反馈。', roomId: 'room-linzhou' },
        { kind: '事实', text: '医生确认恢复进度快于预期；当前阶段无需调整用药。', roomId: 'room-linzhou' },
        { kind: '推演', text: '结合周末新居现场验收行程，需要提前避免搬运重物并留出下周三上午半天。' },
        { kind: '共识', text: '下周三上午共同前往复查拍片，确认稳定后正式停药。', roomId: 'room-linzhou' },
        { kind: '执行', text: '已在「此刻」挂起待确认事项，确认后自动归档至医疗健康线索。' },
        { kind: '后续', text: '下周三复查结束后，把两次片子报告统一归入「家庭健康档案」。' },
      ],
    },
    'blk-renovation': {
      id: 'blk-renovation',
      title: '城南新居水电验收与橱柜定稿',
      stratum: 'recent',
      month: '本月',
      timeSpan: '今天 10:12 – 11:05',
      important: true,
      status: '生效中',
      summary: '水电开槽与书房双六类网线复核通过，橱柜敲定暖白石英石；周六上午 10:00 现场核对弱电箱走线。',
      participants: [
        { name: '老周监理', short: '周', av: 5 },
        { name: '林舟', short: '舟', av: 1 },
        { name: '我', short: '我', av: 'self' },
      ],
      spine: [
        { kind: '触发', text: '老周监理在装修群反馈水电开槽及书房 NAS 网线预埋完成。', roomId: 'room-renovation' },
        { kind: '事实', text: '强弱电交叉处已做锡箔屏蔽；书房预留双六类网线直通机柜位。', roomId: 'room-renovation' },
        { kind: '推演', text: '暖白石英石台面与整体宣纸白墙面色温一致，避免后期返工。' },
        { kind: '共识', text: '定稿暖白石英石橱柜方案，并在封槽前完成弱电箱现场复核。', roomId: 'room-renovation' },
        { kind: '执行', text: '周六 10:00 三方在城南新居核对弱电箱走线并签封槽单。', roomId: 'room-renovation' },
        { kind: '后续', text: '验收拍照存入「城南新居」空间资产节点，方便未来检修溯源。' },
      ],
    },
    'blk-dual-node': {
      id: 'blk-dual-node',
      title: '主节点 NAS 封账与 NUC 朋友节点隔离',
      stratum: 'recent',
      month: '本月',
      timeSpan: '今天 11:40 – 13:20',
      important: true,
      status: '生效中',
      summary: '个人 fnOS NAS 主节点进入正式生产账本不再清库；NUC 朋友节点物理隔离，每日 03:30 自动冷备至独立数据盘。',
      participants: [
        { name: '陈明远', short: '远', av: 0 },
        { name: '我', short: '我', av: 'self' },
      ],
      spine: [
        { kind: '触发', text: '完成 NUC 朋友节点 4 项硬校验并通过外网隧道联通测试。', roomId: 'room-mingyuan' },
        { kind: '事实', text: '朋友节点运行在独立端口与独立数据卷，与个人主节点无共享库。', roomId: 'room-mingyuan' },
        { kind: '推演', text: '个人历史账本一旦进入真实累积期，任何联调测试都不应触碰主库。' },
        { kind: '共识', text: 'NAS 主节点只做前后端升级、绝不清库；测试与对外体验全在隔离环境完成。', roomId: 'room-mingyuan' },
        { kind: '执行', text: '每日 03:30 定时备份任务已启用，准备发布 FNB 桌面节点 v0.3.6。' },
        { kind: '后续', text: '官网上线 1:1 手机端交互体验页，让新用户先体验再决定部署。' },
      ],
    },
    'blk-tea': {
      id: 'blk-tea',
      title: '杭州梅家坞周末茶叙',
      stratum: 'mid',
      month: '2026年11月',
      timeSpan: '昨天 15:10 – 16:30',
      important: false,
      status: '生效中',
      summary: '与周扬、林舟在梅家坞村 142 号喝茶叙旧，顺便敲定了年底回老家的行程窗口。',
      participants: [
        { name: '周扬', short: '扬', av: 4 },
        { name: '林舟', short: '舟', av: 1 },
      ],
      spine: [
        { kind: '触发', text: '周扬在群里约周末午后到梅家坞喝茶避人流。', roomId: 'room-tea' },
        { kind: '事实', text: '地点在杭州西湖区梅家坞村 142 号；三人同席两小时。', roomId: 'room-tea' },
        { kind: '共识', text: '年底腊月廿七前后错峰回老家，节后再约明前茶。' },
      ],
    },
    'blk-moving-gap': {
      id: 'blk-moving-gap',
      title: '城南搬家公司三家报价对比',
      stratum: 'long',
      month: '2026年10月',
      timeSpan: '2026-10-14',
      important: false,
      status: '已归档',
      archived: true,
      insufficientEvidence: true,
      summary: '记录了两家基础车费，但第三家书面报价单缺失且未记录楼层搬运费，系统保持诚实留白。',
      participants: [{ name: '我', short: '我', av: 'self' }],
      spine: [
        { kind: '触发', text: '整理新居入住前的搬家预算。' },
        { kind: '事实', text: '已留存 A 公司 4.2 米厢货基础报价（¥480）与 B 公司（¥520）。' },
      ],
      gapNote: '证据不足（诚实留白）：原始记录中缺少 C 公司书面报价及拆装/楼层附加费条款。FNB 拒绝补全或猜测缺失金额，待补充原件后再继续推演。',
    },
    'blk-old-note': {
      id: 'blk-old-note',
      title: '2024 秋季旧机柜清灰备忘',
      stratum: 'discarded',
      month: '2024年10月',
      timeSpan: '2024-10-08',
      important: false,
      status: '已淘汰',
      summary: '旧版家用路由器与临时测试盘清理记录，已迁入淘汰层，默认不干扰主检索。',
      participants: [{ name: '我', short: '我', av: 'self' }],
      spine: [
        { kind: '事实', text: '完成旧机柜风扇清灰并退役 2TB 临时机械盘。' },
      ],
    },
  };

  const LOOSE_MEMORIES = [
    {
      id: 'lm-voice-1',
      month: '本月',
      stratum: 'recent',
      category: 'voice',
      provenance: 'self',
      provenanceLabel: '自录',
      title: '主节点 NAS 备份策略语音备忘',
      subtitle: '私有词表纠偏：飞牛那斯 → 飞牛NAS',
      time: '今天 13:05',
      dur: '0:24',
      transcript: '把飞牛NAS的每日定时冷备任务迁到独立数据盘，主节点和朋友节点彻底物理隔离。',
    },
    {
      id: 'lm-voice-2',
      month: '本月',
      stratum: 'recent',
      category: 'voice',
      provenance: 'from_peer',
      provenanceLabel: '林舟 → 我',
      title: '复查医嘱语音转写',
      subtitle: '前两周别提重物，下周三上午再拍片',
      time: '今天 14:31',
      dur: '0:16',
      transcript: '他说前两周别提重物，下周三上午再来拍一次复查片，确认完全长稳就可以停药了。',
    },
    {
      id: 'lm-loc-1',
      month: '2026年11月',
      stratum: 'mid',
      category: 'location',
      title: '梅家坞村 142 号 · 茶室定位',
      subtitle: '杭州西湖区 · 30.2148° N, 120.0972° E',
      time: '昨天 15:12',
    },
    {
      id: 'lm-text-1',
      month: '本月',
      stratum: 'recent',
      category: 'text',
      title: '书房机柜线序草记',
      subtitle: '1 口主路由 · 2 口 fnOS NAS · 3 口备用千兆口',
      time: '周四 21:14',
    },
    {
      id: 'lm-file-1',
      month: '2026年11月',
      stratum: 'mid',
      category: 'file',
      title: '城南新居_水电定位图_v3.pdf',
      subtitle: 'PDF · 4.2 MB · 关联城南新居',
      time: '11月24日',
    },
  ];

  const FOLDED_CHITCHAT = [
    { id: 'cc-1', title: '“好嘞，马上到”', sub: '我 → 林舟 · 2s', time: '今天 12:01' },
    { id: 'cc-2', title: '“嗯嗯收到”', sub: '陈明远 → 我 · 1.5s', time: '昨天 20:44' },
    { id: 'cc-3', title: '“楼下见”', sub: '周扬 → 我 · 1.8s', time: '昨天 15:08' },
  ];

  const INITIAL_STATE = {
    themeMode: 'day', // 'system' | 'day' | 'night'
    activeTab: 'flow', // 'flow' | 'node' | 'block' | 'settings'
    composerOpen: false,
    composerText: '',
    pendingDraft: {
      id: 'draft-checkup',
      title: '陪小舟医院复查与后续安排',
      meta: '林舟 · 刚刚从 5 条对话自动提炼',
      blockId: 'blk-checkup',
    },
    inlinePendingConfirmed: false,
    trailExpanded: false,
    playingVoiceId: null,
    sunkTileIds: [],
    userNotes: [],
    // Node tab state
    nodeView: 'field', // 'field' | 'list'
    nodeTimeScale: 'now', // 'now' | '30d' | '1y' | '8y'
    nodeDim: 'all', // 'all' | 'close' | 'work' | 'silent'
    selectedNodeId: 'linzhou',
    mentionOpen: false,
    dirSearch: '',
    dirScope: 'all', // 'all' | 'person' | 'group' | 'thing'
    // Memory tab state
    memStratum: 'recent', // 'recent' | 'mid' | 'long' | 'archived' | 'discarded'
    memMedia: 'all', // 'all' | 'voice' | 'location' | 'text' | 'file'
    memVoiceProv: 'all', // 'all' | 'self' | 'from_peer'
    memImportantOnly: false,
    memSearchOpen: false,
    memQuery: '',
    memLooseExpanded: {},
    memChitchatOpen: false,
    // Settings interactive state
    aiMode: 'hybrid', // 'local' | 'hybrid' | 'cloud'
    lexicon: ['飞牛NAS', '符尧', '梅家坞', '弱电箱', '三兔共耳'],
    // Navigation stack
    subpages: [],
  };

  const state = structuredClone(INITIAL_STATE);
  let toastTimer = null;
  let voiceTimer = null;

  /* ========================================================================
   * 2. DOM Helpers & Theme Engine
   * ======================================================================== */

  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (s) => String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  function applyTheme(mode) {
    state.themeMode = mode;
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const resolved = mode === 'system' ? (prefersDark ? 'night' : 'day') : mode;
    document.documentElement.setAttribute('data-theme', resolved);
    const meta = $('#meta-theme-color');
    if (meta) meta.setAttribute('content', resolved === 'night' ? '#111110' : '#F7F7F5');
    const lbl = $('#desktop-theme-label');
    if (lbl) lbl.textContent = resolved === 'night' ? '砚台黑' : '宣纸白';
  }

  function showToast(text, undoFn = null) {
    const host = $('#toast-host');
    if (!host) return;
    clearTimeout(toastTimer);
    host.innerHTML = `
      <div class="toast">
        <span>${esc(text)}</span>
        ${undoFn ? '<button type="button" class="toast-undo" id="toast-undo-btn">撤销</button>' : ''}
      </div>
    `;
    if (undoFn) {
      $('#toast-undo-btn')?.addEventListener('click', () => {
        clearTimeout(toastTimer);
        host.innerHTML = '';
        undoFn();
      });
    }
    toastTimer = setTimeout(() => {
      host.innerHTML = '';
    }, 3200);
  }

  function openSheet(html, bindFn) {
    const backdrop = $('#sheet-backdrop');
    const panel = $('#sheet-panel');
    panel.innerHTML = html;
    backdrop.hidden = false;
    bindFn?.(panel);
  }

  function closeSheet() {
    $('#sheet-backdrop').hidden = true;
    $('#sheet-panel').innerHTML = '';
  }

  function pushSubpage(page) {
    state.subpages.push(page);
    renderSubpages();
  }

  function popSubpage() {
    state.subpages.pop();
    renderSubpages();
  }

  function avatarHtml(short, av, size = 'md') {
    const cls = av === 'self' ? 'self' : `av-${av}`;
    return `<span class="avatar ${size} ${cls}">${esc(short)}</span>`;
  }

  function clusterHtml(items, size = 'sm') {
    return `<span class="avatar-cluster">${items.map((i) => avatarHtml(i.short, i.av, size)).join('')}</span>`;
  }

  function toggleVoicePlay(voiceId) {
    clearTimeout(voiceTimer);
    if (state.playingVoiceId === voiceId) {
      state.playingVoiceId = null;
      renderAll();
      return;
    }
    state.playingVoiceId = voiceId;
    renderAll();
    voiceTimer = setTimeout(() => {
      state.playingVoiceId = null;
      renderAll();
    }, 4500);
  }

  /* ========================================================================
   * 3. Tab 1 — 此刻 (MomentHome + OverviewComposer + Tiles)
   * ======================================================================== */

  function renderFlowTab() {
    const sunk = new Set(state.sunkTileIds);
    const searchQ = state.composerText.trim();
    const isShortSearch = state.composerOpen && searchQ.length > 0 && searchQ.length <= 10;

    let searchOverlayHtml = '';
    if (isShortSearch) {
      const qLower = searchQ.toLowerCase();
      const hits = [];
      PEOPLE.forEach((p) => {
        if (p.name.toLowerCase().includes(qLower) || p.role.includes(searchQ)) {
          hits.push({ tag: '人物', title: p.name, sub: p.role, action: `room:${p.roomId}` });
        }
      });
      Object.values(ROOMS).forEach((r) => {
        if (r.title.toLowerCase().includes(qLower) && !hits.some((h) => h.action === `room:${r.id}`)) {
          hits.push({ tag: '对话', title: r.title, sub: r.subtitle, action: `room:${r.id}` });
        }
      });
      Object.values(BLOCKS).forEach((b) => {
        if (b.title.toLowerCase().includes(qLower) || b.summary.toLowerCase().includes(qLower)) {
          hits.push({ tag: '记忆', title: b.title, sub: b.timeSpan, action: `block:${b.id}` });
        }
      });
      searchOverlayHtml = `
        <div class="search-overlay">
          <div class="search-hint">${hits.length ? `找到 ${hits.length} 条相关锚点（按回车直接记为新动态）` : '未命中旧记忆 · 按回车或点 ↑ 记为此刻'}</div>
          ${hits.slice(0, 5).map((h) => `
            <button type="button" class="search-hit" data-search-hit="${esc(h.action)}">
              <span class="search-hit-tag">${esc(h.tag)}</span>
              <div class="leaf-body">
                <div class="leaf-title">${esc(h.title)}</div>
                <div class="leaf-sub">${esc(h.sub)}</div>
              </div>
            </button>
          `).join('')}
        </div>
      `;
    }

    const headerHtml = state.composerOpen
      ? `
        <div class="composer-expanded-wrap">
          <div class="composer-bar">
            <button type="button" class="icon-btn" id="composer-close" aria-label="收起输入框">✕</button>
            <input type="text" class="composer-input" id="composer-input" value="${esc(state.composerText)}" placeholder="搜索或输入，记录此刻…" autocomplete="off" />
            <button type="button" class="composer-send ${searchQ ? 'accent' : ''}" id="composer-submit" aria-label="${searchQ ? '记录此刻' : '语音记录'}">
              ${searchQ ? '↑' : '🎙'}
            </button>
          </div>
          ${searchOverlayHtml}
        </div>
      `
      : `
        <header class="page-header">
          <h1 class="page-title">此刻</h1>
          <button type="button" class="composer-pill-compact" id="composer-open">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
            <span>记忆和搜索</span>
          </button>
        </header>
      `;

    const draftHtml = state.pendingDraft
      ? `
        <div class="draft-unit" data-open-block="${esc(state.pendingDraft.blockId)}">
          <div class="draft-unit-body">
            <div class="draft-unit-kicker"><span class="status-dot accent"></span>待确认记忆草稿</div>
            <div class="draft-unit-title">${esc(state.pendingDraft.title)}</div>
            <div class="draft-unit-meta">${esc(state.pendingDraft.meta)}</div>
          </div>
          <div class="draft-unit-actions">
            <button type="button" class="pill-btn ghost" data-draft-edit>改</button>
            <button type="button" class="pill-btn primary" data-draft-confirm>存入记忆</button>
          </div>
        </div>
      `
      : '';

    const userNotesHtml = state.userNotes.map((n) => `
      <div class="tile-card">
        <div class="tile-head">
          <div class="tile-head-left">
            ${avatarHtml('我', 'self', 'sm')}
            <div class="tile-title-block">
              <div class="tile-name">此刻随记</div>
            </div>
          </div>
          <div class="tile-meta-right"><span>刚刚</span></div>
        </div>
        <div class="tile-body clamp-3">${esc(n.text)}</div>
      </div>
    `).join('');

    const pair1Visible = !sunk.has('tile-linzhou') || !sunk.has('tile-mingyuan');
    const pair1Html = pair1Visible ? `
      <div class="pair-row">
        ${!sunk.has('tile-linzhou') ? `
          <div class="tile-card" data-open-room="room-linzhou" data-tile-id="tile-linzhou">
            <div class="tile-head">
              <div class="tile-head-left">
                ${avatarHtml('舟', 1, 'sm')}
                <div class="tile-title-block"><div class="tile-name">林舟</div></div>
              </div>
              <div class="tile-meta-right">
                <span>14:48</span>
                <button type="button" class="tile-more-btn" data-gov="tile-linzhou" data-gov-title="林舟">···</button>
              </div>
            </div>
            <div class="tile-body">复查结果出来了，医生说恢复得不错，下周三记得再拍个片。</div>
          </div>
        ` : ''}
        ${!sunk.has('tile-mingyuan') ? `
          <div class="tile-card" data-open-room="room-mingyuan" data-tile-id="tile-mingyuan">
            <div class="tile-head">
              <div class="tile-head-left">
                ${avatarHtml('远', 0, 'sm')}
                <div class="tile-title-block"><div class="tile-name">陈明远</div></div>
              </div>
              <div class="tile-meta-right">
                <span>13:20</span>
                <button type="button" class="tile-more-btn" data-gov="tile-mingyuan" data-gov-title="陈明远">···</button>
              </div>
            </div>
            <div class="tile-body">飞牛NAS 那套双活同步跑稳了，晚上把 v0.3.6 发出去。</div>
          </div>
        ` : ''}
      </div>
    ` : '';

    const renoHtml = !sunk.has('tile-renovation') ? `
      <div class="tile-card important" data-open-room="room-renovation" data-tile-id="tile-renovation">
        <div class="tile-head">
          <div class="tile-head-left">
            ${clusterHtml([{ short: '舟', av: 1 }, { short: '周', av: 5 }], 'sm')}
            <div class="tile-title-block">
              <div class="tile-name">城南新居装修群</div>
              <div class="tile-ai-title">AI 整理 · 水电验收与橱柜定稿</div>
            </div>
          </div>
          <div class="tile-meta-right">
            <span>5条 · 11:05 ›</span>
            <button type="button" class="tile-more-btn" data-gov="tile-renovation" data-gov-title="城南新居装修群">···</button>
          </div>
        </div>
        <div class="tile-body">老周监理：可以，周六上午 10:00 现场核对弱电箱走线，顺便把封槽单签了。</div>
        ${!state.inlinePendingConfirmed ? `
          <div class="tile-inline-pending">
            <div class="tile-inline-pending-text">
              <span class="status-dot accent"></span>
              <span>待确认：周六 10:00 核对弱电箱走线</span>
            </div>
            <button type="button" class="pill-btn primary" data-confirm-inline>确认</button>
          </div>
        ` : ''}
        <div>
          <button type="button" class="trail-toggle" data-toggle-trail>
            ${state.trailExpanded ? '收起关联线索 ⌃' : '展开 2 条跨对话关联线索 ⌄'}
          </button>
          ${state.trailExpanded ? `
            <div class="trail-list">
              <div class="trail-item"><strong>林舟：</strong>橱柜台面颜色最后选了暖白石英石，和宣纸墙面更搭。</div>
              <div class="trail-item"><strong>我（随记）：</strong>书房机柜线序草记 — 2 口留给 fnOS 主节点 NAS。</div>
            </div>
          ` : ''}
        </div>
      </div>
    ` : '';

    const isVoicePlaying = state.playingVoiceId === 'flow-voice-1';
    const voiceHtml = !sunk.has('tile-voice') ? `
      <div class="tile-card" data-tile-id="tile-voice">
        <div class="tile-head">
          <div class="tile-head-left">
            ${avatarHtml('我', 'self', 'sm')}
            <div class="tile-title-block">
              <div class="tile-name">自录语音 · 主节点隔离</div>
            </div>
          </div>
          <div class="tile-meta-right">
            <span>13:05</span>
            <button type="button" class="tile-more-btn" data-gov="tile-voice" data-gov-title="自录语音">···</button>
          </div>
        </div>
        <div class="voice-strip ${isVoicePlaying ? 'playing' : ''}">
          <button type="button" class="voice-play-btn" data-play-voice="flow-voice-1" aria-label="播放语音">
            ${isVoicePlaying ? '❚❚' : '▶'}
          </button>
          <div class="voice-waves">
            ${[35, 70, 52, 90, 60, 45, 85, 95, 50, 72, 40, 82, 65, 55, 88, 48, 62, 38].map((h, i) => `<span style="height:${h}%;animation-delay:${(i % 5) * 0.12}s"></span>`).join('')}
          </div>
          <span class="voice-dur">0:24</span>
        </div>
        <div class="tile-body clamp-3">「把飞牛NAS的每日定时冷备任务迁到独立数据盘，主节点和朋友节点彻底物理隔离。」</div>
        <span class="lexicon-badge">✓ 私有词表纠偏：飞牛那斯 → 飞牛NAS</span>
      </div>
    ` : '';

    const locHtml = !sunk.has('tile-tea') ? `
      <div class="tile-card" data-open-room="room-tea" data-tile-id="tile-tea">
        <div class="tile-head">
          <div class="tile-head-left">
            ${clusterHtml([{ short: '扬', av: 4 }, { short: '舟', av: 1 }], 'sm')}
            <div class="tile-title-block">
              <div class="tile-name">周末茶叙 · 梅家坞</div>
            </div>
          </div>
          <div class="tile-meta-right">
            <span>昨天 16:30 ›</span>
            <button type="button" class="tile-more-btn" data-gov="tile-tea" data-gov-title="周末茶叙 · 梅家坞">···</button>
          </div>
        </div>
        <div class="location-card">
          <div class="location-map-thumb">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg>
          </div>
          <div class="leaf-body">
            <div class="location-name">杭州西湖区 · 梅家坞村 142 号</div>
            <div class="location-addr">30.2148° N, 120.0972° E · 已关联茶叙记忆块</div>
          </div>
        </div>
      </div>
    ` : '';

    const pair2Visible = !sunk.has('tile-suqing') || !sunk.has('tile-family');
    const pair2Html = pair2Visible ? `
      <div class="pair-row">
        ${!sunk.has('tile-suqing') ? `
          <div class="tile-card" data-open-room="room-suqing" data-tile-id="tile-suqing">
            <div class="tile-head">
              <div class="tile-head-left">
                ${avatarHtml('晴', 3, 'sm')}
                <div class="tile-title-block"><div class="tile-name">苏晴</div></div>
              </div>
              <div class="tile-meta-right"><span>昨天</span></div>
            </div>
            <div class="tile-body">官网交互体验版发我看看，手机端直接点。</div>
          </div>
        ` : ''}
        ${!sunk.has('tile-family') ? `
          <div class="tile-card" data-open-room="room-family" data-tile-id="tile-family">
            <div class="tile-head">
              <div class="tile-head-left">
                ${clusterHtml([{ short: '妈', av: 2 }, { short: '舟', av: 1 }], 'sm')}
                <div class="tile-title-block"><div class="tile-name">家庭群</div></div>
              </div>
              <div class="tile-meta-right"><span>周三</span></div>
            </div>
            <div class="tile-body">妈：周末回家吃饭，炖了排骨汤。</div>
          </div>
        ` : ''}
      </div>
    ` : '';

    const viewport = $('#tab-viewport');
    viewport.innerHTML = `
      ${headerHtml}
      <div class="scroll-body">
        ${draftHtml}
        <div class="moment-stream">
          ${userNotesHtml}
          ${pair1Html}
          ${renoHtml}
          ${voiceHtml}
          ${locHtml}
          ${pair2Html}
        </div>
        <button type="button" class="stream-exit" id="jump-to-memory">
          <span>近期已沉入记忆 18 条</span>
          <span>›</span>
        </button>
        <div class="copresent-wrap">
          <div class="copresent-label">近期同频 · 轻点打个招呼</div>
          <div class="copresent-row">
            ${PEOPLE.map((p) => `
              <button type="button" class="copresent-item" data-greet="${esc(p.id)}">
                ${avatarHtml(p.short, p.av, 'lg')}
                <span>${esc(p.name)}</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    // Bind events
    $('#composer-open')?.addEventListener('click', () => {
      state.composerOpen = true;
      renderFlowTab();
      $('#composer-input')?.focus();
    });
    $('#composer-close')?.addEventListener('click', () => {
      state.composerOpen = false;
      state.composerText = '';
      renderFlowTab();
    });
    let composing = false;
    const composerInput = $('#composer-input');
    const syncComposerInput = (e) => {
      state.composerText = e.target.value;
      if (composing || e.isComposing) return;
      const pos = e.target.selectionStart;
      renderFlowTab();
      const inp = $('#composer-input');
      if (inp) {
        inp.focus();
        inp.setSelectionRange(pos, pos);
      }
    };
    composerInput?.addEventListener('compositionstart', () => { composing = true; });
    composerInput?.addEventListener('compositionend', (e) => {
      composing = false;
      syncComposerInput(e);
    });
    composerInput?.addEventListener('input', syncComposerInput);
    const submitComposer = () => {
      const txt = state.composerText.trim();
      if (!txt) {
        showToast('演示模式：可输入任意文字直接体验记录或搜索');
        return;
      }
      state.userNotes.unshift({ id: `note-${Date.now()}`, text: txt });
      state.composerText = '';
      state.composerOpen = false;
      renderFlowTab();
      showToast('已记入「此刻」，将在合适时机沉淀为记忆');
    };
    composerInput?.addEventListener('keydown', (e) => {
      if (e.isComposing || composing) return;
      if (e.key === 'Enter') submitComposer();
    });
    $('#composer-submit')?.addEventListener('click', submitComposer);

    viewport.querySelectorAll('[data-search-hit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [kind, id] = btn.dataset.searchHit.split(':');
        state.composerOpen = false;
        state.composerText = '';
        renderFlowTab();
        if (kind === 'room') pushSubpage({ type: 'room', id });
        if (kind === 'block') pushSubpage({ type: 'block', id });
      });
    });

    viewport.querySelector('[data-draft-confirm]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const old = state.pendingDraft;
      state.pendingDraft = null;
      renderFlowTab();
      showToast('已存入记忆 · 可在「记忆」中随时复刻', () => {
        state.pendingDraft = old;
        renderFlowTab();
      });
    });
    viewport.querySelector('[data-draft-edit]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      pushSubpage({ type: 'block', id: state.pendingDraft.blockId });
    });
    viewport.querySelector('[data-open-block]')?.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      pushSubpage({ type: 'block', id: e.currentTarget.dataset.openBlock });
    });

    viewport.querySelector('[data-confirm-inline]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      state.inlinePendingConfirmed = true;
      renderFlowTab();
      showToast('已确认：周六 10:00 核对弱电箱走线');
    });

    viewport.querySelector('[data-toggle-trail]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      state.trailExpanded = !state.trailExpanded;
      renderFlowTab();
    });

    viewport.querySelectorAll('[data-play-voice]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleVoicePlay(btn.dataset.playVoice);
      });
    });

    viewport.querySelectorAll('[data-gov]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const tileId = btn.dataset.gov;
        const title = btn.dataset.govTitle;
        openSheet(`
          <div class="sheet-title">治理「${esc(title)}」</div>
          <button type="button" class="sheet-action" data-gov-act="snooze-tonight">稍后再浮 <span>今晚 20:00</span></button>
          <button type="button" class="sheet-action" data-gov-act="snooze-tomorrow">稍后再浮 <span>明天 09:00</span></button>
          <button type="button" class="sheet-action danger" data-gov-act="sink">略过（沉底）<span>保留在记忆中</span></button>
          <button type="button" class="sheet-action" data-gov-act="cancel">取消</button>
        `, (panel) => {
          panel.querySelectorAll('[data-gov-act]').forEach((actBtn) => {
            actBtn.addEventListener('click', () => {
              const act = actBtn.dataset.govAct;
              closeSheet();
              if (act === 'cancel') return;
              state.sunkTileIds.push(tileId);
              renderFlowTab();
              const msg = act === 'sink' ? `已将「${title}」沉底` : `已设为稍后再浮`;
              showToast(msg, () => {
                state.sunkTileIds = state.sunkTileIds.filter((x) => x !== tileId);
                renderFlowTab();
              });
            });
          });
        });
      });
    });

    viewport.querySelectorAll('[data-open-room]').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        pushSubpage({ type: 'room', id: card.dataset.openRoom });
      });
    });

    $('#jump-to-memory')?.addEventListener('click', () => switchTab('block'));

    viewport.querySelectorAll('[data-greet]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const person = PEOPLE.find((p) => p.id === btn.dataset.greet);
        if (!person) return;
        openSheet(`
          <div class="sheet-title">和 ${esc(person.name)} 打个招呼</div>
          <button type="button" class="sheet-action" data-greet-send="最近忙不忙，有空喝杯茶？">最近忙不忙，有空喝杯茶？ <span>发送 ›</span></button>
          <button type="button" class="sheet-action" data-greet-send="刚想起之前聊的那件事，进展如何？">刚想起之前聊的那件事，进展如何？ <span>发送 ›</span></button>
          <button type="button" class="sheet-action" data-greet-open>直接进入对话 <span>›</span></button>
          <button type="button" class="sheet-action" data-greet-cancel>取消</button>
        `, (panel) => {
          panel.querySelectorAll('[data-greet-send]').forEach((b) => {
            b.addEventListener('click', () => {
              const text = b.dataset.greetSend;
              const room = ROOMS[person.roomId];
              room.messages.push({ id: `m-${Date.now()}`, sender: '我', me: true, time: '刚刚', text });
              closeSheet();
              pushSubpage({ type: 'room', id: person.roomId });
              showToast(`已向 ${person.name} 发出问候`);
            });
          });
          panel.querySelector('[data-greet-open]')?.addEventListener('click', () => {
            closeSheet();
            pushSubpage({ type: 'room', id: person.roomId });
          });
          panel.querySelector('[data-greet-cancel]')?.addEventListener('click', closeSheet);
        });
      });
    });
  }

  /* ========================================================================
   * 4. Tab 2 — 关系 (NodePanel — Concentric Gravity Field + Directory)
   * ======================================================================== */

  function renderNodeTab() {
    const viewport = $('#tab-viewport');
    const allNodes = [
      ...PEOPLE.map((p) => ({ ...p, isShadow: false })),
      ...SHADOW_ENTITIES.map((s) => ({ ...s, isShadow: true })),
    ];

    const visibleNodes = allNodes.filter((n) => {
      if (state.nodeDim === 'all') return true;
      return n.dim === state.nodeDim;
    });

    const selected = allNodes.find((n) => n.id === state.selectedNodeId) || PEOPLE[0];

    const fieldHtml = `
      <div class="chip-band">
        ${[
          ['all', '全部'],
          ['close', '亲近'],
          ['work', '协作'],
          ['silent', '静默与提及'],
        ].map(([k, lbl]) => `
          <button type="button" class="filter-pill ${state.nodeDim === k ? 'active' : ''}" data-dim="${k}">${lbl}</button>
        `).join('')}
      </div>

      <div class="gravity-stage" id="gravity-stage">
        <div class="gravity-ring r1"></div>
        <div class="gravity-ring r2"></div>
        <div class="gravity-ring r3"></div>
        <button type="button" class="gravity-center" id="open-self-node">我</button>
        ${visibleNodes.map((n) => {
          const pos = n.orbit[state.nodeTimeScale] || n.orbit.now;
          const rad = (pos.a * Math.PI) / 180;
          const x = 50 + Math.cos(rad) * pos.r * 44;
          const y = 50 + Math.sin(rad) * pos.r * 44;
          return `
            <button type="button" class="gravity-node ${n.isShadow ? 'shadow' : ''} ${selected.id === n.id ? 'selected' : ''}"
              style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%"
              data-select-node="${esc(n.id)}">
              ${avatarHtml(n.short, n.av, 'md')}
              <span class="gravity-node-label">${esc(n.name)}</span>
            </button>
          `;
        }).join('')}
      </div>

      <div class="time-slider" role="group" aria-label="关系时间尺度">
        ${[
          ['now', '当下'],
          ['30d', '30 天'],
          ['1y', '1 年'],
          ['8y', '8 年'],
        ].map(([k, lbl]) => `
          <button type="button" class="${state.nodeTimeScale === k ? 'active' : ''}" data-time-scale="${k}">${lbl}</button>
        `).join('')}
      </div>

      <div class="gravity-preview">
        <div class="tile-head-left">
          ${avatarHtml(selected.short, selected.av, 'md')}
          <div class="leaf-body">
            <div class="leaf-title">${esc(selected.name)} · <span style="font-weight:500;color:var(--muted)">${esc(selected.role || selected.kind)}</span></div>
            <div class="leaf-sub">${esc(selected.bio || selected.note)}</div>
          </div>
        </div>
        ${!selected.isShadow ? `
          <button type="button" class="pill-btn primary" data-node-chat="${esc(selected.roomId)}">对话</button>
        ` : `
          <span class="search-hit-tag">L3 影子实体</span>
        `}
      </div>

      <button type="button" class="loose-strip" id="toggle-mentions">
        <span>静默与提及（L3 影子实体 · ${SHADOW_ENTITIES.length} 个）</span>
        <span>${state.mentionOpen ? '⌄' : '›'}</span>
      </button>
      ${state.mentionOpen ? `
        <div class="leaf-group" style="margin-top:8px">
          ${SHADOW_ENTITIES.map((s) => `
            <button type="button" class="leaf-row" data-select-node="${esc(s.id)}">
              ${avatarHtml(s.short, s.av, 'md')}
              <div class="leaf-body">
                <div class="leaf-title-row">
                  <span class="leaf-title">${esc(s.name)}</span>
                  <span class="leaf-time">${esc(s.kind)}</span>
                </div>
                <div class="leaf-sub">${esc(s.note)}</div>
              </div>
            </button>
          `).join('')}
        </div>
      ` : ''}
    `;

    const dirItems = [
      ...PEOPLE.map((p) => ({ kind: 'person', id: p.id, title: p.name, sub: `${p.role} · 关联 ${p.blocksCount} 个记忆块`, time: p.lastTime, short: p.short, av: p.av, roomId: p.roomId })),
      ...Object.values(ROOMS).filter((r) => r.type === 'group').map((g) => ({ kind: 'group', id: g.id, title: g.title, sub: g.subtitle, time: '近期', cluster: g.cluster, roomId: g.id })),
      ...SHADOW_ENTITIES.map((s) => ({ kind: 'thing', id: s.id, title: s.name, sub: s.note, time: s.kind, short: s.short, av: s.av })),
    ].filter((it) => {
      if (state.dirScope !== 'all' && it.kind !== state.dirScope) return false;
      if (state.dirSearch.trim()) {
        const q = state.dirSearch.trim().toLowerCase();
        return it.title.toLowerCase().includes(q) || it.sub.toLowerCase().includes(q);
      }
      return true;
    });

    const listHtml = `
      <div class="composer-bar" style="border-color:var(--hairline);box-shadow:none;margin-bottom:8px">
        <span style="color:var(--faint);padding-left:4px">⌕</span>
        <input type="text" class="composer-input" id="dir-search" value="${esc(state.dirSearch)}" placeholder="搜索人物、群聊与提及事物" />
      </div>
      <div class="chip-band">
        ${[
          ['all', '全部'],
          ['person', '人物'],
          ['group', '群聊'],
          ['thing', '事物与提及'],
        ].map(([k, lbl]) => `
          <button type="button" class="filter-pill ${state.dirScope === k ? 'active' : ''}" data-dir-scope="${k}">${lbl}</button>
        `).join('')}
      </div>
      <div class="leaf-group" style="margin-top:6px">
        ${dirItems.map((it) => `
          <button type="button" class="leaf-row" ${it.roomId ? `data-node-chat="${esc(it.roomId)}"` : `data-shadow-toast="${esc(it.title)}"`}>
            ${it.cluster ? clusterHtml(it.cluster, 'sm') : avatarHtml(it.short, it.av, 'md')}
            <div class="leaf-body">
              <div class="leaf-title-row">
                <span class="leaf-title">${esc(it.title)}</span>
                <span class="leaf-time">${esc(it.time)}</span>
              </div>
              <div class="leaf-sub">${esc(it.sub)}</div>
            </div>
            <span class="leaf-chev">›</span>
          </button>
        `).join('')}
      </div>
    `;

    viewport.innerHTML = `
      <header class="page-header">
        <h1 class="page-title">关系</h1>
        <div class="header-right">
          <div class="seg-control">
            <button type="button" class="seg-btn ${state.nodeView === 'field' ? 'active' : ''}" data-node-view="field">坐标</button>
            <button type="button" class="seg-btn ${state.nodeView === 'list' ? 'active' : ''}" data-node-view="list">列表</button>
          </div>
          <button type="button" id="header-self-btn" aria-label="我的关系画像">${avatarHtml('我', 'self', 'md')}</button>
        </div>
      </header>
      <div class="scroll-body">
        ${state.nodeView === 'field' ? fieldHtml : listHtml}
      </div>
    `;

    viewport.querySelectorAll('[data-node-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.nodeView = btn.dataset.nodeView;
        renderNodeTab();
      });
    });
    viewport.querySelectorAll('[data-dim]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.nodeDim = btn.dataset.dim;
        renderNodeTab();
      });
    });
    viewport.querySelectorAll('[data-time-scale]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.nodeTimeScale = btn.dataset.timeScale;
        renderNodeTab();
      });
    });
    viewport.querySelectorAll('[data-select-node]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedNodeId = btn.dataset.selectNode;
        renderNodeTab();
      });
    });
    viewport.querySelectorAll('[data-node-chat]').forEach((btn) => {
      btn.addEventListener('click', () => pushSubpage({ type: 'room', id: btn.dataset.nodeChat }));
    });
    viewport.querySelectorAll('[data-shadow-toast]').forEach((btn) => {
      btn.addEventListener('click', () => showToast(`「${btn.dataset.shadowToast}」为记忆中自动浮现的 L3 影子实体`));
    });
    $('#toggle-mentions')?.addEventListener('click', () => {
      state.mentionOpen = !state.mentionOpen;
      renderNodeTab();
    });
    let dirComposing = false;
    const dirInput = $('#dir-search');
    const syncDirInput = (e) => {
      state.dirSearch = e.target.value;
      if (dirComposing || e.isComposing) return;
      const pos = e.target.selectionStart;
      renderNodeTab();
      const inp = $('#dir-search');
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    };
    dirInput?.addEventListener('compositionstart', () => { dirComposing = true; });
    dirInput?.addEventListener('compositionend', (e) => {
      dirComposing = false;
      syncDirInput(e);
    });
    dirInput?.addEventListener('input', syncDirInput);
    viewport.querySelectorAll('[data-dir-scope]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.dirScope = btn.dataset.dirScope;
        renderNodeTab();
      });
    });
    const openSelf = () => pushSubpage({ type: 'self-node' });
    $('#open-self-node')?.addEventListener('click', openSelf);
    $('#header-self-btn')?.addEventListener('click', openSelf);
  }

  /* ========================================================================
   * 5. Tab 3 — 记忆 (BlockPanel — Strata + Media + Provenance + Chitchat)
   * ======================================================================== */

  function renderBlockTab() {
    const viewport = $('#tab-viewport');
    const q = state.memQuery.trim().toLowerCase();

    const blocks = Object.values(BLOCKS).filter((b) => {
      if (state.memImportantOnly && !b.important) return false;
      if (q) {
        return b.title.toLowerCase().includes(q) || b.summary.toLowerCase().includes(q);
      }
      if (state.memStratum === 'archived') return Boolean(b.archived);
      if (state.memStratum === 'discarded') return b.stratum === 'discarded';
      return b.stratum === state.memStratum;
    });

    const loose = LOOSE_MEMORIES.filter((m) => {
      if (state.memMedia !== 'all' && m.category !== state.memMedia) return false;
      if (state.memMedia === 'voice' && state.memVoiceProv !== 'all' && m.provenance !== state.memVoiceProv) return false;
      if (q) return m.title.toLowerCase().includes(q) || (m.subtitle || '').toLowerCase().includes(q);
      if (state.memStratum === 'discarded' || state.memStratum === 'archived') return false;
      return state.memMedia !== 'all' ? true : m.stratum === state.memStratum;
    });

    const headerHtml = state.memSearchOpen
      ? `
        <div class="composer-expanded-wrap" style="padding-bottom:4px">
          <div class="composer-bar" style="border-color:var(--hairline);box-shadow:none">
            <span style="color:var(--faint);padding-left:4px">⌕</span>
            <input type="text" class="composer-input" id="mem-search-input" value="${esc(state.memQuery)}" placeholder="搜索记忆、事件与地点" />
            <button type="button" style="font-size:13px;font-weight:600;color:var(--accent);padding:0 8px" id="mem-search-cancel">取消</button>
          </div>
        </div>
      `
      : `
        <header class="page-header">
          <h1 class="page-title">记忆</h1>
          <div class="header-right">
            <button type="button" class="toggle-wrap" id="mem-important-toggle" aria-pressed="${state.memImportantOnly}">
              <span class="toggle-label ${state.memImportantOnly ? 'active' : ''}">仅重要</span>
              <span class="toggle-switch ${state.memImportantOnly ? 'on' : ''}"></span>
            </button>
            <button type="button" class="icon-btn" id="mem-search-open" aria-label="搜索记忆">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
            </button>
          </div>
        </header>
      `;

    const strataHtml = !state.memSearchOpen ? `
      <div class="strata-band" role="tablist" aria-label="记忆地层">
        ${[
          ['recent', '近期'],
          ['mid', '中期'],
          ['long', '长期'],
        ].map(([k, lbl]) => `
          <button type="button" class="stratum-chip ${state.memStratum === k ? 'active' : ''}" data-stratum="${k}">${lbl}</button>
        `).join('')}
        <div class="stratum-divider"></div>
        <button type="button" class="stratum-chip archived ${state.memStratum === 'archived' ? 'active' : ''}" data-stratum="archived">存档</button>
        <button type="button" class="stratum-chip ${state.memStratum === 'discarded' ? 'active' : ''}" data-stratum="discarded">淘汰</button>
      </div>
    ` : '';

    const mediaHtml = `
      <div class="chip-band" style="padding:0 16px 6px;flex-shrink:0">
        ${[
          ['all', '全部'],
          ['voice', '语音'],
          ['location', '位置'],
          ['text', '文字'],
          ['file', '文件'],
        ].map(([k, lbl]) => `
          <button type="button" class="filter-pill ${state.memMedia === k ? 'active' : ''}" data-media="${k}">${lbl}</button>
        `).join('')}
      </div>
    `;

    const voiceProvHtml = state.memMedia === 'voice' ? `
      <div style="padding:0 16px 6px;flex-shrink:0">
        <div class="time-slider" style="grid-template-columns:repeat(3,1fr);margin-bottom:0">
          ${[
            ['all', '全部来源'],
            ['self', '自录'],
            ['from_peer', 'TA → 我'],
          ].map(([k, lbl]) => `
            <button type="button" class="${state.memVoiceProv === k ? 'active' : ''}" data-vprov="${k}">${lbl}</button>
          `).join('')}
        </div>
      </div>
    ` : '';

    const showBlocks = state.memMedia === 'all';

    viewport.innerHTML = `
      ${headerHtml}
      ${strataHtml}
      ${mediaHtml}
      ${voiceProvHtml}
      <div class="scroll-body">
        ${showBlocks && blocks.length ? `
          <div class="month-heading">${esc(blocks[0].month)}</div>
          <div class="moment-stream">
            ${blocks.map((b) => `
              <button type="button" class="tile-card ${b.important ? 'important' : ''}" data-open-block="${esc(b.id)}">
                <div class="tile-head">
                  <div class="tile-head-left">
                    <div class="tile-title-block">
                      <div class="tile-name">${esc(b.title)}</div>
                      <div class="leaf-sub">${esc(b.timeSpan)} · ${esc(b.status)}${b.insufficientEvidence ? ' · 诚实留白' : ''}</div>
                    </div>
                  </div>
                  <span class="leaf-chev">›</span>
                </div>
                <div class="tile-body clamp-3">${esc(b.summary)}</div>
              </button>
            `).join('')}
          </div>
        ` : ''}

        ${loose.length ? `
          ${state.memMedia === 'all' && !q ? `
            <button type="button" class="loose-strip" id="toggle-loose">
              <span>未归类散记 · ${loose.length} 条（语音 / 位置 / 文字）</span>
              <span>${state.memLooseExpanded[state.memStratum] ? '⌄' : '›'}</span>
            </button>
          ` : ''}
          ${(state.memMedia !== 'all' || q || state.memLooseExpanded[state.memStratum]) ? `
            <div class="leaf-group" style="margin-top:8px">
              ${loose.map((item) => `
                <div class="leaf-row" style="flex-direction:column;align-items:stretch;gap:8px">
                  <div style="display:flex;align-items:center;gap:10px">
                    <span class="search-hit-tag">${item.category === 'voice' ? '语音' : item.category === 'location' ? '位置' : item.category === 'file' ? '文件' : '文字'}</span>
                    <div class="leaf-body">
                      <div class="leaf-title-row">
                        <span class="leaf-title">${esc(item.title)}</span>
                        <span class="leaf-time">${esc(item.time)}</span>
                      </div>
                      <div class="leaf-sub">${item.provenanceLabel ? `${esc(item.provenanceLabel)} · ` : ''}${esc(item.subtitle)}</div>
                    </div>
                  </div>
                  ${item.category === 'voice' ? `
                    <div class="voice-strip ${state.playingVoiceId === item.id ? 'playing' : ''}">
                      <button type="button" class="voice-play-btn" data-play-voice="${esc(item.id)}">${state.playingVoiceId === item.id ? '❚❚' : '▶'}</button>
                      <div class="voice-waves">
                        ${[40, 75, 50, 88, 60, 45, 82, 70, 52, 78, 42, 68].map((h, i) => `<span style="height:${h}%;animation-delay:${(i % 4) * 0.14}s"></span>`).join('')}
                      </div>
                      <span class="voice-dur">${esc(item.dur)}</span>
                    </div>
                  ` : ''}
                </div>
              `).join('')}
            </div>
          ` : ''}
        ` : ''}

        ${(!showBlocks || !blocks.length) && !loose.length ? `
          <div class="tile-card" style="margin-top:12px">
            <div class="tile-name">当前筛选下暂无记忆</div>
            <div class="tile-body">切换上方地层或放宽载体筛选即可查看全部沉淀档案。</div>
          </div>
        ` : ''}

        <button type="button" class="chitchat-strip" id="toggle-chitchat">
          <span class="status-dot faint"></span>
          <div class="leaf-body">
            <div class="chitchat-title">已自动降权折叠 · ${FOLDED_CHITCHAT.length} 条极短寒暄语音</div>
            <div class="chitchat-hint">“好嘞”“马上到”“嗯嗯”等，搜索仍可命中</div>
          </div>
          <span class="leaf-chev">${state.memChitchatOpen ? '⌄' : '›'}</span>
        </button>
        ${state.memChitchatOpen ? `
          <div class="leaf-group" style="margin-top:6px">
            ${FOLDED_CHITCHAT.map((c) => `
              <div class="leaf-row no-lead">
                <div class="leaf-body">
                  <div class="leaf-title-row">
                    <span class="leaf-title">${esc(c.title)}</span>
                    <span class="leaf-time">${esc(c.time)}</span>
                  </div>
                  <div class="leaf-sub">${esc(c.sub)}</div>
                </div>
              </div>
            `).join('')}
          </div>
        ` : ''}
      </div>
    `;

    $('#mem-important-toggle')?.addEventListener('click', () => {
      state.memImportantOnly = !state.memImportantOnly;
      renderBlockTab();
    });
    $('#mem-search-open')?.addEventListener('click', () => {
      state.memSearchOpen = true;
      renderBlockTab();
      $('#mem-search-input')?.focus();
    });
    $('#mem-search-cancel')?.addEventListener('click', () => {
      state.memSearchOpen = false;
      state.memQuery = '';
      renderBlockTab();
    });
    let memComposing = false;
    const memInput = $('#mem-search-input');
    const syncMemInput = (e) => {
      state.memQuery = e.target.value;
      if (memComposing || e.isComposing) return;
      const pos = e.target.selectionStart;
      renderBlockTab();
      const inp = $('#mem-search-input');
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    };
    memInput?.addEventListener('compositionstart', () => { memComposing = true; });
    memInput?.addEventListener('compositionend', (e) => {
      memComposing = false;
      syncMemInput(e);
    });
    memInput?.addEventListener('input', syncMemInput);
    viewport.querySelectorAll('[data-stratum]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.memStratum = btn.dataset.stratum;
        renderBlockTab();
      });
    });
    viewport.querySelectorAll('[data-media]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.memMedia = btn.dataset.media;
        renderBlockTab();
      });
    });
    viewport.querySelectorAll('[data-vprov]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.memVoiceProv = btn.dataset.vprov;
        renderBlockTab();
      });
    });
    viewport.querySelectorAll('[data-open-block]').forEach((btn) => {
      btn.addEventListener('click', () => pushSubpage({ type: 'block', id: btn.dataset.openBlock }));
    });
    viewport.querySelectorAll('[data-play-voice]').forEach((btn) => {
      btn.addEventListener('click', () => toggleVoicePlay(btn.dataset.playVoice));
    });
    $('#toggle-loose')?.addEventListener('click', () => {
      state.memLooseExpanded[state.memStratum] = !state.memLooseExpanded[state.memStratum];
      renderBlockTab();
    });
    $('#toggle-chitchat')?.addEventListener('click', () => {
      state.memChitchatOpen = !state.memChitchatOpen;
      renderBlockTab();
    });
  }

  /* ========================================================================
   * 6. Tab 4 — 我的 (SettingsPanel — Canvas-First Sovereignty Console)
   * ======================================================================== */

  function renderSettingsTab() {
    const viewport = $('#tab-viewport');
    const aiModeLabel = state.aiMode === 'local' ? '纯本地算力' : state.aiMode === 'hybrid' ? '受托算力 · 本地优先' : '云端按需推理';

    viewport.innerHTML = `
      <header class="page-header">
        <h1 class="page-title">我的</h1>
        <button type="button" class="icon-btn" id="open-app-prefs" aria-label="软件设置与易用性">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>
        </button>
      </header>
      <div class="scroll-body">
        <div class="identity-card">
          ${avatarHtml('我', 'self', 'lg')}
          <div class="leaf-body">
            <div class="identity-name">陈望</div>
            <div class="identity-sub">chenwang@fnb.local · 邮箱已验证</div>
          </div>
          <span class="search-hit-tag" style="color:var(--positive);background:var(--positive-soft)">主权节点</span>
        </div>

        <div class="pulse-grid">
          <button type="button" class="pulse-card" data-settings-sub="nodes">
            <div class="pulse-head"><span>我的节点</span><span class="leaf-chev">›</span></div>
            <div class="pulse-status"><span class="status-dot positive"></span>主节点在线 · 双活就绪</div>
            <div class="pulse-meta">fnOS NAS + NUC 备节点</div>
          </button>
          <button type="button" class="pulse-card" data-settings-sub="ai">
            <div class="pulse-head"><span>AI 与算力</span><span class="leaf-chev">›</span></div>
            <div class="pulse-status ai"><span class="status-dot ai"></span>${esc(aiModeLabel)}</div>
            <div class="pulse-meta">私有词表 ${state.lexicon.length} 词</div>
          </button>
        </div>

        <div class="section-label">节点与算力</div>
        <div class="leaf-group">
          <button type="button" class="leaf-row no-lead" data-settings-sub="nodes">
            <div class="leaf-body">
              <div class="leaf-title">我的节点与同步</div>
              <div class="leaf-sub">主备状态、每日 03:30 备份与断网队列</div>
            </div>
            <span class="leaf-chev">›</span>
          </button>
          <button type="button" class="leaf-row no-lead" data-settings-sub="ai">
            <div class="leaf-body">
              <div class="leaf-title">AI 授权与私有词表</div>
              <div class="leaf-sub">算力边界、语音转写纠偏词库</div>
            </div>
            <span class="leaf-chev">›</span>
          </button>
        </div>

        <div class="section-label">外设、智能硬件与具身智能</div>
        <div class="leaf-group">
          <button type="button" class="leaf-row no-lead" data-toast-msg="FNB 桌面节点 v0.3.6 已在本地运行">
            <div class="leaf-body">
              <div class="leaf-title">FNB 桌面节点</div>
              <div class="leaf-sub">v0.3.6 · macOS / Windows 一键托管</div>
            </div>
            <span class="leaf-chev">›</span>
          </button>
          <button type="button" class="leaf-row no-lead" data-toast-msg="支持离线录音笔与智能眼镜音频流自动入账">
            <div class="leaf-body">
              <div class="leaf-title">随身录音与穿戴硬件</div>
              <div class="leaf-sub">待接入 · 蓝牙同步至私有节点</div>
            </div>
            <span class="leaf-chev">›</span>
          </button>
        </div>

        <div class="section-label">隐私与边界</div>
        <div class="leaf-group">
          <button type="button" class="leaf-row no-lead" data-settings-sub="privacy">
            <div class="leaf-body">
              <div class="leaf-title">主权边界与端到端策略</div>
              <div class="leaf-sub">数据永不出自有硬件、拒绝静默上传</div>
            </div>
            <span class="leaf-chev">›</span>
          </button>
          <button type="button" class="leaf-row no-lead" data-settings-sub="prefs">
            <div class="leaf-body">
              <div class="leaf-title">软件设置与外观（宣纸白 / 砚台黑）</div>
              <div class="leaf-sub">当前：${state.themeMode === 'night' ? '砚台黑' : state.themeMode === 'system' ? '跟随系统' : '宣纸白'}</div>
            </div>
            <span class="leaf-chev">›</span>
          </button>
        </div>

        <div class="section-label">数据与迁移</div>
        <div class="leaf-group">
          <button type="button" class="leaf-row no-lead" data-toast-msg="支持从主流通讯 / 社交平台无损导入历史记忆，按时间线重建人物与事件脉络">
            <div class="leaf-body">
              <div class="leaf-title">历史记忆导入（主流通讯/社交平台）</div>
              <div class="leaf-sub">本地解析，重建多年人物与事件脉络</div>
            </div>
            <span class="leaf-chev">›</span>
          </button>
          <button type="button" class="leaf-row no-lead" data-toast-msg="随时一键导出完整开放格式 JSON / Markdown，零锁定">
            <div class="leaf-body">
              <div class="leaf-title">完整主权导出</div>
              <div class="leaf-sub">JSON / Markdown 开放格式，随时带走</div>
            </div>
            <span class="leaf-chev">›</span>
          </button>
        </div>
      </div>
    `;

    $('#open-app-prefs')?.addEventListener('click', () => pushSubpage({ type: 'settings', sub: 'prefs' }));
    viewport.querySelectorAll('[data-settings-sub]').forEach((btn) => {
      btn.addEventListener('click', () => pushSubpage({ type: 'settings', sub: btn.dataset.settingsSub }));
    });
    viewport.querySelectorAll('[data-toast-msg]').forEach((btn) => {
      btn.addEventListener('click', () => showToast(btn.dataset.toastMsg));
    });
  }

  /* ========================================================================
   * 7. Native Slide-In Subpages (Chat Room / Block Detail / Self / Settings)
   * ======================================================================== */

  function renderSubpages() {
    const stack = $('#subpage-stack');
    stack.innerHTML = '';
    state.subpages.forEach((page, idx) => {
      const el = document.createElement('section');
      el.className = 'subpage';
      el.style.zIndex = String(30 + idx);
      if (page.type === 'room') buildRoomSubpage(el, page.id);
      if (page.type === 'block') buildBlockSubpage(el, page.id);
      if (page.type === 'self-node') buildSelfNodeSubpage(el);
      if (page.type === 'settings') buildSettingsSubpage(el, page.sub);
      stack.appendChild(el);
    });
  }

  function buildRoomSubpage(el, roomId) {
    const room = ROOMS[roomId];
    if (!room) return;
    el.innerHTML = `
      <header class="subpage-header">
        <button type="button" class="back-btn" data-back>‹ 返回</button>
        <div class="subpage-title-wrap">
          <div class="subpage-title">${esc(room.title)}</div>
          <div class="subpage-sub">${esc(room.subtitle)}</div>
        </div>
        ${room.relatedBlockId ? `<button type="button" class="pill-btn ghost" data-open-rel-block="${esc(room.relatedBlockId)}">档案 ›</button>` : ''}
      </header>
      <div class="chat-messages" id="chat-messages">
        <div class="chat-day-sep">今天 · 端到端本地主权存储</div>
        ${room.messages.map((m) => {
          if (m.kind === 'tombstone') {
            return `<div class="msg-tombstone">${esc(m.text)}</div>`;
          }
          if (m.kind === 'block-link') {
            return `
              <button type="button" class="msg-block-link" data-open-rel-block="${esc(m.blockId)}">
                <div class="leaf-body">
                  <div class="draft-unit-kicker"><span class="status-dot accent"></span>记忆档案</div>
                  <div class="draft-unit-title">${esc(m.title)}</div>
                  <div class="draft-unit-meta">${esc(m.meta)}</div>
                </div>
                <span class="leaf-chev">›</span>
              </button>
            `;
          }
          const av = m.me ? avatarHtml('我', 'self', 'sm') : avatarHtml(m.short || room.short || '友', m.av ?? room.av ?? 0, 'sm');
          return `
            <div class="msg-row ${m.me ? 'me' : ''}">
              ${av}
              <div>
                ${!m.me && room.type === 'group' ? `<div class="msg-sender">${esc(m.sender)}</div>` : ''}
                <div class="msg-bubble">
                  ${m.kind === 'voice' ? `<div style="font-size:11px;color:var(--accent);font-weight:600;margin-bottom:3px">🎙 语音转写 · ${esc(m.dur)}</div>` : ''}
                  ${esc(m.text)}
                </div>
              </div>
              <span class="msg-time">${esc(m.time)}</span>
            </div>
          `;
        }).join('')}
      </div>
      <div class="chat-composer">
        <input type="text" class="chat-input" id="room-input" placeholder="发条消息试试…" autocomplete="off" />
        <button type="button" class="composer-send accent" id="room-send" aria-label="发送">↑</button>
      </div>
    `;

    const msgList = $('#chat-messages', el);
    msgList.scrollTop = msgList.scrollHeight;

    $('[data-back]', el).addEventListener('click', popSubpage);
    el.querySelectorAll('[data-open-rel-block]').forEach((b) => {
      b.addEventListener('click', () => pushSubpage({ type: 'block', id: b.dataset.openRelBlock }));
    });

    const sendMsg = () => {
      const inp = $('#room-input', el);
      const txt = inp.value.trim();
      if (!txt) return;
      room.messages.push({ id: `m-${Date.now()}`, sender: '我', me: true, time: '刚刚', text: txt });
      inp.value = '';
      renderSubpages();
      setTimeout(() => {
        if (room.autoReply) {
          room.messages.push({
            id: `m-r-${Date.now()}`,
            sender: room.type === 'group' ? '群成员' : room.title,
            me: false,
            time: '刚刚',
            text: room.autoReply,
          });
          renderSubpages();
        }
      }, 850);
    };
    $('#room-send', el).addEventListener('click', sendMsg);
    $('#room-input', el).addEventListener('keydown', (e) => {
      if (e.isComposing) return;
      if (e.key === 'Enter') sendMsg();
    });
  }

  function buildBlockSubpage(el, blockId) {
    const b = BLOCKS[blockId];
    if (!b) return;
    el.innerHTML = `
      <header class="subpage-header">
        <button type="button" class="back-btn" data-back>‹ 返回</button>
        <div class="subpage-title-wrap">
          <div class="subpage-title">记忆档案</div>
          <div class="subpage-sub">${esc(b.timeSpan)} · ${esc(b.status)}</div>
        </div>
      </header>
      <div class="scroll-body">
        <div class="tile-card ${b.important ? 'important' : ''}" style="margin-top:8px">
          <div class="tile-name" style="font-size:15px">${esc(b.title)}</div>
          <div class="tile-body clamp-3" style="margin-top:2px">${esc(b.summary)}</div>
          <div style="display:flex;align-items:center;gap:6px;margin-top:4px">
            ${b.participants.map((p) => avatarHtml(p.short, p.av, 'sm')).join('')}
            <span style="font-size:11px;color:var(--muted)">${b.participants.map((p) => p.name).join('、')}</span>
          </div>
        </div>

        <div class="section-label">六原语逻辑复刻（触发 → 后续）</div>
        <div class="logic-spine">
          ${b.spine.map((node) => `
            <div class="spine-node">
              <div class="spine-kind">${esc(node.kind)}</div>
              <div class="spine-text">${esc(node.text)}</div>
              ${node.roomId ? `<button type="button" class="spine-evidence" data-jump-room="${esc(node.roomId)}">回溯原始对话证据 ›</button>` : ''}
            </div>
          `).join('')}
        </div>

        ${b.gapNote ? `<div class="honest-gap">${esc(b.gapNote)}</div>` : ''}
      </div>
    `;
    $('[data-back]', el).addEventListener('click', popSubpage);
    el.querySelectorAll('[data-jump-room]').forEach((btn) => {
      btn.addEventListener('click', () => pushSubpage({ type: 'room', id: btn.dataset.jumpRoom }));
    });
  }

  function buildSelfNodeSubpage(el) {
    el.innerHTML = `
      <header class="subpage-header">
        <button type="button" class="back-btn" data-back>‹ 返回</button>
        <div class="subpage-title-wrap">
          <div class="subpage-title">我 · 主权坐标中心</div>
          <div class="subpage-sub">陈望 · 8 年连续记忆账本</div>
        </div>
      </header>
      <div class="scroll-body">
        <div class="identity-card" style="margin-top:8px">
          ${avatarHtml('我', 'self', 'lg')}
          <div class="leaf-body">
            <div class="identity-name">陈望</div>
            <div class="identity-sub">核心联系 6 人 · 影子实体 3 个 · 已沉淀 18 个记忆块</div>
          </div>
        </div>
        <div class="section-label">关系沉淀特征</div>
        <div class="leaf-group">
          <div class="leaf-row no-lead">
            <div class="leaf-body">
              <div class="leaf-title">时间引力自动演化</div>
              <div class="leaf-sub">切换「当下 / 30 天 / 1 年 / 8 年」时，人物按真实互动密度重新落位。</div>
            </div>
          </div>
          <div class="leaf-row no-lead">
            <div class="leaf-body">
              <div class="leaf-title">L3 影子实体不打扰</div>
              <div class="leaf-sub">外婆、汤圆、城南新居等被频繁提及但非 IM 联系人的对象，静默归档在边缘环。</div>
            </div>
          </div>
        </div>
      </div>
    `;
    $('[data-back]', el).addEventListener('click', popSubpage);
  }

  function buildSettingsSubpage(el, sub) {
    let title = '设置';
    let body = '';
    if (sub === 'prefs') {
      title = '软件设置与易用性';
      body = `
        <div class="section-label">外观主题（纸、墨、印）</div>
        <div class="leaf-group">
          ${[
            ['day', '宣纸白', '瓷白宣纸 · 松烟墨 · 朱砂点睛'],
            ['night', '砚台黑', '砚台暖炭夜色 · 低眩光护眼'],
            ['system', '跟随系统', '自动随设备深浅色切换'],
          ].map(([mode, lbl, desc]) => `
            <button type="button" class="leaf-row no-lead" data-set-theme="${mode}">
              <div class="leaf-body">
                <div class="leaf-title">${lbl}</div>
                <div class="leaf-sub">${desc}</div>
              </div>
              <span style="color:var(--accent);font-weight:700">${state.themeMode === mode ? '✓' : ''}</span>
            </button>
          `).join('')}
        </div>
      `;
    } else if (sub === 'nodes') {
      title = '我的节点与同步';
      body = `
        <div class="section-label">双活自托管拓扑</div>
        <div class="leaf-group">
          <div class="leaf-row no-lead">
            <div class="leaf-body">
              <div class="leaf-title">主节点 · 家中 fnOS NAS</div>
              <div class="leaf-sub">状态：在线 · 个人主节点账本</div>
            </div>
            <span class="status-dot positive"></span>
          </div>
          <div class="leaf-row no-lead">
            <div class="leaf-body">
              <div class="leaf-title">备节点 · NUC 双活副本</div>
              <div class="leaf-sub">每日 03:30 自动定时冷备至独立数据盘</div>
            </div>
            <span class="status-dot positive"></span>
          </div>
        </div>
      `;
    } else if (sub === 'ai') {
      title = 'AI 授权与私有词表';
      body = `
        <div class="section-label">算力边界</div>
        <div class="leaf-group">
          ${[
            ['local', '纯本地算力', '仅在自家 NAS / 电脑运行模型，零外发'],
            ['hybrid', '受托算力 · 本地优先', '语音转写本地完成，长文逻辑链按需脱敏调用'],
            ['cloud', '云端按需推理', '仅在用户点击触发时发送当前片段'],
          ].map(([m, lbl, desc]) => `
            <button type="button" class="leaf-row no-lead" data-set-ai="${m}">
              <div class="leaf-body">
                <div class="leaf-title">${lbl}</div>
                <div class="leaf-sub">${desc}</div>
              </div>
              <span style="color:var(--accent);font-weight:700">${state.aiMode === m ? '✓' : ''}</span>
            </button>
          `).join('')}
        </div>
        <div class="section-label">私有纠偏词表（语音转写自动命中）</div>
        <div class="tile-card" style="flex-direction:row;flex-wrap:wrap;gap:6px">
          ${state.lexicon.map((w) => `<span class="filter-pill active">${esc(w)}</span>`).join('')}
        </div>
      `;
    } else {
      title = '主权边界与端到端策略';
      body = `
        <div class="section-label">不可逾越的底线</div>
        <div class="leaf-group">
          <div class="leaf-row no-lead">
            <div class="leaf-body">
              <div class="leaf-title">数据留在你自己的硬件里</div>
              <div class="leaf-sub">所有聊天、语音、位置与记忆块默认写入你的私有节点，无中心化托管库。</div>
            </div>
          </div>
          <div class="leaf-row no-lead">
            <div class="leaf-body">
              <div class="leaf-title">证据不足时保持诚实留白</div>
              <div class="leaf-sub">AI 提炼逻辑链绝不编造缺失数字或承诺，每一条结论都可回溯原对话。</div>
            </div>
          </div>
        </div>
      `;
    }

    el.innerHTML = `
      <header class="subpage-header">
        <button type="button" class="back-btn" data-back>‹ 返回</button>
        <div class="subpage-title-wrap"><div class="subpage-title">${esc(title)}</div></div>
      </header>
      <div class="scroll-body">${body}</div>
    `;

    $('[data-back]', el).addEventListener('click', popSubpage);
    el.querySelectorAll('[data-set-theme]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyTheme(btn.dataset.setTheme);
        renderAll();
      });
    });
    el.querySelectorAll('[data-set-ai]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.aiMode = btn.dataset.setAi;
        renderAll();
        showToast('已更新 AI 算力授权边界');
      });
    });
  }

  /* ========================================================================
   * 8. Tab Switching & Global Boot
   * ======================================================================== */

  function switchTab(tab) {
    state.activeTab = tab;
    state.subpages = [];
    document.querySelectorAll('.tab-item').forEach((btn) => {
      const active = btn.dataset.tab === tab;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    renderAll();
  }

  function renderAll() {
    if (state.activeTab === 'flow') renderFlowTab();
    if (state.activeTab === 'node') renderNodeTab();
    if (state.activeTab === 'block') renderBlockTab();
    if (state.activeTab === 'settings') renderSettingsTab();
    renderSubpages();
  }

  function boot() {
    applyTheme('day');

    // Bottom Dock binding
    document.querySelectorAll('.tab-item').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Desktop quick theme pill
    $('#desktop-theme-toggle')?.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'night' ? 'day' : 'night';
      applyTheme(next);
      renderAll();
    });

    // Sheet backdrop click to dismiss
    $('#sheet-backdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'sheet-backdrop') closeSheet();
    });

    // Update simulated status bar clock
    const updateClock = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const el = $('#status-time');
      if (el) el.textContent = `${hh}:${mm}`;
    };
    updateClock();
    setInterval(updateClock, 30000);

    renderAll();
  }

  boot();
})();
