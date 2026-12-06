import React, { useEffect, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Clock,
  Compass,
  Download,
  Home,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { PhoneSurfacePreview, SHOWCASE_ITEMS } from "./components/PhoneShowcase";
import { MILESTONES, PILLARS } from "./components/ArchitectureDiagram";
import { DOWNLOAD_GROUPS } from "./components/DownloadShowcase";

const MOBILE_DOCK_ITEMS = [
  { id: "m-top", label: "首页", Icon: Home },
  { id: "m-experience", label: "体验", Icon: Compass },
  { id: "m-architecture", label: "架构", Icon: Layers },
  { id: "m-downloads", label: "下载", Icon: Download },
  { id: "m-articles", label: "文章", Icon: BookOpen },
];

const HERO_PILLS = [
  { label: "本地优先", detail: "数据留在私有节点" },
  { label: "账户级加密", detail: "Per-User DEK + 擦除" },
  { label: "双活互备", detail: "多节点自动切流" },
  { label: "可溯源记忆", detail: "证据与修订链留痕" },
];

const PRINCIPLES = [
  {
    title: "人优先于平台",
    desc: "由人选择记录什么、向谁开放边界，以及何时无损迁出。",
  },
  {
    title: "没有证据，不形成关系与记忆",
    desc: "AI 仅能提出带依据的候选推断，确认权与修正权始终归人。",
  },
  {
    title: "记忆应当有出处与修订链",
    desc: "原始语音、照片、位置与每次 Patch 修订均保留不可变来源。",
  },
  {
    title: "数据主权与训练边界独立",
    desc: "本地优先、静态加密与最小授权，检索授权绝不等同于模型训练。",
  },
];

const ARTICLES = [
  {
    num: "01",
    title: "AI 时代关系哲学：从信息社会到关系社会",
    desc: "关于人、关系、记忆与技术文明的长期思考。",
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
];

export function MobileApp() {
  const [activeSection, setActiveSection] = useState("m-top");
  const [activeSurface, setActiveSurface] = useState("moment");
  const [archTab, setArchTab] = useState("landed");
  const [downloadTab, setDownloadTab] = useState("desktop");

  useEffect(() => {
    const sections = MOBILE_DOCK_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean,
    );
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: "-18% 0px -62% 0px", threshold: 0.05 },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const currentSurface =
    SHOWCASE_ITEMS.find((item) => item.key === activeSurface) || SHOWCASE_ITEMS[0];
  const desktopGroup = DOWNLOAD_GROUPS[1];
  const mobileGroup = DOWNLOAD_GROUPS[0];
  const activeDownloadGroup = downloadTab === "desktop" ? desktopGroup : mobileGroup;

  return (
    <div className="m-shell">
      <header className="m-topbar">
        <a className="m-brand" href="#m-top" aria-label="FNB 首页">
          <span className="mark m-mark">
            FNB<i className="mark-dot" aria-hidden="true" />
          </span>
          <span className="m-brand-text">
            <strong>FNB</strong>
            <small>RELATIONSHIP OS</small>
          </span>
        </a>
        <a
          className="m-open-pill"
          href="https://github.com/FNB2026/fnb-open"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>开放协议</span>
          <ArrowUpRight size={13} />
        </a>
      </header>

      <main className="m-main" id="main" tabIndex="-1">
        <section className="m-hero" id="m-top">
          <div className="eyebrow">LOCAL-FIRST · HUMAN-CENTERED</div>
          <h1>
            让重要的人，
            <br />
            重新成为<em>关系的中心。</em>
          </h1>
          <p className="m-intro">
            FNB 是面向后平台 AI 时代的本地优先、分布式人与社会关系操作系统。关系由参与者共同定义，记忆保留出处与证据，算力与数据主权留在自己的节点。
          </p>

          <div className="m-hero-actions">
            <a className="m-btn m-btn-primary" href="#m-downloads">
              <Download size={15} />
              <span>下载桌面端 v0.3.6</span>
            </a>
            <a className="m-btn m-btn-secondary" href="#m-experience">
              <span>体验四入口</span>
            </a>
          </div>

          <div className="m-pill-grid" aria-label="核心特性">
            {HERO_PILLS.map((item) => (
              <div key={item.label} className="m-pill-card">
                <strong>{item.label}</strong>
                <span>{item.detail}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="m-section is-surface" id="m-experience">
          <span className="overline">FOUR SURFACES · ONE CANVAS</span>
          <h2>从日常生活到长期关系</h2>
          <p className="m-lead">
            点击下方四入口标签，原地查看 FNB App V2「此刻画布」的真实界面结构。
          </p>

          <div className="m-segmented" role="tablist" aria-label="四大一级入口">
            {SHOWCASE_ITEMS.map((item) => {
              const active = activeSurface === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`m-seg-btn${active ? " is-active" : ""}`}
                  onClick={() => setActiveSurface(item.key)}
                >
                  {item.title}
                </button>
              );
            })}
          </div>

          <div className="m-surface-card">
            <div className="m-surface-head">
              <span className="tile-label">{currentSurface.over}</span>
              <h3>{currentSurface.title}</h3>
              <p>{currentSurface.desc}</p>
              <div className="m-tag-row">
                {currentSurface.highlights.map((pt) => (
                  <span key={pt} className="m-tag">
                    {pt}
                  </span>
                ))}
              </div>
            </div>
            <PhoneSurfacePreview activeTab={activeSurface} />
          </div>
        </section>

        <section className="m-section" id="m-architecture">
          <span className="overline">LOCAL-FIRST ARCHITECTURE</span>
          <h2>算力、存储与进度</h2>
          <p className="m-lead">
            以家庭主节点为核心，支持多节点双活互备与本地算力零落盘推理。
          </p>

          <div className="m-segmented is-three" role="tablist" aria-label="架构与进度切换">
            <button
              type="button"
              role="tab"
              aria-selected={archTab === "landed"}
              className={`m-seg-btn${archTab === "landed" ? " is-active" : ""}`}
              onClick={() => setArchTab("landed")}
            >
              已落地基线
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={archTab === "progress"}
              className={`m-seg-btn${archTab === "progress" ? " is-active" : ""}`}
              onClick={() => setArchTab("progress")}
            >
              推进中
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={archTab === "pillars"}
              className={`m-seg-btn${archTab === "pillars" ? " is-active" : ""}`}
              onClick={() => setArchTab("pillars")}
            >
              三大支柱
            </button>
          </div>

          {archTab === "landed" && (
            <div className="m-card">
              <span className="milestone-pill is-pos">{MILESTONES[0].status}</span>
              <ul className="m-list">
                {MILESTONES[0].items.map((text) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            </div>
          )}

          {archTab === "progress" && (
            <div className="m-card">
              <span className="milestone-pill is-accent">{MILESTONES[1].status}</span>
              <ul className="m-list">
                {MILESTONES[1].items.map((text) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            </div>
          )}

          {archTab === "pillars" && (
            <div className="m-stack">
              {PILLARS.map(({ tag, title, desc, Icon }) => (
                <article key={tag} className="m-card">
                  <div className="m-card-top">
                    <span className="tile-label">{tag}</span>
                    <span className="arch-pillar-icon">
                      <Icon size={15} strokeWidth={1.8} />
                    </span>
                  </div>
                  <h3 className="m-card-title">{title}</h3>
                  <p className="m-card-desc">{desc}</p>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="m-section is-surface" id="m-downloads">
          <span className="overline">CLIENTS & NODE LAUNCHER</span>
          <h2>客户端与节点启动器</h2>
          <p className="m-lead">
            桌面端 Node Launcher v0.3.6 已开放公开下载；移动端正在双真机闭环验证中。
          </p>

          <div className="m-segmented is-two" role="tablist" aria-label="下载平台分组">
            <button
              type="button"
              role="tab"
              aria-selected={downloadTab === "desktop"}
              className={`m-seg-btn${downloadTab === "desktop" ? " is-active" : ""}`}
              onClick={() => setDownloadTab("desktop")}
            >
              <span className="m-live-dot" aria-hidden="true" />
              桌面端 v0.3.6
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={downloadTab === "mobile"}
              className={`m-seg-btn${downloadTab === "mobile" ? " is-active" : ""}`}
              onClick={() => setDownloadTab("mobile")}
            >
              移动端 App
            </button>
          </div>

          <div className="m-stack">
            {activeDownloadGroup.items.map(
              ({ platform, detail, status, actionLabel, actions, Icon }) => (
                <article key={platform} className="m-dl-card">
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
              ),
            )}
          </div>

          <p className="m-dl-note">
            <ShieldCheck size={14} />
            <span>
              校验清单见{" "}
              <a
                href="https://www.fnbapp.net/dl/latest/sha256"
                target="_blank"
                rel="noopener noreferrer"
              >
                SHA256SUMS.txt ↗
              </a>
            </span>
          </p>
        </section>

        <section className="m-section" id="m-articles">
          <span className="overline">VISION & ARTICLES</span>
          <h2>把关系和决定权交还给人</h2>

          <div className="m-principles">
            {PRINCIPLES.map((item) => (
              <div key={item.title} className="m-principle">
                <strong>{item.title}</strong>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="m-subhead">
            <span className="overline">IDEAS & RESEARCH</span>
            <h3>公开文章与宣言</h3>
          </div>

          <div className="m-article-list">
            {ARTICLES.map((art) => (
              <a
                key={art.num}
                className="m-article-item"
                href={art.href}
                target={art.external ? "_blank" : undefined}
                rel={art.external ? "noopener noreferrer" : undefined}
              >
                <span className="read-num">{art.num}</span>
                <div className="m-article-body">
                  <strong>{art.title}</strong>
                  <p>{art.desc}</p>
                </div>
                <span className="arrow" aria-hidden="true">
                  {art.external ? "↗" : "→"}
                </span>
              </a>
            ))}
          </div>
        </section>

        <footer className="m-footer">
          <div className="m-footer-links">
            <a href="https://github.com/FNB2026" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href="https://github.com/FNB2026/fnb-open" target="_blank" rel="noopener noreferrer">
              FNB Open
            </a>
            <a href="https://ndg.fnbapp.net/" target="_blank" rel="noopener noreferrer">
              NDG 官网
            </a>
            <a href="mailto:yao@fnbapp.net">yao@fnbapp.net</a>
          </div>
          <div className="m-legal">© 2026 FNB · 关系，是人存在的方式。</div>
        </footer>
      </main>

      <nav className="m-dock" aria-label="移动端主导航">
        {MOBILE_DOCK_ITEMS.map(({ id, label, Icon }) => {
          const active = activeSection === id;
          return (
            <a
              key={id}
              href={`#${id}`}
              className={`m-dock-item${active ? " is-active" : ""}`}
              onClick={() => setActiveSection(id)}
            >
              <span className="m-dock-icon">
                <Icon size={18} strokeWidth={active ? 2.2 : 1.75} />
                {active ? <span className="m-dock-dot" aria-hidden="true" /> : null}
              </span>
              <span>{label}</span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}
