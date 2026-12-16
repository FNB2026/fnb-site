import React, { useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Clock,
  Download,
  Home,
  MessageSquarePlus,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { LiveExperienceStage } from "./LiveExperienceStage";
import { getArchitectureCopy } from "./ArchitectureDiagram";
import { getDownloadGroups, detectMobilePlatform } from "./DownloadShowcase";
import { DeveloperNetworkCard } from "./DeveloperNetworkCard";
import { NetworkAdminPage } from "./NetworkAdminPage";
import { SITE_COPY, routeHref } from "../site-content";

const DOCK_ICONS = {
  home: Home,
  ideas: BookOpen,
  developers: Terminal,
};

function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function MobileHomeView({ copy, lang, onNavigate }) {
  const mobilePlatform = detectMobilePlatform();
  const isAndroid = mobilePlatform === "android";
  const [downloadTab, setDownloadTab] = useState(mobilePlatform ? "mobile" : "desktop");
  const groups = getDownloadGroups(lang);
  const mobileGroup = groups[0];
  const desktopGroup = groups[1];
  const activeGroup = downloadTab === "desktop" ? desktopGroup : mobileGroup;
  // 校验清单随当前下载线切换：移动端走 mobile/，桌面端走 latest/（桌面线）。
  const sha256Href = downloadTab === "mobile"
    ? "https://www.fnbapp.net/dl/mobile/latest/SHA256SUMS.txt"
    : "https://www.fnbapp.net/dl/latest/sha256";

  return (
    <>
      <section className="m-hero">
        <div className="eyebrow">{copy.hero.eyebrow}</div>
        <h1>
          {copy.hero.titleLine1}
          <br />
          {copy.hero.titleLine2}
          <em>{copy.hero.titleEm}</em>
        </h1>
        <p className="m-intro">{copy.hero.intro}</p>

        <div className="m-hero-actions">
          {isAndroid ? (
            <a
              className="m-btn m-btn-primary"
              href="https://www.fnbapp.net/dl/latest/android"
            >
              <Download size={15} />
              <span>{lang === "en" ? "Download Android APK" : "立即下载 Android APK"}</span>
            </a>
          ) : (
            <a
              className="m-btn m-btn-primary"
              href="#m-downloads"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("m-downloads");
              }}
            >
              <Download size={15} />
              <span>
                {mobilePlatform
                  ? (lang === "en" ? "See downloads" : "查看客户端下载")
                  : copy.hero.primaryCta}
              </span>
            </a>
          )}
          <a
            className="m-btn m-btn-secondary"
            href="#m-experience"
            onClick={(e) => {
              e.preventDefault();
              scrollToId("m-experience");
            }}
          >
            <span>{copy.hero.demoCta}</span>
          </a>
        </div>

        {isAndroid ? (
          <p className="m-hero-device">
            {lang === "en"
              ? "Android detected · v1.0.3 release build, tap to install directly."
              : "已识别 Android 手机 · v1.0.3 正式包，点击即可下载安装。"}
          </p>
        ) : null}

        <div className="m-pill-grid">
          {copy.hero.pills.map((item) => (
            <div key={item.label} className="m-pill-card">
              <strong>{item.label}</strong>
              <span>{item.detail}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="m-section is-surface" id="m-downloads">
        <span className="overline">{copy.downloads.overline}</span>
        <h2>{copy.downloads.title}</h2>
        <p className="m-lead">{copy.downloads.lead}</p>

        <div className="m-segmented is-two" role="tablist" aria-label="Platform selector">
          <button
            type="button"
            role="tab"
            aria-selected={downloadTab === "desktop"}
            className={`m-seg-btn${downloadTab === "desktop" ? " is-active" : ""}`}
            onClick={() => setDownloadTab("desktop")}
          >
            <span className="m-live-dot" aria-hidden="true" />
            {lang === "en" ? "Desktop v0.3.7" : "桌面端 v0.3.7"}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={downloadTab === "mobile"}
            className={`m-seg-btn${downloadTab === "mobile" ? " is-active" : ""}`}
            onClick={() => setDownloadTab("mobile")}
          >
            {lang === "en" ? "Mobile App" : "移动端 App"}
          </button>
        </div>

        <div className="m-stack">
          {activeGroup.items.map(
            ({ platform, detail, status, actionLabel, actions, equalActions, Icon }) => (
              <article key={platform} className="m-dl-card">
                <div className="download-card-top">
                  <span className="download-icon">
                    <Icon size={17} strokeWidth={1.85} />
                  </span>
                  <span className={`download-status${actions ? " is-live" : ""}`}>{status}</span>
                </div>
                <h4>{platform}</h4>
                <p>{detail}</p>
                <div className={`download-card-foot${equalActions ? " is-split" : ""}`}>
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

        {sha256Href ? (
          <p className="m-dl-note">
            <ShieldCheck size={14} />
            <span>
              {lang === "en" ? "Checksums: " : "校验清单见 "}
              <a href={sha256Href} target="_blank" rel="noopener noreferrer">
                SHA256SUMS.txt ↗
              </a>
            </span>
          </p>
        ) : null}

        <div className="m-subhead">
          <span className="overline">{copy.downloads.guideOverline}</span>
          <h3>{copy.downloads.guideTitle}</h3>
        </div>

        <div className="m-stack">
          {copy.downloads.steps.map((step) => (
            <article key={step.num} className="m-onboard-card">
              <span className="onboard-num">{step.num}</span>
              <div className="m-onboard-body">
                <strong>{step.title}</strong>
                <p>{step.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="m-section" id="m-experience">
        <span className="overline">{copy.experience.overline}</span>
        <h2>{copy.experience.title}</h2>
        <p className="m-lead">{copy.experience.mobileLead}</p>

        <LiveExperienceStage lang={lang} mobileOnly />

        <div className="m-callout">
          <p>{copy.downloads.devLinkHint}</p>
          <a
            className="m-btn m-btn-secondary"
            href={routeHref("developers")}
            onClick={(e) => {
              e.preventDefault();
              onNavigate("developers");
            }}
          >
            {copy.downloads.devLinkCta}
          </a>
        </div>
      </section>
    </>
  );
}

function MobileIdeasView({ copy, lang }) {
  const [archTab, setArchTab] = useState("pillars");
  const arch = getArchitectureCopy(lang);

  return (
    <>
      <section className="m-page-head">
        <span className="overline">{copy.ideas.overline}</span>
        <h1>{copy.ideas.title}</h1>
        <p>{copy.ideas.lead}</p>
      </section>

      <section className="m-section is-surface">
        <h2>{copy.ideas.principlesTitle}</h2>
        <div className="m-principles">
          {copy.ideas.principles.map((item) => (
            <div key={item.title} className="m-principle">
              <strong>{item.title}</strong>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="m-section">
        <span className="overline">{copy.ideas.archOverline}</span>
        <h2>{copy.ideas.archTitle}</h2>
        <p className="m-lead">{copy.ideas.archLead}</p>

        <div className="m-segmented is-three" role="tablist" aria-label="Architecture tabs">
          <button
            type="button"
            role="tab"
            aria-selected={archTab === "pillars"}
            className={`m-seg-btn${archTab === "pillars" ? " is-active" : ""}`}
            onClick={() => setArchTab("pillars")}
          >
            {lang === "en" ? "Core Design" : "三大支柱"}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={archTab === "landed"}
            className={`m-seg-btn${archTab === "landed" ? " is-active" : ""}`}
            onClick={() => setArchTab("landed")}
          >
            {lang === "en" ? "Ready" : "已就绪"}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={archTab === "progress"}
            className={`m-seg-btn${archTab === "progress" ? " is-active" : ""}`}
            onClick={() => setArchTab("progress")}
          >
            {lang === "en" ? "Next" : "推进中"}
          </button>
        </div>

        {archTab === "pillars" && (
          <div className="m-stack">
            {arch.pillars.map(({ tag, title, desc, Icon }) => (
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

        {archTab === "landed" && (
          <div className="m-card">
            <span className="milestone-pill is-pos">{arch.milestones[0].status}</span>
            <ul className="m-list">
              {arch.milestones[0].items.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          </div>
        )}

        {archTab === "progress" && (
          <div className="m-card">
            <span className="milestone-pill is-accent">{arch.milestones[1].status}</span>
            <ul className="m-list">
              {arch.milestones[1].items.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section className="m-section is-surface">
        <span className="overline">{copy.ideas.articlesOverline}</span>
        <h2>{copy.ideas.articlesTitle}</h2>
        <p className="m-lead">{copy.ideas.articlesLead}</p>

        <div className="m-article-list">
          {copy.ideas.articles.map((art) => (
            <a key={art.num} className="m-article-item" href={art.href}>
              <span className="read-num">{art.num}</span>
              <div className="m-article-body">
                <strong>{art.title}</strong>
                <p>{art.desc}</p>
              </div>
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}

function MobileDevelopersView({ copy, lang }) {
  const dev = copy.developers;
  const repoUrl = dev.guides[0].href.split("/blob/")[0];
  const docsUrl = `${repoUrl}/blob/main/docs/README.md`;

  return (
    <div className="m-dev-page">
      <section className="m-page-head">
        <span className="overline">{dev.overline}</span>
        <h1>{dev.title}</h1>
        <p>{dev.lead}</p>
      </section>

      <section className="m-section is-surface m-dev-hero-section">
        <div className="m-dev-hero-stack">
          <div className="m-dev-repo">
            <span className="dev-badge">{dev.repoBadge}</span>
            <h3>{dev.repoTitle}</h3>
            <p>{dev.repoDesc}</p>
            <div className="m-dev-actions">
              <a
                className="m-btn m-btn-primary"
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {dev.repoPrimaryCta}
              </a>
              <a
                className="m-btn m-btn-secondary"
                href={docsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {dev.repoDocsCta}
              </a>
            </div>
          </div>
          <DeveloperNetworkCard lang={lang} />
        </div>
      </section>

      <section className="m-section m-dev-guides-section">
        <span className="overline">{dev.guidesOverline}</span>
        <h2>{dev.guidesTitle}</h2>
        <p className="m-lead">{dev.guidesLead}</p>

        <div className="m-article-list">
          {dev.guides.map((guide) => (
            <a
              key={guide.num}
              className="m-article-item"
              href={guide.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="read-num">{guide.num}</span>
              <div className="m-article-body">
                <strong>{guide.title}</strong>
                <p>{guide.desc}</p>
              </div>
              <span className="arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="m-section is-surface m-dev-community-section">
        <div className="m-forum-card">
          <div className="forum-head">
            <span className="overline">{dev.forumOverline}</span>
            <span className="forum-pill">
              <MessageSquarePlus size={12} />
              <span>{dev.forumBadge}</span>
            </span>
          </div>
          <h3>{dev.forumTitle}</h3>
          <p>{dev.forumDesc}</p>

          <div className="m-stack">
            {dev.forumChannels.map((ch) => {
              const isExternal = ch.href.startsWith("http");
              return (
                <a
                  key={ch.label}
                  className="m-forum-channel"
                  href={ch.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                >
                  <div>
                    <strong>{ch.label}</strong>
                    <span>{ch.desc}</span>
                  </div>
                  <ArrowUpRight size={15} />
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

export function MobileSite({ route, lang, onNavigate, onChangeLang }) {
  const copy = SITE_COPY[lang] || SITE_COPY.zh;
  const emailChannel = copy.developers.forumChannels.find((ch) => !ch.href.startsWith("http"));

  return (
    <div className="m-shell">
      <header className="m-topbar">
        <a
          className="m-brand"
          href={routeHref("home")}
          aria-label="FNB"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("home");
          }}
        >
          <span className="mark m-mark">
            <img src="/brand/fnb-mobile.svg" alt="" />
          </span>
          <span className="m-brand-text">
            <strong>FNB</strong>
            <small>{copy.brandSubShort}</small>
          </span>
        </a>

        <div className="m-top-actions">
          <div className="lang-switch m-lang-switch" role="group" aria-label="Language switcher">
            <button
              type="button"
              className={`lang-btn${lang === "zh" ? " is-active" : ""}`}
              aria-pressed={lang === "zh"}
              onClick={() => onChangeLang("zh")}
            >
              中
            </button>
            <button
              type="button"
              className={`lang-btn${lang === "en" ? " is-active" : ""}`}
              aria-pressed={lang === "en"}
              onClick={() => onChangeLang("en")}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      <main className="m-main" id="main" tabIndex="-1">
        {route === "home" && (
          <MobileHomeView copy={copy} lang={lang} onNavigate={onNavigate} />
        )}
        {route === "ideas" && <MobileIdeasView copy={copy} lang={lang} />}
        {route === "developers" && <MobileDevelopersView copy={copy} lang={lang} />}
        {route === "ops-network" && <NetworkAdminPage lang={lang} />}

        <footer className="m-footer">
          <div className="m-footer-links">
            {copy.footer.links.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
            {emailChannel ? <a href={emailChannel.href}>{emailChannel.label}</a> : null}
          </div>
          <div className="m-legal">{copy.footer.legal}</div>
        </footer>
      </main>

      <nav className="m-dock" aria-label="Mobile navigation">
        {copy.nav.map((item) => {
          const Icon = DOCK_ICONS[item.id] || Home;
          const active = route === item.id;
          return (
            <a
              key={item.id}
              href={routeHref(item.id)}
              className={`m-dock-item${active ? " is-active" : ""}`}
              aria-current={active ? "page" : undefined}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.id);
              }}
            >
              <span className="m-dock-icon">
                <Icon size={18} strokeWidth={active ? 2.2 : 1.75} />
                {active ? <span className="m-dock-dot" aria-hidden="true" /> : null}
              </span>
              <span>{item.mobileLabel}</span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}
