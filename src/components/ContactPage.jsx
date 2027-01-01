import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  Copy,
  FileText,
  Globe,
  Heart,
  Mail,
  QrCode,
  Sparkles,
  Users,
} from "lucide-react";
import { routeHref } from "../site-content";

export function isSupportLocaleOpen(lang) {
  return lang === "zh-Hans" || lang === "zh-Hant" || lang === "en";
}

function CompareTableBlock({ compare }) {
  if (!compare) return null;
  return (
    <div className="support-compare-wrap">
      <div className="support-compare-head">
        <h3>{compare.title}</h3>
        {compare.subtitle ? <p>{compare.subtitle}</p> : null}
      </div>
      <div className="support-compare-scroll">
        <table className="support-compare-table">
          <thead>
            <tr>
              <th>{compare.headers[0]}</th>
              <th className="is-donate">{compare.headers[1]}</th>
              <th className="is-sponsor">{compare.headers[2]}</th>
            </tr>
          </thead>
          <tbody>
            {compare.rows.map((row) => (
              <tr key={row.dim}>
                <td className="support-compare-dim">{row.dim}</td>
                <td>{row.donate}</td>
                <td>{row.sponsor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function RegionReservedSlot({ reserved, onBack, showBack = false, mobile = false }) {
  if (!reserved) return null;
  return (
    <div className="support-region-slot" role="note">
      <div className="support-region-icon">
        <Globe size={20} strokeWidth={1.75} />
      </div>
      <div className="support-region-body">
        <span className="support-region-badge">{reserved.badge}</span>
        <h3>{reserved.title}</h3>
        <p>{reserved.desc}</p>
        {showBack && onBack ? (
          <a
            className={mobile ? "m-btn m-btn-secondary" : "btn btn-secondary"}
            href={routeHref("contact")}
            onClick={(e) => {
              e.preventDefault();
              onBack();
            }}
          >
            <ArrowLeft size={15} />
            <span>{reserved.backCta}</span>
          </a>
        ) : null}
      </div>
    </div>
  );
}

function PaymentQrCard({ qr }) {
  const [missing, setMissing] = useState(false);

  return (
    <div className="donate-qr-bottom">
      <div className="donate-qr-head">
        <span className="donate-qr-kicker">{qr.kicker}</span>
        <h3>{qr.title}</h3>
        <p>{qr.lead}</p>
      </div>
      <div className="donate-qr-stage">
        <div className="donate-qr-frame">
          {!missing ? (
            <img
              src={qr.src}
              alt={qr.alt}
              loading="lazy"
              onError={() => setMissing(true)}
            />
          ) : (
            <div className="contact-qr-placeholder" role="status">
              <QrCode size={32} strokeWidth={1.6} />
              <strong>{qr.pendingLabel}</strong>
            </div>
          )}
        </div>
        <div className="donate-qr-meta">
          <span className="contact-qr-badge">{qr.channel}</span>
          <span className="donate-qr-scope">{qr.scopeNote}</span>
        </div>
      </div>
      <p className="donate-qr-footnote">{qr.note}</p>
    </div>
  );
}

function DonateView({ contact, lang, onNavigate, mobile }) {
  const headClass = mobile ? "m-page-head" : "page-head";
  const secBase = mobile ? "m-section" : "section";
  const secAlt = mobile ? "m-section is-surface" : "section alt";
  const Wrap = ({ children }) => (mobile ? <>{children}</> : <div className="wrap">{children}</div>);
  const open = isSupportLocaleOpen(lang);
  const page = contact.donatePage;

  return (
    <div className={mobile ? "m-contact-page" : "contact-page"}>
      <section className={headClass}>
        <Wrap>
          <a
            className="support-back-link"
            href={routeHref("contact")}
            onClick={(e) => {
              e.preventDefault();
              onNavigate("contact");
            }}
          >
            <ArrowLeft size={14} />
            <span>{page.backLabel}</span>
          </a>
          <span className="overline">{page.overline}</span>
          <h1>{page.title}</h1>
          <p className={mobile ? undefined : "section-lead"}>{page.lead}</p>
        </Wrap>
      </section>

      {!open ? (
        <section className={secAlt}>
          <Wrap>
            <RegionReservedSlot
              reserved={contact.regionReserved}
              showBack
              onBack={() => onNavigate("contact")}
              mobile={mobile}
            />
          </Wrap>
        </section>
      ) : (
        <>
          <section className={secAlt}>
            <Wrap>
              <CompareTableBlock compare={contact.compareTable} />
            </Wrap>
          </section>

          <section className={secBase}>
            <Wrap>
              <article className="donate-terms-card">
                <div className="donate-terms-head">
                  <span className="contact-track-icon">
                    <Heart size={16} strokeWidth={1.9} />
                  </span>
                  <div>
                    <span className="overline">{page.termsOverline}</span>
                    <h2>{page.termsTitle}</h2>
                  </div>
                </div>
                <div className="donate-terms-body">
                  {page.termsParagraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
                <div className="donate-terms-foot">
                  <a href={contact.policyDoc.href}>
                    <FileText size={14} />
                    <span>{page.policyLinkLabel}</span>
                  </a>
                </div>
              </article>

              <PaymentQrCard qr={page.qr} />
            </Wrap>
          </section>
        </>
      )}
    </div>
  );
}

function SponsorshipView({ contact, lang, onNavigate, mobile }) {
  const headClass = mobile ? "m-page-head" : "page-head";
  const secBase = mobile ? "m-section" : "section";
  const secAlt = mobile ? "m-section is-surface" : "section alt";
  const Wrap = ({ children }) => (mobile ? <>{children}</> : <div className="wrap">{children}</div>);
  const open = isSupportLocaleOpen(lang);
  const page = contact.sponsorPage;
  const f = page.form;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [org, setOrg] = useState("");
  const [track, setTrack] = useState(f.trackOptions[0]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  function buildSummary() {
    return [
      `${f.nameLabel}: ${name.trim() || "-"}`,
      `${f.phoneLabel}: ${phone.trim() || "-"}`,
      `${f.emailLabel}: ${email.trim() || "-"}`,
      `${f.orgLabel}: ${org.trim() || "-"}`,
      `${f.trackLabel}: ${track}`,
      `${f.messageLabel}:`,
      message.trim() || "-",
    ].join("\n");
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError(f.requiredHint);
      return;
    }
    setError("");
    const subject = encodeURIComponent(
      `${f.mailSubjectPrefix} - ${org.trim() || name.trim()}`,
    );
    const body = encodeURIComponent(buildSummary());
    window.location.href = `mailto:yao@fnbapp.net?subject=${subject}&body=${body}`;
  }

  async function handleCopy() {
    const text = buildSummary();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className={mobile ? "m-contact-page" : "contact-page"}>
      <section className={headClass}>
        <Wrap>
          <a
            className="support-back-link"
            href={routeHref("contact")}
            onClick={(e) => {
              e.preventDefault();
              onNavigate("contact");
            }}
          >
            <ArrowLeft size={14} />
            <span>{page.backLabel}</span>
          </a>
          <span className="overline">{page.overline}</span>
          <h1>{page.title}</h1>
          <p className={mobile ? undefined : "section-lead"}>{page.lead}</p>
        </Wrap>
      </section>

      {!open ? (
        <section className={secAlt}>
          <Wrap>
            <RegionReservedSlot
              reserved={contact.regionReserved}
              showBack
              onBack={() => onNavigate("contact")}
              mobile={mobile}
            />
          </Wrap>
        </section>
      ) : (
        <>
          <section className={secAlt}>
            <Wrap>
              <CompareTableBlock compare={contact.compareTable} />
            </Wrap>
          </section>

          <section className={secBase}>
            <Wrap>
              <div className={mobile ? "m-stack" : "contact-coop-grid"}>
                {contact.coopItems.map((item) => (
                  <article key={item.num} className="contact-coop-card">
                    <span className="cap-num">{item.num}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </article>
                ))}
              </div>

              <div className="sponsor-form-card">
                <div className="sponsor-form-head">
                  <span className="overline">{f.overline}</span>
                  <h2>{f.title}</h2>
                  <p>{f.lead}</p>
                </div>

                <form className="sponsor-form" onSubmit={handleSubmit} noValidate>
                  <div className="sponsor-form-grid">
                    <label className="sponsor-field">
                      <span>
                        {f.nameLabel} <em>*</em>
                      </span>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={f.namePlaceholder}
                        required
                      />
                    </label>

                    <label className="sponsor-field">
                      <span>{f.phoneLabel}</span>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={f.phonePlaceholder}
                      />
                    </label>

                    <label className="sponsor-field">
                      <span>
                        {f.emailLabel} <em>*</em>
                      </span>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={f.emailPlaceholder}
                        required
                      />
                    </label>

                    <label className="sponsor-field">
                      <span>{f.orgLabel}</span>
                      <input
                        type="text"
                        value={org}
                        onChange={(e) => setOrg(e.target.value)}
                        placeholder={f.orgPlaceholder}
                      />
                    </label>
                  </div>

                  <div className="sponsor-field">
                    <span>{f.trackLabel}</span>
                    <div className="sponsor-track-chips" role="radiogroup" aria-label={f.trackLabel}>
                      {f.trackOptions.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          role="radio"
                          aria-checked={track === opt}
                          className={`sponsor-chip${track === opt ? " is-active" : ""}`}
                          onClick={() => setTrack(opt)}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <label className="sponsor-field">
                    <span>{f.messageLabel}</span>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={f.messagePlaceholder}
                    />
                  </label>

                  {error ? (
                    <p className="sponsor-form-error" role="alert">
                      {error}
                    </p>
                  ) : null}

                  <div className="sponsor-form-actions">
                    <button
                      type="submit"
                      className={mobile ? "m-btn m-btn-primary" : "btn btn-primary"}
                    >
                      <Mail size={15} />
                      <span>{f.submitCta}</span>
                    </button>
                    <button
                      type="button"
                      className={mobile ? "m-btn m-btn-secondary" : "btn btn-secondary"}
                      onClick={handleCopy}
                    >
                      {copied ? <Check size={15} /> : <Copy size={15} />}
                      <span>{copied ? f.copiedCta : f.copyCta}</span>
                    </button>
                  </div>

                  <p className="sponsor-form-note">
                    {f.footnote}{" "}
                    <a href={contact.policyDoc.href}>{contact.policyDoc.shortCta} →</a>
                  </p>
                </form>
              </div>
            </Wrap>
          </section>
        </>
      )}
    </div>
  );
}

export function ContactPage({ copy, lang = "zh-Hans", route = "contact", onNavigate, mobile = false }) {
  const contact = copy.contact;
  if (!contact) return null;

  if (route === "donate") {
    return <DonateView contact={contact} lang={lang} onNavigate={onNavigate} mobile={mobile} />;
  }
  if (route === "sponsorship") {
    return <SponsorshipView contact={contact} lang={lang} onNavigate={onNavigate} mobile={mobile} />;
  }

  const headClass = mobile ? "m-page-head" : "page-head";
  const secBase = mobile ? "m-section" : "section";
  const secAlt = mobile ? "m-section is-surface" : "section alt";
  const Wrap = ({ children }) => (mobile ? <>{children}</> : <div className="wrap">{children}</div>);
  const open = isSupportLocaleOpen(lang);

  return (
    <div className={mobile ? "m-contact-page" : "contact-page"}>
      <section className={headClass}>
        <Wrap>
          <span className="overline">{contact.overline}</span>
          <h1>{contact.title}</h1>
          <p className={mobile ? undefined : "section-lead"}>{contact.lead}</p>
        </Wrap>
      </section>

      <section className={secAlt} id={mobile ? "m-contact-channels" : "channels"}>
        <Wrap>
          <span className="overline">{contact.channelsOverline}</span>
          <h2>{contact.channelsTitle}</h2>
          <p className={mobile ? "m-lead" : "section-lead"}>{contact.channelsLead}</p>

          <div className={mobile ? "m-stack" : "contact-channel-grid"}>
            {contact.channels.map((ch) => {
              const isExternal = ch.href.startsWith("http");
              return (
                <a
                  key={ch.label}
                  className="contact-channel-card"
                  href={ch.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                >
                  <div className="contact-channel-top">
                    <span className="contact-channel-tag">{ch.tag}</span>
                    <ArrowUpRight size={15} />
                  </div>
                  <h3>{ch.label}</h3>
                  <p>{ch.desc}</p>
                  <span className="contact-channel-value">{ch.value}</span>
                </a>
              );
            })}
          </div>
        </Wrap>
      </section>

      <section className={secBase} id={mobile ? "m-sponsorship" : "sponsorship"}>
        <Wrap>
          <span className="overline">{contact.supportOverline}</span>
          <h2>{contact.supportTitle}</h2>
          <p className={mobile ? "m-lead" : "section-lead"}>{contact.supportLead}</p>

          {!open ? (
            <RegionReservedSlot reserved={contact.regionReserved} mobile={mobile} />
          ) : (
            <>
              <div className={mobile ? "m-stack" : "contact-track-grid"}>
                <article className="contact-track-card is-donate">
                  <div className="contact-track-head">
                    <span className="contact-track-icon">
                      <Heart size={16} strokeWidth={1.9} />
                    </span>
                    <span className="contact-track-pill">{contact.donation.badge}</span>
                  </div>
                  <h3>{contact.donation.title}</h3>
                  <p>{contact.donation.desc}</p>
                  <ul className="contact-track-points">
                    {contact.donation.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  <div className="contact-track-foot">
                    <a
                      className={mobile ? "m-btn m-btn-primary" : "btn btn-primary"}
                      href={routeHref("donate")}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate("donate");
                      }}
                    >
                      <span>{contact.donation.entryCta}</span>
                      <ArrowRight size={15} />
                    </a>
                  </div>
                </article>

                <article className="contact-track-card is-sponsor">
                  <div className="contact-track-head">
                    <span className="contact-track-icon">
                      <Building2 size={16} strokeWidth={1.9} />
                    </span>
                    <span className="contact-track-pill">{contact.sponsorship.badge}</span>
                  </div>
                  <h3>{contact.sponsorship.title}</h3>
                  <p>{contact.sponsorship.desc}</p>
                  <ul className="contact-track-points">
                    {contact.sponsorship.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  <div className="contact-track-foot">
                    <a
                      className={mobile ? "m-btn m-btn-secondary" : "btn btn-secondary"}
                      href={routeHref("sponsorship")}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate("sponsorship");
                      }}
                    >
                      <span>{contact.sponsorship.entryCta}</span>
                      <ArrowRight size={15} />
                    </a>
                  </div>
                </article>
              </div>

              <div className="contact-policy-callout">
                <div className="contact-policy-main">
                  <FileText size={18} strokeWidth={1.85} />
                  <div>
                    <strong>{contact.policyDoc.title}</strong>
                    <p>{contact.policyDoc.desc}</p>
                  </div>
                </div>
                <a className={mobile ? "m-btn m-btn-secondary" : "btn btn-secondary"} href={contact.policyDoc.href}>
                  {contact.policyDoc.cta}
                </a>
              </div>
            </>
          )}
        </Wrap>
      </section>

      {open ? (
        <section className={secAlt} id={mobile ? "m-donor-wall" : "donor-wall"}>
          <Wrap>
            <span className="overline">{contact.wallOverline}</span>
            <h2>{contact.wallTitle}</h2>
            <p className={mobile ? "m-lead" : "section-lead"}>{contact.wallLead}</p>

            <div className="contact-wall-card">
              <div className="contact-wall-head">
                <span className="contact-wall-icon">
                  <Users size={17} strokeWidth={1.85} />
                </span>
                <div>
                  <strong>{contact.wallEmptyTitle}</strong>
                  <p>{contact.wallEmptyDesc}</p>
                </div>
              </div>
              <div className="contact-wall-rules">
                <span className="contact-wall-chip">
                  <Sparkles size={13} />
                  <span>{contact.wallNamedRule}</span>
                </span>
                <span className="contact-wall-chip">{contact.wallAnonRule}</span>
              </div>
            </div>
          </Wrap>
        </section>
      ) : null}
    </div>
  );
}
