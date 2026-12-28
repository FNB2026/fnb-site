import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Activity, Clock, Database, Globe, LogOut, RefreshCw, Server, ShieldCheck } from "lucide-react";

const ADMIN_STATS_URL =
  import.meta.env.VITE_NETWORK_ADMIN_STATS_URL || "/api/network/admin/stats";
const TOKEN_STORAGE_KEY = "fnb-ops-beacon-token";
const FETCH_TIMEOUT_MS = 10000;
const NODE_CLASS_ORDER = ["nas_server", "desktop_native", "pocket_node", "other"];

const COPY = {
  zh: {
    overline: "FOUNDER OPS · 私有运营后台",
    title: "网络信标运营后台",
    lead: "仅创始人可访问的隐藏后台页面，不进入任何公开导航、页脚或站内链接。",
    loginTitle: "输入管理令牌",
    loginDesc:
      "令牌仅保存在当前浏览器标签页的 sessionStorage 中，关闭标签页会自动清除；绝不写入 localStorage 或代码仓库。",
    tokenPlaceholder: "Bearer Token",
    loginButton: "登录后台",
    loginNeedToken: "请输入管理令牌。",
    loginInvalid: "令牌无效或已过期，请重新输入。",
    loginError: "暂时无法连接后台接口，请稍后重试。",
    logout: "退出清除令牌",
    refresh: "刷新数据",
    loading: "正在加载运营数据…",
    empty: "暂无数据",
    kpis: {
      active24h: "24h 在线节点",
      active7d: "7 天活跃节点",
      active30d: "30 天活跃节点",
      retention: "7d / 30d 留存比",
      paired: "已建立双向配对节点",
      pairedSub: "24h / 7d",
    },
    nodeClassTitle: "节点形态分布",
    nodeClassWindow7d: "7 天活跃",
    nodeClassWindow30d: "30 天活跃",
    versionTitle: "版本分布（7d）",
    osArchTitle: "系统架构分布（7d）",
    hourlyTitle: "近 24 小时逐小时趋势",
    dailyTitle: "近 7 天逐日趋势",
    kvTotal: "KV 未过期节点总数",
    updatedAt: "最后聚合时间",
    privacyAudit: "隐私审计：零 IP / 零域名 / 零个人数据",
    nodeClassLabels: {
      nas_server: "NAS 服务器",
      desktop_native: "桌面端",
      pocket_node: "旧手机节点",
      other: "其他",
    },
    otherLabel: "其他",
  },
  en: {
    overline: "FOUNDER OPS · PRIVATE CONSOLE",
    title: "Network Beacon Ops Console",
    lead: "Hidden founder-only console. It never appears in public navigation, footer, or on-site links.",
    loginTitle: "Enter admin token",
    loginDesc:
      "The token is kept only in this tab's sessionStorage and is cleared when the tab closes. It is never written to localStorage or source code.",
    tokenPlaceholder: "Bearer Token",
    loginButton: "Sign in",
    loginNeedToken: "Please enter the admin token.",
    loginInvalid: "Invalid or expired token. Please try again.",
    loginError: "Unable to reach the admin endpoint right now. Please retry.",
    logout: "Sign out & clear token",
    refresh: "Refresh",
    loading: "Loading operations data…",
    empty: "No data yet",
    kpis: {
      active24h: "Online nodes (24h)",
      active7d: "Active nodes (7d)",
      active30d: "Active nodes (30d)",
      retention: "7d / 30d retention",
      paired: "Paired nodes",
      pairedSub: "24h / 7d",
    },
    nodeClassTitle: "Node class distribution",
    nodeClassWindow7d: "7-day active",
    nodeClassWindow30d: "30-day active",
    versionTitle: "Version distribution (7d)",
    osArchTitle: "OS / architecture distribution (7d)",
    hourlyTitle: "Hourly trend (last 24h)",
    dailyTitle: "Daily trend (last 7d)",
    kvTotal: "Unexpired KV records",
    updatedAt: "Last aggregation time",
    privacyAudit: "Privacy audit: zero IP / zero domain / zero personal data",
    nodeClassLabels: {
      nas_server: "NAS server",
      desktop_native: "Desktop node",
      pocket_node: "Spare-phone node",
      other: "Other",
    },
    otherLabel: "Other",
  },
};

function readSessionToken() {
  if (typeof window === "undefined") return "";
  try {
    return window.sessionStorage.getItem(TOKEN_STORAGE_KEY) || "";
  } catch {
    return "";
  }
}

function toCount(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : 0;
}

function toRatio(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

function normalizeCountMap(raw) {
  const out = {};
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
  for (const [key, value] of Object.entries(raw)) {
    if (typeof value === "number" && Number.isFinite(value) && value >= 0) {
      out[String(key)] = value;
    }
  }
  return out;
}

function normalizeNodeClassSet(raw, fallbackRaw) {
  const source =
    raw && typeof raw === "object" && !Array.isArray(raw)
      ? raw
      : fallbackRaw && typeof fallbackRaw === "object" && !Array.isArray(fallbackRaw)
        ? fallbackRaw
        : {};
  const out = {};
  for (const key of NODE_CLASS_ORDER) out[key] = toCount(source[key]);
  return out;
}

function normalizeAdminStats(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const byNodeClassRaw =
    raw.by_node_class && typeof raw.by_node_class === "object" && !Array.isArray(raw.by_node_class)
      ? raw.by_node_class
      : {};
  const nodeClass7d = normalizeNodeClassSet(byNodeClassRaw["7d"], byNodeClassRaw);
  const nodeClass30d = normalizeNodeClassSet(byNodeClassRaw["30d"], byNodeClassRaw);
  const hourly = Array.isArray(raw.hourly_last_24h)
    ? raw.hourly_last_24h
        .filter((item) => item && typeof item === "object")
        .map((item) => ({
          label: typeof item.hour_utc === "string" ? item.hour_utc : "",
          count: toCount(item.count),
        }))
    : [];
  const daily = Array.isArray(raw.daily_last_7d)
    ? raw.daily_last_7d
        .filter((item) => item && typeof item === "object")
        .map((item) => ({
          label: typeof item.date_utc === "string" ? item.date_utc : "",
          count: toCount(item.count),
        }))
    : [];
  return {
    active24h: toCount(raw.active_24h),
    active7d: toCount(raw.active_7d),
    active30d: toCount(raw.active_30d),
    retention: toRatio(raw.retention_7d_over_30d),
    paired24h: toCount(raw.paired_federation_24h),
    paired7d: toCount(raw.paired_federation_7d),
    paired30d: toCount(raw.paired_federation_30d),
    pairedRatio24h: toRatio(raw.paired_federation_ratio_24h),
    pairedRatio7d: toRatio(raw.paired_federation_ratio_7d),
    pairedRatio30d: toRatio(raw.paired_federation_ratio_30d),
    nodeClass7d,
    nodeClass30d,
    byVersion: normalizeCountMap(raw.by_version),
    byOsArch: normalizeCountMap(raw.by_os_arch),
    hourly,
    daily,
    totalKv: toCount(raw.total_kv_records),
    updatedAt: typeof raw.updated_at === "string" ? raw.updated_at : "",
  };
}

function formatNumber(value, lang) {
  try {
    return new Intl.NumberFormat(lang === "zh-Hans" || lang === "zh" ? "zh-CN" : lang).format(value);
  } catch {
    return String(value);
  }
}

function formatPercent(ratio) {
  const value = Number.isFinite(ratio) ? ratio * 100 : 0;
  const rounded = Math.round(value * 10) / 10;
  return `${Number.isInteger(rounded) ? rounded.toFixed(0) : rounded.toFixed(1)}%`;
}

function formatDateTime(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  try {
    return date.toISOString().replace("T", " ").replace(/\.\d+Z$/, " UTC");
  } catch {
    return value;
  }
}

function sortEntries(map) {
  return Object.entries(map).sort((a, b) => {
    if (b[1] !== a[1]) return b[1] - a[1];
    return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0;
  });
}

function DistributionBars({ entries, total, labelFor, emptyLabel, lang }) {
  if (!entries.length || total <= 0) {
    return <p className="network-empty-line">{emptyLabel}</p>;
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

function TrendBars({ items, lang, variant }) {
  const maxCount = items.reduce((max, item) => Math.max(max, item.count), 0);
  if (!items.length) return <p className="network-empty-line">—</p>;
  return (
    <div className={`ops-trend-chart ${variant === "daily" ? "is-daily" : "is-hourly"}`}>
      {items.map((item, index) => {
        const height = maxCount > 0 ? Math.max(2, Math.round((item.count / maxCount) * 100)) : 0;
        const label =
          variant === "daily"
            ? item.label.slice(5)
            : item.label
              ? new Date(item.label).toISOString().slice(11, 13) + ":00"
              : String(index);
        return (
          <div className="ops-trend-col" key={`${item.label}-${index}`} title={`${item.label}: ${item.count}`}>
            <span className="ops-trend-value">{formatNumber(item.count, lang)}</span>
            <div className="ops-trend-track">
              <span className="ops-trend-fill" style={{ height: `${height}%` }} />
            </div>
            <span className="ops-trend-label">{label}</span>
          </div>
        );
      })}
    </div>
  );
}

export function NetworkAdminPage({ lang = "zh" }) {
  const copy = COPY[lang] || COPY.zh;
  const [token, setToken] = useState(readSessionToken);
  const [tokenInput, setTokenInput] = useState("");
  const [status, setStatus] = useState(() => (readSessionToken() ? "loading" : "login"));
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!token) {
      setStats(null);
      setStatus("login");
      return undefined;
    }
    const controller = new AbortController();
    let active = true;
    const timeoutId = window.setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
    setStatus("loading");
    setError("");

    fetch(ADMIN_STATS_URL, {
      method: "GET",
      headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
      cache: "no-store",
      signal: controller.signal,
    })
      .then((response) => {
        if (response.status === 401) {
          const unauthorized = new Error("unauthorized");
          unauthorized.code = 401;
          throw unauthorized;
        }
        if (!response.ok) throw new Error(`admin_stats_http_${response.status}`);
        return response.json();
      })
      .then((data) => {
        if (!active) return;
        const normalized = normalizeAdminStats(data);
        if (!normalized) throw new Error("invalid_admin_stats");
        setStats(normalized);
        setStatus("ready");
      })
      .catch((err) => {
        if (!active) return;
        if (err && err.code === 401) {
          try {
            window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
          } catch {
            // ignore storage errors
          }
          setToken("");
          setStats(null);
          setStatus("login");
          setError(copy.loginInvalid);
          return;
        }
        setStatus("error");
        setError(copy.loginError);
      })
      .finally(() => {
        window.clearTimeout(timeoutId);
      });

    return () => {
      active = false;
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, [token, tick, copy.loginInvalid, copy.loginError]);

  const handleLogin = useCallback(
    (event) => {
      event.preventDefault();
      const nextToken = tokenInput.trim();
      if (!nextToken) {
        setError(copy.loginNeedToken);
        return;
      }
      try {
        window.sessionStorage.setItem(TOKEN_STORAGE_KEY, nextToken);
      } catch {
        // ignore storage errors
      }
      setTokenInput("");
      setError("");
      setToken(nextToken);
      setTick((value) => value + 1);
    },
    [tokenInput, copy.loginNeedToken],
  );

  const handleLogout = useCallback(() => {
    try {
      window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    setToken("");
    setTokenInput("");
    setStats(null);
    setError("");
    setStatus("login");
  }, []);

  const handleRefresh = useCallback(() => {
    setTick((value) => value + 1);
  }, []);

  const versionEntries = useMemo(() => (stats ? sortEntries(stats.byVersion) : []), [stats]);
  const versionTotal = useMemo(
    () => versionEntries.reduce((sum, [, count]) => sum + count, 0),
    [versionEntries],
  );
  const osArchEntries = useMemo(() => (stats ? sortEntries(stats.byOsArch) : []), [stats]);
  const osArchTotal = useMemo(
    () => osArchEntries.reduce((sum, [, count]) => sum + count, 0),
    [osArchEntries],
  );

  const nodeClassEntries = (counts) =>
    NODE_CLASS_ORDER.map((key) => [key, toCount(counts && counts[key])]);
  const nodeClassTotal = (counts) =>
    NODE_CLASS_ORDER.reduce((sum, key) => sum + toCount(counts && counts[key]), 0);
  const labelNodeClass = (key) => copy.nodeClassLabels[key] || key;
  const labelOther = (key) => (key === "other" ? copy.otherLabel : key);

  const loggedIn = Boolean(token) && status !== "login";

  return (
    <div className="ops-page">
      <section className="page-head ops-head">
        <div className="wrap ops-head-row">
          <div>
            <span className="overline">{copy.overline}</span>
            <h1>{copy.title}</h1>
            <p className="section-lead">{copy.lead}</p>
          </div>
          {loggedIn ? (
            <div className="ops-actions">
              <button type="button" className="network-refresh-btn" onClick={handleRefresh}>
                <RefreshCw size={13} />
                <span>{copy.refresh}</span>
              </button>
              <button type="button" className="network-refresh-btn" onClick={handleLogout}>
                <LogOut size={13} />
                <span>{copy.logout}</span>
              </button>
            </div>
          ) : null}
        </div>
      </section>

      <section className="section ops-body">
        <div className="wrap">
          {status === "login" ? (
            <form className="ops-login-card" onSubmit={handleLogin}>
              <h2>{copy.loginTitle}</h2>
              <p>{copy.loginDesc}</p>
              <div className="ops-login-row">
                <input
                  type="password"
                  className="ops-token-input"
                  value={tokenInput}
                  onChange={(event) => setTokenInput(event.target.value)}
                  placeholder={copy.tokenPlaceholder}
                  autoComplete="off"
                  aria-label={copy.tokenPlaceholder}
                />
                <button type="submit" className="btn btn-primary ops-login-btn">
                  {copy.loginButton}
                </button>
              </div>
              {error ? <p className="ops-error">{error}</p> : null}
            </form>
          ) : null}

          {status === "loading" ? (
            <div className="network-loading" aria-busy="true" aria-label={copy.loading}>
              <div className="ops-kpi-grid">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <div key={idx} className="network-skeleton network-skeleton-card" />
                ))}
              </div>
              <div className="network-skeleton network-skeleton-block" />
            </div>
          ) : null}

          {status === "error" ? (
            <div className="network-empty-card" role="status">
              <p>{error || copy.loginError}</p>
              <button type="button" className="network-refresh-btn" onClick={handleRefresh}>
                <RefreshCw size={13} />
                <span>{copy.refresh}</span>
              </button>
            </div>
          ) : null}

          {status === "ready" && stats ? (
            <>
              <div className="ops-kpi-grid">
                <article className="network-kpi-card is-accent">
                  <div className="network-kpi-top">
                    <span>{copy.kpis.active24h}</span>
                    <span className="network-kpi-icon">
                      <Activity size={16} strokeWidth={1.9} />
                    </span>
                  </div>
                  <div className="network-kpi-value">{formatNumber(stats.active24h, lang)}</div>
                </article>
                <article className="network-kpi-card">
                  <div className="network-kpi-top">
                    <span>{copy.kpis.active7d}</span>
                    <span className="network-kpi-icon">
                      <Server size={16} strokeWidth={1.9} />
                    </span>
                  </div>
                  <div className="network-kpi-value">{formatNumber(stats.active7d, lang)}</div>
                </article>
                <article className="network-kpi-card">
                  <div className="network-kpi-top">
                    <span>{copy.kpis.active30d}</span>
                    <span className="network-kpi-icon">
                      <Globe size={16} strokeWidth={1.9} />
                    </span>
                  </div>
                  <div className="network-kpi-value">{formatNumber(stats.active30d, lang)}</div>
                </article>
                <article className="network-kpi-card">
                  <div className="network-kpi-top">
                    <span>{copy.kpis.retention}</span>
                    <span className="network-kpi-icon">
                      <Clock size={16} strokeWidth={1.9} />
                    </span>
                  </div>
                  <div className="network-kpi-value">{formatPercent(stats.retention)}</div>
                  <div className="network-kpi-sub">
                    {formatNumber(stats.active7d, lang)} / {formatNumber(stats.active30d, lang)}
                  </div>
                </article>
                <article className="network-kpi-card">
                  <div className="network-kpi-top">
                    <span>{copy.kpis.paired}</span>
                    <span className="network-kpi-icon">
                      <ShieldCheck size={16} strokeWidth={1.9} />
                    </span>
                  </div>
                  <div className="network-kpi-value">
                    {formatNumber(stats.paired24h, lang)} / {formatNumber(stats.paired7d, lang)}
                  </div>
                  <div className="network-kpi-sub">
                    {copy.kpis.pairedSub} · {formatPercent(stats.pairedRatio24h)} / {formatPercent(stats.pairedRatio7d)} · 30d{" "}
                    {formatNumber(stats.paired30d, lang)} ({formatPercent(stats.pairedRatio30d)})
                  </div>
                </article>
              </div>

              <div className="ops-dist-grid">
                <article className="network-card">
                  <h3>{copy.nodeClassTitle}</h3>
                  <div className="network-subblock">
                    <h4 className="network-subblock-title">{copy.nodeClassWindow7d}</h4>
                    <DistributionBars
                      entries={nodeClassEntries(stats.nodeClass7d)}
                      total={nodeClassTotal(stats.nodeClass7d)}
                      labelFor={labelNodeClass}
                      emptyLabel={copy.empty}
                      lang={lang}
                    />
                  </div>
                  <div className="network-subblock">
                    <h4 className="network-subblock-title">{copy.nodeClassWindow30d}</h4>
                    <DistributionBars
                      entries={nodeClassEntries(stats.nodeClass30d)}
                      total={nodeClassTotal(stats.nodeClass30d)}
                      labelFor={labelNodeClass}
                      emptyLabel={copy.empty}
                      lang={lang}
                    />
                  </div>
                </article>

                <article className="network-card">
                  <h3>{copy.osArchTitle}</h3>
                  <DistributionBars
                    entries={osArchEntries}
                    total={osArchTotal}
                    labelFor={labelOther}
                    emptyLabel={copy.empty}
                    lang={lang}
                  />
                </article>

                <article className="network-card ops-card-wide">
                  <h3>{copy.versionTitle}</h3>
                  <DistributionBars
                    entries={versionEntries}
                    total={versionTotal}
                    labelFor={labelOther}
                    emptyLabel={copy.empty}
                    lang={lang}
                  />
                </article>
              </div>

              <div className="ops-trend-grid">
                <article className="network-card">
                  <h3>{copy.hourlyTitle}</h3>
                  <TrendBars items={stats.hourly} lang={lang} variant="hourly" />
                </article>
                <article className="network-card">
                  <h3>{copy.dailyTitle}</h3>
                  <TrendBars items={stats.daily} lang={lang} variant="daily" />
                </article>
              </div>

              <div className="ops-meta-grid">
                <div className="ops-meta-item">
                  <Database size={15} />
                  <span>{copy.kvTotal}</span>
                  <strong>{formatNumber(stats.totalKv, lang)}</strong>
                </div>
                <div className="ops-meta-item">
                  <Clock size={15} />
                  <span>{copy.updatedAt}</span>
                  <strong>{formatDateTime(stats.updatedAt)}</strong>
                </div>
                <div className="ops-meta-item is-audit">
                  <ShieldCheck size={15} />
                  <strong>{copy.privacyAudit}</strong>
                </div>
              </div>
            </>
          ) : null}
        </div>
      </section>
    </div>
  );
}

export default NetworkAdminPage;
