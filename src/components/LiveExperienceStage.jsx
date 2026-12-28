import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Lock,
  Mic,
  Monitor,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { getSiteCopy } from "../site-content";

function DesktopIMWindow({ lang }) {
  const copy = getSiteCopy(lang).liveDemo;
  const [activeRoomId, setActiveRoomId] = useState("linzhou");
  const [extraMsgs, setExtraMsgs] = useState({});
  const [draft, setDraft] = useState("");
  const scrollRef = useRef(null);

  useEffect(() => {
    setExtraMsgs({});
    setDraft("");
  }, [lang]);

  const activeRoom = copy.rooms.find((r) => r.id === activeRoomId) || copy.rooms[0];
  const allMessages = [...activeRoom.messages, ...(extraMsgs[activeRoom.id] || [])];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [activeRoom.id, allMessages.length]);

  const handleSend = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const roomId = activeRoom.id;
    const replyText = activeRoom.autoReply;
    const senderName = activeRoom.name;

    setExtraMsgs((prev) => ({
      ...prev,
      [roomId]: [
        ...(prev[roomId] || []),
        { id: `u-${Date.now()}`, me: true, sender: copy.meName, time: copy.justNow, text },
      ],
    }));
    setDraft("");

    window.setTimeout(() => {
      setExtraMsgs((prev) => ({
        ...prev,
        [roomId]: [
          ...(prev[roomId] || []),
          {
            id: `a-${Date.now()}`,
            me: false,
            sender: senderName,
            time: copy.justNow,
            text: replyText,
          },
        ],
      }));
    }, 650);
  };

  return (
    <div className="im-window" aria-label={copy.desktopLabel}>
      <div className="im-titlebar">
        <div className="im-traffic" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="im-window-title">
          <Monitor size={13} />
          <span>{copy.windowTitle}</span>
        </div>
        <div className="im-node-pill">
          <ShieldCheck size={12} />
          <span>{copy.nodeStatus}</span>
        </div>
      </div>

      <div className="im-body">
        <aside className="im-sidebar" aria-label="Conversations">
          <div className="im-sidebar-note">{copy.searchHint}</div>
          <div className="im-thread-list">
            {copy.rooms.map((room) => {
              const active = room.id === activeRoom.id;
              return (
                <button
                  key={room.id}
                  type="button"
                  className={`im-thread${active ? " is-active" : ""}`}
                  onClick={() => setActiveRoomId(room.id)}
                >
                  <span className={`im-avatar ${room.av}`}>{room.short}</span>
                  <div className="im-thread-main">
                    <div className="im-thread-top">
                      <strong>{room.name}</strong>
                      <span>{room.time}</span>
                    </div>
                    <p>{room.preview}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        <div className="im-chat">
          <div className="im-chat-head">
            <div>
              <strong>{activeRoom.name}</strong>
              <span>{activeRoom.role}</span>
            </div>
            <span className="im-enc-tag">
              <Lock size={11} />
              <span>E2E</span>
            </span>
          </div>

          <div className="im-memory-banner">
            <div className="im-memory-left">
              <span className="im-memory-kicker">
                <Sparkles size={11} />
                <span>{copy.memoryTag}</span>
              </span>
              <strong>{activeRoom.memoryTitle}</strong>
              <small>{activeRoom.memoryNote}</small>
            </div>
            <span className="im-memory-pill">{copy.memoryAction}</span>
          </div>

          <div className="im-messages" ref={scrollRef}>
            {allMessages.map((msg) => (
              <div key={msg.id} className={`im-msg${msg.me ? " is-me" : ""}`}>
                <div className="im-msg-meta">
                  <span>{msg.sender}</span>
                  <span>{msg.time}</span>
                </div>
                <div className="im-bubble">
                  {msg.voice ? (
                    <span className="im-voice-tag">
                      <Mic size={11} />
                      <span>{msg.voice}</span>
                    </span>
                  ) : null}
                  <span>{msg.text}</span>
                </div>
              </div>
            ))}
          </div>

          <form className="im-composer" onSubmit={handleSend}>
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={copy.inputPlaceholder}
              aria-label={copy.inputPlaceholder}
            />
            <button type="submit" aria-label={copy.sendAria}>
              <Send size={14} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export function LiveExperienceStage({ lang = "zh-Hans", mobileOnly = false }) {
  const copy = getSiteCopy(lang).liveDemo;
  const encodedLang = encodeURIComponent(lang);
  const demoEmbedSrc = `./demo/index.html?embed=1&lang=${encodedLang}`;
  const demoStandaloneSrc = `./demo/index.html?lang=${encodedLang}`;

  if (mobileOnly) {
    return (
      <div className="m-live-stage">
        <div className="m-live-frame">
          <iframe
            key={demoEmbedSrc}
            src={demoEmbedSrc}
            title={copy.phoneLabel}
            className="live-demo-iframe"
            loading="lazy"
          />
        </div>
        <a
          className="m-live-open"
          href={demoStandaloneSrc}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>{copy.openFullDemo}</span>
        </a>
      </div>
    );
  }

  return (
    <div className="live-stage">
      <div className="live-stage-bar">
        <span className="live-stage-badge">
          <span className="live-stage-dot" aria-hidden="true" />
          <span>{copy.badge}</span>
        </span>

        <a
          className="live-open-link"
          href={demoStandaloneSrc}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>{copy.openFullDemo}</span>
          <ArrowUpRight size={13} />
        </a>
      </div>

      <div className="live-stage-grid is-both">
        <div className="live-desktop-col">
          <DesktopIMWindow lang={lang} />
        </div>

        <div className="live-phone-col">
          <div className="phone-frame is-embedded-live">
            <div className="phone-bezel is-embedded-live">
              <div className="phone-status" aria-hidden="true">
                <span className="phone-time">09:41</span>
                <span className="phone-island" />
                <span className="phone-signals">
                  <i className="sig-bars">
                    <b />
                    <b />
                    <b />
                    <b />
                  </i>
                  <i className="sig-bat">
                    <b />
                  </i>
                </span>
              </div>
              <div className="phone-iframe-host">
                <iframe
                  key={demoEmbedSrc}
                  src={demoEmbedSrc}
                  title={copy.phoneLabel}
                  className="live-demo-iframe"
                  loading="lazy"
                />
              </div>
              <div className="phone-home-indicator" aria-hidden="true" />
            </div>
          </div>
          <p className="showcase-hint">{copy.phoneLabel}</p>
        </div>
      </div>
    </div>
  );
}
