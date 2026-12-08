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

const DESKTOP_IM_DATA = {
  zh: {
    badge: "双端实时同步演示 · 无需下载",
    windowTitle: "FNB 桌面端 · 此刻与对话",
    nodeStatus: "本机节点在线 · 端到端加密",
    searchHint: "在线可直接点选对话并发送消息体验",
    inputPlaceholder: "发条消息试试，按回车发送…",
    sendAria: "发送消息",
    memoryTag: "关联记忆草稿",
    memoryAction: "已留存证据",
    openFullDemo: "独立窗口打开手机端体验 ↗",
    phoneLabel: "手机端 1:1 实机体验（直接点击操作）",
    desktopLabel: "桌面端 IM 交互效果",
    modeBoth: "双端同屏",
    modeDesktop: "仅桌面端 IM",
    modePhone: "仅手机端",
    meName: "我",
    justNow: "刚刚",
    rooms: [
      {
        id: "linzhou",
        name: "林舟",
        short: "舟",
        av: "av1",
        role: "伴侣 · 本地加密",
        time: "14:48",
        unread: 1,
        preview: "复查结果出来了，下周三记得再拍个片。",
        memoryTitle: "陪小舟医院复查与后续安排",
        memoryNote: "来源：5 条对话 + 1 条语音转写 · 待你确认后归档",
        autoReply: "收到啦，我把下周三上午先留出来，晚上回家再对一下清单。",
        messages: [
          {
            id: "d1",
            me: false,
            sender: "林舟",
            time: "14:22",
            text: "刚从诊室出来，片子医生看了，说恢复比预期快很多。",
          },
          {
            id: "d2",
            me: true,
            sender: "我",
            time: "14:25",
            text: "太好了！医生有没有说接下来还需要注意什么？",
          },
          {
            id: "d3",
            me: false,
            sender: "林舟",
            time: "14:31",
            voice: "0:16",
            text: "前两周别提重物，下周三上午再来拍一次复查片，确认长稳就可以停药了。",
          },
          {
            id: "d4",
            me: false,
            sender: "林舟",
            time: "14:48",
            text: "复查结果出来了，医生说恢复得不错，下周三记得再拍个片。",
          },
        ],
      },
      {
        id: "renovation",
        name: "城南新居装修群",
        short: "居",
        av: "av5",
        role: "3 人 · 林舟、老周监理、我",
        time: "11:05",
        unread: 0,
        preview: "老周监理：周六上午 10:00 现场核对弱电箱走线。",
        memoryTitle: "城南新居水电验收与橱柜定稿",
        memoryNote: "已沉淀为长期记忆 · 关联 6 条现场记录",
        autoReply: "老周监理：好的，周六上午 10 点我在门口等你们，图纸我都带齐。",
        messages: [
          {
            id: "r1",
            me: false,
            sender: "老周监理",
            time: "10:12",
            text: "水电开槽刚复核完，书房多留了两根六类网线直通机柜位。",
          },
          {
            id: "r2",
            me: false,
            sender: "林舟",
            time: "10:34",
            text: "橱柜台面我们最后还是选了暖白石英石，和墙面色温更搭。",
          },
          {
            id: "r3",
            me: true,
            sender: "我",
            time: "10:50",
            text: "辛苦老周，那弱电箱走线我们周六上午 10 点一起去现场核对？",
          },
          {
            id: "r4",
            me: false,
            sender: "老周监理",
            time: "11:05",
            text: "可以，周六上午 10:00 现场核对弱电箱走线，顺便把封槽单签了。",
          },
        ],
      },
      {
        id: "mingyuan",
        name: "陈明远",
        short: "远",
        av: "av0",
        role: "研发伙伴 · 双活节点",
        time: "13:20",
        unread: 0,
        preview: "家里主节点双活同步跑稳了，晚上发 v0.3.6。",
        memoryTitle: "家庭主节点封账与备份隔离",
        memoryNote: "每日 03:30 自动冷备 · 数据留在自有硬盘",
        autoReply: "收到，我同步更新一下桌面端安装包校验清单。",
        messages: [
          {
            id: "m1",
            me: false,
            sender: "陈明远",
            time: "11:40",
            text: "刚才把备用节点的自动备份和外网通道都测通了。",
          },
          {
            id: "m2",
            me: true,
            sender: "我",
            time: "12:05",
            text: "好，以后家里主节点就当正式长期账本跑，不再做清空测试。",
          },
          {
            id: "m3",
            me: false,
            sender: "陈明远",
            time: "13:20",
            text: "家里主节点双活同步跑稳了，晚上把 FNB 桌面节点 v0.3.6 发出去。",
          },
        ],
      },
      {
        id: "tea",
        name: "周末茶叙 · 梅家坞",
        short: "茶",
        av: "av4",
        role: "3 人 · 周扬、林舟、我",
        time: "昨天",
        unread: 0,
        preview: "今天这趟太解压了，顺便敲定了年底行程。",
        memoryTitle: "杭州梅家坞周末茶叙",
        memoryNote: "已关联地点与 2 条照片记录",
        autoReply: "周扬：下次雨停了再约一壶明前龙井！",
        messages: [
          {
            id: "t1",
            me: false,
            sender: "周扬",
            time: "昨天 15:10",
            text: "我在梅家坞村 142 号院子里泡好茶了，靠窗那桌风很舒服。",
          },
          {
            id: "t2",
            me: true,
            sender: "我",
            time: "昨天 15:18",
            text: "快到村口了，带了点刚烤的核桃酥。",
          },
          {
            id: "t3",
            me: false,
            sender: "林舟",
            time: "昨天 16:30",
            text: "今天这趟太解压了，顺便把年底回老家的时间也敲定了。",
          },
        ],
      },
    ],
  },
  en: {
    badge: "Live Dual-Device Demo · No Install Needed",
    windowTitle: "FNB Desktop · Moment & Chat",
    nodeStatus: "Home node online · End-to-end encrypted",
    searchHint: "Pick any thread and send a live test message",
    inputPlaceholder: "Write a message and press Enter…",
    sendAria: "Send message",
    memoryTag: "Linked Memory Draft",
    memoryAction: "Source verified",
    openFullDemo: "Open mobile demo in new tab ↗",
    phoneLabel: "1:1 Interactive Mobile App (Live)",
    desktopLabel: "Desktop IM Experience",
    modeBoth: "Side by Side",
    modeDesktop: "Desktop IM",
    modePhone: "Mobile App",
    meName: "Me",
    justNow: "Just now",
    rooms: [
      {
        id: "linzhou",
        name: "Clara Lin",
        short: "CL",
        av: "av1",
        role: "Partner · Local Encrypted",
        time: "14:48",
        unread: 1,
        preview: "Follow-up looks great! Next Wednesday for the final scan.",
        memoryTitle: "Clinic Follow-Up & Next Steps",
        memoryNote: "From 5 messages + 1 voice note · Waiting for your confirmation",
        autoReply: "Got it! I have blocked next Wednesday morning on our calendar.",
        messages: [
          {
            id: "d1",
            me: false,
            sender: "Clara Lin",
            time: "14:22",
            text: "Just stepped out of the clinic. The doctor said recovery is ahead of schedule.",
          },
          {
            id: "d2",
            me: true,
            sender: "Me",
            time: "14:25",
            text: "That is a huge relief! Anything we need to watch out for?",
          },
          {
            id: "d3",
            me: false,
            sender: "Clara Lin",
            time: "14:31",
            voice: "0:16",
            text: "Avoid heavy lifting for two weeks, then come back next Wednesday morning for one final scan.",
          },
          {
            id: "d4",
            me: false,
            sender: "Clara Lin",
            time: "14:48",
            text: "Follow-up looks great! Remember next Wednesday morning for the final scan.",
          },
        ],
      },
      {
        id: "renovation",
        name: "Cedar St. Renovation",
        short: "CS",
        av: "av5",
        role: "3 people · Clara, Sam, Me",
        time: "11:05",
        unread: 0,
        preview: "Sam Miller: Saturday 10:00 AM on-site to verify wiring.",
        memoryTitle: "Wiring Inspection & Cabinet Sign-Off",
        memoryNote: "Saved to Memory · Linked to 6 on-site records",
        autoReply: "Sam Miller: Perfect, see you both Saturday at 10:00 AM with the blueprints.",
        messages: [
          {
            id: "r1",
            me: false,
            sender: "Sam Miller",
            time: "10:12",
            text: "Electrical channels passed inspection and two Cat6 lines now reach the study rack.",
          },
          {
            id: "r2",
            me: false,
            sender: "Clara Lin",
            time: "10:34",
            text: "We finalized warm white quartz for the kitchen counter to match the matte walls.",
          },
          {
            id: "r3",
            me: true,
            sender: "Me",
            time: "10:50",
            text: "Thanks Sam! Shall we walk through the cabinet wiring at 10:00 AM Saturday?",
          },
          {
            id: "r4",
            me: false,
            sender: "Sam Miller",
            time: "11:05",
            text: "Confirmed. Saturday 10:00 AM on-site to verify the wiring and sign off.",
          },
        ],
      },
      {
        id: "mingyuan",
        name: "David Chen",
        short: "DC",
        av: "av0",
        role: "Engineering · Dual-Node",
        time: "13:20",
        unread: 0,
        preview: "Home NAS sync is rock solid. Shipping v0.3.6 tonight.",
        memoryTitle: "Home NAS Freeze & Nightly Backup",
        memoryNote: "Automated 03:30 AM cold backup · Stays on your hardware",
        autoReply: "Sounds good — updating the checksum manifest for Desktop Node v0.3.6 now.",
        messages: [
          {
            id: "m1",
            me: false,
            sender: "David Chen",
            time: "11:40",
            text: "Verified the standby node storage volume and the nightly backup task.",
          },
          {
            id: "m2",
            me: true,
            sender: "Me",
            time: "12:05",
            text: "Great — primary home NAS stays append-only as our permanent archive from now on.",
          },
          {
            id: "m3",
            me: false,
            sender: "David Chen",
            time: "13:20",
            text: "Home NAS active-active sync is rock solid. Shipping Desktop Node v0.3.6 tonight.",
          },
        ],
      },
      {
        id: "tea",
        name: "Weekend Tea · Laurelhurst",
        short: "WT",
        av: "av4",
        role: "3 people · Owen, Clara, Me",
        time: "Yesterday",
        unread: 0,
        preview: "Such a relaxing afternoon, and we locked in holiday dates.",
        memoryTitle: "Weekend Tea at Laurelhurst Courtyard",
        memoryNote: "Linked to location pin & 2 photos",
        autoReply: "Owen Park: Count me in for another pot once the rain clears!",
        messages: [
          {
            id: "t1",
            me: false,
            sender: "Owen Park",
            time: "Yesterday 15:10",
            text: "Got the window table at 142 Laurelhurst Courtyard and started brewing oolong.",
          },
          {
            id: "t2",
            me: true,
            sender: "Me",
            time: "Yesterday 15:18",
            text: "Almost there — bringing fresh walnut pastries.",
          },
          {
            id: "t3",
            me: false,
            sender: "Clara Lin",
            time: "Yesterday 16:30",
            text: "Such a relaxing afternoon, and we finally locked in our holiday travel dates.",
          },
        ],
      },
    ],
  },
};

function DesktopIMWindow({ lang }) {
  const copy = DESKTOP_IM_DATA[lang] || DESKTOP_IM_DATA.zh;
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

export function LiveExperienceStage({ lang = "zh", mobileOnly = false }) {
  const copy = DESKTOP_IM_DATA[lang] || DESKTOP_IM_DATA.zh;
  const demoEmbedSrc = `./demo/index.html?embed=1&lang=${lang === "en" ? "en" : "zh"}`;
  const demoStandaloneSrc = `./demo/index.html?lang=${lang === "en" ? "en" : "zh"}`;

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
