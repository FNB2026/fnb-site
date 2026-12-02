import React, { useState } from "react";
import {
  ChevronRight,
  Clock3,
  Cpu,
  Download,
  Lock,
  MapPin,
  Mic,
  Plus,
  Server,
  ShieldCheck,
  Sparkles,
  UserRound,
  Users,
  Waves,
} from "lucide-react";

const TABS = [
  { key: "moment", label: "此刻", sub: "FLOW", Icon: Waves },
  { key: "relationship", label: "关系", sub: "NODE", Icon: Users },
  { key: "memory", label: "记忆", sub: "BLOCK", Icon: Clock3 },
  { key: "self", label: "我的", sub: "SOVEREIGNTY", Icon: UserRound },
];

const SHOWCASE_ITEMS = [
  {
    key: "moment",
    over: "MOMENT · 此刻",
    title: "此刻",
    desc: "去卡片容器化的信息画布。顶部标题与统一入口同行，待确认细横条、高密度双列对话流与已沉淀事件块自然生长。",
    highlights: ["统一入口与标题同行", "半宽会话流 + 通栏事件块", "就地展开脉络与证据"],
  },
  {
    key: "relationship",
    over: "RELATIONSHIP · 关系",
    title: "关系",
    desc: "告别通讯录撞库与一刀切拉黑。按人物与对象组织关系场，支持本地称呼、共同事件计数与注意力 × 媒介精细边界。",
    highlights: ["直达此刻 / 静默沉淀分层", "按媒介独立降级边界", "本地称呼与多边上下文"],
  },
  {
    key: "memory",
    over: "MEMORY · 记忆",
    title: "记忆",
    desc: "以已确认的事件块（Block）为主角，按月收拢未归类散记。每一条语音、位置、照片与修订 Patch 都保留不可变出处。",
    highlights: ["按月归档事件与散记带", "四载体本体统一回读", "Patch 修订链与出处追溯"],
  },
  {
    key: "self",
    over: "SELF · 我的",
    title: "我的",
    desc: "个人节点与数据主权控制台。飞牛 NAS 与 NUC 双节点双活互备，Mac 本地算力零落盘推理，随时一键导出完整数据。",
    highlights: ["NAS ↔ NUC 双节点互备", "本地算力显式委托", "AES-256-GCM 加密与导出"],
  },
];

const WAVE_BARS = [10, 18, 12, 24, 16, 26, 14, 20, 12, 22, 15, 19, 11, 16, 10];

function PhoneStatusBar() {
  return (
    <div className="phone-status" aria-hidden="true">
      <span className="phone-time">09:41</span>
      <span className="phone-island" />
      <span className="phone-signals">
        <i className="sig-bars">
          <b />
          <b />
          <b />
          <b />
        </i>
        <i className="sig-bat">
          <b />
        </i>
      </span>
    </div>
  );
}

function PhoneTabBar({ activeKey, onSelect }) {
  return (
    <div className="phone-tabbar" role={onSelect ? "tablist" : undefined} aria-label="FNB App 底部导航">
      {TABS.map(({ key, label, Icon }) => {
        const active = activeKey === key;
        const Tag = onSelect ? "button" : "div";
        return (
          <Tag
            key={key}
            type={onSelect ? "button" : undefined}
            role={onSelect ? "tab" : undefined}
            aria-selected={onSelect ? active : undefined}
            className={`phone-tab ${active ? "is-active" : ""}`}
            onClick={onSelect ? () => onSelect(key) : undefined}
          >
            <span className="phone-tab-icon">
              <Icon size={16} strokeWidth={active ? 2.2 : 1.75} />
              {active ? <span className="phone-tab-dot" /> : null}
            </span>
            <span>{label}</span>
          </Tag>
        );
      })}
    </div>
  );
}

function MomentScreen() {
  return (
    <div className="v2-screen">
      <div className="v2-topbar">
        <div className="v2-title">此刻</div>
        <div className="v2-composer">
          <span className="v2-comp-btn">
            <Plus size={12} strokeWidth={2.2} />
          </span>
          <span className="v2-comp-placeholder">记点什么…</span>
          <span className="v2-comp-btn is-mic">
            <Mic size={11} strokeWidth={2.2} />
          </span>
        </div>
      </div>

      <div className="v2-strip">
        <span className="v2-dot" />
        <span className="v2-strip-text">整理周六露营清单与装备分工</span>
        <span className="v2-strip-actions">
          <span className="v2-btn-ink">确认</span>
          <span className="v2-btn-chip">改</span>
        </span>
      </div>

      <div className="v2-wide-card">
        <div className="v2-card-head">
          <div className="v2-avatar" style={{ background: "#F2E2DA", color: "#A8492A" }}>
            苏
          </div>
          <div className="v2-head-main">
            <div className="v2-head-top">
              <span className="v2-name">苏晴</span>
              <span className="v2-ai-title">周六青龙湖露营计划</span>
              <span className="v2-meta">
                6条 · 14:48 <ChevronRight size={10} />
              </span>
            </div>
            <p className="v2-body">
              天幕和露营灯我来带，你那边确认一下咖啡豆和折叠椅，上午十点在西门集合。
            </p>
          </div>
        </div>
        <div className="v2-chip-row">
          <span className="v2-pill-info">
            <MapPin size={10} /> 青龙湖湿地公园西门
          </span>
          <span className="v2-pill-subtle">来源 · 3 条对话</span>
        </div>
      </div>

      <div className="v2-pair-row">
        <div className="v2-pair-card">
          <div className="v2-pair-head">
            <div className="v2-avatar sm" style={{ background: "#DDE4EC", color: "#2B5B84" }}>
              陈
            </div>
            <div className="v2-pair-meta">
              <span className="v2-name sm">陈默</span>
              <span className="v2-meta">14:12</span>
            </div>
          </div>
          <p className="v2-body sm">刚到工作室，录音已加密同步到 NAS。</p>
        </div>

        <div className="v2-pair-card">
          <div className="v2-voice-head">
            <span className="v2-voice-badge">
              <Mic size={10} /> 语音
            </span>
            <span className="v2-meta">0:38</span>
          </div>
          <div className="v2-wave" aria-hidden="true">
            {WAVE_BARS.map((h, idx) => (
              <span key={idx} style={{ height: `${Math.max(5, Math.round(h * 0.68))}px` }} />
            ))}
          </div>
          <p className="v2-body sm">记一下下周双节点切换演练的观察点。</p>
        </div>
      </div>

      <div className="v2-wide-card is-compact">
        <div className="v2-card-head">
          <div className="v2-avatar" style={{ background: "#E3EAE6", color: "#236B4C" }}>
            林
          </div>
          <div className="v2-head-main">
            <div className="v2-head-top">
              <span className="v2-name">林舟</span>
              <span className="v2-ai-title">冬季产品讨论纪要</span>
              <span className="v2-meta">昨天 21:05</span>
            </div>
            <p className="v2-body">已确认将「跨房事件归并」与「本地声纹转写」纳入下一阶段。</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function RelationshipScreen() {
  return (
    <div className="v2-screen">
      <div className="v2-topbar">
        <div className="v2-title">关系</div>
        <div className="v2-segment">
          <span className="is-active">人物 4</span>
          <span>对象 12</span>
        </div>
      </div>

      <div className="v2-note-bar">
        <span>人物随对话与共同事件生长，边界由你单边决定，不因建联同步历史。</span>
      </div>

      <div className="v2-rel-list">
        <div className="v2-rel-card">
          <div className="v2-rel-top">
            <div className="v2-avatar" style={{ background: "#F2E2DA", color: "#A8492A" }}>
              苏
            </div>
            <div className="v2-rel-info">
              <div className="v2-rel-name-row">
                <span className="v2-name">苏晴</span>
                <span className="v2-badge is-pos">直达此刻</span>
              </div>
              <span className="v2-meta">近两周共同参与 3 个事件 · 双边握手</span>
            </div>
          </div>
          <p className="v2-body">周末户外与设计讨论高频联系人，支持实时语音与位置共享。</p>
        </div>

        <div className="v2-rel-card">
          <div className="v2-rel-top">
            <div className="v2-avatar" style={{ background: "#DDE4EC", color: "#2B5B84" }}>
              陈
            </div>
            <div className="v2-rel-info">
              <div className="v2-rel-name-row">
                <span className="v2-name">陈默</span>
                <span className="v2-badge is-info">仅接收文字</span>
              </div>
              <span className="v2-meta">工作室协作节点 · 共同事件 5</span>
            </div>
          </div>
          <p className="v2-body">默认保持消息可扫视，重要事项沉淀为共同事件块后同步。</p>
        </div>

        <div className="v2-rel-card">
          <div className="v2-rel-top">
            <div className="v2-avatar" style={{ background: "#E9E1D6", color: "#7A5634" }}>
              周
            </div>
            <div className="v2-rel-info">
              <div className="v2-rel-name-row">
                <span className="v2-name">周工 · NAS 运维</span>
                <span className="v2-badge is-chip">静默沉淀</span>
              </div>
              <span className="v2-meta">异步协作 · 不抢占此刻焦点</span>
            </div>
          </div>
          <p className="v2-body">消息安静入箱，在方便时统一查看与回复，保留完整证据链。</p>
        </div>
      </div>
    </div>
  );
}

function MemoryScreen() {
  return (
    <div className="v2-screen">
      <div className="v2-topbar">
        <div className="v2-title">记忆</div>
        <span className="v2-badge is-ai">
          <Sparkles size={10} /> 溯源与审计
        </span>
      </div>

      <div className="v2-month-label">2026 年 12 月</div>

      <div className="v2-wide-card">
        <div className="v2-mem-head">
          <div className="v2-avatar-stack">
            <span style={{ background: "#F2E2DA", color: "#A8492A" }}>苏</span>
            <span style={{ background: "#DDE4EC", color: "#2B5B84" }}>陈</span>
          </div>
          <div className="v2-mem-title-col">
            <span className="v2-name">青龙湖冬日露营与装备筹备</span>
            <span className="v2-meta">11/28 – 12/02 · 仅参与者可见</span>
          </div>
        </div>
        <div className="v2-mem-timeline">
          <div className="v2-mem-line">
            <span className="v2-time-tag">12/01</span>
            <span>确认西门集合时间与 3 件公用装备清单</span>
          </div>
          <div className="v2-mem-line">
            <span className="v2-time-tag">11/29</span>
            <span>关联苏晴发来的营地定位与 2 条语音备忘</span>
          </div>
        </div>
        <div className="v2-chip-row">
          <span className="v2-pill-subtle">6 条证据 · 2 次修订 Patch</span>
          <span className="v2-pill-accent">1 项待办</span>
        </div>
      </div>

      <div className="v2-wide-card">
        <div className="v2-mem-head">
          <div className="v2-avatar-stack">
            <span style={{ background: "#E3EAE6", color: "#236B4C" }}>林</span>
          </div>
          <div className="v2-mem-title-col">
            <span className="v2-name">家庭双节点互备稳定性演练</span>
            <span className="v2-meta">11/25 – 12/01 · 私人归档</span>
          </div>
        </div>
        <p className="v2-body">NAS 停服切流至 NUC 全程无感，重连游标追平零重复消息。</p>
        <div className="v2-chip-row">
          <span className="v2-pill-pos">已核验归档</span>
          <span className="v2-pill-subtle">来源 · 语音 + 日志</span>
        </div>
      </div>

      <div className="v2-loose-bar">
        <span>本月散记 · 4 条未归类（2 语音 · 1 照片 · 1 位置）</span>
        <ChevronRight size={13} />
      </div>
    </div>
  );
}

function SelfScreen() {
  return (
    <div className="v2-screen">
      <div className="v2-topbar">
        <div className="v2-title">我的</div>
        <span className="v2-badge is-pos">
          <ShieldCheck size={10} /> 数据主权
        </span>
      </div>

      <div className="v2-gov-card">
        <div className="v2-gov-head">
          <span className="v2-gov-icon">
            <Server size={14} />
          </span>
          <div>
            <div className="v2-name">个人节点双活在线</div>
            <div className="v2-meta">飞牛 NAS (主节点) ↔ NUC (互备节点)</div>
          </div>
          <span className="v2-online-dot" title="双节点在线" />
        </div>
        <div className="v2-gov-metrics">
          <div>
            <b>Ed25519</b>
            <span>节点签名身份</span>
          </div>
          <div>
            <b>0 重复</b>
            <span>跨机增量同步</span>
          </div>
        </div>
      </div>

      <div className="v2-gov-list">
        <div className="v2-gov-row">
          <span className="v2-gov-row-icon">
            <Cpu size={14} />
          </span>
          <div className="v2-gov-row-body">
            <div className="v2-name sm">本地算力委托 · Mac Worker</div>
            <div className="v2-meta">Whisper 转写 + Ollama 摘要 · 推理完即毁零落盘</div>
          </div>
          <span className="v2-switch is-on">
            <b />
          </span>
        </div>

        <div className="v2-gov-row">
          <span className="v2-gov-row-icon">
            <Lock size={14} />
          </span>
          <div className="v2-gov-row-body">
            <div className="v2-name sm">静态加密与异步副本</div>
            <div className="v2-meta">SHA-256 寻址 · AES-256-GCM 字段加密 · MinIO S3</div>
          </div>
          <ChevronRight size={14} color="#7C828B" />
        </div>

        <div className="v2-gov-row">
          <span className="v2-gov-row-icon">
            <Download size={14} />
          </span>
          <div className="v2-gov-row-body">
            <div className="v2-name sm">一键无损导出全部数据</div>
            <div className="v2-meta">包含记忆、关系、媒体原件与修订历史</div>
          </div>
          <ChevronRight size={14} color="#7C828B" />
        </div>
      </div>
    </div>
  );
}

export function HeroPhoneMockup() {
  return (
    <div className="hero-stage">
      <div className="hero-tag tag-top">
        <span className="tag-dot" />
        <span>V2 此刻画布 · 去卡片容器化</span>
      </div>
      <div className="hero-tag tag-bottom">
        <span className="tag-dot is-green" />
        <span>NAS ↔ NUC 双节点双活同步</span>
      </div>

      <div className="phone-frame" role="img" aria-label="FNB App V2 此刻画布界面示意图">
        <div className="phone-bezel">
          <PhoneStatusBar />
          <div className="phone-viewport">
            <MomentScreen />
          </div>
          <PhoneTabBar activeKey="moment" />
          <div className="phone-home-indicator" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

export function InteractiveAppShowcase() {
  const [activeTab, setActiveTab] = useState("moment");

  return (
    <div className="showcase-grid">
      <div className="showcase-cards" role="tablist" aria-label="四大一级入口">
        {SHOWCASE_ITEMS.map((item) => {
          const active = activeTab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={active}
              className={`showcase-card ${active ? "is-active" : ""}`}
              onClick={() => setActiveTab(item.key)}
            >
              <div className="showcase-card-head">
                <span className="tile-label">{item.over}</span>
                {active ? <span className="active-pill">当前预览</span> : null}
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <ul className="showcase-points">
                {item.highlights.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </button>
          );
        })}
      </div>

      <div className="showcase-phone-wrap">
        <div className="phone-frame is-showcase">
          <div className="phone-bezel">
            <PhoneStatusBar />
            <div className="phone-viewport">
              {activeTab === "moment" && <MomentScreen />}
              {activeTab === "relationship" && <RelationshipScreen />}
              {activeTab === "memory" && <MemoryScreen />}
              {activeTab === "self" && <SelfScreen />}
            </div>
            <PhoneTabBar activeKey={activeTab} onSelect={setActiveTab} />
            <div className="phone-home-indicator" aria-hidden="true" />
          </div>
        </div>
        <p className="showcase-hint">点击左侧卡片或手机底部 Tab 切换四入口真实界面结构</p>
      </div>
    </div>
  );
}
