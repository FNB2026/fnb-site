import React from "react";
import {
  Cpu,
  GitBranch,
  HardDrive,
  Layers,
  Network,
  Radio,
  Server,
  Shield,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { getSiteCopy } from "../site-content";

const PILLAR_ICONS = [Network, Cpu, HardDrive];
const LAYER_ICONS = [Layers, GitBranch, Radio];

export function getArchitectureCopy(lang = "zh-Hans") {
  const raw = getSiteCopy(lang).architecture;
  return {
    ...raw,
    pillars: raw.pillars.map((item, idx) => ({
      ...item,
      Icon: PILLAR_ICONS[idx % PILLAR_ICONS.length],
    })),
    federation: raw.federation
      ? {
          ...raw.federation,
          layers: raw.federation.layers.map((item, idx) => ({
            ...item,
            Icon: LAYER_ICONS[idx % LAYER_ICONS.length],
          })),
        }
      : null,
  };
}

export const PILLARS = getArchitectureCopy("zh-Hans").pillars;
export const MILESTONES = getArchitectureCopy("zh-Hans").milestones;

export function ArchitectureDiagram({ lang = "zh-Hans" }) {
  const copy = getArchitectureCopy(lang);
  return (
    <div className="arch-shell">
      <div className="arch-topology" aria-label={copy.ariaLabel}>
        <div className="arch-col">
          <div className="arch-node">
            <div className="arch-node-head">
              <Smartphone size={15} />
              <span>{copy.clientLabel}</span>
            </div>
            <strong>{copy.clientTitle}</strong>
            <p>{copy.clientDesc}</p>
          </div>
        </div>

        <div className="arch-connector" aria-hidden="true">
          <span>{copy.conn1}</span>
          <i className="arch-line" />
        </div>

        <div className="arch-col is-center">
          <div className="arch-node is-primary">
            <div className="arch-node-head">
              <Server size={15} />
              <span>{copy.homeLabel}</span>
              <em className="arch-status-dot">{copy.homeStatus}</em>
            </div>
            <strong>{copy.homeTitle}</strong>
            <p>{copy.homeDesc}</p>
          </div>
        </div>

        <div className="arch-connector" aria-hidden="true">
          <span>{copy.conn2}</span>
          <i className="arch-line" />
        </div>

        <div className="arch-col">
          <div className="arch-node">
            <div className="arch-node-head">
              <Cpu size={15} />
              <span>{copy.computeLabel}</span>
            </div>
            <strong>{copy.computeTitle}</strong>
            <p>{copy.computeDesc}</p>
          </div>
          <div className="arch-node">
            <div className="arch-node-head">
              <Shield size={15} />
              <span>{copy.storageLabel}</span>
            </div>
            <strong>{copy.storageTitle}</strong>
            <p>{copy.storageDesc}</p>
          </div>
        </div>
      </div>

      <div className="arch-pillars">
        {copy.pillars.map(({ tag, title, desc, Icon }) => (
          <article key={tag} className="arch-pillar-card">
            <div className="arch-pillar-top">
              <span className="tile-label">{tag}</span>
              <span className="arch-pillar-icon">
                <Icon size={16} strokeWidth={1.8} />
              </span>
            </div>
            <h3>{title}</h3>
            <p>{desc}</p>
          </article>
        ))}
      </div>

      {copy.federation ? (
        <div className="fed-block" id="federation">
          <div className="fed-head">
            <span className="overline">{copy.federation.overline}</span>
            <h3>{copy.federation.title}</h3>
            <p>{copy.federation.lead}</p>
          </div>
          <div className="fed-grid">
            {copy.federation.layers.map(({ step, tag, title, desc, Icon }) => (
              <article key={step} className="fed-card">
                <div className="fed-card-top">
                  <span className="fed-step">
                    {step} · {tag}
                  </span>
                  <span className="fed-icon">
                    <Icon size={15} strokeWidth={1.85} />
                  </span>
                </div>
                <h4>{title}</h4>
                <p>{desc}</p>
              </article>
            ))}
          </div>
          <div className="fed-note">
            <ShieldCheck size={16} strokeWidth={1.9} aria-hidden="true" />
            <p>{copy.federation.note}</p>
          </div>
        </div>
      ) : null}

      <div className="milestone-grid">
        {copy.milestones.map((group) => (
          <div key={group.status} className="milestone-card">
            <div className="milestone-head">
              <span className={`milestone-pill is-${group.tone}`}>{group.status}</span>
            </div>
            <ul>
              {group.items.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
