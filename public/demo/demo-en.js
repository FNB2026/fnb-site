(() => {
  'use strict';

  /* ========================================================================
   * 1. Curated English Interactive Mobile Demo State
   * ======================================================================== */

  const PEOPLE = [
    {
      id: 'linzhou',
      name: 'Clara Lin',
      short: 'CL',
      av: 1,
      role: 'Partner',
      dim: 'close',
      roomId: 'room-linzhou',
      lastTime: '14:48',
      bio: 'Living together in Portland; coordinating our new apartment walk-through and follow-up clinic visit.',
      blocksCount: 14,
      orbit: {
        now: { a: -35, r: 0.34 },
        '30d': { a: -32, r: 0.33 },
        '1y': { a: -28, r: 0.32 },
        '8y': { a: -25, r: 0.34 },
      },
    },
    {
      id: 'mingyuan',
      name: 'David Chen',
      short: 'DC',
      av: 0,
      role: 'Engineering Partner',
      dim: 'work',
      roomId: 'room-mingyuan',
      lastTime: '13:20',
      bio: 'Building FNB dual-node sync and the desktop launcher together; prefers local-first tools.',
      blocksCount: 9,
      orbit: {
        now: { a: 42, r: 0.42 },
        '30d': { a: 38, r: 0.46 },
        '1y': { a: 48, r: 0.56 },
        '8y': { a: 55, r: 0.68 },
      },
    },
    {
      id: 'suqing',
      name: 'Maya Su',
      short: 'MS',
      av: 3,
      role: 'Design Partner',
      dim: 'work',
      roomId: 'room-suqing',
      lastTime: 'Yesterday',
      bio: 'Leads visual identity and website interactions with a calm paper-and-ink aesthetic.',
      blocksCount: 6,
      orbit: {
        now: { a: 145, r: 0.54 },
        '30d': { a: 140, r: 0.52 },
        '1y': { a: 132, r: 0.60 },
        '8y': { a: 128, r: 0.74 },
      },
    },
    {
      id: 'zhouyang',
      name: 'Owen Park',
      short: 'OP',
      av: 4,
      role: 'Old Friend',
      dim: 'close',
      roomId: 'room-tea',
      lastTime: 'Yesterday',
      bio: 'College roommate; we meet for pour-over coffee and tea most weekends.',
      blocksCount: 8,
      orbit: {
        now: { a: -138, r: 0.68 },
        '30d': { a: -142, r: 0.60 },
        '1y': { a: -145, r: 0.48 },
        '8y': { a: -148, r: 0.38 },
      },
    },
    {
      id: 'mom',
      name: 'Mom',
      short: 'M',
      av: 2,
      role: 'Family',
      dim: 'close',
      roomId: 'room-family',
      lastTime: 'Wed',
      bio: 'Checks in every week in the family group and invites us over for Sunday soup.',
      blocksCount: 11,
      orbit: {
        now: { a: -95, r: 0.56 },
        '30d': { a: -92, r: 0.50 },
        '1y': { a: -90, r: 0.44 },
        '8y': { a: -88, r: 0.36 },
      },
    },
    {
      id: 'laozhou',
      name: 'Sam Miller',
      short: 'SM',
      av: 5,
      role: 'Site Inspector',
      dim: 'work',
      roomId: 'room-renovation',
      lastTime: '11:05',
      bio: 'Independent inspector checking electrical routing and network cabling for the renovation.',
      blocksCount: 4,
      orbit: {
        now: { a: 96, r: 0.62 },
        '30d': { a: 92, r: 0.66 },
        '1y': { a: 98, r: 0.84 },
        '8y': { a: 102, r: 0.90 },
      },
    },
  ];

  const SHADOW_ENTITIES = [
    {
      id: 'shadow-grandma',
      name: 'Grandma',
      short: 'GM',
      av: 2,
      kind: 'Mentioned · L3',
      dim: 'silent',
      note: 'Mentioned across 17 family memories from 2019–2025; not a direct chat contact.',
      orbit: {
        now: { a: 175, r: 0.92 },
        '30d': { a: 175, r: 0.88 },
        '1y': { a: 172, r: 0.78 },
        '8y': { a: 168, r: 0.52 },
      },
    },
    {
      id: 'shadow-tangyuan',
      name: 'Mochi',
      short: 'MC',
      av: 4,
      kind: 'Pet · Ginger Cat',
      dim: 'silent',
      note: 'Adopted in 2021; linked to vet visits and 9 household memories.',
      orbit: {
        now: { a: -172, r: 0.86 },
        '30d': { a: -170, r: 0.82 },
        '1y': { a: -168, r: 0.72 },
        '8y': { a: -165, r: 0.62 },
      },
    },
    {
      id: 'shadow-home',
      name: 'Cedar St. Home',
      short: 'CH',
      av: 3,
      kind: 'Place · Asset',
      dim: 'silent',
      note: 'Linked to 6 memory records covering wiring sign-off, cabinets, and moving quotes.',
      orbit: {
        now: { a: 12, r: 0.78 },
        '30d': { a: 14, r: 0.74 },
        '1y': { a: 16, r: 0.66 },
        '8y': { a: 18, r: 0.80 },
      },
    },
  ];

  const ROOMS = {
    'room-linzhou': {
      id: 'room-linzhou',
      title: 'Clara Lin',
      subtitle: 'Partner · Local Encrypted',
      type: 'direct',
      av: 1,
      short: 'CL',
      relatedBlockId: 'blk-checkup',
      autoReply: 'Got it! I have blocked next Wednesday morning on our calendar. Let us talk tonight.',
      messages: [
        { id: 'm1', sender: 'Clara Lin', me: false, time: '14:22', text: 'Just stepped out of the clinic. The doctor reviewed the scan and said recovery is ahead of schedule.' },
        { id: 'm2', sender: 'Me', me: true, time: '14:25', text: 'That is a huge relief! Did the doctor mention anything to watch out for?' },
        { id: 'm3', sender: 'Clara Lin', me: false, time: '14:31', kind: 'voice', dur: '0:16', text: 'Avoid heavy lifting for two weeks, then come back next Wednesday morning for one final follow-up scan.' },
        { id: 'm4', kind: 'tombstone', text: 'Clara Lin recalled a message' },
        { id: 'm5', sender: 'Clara Lin', me: false, time: '14:48', text: 'Follow-up looks great! Remember we booked next Wednesday morning for the final scan.' },
        { id: 'm6', kind: 'block-link', blockId: 'blk-checkup', title: 'Clinic Follow-Up & Next Steps', meta: 'Pending memory draft · Tap to inspect timeline' },
      ],
    },
    'room-mingyuan': {
      id: 'room-mingyuan',
      title: 'David Chen',
      subtitle: 'Engineering · Dual-Node Sync',
      type: 'direct',
      av: 0,
      short: 'DC',
      relatedBlockId: 'blk-dual-node',
      autoReply: 'Sounds good — I will bump the installer version and post the test link shortly.',
      messages: [
        { id: 'm1', sender: 'David Chen', me: false, time: '11:40', text: 'Verified the backup node storage volume and the 03:30 AM nightly snapshot job.' },
        { id: 'm2', sender: 'Me', me: true, time: '12:05', text: 'Primary home NAS stays completely isolated from test runs from now on, right?' },
        { id: 'm3', sender: 'David Chen', me: false, time: '13:20', text: 'Home NAS active-active sync is rock solid. Shipping Desktop Node v0.3.6 tonight.' },
      ],
    },
    'room-renovation': {
      id: 'room-renovation',
      title: 'Cedar St. Renovation',
      subtitle: '3 people · Clara, Sam, Me',
      type: 'group',
      cluster: [
        { short: 'CL', av: 1 },
        { short: 'SM', av: 5 },
      ],
      relatedBlockId: 'blk-renovation',
      autoReply: 'Sam Miller: Perfect, I will meet you both at 10:00 AM Saturday with the laser level and blueprints.',
      messages: [
        { id: 'm1', sender: 'Sam Miller', me: false, av: 5, short: 'SM', time: '10:12', text: 'Finished inspecting the electrical channels. Shielding is in place and two Cat6 lines run straight to the study rack.' },
        { id: 'm2', sender: 'Clara Lin', me: false, av: 1, short: 'CL', time: '10:34', text: 'We finalized warm white quartz for the kitchen counter — matches the matte paper wall tone.' },
        { id: 'm3', sender: 'Me', me: true, time: '10:50', text: 'Thanks Sam! Shall we walk through the low-voltage cabinet together at 10:00 AM Saturday?' },
        { id: 'm4', sender: 'Sam Miller', me: false, av: 5, short: 'SM', time: '11:05', text: 'Confirmed. Saturday 10:00 AM on-site to verify the cabinet wiring and sign off.' },
        { id: 'm5', kind: 'block-link', blockId: 'blk-renovation', title: 'Wiring Inspection & Cabinet Sign-Off', meta: 'Saved memory · 6-step evidence chain' },
      ],
    },
    'room-tea': {
      id: 'room-tea',
      title: 'Weekend Tea · Laurelhurst',
      subtitle: '3 people · Owen, Clara, Me',
      type: 'group',
      cluster: [
        { short: 'OP', av: 4 },
        { short: 'CL', av: 1 },
      ],
      relatedBlockId: 'blk-tea',
      autoReply: 'Owen Park: Count me in for another pot once the rain clears!',
      messages: [
        { id: 'm1', sender: 'Owen Park', me: false, av: 4, short: 'OP', time: 'Yesterday 15:10', text: 'Got the window table at 142 Laurelhurst Courtyard and started brewing oolong.' },
        { id: 'm2', sender: 'Me', me: true, time: 'Yesterday 15:18', text: 'Almost there — bringing fresh walnut pastries.' },
        { id: 'm3', sender: 'Clara Lin', me: false, av: 1, short: 'CL', time: 'Yesterday 16:30', text: 'Such a relaxing afternoon, and we finally locked in our holiday travel dates.' },
      ],
    },
    'room-suqing': {
      id: 'room-suqing',
      title: 'Maya Su',
      subtitle: 'Design Partner',
      type: 'direct',
      av: 3,
      short: 'MS',
      relatedBlockId: 'blk-dual-node',
      autoReply: 'Got it! Checking the 4-tab dock and the vermilion accent dot on my phone right now.',
      messages: [
        { id: 'm1', sender: 'Maya Su', me: false, time: 'Yesterday 19:15', text: 'Send me the live web demo link when ready — visitors should be able to tap Moment, Relations, Memory, and Me directly.' },
        { id: 'm2', sender: 'Me', me: true, time: 'Yesterday 19:22', text: 'Embedded right inside the homepage phone frame now. Sending it over.' },
      ],
    },
    'room-family': {
      id: 'room-family',
      title: 'Family Group',
      subtitle: '4 people · Family',
      type: 'group',
      cluster: [
        { short: 'M', av: 2 },
        { short: 'CL', av: 1 },
      ],
      relatedBlockId: 'blk-checkup',
      autoReply: 'Mom: Wonderful! I will pick up fresh lotus root and ribs at the morning market.',
      messages: [
        { id: 'm1', sender: 'Mom', me: false, av: 2, short: 'M', time: 'Wed 18:10', text: 'Come over for dinner Saturday — making slow-simmered soup and packing Grandma’s pickled radish for you.' },
        { id: 'm2', sender: 'Me', me: true, time: 'Wed 18:24', text: 'We will head straight over right after the Saturday morning site walk-through.' },
      ],
    },
  };

  const BLOCKS = {
    'blk-checkup': {
      id: 'blk-checkup',
      title: 'Clinic Follow-Up & Next Steps',
      stratum: 'recent',
      month: 'This Month',
      timeSpan: 'Today 14:22 – 14:48',
      important: true,
      status: 'Active',
      summary: 'Recovery is ahead of schedule. Avoid heavy lifting for two weeks and return next Wednesday morning for a final scan.',
      participants: [
        { name: 'Clara Lin', short: 'CL', av: 1 },
        { name: 'Me', short: 'Me', av: 'self' },
      ],
      spine: [
        { kind: 'Trigger', text: 'Clara walked out of the clinic and shared the doctor’s immediate feedback.', roomId: 'room-linzhou' },
        { kind: 'Fact', text: 'Recovery is faster than expected; no medication changes needed right now.', roomId: 'room-linzhou' },
        { kind: 'Context', text: 'Keep Saturday’s apartment walk-through light and reserve Wednesday morning.' },
        { kind: 'Agreement', text: 'Attend next Wednesday morning’s follow-up scan together before stopping medication.', roomId: 'room-linzhou' },
        { kind: 'Action', text: 'Queued as a pending draft in Moment; archives to Family Health once confirmed.' },
        { kind: 'Follow-up', text: 'Attach both scan reports to the private Family Health folder after Wednesday.' },
      ],
    },
    'blk-renovation': {
      id: 'blk-renovation',
      title: 'Wiring Inspection & Cabinet Sign-Off',
      stratum: 'recent',
      month: 'This Month',
      timeSpan: 'Today 10:12 – 11:05',
      important: true,
      status: 'Active',
      summary: 'Electrical channels and dual Cat6 study lines verified; warm white quartz countertop finalized; Saturday 10:00 AM sign-off.',
      participants: [
        { name: 'Sam Miller', short: 'SM', av: 5 },
        { name: 'Clara Lin', short: 'CL', av: 1 },
        { name: 'Me', short: 'Me', av: 'self' },
      ],
      spine: [
        { kind: 'Trigger', text: 'Sam reported completion of electrical channels and Cat6 study lines.', roomId: 'room-renovation' },
        { kind: 'Fact', text: 'Shielding added at power/data crossings; two Cat6 lines reach the home server rack.', roomId: 'room-renovation' },
        { kind: 'Context', text: 'Warm white quartz matches the matte porcelain wall tone without glare.' },
        { kind: 'Agreement', text: 'Lock in the quartz countertop and inspect the low-voltage cabinet before sealing.', roomId: 'room-renovation' },
        { kind: 'Action', text: 'Meet on-site Saturday 10:00 AM to verify routing and sign the inspection sheet.', roomId: 'room-renovation' },
        { kind: 'Follow-up', text: 'Save wiring photos under Cedar St. Home for future maintenance reference.' },
      ],
    },
    'blk-dual-node': {
      id: 'blk-dual-node',
      title: 'Home NAS Freeze & Backup Node Isolation',
      stratum: 'recent',
      month: 'This Month',
      timeSpan: 'Today 11:40 – 13:20',
      important: true,
      status: 'Active',
      summary: 'Primary home NAS now runs as a permanent personal archive; secondary node stays isolated with nightly 03:30 AM cold backups.',
      participants: [
        { name: 'David Chen', short: 'DC', av: 0 },
        { name: 'Me', short: 'Me', av: 'self' },
      ],
      spine: [
        { kind: 'Trigger', text: 'Completed backup node health checks and verified encrypted remote access.', roomId: 'room-mingyuan' },
        { kind: 'Fact', text: 'Backup node runs on its own storage volume with zero shared database state.', roomId: 'room-mingyuan' },
        { kind: 'Context', text: 'Once real family records live on the primary node, test runs must never touch it.' },
        { kind: 'Agreement', text: 'Keep primary NAS append-only; run all demos and trials in isolated environments.', roomId: 'room-mingyuan' },
        { kind: 'Action', text: 'Nightly 03:30 AM backups enabled; releasing Desktop Node v0.3.6.' },
        { kind: 'Follow-up', text: 'Embed the live interactive demo directly on the website homepage.' },
      ],
    },
    'blk-tea': {
      id: 'blk-tea',
      title: 'Weekend Tea at Laurelhurst Courtyard',
      stratum: 'mid',
      month: 'Nov 2026',
      timeSpan: 'Yesterday 15:10 – 16:30',
      important: false,
      status: 'Active',
      summary: 'Caught up with Owen and Clara over oolong tea and locked in our year-end holiday travel window.',
      participants: [
        { name: 'Owen Park', short: 'OP', av: 4 },
        { name: 'Clara Lin', short: 'CL', av: 1 },
      ],
      spine: [
        { kind: 'Trigger', text: 'Owen suggested a quiet afternoon tea away from downtown crowds.', roomId: 'room-tea' },
        { kind: 'Fact', text: 'Met at 142 Laurelhurst Courtyard for two hours.', roomId: 'room-tea' },
        { kind: 'Agreement', text: 'Book off-peak holiday flights and meet again in spring.' },
      ],
    },
    'blk-moving-gap': {
      id: 'blk-moving-gap',
      title: 'Moving Company Quote Comparison',
      stratum: 'long',
      month: 'Oct 2026',
      timeSpan: '2026-10-14',
      important: false,
      status: 'Archived',
      archived: true,
      insufficientEvidence: true,
      summary: 'Saved two truck base quotes, but the third written quote and stair fees are missing — FNB leaves the gap explicit.',
      participants: [{ name: 'Me', short: 'Me', av: 'self' }],
      spine: [
        { kind: 'Trigger', text: 'Comparing moving budgets before move-in day.' },
        { kind: 'Fact', text: 'Recorded Company A base truck quote ($480) and Company B ($520).' },
      ],
      gapNote: 'Insufficient evidence (honest gap): Company C’s written quote and stair-carry fees are missing from the source records. FNB refuses to guess missing figures until you attach the original quote.',
    },
    'blk-old-note': {
      id: 'blk-old-note',
      title: '2024 Autumn Home Rack Dusting Note',
      stratum: 'discarded',
      month: 'Oct 2024',
      timeSpan: '2024-10-08',
      important: false,
      status: 'Retired',
      summary: 'Old router cleanup and retired 2TB scratch drive note; moved out of active search.',
      participants: [{ name: 'Me', short: 'Me', av: 'self' }],
      spine: [
        { kind: 'Fact', text: 'Cleaned rack intake fans and retired the temporary 2TB drive.' },
      ],
    },
  };

  const LOOSE_MEMORIES = [
    {
      id: 'lm-voice-1',
      month: 'This Month',
      stratum: 'recent',
      category: 'voice',
      provenance: 'self',
      provenanceLabel: 'Self-recorded',
      title: 'Voice memo · Home NAS backup isolation',
      subtitle: 'Personal lexicon fix: fn-os → fnOS NAS',
      time: 'Today 13:05',
      dur: '0:24',
      transcript: 'Move the nightly cold backup job onto the separate drive so the primary NAS and backup node stay fully isolated.',
    },
    {
      id: 'lm-voice-2',
      month: 'This Month',
      stratum: 'recent',
      category: 'voice',
      provenance: 'from_peer',
      provenanceLabel: 'Clara → Me',
      title: 'Clinic advice voice transcript',
      subtitle: 'Avoid heavy lifting for two weeks; follow-up scan Wednesday',
      time: 'Today 14:31',
      dur: '0:16',
      transcript: 'Avoid heavy lifting for two weeks, then come back next Wednesday morning for one final follow-up scan.',
    },
    {
      id: 'lm-loc-1',
      month: 'Nov 2026',
      stratum: 'mid',
      category: 'location',
      title: '142 Laurelhurst Courtyard · Tea House',
      subtitle: 'Portland, OR · 45.5267° N, 122.6244° W',
      time: 'Yesterday 15:12',
    },
    {
      id: 'lm-text-1',
      month: 'This Month',
      stratum: 'recent',
      category: 'text',
      title: 'Study rack port map note',
      subtitle: 'Port 1 Router · Port 2 Home NAS · Port 3 Spare Gigabit',
      time: 'Thu 21:14',
    },
    {
      id: 'lm-file-1',
      month: 'Nov 2026',
      stratum: 'mid',
      category: 'file',
      title: 'CedarSt_Wiring_Blueprint_v3.pdf',
      subtitle: 'PDF · 4.2 MB · Linked to Cedar St. Home',
      time: 'Nov 24',
    },
  ];

  const FOLDED_CHITCHAT = [
    { id: 'cc-1', title: '“On my way!”', sub: 'Me → Clara · 2s', time: 'Today 12:01' },
    { id: 'cc-2', title: '“Sounds good”', sub: 'David → Me · 1.5s', time: 'Yesterday 20:44' },
    { id: 'cc-3', title: '“See you downstairs”', sub: 'Owen → Me · 1.8s', time: 'Yesterday 15:08' },
  ];

  const INITIAL_STATE = {
    themeMode: 'day',
    activeTab: 'flow',
    composerOpen: false,
    composerText: '',
    pendingDraft: {
      id: 'draft-checkup',
      title: 'Clinic Follow-Up & Next Steps',
      meta: 'Clara Lin · Drafted from 5 recent messages',
      blockId: 'blk-checkup',
    },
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
    lexicon: ['fnOS NAS', 'Cedar St.', 'Laurelhurst', 'Cat6 Rack', 'Mochi'],
    subpages: [],
  };

  const state = structuredClone(INITIAL_STATE);
  let toastTimer = null;
  let voiceTimer = null;

  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (s) => String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  function applyTheme(mode) {
    state.themeMode = mode;
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const resolved = mode === 'system' ? (prefersDark ? 'night' : 'day') : mode;
    document.documentElement.setAttribute('data-theme', resolved);
    const meta = $('#meta-theme-color');
    if (meta) meta.setAttribute('content', resolved === 'night' ? '#111110' : '#F7F7F5');
    const lbl = $('#desktop-theme-label');
    if (lbl) lbl.textContent = resolved === 'night' ? 'Ink Night' : 'Paper Day';
  }

  function showToast(text, undoFn = null) {
    const host = $('#toast-host');
    if (!host) return;
    clearTimeout(toastTimer);
    host.innerHTML = `
      <div class="toast">
        <span>${esc(text)}</span>
        ${undoFn ? '<button type="button" class="toast-undo" id="toast-undo-btn">Undo</button>' : ''}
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

  /* ========================================================================
   * Tab 1 — Moment
   * ======================================================================== */

  function renderFlowTab() {
    const sunk = new Set(state.sunkTileIds);
    const searchQ = state.composerText.trim();
    const isShortSearch = state.composerOpen && searchQ.length > 0 && searchQ.length <= 16;

    let searchOverlayHtml = '';
    if (isShortSearch) {
      const qLower = searchQ.toLowerCase();
      const hits = [];
      PEOPLE.forEach((p) => {
        if (p.name.toLowerCase().includes(qLower) || p.role.toLowerCase().includes(qLower)) {
          hits.push({ tag: 'Person', title: p.name, sub: p.role, action: `room:${p.roomId}` });
        }
      });
      Object.values(ROOMS).forEach((r) => {
        if (r.title.toLowerCase().includes(qLower) && !hits.some((h) => h.action === `room:${r.id}`)) {
          hits.push({ tag: 'Chat', title: r.title, sub: r.subtitle, action: `room:${r.id}` });
        }
      });
      Object.values(BLOCKS).forEach((b) => {
        if (b.title.toLowerCase().includes(qLower) || b.summary.toLowerCase().includes(qLower)) {
          hits.push({ tag: 'Memory', title: b.title, sub: b.timeSpan, action: `block:${b.id}` });
        }
      });
      searchOverlayHtml = `
        <div class="search-overlay">
          <div class="search-hint">${hits.length ? `Found ${hits.length} matches (press Enter to jot a new note)` : 'No past matches · Press Enter or ↑ to save to Moment'}</div>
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
            <button type="button" class="icon-btn" id="composer-close" aria-label="Close composer">✕</button>
            <input type="text" class="composer-input" id="composer-input" value="${esc(state.composerText)}" placeholder="Search or jot a note…" autocomplete="off" />
            <button type="button" class="composer-send ${searchQ ? 'accent' : ''}" id="composer-submit" aria-label="${searchQ ? 'Save note' : 'Voice memo'}">
              ${searchQ ? '↑' : '🎙'}
            </button>
          </div>
          ${searchOverlayHtml}
        </div>
      `
      : `
        <header class="page-header">
          <h1 class="page-title">Moment</h1>
          <button type="button" class="composer-pill-compact" id="composer-open">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
            <span>Note & Search</span>
          </button>
        </header>
      `;

    const draftHtml = state.pendingDraft
      ? `
        <div class="draft-unit" data-open-block="${esc(state.pendingDraft.blockId)}">
          <div class="draft-unit-body">
            <div class="draft-unit-kicker"><span class="status-dot accent"></span>Pending Memory Draft</div>
            <div class="draft-unit-title">${esc(state.pendingDraft.title)}</div>
            <div class="draft-unit-meta">${esc(state.pendingDraft.meta)}</div>
          </div>
          <div class="draft-unit-actions">
            <button type="button" class="pill-btn ghost" data-draft-edit>Edit</button>
            <button type="button" class="pill-btn primary" data-draft-confirm>Save</button>
          </div>
        </div>
      `
      : '';

    const userNotesHtml = state.userNotes.map((n) => `
      <div class="tile-card">
        <div class="tile-head">
          <div class="tile-head-left">
            ${avatarHtml('Me', 'self', 'sm')}
            <div class="tile-title-block"><div class="tile-name">Quick Note</div></div>
          </div>
          <div class="tile-meta-right"><span>Just now</span></div>
        </div>
        <div class="tile-body clamp-3">${esc(n.text)}</div>
      </div>
    `).join('');

    const pair1Visible = !sunk.has('tile-linzhou') || !sunk.has('tile-mingyuan');
    const pair1Html = pair1Visible ? `
      <div class="pair-row">
        ${!sunk.has('tile-linzhou') ? `
          <div class="tile-card" data-open-room="room-linzhou" data-tile-id="tile-linzhou">
            <div class="tile-head">
              <div class="tile-head-left">
                ${avatarHtml('CL', 1, 'sm')}
                <div class="tile-title-block"><div class="tile-name">Clara Lin</div></div>
              </div>
              <div class="tile-meta-right">
                <span>14:48</span>
                <button type="button" class="tile-more-btn" data-gov="tile-linzhou" data-gov-title="Clara Lin">···</button>
              </div>
            </div>
            <div class="tile-body">Follow-up looks great! Remember next Wednesday morning for the final scan.</div>
          </div>
        ` : ''}
        ${!sunk.has('tile-mingyuan') ? `
          <div class="tile-card" data-open-room="room-mingyuan" data-tile-id="tile-mingyuan">
            <div class="tile-head">
              <div class="tile-head-left">
                ${avatarHtml('DC', 0, 'sm')}
                <div class="tile-title-block"><div class="tile-name">David Chen</div></div>
              </div>
              <div class="tile-meta-right">
                <span>13:20</span>
                <button type="button" class="tile-more-btn" data-gov="tile-mingyuan" data-gov-title="David Chen">···</button>
              </div>
            </div>
            <div class="tile-body">Home NAS active-active sync is rock solid. Shipping Desktop Node v0.3.6 tonight.</div>
          </div>
        ` : ''}
      </div>
    ` : '';

    const renoHtml = !sunk.has('tile-renovation') ? `
      <div class="tile-card important" data-open-room="room-renovation" data-tile-id="tile-renovation">
        <div class="tile-head">
          <div class="tile-head-left">
            ${clusterHtml([{ short: 'CL', av: 1 }, { short: 'SM', av: 5 }], 'sm')}
            <div class="tile-title-block">
              <div class="tile-name">Cedar St. Renovation</div>
              <div class="tile-ai-title">AI Summary · Wiring & Cabinet Sign-Off</div>
            </div>
          </div>
          <div class="tile-meta-right">
            <span>5 msgs · 11:05 ›</span>
            <button type="button" class="tile-more-btn" data-gov="tile-renovation" data-gov-title="Cedar St. Renovation">···</button>
          </div>
        </div>
        <div class="tile-body">Sam Miller: Confirmed. Saturday 10:00 AM on-site to verify the cabinet wiring and sign off.</div>
        ${!state.inlinePendingConfirmed ? `
          <div class="tile-inline-pending">
            <div class="tile-inline-pending-text">
              <span class="status-dot accent"></span>
              <span>Pending: Sat 10:00 AM cabinet wiring check</span>
            </div>
            <button type="button" class="pill-btn primary" data-confirm-inline>Confirm</button>
          </div>
        ` : ''}
        <div>
          <button type="button" class="trail-toggle" data-toggle-trail>
            ${state.trailExpanded ? 'Hide 2 related threads ⌃' : 'Show 2 related threads ⌄'}
          </button>
          ${state.trailExpanded ? `
            <div class="trail-list">
              <div class="trail-item"><strong>Clara Lin:</strong> Finalized warm white quartz countertop to match the matte walls.</div>
              <div class="trail-item"><strong>Me (Note):</strong> Study rack port map — Port 2 reserved for primary home NAS.</div>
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
            ${avatarHtml('Me', 'self', 'sm')}
            <div class="tile-title-block">
              <div class="tile-name">Voice Memo · Node Isolation</div>
            </div>
          </div>
          <div class="tile-meta-right">
            <span>13:05</span>
            <button type="button" class="tile-more-btn" data-gov="tile-voice" data-gov-title="Voice Memo">···</button>
          </div>
        </div>
        <div class="voice-strip ${isVoicePlaying ? 'playing' : ''}">
          <button type="button" class="voice-play-btn" data-play-voice="flow-voice-1" aria-label="Play voice memo">
            ${isVoicePlaying ? '❚❚' : '▶'}
          </button>
          <div class="voice-waves">
            ${[35, 70, 52, 90, 60, 45, 85, 95, 50, 72, 40, 82, 65, 55, 88, 48, 62, 38].map((h, i) => `<span style="height:${h}%;animation-delay:${(i % 5) * 0.12}s"></span>`).join('')}
          </div>
          <span class="voice-dur">0:24</span>
        </div>
        <div class="tile-body clamp-3">“Move the nightly cold backup job onto the separate drive so the primary NAS and backup node stay fully isolated.”</div>
        <span class="lexicon-badge">✓ Lexicon fix: fn-os → fnOS NAS</span>
      </div>
    ` : '';

    const locHtml = !sunk.has('tile-tea') ? `
      <div class="tile-card" data-open-room="room-tea" data-tile-id="tile-tea">
        <div class="tile-head">
          <div class="tile-head-left">
            ${clusterHtml([{ short: 'OP', av: 4 }, { short: 'CL', av: 1 }], 'sm')}
            <div class="tile-title-block">
              <div class="tile-name">Weekend Tea · Laurelhurst</div>
            </div>
          </div>
          <div class="tile-meta-right">
            <span>Yesterday ›</span>
            <button type="button" class="tile-more-btn" data-gov="tile-tea" data-gov-title="Weekend Tea">···</button>
          </div>
        </div>
        <div class="location-card">
          <div class="location-map-thumb">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg>
          </div>
          <div class="leaf-body">
            <div class="location-name">142 Laurelhurst Courtyard</div>
            <div class="location-addr">Portland, OR · Linked to Weekend Tea memory</div>
          </div>
        </div>
      </div>
    ` : '';

    const pair2Visible = !sunk.has('tile-suqing') || !sunk.has('tile-family');
    const pair2Html = pair2Visible ? `
      <div class="pair-row">
        ${!sunk.has('tile-suqing') ? `
          <div class="tile-card" data-open-room="room-suqing" data-tile-id="tile-suqing">
            <div class="tile-head">
              <div class="tile-head-left">
                ${avatarHtml('MS', 3, 'sm')}
                <div class="tile-title-block"><div class="tile-name">Maya Su</div></div>
              </div>
              <div class="tile-meta-right"><span>Yesterday</span></div>
            </div>
            <div class="tile-body">Send me the live web demo link when ready.</div>
          </div>
        ` : ''}
        ${!sunk.has('tile-family') ? `
          <div class="tile-card" data-open-room="room-family" data-tile-id="tile-family">
            <div class="tile-head">
              <div class="tile-head-left">
                ${clusterHtml([{ short: 'M', av: 2 }, { short: 'CL', av: 1 }], 'sm')}
                <div class="tile-title-block"><div class="tile-name">Family Group</div></div>
              </div>
              <div class="tile-meta-right"><span>Wed</span></div>
            </div>
            <div class="tile-body">Mom: Come over for dinner Saturday — making soup.</div>
          </div>
        ` : ''}
      </div>
    ` : '';

    const viewport = $('#tab-viewport');
    viewport.innerHTML = `
      ${headerHtml}
      <div class="scroll-body">
        ${draftHtml}
        <div class="moment-stream">
          ${userNotesHtml}
          ${pair1Html}
          ${renoHtml}
          ${voiceHtml}
          ${locHtml}
          ${pair2Html}
        </div>
        <button type="button" class="stream-exit" id="jump-to-memory">
          <span>18 items settled into Memory</span>
          <span>›</span>
        </button>
        <div class="copresent-wrap">
          <div class="copresent-label">Recently close · Tap to say hi</div>
          <div class="copresent-row">
            ${PEOPLE.map((p) => `
              <button type="button" class="copresent-item" data-greet="${esc(p.id)}">
                ${avatarHtml(p.short, p.av, 'lg')}
                <span>${esc(p.name.split(' ')[0])}</span>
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
    const composerInput = $('#composer-input');
    composerInput?.addEventListener('input', (e) => {
      state.composerText = e.target.value;
      const pos = e.target.selectionStart;
      renderFlowTab();
      const inp = $('#composer-input');
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    });
    const submitComposer = () => {
      const txt = state.composerText.trim();
      if (!txt) {
        showToast('Demo mode: type anything to save a note or search');
        return;
      }
      state.userNotes.unshift({ id: `note-${Date.now()}`, text: txt });
      state.composerText = '';
      state.composerOpen = false;
      renderFlowTab();
      showToast('Saved to Moment — ready to settle into Memory');
    };
    composerInput?.addEventListener('keydown', (e) => {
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
      showToast('Saved to Memory', () => {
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
      showToast('Confirmed: Sat 10:00 AM cabinet wiring check');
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
          <div class="sheet-title">Manage “${esc(title)}”</div>
          <button type="button" class="sheet-action" data-gov-act="snooze-tonight">Snooze until <span>Tonight 20:00</span></button>
          <button type="button" class="sheet-action" data-gov-act="snooze-tomorrow">Snooze until <span>Tomorrow 09:00</span></button>
          <button type="button" class="sheet-action danger" data-gov-act="sink">Quietly archive <span>Kept in Memory</span></button>
          <button type="button" class="sheet-action" data-gov-act="cancel">Cancel</button>
        `, (panel) => {
          panel.querySelectorAll('[data-gov-act]').forEach((actBtn) => {
            actBtn.addEventListener('click', () => {
              const act = actBtn.dataset.govAct;
              closeSheet();
              if (act === 'cancel') return;
              state.sunkTileIds.push(tileId);
              renderFlowTab();
              showToast(act === 'sink' ? `Archived “${title}”` : 'Snoozed for later', () => {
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
          <div class="sheet-title">Say hi to ${esc(person.name)}</div>
          <button type="button" class="sheet-action" data-greet-send="Free for coffee sometime this week?">Free for coffee sometime this week? <span>Send ›</span></button>
          <button type="button" class="sheet-action" data-greet-send="Just thought of our last chat — how is it going?">Just thought of our last chat — how is it going? <span>Send ›</span></button>
          <button type="button" class="sheet-action" data-greet-open>Open conversation <span>›</span></button>
          <button type="button" class="sheet-action" data-greet-cancel>Cancel</button>
        `, (panel) => {
          panel.querySelectorAll('[data-greet-send]').forEach((b) => {
            b.addEventListener('click', () => {
              const text = b.dataset.greetSend;
              const room = ROOMS[person.roomId];
              room.messages.push({ id: `m-${Date.now()}`, sender: 'Me', me: true, time: 'Just now', text });
              closeSheet();
              pushSubpage({ type: 'room', id: person.roomId });
              showToast(`Sent note to ${person.name}`);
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

  /* ========================================================================
   * Tab 2 — Relations
   * ======================================================================== */

  function renderNodeTab() {
    const viewport = $('#tab-viewport');
    const allNodes = [
      ...PEOPLE.map((p) => ({ ...p, isShadow: false })),
      ...SHADOW_ENTITIES.map((s) => ({ ...s, isShadow: true })),
    ];
    const visibleNodes = allNodes.filter((n) => (state.nodeDim === 'all' ? true : n.dim === state.nodeDim));
    const selected = allNodes.find((n) => n.id === state.selectedNodeId) || PEOPLE[0];

    const fieldHtml = `
      <div class="chip-band">
        ${[
          ['all', 'All'],
          ['close', 'Close'],
          ['work', 'Work'],
          ['silent', 'Quiet & Mentioned'],
        ].map(([k, lbl]) => `
          <button type="button" class="filter-pill ${state.nodeDim === k ? 'active' : ''}" data-dim="${k}">${lbl}</button>
        `).join('')}
      </div>

      <div class="gravity-stage" id="gravity-stage">
        <div class="gravity-ring r1"></div>
        <div class="gravity-ring r2"></div>
        <div class="gravity-ring r3"></div>
        <button type="button" class="gravity-center" id="open-self-node">Me</button>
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
              <span class="gravity-node-label">${esc(n.name.split(' ')[0])}</span>
            </button>
          `;
        }).join('')}
      </div>

      <div class="time-slider" role="group" aria-label="Time horizon">
        ${[
          ['now', 'Now'],
          ['30d', '30 Days'],
          ['1y', '1 Year'],
          ['8y', '8 Years'],
        ].map(([k, lbl]) => `
          <button type="button" class="${state.nodeTimeScale === k ? 'active' : ''}" data-time-scale="${k}">${lbl}</button>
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
          <button type="button" class="pill-btn primary" data-node-chat="${esc(selected.roomId)}">Chat</button>
        ` : `
          <span class="search-hit-tag">Mentioned</span>
        `}
      </div>

      <button type="button" class="loose-strip" id="toggle-mentions">
        <span>Quiet & Mentioned (${SHADOW_ENTITIES.length} non-chat entities)</span>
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
      ...PEOPLE.map((p) => ({ kind: 'person', id: p.id, title: p.name, sub: `${p.role} · ${p.blocksCount} shared memories`, time: p.lastTime, short: p.short, av: p.av, roomId: p.roomId })),
      ...Object.values(ROOMS).filter((r) => r.type === 'group').map((g) => ({ kind: 'group', id: g.id, title: g.title, sub: g.subtitle, time: 'Recent', cluster: g.cluster, roomId: g.id })),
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
        <span style="color:var(--faint);padding-left:4px">⌕</span>
        <input type="text" class="composer-input" id="dir-search" value="${esc(state.dirSearch)}" placeholder="Search people, groups, or places" />
      </div>
      <div class="chip-band">
        ${[
          ['all', 'All'],
          ['person', 'People'],
          ['group', 'Groups'],
          ['thing', 'Places & Mentions'],
        ].map(([k, lbl]) => `
          <button type="button" class="filter-pill ${state.dirScope === k ? 'active' : ''}" data-dir-scope="${k}">${lbl}</button>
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
        <h1 class="page-title">Relations</h1>
        <div class="header-right">
          <div class="seg-control">
            <button type="button" class="seg-btn ${state.nodeView === 'field' ? 'active' : ''}" data-node-view="field">Map</button>
            <button type="button" class="seg-btn ${state.nodeView === 'list' ? 'active' : ''}" data-node-view="list">List</button>
          </div>
          <button type="button" id="header-self-btn" aria-label="My profile">${avatarHtml('Me', 'self', 'md')}</button>
        </div>
      </header>
      <div class="scroll-body">
        ${state.nodeView === 'field' ? fieldHtml : listHtml}
      </div>
    `;

    viewport.querySelectorAll('[data-node-view]').forEach((btn) => {
      btn.addEventListener('click', () => { state.nodeView = btn.dataset.nodeView; renderNodeTab(); });
    });
    viewport.querySelectorAll('[data-dim]').forEach((btn) => {
      btn.addEventListener('click', () => { state.nodeDim = btn.dataset.dim; renderNodeTab(); });
    });
    viewport.querySelectorAll('[data-time-scale]').forEach((btn) => {
      btn.addEventListener('click', () => { state.nodeTimeScale = btn.dataset.timeScale; renderNodeTab(); });
    });
    viewport.querySelectorAll('[data-select-node]').forEach((btn) => {
      btn.addEventListener('click', () => { state.selectedNodeId = btn.dataset.selectNode; renderNodeTab(); });
    });
    viewport.querySelectorAll('[data-node-chat]').forEach((btn) => {
      btn.addEventListener('click', () => pushSubpage({ type: 'room', id: btn.dataset.nodeChat }));
    });
    viewport.querySelectorAll('[data-shadow-toast]').forEach((btn) => {
      btn.addEventListener('click', () => showToast(`“${btn.dataset.shadowToast}” is a mentioned entity linked from your memories`));
    });
    $('#toggle-mentions')?.addEventListener('click', () => { state.mentionOpen = !state.mentionOpen; renderNodeTab(); });
    $('#dir-search')?.addEventListener('input', (e) => {
      state.dirSearch = e.target.value;
      const pos = e.target.selectionStart;
      renderNodeTab();
      const inp = $('#dir-search');
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    });
    viewport.querySelectorAll('[data-dir-scope]').forEach((btn) => {
      btn.addEventListener('click', () => { state.dirScope = btn.dataset.dirScope; renderNodeTab(); });
    });
    const openSelf = () => pushSubpage({ type: 'self-node' });
    $('#open-self-node')?.addEventListener('click', openSelf);
    $('#header-self-btn')?.addEventListener('click', openSelf);
  }

  /* ========================================================================
   * Tab 3 — Memory
   * ======================================================================== */

  function renderBlockTab() {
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
            <span style="color:var(--faint);padding-left:4px">⌕</span>
            <input type="text" class="composer-input" id="mem-search-input" value="${esc(state.memQuery)}" placeholder="Search memories, events, places" />
            <button type="button" style="font-size:13px;font-weight:600;color:var(--accent);padding:0 8px" id="mem-search-cancel">Cancel</button>
          </div>
        </div>
      `
      : `
        <header class="page-header">
          <h1 class="page-title">Memory</h1>
          <div class="header-right">
            <button type="button" class="toggle-wrap" id="mem-important-toggle" aria-pressed="${state.memImportantOnly}">
              <span class="toggle-label ${state.memImportantOnly ? 'active' : ''}">Important</span>
              <span class="toggle-switch ${state.memImportantOnly ? 'on' : ''}"></span>
            </button>
            <button type="button" class="icon-btn" id="mem-search-open" aria-label="Search memory">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
            </button>
          </div>
        </header>
      `;

    const strataHtml = !state.memSearchOpen ? `
      <div class="strata-band" role="tablist" aria-label="Memory strata">
        ${[
          ['recent', 'Recent'],
          ['mid', 'Mid-term'],
          ['long', 'Long-term'],
        ].map(([k, lbl]) => `
          <button type="button" class="stratum-chip ${state.memStratum === k ? 'active' : ''}" data-stratum="${k}">${lbl}</button>
        `).join('')}
        <div class="stratum-divider"></div>
        <button type="button" class="stratum-chip archived ${state.memStratum === 'archived' ? 'active' : ''}" data-stratum="archived">Archived</button>
        <button type="button" class="stratum-chip ${state.memStratum === 'discarded' ? 'active' : ''}" data-stratum="discarded">Retired</button>
      </div>
    ` : '';

    const mediaHtml = `
      <div class="chip-band" style="padding:0 16px 6px;flex-shrink:0">
        ${[
          ['all', 'All'],
          ['voice', 'Voice'],
          ['location', 'Places'],
          ['text', 'Notes'],
          ['file', 'Files'],
        ].map(([k, lbl]) => `
          <button type="button" class="filter-pill ${state.memMedia === k ? 'active' : ''}" data-media="${k}">${lbl}</button>
        `).join('')}
      </div>
    `;

    const voiceProvHtml = state.memMedia === 'voice' ? `
      <div style="padding:0 16px 6px;flex-shrink:0">
        <div class="time-slider" style="grid-template-columns:repeat(3,1fr);margin-bottom:0">
          ${[
            ['all', 'All Sources'],
            ['self', 'Self'],
            ['from_peer', 'From Others'],
          ].map(([k, lbl]) => `
            <button type="button" class="${state.memVoiceProv === k ? 'active' : ''}" data-vprov="${k}">${lbl}</button>
          `).join('')}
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
                      <div class="leaf-sub">${esc(b.timeSpan)} · ${esc(b.status)}${b.insufficientEvidence ? ' · Honest Gap' : ''}</div>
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
              <span>Unfiled notes · ${loose.length} items (voice / places / text)</span>
              <span>${state.memLooseExpanded[state.memStratum] ? '⌄' : '›'}</span>
            </button>
          ` : ''}
          ${(state.memMedia !== 'all' || q || state.memLooseExpanded[state.memStratum]) ? `
            <div class="leaf-group" style="margin-top:8px">
              ${loose.map((item) => `
                <div class="leaf-row" style="flex-direction:column;align-items:stretch;gap:8px">
                  <div style="display:flex;align-items:center;gap:10px">
                    <span class="search-hit-tag">${item.category === 'voice' ? 'Voice' : item.category === 'location' ? 'Place' : item.category === 'file' ? 'File' : 'Note'}</span>
                    <div class="leaf-body">
                      <div class="leaf-title-row">
                        <span class="leaf-title">${esc(item.title)}</span>
                        <span class="leaf-time">${esc(item.time)}</span>
                      </div>
                      <div class="leaf-sub">${item.provenanceLabel ? `${esc(item.provenanceLabel)} · ` : ''}${esc(item.subtitle)}</div>
                    </div>
                  </div>
                  ${item.category === 'voice' ? `
                    <div class="voice-strip ${state.playingVoiceId === item.id ? 'playing' : ''}">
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
            <div class="tile-name">No memories match this filter</div>
            <div class="tile-body">Switch the timeline stratum or media filter above to browse your full archive.</div>
          </div>
        ` : ''}

        <button type="button" class="chitchat-strip" id="toggle-chitchat">
          <span class="status-dot faint"></span>
          <div class="leaf-body">
            <div class="chitchat-title">Auto-folded · ${FOLDED_CHITCHAT.length} short voice greetings</div>
            <div class="chitchat-hint">“On my way”, “Sounds good” — quiet by default, still searchable</div>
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
    $('#mem-search-input')?.addEventListener('input', (e) => {
      state.memQuery = e.target.value;
      const pos = e.target.selectionStart;
      renderBlockTab();
      const inp = $('#mem-search-input');
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    });
    viewport.querySelectorAll('[data-stratum]').forEach((btn) => {
      btn.addEventListener('click', () => { state.memStratum = btn.dataset.stratum; renderBlockTab(); });
    });
    viewport.querySelectorAll('[data-media]').forEach((btn) => {
      btn.addEventListener('click', () => { state.memMedia = btn.dataset.media; renderBlockTab(); });
    });
    viewport.querySelectorAll('[data-vprov]').forEach((btn) => {
      btn.addEventListener('click', () => { state.memVoiceProv = btn.dataset.vprov; renderBlockTab(); });
    });
    viewport.querySelectorAll('[data-open-block]').forEach((btn) => {
      btn.addEventListener('click', () => pushSubpage({ type: 'block', id: btn.dataset.openBlock }));
    });
    viewport.querySelectorAll('[data-play-voice]').forEach((btn) => {
      btn.addEventListener('click', () => toggleVoicePlay(btn.dataset.playVoice));
    });
    $('#toggle-loose')?.addEventListener('click', () => {
      state.memLooseExpanded[state.memStratum] = !state.memLooseExpanded[state.memStratum];
      renderBlockTab();
    });
    $('#toggle-chitchat')?.addEventListener('click', () => { state.memChitchatOpen = !state.memChitchatOpen; renderBlockTab(); });
  }

  /* ========================================================================
   * Tab 4 — Me
   * ======================================================================== */

  function renderSettingsTab() {
    const viewport = $('#tab-viewport');
    const aiModeLabel = state.aiMode === 'local' ? 'Local-only AI' : state.aiMode === 'hybrid' ? 'Trusted local-first' : 'On-demand cloud';

    viewport.innerHTML = `
      <header class="page-header">
        <h1 class="page-title">Me</h1>
        <button type="button" class="icon-btn" id="open-app-prefs" aria-label="Appearance & preferences">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>
        </button>
      </header>
      <div class="scroll-body">
        <div class="identity-card">
          ${avatarHtml('Me', 'self', 'lg')}
          <div class="leaf-body">
            <div class="identity-name">Alex Rivera</div>
            <div class="identity-sub">alex@home.local · Owner verified</div>
          </div>
          <span class="search-hit-tag" style="color:var(--positive);background:var(--positive-soft)">Home Node</span>
        </div>

        <div class="pulse-grid">
          <button type="button" class="pulse-card" data-settings-sub="nodes">
            <div class="pulse-head"><span>My Nodes</span><span class="leaf-chev">›</span></div>
            <div class="pulse-status"><span class="status-dot positive"></span>Primary online · Standby ready</div>
            <div class="pulse-meta">Home NAS + Backup PC</div>
          </button>
          <button type="button" class="pulse-card" data-settings-sub="ai">
            <div class="pulse-head"><span>AI & Compute</span><span class="leaf-chev">›</span></div>
            <div class="pulse-status ai"><span class="status-dot ai"></span>${esc(aiModeLabel)}</div>
            <div class="pulse-meta">${state.lexicon.length} lexicon terms</div>
          </button>
        </div>

        <div class="section-label">Nodes & Compute</div>
        <div class="leaf-group">
          <button type="button" class="leaf-row no-lead" data-settings-sub="nodes">
            <div class="leaf-body">
              <div class="leaf-title">Home Nodes & Sync</div>
              <div class="leaf-sub">Active-active health, nightly 03:30 backups</div>
            </div>
            <span class="leaf-chev">›</span>
          </button>
          <button type="button" class="leaf-row no-lead" data-settings-sub="ai">
            <div class="leaf-body">
              <div class="leaf-title">AI Permissions & Personal Lexicon</div>
              <div class="leaf-sub">Compute boundaries and voice spelling fixes</div>
            </div>
            <span class="leaf-chev">›</span>
          </button>
        </div>

        <div class="section-label">Devices & Companion Hardware</div>
        <div class="leaf-group">
          <button type="button" class="leaf-row no-lead" data-toast-msg="FNB Desktop Node v0.3.6 is running locally">
            <div class="leaf-body">
              <div class="leaf-title">FNB Desktop Node</div>
              <div class="leaf-sub">v0.3.6 · macOS / Windows / Linux</div>
            </div>
            <span class="leaf-chev">›</span>
          </button>
          <button type="button" class="leaf-row no-lead" data-toast-msg="Supports offline voice recorders syncing straight to your home node">
            <div class="leaf-body">
              <div class="leaf-title">Voice Recorders & Wearables</div>
              <div class="leaf-sub">Optional Bluetooth sync to your private node</div>
            </div>
            <span class="leaf-chev">›</span>
          </button>
        </div>

        <div class="section-label">Privacy & Appearance</div>
        <div class="leaf-group">
          <button type="button" class="leaf-row no-lead" data-settings-sub="privacy">
            <div class="leaf-body">
              <div class="leaf-title">Data Sovereignty & Boundaries</div>
              <div class="leaf-sub">Your data stays on your own hardware</div>
            </div>
            <span class="leaf-chev">›</span>
          </button>
          <button type="button" class="leaf-row no-lead" data-settings-sub="prefs">
            <div class="leaf-body">
              <div class="leaf-title">Theme (Paper Day / Ink Night)</div>
              <div class="leaf-sub">Current: ${state.themeMode === 'night' ? 'Ink Night' : state.themeMode === 'system' ? 'System' : 'Paper Day'}</div>
            </div>
            <span class="leaf-chev">›</span>
          </button>
        </div>

        <div class="section-label">Data & Portability</div>
        <div class="leaf-group">
          <button type="button" class="leaf-row no-lead" data-toast-msg="Losslessly import past memories from major messaging and social platforms locally">
            <div class="leaf-body">
              <div class="leaf-title">Import Past Memories (Messaging & Social Platforms)</div>
              <div class="leaf-sub">Parse locally to rebuild years of people and events</div>
            </div>
            <span class="leaf-chev">›</span>
          </button>
          <button type="button" class="leaf-row no-lead" data-toast-msg="Export everything in open JSON & Markdown anytime — zero lock-in">
            <div class="leaf-body">
              <div class="leaf-title">Full Lossless Export</div>
              <div class="leaf-sub">Open JSON & Markdown archive, leave anytime</div>
            </div>
            <span class="leaf-chev">›</span>
          </button>
        </div>
      </div>
    `;

    $('#open-app-prefs')?.addEventListener('click', () => pushSubpage({ type: 'settings', sub: 'prefs' }));
    viewport.querySelectorAll('[data-settings-sub]').forEach((btn) => {
      btn.addEventListener('click', () => pushSubpage({ type: 'settings', sub: btn.dataset.settingsSub }));
    });
    viewport.querySelectorAll('[data-toast-msg]').forEach((btn) => {
      btn.addEventListener('click', () => showToast(btn.dataset.toastMsg));
    });
  }

  /* ========================================================================
   * Slide-In Subpages
   * ======================================================================== */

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
    const room = ROOMS[roomId];
    if (!room) return;
    el.innerHTML = `
      <header class="subpage-header">
        <button type="button" class="back-btn" data-back>‹ Back</button>
        <div class="subpage-title-wrap">
          <div class="subpage-title">${esc(room.title)}</div>
          <div class="subpage-sub">${esc(room.subtitle)}</div>
        </div>
        ${room.relatedBlockId ? `<button type="button" class="pill-btn ghost" data-open-rel-block="${esc(room.relatedBlockId)}">Memory ›</button>` : ''}
      </header>
      <div class="chat-messages" id="chat-messages">
        <div class="chat-day-sep">Today · Stored locally on your node</div>
        ${room.messages.map((m) => {
          if (m.kind === 'tombstone') return `<div class="msg-tombstone">${esc(m.text)}</div>`;
          if (m.kind === 'block-link') {
            return `
              <button type="button" class="msg-block-link" data-open-rel-block="${esc(m.blockId)}">
                <div class="leaf-body">
                  <div class="draft-unit-kicker"><span class="status-dot accent"></span>Memory Record</div>
                  <div class="draft-unit-title">${esc(m.title)}</div>
                  <div class="draft-unit-meta">${esc(m.meta)}</div>
                </div>
                <span class="leaf-chev">›</span>
              </button>
            `;
          }
          const av = m.me ? avatarHtml('Me', 'self', 'sm') : avatarHtml(m.short || room.short || 'P', m.av ?? room.av ?? 0, 'sm');
          return `
            <div class="msg-row ${m.me ? 'me' : ''}">
              ${av}
              <div>
                ${!m.me && room.type === 'group' ? `<div class="msg-sender">${esc(m.sender)}</div>` : ''}
                <div class="msg-bubble">
                  ${m.kind === 'voice' ? `<div style="font-size:11px;color:var(--accent);font-weight:600;margin-bottom:3px">🎙 Voice transcript · ${esc(m.dur)}</div>` : ''}
                  ${esc(m.text)}
                </div>
              </div>
              <span class="msg-time">${esc(m.time)}</span>
            </div>
          `;
        }).join('')}
      </div>
      <div class="chat-composer">
        <input type="text" class="chat-input" id="room-input" placeholder="Write a message…" autocomplete="off" />
        <button type="button" class="composer-send accent" id="room-send" aria-label="Send">↑</button>
      </div>
    `;

    const msgList = $('#chat-messages', el);
    msgList.scrollTop = msgList.scrollHeight;

    $('[data-back]', el).addEventListener('click', popSubpage);
    el.querySelectorAll('[data-open-rel-block]').forEach((b) => {
      b.addEventListener('click', () => pushSubpage({ type: 'block', id: b.dataset.openRelBlock }));
    });

    const sendMsg = () => {
      const inp = $('#room-input', el);
      const txt = inp.value.trim();
      if (!txt) return;
      room.messages.push({ id: `m-${Date.now()}`, sender: 'Me', me: true, time: 'Just now', text: txt });
      inp.value = '';
      renderSubpages();
      setTimeout(() => {
        if (room.autoReply) {
          room.messages.push({
            id: `m-r-${Date.now()}`,
            sender: room.type === 'group' ? 'Member' : room.title,
            me: false,
            time: 'Just now',
            text: room.autoReply,
          });
          renderSubpages();
        }
      }, 850);
    };
    $('#room-send', el).addEventListener('click', sendMsg);
    $('#room-input', el).addEventListener('keydown', (e) => { if (e.key === 'Enter') sendMsg(); });
  }

  function buildBlockSubpage(el, blockId) {
    const b = BLOCKS[blockId];
    if (!b) return;
    el.innerHTML = `
      <header class="subpage-header">
        <button type="button" class="back-btn" data-back>‹ Back</button>
        <div class="subpage-title-wrap">
          <div class="subpage-title">Memory Record</div>
          <div class="subpage-sub">${esc(b.timeSpan)} · ${esc(b.status)}</div>
        </div>
      </header>
      <div class="scroll-body">
        <div class="tile-card ${b.important ? 'important' : ''}" style="margin-top:8px">
          <div class="tile-name" style="font-size:15px">${esc(b.title)}</div>
          <div class="tile-body clamp-3" style="margin-top:2px">${esc(b.summary)}</div>
          <div style="display:flex;align-items:center;gap:6px;margin-top:4px">
            ${b.participants.map((p) => avatarHtml(p.short, p.av, 'sm')).join('')}
            <span style="font-size:11px;color:var(--muted)">${b.participants.map((p) => p.name).join(', ')}</span>
          </div>
        </div>

        <div class="section-label">Evidence Timeline (Trigger → Follow-up)</div>
        <div class="logic-spine">
          ${b.spine.map((node) => `
            <div class="spine-node">
              <div class="spine-kind">${esc(node.kind)}</div>
              <div class="spine-text">${esc(node.text)}</div>
              ${node.roomId ? `<button type="button" class="spine-evidence" data-jump-room="${esc(node.roomId)}">View original chat evidence ›</button>` : ''}
            </div>
          `).join('')}
        </div>

        ${b.gapNote ? `<div class="honest-gap">${esc(b.gapNote)}</div>` : ''}
      </div>
    `;
    $('[data-back]', el).addEventListener('click', popSubpage);
    el.querySelectorAll('[data-jump-room]').forEach((btn) => {
      btn.addEventListener('click', () => pushSubpage({ type: 'room', id: btn.dataset.jumpRoom }));
    });
  }

  function buildSelfNodeSubpage(el) {
    el.innerHTML = `
      <header class="subpage-header">
        <button type="button" class="back-btn" data-back>‹ Back</button>
        <div class="subpage-title-wrap">
          <div class="subpage-title">Me · Personal Center</div>
          <div class="subpage-sub">Alex Rivera · 8-year personal archive</div>
        </div>
      </header>
      <div class="scroll-body">
        <div class="identity-card" style="margin-top:8px">
          ${avatarHtml('Me', 'self', 'lg')}
          <div class="leaf-body">
            <div class="identity-name">Alex Rivera</div>
            <div class="identity-sub">6 close contacts · 3 mentioned entities · 18 saved memories</div>
          </div>
        </div>
        <div class="section-label">How the Relation Map Works</div>
        <div class="leaf-group">
          <div class="leaf-row no-lead">
            <div class="leaf-body">
              <div class="leaf-title">Time-Aware Closeness</div>
              <div class="leaf-sub">Switch between Now, 30 Days, 1 Year, and 8 Years to see relationships shift naturally.</div>
            </div>
          </div>
          <div class="leaf-row no-lead">
            <div class="leaf-body">
              <div class="leaf-title">Mentioned Entities Stay Quiet</div>
              <div class="leaf-sub">People, pets, and places mentioned in memories stay organized on the outer ring without cluttering chats.</div>
            </div>
          </div>
        </div>
      </div>
    `;
    $('[data-back]', el).addEventListener('click', popSubpage);
  }

  function buildSettingsSubpage(el, sub) {
    let title = 'Settings';
    let body = '';
    if (sub === 'prefs') {
      title = 'Appearance & Theme';
      body = `
        <div class="section-label">Theme (Paper, Ink, Seal)</div>
        <div class="leaf-group">
          ${[
            ['day', 'Paper Day', 'Warm porcelain paper · pine ink · vermilion seal'],
            ['night', 'Ink Night', 'Low-glare charcoal ink for night reading'],
            ['system', 'Match System', 'Follow your device appearance automatically'],
          ].map(([mode, lbl, desc]) => `
            <button type="button" class="leaf-row no-lead" data-set-theme="${mode}">
              <div class="leaf-body">
                <div class="leaf-title">${lbl}</div>
                <div class="leaf-sub">${desc}</div>
              </div>
              <span style="color:var(--accent);font-weight:700">${state.themeMode === mode ? '✓' : ''}</span>
            </button>
          `).join('')}
        </div>
      `;
    } else if (sub === 'nodes') {
      title = 'Home Nodes & Sync';
      body = `
        <div class="section-label">Active-Active Self-Hosted Topology</div>
        <div class="leaf-group">
          <div class="leaf-row no-lead">
            <div class="leaf-body">
              <div class="leaf-title">Primary · Home NAS</div>
              <div class="leaf-sub">Online · Permanent encrypted personal archive</div>
            </div>
            <span class="status-dot positive"></span>
          </div>
          <div class="leaf-row no-lead">
            <div class="leaf-body">
              <div class="leaf-title">Standby · Home Mini PC</div>
              <div class="leaf-sub">Automated nightly cold backup at 03:30 AM</div>
            </div>
            <span class="status-dot positive"></span>
          </div>
        </div>
      `;
    } else if (sub === 'ai') {
      title = 'AI Permissions & Lexicon';
      body = `
        <div class="section-label">Compute Boundary</div>
        <div class="leaf-group">
          ${[
            ['local', 'Local-only AI', 'Runs exclusively on your own Mac, PC, or NAS'],
            ['hybrid', 'Trusted local-first', 'Local voice transcription; explicit opt-in for heavy summaries'],
            ['cloud', 'On-demand cloud', 'Sends only the selected snippet when you ask'],
          ].map(([m, lbl, desc]) => `
            <button type="button" class="leaf-row no-lead" data-set-ai="${m}">
              <div class="leaf-body">
                <div class="leaf-title">${lbl}</div>
                <div class="leaf-sub">${desc}</div>
              </div>
              <span style="color:var(--accent);font-weight:700">${state.aiMode === m ? '✓' : ''}</span>
            </button>
          `).join('')}
        </div>
        <div class="section-label">Personal Lexicon (Voice Spelling Fixes)</div>
        <div class="tile-card" style="flex-direction:row;flex-wrap:wrap;gap:6px">
          ${state.lexicon.map((w) => `<span class="filter-pill active">${esc(w)}</span>`).join('')}
        </div>
      `;
    } else {
      title = 'Data Sovereignty & Boundaries';
      body = `
        <div class="section-label">Non-Negotiable Commitments</div>
        <div class="leaf-group">
          <div class="leaf-row no-lead">
            <div class="leaf-body">
              <div class="leaf-title">Data stays on hardware you own</div>
              <div class="leaf-sub">Chats, voice memos, places, and memories live on your own node — never a central cloud.</div>
            </div>
          </div>
          <div class="leaf-row no-lead">
            <div class="leaf-body">
              <div class="leaf-title">Honest gaps when evidence is missing</div>
              <div class="leaf-sub">AI never invents missing numbers or promises; every summary traces back to the original message.</div>
            </div>
          </div>
        </div>
      `;
    }

    el.innerHTML = `
      <header class="subpage-header">
        <button type="button" class="back-btn" data-back>‹ Back</button>
        <div class="subpage-title-wrap"><div class="subpage-title">${esc(title)}</div></div>
      </header>
      <div class="scroll-body">${body}</div>
    `;

    $('[data-back]', el).addEventListener('click', popSubpage);
    el.querySelectorAll('[data-set-theme]').forEach((btn) => {
      btn.addEventListener('click', () => { applyTheme(btn.dataset.setTheme); renderAll(); });
    });
    el.querySelectorAll('[data-set-ai]').forEach((btn) => {
      btn.addEventListener('click', () => { state.aiMode = btn.dataset.setAi; renderAll(); showToast('Updated AI compute boundary'); });
    });
  }

  function switchTab(tab) {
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
    if (state.activeTab === 'flow') renderFlowTab();
    if (state.activeTab === 'node') renderNodeTab();
    if (state.activeTab === 'block') renderBlockTab();
    if (state.activeTab === 'settings') renderSettingsTab();
    renderSubpages();
  }

  function boot() {
    applyTheme('day');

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

    const updateClock = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const el = $('#status-time');
      if (el) el.textContent = `${hh}:${mm}`;
    };
    updateClock();
    setInterval(updateClock, 30000);

    renderAll();
  }

  boot();
})();
