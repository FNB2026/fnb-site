import React from "react";

const TOPO_COPY = {
  zh: {
    aria: "FNB 本地优先与关系拓扑示意图：以人为中心，连接生活记录、亲疏关系、本机算力与多设备加密备份",
    centerSub: "人本中心",
    tlOver: "MOMENT → MEMORY",
    tlTitle: "生活记录与记忆沉淀",
    trOver: "RELATIONSHIPS",
    trTitle: "亲疏边界由你决定",
    blOver: "LOCAL COMPUTE",
    blTitle: "Mac / Windows 本机算力",
    brOver: "LOCAL-FIRST",
    brTitle: "多设备加密互备",
    foot1: "LOCAL-FIRST",
    foot2: "HUMAN-CENTERED",
    foot3: "END-TO-END ENCRYPTED",
  },
  en: {
    aria: "FNB local-first relationship topology: human-centered core connecting daily moments, relationship boundaries, local compute, and encrypted multi-device sync",
    centerSub: "HUMAN CORE",
    tlOver: "MOMENT → MEMORY",
    tlTitle: "Daily life to lasting memory",
    trOver: "RELATIONSHIPS",
    trTitle: "Boundaries set by you",
    blOver: "LOCAL COMPUTE",
    blTitle: "Mac / Windows local AI",
    brOver: "LOCAL-FIRST",
    brTitle: "Encrypted home backup",
    foot1: "LOCAL-FIRST",
    foot2: "HUMAN-CENTERED",
    foot3: "END-TO-END ENCRYPTED",
  },
};

export function HeroTopologyVisual({ lang = "zh" }) {
  const c = TOPO_COPY[lang] || TOPO_COPY.zh;

  return (
    <div className="topology-panel" role="img" aria-label={c.aria}>
      <div className="topology-canvas">
        <svg className="topology-svg" viewBox="0 0 520 440" aria-hidden="true">
          <defs>
            <pattern id="topo-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E6E5E0" strokeWidth="0.65" />
            </pattern>
            <radialGradient id="core-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#D9532F" stopOpacity="0.16" />
              <stop offset="65%" stopColor="#D9532F" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#D9532F" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="520" height="440" fill="url(#topo-grid)" opacity="0.72" />
          <circle cx="260" cy="215" r="158" fill="url(#core-glow)" />

          {/* Concentric sovereignty rings */}
          <circle cx="260" cy="215" r="176" fill="none" stroke="#E6E5E0" strokeWidth="1" />
          <circle
            cx="260"
            cy="215"
            r="128"
            fill="none"
            stroke="#D6D4CC"
            strokeWidth="1"
            strokeDasharray="4 5"
          />
          <circle cx="260" cy="215" r="78" fill="none" stroke="#E6E5E0" strokeWidth="1" />

          {/* Cross-mesh secondary links */}
          <g fill="none" stroke="#D6D4CC" strokeWidth="1.2">
            <path d="M 118 106 Q 260 44 404 114" />
            <path d="M 118 106 Q 64 220 108 326" />
            <path d="M 404 114 Q 454 222 406 322" />
            <path d="M 108 326 Q 260 392 406 322" />
            <path d="M 188 142 Q 260 112 342 150" />
            <path d="M 178 286 Q 260 318 344 282" />
          </g>

          {/* Primary semantic links to center */}
          <g fill="none" strokeWidth="1.6">
            <path d="M 260 215 Q 184 162 118 106" stroke="#D9532F" strokeOpacity="0.75" />
            <path d="M 260 215 Q 338 158 404 114" stroke="#2B5B84" strokeOpacity="0.7" />
            <path d="M 260 215 Q 178 268 108 326" stroke="#5A4396" strokeOpacity="0.65" />
            <path d="M 260 215 Q 344 270 406 322" stroke="#236B4C" strokeOpacity="0.7" />
            <path d="M 260 215 L 260 66" stroke="#D6D4CC" strokeDasharray="3 4" />
            <path d="M 260 215 L 260 364" stroke="#D6D4CC" strokeDasharray="3 4" />
          </g>

          {/* Mid-ring satellite nodes */}
          <circle cx="188" cy="142" r="4.5" fill="#FFFFFF" stroke="#D9532F" strokeWidth="2" />
          <circle cx="342" cy="150" r="4.5" fill="#FFFFFF" stroke="#2B5B84" strokeWidth="2" />
          <circle cx="178" cy="286" r="4.5" fill="#FFFFFF" stroke="#5A4396" strokeWidth="2" />
          <circle cx="344" cy="282" r="4.5" fill="#FFFFFF" stroke="#236B4C" strokeWidth="2" />
          <circle cx="260" cy="66" r="4" fill="#FFFFFF" stroke="#7C828B" strokeWidth="1.6" />
          <circle cx="260" cy="364" r="4" fill="#FFFFFF" stroke="#7C828B" strokeWidth="1.6" />

          {/* Outer anchor nodes */}
          <circle cx="118" cy="106" r="7.5" fill="#FFFFFF" stroke="#D9532F" strokeWidth="2.5" />
          <circle cx="404" cy="114" r="7.5" fill="#FFFFFF" stroke="#2B5B84" strokeWidth="2.5" />
          <circle cx="108" cy="326" r="7.5" fill="#FFFFFF" stroke="#5A4396" strokeWidth="2.5" />
          <circle cx="406" cy="322" r="7.5" fill="#FFFFFF" stroke="#236B4C" strokeWidth="2.5" />

          {/* Central human-centered core */}
          <circle cx="260" cy="215" r="46" fill="#FFFFFF" stroke="#E6E5E0" strokeWidth="1.5" />
          <circle cx="260" cy="215" r="38" fill="#111315" />
          <circle cx="288" cy="187" r="5" fill="#D9532F" stroke="#FFFFFF" strokeWidth="2" />
          <text
            x="260"
            y="213"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="16"
            fontWeight="800"
            letterSpacing="-0.02em"
          >
            FNB
          </text>
          <text
            x="260"
            y="229"
            textAnchor="middle"
            fill="#D6D4CC"
            fontSize="8.5"
            fontWeight="600"
            letterSpacing="0.06em"
          >
            {c.centerSub}
          </text>
        </svg>

        <div className="topo-chip is-tl">
          <span className="topo-dot is-accent" />
          <div>
            <small>{c.tlOver}</small>
            <strong>{c.tlTitle}</strong>
          </div>
        </div>

        <div className="topo-chip is-tr">
          <span className="topo-dot is-info" />
          <div>
            <small>{c.trOver}</small>
            <strong>{c.trTitle}</strong>
          </div>
        </div>

        <div className="topo-chip is-bl">
          <span className="topo-dot is-ai" />
          <div>
            <small>{c.blOver}</small>
            <strong>{c.blTitle}</strong>
          </div>
        </div>

        <div className="topo-chip is-br">
          <span className="topo-dot is-pos" />
          <div>
            <small>{c.brOver}</small>
            <strong>{c.brTitle}</strong>
          </div>
        </div>
      </div>

      <div className="topology-footer">
        <span>{c.foot1}</span>
        <span>·</span>
        <span>{c.foot2}</span>
        <span>·</span>
        <span>{c.foot3}</span>
      </div>
    </div>
  );
}
