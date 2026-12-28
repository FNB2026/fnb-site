(() => {
  'use strict';

  const LANG_STORAGE_KEY = 'fnb-site-lang';
  const SUPPORTED = [
    'zh-Hans', 'zh-Hant', 'en', 'ja', 'ko',
    'de', 'fr', 'es', 'ru',
    'hi', 'my', 'vi', 'th', 'id',
    'ar', 'fa', 'he',
  ];

  function normalizeLocale(raw) {
    if (!raw) return null;
    const cleaned = String(raw).trim().replace(/_/g, '-').toLowerCase();
    if (!cleaned) return null;
    if (cleaned === 'zh' || cleaned === 'zh-cn' || cleaned === 'zh-sg' || cleaned.startsWith('zh-hans')) {
      return 'zh-Hans';
    }
    if (cleaned === 'zh-tw' || cleaned === 'zh-hk' || cleaned === 'zh-mo' || cleaned.startsWith('zh-hant')) {
      return 'zh-Hant';
    }
    if (cleaned === 'en' || cleaned.startsWith('en-')) return 'en';
    const base = cleaned.split('-')[0];
    return SUPPORTED.find((code) => code.toLowerCase() === cleaned || code.toLowerCase() === base) || null;
  }

  function resolveLocale() {
    try {
      const params = new URLSearchParams(window.location.search);
      const fromUrl = normalizeLocale(params.get('lang'));
      if (fromUrl) return fromUrl;
    } catch {
      // ignore malformed URL params
    }
    try {
      const saved = normalizeLocale(window.localStorage.getItem(LANG_STORAGE_KEY));
      if (saved) return saved;
    } catch {
      // ignore storage restrictions
    }
    if (/(^|\.)fnbapp\.cn$/i.test(window.location.hostname || '')) {
      return 'zh-Hans';
    }
    const navList = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : (navigator.language ? [navigator.language] : []);
    for (const tag of navList) {
      const matched = normalizeLocale(tag);
      if (matched) return matched;
    }
    return 'en';
  }

  function isPlainObj(v) {
    return Boolean(v && typeof v === 'object' && !Array.isArray(v));
  }

  function deepMerge(base, patch) {
    if (!isPlainObj(base)) return structuredClone(patch);
    const out = structuredClone(base);
    if (!isPlainObj(patch)) return out;
    for (const [k, v] of Object.entries(patch)) {
      if (isPlainObj(v) && isPlainObj(out[k])) {
        out[k] = deepMerge(out[k], v);
      } else if (v !== undefined) {
        out[k] = structuredClone(v);
      }
    }
    return out;
  }

  function fmt(template, vars = {}) {
    return String(template ?? '').replace(/\{([a-zA-Z0-9_]+)\}/g, (_, key) =>
      Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : `{${key}}`,
    );
  }

  let I18N = null;
  let PEOPLE = [];
  let SHADOW_ENTITIES = [];
  let ROOMS = {};
  let BLOCKS = {};
  let LOOSE_MEMORIES = [];
  let FOLDED_CHITCHAT = [];
  let state = null;
  let toastTimer = null;
  let voiceTimer = null;
  let currentLocale = resolveLocale();

  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (s) => String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  function createInitialState(pack) {
    return {
      themeMode: 'day',
      activeTab: 'flow',
      composerOpen: false,
      composerText: '',
      pendingDraft: structuredClone(pack.data.pendingDraft),
      inlinePendingConfirmed: false,
      trailExpanded: false,
      playingVoiceId: null,
      sunkTileIds: [],
      userNotes: [],
      nodeView: 'field',
      nodeTimeScale: 'now',
      nodeDim: 'all',
      selectedNodeId: 'linzhou',
      mentionOpen: false,
      dirSearch: '',
      dirScope: 'all',
      memStratum: 'recent',
      memMedia: 'all',
      memVoiceProv: 'all',
      memImportantOnly: false,
      memSearchOpen: false,
      memQuery: '',
      memLooseExpanded: {},
      memChitchatOpen: false,
      aiMode: 'hybrid',
      lexicon: structuredClone(pack.data.lexicon),
      subpages: [],
    };
  }

  async function fetchPack(code) {
    const res = await fetch(`./i18n/${encodeURIComponent(code)}.json`, { cache: 'no-cache' });
    if (!res.ok) throw new Error(`Failed to load i18n pack: ${code}`);
    return res.json();
  }

  async function loadLocale(code) {
    const enPack = await fetchPack('en');
    let merged = enPack;
    if (code !== 'en') {
      try {
        const localPack = await fetchPack(code);
        merged = deepMerge(enPack, localPack);
      } catch {
        merged = enPack;
      }
    }

    I18N = merged;
    PEOPLE = structuredClone(I18N.data.people);
    SHADOW_ENTITIES = structuredClone(I18N.data.shadowEntities);
    ROOMS = structuredClone(I18N.data.rooms);
    BLOCKS = structuredClone(I18N.data.blocks);
    LOOSE_MEMORIES = structuredClone(I18N.data.looseMemories);
    FOLDED_CHITCHAT = structuredClone(I18N.data.foldedChitchat);

    const prevTheme = state?.themeMode || 'day';
    const prevTab = state?.activeTab || 'flow';
    state = createInitialState(I18N);
    state.themeMode = prevTheme;
    state.activeTab = prevTab;

    const meta = I18N.meta || {};
    const root = document.documentElement;
    root.lang = meta.htmlLang || code;
    root.dir = meta.dir === 'rtl' ? 'rtl' : 'ltr';
    root.dataset.locale = meta.code || code;
    root.dataset.ltrProgress = meta.ltrProgress ? 'true' : 'false';
    if (meta.fontStack) root.style.setProperty('--demo-font-sans', meta.fontStack);
    if (meta.minLineHeight) root.style.setProperty('--demo-line-height', String(meta.minLineHeight));
    document.title = I18N.chrome.pageTitle;

    const note = $('#desktop-brand-note');
    if (note) note.textContent = I18N.chrome.desktopBrandNote;
    const backLink = $('#desktop-back-link');
    if (backLink) backLink.textContent = I18N.chrome.backToSite;

    document.querySelectorAll('[data-tab-label]').forEach((el) => {
      const key = el.getAttribute('data-tab-label');
      if (I18N.chrome.tabs[key]) el.textContent = I18N.chrome.tabs[key];
    });
    document.querySelectorAll('.tab-item').forEach((btn) => {
      const active = btn.dataset.tab === state.activeTab;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    applyTheme(state.themeMode);
    renderAll();
  }

  function applyTheme(mode) {
    if (!state || !I18N) return;
    state.themeMode = mode;
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const resolved = mode === 'system' ? (prefersDark ? 'night' : 'day') : mode;
    document.documentElement.setAttribute('data-theme', resolved);
    const meta = $('#meta-theme-color');
    if (meta) meta.setAttribute('content', resolved === 'night' ? '#111110' : '#F7F7F5');
    const lbl = $('#desktop-theme-label');
    if (lbl) lbl.textContent = resolved === 'night' ? I18N.chrome.themeNight : I18N.chrome.themeDay;
  }

  function showToast(text, undoFn = null) {
    const host = $('#toast-host');
    if (!host) return;
    clearTimeout(toastTimer);
    host.innerHTML = `
      <div class="toast">
        <span>${esc(text)}</span>
        ${undoFn ? `<button type="button" class="toast-undo" id="toast-undo-btn">${esc(I18N.ui.undo)}</button>` : ''}
      </div>
    `;
    if (undoFn) {
      $('#toast-undo-btn')?.addEventListener('click', () => {
        clearTimeout(toastTimer);
        host.innerHTML = '';
        undoFn();
      });
    }
    toastTimer = setTimeout(() => {
      host.innerHTML = '';
    }, 3200);
  }

  function openSheet(html, bindFn) {
    const backdrop = $('#sheet-backdrop');
    const panel = $('#sheet-panel');
    panel.innerHTML = html;
    backdrop.hidden = false;
    bindFn?.(panel);
  }

  function closeSheet() {
    $('#sheet-backdrop').hidden = true;
    $('#sheet-panel').innerHTML = '';
  }

  function pushSubpage(page) {
    state.subpages.push(page);
    renderSubpages();
  }

  function popSubpage() {
    state.subpages.pop();
    renderSubpages();
  }

  function avatarHtml(short, av, size = 'md') {
    const cls = av === 'self' ? 'self' : `av-${av}`;
    return `<span class="avatar ${size} ${cls}">${esc(short)}</span>`;
  }

  function clusterHtml(items, size = 'sm') {
    return `<span class="avatar-cluster">${items.map((i) => avatarHtml(i.short, i.av, size)).join('')}</span>`;
  }

  function progressBoxHtml() {
    const pct = Number(I18N.chrome.progressPct) || 68;
    const isLtr = Boolean(I18N.meta?.ltrProgress);
    const label = fmt(I18N.chrome.progressLabel, { pct });
    return `
      <div class="demo-progress-box">
        <div class="demo-progress-head">
          <span>${esc(label)}</span>
          <span class="demo-progress-meta">${esc(I18N.chrome.voiceStatus)}</span>
        </div>
        <div class="demo-progress-track"${isLtr ? ' dir="ltr"' : ''} role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
          <div class="demo-progress-fill" style="width:${pct}%"></div>
        </div>
      </div>
    `;
  }

  function toggleVoicePlay(voiceId) {
    clearTimeout(voiceTimer);
    if (state.playingVoiceId === voiceId) {
      state.playingVoiceId = null;
      renderAll();
      return;
    }
    state.playingVoiceId = voiceId;
    renderAll();
    voiceTimer = setTimeout(() => {
      state.playingVoiceId = null;
      renderAll();
    }, 4500);
  }

  function renderFlowTab() {
    const ui = I18N.ui;
    const f = I18N.data.flow;
    const sunk = new Set(state.sunkTileIds);
    const searchQ = state.composerText.trim();
    const isShortSearch = state.composerOpen && searchQ.length > 0 && searchQ.length <= 16;

    let searchOverlayHtml = '';
    if (isShortSearch) {
      const qLower = searchQ.toLowerCase();
      const hits = [];
      PEOPLE.forEach((p) => {
        if (p.name.toLowerCase().includes(qLower) || p.role.toLowerCase().includes(qLower)) {
          hits.push({ tag: ui.tagPerson, title: p.name, sub: p.role, action: `room:${p.roomId}` });
        }
      });
      Object.values(ROOMS).forEach((r) => {
        if (r.title.toLowerCase().includes(qLower) && !hits.some((h) => h.action === `room:${r.id}`)) {
          hits.push({ tag: ui.tagRoom, title: r.title, sub: r.subtitle, action: `room:${r.id}` });
        }
      });
      Object.values(BLOCKS).forEach((b) => {
        if (b.title.toLowerCase().includes(qLower) || b.summary.toLowerCase().includes(qLower)) {
          hits.push({ tag: ui.tagBlock, title: b.title, sub: b.timeSpan, action: `block:${b.id}` });
        }
      });
      searchOverlayHtml = `
        <div class="search-overlay">
          <div class="search-hint">${esc(hits.length ? fmt(ui.searchHitHint, { n: hits.length }) : ui.searchMissHint)}</div>
          ${hits.slice(0, 5).map((h) => `
            <button type="button" class="search-hit" data-search-hit="${esc(h.action)}">
              <span class="search-hit-tag">${esc(h.tag)}</span>
              <div class="leaf-body">
                <div class="leaf-title">${esc(h.title)}</div>
                <div class="leaf-sub">${esc(h.sub)}</div>
              </div>
            </button>
          `).join('')}
        </div>
      `;
    }

    const headerHtml = state.composerOpen
      ? `
        <div class="composer-expanded-wrap">
          <div class="composer-bar">
            <button type="button" class="icon-btn" id="composer-close" aria-label="${esc(ui.composerCloseAria)}">✕</button>
            <input type="text" class="composer-input" id="composer-input" value="${esc(state.composerText)}" placeholder="${esc(ui.composerPlaceholder)}" autocomplete="off" />
            <button type="button" class="composer-send ${searchQ ? 'accent' : ''}" id="composer-submit" aria-label="${esc(searchQ ? ui.composerSendAria : ui.composerVoiceAria)}">
              ${searchQ ? '↑' : '🎙'}
            </button>
          </div>
          ${searchOverlayHtml}
        </div>
      `
      : `
        <header class="page-header">
          <h1 class="page-title">${esc(I18N.chrome.tabs.flow)}</h1>
          <button type="button" class="composer-pill-compact" id="composer-open">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
            <span>${esc(ui.searchPlaceholder)}</span>
          </button>
        </header>
      `;

    const draftHtml = state.pendingDraft
      ? `
        <div class="draft-unit" data-open-block="${esc(state.pendingDraft.blockId)}">
          <div class="draft-unit-body">
            <div class="draft-unit-kicker"><span class="status-dot accent"></span>${esc(ui.draftKicker)}</div>
            <div class="draft-unit-title">${esc(state.pendingDraft.title)}</div>
            <div class="draft-unit-meta">${esc(state.pendingDraft.meta)}</div>
          </div>
          <div class="draft-unit-actions">
            <button type="button" class="pill-btn ghost" data-draft-edit>${esc(ui.draftEdit)}</button>
            <button type="button" class="pill-btn primary" data-draft-confirm>${esc(ui.draftConfirm)}</button>
          </div>
        </div>
      `
      : '';

    const userNotesHtml = state.userNotes.map((n) => `
      <div class="tile-card">
        <div class="tile-head">
          <div class="tile-head-left">
            ${avatarHtml(ui.meShort, 'self', 'sm')}
            <div class="tile-title-block">
              <div class="tile-name">${esc(ui.noteTitle)}</div>
            </div>
          </div>
          <div class="tile-meta-right"><span>${esc(ui.justNow)}</span></div>
        </div>
        <div class="tile-body clamp-3">${esc(n.text)}</div>
      </div>
    `).join('');

    const pLin = PEOPLE[0];
    const pMing = PEOPLE[1];
    const pSu = PEOPLE[2];
    const pZhou = PEOPLE[3];
    const pMom = PEOPLE[4];
    const pLao = PEOPLE[5];

    const pair1Html = (!sunk.has('tile-linzhou') || !sunk.has('tile-mingyuan')) ? `
      <div class="pair-row">
        ${!sunk.has('tile-linzhou') ? `
          <div class="tile-card" data-open-room="room-linzhou" data-tile-id="tile-linzhou">
            <div class="tile-head">
              <div class="tile-head-left">
                ${avatarHtml(pLin.short, pLin.av, 'sm')}
                <div class="tile-title-block"><div class="tile-name">${esc(pLin.name)}</div></div>
              </div>
              <div class="tile-meta-right">
                <span>${esc(pLin.lastTime)}</span>
                <button type="button" class="tile-more-btn" data-gov="tile-linzhou" data-gov-title="${esc(pLin.name)}">···</button>
              </div>
            </div>
            <div class="tile-body">${esc(f.linzhouText)}</div>
          </div>
        ` : ''}
        ${!sunk.has('tile-mingyuan') ? `
          <div class="tile-card" data-open-room="room-mingyuan" data-tile-id="tile-mingyuan">
            <div class="tile-head">
              <div class="tile-head-left">
                ${avatarHtml(pMing.short, pMing.av, 'sm')}
                <div class="tile-title-block"><div class="tile-name">${esc(pMing.name)}</div></div>
              </div>
              <div class="tile-meta-right">
                <span>${esc(pMing.lastTime)}</span>
                <button type="button" class="tile-more-btn" data-gov="tile-mingyuan" data-gov-title="${esc(pMing.name)}">···</button>
              </div>
            </div>
            <div class="tile-body">${esc(f.mingyuanText)}</div>
          </div>
        ` : ''}
      </div>
    ` : '';

    const renoHtml = !sunk.has('tile-renovation') ? `
      <div class="tile-card important" data-open-room="room-renovation" data-tile-id="tile-renovation">
        <div class="tile-head">
          <div class="tile-head-left">
            ${clusterHtml([{ short: pLin.short, av: pLin.av }, { short: pLao.short, av: pLao.av }], 'sm')}
            <div class="tile-title-block">
              <div class="tile-name">${esc(f.renoName)}</div>
              <div class="tile-ai-title">${esc(f.renoAiTitle)}</div>
            </div>
          </div>
          <div class="tile-meta-right">
            <span>${esc(f.renoMeta)}</span>
            <button type="button" class="tile-more-btn" data-gov="tile-renovation" data-gov-title="${esc(f.renoName)}">···</button>
          </div>
        </div>
        <div class="tile-body">${esc(f.renoBody)}</div>
        ${!state.inlinePendingConfirmed ? `
          <div class="tile-inline-pending">
            <div class="tile-inline-pending-text">
              <span class="status-dot accent"></span>
              <span>${esc(f.renoPending)}</span>
            </div>
            <button type="button" class="pill-btn primary" data-confirm-inline>${esc(ui.inlinePendingConfirm)}</button>
          </div>
        ` : ''}
        <div>
          <button type="button" class="trail-toggle" data-toggle-trail>
            ${esc(state.trailExpanded ? ui.trailCollapse : fmt(ui.trailExpand, { n: f.renoTrails.length }))}
          </button>
          ${state.trailExpanded ? `
            <div class="trail-list">
              ${f.renoTrails.map((tr) => `<div class="trail-item"><strong>${esc(tr.who)}</strong>${esc(tr.text)}</div>`).join('')}
            </div>
          ` : ''}
        </div>
      </div>
    ` : '';

    const isVoicePlaying = state.playingVoiceId === 'flow-voice-1';
    const voiceHtml = !sunk.has('tile-voice') ? `
      <div class="tile-card" data-tile-id="tile-voice">
        <div class="tile-head">
          <div class="tile-head-left">
            ${avatarHtml(ui.meShort, 'self', 'sm')}
            <div class="tile-title-block">
              <div class="tile-name">${esc(f.voiceTitle)}</div>
            </div>
          </div>
          <div class="tile-meta-right">
            <span>13:05</span>
            <button type="button" class="tile-more-btn" data-gov="tile-voice" data-gov-title="${esc(f.voiceGovTitle)}">···</button>
          </div>
        </div>
        <div class="voice-strip ${isVoicePlaying ? 'playing' : ''}" dir="ltr">
          <button type="button" class="voice-play-btn" data-play-voice="flow-voice-1" aria-label="${esc(ui.playVoiceAria)}">
            ${isVoicePlaying ? '❚❚' : '▶'}
          </button>
          <div class="voice-waves">
            ${[35, 70, 52, 90, 60, 45, 85, 95, 50, 72, 40, 82, 65, 55, 88, 48, 62, 38].map((h, i) => `<span style="height:${h}%;animation-delay:${(i % 5) * 0.12}s"></span>`).join('')}
          </div>
          <span class="voice-dur">${esc(f.voiceDur)}</span>
        </div>
        <div class="tile-body clamp-3">${esc(f.voiceText)}</div>
        <span class="lexicon-badge">${esc(f.voiceBadge)}</span>
      </div>
    ` : '';

    const locHtml = !sunk.has('tile-tea') ? `
      <div class="tile-card" data-open-room="room-tea" data-tile-id="tile-tea">
        <div class="tile-head">
          <div class="tile-head-left">
            ${clusterHtml([{ short: pZhou.short, av: pZhou.av }, { short: pLin.short, av: pLin.av }], 'sm')}
            <div class="tile-title-block">
              <div class="tile-name">${esc(f.teaName)}</div>
            </div>
          </div>
          <div class="tile-meta-right">
            <span>${esc(f.teaMeta)}</span>
            <button type="button" class="tile-more-btn" data-gov="tile-tea" data-gov-title="${esc(f.teaName)}">···</button>
          </div>
        </div>
        <div class="location-card">
          <div class="location-map-thumb">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg>
          </div>
          <div class="leaf-body">
            <div class="location-name">${esc(f.locName)}</div>
            <div class="location-addr">${esc(f.locAddr)}</div>
          </div>
        </div>
      </div>
    ` : '';

    const pair2Html = (!sunk.has('tile-suqing') || !sunk.has('tile-family')) ? `
      <div class="pair-row">
        ${!sunk.has('tile-suqing') ? `
          <div class="tile-card" data-open-room="room-suqing" data-tile-id="tile-suqing">
            <div class="tile-head">
              <div class="tile-head-left">
                ${avatarHtml(pSu.short, pSu.av, 'sm')}
                <div class="tile-title-block"><div class="tile-name">${esc(pSu.name)}</div></div>
              </div>
              <div class="tile-meta-right"><span>${esc(f.timeYesterday)}</span></div>
            </div>
            <div class="tile-body">${esc(f.suqingText)}</div>
          </div>
        ` : ''}
        ${!sunk.has('tile-family') ? `
          <div class="tile-card" data-open-room="room-family" data-tile-id="tile-family">
            <div class="tile-head">
              <div class="tile-head-left">
                ${clusterHtml([{ short: pMom.short, av: pMom.av }, { short: pLin.short, av: pLin.av }], 'sm')}
                <div class="tile-title-block"><div class="tile-name">${esc(f.familyName)}</div></div>
              </div>
              <div class="tile-meta-right"><span>${esc(f.timeWed)}</span></div>
            </div>
            <div class="tile-body">${esc(f.familyText)}</div>
          </div>
        ` : ''}
      </div>
    ` : '';

    const viewport = $('#tab-viewport');
    viewport.innerHTML = `
      ${headerHtml}
      <div class="scroll-body">
        ${draftHtml}
        ${progressBoxHtml()}
        <div class="moment-stream">
          ${userNotesHtml}
          ${pair1Html}
          ${renoHtml}
          ${voiceHtml}
          ${locHtml}
          ${pair2Html}
        </div>
        <button type="button" class="stream-exit" id="jump-to-memory">
          <span>${esc(fmt(ui.streamExit, { n: 18 }))}</span>
          <span>›</span>
        </button>
        <div class="copresent-wrap">
          <div class="copresent-label">${esc(ui.copresentLabel)}</div>
          <div class="copresent-row">
            ${PEOPLE.map((p) => `
              <button type="button" class="copresent-item" data-greet="${esc(p.id)}">
                ${avatarHtml(p.short, p.av, 'lg')}
                <span>${esc(p.name)}</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    $('#composer-open')?.addEventListener('click', () => {
      state.composerOpen = true;
      renderFlowTab();
      $('#composer-input')?.focus();
    });
    $('#composer-close')?.addEventListener('click', () => {
      state.composerOpen = false;
      state.composerText = '';
      renderFlowTab();
    });
    let composing = false;
    const composerInput = $('#composer-input');
    const syncComposerInput = (e) => {
      state.composerText = e.target.value;
      if (composing || e.isComposing) return;
      const pos = e.target.selectionStart;
      renderFlowTab();
      const inp = $('#composer-input');
      if (inp) {
        inp.focus();
        inp.setSelectionRange(pos, pos);
      }
    };
    composerInput?.addEventListener('compositionstart', () => { composing = true; });
    composerInput?.addEventListener('compositionend', (e) => {
      composing = false;
      syncComposerInput(e);
    });
    composerInput?.addEventListener('input', syncComposerInput);
    const submitComposer = () => {
      const txt = state.composerText.trim();
      if (!txt) {
        showToast(ui.composerDemoToast);
        return;
      }
      state.userNotes.unshift({ id: `note-${Date.now()}`, text: txt });
      state.composerText = '';
      state.composerOpen = false;
      renderFlowTab();
      showToast(ui.composerSavedToast);
    };
    composerInput?.addEventListener('keydown', (e) => {
      if (e.isComposing || composing) return;
      if (e.key === 'Enter') submitComposer();
    });
    $('#composer-submit')?.addEventListener('click', submitComposer);

    viewport.querySelectorAll('[data-search-hit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [kind, id] = btn.dataset.searchHit.split(':');
        state.composerOpen = false;
        state.composerText = '';
        renderFlowTab();
        if (kind === 'room') pushSubpage({ type: 'room', id });
        if (kind === 'block') pushSubpage({ type: 'block', id });
      });
    });

    viewport.querySelector('[data-draft-confirm]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const old = state.pendingDraft;
      state.pendingDraft = null;
      renderFlowTab();
      showToast(ui.draftSavedToast, () => {
        state.pendingDraft = old;
        renderFlowTab();
      });
    });
    viewport.querySelector('[data-draft-edit]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      pushSubpage({ type: 'block', id: state.pendingDraft.blockId });
    });
    viewport.querySelector('[data-open-block]')?.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      pushSubpage({ type: 'block', id: e.currentTarget.dataset.openBlock });
    });

    viewport.querySelector('[data-confirm-inline]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      state.inlinePendingConfirmed = true;
      renderFlowTab();
      showToast(fmt(ui.inlinePendingDoneToast, { text: f.renoPending }));
    });

    viewport.querySelector('[data-toggle-trail]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      state.trailExpanded = !state.trailExpanded;
      renderFlowTab();
    });

    viewport.querySelectorAll('[data-play-voice]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleVoicePlay(btn.dataset.playVoice);
      });
    });

    viewport.querySelectorAll('[data-gov]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const tileId = btn.dataset.gov;
        const title = btn.dataset.govTitle;
        openSheet(`
          <div class="sheet-title">${esc(fmt(ui.govTitle, { title }))}</div>
          <button type="button" class="sheet-action" data-gov-act="snooze-tonight">${esc(ui.govTonight)} <span>${esc(ui.govTonightSub)}</span></button>
          <button type="button" class="sheet-action" data-gov-act="snooze-tomorrow">${esc(ui.govTomorrow)} <span>${esc(ui.govTomorrowSub)}</span></button>
          <button type="button" class="sheet-action danger" data-gov-act="sink">${esc(ui.govSink)} <span>${esc(ui.govSinkSub)}</span></button>
          <button type="button" class="sheet-action" data-gov-act="cancel">${esc(ui.cancel)}</button>
        `, (panel) => {
          panel.querySelectorAll('[data-gov-act]').forEach((actBtn) => {
            actBtn.addEventListener('click', () => {
              const act = actBtn.dataset.govAct;
              closeSheet();
              if (act === 'cancel') return;
              state.sunkTileIds.push(tileId);
              renderFlowTab();
              showToast(act === 'sink' ? fmt(ui.govSinkToast, { title }) : ui.govSnoozeToast, () => {
                state.sunkTileIds = state.sunkTileIds.filter((x) => x !== tileId);
                renderFlowTab();
              });
            });
          });
        });
      });
    });

    viewport.querySelectorAll('[data-open-room]').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        pushSubpage({ type: 'room', id: card.dataset.openRoom });
      });
    });

    $('#jump-to-memory')?.addEventListener('click', () => switchTab('block'));

    viewport.querySelectorAll('[data-greet]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const person = PEOPLE.find((p) => p.id === btn.dataset.greet);
        if (!person) return;
        openSheet(`
          <div class="sheet-title">${esc(fmt(ui.greetTitle, { name: person.name }))}</div>
          ${ui.greetOptions.map((opt) => `<button type="button" class="sheet-action" data-greet-send="${esc(opt)}">${esc(opt)} <span>${esc(ui.greetSendSuffix)}</span></button>`).join('')}
          <button type="button" class="sheet-action" data-greet-open>${esc(ui.greetOpen)} <span>›</span></button>
          <button type="button" class="sheet-action" data-greet-cancel>${esc(ui.cancel)}</button>
        `, (panel) => {
          panel.querySelectorAll('[data-greet-send]').forEach((b) => {
            b.addEventListener('click', () => {
              const text = b.dataset.greetSend;
              const room = ROOMS[person.roomId];
              room.messages.push({ id: `m-${Date.now()}`, sender: ui.meName, me: true, time: ui.justNow, text });
              closeSheet();
              pushSubpage({ type: 'room', id: person.roomId });
              showToast(fmt(ui.greetSentToast, { name: person.name }));
            });
          });
          panel.querySelector('[data-greet-open]')?.addEventListener('click', () => {
            closeSheet();
            pushSubpage({ type: 'room', id: person.roomId });
          });
          panel.querySelector('[data-greet-cancel]')?.addEventListener('click', closeSheet);
        });
      });
    });
  }

  function renderNodeTab() {
    const ui = I18N.ui;
    const viewport = $('#tab-viewport');
    const allNodes = [
      ...PEOPLE.map((p) => ({ ...p, isShadow: false })),
      ...SHADOW_ENTITIES.map((s) => ({ ...s, isShadow: true })),
    ];
    const visibleNodes = allNodes.filter((n) => state.nodeDim === 'all' || n.dim === state.nodeDim);
    const selected = allNodes.find((n) => n.id === state.selectedNodeId) || PEOPLE[0];

    const fieldHtml = `
      <div class="chip-band">
        ${[
          ['all', ui.dimAll],
          ['close', ui.dimClose],
          ['work', ui.dimWork],
          ['silent', ui.dimSilent],
        ].map(([k, lbl]) => `
          <button type="button" class="filter-pill ${state.nodeDim === k ? 'active' : ''}" data-dim="${k}">${esc(lbl)}</button>
        `).join('')}
      </div>

      <div class="gravity-stage" id="gravity-stage">
        <div class="gravity-ring r1"></div>
        <div class="gravity-ring r2"></div>
        <div class="gravity-ring r3"></div>
        <button type="button" class="gravity-center" id="open-self-node">${esc(ui.meShort)}</button>
        ${visibleNodes.map((n) => {
          const pos = n.orbit[state.nodeTimeScale] || n.orbit.now;
          const rad = (pos.a * Math.PI) / 180;
          const x = 50 + Math.cos(rad) * pos.r * 44;
          const y = 50 + Math.sin(rad) * pos.r * 44;
          return `
            <button type="button" class="gravity-node ${n.isShadow ? 'shadow' : ''} ${selected.id === n.id ? 'selected' : ''}"
              style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%"
              data-select-node="${esc(n.id)}">
              ${avatarHtml(n.short, n.av, 'md')}
              <span class="gravity-node-label">${esc(n.name)}</span>
            </button>
          `;
        }).join('')}
      </div>

      <div class="time-slider" role="group" aria-label="${esc(ui.timeScaleAria)}">
        ${['now', '30d', '1y', '8y'].map((k) => `
          <button type="button" class="${state.nodeTimeScale === k ? 'active' : ''}" data-time-scale="${k}">${esc(ui.timeScales[k])}</button>
        `).join('')}
      </div>

      <div class="gravity-preview">
        <div class="tile-head-left">
          ${avatarHtml(selected.short, selected.av, 'md')}
          <div class="leaf-body">
            <div class="leaf-title">${esc(selected.name)} · <span style="font-weight:500;color:var(--muted)">${esc(selected.role || selected.kind)}</span></div>
            <div class="leaf-sub">${esc(selected.bio || selected.note)}</div>
          </div>
        </div>
        ${!selected.isShadow ? `
          <button type="button" class="pill-btn primary" data-node-chat="${esc(selected.roomId)}">${esc(ui.chatBtn)}</button>
        ` : `
          <span class="search-hit-tag">${esc(ui.shadowTag)}</span>
        `}
      </div>

      <button type="button" class="loose-strip" id="toggle-mentions">
        <span>${esc(fmt(ui.shadowStrip, { n: SHADOW_ENTITIES.length }))}</span>
        <span>${state.mentionOpen ? '⌄' : '›'}</span>
      </button>
      ${state.mentionOpen ? `
        <div class="leaf-group" style="margin-top:8px">
          ${SHADOW_ENTITIES.map((s) => `
            <button type="button" class="leaf-row" data-select-node="${esc(s.id)}">
              ${avatarHtml(s.short, s.av, 'md')}
              <div class="leaf-body">
                <div class="leaf-title-row">
                  <span class="leaf-title">${esc(s.name)}</span>
                  <span class="leaf-time">${esc(s.kind)}</span>
                </div>
                <div class="leaf-sub">${esc(s.note)}</div>
              </div>
            </button>
          `).join('')}
        </div>
      ` : ''}
    `;

    const dirItems = [
      ...PEOPLE.map((p) => ({ kind: 'person', id: p.id, title: p.name, sub: `${p.role} · ${fmt(ui.dirBlocksSuffix, { n: p.blocksCount })}`, time: p.lastTime, short: p.short, av: p.av, roomId: p.roomId })),
      ...Object.values(ROOMS).filter((r) => r.type === 'group').map((g) => ({ kind: 'group', id: g.id, title: g.title, sub: g.subtitle, time: ui.dirRecent, cluster: g.cluster, roomId: g.id })),
      ...SHADOW_ENTITIES.map((s) => ({ kind: 'thing', id: s.id, title: s.name, sub: s.note, time: s.kind, short: s.short, av: s.av })),
    ].filter((it) => {
      if (state.dirScope !== 'all' && it.kind !== state.dirScope) return false;
      if (state.dirSearch.trim()) {
        const q = state.dirSearch.trim().toLowerCase();
        return it.title.toLowerCase().includes(q) || it.sub.toLowerCase().includes(q);
      }
      return true;
    });

    const listHtml = `
      <div class="composer-bar" style="border-color:var(--hairline);box-shadow:none;margin-bottom:8px">
        <span style="color:var(--faint);padding-inline-start:4px">⌕</span>
        <input type="text" class="composer-input" id="dir-search" value="${esc(state.dirSearch)}" placeholder="${esc(ui.dirPlaceholder)}" />
      </div>
      <div class="chip-band">
        ${['all', 'person', 'group', 'thing'].map((k) => `
          <button type="button" class="filter-pill ${state.dirScope === k ? 'active' : ''}" data-dir-scope="${k}">${esc(ui.dirScopes[k])}</button>
        `).join('')}
      </div>
      <div class="leaf-group" style="margin-top:6px">
        ${dirItems.map((it) => `
          <button type="button" class="leaf-row" ${it.roomId ? `data-node-chat="${esc(it.roomId)}"` : `data-shadow-toast="${esc(it.title)}"`}>
            ${it.cluster ? clusterHtml(it.cluster, 'sm') : avatarHtml(it.short, it.av, 'md')}
            <div class="leaf-body">
              <div class="leaf-title-row">
                <span class="leaf-title">${esc(it.title)}</span>
                <span class="leaf-time">${esc(it.time)}</span>
              </div>
              <div class="leaf-sub">${esc(it.sub)}</div>
            </div>
            <span class="leaf-chev">›</span>
          </button>
        `).join('')}
      </div>
    `;

    viewport.innerHTML = `
      <header class="page-header">
        <h1 class="page-title">${esc(I18N.chrome.tabs.node)}</h1>
        <div class="header-right">
          <div class="seg-control">
            <button type="button" class="seg-btn ${state.nodeView === 'field' ? 'active' : ''}" data-node-view="field">${esc(ui.viewField)}</button>
            <button type="button" class="seg-btn ${state.nodeView === 'list' ? 'active' : ''}" data-node-view="list">${esc(ui.viewList)}</button>
          </div>
          <button type="button" id="header-self-btn" aria-label="${esc(ui.selfAria)}">${avatarHtml(ui.meShort, 'self', 'md')}</button>
        </div>
      </header>
      <div class="scroll-body">
        ${state.nodeView === 'field' ? fieldHtml : listHtml}
      </div>
    `;

    viewport.querySelectorAll('[data-node-view]').forEach((btn) => btn.addEventListener('click', () => { state.nodeView = btn.dataset.nodeView; renderNodeTab(); }));
    viewport.querySelectorAll('[data-dim]').forEach((btn) => btn.addEventListener('click', () => { state.nodeDim = btn.dataset.dim; renderNodeTab(); }));
    viewport.querySelectorAll('[data-time-scale]').forEach((btn) => btn.addEventListener('click', () => { state.nodeTimeScale = btn.dataset.timeScale; renderNodeTab(); }));
    viewport.querySelectorAll('[data-select-node]').forEach((btn) => btn.addEventListener('click', () => { state.selectedNodeId = btn.dataset.selectNode; renderNodeTab(); }));
    viewport.querySelectorAll('[data-node-chat]').forEach((btn) => btn.addEventListener('click', () => pushSubpage({ type: 'room', id: btn.dataset.nodeChat })));
    viewport.querySelectorAll('[data-shadow-toast]').forEach((btn) => btn.addEventListener('click', () => showToast(fmt(ui.shadowToast, { title: btn.dataset.shadowToast }))));
    $('#toggle-mentions')?.addEventListener('click', () => { state.mentionOpen = !state.mentionOpen; renderNodeTab(); });
    let dirComposing = false;
    const dirInput = $('#dir-search');
    const syncDirInput = (e) => {
      state.dirSearch = e.target.value;
      if (dirComposing || e.isComposing) return;
      const pos = e.target.selectionStart;
      renderNodeTab();
      const inp = $('#dir-search');
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    };
    dirInput?.addEventListener('compositionstart', () => { dirComposing = true; });
    dirInput?.addEventListener('compositionend', (e) => { dirComposing = false; syncDirInput(e); });
    dirInput?.addEventListener('input', syncDirInput);
    viewport.querySelectorAll('[data-dir-scope]').forEach((btn) => btn.addEventListener('click', () => { state.dirScope = btn.dataset.dirScope; renderNodeTab(); }));
    const openSelf = () => pushSubpage({ type: 'self-node' });
    $('#open-self-node')?.addEventListener('click', openSelf);
    $('#header-self-btn')?.addEventListener('click', openSelf);
  }

  function renderBlockTab() {
    const ui = I18N.ui;
    const viewport = $('#tab-viewport');
    const q = state.memQuery.trim().toLowerCase();

    const blocks = Object.values(BLOCKS).filter((b) => {
      if (state.memImportantOnly && !b.important) return false;
      if (q) return b.title.toLowerCase().includes(q) || b.summary.toLowerCase().includes(q);
      if (state.memStratum === 'archived') return Boolean(b.archived);
      if (state.memStratum === 'discarded') return b.stratum === 'discarded';
      return b.stratum === state.memStratum;
    });

    const loose = LOOSE_MEMORIES.filter((m) => {
      if (state.memMedia !== 'all' && m.category !== state.memMedia) return false;
      if (state.memMedia === 'voice' && state.memVoiceProv !== 'all' && m.provenance !== state.memVoiceProv) return false;
      if (q) return m.title.toLowerCase().includes(q) || (m.subtitle || '').toLowerCase().includes(q);
      if (state.memStratum === 'discarded' || state.memStratum === 'archived') return false;
      return state.memMedia !== 'all' ? true : m.stratum === state.memStratum;
    });

    const headerHtml = state.memSearchOpen
      ? `
        <div class="composer-expanded-wrap" style="padding-bottom:4px">
          <div class="composer-bar" style="border-color:var(--hairline);box-shadow:none">
            <span style="color:var(--faint);padding-inline-start:4px">⌕</span>
            <input type="text" class="composer-input" id="mem-search-input" value="${esc(state.memQuery)}" placeholder="${esc(ui.memSearchPlaceholder)}" />
            <button type="button" style="font-size:13px;font-weight:600;color:var(--accent);padding:0 8px" id="mem-search-cancel">${esc(ui.cancel)}</button>
          </div>
        </div>
      `
      : `
        <header class="page-header">
          <h1 class="page-title">${esc(I18N.chrome.tabs.block)}</h1>
          <div class="header-right">
            <button type="button" class="toggle-wrap" id="mem-important-toggle" aria-pressed="${state.memImportantOnly}">
              <span class="toggle-label ${state.memImportantOnly ? 'active' : ''}">${esc(ui.importantOnly)}</span>
              <span class="toggle-switch ${state.memImportantOnly ? 'on' : ''}"></span>
            </button>
            <button type="button" class="icon-btn" id="mem-search-open" aria-label="${esc(ui.memSearchAria)}">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
            </button>
          </div>
        </header>
      `;

    const strataHtml = !state.memSearchOpen ? `
      <div class="strata-band" role="tablist">
        ${['recent', 'mid', 'long'].map((k) => `<button type="button" class="stratum-chip ${state.memStratum === k ? 'active' : ''}" data-stratum="${k}">${esc(ui.strata[k])}</button>`).join('')}
        <div class="stratum-divider"></div>
        <button type="button" class="stratum-chip archived ${state.memStratum === 'archived' ? 'active' : ''}" data-stratum="archived">${esc(ui.strata.archived)}</button>
        <button type="button" class="stratum-chip ${state.memStratum === 'discarded' ? 'active' : ''}" data-stratum="discarded">${esc(ui.strata.discarded)}</button>
      </div>
    ` : '';

    const mediaHtml = `
      <div class="chip-band" style="padding:0 16px 6px;flex-shrink:0">
        ${['all', 'voice', 'location', 'text', 'file'].map((k) => `<button type="button" class="filter-pill ${state.memMedia === k ? 'active' : ''}" data-media="${k}">${esc(ui.media[k])}</button>`).join('')}
      </div>
    `;

    const voiceProvHtml = state.memMedia === 'voice' ? `
      <div style="padding:0 16px 6px;flex-shrink:0">
        <div class="time-slider" style="grid-template-columns:repeat(3,1fr);margin-bottom:0">
          ${['all', 'self', 'from_peer'].map((k) => `<button type="button" class="${state.memVoiceProv === k ? 'active' : ''}" data-vprov="${k}">${esc(ui.voiceProv[k])}</button>`).join('')}
        </div>
      </div>
    ` : '';

    const showBlocks = state.memMedia === 'all';

    viewport.innerHTML = `
      ${headerHtml}
      ${strataHtml}
      ${mediaHtml}
      ${voiceProvHtml}
      <div class="scroll-body">
        ${showBlocks && blocks.length ? `
          <div class="month-heading">${esc(blocks[0].month)}</div>
          <div class="moment-stream">
            ${blocks.map((b) => `
              <button type="button" class="tile-card ${b.important ? 'important' : ''}" data-open-block="${esc(b.id)}">
                <div class="tile-head">
                  <div class="tile-head-left">
                    <div class="tile-title-block">
                      <div class="tile-name">${esc(b.title)}</div>
                      <div class="leaf-sub">${esc(b.timeSpan)} · ${esc(b.status)}${b.insufficientBasis ? ` · ${esc(ui.gapSuffix)}` : ''}</div>
                    </div>
                  </div>
                  <span class="leaf-chev">›</span>
                </div>
                <div class="tile-body clamp-3">${esc(b.summary)}</div>
              </button>
            `).join('')}
          </div>
        ` : ''}

        ${loose.length ? `
          ${state.memMedia === 'all' && !q ? `
            <button type="button" class="loose-strip" id="toggle-loose">
              <span>${esc(fmt(ui.looseStrip, { n: loose.length }))}</span>
              <span>${state.memLooseExpanded[state.memStratum] ? '⌄' : '›'}</span>
            </button>
          ` : ''}
          ${(state.memMedia !== 'all' || q || state.memLooseExpanded[state.memStratum]) ? `
            <div class="leaf-group" style="margin-top:8px">
              ${loose.map((item) => `
                <div class="leaf-row" style="flex-direction:column;align-items:stretch;gap:8px">
                  <div style="display:flex;align-items:center;gap:10px">
                    <span class="search-hit-tag">${esc(ui.media[item.category] || item.category)}</span>
                    <div class="leaf-body">
                      <div class="leaf-title-row">
                        <span class="leaf-title">${esc(item.title)}</span>
                        <span class="leaf-time">${esc(item.time)}</span>
                      </div>
                      <div class="leaf-sub">${item.provenanceLabel ? `${esc(item.provenanceLabel)} · ` : ''}${esc(item.subtitle)}</div>
                    </div>
                  </div>
                  ${item.category === 'voice' ? `
                    <div class="voice-strip ${state.playingVoiceId === item.id ? 'playing' : ''}" dir="ltr">
                      <button type="button" class="voice-play-btn" data-play-voice="${esc(item.id)}">${state.playingVoiceId === item.id ? '❚❚' : '▶'}</button>
                      <div class="voice-waves">
                        ${[40, 75, 50, 88, 60, 45, 82, 70, 52, 78, 42, 68].map((h, i) => `<span style="height:${h}%;animation-delay:${(i % 4) * 0.14}s"></span>`).join('')}
                      </div>
                      <span class="voice-dur">${esc(item.dur)}</span>
                    </div>
                  ` : ''}
                </div>
              `).join('')}
            </div>
          ` : ''}
        ` : ''}

        ${(!showBlocks || !blocks.length) && !loose.length ? `
          <div class="tile-card" style="margin-top:12px">
            <div class="tile-name">${esc(ui.emptyMemTitle)}</div>
            <div class="tile-body">${esc(ui.emptyMemBody)}</div>
          </div>
        ` : ''}

        <button type="button" class="chitchat-strip" id="toggle-chitchat">
          <span class="status-dot faint"></span>
          <div class="leaf-body">
            <div class="chitchat-title">${esc(fmt(ui.chitchatTitle, { n: FOLDED_CHITCHAT.length }))}</div>
            <div class="chitchat-hint">${esc(ui.chitchatHint)}</div>
          </div>
          <span class="leaf-chev">${state.memChitchatOpen ? '⌄' : '›'}</span>
        </button>
        ${state.memChitchatOpen ? `
          <div class="leaf-group" style="margin-top:6px">
            ${FOLDED_CHITCHAT.map((c) => `
              <div class="leaf-row no-lead">
                <div class="leaf-body">
                  <div class="leaf-title-row">
                    <span class="leaf-title">${esc(c.title)}</span>
                    <span class="leaf-time">${esc(c.time)}</span>
                  </div>
                  <div class="leaf-sub">${esc(c.sub)}</div>
                </div>
              </div>
            `).join('')}
          </div>
        ` : ''}
      </div>
    `;

    $('#mem-important-toggle')?.addEventListener('click', () => { state.memImportantOnly = !state.memImportantOnly; renderBlockTab(); });
    $('#mem-search-open')?.addEventListener('click', () => { state.memSearchOpen = true; renderBlockTab(); $('#mem-search-input')?.focus(); });
    $('#mem-search-cancel')?.addEventListener('click', () => { state.memSearchOpen = false; state.memQuery = ''; renderBlockTab(); });
    let memComposing = false;
    const memInput = $('#mem-search-input');
    const syncMemInput = (e) => {
      state.memQuery = e.target.value;
      if (memComposing || e.isComposing) return;
      const pos = e.target.selectionStart;
      renderBlockTab();
      const inp = $('#mem-search-input');
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    };
    memInput?.addEventListener('compositionstart', () => { memComposing = true; });
    memInput?.addEventListener('compositionend', (e) => { memComposing = false; syncMemInput(e); });
    memInput?.addEventListener('input', syncMemInput);
    viewport.querySelectorAll('[data-stratum]').forEach((btn) => btn.addEventListener('click', () => { state.memStratum = btn.dataset.stratum; renderBlockTab(); }));
    viewport.querySelectorAll('[data-media]').forEach((btn) => btn.addEventListener('click', () => { state.memMedia = btn.dataset.media; renderBlockTab(); }));
    viewport.querySelectorAll('[data-vprov]').forEach((btn) => btn.addEventListener('click', () => { state.memVoiceProv = btn.dataset.vprov; renderBlockTab(); }));
    viewport.querySelectorAll('[data-open-block]').forEach((btn) => btn.addEventListener('click', () => pushSubpage({ type: 'block', id: btn.dataset.openBlock })));
    viewport.querySelectorAll('[data-play-voice]').forEach((btn) => btn.addEventListener('click', () => toggleVoicePlay(btn.dataset.playVoice)));
    $('#toggle-loose')?.addEventListener('click', () => { state.memLooseExpanded[state.memStratum] = !state.memLooseExpanded[state.memStratum]; renderBlockTab(); });
    $('#toggle-chitchat')?.addEventListener('click', () => { state.memChitchatOpen = !state.memChitchatOpen; renderBlockTab(); });
  }

  function renderSettingsTab() {
    const ui = I18N.ui;
    const sp = I18N.data.selfProfile;
    const viewport = $('#tab-viewport');
    const aiModeLabel = ui.aiModes[state.aiMode]?.label || ui.aiModes.hybrid.label;
    const themeLabel = state.themeMode === 'night'
      ? I18N.chrome.themeNight
      : state.themeMode === 'system'
        ? I18N.chrome.themeSystem
        : I18N.chrome.themeDay;

    viewport.innerHTML = `
      <header class="page-header">
        <h1 class="page-title">${esc(I18N.chrome.tabs.settings)}</h1>
        <button type="button" class="icon-btn" id="open-app-prefs" aria-label="${esc(ui.prefsAria)}">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>
        </button>
      </header>
      <div class="scroll-body">
        <div class="identity-card">
          ${avatarHtml(ui.meShort, 'self', 'lg')}
          <div class="leaf-body">
            <div class="identity-name">${esc(sp.name)}</div>
            <div class="identity-sub">${esc(sp.email)}</div>
          </div>
          <span class="search-hit-tag" style="color:var(--positive);background:var(--positive-soft)">${esc(ui.sovereignBadge)}</span>
        </div>

        ${progressBoxHtml()}

        <div class="pulse-grid">
          <button type="button" class="pulse-card" data-settings-sub="nodes">
            <div class="pulse-head"><span>${esc(ui.pulseNodesTitle)}</span><span class="leaf-chev">›</span></div>
            <div class="pulse-status"><span class="status-dot positive"></span>${esc(ui.pulseNodesStatus)}</div>
            <div class="pulse-meta">${esc(ui.pulseNodesMeta)}</div>
          </button>
          <button type="button" class="pulse-card" data-settings-sub="ai">
            <div class="pulse-head"><span>${esc(ui.pulseAiTitle)}</span><span class="leaf-chev">›</span></div>
            <div class="pulse-status ai"><span class="status-dot ai"></span>${esc(aiModeLabel)}</div>
            <div class="pulse-meta">${esc(fmt(ui.pulseAiMeta, { n: state.lexicon.length }))}</div>
          </button>
        </div>

        <div class="section-label">${esc(ui.secNodes)}</div>
        <div class="leaf-group">
          <button type="button" class="leaf-row no-lead" data-settings-sub="nodes">
            <div class="leaf-body">
              <div class="leaf-title">${esc(ui.rowNodesTitle)}</div>
              <div class="leaf-sub">${esc(ui.rowNodesSub)}</div>
            </div>
            <span class="leaf-chev">›</span>
          </button>
          <button type="button" class="leaf-row no-lead" data-settings-sub="ai">
            <div class="leaf-body">
              <div class="leaf-title">${esc(ui.rowAiTitle)}</div>
              <div class="leaf-sub">${esc(ui.rowAiSub)}</div>
            </div>
            <span class="leaf-chev">›</span>
          </button>
        </div>

        <div class="section-label">${esc(ui.secDevices)}</div>
        <div class="leaf-group">
          <button type="button" class="leaf-row no-lead" data-toast-msg="${esc(ui.rowDesktopToast)}">
            <div class="leaf-body">
              <div class="leaf-title">${esc(ui.rowDesktopTitle)}</div>
              <div class="leaf-sub">${esc(ui.rowDesktopSub)}</div>
            </div>
            <span class="leaf-chev">›</span>
          </button>
          <button type="button" class="leaf-row no-lead" data-toast-msg="${esc(ui.rowWearableToast)}">
            <div class="leaf-body">
              <div class="leaf-title">${esc(ui.rowWearableTitle)}</div>
              <div class="leaf-sub">${esc(ui.rowWearableSub)}</div>
            </div>
            <span class="leaf-chev">›</span>
          </button>
        </div>

        <div class="section-label">${esc(ui.secPrivacy)}</div>
        <div class="leaf-group">
          <button type="button" class="leaf-row no-lead" data-settings-sub="privacy">
            <div class="leaf-body">
              <div class="leaf-title">${esc(ui.rowPrivacyTitle)}</div>
              <div class="leaf-sub">${esc(ui.rowPrivacySub)}</div>
            </div>
            <span class="leaf-chev">›</span>
          </button>
          <button type="button" class="leaf-row no-lead" data-settings-sub="prefs">
            <div class="leaf-body">
              <div class="leaf-title">${esc(ui.rowThemeTitle)}</div>
              <div class="leaf-sub">${esc(fmt(ui.rowThemeSub, { theme: themeLabel }))}</div>
            </div>
            <span class="leaf-chev">›</span>
          </button>
        </div>

        <div class="section-label">${esc(ui.secMigration)}</div>
        <div class="leaf-group">
          <button type="button" class="leaf-row no-lead" data-toast-msg="${esc(ui.rowImportToast)}">
            <div class="leaf-body">
              <div class="leaf-title">${esc(ui.rowImportTitle)}</div>
              <div class="leaf-sub">${esc(ui.rowImportSub)}</div>
            </div>
            <span class="leaf-chev">›</span>
          </button>
          <button type="button" class="leaf-row no-lead" data-toast-msg="${esc(ui.rowExportToast)}">
            <div class="leaf-body">
              <div class="leaf-title">${esc(ui.rowExportTitle)}</div>
              <div class="leaf-sub">${esc(ui.rowExportSub)}</div>
            </div>
            <span class="leaf-chev">›</span>
          </button>
        </div>
      </div>
    `;

    $('#open-app-prefs')?.addEventListener('click', () => pushSubpage({ type: 'settings', sub: 'prefs' }));
    viewport.querySelectorAll('[data-settings-sub]').forEach((btn) => btn.addEventListener('click', () => pushSubpage({ type: 'settings', sub: btn.dataset.settingsSub })));
    viewport.querySelectorAll('[data-toast-msg]').forEach((btn) => btn.addEventListener('click', () => showToast(btn.dataset.toastMsg)));
  }

  function renderSubpages() {
    const stack = $('#subpage-stack');
    stack.innerHTML = '';
    state.subpages.forEach((page, idx) => {
      const el = document.createElement('section');
      el.className = 'subpage';
      el.style.zIndex = String(30 + idx);
      if (page.type === 'room') buildRoomSubpage(el, page.id);
      if (page.type === 'block') buildBlockSubpage(el, page.id);
      if (page.type === 'self-node') buildSelfNodeSubpage(el);
      if (page.type === 'settings') buildSettingsSubpage(el, page.sub);
      stack.appendChild(el);
    });
  }

  function buildRoomSubpage(el, roomId) {
    const ui = I18N.ui;
    const room = ROOMS[roomId];
    if (!room) return;
    el.innerHTML = `
      <header class="subpage-header">
        <button type="button" class="back-btn" data-back>${esc(ui.back)}</button>
        <div class="subpage-title-wrap">
          <div class="subpage-title">${esc(room.title)}</div>
          <div class="subpage-sub">${esc(room.subtitle)}</div>
        </div>
        ${room.relatedBlockId ? `<button type="button" class="pill-btn ghost" data-open-rel-block="${esc(room.relatedBlockId)}">${esc(ui.roomArchiveBtn)}</button>` : ''}
      </header>
      <div class="chat-messages" id="chat-messages">
        <div class="chat-day-sep">${esc(ui.roomDaySep)}</div>
        ${room.messages.map((m) => {
          if (m.kind === 'tombstone') return `<div class="msg-tombstone">${esc(m.text)}</div>`;
          if (m.kind === 'block-link') {
            return `
              <button type="button" class="msg-block-link" data-open-rel-block="${esc(m.blockId)}">
                <div class="leaf-body">
                  <div class="draft-unit-kicker"><span class="status-dot accent"></span>${esc(ui.roomMemoryKicker)}</div>
                  <div class="draft-unit-title">${esc(m.title)}</div>
                  <div class="draft-unit-meta">${esc(m.meta)}</div>
                </div>
                <span class="leaf-chev">›</span>
              </button>
            `;
          }
          const av = m.me ? avatarHtml(ui.meShort, 'self', 'sm') : avatarHtml(m.short || room.short || '·', m.av ?? room.av ?? 0, 'sm');
          return `
            <div class="msg-row ${m.me ? 'me' : ''}">
              ${av}
              <div>
                ${!m.me && room.type === 'group' ? `<div class="msg-sender">${esc(m.sender)}</div>` : ''}
                <div class="msg-bubble">
                  ${m.kind === 'voice' ? `<div style="font-size:11px;color:var(--accent);font-weight:600;margin-bottom:3px">🎙 ${esc(fmt(ui.roomVoicePrefix, { dur: m.dur }))}</div>` : ''}
                  ${esc(m.text)}
                </div>
              </div>
              <span class="msg-time">${esc(m.time)}</span>
            </div>
          `;
        }).join('')}
      </div>
      <div class="chat-composer">
        <input type="text" class="chat-input" id="room-input" placeholder="${esc(ui.roomInputPlaceholder)}" autocomplete="off" />
        <button type="button" class="composer-send accent" id="room-send" aria-label="${esc(ui.roomSendAria)}">↑</button>
      </div>
    `;

    const msgList = $('#chat-messages', el);
    msgList.scrollTop = msgList.scrollHeight;
    $('[data-back]', el).addEventListener('click', popSubpage);
    el.querySelectorAll('[data-open-rel-block]').forEach((b) => b.addEventListener('click', () => pushSubpage({ type: 'block', id: b.dataset.openRelBlock })));

    const sendMsg = () => {
      const inp = $('#room-input', el);
      const txt = inp.value.trim();
      if (!txt) return;
      room.messages.push({ id: `m-${Date.now()}`, sender: ui.meName, me: true, time: ui.justNow, text: txt });
      inp.value = '';
      renderSubpages();
      setTimeout(() => {
        if (room.autoReply) {
          room.messages.push({
            id: `m-r-${Date.now()}`,
            sender: room.type === 'group' ? ui.roomMemberFallback : room.title,
            me: false,
            time: ui.justNow,
            text: room.autoReply,
          });
          renderSubpages();
        }
      }, 850);
    };
    $('#room-send', el).addEventListener('click', sendMsg);
    $('#room-input', el).addEventListener('keydown', (e) => {
      if (e.isComposing) return;
      if (e.key === 'Enter') sendMsg();
    });
  }

  function buildBlockSubpage(el, blockId) {
    const ui = I18N.ui;
    const b = BLOCKS[blockId];
    if (!b) return;
    el.innerHTML = `
      <header class="subpage-header">
        <button type="button" class="back-btn" data-back>${esc(ui.back)}</button>
        <div class="subpage-title-wrap">
          <div class="subpage-title">${esc(ui.blockTitle)}</div>
          <div class="subpage-sub">${esc(b.timeSpan)} · ${esc(b.status)}</div>
        </div>
      </header>
      <div class="scroll-body">
        <div class="tile-card ${b.important ? 'important' : ''}" style="margin-top:8px">
          <div class="tile-name" style="font-size:15px">${esc(b.title)}</div>
          <div class="tile-body clamp-3" style="margin-top:2px">${esc(b.summary)}</div>
          <div style="display:flex;align-items:center;gap:6px;margin-top:4px">
            ${b.participants.map((p) => avatarHtml(p.short, p.av, 'sm')).join('')}
            <span style="font-size:11px;color:var(--muted)">${esc(b.participants.map((p) => p.name).join(' · '))}</span>
          </div>
        </div>
        <div class="section-label">${esc(ui.blockSpineLabel)}</div>
        <div class="logic-spine">
          ${b.spine.map((node) => `
            <div class="spine-node">
              <div class="spine-kind">${esc(node.kind)}</div>
              <div class="spine-text">${esc(node.text)}</div>
              ${node.roomId ? `<button type="button" class="spine-evidence" data-jump-room="${esc(node.roomId)}">${esc(ui.blockJumpSource)}</button>` : ''}
            </div>
          `).join('')}
        </div>
        ${b.gapNote ? `<div class="honest-gap">${esc(b.gapNote)}</div>` : ''}
      </div>
    `;
    $('[data-back]', el).addEventListener('click', popSubpage);
    el.querySelectorAll('[data-jump-room]').forEach((btn) => btn.addEventListener('click', () => pushSubpage({ type: 'room', id: btn.dataset.jumpRoom })));
  }

  function buildSelfNodeSubpage(el) {
    const ui = I18N.ui;
    const sp = I18N.data.selfProfile;
    el.innerHTML = `
      <header class="subpage-header">
        <button type="button" class="back-btn" data-back>${esc(ui.back)}</button>
        <div class="subpage-title-wrap">
          <div class="subpage-title">${esc(ui.selfTitle)}</div>
          <div class="subpage-sub">${esc(sp.sub)}</div>
        </div>
      </header>
      <div class="scroll-body">
        <div class="identity-card" style="margin-top:8px">
          ${avatarHtml(ui.meShort, 'self', 'lg')}
          <div class="leaf-body">
            <div class="identity-name">${esc(sp.name)}</div>
            <div class="identity-sub">${esc(sp.stats)}</div>
          </div>
        </div>
        <div class="section-label">${esc(ui.selfFeatureLabel)}</div>
        <div class="leaf-group">
          <div class="leaf-row no-lead">
            <div class="leaf-body">
              <div class="leaf-title">${esc(ui.selfFeature1Title)}</div>
              <div class="leaf-sub">${esc(ui.selfFeature1Sub)}</div>
            </div>
          </div>
          <div class="leaf-row no-lead">
            <div class="leaf-body">
              <div class="leaf-title">${esc(ui.selfFeature2Title)}</div>
              <div class="leaf-sub">${esc(ui.selfFeature2Sub)}</div>
            </div>
          </div>
        </div>
      </div>
    `;
    $('[data-back]', el).addEventListener('click', popSubpage);
  }

  function buildSettingsSubpage(el, sub) {
    const ui = I18N.ui;
    let title = ui.settingsTitle;
    let body = '';
    if (sub === 'prefs') {
      title = ui.subPrefsTitle;
      body = `
        <div class="section-label">${esc(ui.subThemeLabel)}</div>
        <div class="leaf-group">
          ${[
            ['day', I18N.chrome.themeDay, ui.themeDescs.day],
            ['night', I18N.chrome.themeNight, ui.themeDescs.night],
            ['system', I18N.chrome.themeSystem, ui.themeDescs.system],
          ].map(([mode, lbl, desc]) => `
            <button type="button" class="leaf-row no-lead" data-set-theme="${mode}">
              <div class="leaf-body">
                <div class="leaf-title">${esc(lbl)}</div>
                <div class="leaf-sub">${esc(desc)}</div>
              </div>
              <span style="color:var(--accent);font-weight:700">${state.themeMode === mode ? '✓' : ''}</span>
            </button>
          `).join('')}
        </div>
      `;
    } else if (sub === 'nodes') {
      title = ui.subNodesTitle;
      body = `
        <div class="section-label">${esc(ui.subNodesLabel)}</div>
        <div class="leaf-group">
          <div class="leaf-row no-lead">
            <div class="leaf-body">
              <div class="leaf-title">${esc(ui.subNode1Title)}</div>
              <div class="leaf-sub">${esc(ui.subNode1Sub)}</div>
            </div>
            <span class="status-dot positive"></span>
          </div>
          <div class="leaf-row no-lead">
            <div class="leaf-body">
              <div class="leaf-title">${esc(ui.subNode2Title)}</div>
              <div class="leaf-sub">${esc(ui.subNode2Sub)}</div>
            </div>
            <span class="status-dot positive"></span>
          </div>
        </div>
      `;
    } else if (sub === 'ai') {
      title = ui.subAiTitle;
      body = `
        <div class="section-label">${esc(ui.subAiLabel)}</div>
        <div class="leaf-group">
          ${['local', 'hybrid', 'cloud'].map((m) => `
            <button type="button" class="leaf-row no-lead" data-set-ai="${m}">
              <div class="leaf-body">
                <div class="leaf-title">${esc(ui.aiModes[m].label)}</div>
                <div class="leaf-sub">${esc(ui.aiModes[m].desc)}</div>
              </div>
              <span style="color:var(--accent);font-weight:700">${state.aiMode === m ? '✓' : ''}</span>
            </button>
          `).join('')}
        </div>
        <div class="section-label">${esc(ui.subLexiconLabel)}</div>
        <div class="tile-card" style="flex-direction:row;flex-wrap:wrap;gap:6px">
          ${state.lexicon.map((w) => `<span class="filter-pill active">${esc(w)}</span>`).join('')}
        </div>
      `;
    } else {
      title = ui.subPrivacyTitle;
      body = `
        <div class="section-label">${esc(ui.subPrivacyLabel)}</div>
        <div class="leaf-group">
          <div class="leaf-row no-lead">
            <div class="leaf-body">
              <div class="leaf-title">${esc(ui.privacy1Title)}</div>
              <div class="leaf-sub">${esc(ui.privacy1Sub)}</div>
            </div>
          </div>
          <div class="leaf-row no-lead">
            <div class="leaf-body">
              <div class="leaf-title">${esc(ui.privacy2Title)}</div>
              <div class="leaf-sub">${esc(ui.privacy2Sub)}</div>
            </div>
          </div>
        </div>
      `;
    }

    el.innerHTML = `
      <header class="subpage-header">
        <button type="button" class="back-btn" data-back>${esc(ui.back)}</button>
        <div class="subpage-title-wrap"><div class="subpage-title">${esc(title)}</div></div>
      </header>
      <div class="scroll-body">${body}</div>
    `;

    $('[data-back]', el).addEventListener('click', popSubpage);
    el.querySelectorAll('[data-set-theme]').forEach((btn) => btn.addEventListener('click', () => { applyTheme(btn.dataset.setTheme); renderAll(); }));
    el.querySelectorAll('[data-set-ai]').forEach((btn) => btn.addEventListener('click', () => { state.aiMode = btn.dataset.setAi; renderAll(); showToast(ui.aiUpdatedToast); }));
  }

  function switchTab(tab) {
    if (!state) return;
    state.activeTab = tab;
    state.subpages = [];
    document.querySelectorAll('.tab-item').forEach((btn) => {
      const active = btn.dataset.tab === tab;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    renderAll();
  }

  function renderAll() {
    if (!state || !I18N) return;
    if (state.activeTab === 'flow') renderFlowTab();
    if (state.activeTab === 'node') renderNodeTab();
    if (state.activeTab === 'block') renderBlockTab();
    if (state.activeTab === 'settings') renderSettingsTab();
    renderSubpages();
  }

  async function boot() {
    document.querySelectorAll('.tab-item').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });
    $('#desktop-theme-toggle')?.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'night' ? 'day' : 'night';
      applyTheme(next);
      renderAll();
    });
    $('#sheet-backdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'sheet-backdrop') closeSheet();
    });

    window.addEventListener('storage', (event) => {
      if (event.key !== LANG_STORAGE_KEY) return;
      const next = normalizeLocale(event.newValue);
      if (next && next !== currentLocale) {
        currentLocale = next;
        loadLocale(next);
      }
    });

    const updateClock = () => {
      const now = new Date();
      const el = $('#status-time');
      if (el) el.textContent = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    };
    updateClock();
    setInterval(updateClock, 30000);

    await loadLocale(currentLocale);
  }

  boot();
})();
