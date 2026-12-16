import React, { useCallback, useEffect, useState } from "react";
import { Activity, Layers, RefreshCw, Server, ShieldCheck } from "lucide-react";
import { SITE_COPY } from "../site-content";

const STATS_URL = import.meta.env.VITE_NETWORK_STATS_URL || "/api/network/stats";
const FETCH_TIMEOUT_MS = 8000;

function toCount(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : 0;
}

function normalizePublicStats(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  return {
    active_24h: toCount(raw.active_24h),
    active_7d: toCount(raw.active_7d),
    active_30d: toCount(raw.active_30d),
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

export function DeveloperNetworkCard({ lang = "zh" }) {
  const copy = (SITE_COPY[lang] || SITE_COPY.zh).developers.networkCard;
  const [status, setStatus] = useState("loading");
  const [stats, setStats] = useState(null);
  const [tick, setTick] = useState(0);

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
        const normalized = normalizePublicStats(data);
        if (!normalized) {
          setStats(null);
          setStatus("error");
          return;
        }
        setStats(normalized);
        if (normalized.active_24h <= 0 && normalized.active_7d <= 0 && normalized.active_30d <= 0) {
          setStatus("empty");
          return;
        }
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
  }, [tick]);

  const refresh = useCallback(() => setTick((value) => value + 1), []);
  const updatedText = stats && stats.updated_at
    ? formatUpdatedAt(stats.updated_at, lang)
    : "";

  return (
    <section className="dev-network-card" id="network-pulse" aria-label={copy.title}>
      <div className="dev-network-head">
        <div className="dev-network-title-row">
          <span className="overline">{copy.overline}</span>
          <h3>{copy.title}</h3>
        </div>
        <div className="dev-network-meta">
          {updatedText ? (
            <span className="network-updated">
              {copy.updatedLabel}
              {lang === "en" ? ": " : "："}
              {updatedText}
            </span>
          ) : null}
          <button type="button" className="network-refresh-btn" onClick={refresh}>
            <RefreshCw size={13} />
            <span>{copy.refresh}</span>
          </button>
        </div>
      </div>

      {status === "loading" ? (
        <div className="network-loading" aria-busy="true" aria-label={copy.loading}>
          <div className="dev-network-skeleton-grid">
            {[0, 1, 2].map((idx) => (
              <div key={idx} className="network-skeleton network-skeleton-card" />
            ))}
          </div>
        </div>
      ) : null}

      {status === "ready" && stats ? (
        <div className="dev-network-kpi-grid">
          <article className="network-kpi-card dev-network-kpi is-accent">
            <div className="network-kpi-top">
              <span>{copy.active24h}</span>
              <span className="network-kpi-icon">
                <Activity size={15} strokeWidth={1.9} />
              </span>
            </div>
            <div className="network-kpi-value">{formatNumber(stats.active_24h, lang)}</div>
          </article>
          <article className="network-kpi-card dev-network-kpi">
            <div className="network-kpi-top">
              <span>{copy.active7d}</span>
              <span className="network-kpi-icon">
                <Server size={15} strokeWidth={1.9} />
              </span>
            </div>
            <div className="network-kpi-value">{formatNumber(stats.active_7d, lang)}</div>
          </article>
          <article className="network-kpi-card dev-network-kpi">
            <div className="network-kpi-top">
              <span>{copy.active30d}</span>
              <span className="network-kpi-icon">
                <Layers size={15} strokeWidth={1.9} />
              </span>
            </div>
            <div className="network-kpi-value">{formatNumber(stats.active_30d, lang)}</div>
          </article>
        </div>
      ) : null}

      {status === "empty" || status === "error" ? (
        <div className="network-empty-card" role="status">
          <span className="network-empty-icon">
            <ShieldCheck size={20} strokeWidth={1.8} />
          </span>
          <h3>{copy.emptyTitle}</h3>
          <p>{copy.emptyText}</p>
          <button type="button" className="network-refresh-btn" onClick={refresh}>
            <RefreshCw size={13} />
            <span>{copy.refresh}</span>
          </button>
        </div>
      ) : null}

      <p className="dev-network-privacy">{copy.privacyNote}</p>
    </section>
  );
}

export default DeveloperNetworkCard;
