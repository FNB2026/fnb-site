import React from "react";
import { Cpu, HardDrive, Network, Smartphone, Server, Shield } from "lucide-react";

export const PILLARS = [
  {
    tag: "DISTRIBUTED COMM",
    title: "分布式通讯",
    desc: "基于 Ed25519 加密签名与不可变事件信封，不把人际关系锁死在单一中心服务器；支持多节点双活互备及客户端无感切流。",
    Icon: Network,
  },
  {
    tag: "DISTRIBUTED COMPUTE",
    title: "分布式计算",
    desc: "通过短租约 HTTP Worker 调度机制，让私人语音转写与语义整理优先在自己的 Mac 平台或 Windows 平台本地算力上运行，推理完立即销毁临时文件。",
    Icon: Cpu,
  },
  {
    tag: "DISTRIBUTED STORAGE",
    title: "分布式存储",
    desc: "图片、音频、视频与文件统一走 SHA-256 内容寻址，静态字段与 S3 异步副本均采用 AES-256-GCM 加密，原始数据主权与迁移权永久归用户。",
    Icon: HardDrive,
  },
];

export const MILESTONES = [
  {
    status: "已落地基线",
    tone: "pos",
    items: [
      "「此刻」与四大入口双端 App（iPhone / Android 真机闭环）",
      "账户级信封加密（Per-User DEK）与销户密文擦除，静态存储与 S3 异步副本全链路加密",
      "手机扫码连接桌面与旧手机节点、备用节点授权与既有网络加入",
      "「我的」个人数据主权控制面板（关系边界、身份锚点、访问令牌与外设管理）",
      "多节点双活互备、防回环增量同步与客户端自动切流",
      "Mac 平台与 Windows 平台接入本地语音转写与大模型推理",
      "旧手机随身节点（SQLite 轻量模式 + 离线听写 + 桌面时钟与相框）",
    ],
  },
  {
    status: "持续推进中",
    tone: "accent",
    items: [
      "双真机连续自用打磨与平板宽屏双列布局收敛",
      "跨房间同事件聚合与多边关系演进的精细边界控制",
      "Mac / Windows / Linux 桌面节点 v0.3.6 已开放公开下载，全网更新控制面持续验证",
      "fnb-open 公开协议规范与一致性验证器持续完善",
    ],
  },
];

export function ArchitectureDiagram() {
  return (
    <div className="arch-shell">
      <div className="arch-topology" aria-label="FNB 本地优先分布式架构图">
        <div className="arch-col">
          <div className="arch-node">
            <div className="arch-node-head">
              <Smartphone size={15} />
              <span>多端客户端</span>
            </div>
            <strong>iOS / Android App</strong>
            <p>轻量本地核心 · 离线草稿与双端点自动切流</p>
          </div>
        </div>

        <div className="arch-connector" aria-hidden="true">
          <span>REST / WebSocket</span>
          <i className="arch-line" />
        </div>

        <div className="arch-col is-center">
          <div className="arch-node is-primary">
            <div className="arch-node-head">
              <Server size={15} />
              <span>家庭主节点（Home Node）</span>
              <em className="arch-status-dot">双活在线</em>
            </div>
            <strong>Mac / Windows / Linux 平台部署</strong>
            <p>端到端加密签名 · 推拉防回环双向同步 · PostgreSQL + pgvector</p>
          </div>
        </div>

        <div className="arch-connector" aria-hidden="true">
          <span>短租约 Worker API</span>
          <i className="arch-line" />
        </div>

        <div className="arch-col">
          <div className="arch-node">
            <div className="arch-node-head">
              <Cpu size={15} />
              <span>可信算力外挂</span>
            </div>
            <strong>Mac 平台 / Windows 平台</strong>
            <p>本地语音转写与大模型推理 · 零落盘不留存副本</p>
          </div>
          <div className="arch-node">
            <div className="arch-node-head">
              <Shield size={15} />
              <span>加密存储与副本</span>
            </div>
            <strong>LocalFS ↔ S3 加密副本</strong>
            <p>SHA-256 内容寻址 · AES-256-GCM 静态加密</p>
          </div>
        </div>
      </div>

      <div className="arch-pillars">
        {PILLARS.map(({ tag, title, desc, Icon }) => (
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

      <div className="milestone-grid">
        {MILESTONES.map((group) => (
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
