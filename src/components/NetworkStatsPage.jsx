import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Activity,
  Check,
  Copy,
  Cpu,
  Globe,
  Layers,
  RefreshCw,
  Radio,
  Server,
  ShieldCheck,
} from "lucide-react";
import { SITE_COPY } from "../site-content";

const STATS_URL = import.meta.env.VITE_NETWORK_STATS_URL || "/api/network/stats";
const FETCH_TIMEOUT_MS = 8000;
const NODE_CLASS_ORDER = ["nas_server", "desktop_native", "pocket_node", "other"];
const ENV_EXAMPLE = "FNB_PUBLIC_BEACON=true";

function toCount(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : 0;
}

function toCountMap(raw) {
  const out = {};
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
  for (const [key, value] of Object.entries(raw)) {
    if (typeof value === "number" && Number.isFinite(value) && value >= 0) {
      out[String(key)] = value;
    }
  }
  return out;
}

function normalizeStats(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const rawByClass =
    raw.by_node_class && typeof raw.by_node_class === "object" ? raw.by_node_class : {};
  const byNodeClass = {};
  for (const key of NODE_CLASS_ORDER) {
    byNodeClass[key] = toCount(rawByClass[key]);
  }
  const ratioRaw = raw.federation_ratio_24h;
  const ratio =
    typeof ratioRaw === "number" && Number.isFinite(ratioRaw)
      ? Math.min(1, Math.max(0, ratioRaw))
      : 0;
  return {
    active_24h: toCount(raw.active_24h),
    active_7d: toCount(raw.active_7d),
    active_30d: toCount(raw.active_30d),
    federation_active_24h: toCount(raw.federation_active_24h),
    federation_ratio_24h: ratio,
    by_node_class: byNodeClass,
    by_version: toCountMap(raw.by_version),
    by_os_arch: toCountMap(raw.by_os_arch),
    updated_at: typeof raw.updated_at === "string" ? raw.updated_at : "",
  };
}

function formatNumber(value, lang) {
  try {
    return new Intl.NumberFormat(lang === "en" ? "en-US" : "zh-CN").format(value);
  } catch {
    return String(value);
  }
}

function formatPercent(ratio) {
  const value = Number.isFinite(ratio) ? ratio * 100 : 0;
  const rounded = Math.round(value * 10) / 10;
  return `${Number.isInteger(rounded) ? rounded.toFixed(0) : rounded.toFixed(1)}%`;
}

function formatUpdatedAt(value, lang) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  try {
    return date.toLocaleString(lang === "en" ? "en-US" : "zh-CN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return date.toISOString();
  }
}

function sortCountEntries(map) {
  return Object.entries(map).sort((a, b) => {
    if (b[1] !== a[1]) return b[1] - a[1];
    return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0;
  });
}

function DistributionBars({ entries, total, labelFor, emptyText, lang }) {
  if (!entries.length || total <= 0) {
    return <p className="network-empty-line">{emptyText}</p>;
  }
  return (
    <div className="network-bars">
      {entries.map(([key, count]) => {
        const percent = total > 0 ? Math.round((count / total) * 1000) / 10 : 0;
        const width = count > 0 ? Math.max(percent, 2) : 0;
        return (
          <div className="network-bar-row" key={key}>
            <div className="network-bar-meta">
              <span className="network-bar-label">{labelFor ? labelFor(key) : key}</span>
              <span className="network-bar-value">
                {formatNumber(count, lang)} · {formatNumber(percent, lang)}%
              </span>
            </div>
            <div className="network-bar-track" aria-hidden="true">
              <span className="network-bar-fill" style={{ width: `${width}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function LoadingSkeleton({ loadingLabel }) {
  return (
    <div className="network-loading" aria-busy="true" aria-label={loadingLabel}>
      <div className="network-skeleton-grid">
        {[0, 1, 2, 3].map((idx) => (
          <div key={idx} className="network-skeleton network-skeleton-card" />
        ))}
      </div>
      <div className="network-skeleton network-skeleton-block" />
      <div className="network-skeleton network-skeleton-block" />
    </div>
  );
}

function TransparencyCard({ n, lang, updatedAt, onRefresh }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const copyEnv = async () => {
    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(ENV_EXAMPLE);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = ENV_EXAMPLE;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        ok = document.execCommand("copy");
        document.body.removeChild(textarea);
      } catch {
        ok = false;
      }
    }
    setCopied(ok);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 2000);
  };

  const updatedText = updatedAt
    ? formatUpdatedAt(updatedAt, lang) || n.transparency.unavailableTime
    : n.transparency.unavailableTime;

  return (
    <article className="network-transparency">
      <div className="network-transparency-head">
        <h3>
          <ShieldCheck size={18} />
          <span>{n.transparency.title}</span>
        </h3>
        <div className="network-transparency-meta">
          <span className="network-updated">
            {n.transparency.updatedLabel}
            {lang === "en" ? ": " : "："}
            {updatedText}
          </span>
          {onRefresh ? (
            <button type="button" className="network-refresh-btn" onClick={onRefresh}>
              <RefreshCw size={13} />
              <span>{n.transparency.refresh}</span>
            </button>
          ) : null}
        </div>
      </div>

      <ul className="network-points">
        {n.transparency.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>

      <div className="network-enable">
        <strong>{n.transparency.enableTitle}</strong>
        <p>{n.transparency.enableDesc}</p>
        <div className="network-env-row">
          <code>{ENV_EXAMPLE}</code>
          <button
            type="button"
            className={`network-copy-btn${copied ? " is-copied" : ""}`}
            onClick={copyEnv}
          >
            {copied ? <Check size={13} /> : <Copy size={13} />}
            <span>{copied ? n.transparency.copied : n.transparency.copy}</span>
          </button>
        </div>
        <p className="network-disable-note">{n.transparency.disableNote}</p>
      </div>
    </article>
  );
}

export function NetworkStatsPage({ lang = "zh" }) {
  const copy = SITE_COPY[lang] || SITE_COPY.zh;
  const n = copy.network;
  const [status, setStatus] = useState("loading");
  const [stats, setStats] = useState(null);
  const [refreshTick, setRefreshTick] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    let timedOut = false;
    const timeoutId = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, FETCH_TIMEOUT_MS);

    setStatus("loading");
    setStats(null);

    fetch(STATS_URL, {
      method: "GET",
      headers: { Accept: "application/json" },
      signal: controller.signal,
      cache: "no-store",
    })
      .then((response) => {
        if (!response.ok) throw new Error(`stats_http_${response.status}`);
        return response.json();
      })
      .then((data) => {
        if (!active) return;
        const normalized = normalizeStats(data);
        if (!normalized || normalized.active_30d <= 0) {
          setStats(normalized);
          setStatus("empty");
          return;
        }
        setStats(normalized);
        setStatus("ready");
      })
      .catch(() => {
        if (!active) return;
        setStats(null);
        setStatus(timedOut ? "empty" : "error");
      })
      .finally(() => {
        window.clearTimeout(timeoutId);
      });

    return () => {
      active = false;
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, [refreshTick]);

  const retry = useCallback(() => setRefreshTick((tick) => tick + 1), []);

  const classTotal = stats
    ? NODE_CLASS_ORDER.reduce((sum, key) => sum + stats.by_node_class[key], 0)
    : 0;
  const classEntries = stats
    ? NODE_CLASS_ORDER.map((key) => [key, stats.by_node_class[key]])
    : [];
  const versionEntries = stats ? sortCountEntries(stats.by_version) : [];
  const versionTotal = versionEntries.reduce((sum, [, count]) => sum + count, 0);
  const archEntries = stats ? sortCountEntries(stats.by_os_arch) : [];
  const archTotal = archEntries.reduce((sum, [, count]) => sum + count, 0);

  const labelNodeClass = (key) => n.nodeClassLabels[key] || key;
  const labelOther = (key) => (key === "other" ? n.distributions.otherLabel : key);

  return (
    <div className="network-page">
      <section className="page-head network-head">
        <div className="wrap">
          <span className="overline">{n.overline}</span>
          <h1>{n.title}</h1>
          <p className="section-lead">{n.lead}</p>
          <p className="network-status-note">{n.statusNote}</p>
        </div>
      </section>

      <section className="section network-body">
        <div className="wrap">
          {status === "loading" ? <LoadingSkeleton loadingLabel={n.loading} /> : null}

          {status === "ready" && stats ? (
            <>
              <div className="network-kpi-grid">
                <article className="network-kpi-card is-accent">
                  <div className="network-kpi-top">
                    <span>{n.kpis.active24h.label}</span>
                    <span className="network-kpi-icon">
                      <Activity size={16} strokeWidth={1.9} />
                    </span>
                  </div>
                  <div className="network-kpi-value">
                    {formatNumber(stats.active_24h, lang)}
                  </div>
                  <div className="network-kpi-sub">{n.kpis.active24h.hint}</div>
                </article>

                <article className="network-kpi-card">
                  <div className="network-kpi-top">
                    <span>{n.kpis.active7d.label}</span>
                    <span className="network-kpi-icon">
                      <Server size={16} strokeWidth={1.9} />
                    </span>
                  </div>
                  <div className="network-kpi-value">
                    {formatNumber(stats.active_7d, lang)}
                  </div>
                  <div className="network-kpi-sub">{n.kpis.active7d.hint}</div>
                </article>

                <article className="network-kpi-card">
                  <div className="network-kpi-top">
                    <span>{n.kpis.active30d.label}</span>
                    <span className="network-kpi-icon">
                      <Layers size={16} strokeWidth={1.9} />
                    </span>
                  </div>
                  <div className="network-kpi-value">
                    {formatNumber(stats.active_30d, lang)}
                  </div>
                  <div className="network-kpi-sub">{n.kpis.active30d.hint}</div>
                </article>

                <article className="network-kpi-card">
                  <div className="network-kpi-top">
                    <span>{n.kpis.federationRatio.label}</span>
                    <span className="network-kpi-icon">
                      <Globe size={16} strokeWidth={1.9} />
                    </span>
                  </div>
                  <div className="network-kpi-value">
                    {formatPercent(stats.federation_ratio_24h)}
                  </div>
                  <div className="network-kpi-sub">
                    {n.kpis.federationRatio.hint} ·{" "}
                    {formatNumber(stats.federation_active_24h, lang)} /{" "}
                    {formatNumber(stats.active_24h, lang)}
                  </div>
                </article>
              </div>

              <div className="network-dist-grid">
                <article className="network-card">
                  <h3>{n.distributions.nodeClassTitle}</h3>
                  <p className="network-card-lead">{n.distributions.nodeClassLead}</p>
                  <DistributionBars
                    entries={classEntries}
                    total={classTotal}
                    labelFor={labelNodeClass}
                    emptyText={n.distributions.empty}
                    lang={lang}
                  />
                </article>

                <article className="network-card">
                  <h3>{n.distributions.versionTitle}</h3>
                  <p className="network-card-lead">{n.distributions.versionLead}</p>
                  <div className="network-subblock">
                    <h4 className="network-subblock-title">
                      <Cpu size={14} />
                      <span>{n.distributions.versionLabel}</span>
                    </h4>
                    <DistributionBars
                      entries={versionEntries}
                      total={versionTotal}
                      labelFor={labelOther}
                      emptyText={n.distributions.empty}
                      lang={lang}
                    />
                  </div>
                  <div className="network-subblock">
                    <h4 className="network-subblock-title">
                      <Globe size={14} />
                      <span>{n.distributions.osArchLabel}</span>
                    </h4>
                    <DistributionBars
                      entries={archEntries}
                      total={archTotal}
                      labelFor={labelOther}
                      emptyText={n.distributions.empty}
                      lang={lang}
                    />
                  </div>
                </article>
              </div>
            </>
          ) : null}

          {status === "empty" || status === "error" ? (
            <div className="network-empty-card" role="status">
              <span className="network-empty-icon">
                <Radio size={20} strokeWidth={1.8} />
              </span>
              <h2>{n.emptyTitle}</h2>
              <p>{n.emptyText}</p>
              <p className="network-empty-hint">{n.emptyHint}</p>
              <button type="button" className="network-refresh-btn" onClick={retry}>
                <RefreshCw size={13} />
                <span>{n.transparency.refresh}</span>
              </button>
            </div>
          ) : null}

          {status !== "loading" ? (
            <TransparencyCard
              n={n}
              lang={lang}
              updatedAt={status === "ready" && stats ? stats.updated_at : ""}
              onRefresh={retry}
            />
          ) : null}
        </div>
      </section>
    </div>
  );
}

export default NetworkStatsPage;
