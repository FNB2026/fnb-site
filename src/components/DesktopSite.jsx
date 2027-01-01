import React from "react";
import { ArrowUpRight, MessageSquarePlus } from "lucide-react";
import { HeroTopologyVisual } from "./HeroTopologyVisual";
import { LiveExperienceStage } from "./LiveExperienceStage";
import { ParadigmComparison } from "./ParadigmComparison";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { DownloadShowcase } from "./DownloadShowcase";
import { DeveloperNetworkCard } from "./DeveloperNetworkCard";
import { NetworkAdminPage } from "./NetworkAdminPage";
import { ContactPage } from "./ContactPage";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { CnBeianBar } from "./CnBeianBar";
import { getLocaleMeta, getSiteCopy, routeHref } from "../site-content";

function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function HomePage({ copy, lang, onNavigate }) {
  return (
    <>
      <section className="hero is-home-compact" id="top">
        <div className="wrap">
          <div>
            <div className="eyebrow">{copy.hero.eyebrow}</div>
            <h1>
              {copy.hero.titleLine1}
              <br />
              {copy.hero.titleLine2}
              <br />
              <em>{copy.hero.titleEm}</em>
            </h1>
            <p className="intro">{copy.hero.intro}</p>
            <div className="actions">
              <a
                className="btn btn-primary"
                href="#downloads"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId("downloads");
                }}
              >
                {copy.hero.primaryCta} <span aria-hidden="true">↓</span>
              </a>
              <a
                className="btn btn-secondary"
                href="#experience"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId("experience");
                }}
              >
                {copy.hero.demoCta} <span aria-hidden="true">↓</span>
              </a>
              <a
                className="btn btn-secondary"
                href={routeHref("features")}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("features");
                }}
              >
                {copy.hero.featuresCta}
              </a>
            </div>
            <p className="hero-fine">
              <a
                href="#downloads"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId("downloads");
                }}
              >
                {copy.hero.fine}
              </a>
            </p>
          </div>
          <HeroTopologyVisual lang={lang} />
        </div>
      </section>

      <section className="section alt is-home-downloads" id="downloads">
        <div className="wrap">
          <span className="overline">{copy.downloads.overline}</span>
          <h2>{copy.downloads.title}</h2>
          <p className="section-lead">{copy.downloads.lead}</p>

          <DownloadShowcase lang={lang} />

          <div className="onboard-block" id="onboarding">
            <div className="onboard-head">
              <span className="overline">{copy.downloads.guideOverline}</span>
              <h3>{copy.downloads.guideTitle}</h3>
              <p>{copy.downloads.guideLead}</p>
            </div>
            <div className="onboard-grid">
              {copy.downloads.steps.map((step) => (
                <article key={step.num} className="onboard-card">
                  <span className="onboard-num">{step.num}</span>
                  <h4>{step.title}</h4>
                  <p>{step.desc}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="cross-callout">
            <div>
              <p>{copy.downloads.devLinkHint}</p>
            </div>
            <a
              className="btn btn-secondary"
              href={routeHref("developers")}
              onClick={(e) => {
                e.preventDefault();
                onNavigate("developers");
              }}
            >
              {copy.downloads.devLinkCta}
            </a>
          </div>
        </div>
      </section>

      <section className="section" id="experience">
        <div className="wrap">
          <span className="overline">{copy.experience.overline}</span>
          <h2>{copy.experience.title}</h2>
          <p className="section-lead">{copy.experience.lead}</p>

          <LiveExperienceStage lang={lang} />

          <p className="concept">{copy.experience.concept}</p>
        </div>
      </section>

      <section className="section alt is-compact-section" id="highlights">
        <div className="wrap">
          <span className="overline">{copy.homeHighlights.overline}</span>
          <h2>{copy.homeHighlights.title}</h2>
          <p className="section-lead">{copy.homeHighlights.lead}</p>

          <div className="home-highlights-grid">
            {copy.homeHighlights.items.map((item) => (
              <a
                key={item.route}
                className="home-hl-card"
                href={routeHref(item.route)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.route);
                }}
              >
                <span className="home-hl-tag">{item.tag}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <span className="home-hl-cta">{item.cta}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {copy.faq ? (
        <section className="section" id="faq">
          <div className="wrap">
            <span className="overline">{copy.faq.overline}</span>
            <h2>{copy.faq.title}</h2>
            <p className="section-lead">{copy.faq.lead}</p>

            <div className="read-list faq-list">
              {copy.faq.items.map((item) => (
                <article key={item.q} className="read-item faq-item">
                  <div className="faq-main">
                    <strong>{item.q}</strong>
                    <p>{item.a}</p>
                  </div>
                </article>
              ))}
            </div>

            <p className="faq-more">
              <a href={copy.faq.supportHref}>{copy.faq.supportCta}</a>
            </p>
          </div>
        </section>
      ) : null}
    </>
  );
}

function FeaturesPage({ copy, lang, onNavigate }) {
  const feat = copy.features;
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <span className="overline">{feat.overline}</span>
          <h1>{feat.title}</h1>
          <p className="section-lead">{feat.lead}</p>
        </div>
      </section>

      <section className="section alt is-compact-section" id="paradigm">
        <div className="wrap">
          <span className="overline">{copy.comparison.overline}</span>
          <h2>{copy.comparison.title}</h2>
          <p className="section-lead">{copy.comparison.lead}</p>

          <ParadigmComparison copy={copy.comparison} />
        </div>
      </section>

      <section className="section is-compact-section" id="capabilities">
        <div className="wrap">
          <span className="overline">{feat.capOverline}</span>
          <h2>{feat.capTitle}</h2>
          <p className="section-lead">{feat.capLead}</p>

          <div className="cap-grid">
            {feat.capabilities.map((item) => (
              <article key={item.num} className="cap-card">
                <span className="cap-num">{item.num}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt" id="architecture">
        <div className="wrap">
          <span className="overline">{feat.archOverline}</span>
          <h2>{feat.archTitle}</h2>
          <p className="section-lead">{feat.archLead}</p>
          <ArchitectureDiagram lang={lang} />

          <div className="cross-callout">
            <div>
              <strong>{feat.nextTitle}</strong>
              <p>{feat.nextDesc}</p>
            </div>
            <a
              className="btn btn-primary"
              href={routeHref("ideas")}
              onClick={(e) => {
                e.preventDefault();
                onNavigate("ideas");
              }}
            >
              {feat.nextCta}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function IdeasPage({ copy }) {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <span className="overline">{copy.ideas.overline}</span>
          <h1>{copy.ideas.title}</h1>
          <p className="section-lead">{copy.ideas.lead}</p>
        </div>
      </section>

      <section className="section alt is-compact-section" id="vision">
        <div className="wrap">
          <span className="overline">WHY FNB</span>
          <h2>{copy.ideas.principlesTitle}</h2>
          {copy.ideas.principlesLead ? (
            <p className="section-lead">{copy.ideas.principlesLead}</p>
          ) : null}
          <div className="principles-grid">
            {copy.ideas.principles.map((item, idx) => (
              <article key={item.title} className="principle-card">
                <span className="principle-num">{String(idx + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section is-compact-section" id="future">
        <div className="wrap">
          <span className="overline">{copy.ideas.futureOverline}</span>
          <h2>{copy.ideas.futureTitle}</h2>
          <p className="section-lead">{copy.ideas.futureLead}</p>

          <div className="horizon-grid">
            {copy.ideas.futureHorizons.map((item) => (
              <article key={item.stage} className="horizon-card">
                <span className="horizon-stage">{item.stage}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>

          <blockquote className="vision-quote">
            <p>{copy.ideas.manifestoQuote}</p>
            <cite>{copy.ideas.manifestoSource}</cite>
          </blockquote>
        </div>
      </section>

      <section className="section alt" id="articles">
        <div className="wrap">
          <span className="overline">{copy.ideas.articlesOverline}</span>
          <h2>{copy.ideas.articlesTitle}</h2>
          <p className="section-lead">{copy.ideas.articlesLead}</p>
          <div className="read-list">
            {copy.ideas.articles.map((art) => (
              <a key={art.num} className="read-item" href={art.href}>
                <div className="read-main">
                  <span className="read-num">{art.num}</span>
                  <div>
                    <strong>{art.title}</strong>
                    <p>{art.desc}</p>
                  </div>
                </div>
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function DevelopersPage({ copy, lang }) {
  const dev = copy.developers;
  const repoUrl = dev.guides[0].href.split("/blob/")[0];
  const docsUrl = `${repoUrl}/blob/main/docs/README.md`;

  return (
    <div className="dev-page">
      <section className="page-head">
        <div className="wrap">
          <span className="overline">{dev.overline}</span>
          <h1>{dev.title}</h1>
          <p className="section-lead">{dev.lead}</p>
        </div>
      </section>

      <section className="section alt dev-hero-band" id="open-repo">
        <div className="wrap dev-hero-stack">
          <div className="dev-repo-card">
            <div className="dev-repo-main">
              <span className="dev-badge">{dev.repoBadge}</span>
              <h2>{dev.repoTitle}</h2>
              <p>{dev.repoDesc}</p>
            </div>
            <div className="dev-repo-actions">
              <a
                className="btn btn-primary"
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {dev.repoPrimaryCta}
              </a>
              <a
                className="btn btn-secondary"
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

      <section className="section dev-guides-section" id="guides">
        <div className="wrap">
          <span className="overline">{dev.guidesOverline}</span>
          <h2>{dev.guidesTitle}</h2>
          <p className="section-lead">{dev.guidesLead}</p>

          <div className="read-list">
            {dev.guides.map((guide) => (
              <a
                key={guide.num}
                className="read-item"
                href={guide.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="read-main">
                  <span className="read-num">{guide.num}</span>
                  <div>
                    <strong>{guide.title}</strong>
                    <p>{guide.desc}</p>
                  </div>
                </div>
                <span className="arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt dev-community-section" id="community">
        <div className="wrap">
          <div className="forum-card">
            <div className="forum-head">
              <span className="overline">{dev.forumOverline}</span>
              <span className="forum-pill">
                <MessageSquarePlus size={13} />
                <span>{dev.forumBadge}</span>
              </span>
            </div>
            <h2>{dev.forumTitle}</h2>
            <p>{dev.forumDesc}</p>

            <div className="forum-channels">
              {dev.forumChannels.map((ch) => {
                const isExternal = ch.href.startsWith("http");
                return (
                  <a
                    key={ch.label}
                    className="forum-channel"
                    href={ch.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                  >
                    <div className="forum-channel-top">
                      <strong>{ch.label}</strong>
                      <ArrowUpRight size={15} />
                    </div>
                    <span>{ch.desc}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function DesktopSite({ route, lang, onNavigate, onChangeLang }) {
  const copy = getSiteCopy(lang);
  const meta = getLocaleMeta(lang);
  const isFallback = meta.coverage !== "full";
  const emailChannel = copy.developers.forumChannels.find((ch) => !ch.href.startsWith("http"));

  return (
    <>
      <a className="skip" href="#main">
        {copy.skipToContent}
      </a>
      <header className="topbar">
        <div className="wrap topinner">
          <a
            className="brand"
            href={routeHref("home")}
            aria-label="FNB"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("home");
            }}
          >
            <span className="mark">
              <img src="/brand/fnb-mobile.svg" alt="" />
            </span>
            <span className="brandtype">
              <strong>FNB</strong>
              <small>{copy.brandSub}</small>
            </span>
          </a>

          <div className="top-right">
            <nav className="nav" aria-label="Main navigation">
              {copy.nav.map((item) => {
                const active =
                  route === item.id ||
                  (item.id === "contact" && (route === "donate" || route === "sponsorship"));
                return (
                  <a
                    key={item.id}
                    href={routeHref(item.id)}
                    className={`nav-link${active ? " is-active" : ""}`}
                    aria-current={active ? "page" : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
            <LanguageSwitcher lang={lang} onChangeLang={onChangeLang} />
          </div>
        </div>
      </header>

      <main id="main" tabIndex="-1">
        {isFallback ? (
          <div className="locale-fallback-bar" role="status">
            <div className="wrap">
              <strong>{meta.nativeName}</strong>
              <span>{copy.switcher.fallbackBanner}</span>
            </div>
          </div>
        ) : null}
        {route === "home" && <HomePage copy={copy} lang={lang} onNavigate={onNavigate} />}
        {route === "features" && <FeaturesPage copy={copy} lang={lang} onNavigate={onNavigate} />}
        {route === "ideas" && <IdeasPage copy={copy} />}
        {route === "developers" && <DevelopersPage copy={copy} lang={lang} />}
        {(route === "contact" || route === "donate" || route === "sponsorship") && (
          <ContactPage copy={copy} lang={lang} route={route} onNavigate={onNavigate} />
        )}
        {route === "ops-network" && <NetworkAdminPage lang={lang} />}
      </main>

      <footer className="footer">
        <div className="wrap">
          <div className="foot">
            <a
              href={routeHref("home")}
              className="brand"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("home");
              }}
            >
              <span className="mark">
                <img src="/brand/fnb-mobile.svg" alt="" />
              </span>
              <span className="brandtype">
                <strong>FNB</strong>
                <small>{copy.brandSub}</small>
              </span>
            </a>
            <div className="foot-links">
              <nav aria-label="Footer navigation">
                {copy.nav.map((item) => (
                  <a
                    key={item.id}
                    href={routeHref(item.id)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                  >
                    {item.label}
                  </a>
                ))}
                {emailChannel ? <a href={emailChannel.href}>{emailChannel.label}</a> : null}
              </nav>
              <nav aria-label={copy.footer.legalNavAria || "Legal and account"}>
                {copy.footer.links.map((link) => (
                  <a key={link.href} href={link.href}>
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>
          </div>
          <div className="legal">{copy.footer.legal}</div>
          <CnBeianBar />
        </div>
      </footer>
    </>
  );
}
