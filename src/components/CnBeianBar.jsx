import React from "react";

const ICP_NUMBER = "粤ICP备2026216074号-1";
const MPS_RECORD_CODE = "44010502004742";
const MPS_RECORD_TEXT = `粤公网安备${MPS_RECORD_CODE}号`;
const MPS_QUERY_BASE = "https://beian.mps.gov.cn";

export function isCnBeianHost() {
  if (import.meta.env.VITE_SHOW_CN_BEIAN === "1") {
    return true;
  }
  if (typeof window === "undefined") {
    return false;
  }
  return /(^|\.)fnbapp\.cn$/i.test(window.location.hostname);
}

export function CnBeianBar({ compact = false }) {
  if (!isCnBeianHost()) {
    return null;
  }

  const mpsHref = `${MPS_QUERY_BASE}/#/query/webSearch?code=${MPS_RECORD_CODE}`;

  return (
    <div
      className={`cn-beian-bar${compact ? " is-compact" : ""}`}
      aria-label="中国大陆网站备案信息"
    >
      <span>广州艺鹏互联科技有限公司</span>
      <span className="cn-beian-sep" aria-hidden="true">
        ·
      </span>
      <a
        href="https://beian.miit.gov.cn/"
        target="_blank"
        rel="noopener noreferrer"
      >
        {ICP_NUMBER}
      </a>
      <span className="cn-beian-sep" aria-hidden="true">
        ·
      </span>
      <a
        className="cn-beian-mps"
        href={mpsHref}
        target="_blank"
        rel="noopener noreferrer"
      >
        <img
          src="/brand/mps-beian-badge.png"
          alt="公安备案警徽"
          width="14"
          height="15"
        />
        <span>{MPS_RECORD_TEXT}</span>
      </a>
    </div>
  );
}
