import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { HeroTopologyVisual } from "./components/HeroTopologyVisual";
import { InteractiveAppShowcase } from "./components/PhoneShowcase";
import { ArchitectureDiagram } from "./components/ArchitectureDiagram";
import { DownloadShowcase } from "./components/DownloadShowcase";
import { MobileApp } from "./MobileApp";
import "./styles.css";

function useIsMobileViewport(breakpoint = 768) {
  const query = `(max-width: ${breakpoint}px)`;
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia(query).matches : false,
  );

  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = (event) => setIsMobile(event.matches);
    setIsMobile(mql.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);

  return isMobile;
}

function DesktopApp() {
  return (
    <>
      <a className="skip" href="#main">
        跳到内容
      </a>
      <header className="topbar">
        <div className="wrap topinner">
          <a className="brand" href="#top" aria-label="FNB 首页">
            <span className="mark">
              FNB<i className="mark-dot" aria-hidden="true" />
            </span>
            <span className="brandtype">
              <strong>FNB</strong>
              <small>RELATIONSHIP OPERATING SYSTEM</small>
            </span>
          </a>
          <nav className="nav" aria-label="主导航">
            <a href="#experience">产品体验</a>
            <a href="#architecture">架构与进度</a>
            <a href="#downloads">客户端下载</a>
            <a href="#vision">理念</a>
            <a href="#articles">公开文章</a>
            <a
              className="actionlink"
              href="https://github.com/FNB2026/fnb-open"
              target="_blank"
              rel="noopener noreferrer"
            >
              开放协议 ↗
            </a>
          </nav>
        </div>
      </header>

      <main id="main" tabIndex="-1">
        <section className="hero" id="top">
          <div className="wrap">
            <div>
              <div className="eyebrow">LOCAL-FIRST · HUMAN-CENTERED</div>
              <h1>
                让重要的人，
                <br />
                重新成为
                <br />
                <em>关系的中心。</em>
              </h1>
              <p className="intro">
                FNB 是面向后平台 AI 时代的本地优先、分布式人与社会关系操作系统。让关系由参与者共同定义，让每条记忆保留出处与证据，让算力与数据主权留在自己的节点。
              </p>
              <div className="actions">
                <a className="btn btn-primary" href="#experience">
                  探索产品形态 <span aria-hidden="true">↓</span>
                </a>
                <a
                  className="btn btn-secondary"
                  href="https://github.com/FNB2026/fnb-open"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  公开协议与研究 <span aria-hidden="true">↗</span>
                </a>
                <a className="btn btn-secondary" href="./demo/">
                  在线体验软件 <span aria-hidden="true">→</span>
                </a>
              </div>
              <p className="hero-fine">
                <a href="#downloads">
                  FNB 桌面节点 v0.3.6 已开放公开下载 · 移动端正在双端真机自用验证 ↓
                </a>
              </p>
            </div>
            <HeroTopologyVisual />
          </div>
        </section>

        <section className="section alt" id="experience">
          <div className="wrap">
            <span className="overline">FOUR SURFACES · ONE CANVAS</span>
            <h2>从日常生活到长期关系</h2>
            <p className="section-lead">
              告别无限滚动的信息流与孤立的通讯录。FNB 将「此刻」「关系」「记忆」「我的」收口在同一套瓷白墨色的轻量平面中，让日常对话自然沉淀为可追溯的长期记忆。
            </p>
            <InteractiveAppShowcase />
            <p className="concept">
              基于 FNB App「此刻画布」界面语言绘制 · 持续在双端真机自用迭代中
            </p>
          </div>
        </section>

        <section className="section" id="architecture">
          <div className="wrap">
            <span className="overline">LOCAL-FIRST ARCHITECTURE</span>
            <h2>把算力、存储与通信交还给个人节点</h2>
            <p className="section-lead">
              FNB 以个人家庭主节点为核心，支持跨网络接入 Mac 平台与 Windows 平台本地算力及多节点双活互备。所有私密数据优先在自己的设备内处理与加密落盘，绝不以免费之名占有人的数字生命。
            </p>
            <ArchitectureDiagram />
          </div>
        </section>

        <section className="section alt" id="downloads">
          <div className="wrap">
            <span className="overline">CLIENTS & NODES</span>
            <h2>多平台客户端与桌面节点</h2>
            <p className="section-lead">
              Mac、Windows 与 Linux 桌面节点 v0.3.6 已开放公开下载；移动端正在双端真机持续闭环验证。
            </p>
            <DownloadShowcase />
          </div>
        </section>

        <section className="section" id="vision" aria-labelledby="vision-title">
          <div className="wrap pair" id="about">
            <div>
              <span className="overline">WHY FNB</span>
              <h2 className="statement" id="vision-title">
                把关系、记忆和决定权
                <br />
                <em>交还给人</em>
              </h2>
              <p className="section-lead">
                传统社交平台通过好友列表与算法推荐收割注意力，通用 AI 助手则围绕一次性问答工作。FNB 不追求让人更长久地停留在系统之中，而追求让人更加自主地生活在世界之中——AI 可以提出建议，但永远由人确认、修正与治理。
              </p>
            </div>
            <div className="principles">
              <div className="principle">
                <div>
                  <strong>人优先于平台</strong>
                  <p>由人选择记录什么、向谁开放边界，以及何时无损迁出。</p>
                </div>
              </div>
              <div className="principle">
                <div>
                  <strong>没有证据，不形成关系与记忆</strong>
                  <p>AI 仅能提出带依据的候选推断，确认权与修正权始终归人。</p>
                </div>
              </div>
              <div className="principle">
                <div>
                  <strong>记忆应当有出处与修订链</strong>
                  <p>每一段原声、照片、地点与每一次修改，都保留清晰可查的来处。</p>
                </div>
              </div>
              <div className="principle">
                <div>
                  <strong>数据主权与训练边界独立</strong>
                  <p>本地优先、静态加密与最小授权，检索授权绝不等同于模型训练。</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section alt" id="articles">
          <div className="wrap">
            <span className="overline">IDEAS & RESEARCH</span>
            <h2>从技术问题，回到人的问题。</h2>
            <p className="section-lead">
              了解 FNB 的思想来源、权利边界与系统设计讨论。
            </p>
            <div className="read-list">
              <a className="read-item" href="./articles/relation-philosophy.html">
                <div className="read-main">
                  <span className="read-num">01</span>
                  <div>
                    <strong>AI 时代关系哲学：从信息社会到关系社会</strong>
                    <p>一份关于人、关系、记忆与技术文明的长期思考。</p>
                  </div>
                </div>
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </a>
              <a className="read-item" href="./articles/digital-subject-rights.html">
                <div className="read-main">
                  <span className="read-num">02</span>
                  <div>
                    <strong>人的数字主体权：在 AI 时代，谁拥有你的数据、记忆与关系？</strong>
                    <p>当 AI 可以解读人生，人应当保有哪些不可让渡的权利？</p>
                  </div>
                </div>
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </a>
              <a className="read-item" href="./articles/flow-node-block.html">
                <div className="read-main">
                  <span className="read-num">03</span>
                  <div>
                    <strong>从信息流到人生流：Flow、Node、Block 如何重新组织数字生活</strong>
                    <p>Flow 记录发生，Node 形成结构，Block 保留值得铭记的意义。</p>
                  </div>
                </div>
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </a>
              <a className="read-item" href="./articles/relationship-first-class.html">
                <div className="read-main">
                  <span className="read-num">04</span>
                  <div>
                    <strong>关系不是好友列表：AI 时代，我们需要重新发明 Relationship</strong>
                    <p>关系作为具有证据、时间、解释与治理边界的一等数字对象。</p>
                  </div>
                </div>
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </a>
              <a className="read-item" href="./articles/manifesto.html">
                <div className="read-main">
                  <span className="read-num">05</span>
                  <div>
                    <strong>FNB 宣言：让重要的人，重新成为关系的中心</strong>
                    <p>我们不追求让人更长久地停留在系统之中，而追求让人更加自主地生活在世界之中。</p>
                  </div>
                </div>
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </a>
            </div>
          </div>
        </section>

        <section className="final">
          <div className="wrap">
            <span className="overline">BUILDING WITH CARE</span>
            <h2>让关系重新属于人。</h2>
            <p>
              FNB 仍处于持续研发与真机自用验证阶段。公开协议、Schema 与治理边界可在 GitHub 查阅。
            </p>
            <a
              className="btn btn-primary"
              href="https://github.com/FNB2026/fnb-open"
              target="_blank"
              rel="noopener noreferrer"
            >
              访问 FNB Open ↗
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <div className="foot">
            <a href="#top" className="brand">
              <span className="mark">
                FNB<i className="mark-dot" aria-hidden="true" />
              </span>
              <span className="brandtype">
                <strong>FNB</strong>
                <small>RELATIONSHIP OPERATING SYSTEM</small>
              </span>
            </a>
            <div className="foot-links">
              <nav aria-label="页脚">
                <a href="#downloads">客户端下载</a>
                <a href="#articles">公开文章</a>
                <a href="https://github.com/FNB2026" target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
                <a href="https://github.com/FNB2026/fnb-open" target="_blank" rel="noopener noreferrer">
                  开放项目
                </a>
                <a href="mailto:yao@fnbapp.net">yao@fnbapp.net</a>
              </nav>
              <nav className="related-sites" aria-label="相关站点">
                <span>相关站点</span>
                <a href="https://ndg.fnbapp.net/" target="_blank" rel="noopener noreferrer">
                  NDG 官网
                </a>
              </nav>
            </div>
          </div>
          <div className="legal">© 2026 FNB · 关系，是人存在的方式。</div>
        </div>
      </footer>
    </>
  );
}

function RootApp() {
  const isMobile = useIsMobileViewport(768);
  return isMobile ? <MobileApp /> : <DesktopApp />;
}

createRoot(document.getElementById("root")).render(<RootApp />);
