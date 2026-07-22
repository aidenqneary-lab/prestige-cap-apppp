/* ============================================================
   PRESTIGE CAP — prototype app logic (vanilla JS, no deps)
   ============================================================ */

/* ---------- Inline SVG icon set ---------- */
const I = {
  logo: (s = 40) => {
    const w = Math.round(s * 0.87);
    return `
    <svg width="${w}" height="${s}" viewBox="0 0 104 118" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Prestige">
      <defs>
        <linearGradient id="plat" x1="20" y1="8" x2="86" y2="112" gradientUnits="userSpaceOnUse">
          <stop stop-color="#FFFFFF"/><stop offset="0.55" stop-color="#E4EAF4"/><stop offset="1" stop-color="#AFBBD2"/>
        </linearGradient>
      </defs>
      <!-- Shield -->
      <path d="M52 5 C66 15 80 19 93 19 C93 55 83 89 52 113 C21 89 11 55 11 19 C24 19 38 15 52 5 Z"
            stroke="url(#plat)" stroke-width="2.2" stroke-linejoin="round" fill="none" opacity="0.9"/>
      <!-- P monogram: slanted banner top + bowl -->
      <path d="M26 37 L35 31 L67 31 C79 31 86 38 86 47 C86 57 79 63 67 63 L49 63"
            stroke="url(#plat)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <!-- stem / leg to foot -->
      <path d="M49 63 L43 91"
            stroke="url(#plat)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <!-- angular inner leg -->
      <path d="M26 37 L49 63"
            stroke="url(#plat)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    </svg>`;
  },
  parent: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11a3 3 0 100-6 3 3 0 000 6z"/><path d="M3 20a6 6 0 0112 0"/><circle cx="17.5" cy="8.5" r="2.2"/><path d="M15 20a5 5 0 016.5-4.7"/></svg>`,
  coach: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20a5 5 0 015-5h6a5 5 0 015 5"/><circle cx="12" cy="7" r="3.2"/><path d="M17 4l2-1M7 4L5 3"/><path d="M12 15v5"/></svg>`,
  check: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>`,
  warn: (c = '#F59E0B') => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9v4M12 17h.01M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L14.7 3.9a2 2 0 00-3.4 0z"/></svg>`,
  impact: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"/></svg>`,
  home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-8 9 8"/><path d="M5 9.5V21h14V9.5"/></svg>`,
  live: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l2-7 4 14 2-7h6"/></svg>`,
  stats: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/></svg>`,
  recover: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 6a5.5 5.5 0 00-7.8 0L12 7l-1-1a5.5 5.5 0 00-7.8 7.8l1 1L12 22l7.8-7.2 1-1a5.5 5.5 0 000-7.8z"/></svg>`,
  battery: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="16" height="10" rx="2.5"/><path d="M20 10v4"/></svg>`,
  clock: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
  flag: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21V4h11l-1 4h6l-1 4H5"/></svg>`,
  back: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>`,
  bighit: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"/></svg>`,
  shield: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#46B26B" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>`,
  chev: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`,
  checkC: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>`,
  info: (c = 'currentColor') => `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>`,
  // recovery stage icons
  moon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 15A8 8 0 1 1 9 4a6 6 0 0 0 11 11z"/></svg>`,
  pulse: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h4l2-6 4 12 2-6h6"/></svg>`,
  run: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="4.5" r="1.6"/><path d="M12 9l-2 4 3 2 1 5M12 9l-4 2-2 4M12 9l4 1 3 3"/></svg>`,
  target: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg>`,
  contact: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-3.5 7-9V5l-7-2.5L5 5v7c0 5.5 7 9 7 9z"/></svg>`,
  trophy: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4h8v4a4 4 0 0 1-8 0V4z"/><path d="M8 5H5v2a3 3 0 0 0 3 3M16 5h3v2a3 3 0 0 1-3 3M9 15h6M10 15v3M14 15v3M8 21h8"/></svg>`,
  eye: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="2.5"/></svg>`,
  balance: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M6 8l-3 6h6l-3-6zM18 8l-3 6h6l-3-6zM7 21h10"/></svg>`,
  bike: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M6 17l4-8h4l-2 5M9 9h4l3 8"/></svg>`,
  brain: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4a2.5 2.5 0 0 0-2.5 2.5A2.5 2.5 0 0 0 5 11a2.5 2.5 0 0 0 2 4.5V19M15 4a2.5 2.5 0 0 1 2.5 2.5A2.5 2.5 0 0 1 19 11a2.5 2.5 0 0 1-2 4.5V19M9 4a2 2 0 0 1 3 0 2 2 0 0 1 3 0"/></svg>`,
  stretch: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="4" r="1.6"/><path d="M12 7v6M8 9h8M12 13l-3 7M12 13l3 7"/></svg>`,
};

/* ---------- Avatar color palette (by initials hash) ---------- */
const AV_COLORS = [
  ['#3B82F6', '#1E3A8A'], ['#8B5CF6', '#4C1D95'], ['#0EA5E9', '#075985'],
  ['#14B8A6', '#115E59'], ['#F59E0B', '#92400E'], ['#EC4899', '#831843'],
  ['#6366F1', '#312E81'], ['#10B981', '#065F46'],
];
function avaColor(seed) {
  let h = 0; for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return AV_COLORS[h % AV_COLORS.length];
}
function initials(name) { return name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase(); }

/* ---------- Data model ---------- */
// Severity thresholds (G): >=90 HIGH, >=55 MODERATE, else CLEAR
function sevFor(g) { return g >= 90 ? 'HIGH' : g >= 55 ? 'MODERATE' : 'CLEAR'; }
function sevClass(s) { return s === 'HIGH' ? 'high' : s === 'MODERATE' ? 'amber' : 'clear'; }

function mkHits(list) {
  return list.map(h => ({ ...h, sev: sevFor(h.g) }));
}

const TEAM = [
  { id: 'p1', name: 'Tyler Neary', num: 12, pos: 'Quarterback', battery: 82, connected: true,
    hits: mkHits([
      { g: 98, q: 'Q3', time: '7:42', ago: '4 min ago' },
      { g: 61, q: 'Q3', time: '3:10', ago: '19 min ago' },
      { g: 44, q: 'Q2', time: '9:55', ago: '41 min ago' },
      { g: 71, q: 'Q2', time: '2:30', ago: '58 min ago' },
      { g: 33, q: 'Q1', time: '5:12', ago: '1 hr ago' },
    ]) },
  { id: 'p2', name: 'Marcus Bell', num: 24, pos: 'Running Back', battery: 47, connected: true,
    hits: mkHits([
      { g: 112, q: 'Q4', time: '1:20', ago: '2 min ago' },
      { g: 58, q: 'Q3', time: '6:40', ago: '22 min ago' },
      { g: 39, q: 'Q1', time: '8:05', ago: '1 hr ago' },
    ]) },
  { id: 'p3', name: 'Jordan Price', num: 7, pos: 'Wide Receiver', battery: 68, connected: true,
    hits: mkHits([
      { g: 66, q: 'Q3', time: '4:18', ago: '15 min ago' },
      { g: 41, q: 'Q2', time: '7:33', ago: '47 min ago' },
    ]) },
  { id: 'p4', name: 'Diego Alvarez', num: 55, pos: 'Linebacker', battery: 91, connected: true,
    hits: mkHits([
      { g: 47, q: 'Q3', time: '2:55', ago: '25 min ago' },
      { g: 52, q: 'Q2', time: '5:41', ago: '52 min ago' },
      { g: 38, q: 'Q1', time: '9:12', ago: '1 hr ago' },
    ]) },
  { id: 'p5', name: 'Sam Whitfield', num: 33, pos: 'Cornerback', battery: 15, connected: false,
    hits: mkHits([
      { g: 29, q: 'Q1', time: '6:20', ago: '1 hr ago' },
    ]) },
  { id: 'p6', name: 'Andre Coleman', num: 88, pos: 'Tight End', battery: 73, connected: true,
    hits: mkHits([
      { g: 51, q: 'Q2', time: '3:47', ago: '38 min ago' },
    ]) },
];

// derive current status per player from worst recent hit
function playerStatus(p) {
  const recent = p.hits.slice(0, 3);
  if (recent.some(h => h.sev === 'HIGH')) return 'HIGH';
  if (recent.some(h => h.sev === 'MODERATE')) return 'MODERATE';
  return 'CLEAR';
}

const STATE = {
  role: null,          // 'parent' | 'coach'
  disclaimerAck: false,
  childId: 'p1',       // parent's linked player
  tab: 'home',
  detailId: null,
  live: { running: false, timer: null, g: 0, feed: [] },
};

const USERS = {
  parent: 'Aiden',
  coach: 'Coach Warren',
};

/* ---------- Root / render helpers ---------- */
const app = document.getElementById('app');
function el(html) { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }

document.getElementById('side-mark').innerHTML = I.logo(44);

/* ============================================================
   SCREEN: LOADING
   ============================================================ */
function screenLoading() {
  const s = el(`
    <div class="screen active" id="screen-loading">
      <div class="loader">
        <div class="pulse-ring"></div>
        <div class="mark">${I.logo(88)}</div>
        <h2>PRESTIGE</h2>
        <div class="tag">Athlete Impact Monitoring</div>
        <div class="loader-bar"><i id="loadfill"></i></div>
      </div>
    </div>`);
  app.appendChild(s);

  let pct = 0;
  const fill = s.querySelector('#loadfill');
  const iv = setInterval(() => {
    pct += Math.random() * 22 + 8;
    if (pct >= 100) { pct = 100; clearInterval(iv); setTimeout(gotoOnboarding, 450); }
    fill.style.width = pct + '%';
  }, 240);
}

/* ============================================================
   SCREEN: ONBOARDING
   ============================================================ */
function gotoOnboarding() {
  clearScreens();
  const s = el(`
    <div class="screen" id="screen-onboard">
      <div class="scroll">
        <div class="welcome fade-up">
          <div class="hero-mark">${I.logo(76)}</div>
          <h1>Prestige Cap</h1>
          <p class="tagline"><b>The Smart Safety Layer</b><br/>Beneath Every Helmet</p>

          <div class="disclaimer">
            ${I.warn()}
            <p><b>Prestige Cap is an impact monitoring tool and does not diagnose concussions.</b>
            Always consult a medical professional when a high impact is detected. This app
            supports — but does not replace — medical evaluation.</p>
          </div>

          <div class="role-label">Choose your role</div>
          <div class="role-grid">
            <button class="role-card" data-role="parent">
              <span class="r-icon">${I.parent}</span>
              <div><h3>Parent</h3><p>Monitor your child's impacts &amp; get instant alerts</p></div>
              <span class="check">${I.check}</span>
            </button>
            <button class="role-card" data-role="coach">
              <span class="r-icon">${I.coach}</span>
              <div><h3>Coach / Trainer</h3><p>Live dashboard for your entire team at once</p></div>
              <span class="check">${I.check}</span>
            </button>
          </div>

          <div class="spacer"></div>
          <button class="btn btn-primary" id="continueBtn" disabled>Continue</button>
          <p style="font-size:10.5px;color:var(--text-2);margin-top:12px;">Prototype · Sports Impact Technologies</p>
        </div>
      </div>
    </div>`);
  app.appendChild(s);
  requestAnimationFrame(() => s.classList.add('active'));

  const cards = s.querySelectorAll('.role-card');
  const cont = s.querySelector('#continueBtn');
  cards.forEach(c => c.addEventListener('click', () => {
    cards.forEach(x => x.classList.remove('selected'));
    c.classList.add('selected');
    STATE.role = c.dataset.role;
    cont.disabled = false;
    cont.textContent = STATE.role === 'parent' ? "Continue as Parent" : "Continue as Coach";
  }));
  cont.addEventListener('click', () => { if (STATE.role) enterApp(); });
}

/* ============================================================
   MAIN APP SHELL (screens + tabbar)
   ============================================================ */
function enterApp() {
  clearScreens();
  const shell = el(`
    <div class="screen active" id="screen-main">
      <div class="scroll" id="page"></div>
      <div class="tabbar" id="tabbar"></div>
      <div class="toast" id="toast"></div>
    </div>`);
  app.appendChild(shell);
  renderTabbar();
  go('home');
}

const TABS = [
  { id: 'home',    label: 'Home',    icon: I.home },
  { id: 'live',    label: 'Live',    icon: I.live },
  { id: 'stats',   label: 'Season',  icon: I.stats },
  { id: 'recover', label: 'Recovery',icon: I.recover },
];

function renderTabbar() {
  const bar = document.getElementById('tabbar');
  bar.innerHTML = TABS.map(t => `
    <button class="tab ${STATE.tab === t.id ? 'active' : ''}" data-tab="${t.id}">
      ${t.icon}<span>${t.label}</span>
    </button>`).join('');
  bar.querySelectorAll('.tab').forEach(b =>
    b.addEventListener('click', () => go(b.dataset.tab)));
}

function go(tab) {
  STATE.tab = tab;
  STATE.detailId = null;
  if (tab !== 'live') stopLive();
  renderTabbar();
  renderPage();
  document.getElementById('page').scrollTop = 0;
}

function renderPage() {
  const page = document.getElementById('page');
  let html = '';
  if (STATE.detailId) html = viewPlayerDetail(STATE.detailId);
  else if (STATE.tab === 'home') html = viewHome();
  else if (STATE.tab === 'live') html = viewLive();
  else if (STATE.tab === 'stats') html = viewStats();
  else if (STATE.tab === 'recover') html = viewRecovery();
  page.innerHTML = html;
  page.classList.remove('fade-up'); void page.offsetWidth; page.classList.add('fade-up');
  wirePage();
}

/* ---------- helpers to pick visible players ---------- */
function visiblePlayers() {
  return STATE.role === 'coach' ? TEAM : TEAM.filter(p => p.id === STATE.childId);
}
function activeAlerts() {
  // recent HIGH/MODERATE hits across visible players
  const out = [];
  visiblePlayers().forEach(p => {
    p.hits.slice(0, 2).forEach(h => {
      if (h.sev !== 'CLEAR') out.push({ player: p, hit: h });
    });
  });
  return out.sort((a, b) => b.hit.g - a.hit.g).slice(0, STATE.role === 'coach' ? 4 : 3);
}

/* ============================================================
   VIEW: HOME
   ============================================================ */
function viewHome() {
  const user = USERS[STATE.role];
  const players = visiblePlayers();
  const alerts = activeAlerts();
  const primary = STATE.role === 'coach' ? null : TEAM.find(p => p.id === STATE.childId);

  // connection card(s)
  let connHtml = '';
  if (STATE.role === 'parent') {
    connHtml = connCard(primary);
  } else {
    const connected = TEAM.filter(p => p.connected).length;
    connHtml = `
      <div class="card conn-card">
        <div class="grid-bg"></div>
        <div class="conn-top">
          <div class="conn-player">
            <div class="num" style="font-size:15px;">${connected}/${TEAM.length}</div>
            <div><h3>Team Caps Online</h3><span>Warren Eagles · Varsity</span></div>
          </div>
          <span class="badge on"><span class="dot"></span>LIVE</span>
        </div>
        <div class="battery">
          <div class="b-row"><span class="b-label">${I.battery} Fleet battery (avg)</span>
            <span class="b-pct">${Math.round(TEAM.reduce((a, p) => a + p.battery, 0) / TEAM.length)}%</span></div>
          <div class="b-track"><div class="b-fill good" style="width:${Math.round(TEAM.reduce((a, p) => a + p.battery, 0) / TEAM.length)}%"></div></div>
        </div>
      </div>`;
  }

  // alerts
  let alertsHtml;
  if (alerts.length === 0) {
    alertsHtml = `<div class="empty"><div class="ok">${I.shield}</div>
      <h4>No active alerts</h4><p>All monitored players are within normal impact ranges.</p></div>`;
  } else {
    alertsHtml = alerts.map(a => alertCard(a.player, a.hit)).join('');
  }

  // players list
  const listTitle = STATE.role === 'coach' ? 'Team Roster' : 'My Athlete';
  const playersHtml = players.map(p => playerRow(p)).join('');

  return `
    <div class="page-head">
      <div class="head-row">
        <div>
          <div class="greet">${greeting()}, </div>
          <h1>${user}</h1>
          <span class="roletag">${STATE.role === 'coach' ? I.coach : I.parent} ${STATE.role === 'coach' ? 'Coach View' : 'Parent View'}</span>
        </div>
        <div class="avatar-btn">${initials(user)}</div>
      </div>
    </div>

    <div class="sec"><h2>${STATE.role === 'coach' ? 'Team Status' : 'Cap Connection'}</h2></div>
    ${connHtml}

    <div class="sec"><h2>Active Alerts</h2><span class="count">${alerts.length} flagged</span></div>
    ${alertsHtml}

    <div class="sec"><h2>${listTitle}</h2><span class="count">${players.length} ${players.length === 1 ? 'player' : 'players'}</span></div>
    ${playersHtml}
  `;
}

function connCard(p) {
  const bClass = p.battery > 50 ? 'good' : p.battery > 20 ? 'mid' : 'low';
  return `
    <div class="card conn-card">
      <div class="grid-bg"></div>
      <div class="conn-top">
        <div class="conn-player">
          <div class="num">#${p.num}</div>
          <div><h3>${p.name}</h3><span>${p.pos}</span></div>
        </div>
        ${p.connected
          ? `<span class="badge on"><span class="dot"></span>Connected</span>`
          : `<span class="badge off"><span class="dot"></span>Disconnected</span>`}
      </div>
      <div class="battery">
        <div class="b-row">
          <span class="b-label">${I.battery} Cap battery</span>
          <span class="b-pct" style="color:${p.battery > 50 ? '#7ff0a8' : p.battery > 20 ? '#ffcf82' : '#ff9a9a'}">${p.battery}%</span>
        </div>
        <div class="b-track"><div class="b-fill ${bClass}" style="width:${p.battery}%"></div></div>
      </div>
    </div>`;
}

function alertCard(p, h) {
  const cls = sevClass(h.sev);
  const isHigh = h.sev === 'HIGH';
  return `
    <div class="alert ${cls}">
      <div class="alert-top">
        <div class="alert-sev">
          <span class="ico">${I.impact}</span>
          <div>
            <div class="lbl">${isHigh ? 'High Impact' : 'Moderate Impact'}</div>
            <div class="sub">${p.name} · #${p.num} · ${p.pos}</div>
          </div>
        </div>
        <div class="alert-g"><b>${h.g}</b><span>G-FORCE</span></div>
      </div>
      <div class="alert-meta">
        <div>${I.clock} <b>${h.ago}</b></div>
        <div>${I.flag} <b>${h.q} · ${h.time}</b></div>
      </div>
      ${isHigh ? `<button class="btn btn-danger btn-sm" data-eval="${p.id}">Recommend Evaluation</button>` : ''}
      <div class="disc-mini">Impact alert only — not a concussion diagnosis. Consult a medical professional.</div>
    </div>`;
}

function statusColor(st) { return st === 'HIGH' ? 'var(--high)' : st === 'MODERATE' ? 'var(--amber)' : 'var(--clear)'; }

function playerRow(p) {
  const st = playerStatus(p);
  return `
    <div class="player" data-player="${p.id}">
      <div class="p-ava"><span class="side" style="background:${statusColor(st)}"></span>${initials(p.name)}</div>
      <div class="p-info">
        <h4>${p.name} <span class="jersey">#${p.num}</span></h4>
        <span>${p.pos} · ${p.connected ? p.battery + '% batt' : 'offline'}</span>
      </div>
      <span class="status-badge ${st}">${st}</span>
    </div>`;
}

/* ============================================================
   VIEW: PLAYER DETAIL / HISTORY
   ============================================================ */
function viewPlayerDetail(id) {
  const p = TEAM.find(x => x.id === id);
  const st = playerStatus(p);
  const total = p.hits.length;
  const max = Math.max(...p.hits.map(h => h.g));
  const avg = Math.round(p.hits.reduce((a, h) => a + h.g, 0) / total);

  const timeline = p.hits.map(h => `
    <div class="hit ${sevClass(h.sev)}">
      <div class="hit-row">
        <div>
          <span class="sev-tag" style="color:${h.sev === 'HIGH' ? '#ff9a9a' : h.sev === 'MODERATE' ? '#ffcf82' : '#7ff0a8'}">${h.sev} IMPACT</span>
          <div class="when">${h.q} · ${h.time} · ${h.ago}</div>
        </div>
        <div class="g">${h.g}<span style="font-size:10px;color:var(--text-2);"> G</span></div>
      </div>
    </div>`).join('');

  return `
    <button class="back-btn" data-back>${I.back} Back</button>
    <div class="detail-hero">
      <div class="big-ava"><span class="side" style="background:${statusColor(st)}"></span>${initials(p.name)}</div>
      <div>
        <h1>${p.name}</h1>
        <div class="meta">#${p.num} · ${p.pos}</div>
        <span class="status-badge ${st}" style="margin-top:8px;display:inline-block;">${st}</span>
      </div>
    </div>

    <div class="stat-grid">
      <div class="stat-tile"><div class="st-num">${total}</div><div class="st-lbl">Impacts today</div></div>
      <div class="stat-tile"><div class="st-num">${max}<span class="u"> G</span></div><div class="st-lbl">Highest impact</div></div>
      <div class="stat-tile"><div class="st-num">${avg}<span class="u"> G</span></div><div class="st-lbl">Average impact</div></div>
      <div class="stat-tile"><div class="st-num">${p.battery}<span class="u">%</span></div><div class="st-lbl">Cap battery</div></div>
    </div>

    ${st !== 'CLEAR' ? `<button class="btn btn-primary" style="margin-top:16px;" data-goto-recover>View Recovery Protocol</button>` : ''}

    <div class="sec"><h2>Impact History</h2><span class="count">Today</span></div>
    <div class="timeline">${timeline}</div>
    <p style="font-size:10.5px;color:var(--text-2);margin-top:8px;text-align:center;">
      Impact monitoring data — informational only, not a medical diagnosis.</p>
  `;
}

/* ============================================================
   VIEW: LIVE MODE
   ============================================================ */
function viewLive() {
  const label = STATE.role === 'coach' ? 'Team — Live Field Monitor' : `${TEAM.find(p => p.id === STATE.childId).name} — Live`;
  return `
    <div class="page-head"><h1>Live Mode</h1><div class="greet">${label}</div></div>
    <div class="live-hero">
      <div class="live-badge"><span class="rec"></span> Recording · Game in progress</div>
      <div class="gforce-ring" id="gring">
        <svg width="170" height="170" viewBox="0 0 170 170">
          <circle cx="85" cy="85" r="74" fill="none" stroke="rgba(255,255,255,.07)" stroke-width="10"/>
          <circle id="gArc" cx="85" cy="85" r="74" fill="none" stroke="#38BDF8" stroke-width="10"
            stroke-linecap="round" stroke-dasharray="465" stroke-dashoffset="465"
            transform="rotate(-90 85 85)" style="transition:stroke-dashoffset .25s, stroke .25s"/>
        </svg>
        <div class="val"><b id="gVal">0</b><span>G-FORCE</span></div>
      </div>
      <div class="live-sub" id="liveStatus">Monitoring for impacts…</div>
      <button class="btn btn-primary btn-sm" style="margin:16px auto 0;" id="simBtn">Simulate a Hit</button>
    </div>
    <div class="sec"><h2>Live Impact Feed</h2><span class="count">real-time</span></div>
    <div class="live-feed" id="liveFeed">
      <div class="empty" id="feedEmpty" style="padding:24px;"><p>Waiting for impact data from the field…</p></div>
    </div>
  `;
}

/* ============================================================
   VIEW: SEASON STATS
   ============================================================ */
function viewStats() {
  const players = visiblePlayers();
  const allHits = players.flatMap(p => p.hits);
  const total = allHits.length + (STATE.role === 'coach' ? 214 : 47); // season accumulation
  const highest = Math.max(...allHits.map(h => h.g));
  const avg = Math.round(allHits.reduce((a, h) => a + h.g, 0) / allHits.length);
  const highCount = allHits.filter(h => h.sev === 'HIGH').length + (STATE.role === 'coach' ? 6 : 2);

  // fake weekly bars
  const weeks = [42, 61, 38, 74, 55, 88, 47, 96];
  const maxW = Math.max(...weeks);
  const bars = weeks.map((w, i) => `<div class="bar ${w >= 85 ? 'hi' : ''}" style="height:0" data-h="${(w / maxW) * 100}"></div>`).join('');
  const labels = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'].map(l => `<span>${l}</span>`).join('');

  return `
    <div class="page-head"><h1>Season Stats</h1>
      <div class="greet">${STATE.role === 'coach' ? 'Warren Eagles · Varsity' : TEAM.find(p => p.id === STATE.childId).name} · 2026 Season</div>
    </div>

    <div class="stat-grid">
      <div class="stat-tile"><div class="st-ico">${I.impact}</div><div class="st-num" data-count="${total}">0</div><div class="st-lbl">Total impacts</div></div>
      <div class="stat-tile"><div class="st-ico" style="color:#ff9a9a;background:rgba(239,68,68,.12)">${I.bighit}</div><div class="st-num" data-count="${highest}" data-suffix=" G">0</div><div class="st-lbl">Highest impact</div></div>
      <div class="stat-tile"><div class="st-ico">${I.stats}</div><div class="st-num" data-count="${avg}" data-suffix=" G">0</div><div class="st-lbl">Average impact</div></div>
      <div class="stat-tile"><div class="st-ico" style="color:#ffcf82;background:rgba(245,158,11,.12)">${I.warn('#ffcf82')}</div><div class="st-num" data-count="${highCount}">0</div><div class="st-lbl">High-impact flags</div></div>
    </div>

    <div class="sec"><h2>Impacts per Week</h2><span class="count">last 8 weeks</span></div>
    <div class="card">
      <div class="chart" id="chart">${bars}</div>
      <div class="chart-x">${labels}</div>
    </div>

    <div class="sec"><h2>Cumulative Load</h2></div>
    <div class="card" style="line-height:1.6;">
      <p style="font-size:12.5px;color:var(--text-1);">Tracking cumulative sub-concussive load is a core part of long-term brain-health monitoring. Prestige logs <b style="color:var(--text-0)">every</b> impact — not just the big ones — so trends stay visible across a season.</p>
    </div>
    <p style="font-size:10.5px;color:var(--text-2);margin:14px 0 0;text-align:center;">Aggregated monitoring data. Not a medical assessment.</p>
  `;
}

/* ============================================================
   VIEW: RECOVERY EXERCISES
   ============================================================ */
/* 6-stage graduated return-to-sport protocol (CDC / Concussion-in-Sport aligned).
   status: 'done' | 'current' | 'locked'  ·  minimum 24h symptom-free between stages */
const RECOVERY = [
  {
    short: 'Rest', icon: 'moon', status: 'done',
    title: 'Relative Rest', dur: '24–48 hrs', aim: 'Symptom-limited',
    goal: 'Give the brain time to recover. Keep to daily activities that <b>do not</b> provoke symptoms — light walking around the house is fine. Reduce screens, bright light, and loud environments.',
    exercises: [
      { i: 'moon', h: 'Cognitive & physical rest', p: 'Short, low-demand activities only. Nap as needed.', d: '24–48 hrs' },
      { i: 'brain', h: 'Symptom journaling', p: 'Log headache, dizziness, focus & sleep 2×/day in-app.', d: '2×/day' },
    ],
    criteria: 'Symptoms trending down and manageable at rest before starting Stage 2.',
  },
  {
    short: 'Aerobic', icon: 'pulse', status: 'current',
    title: 'Light Aerobic Activity', dur: '10–15 min', aim: 'HR < 70% max',
    goal: 'Gently raise heart rate to boost blood flow — <b>without</b> resistance, heading, or any risk of contact. Stop if symptoms climb more than mildly.',
    exercises: [
      { i: 'pulse', h: 'Easy walk / light jog', p: 'Flat ground, conversational pace. Keep effort comfortable.', d: '10–15 min' },
      { i: 'bike', h: 'Stationary bike', p: 'Low resistance, steady cadence. Monitor for symptom spikes.', d: '12 min' },
      { i: 'stretch', h: 'Gentle mobility', p: 'Neck & shoulder range-of-motion, slow and controlled.', d: '2 sets' },
    ],
    criteria: 'Completed with no more than a mild, brief symptom increase — and back to baseline within 1 hour.',
  },
  {
    short: 'Sport', icon: 'run', status: 'locked',
    title: 'Sport-Specific Exercise', dur: '20–30 min', aim: 'No head impact',
    goal: 'Add movement and coordination with running and position-specific drills. Still <b>no contact</b> and nothing that risks a blow to the head.',
    exercises: [
      { i: 'run', h: 'Running & change-of-direction', p: 'Jogging, striding, gentle cutting. Build gradually.', d: '20 min' },
      { i: 'eye', h: 'Gaze stabilization', p: 'Fix on a target, turn head side-to-side. Retrains the vestibular system.', d: '3 × 30s' },
      { i: 'balance', h: 'Single-leg balance', p: 'Hold 30s per leg, eyes open then closed.', d: '3 × 30s' },
    ],
    criteria: 'Symptom-free through full sessions for 24 hrs. Clearance from a medical professional recommended before contact stages.',
  },
  {
    short: 'Drills', icon: 'target', status: 'locked',
    title: 'Non-Contact Training Drills', dur: '30–45 min', aim: 'Progressive load',
    goal: 'Rejoin team training for <b>non-contact</b> drills — passing, routes, and progressive resistance work. Reintroduces complexity and cognitive load in a game-like setting.',
    exercises: [
      { i: 'target', h: 'Complex team drills', p: 'Passing, routes, playbook reps at practice tempo.', d: '30–45 min' },
      { i: 'pulse', h: 'Progressive resistance', p: 'Reintroduce weight training, building load week over week.', d: '2–3 sets' },
      { i: 'brain', h: 'Reaction & decision drills', p: 'Read-and-react work to load cognition under fatigue.', d: '15 min' },
    ],
    criteria: 'Full sessions symptom-free and <b>written medical clearance</b> obtained before any contact.',
  },
  {
    short: 'Contact', icon: 'contact', status: 'locked',
    title: 'Full-Contact Practice', dur: 'Normal session', aim: 'After clearance',
    goal: 'Return to normal contact practice. Coaches assess skills and confidence; the Prestige cap monitors every impact closely during this reintroduction.',
    exercises: [
      { i: 'contact', h: 'Full-contact practice', p: 'Normal training with live monitoring active.', d: 'Full session' },
      { i: 'pulse', h: 'Close impact monitoring', p: 'Trainer reviews live G-force feed throughout the session.', d: 'Live' },
    ],
    criteria: 'Tolerates full contact with no symptom return. Cleared to progress to competition.',
  },
  {
    short: 'Return', icon: 'trophy', status: 'locked',
    title: 'Return to Competition', dur: 'Game day', aim: 'Fully cleared',
    goal: 'Cleared for normal game play. Continue wearing the cap so cumulative impact history keeps building across the season.',
    exercises: [
      { i: 'trophy', h: 'Return to play', p: 'Full competition. Season monitoring continues automatically.', d: 'Ongoing' },
    ],
    criteria: 'Baseline restored. Monitoring continues to track long-term load.',
  },
];

function viewRecovery() {
  const currentIdx = RECOVERY.findIndex(s => s.status === 'current');

  // progress rail
  let rail = '<div class="rail">';
  RECOVERY.forEach((s, i) => {
    rail += `<div class="node ${s.status === 'done' ? 'done' : s.status === 'current' ? 'active' : ''}"><span class="bead"></span></div>`;
    if (i < RECOVERY.length - 1) rail += `<div class="seg ${RECOVERY[i].status === 'done' ? 'done' : ''}"></div>`;
  });
  rail += '</div>';
  const labels = '<div class="rail-labels">' +
    RECOVERY.map(s => `<span class="${s.status === 'current' ? 'active' : ''}">${s.short}</span>`).join('') + '</div>';

  const stages = RECOVERY.map((s, i) => {
    const pill = s.status === 'done' ? '<span class="stage-pill done">Complete</span>'
      : s.status === 'current' ? '<span class="stage-pill current">Current</span>'
      : '<span class="stage-pill locked">Upcoming</span>';
    const idxContent = s.status === 'done' ? I.check : (i + 1);
    const exs = s.exercises.map(e => `
      <div class="ex-row">
        <span class="ex-i">${I[e.i] || I.pulse}</span>
        <div class="ex-t"><h5>${e.h}</h5><p>${e.p}</p></div>
        <span class="ex-dose">${e.d}</span>
      </div>`).join('');
    return `
      <div class="stage-card ${s.status} ${s.status === 'current' ? 'open' : ''}" data-stage="${i}">
        <div class="stage-head">
          <span class="stage-idx">${idxContent}</span>
          <div class="stage-h-txt">
            <h4>${s.title}</h4>
            <div class="st-meta">${I.clock} ${s.dur} · ${s.aim}</div>
          </div>
          ${pill}
          <span class="stage-chev">${I.chev}</span>
        </div>
        <div class="stage-body"><div class="stage-inner">
          <p class="stage-goal"><b>Goal.</b> ${s.goal}</p>
          <div class="ex-list">${exs}</div>
          <div class="stage-criteria">
            <div class="cl">${I.checkC} Advance when</div>
            <p>${s.criteria}</p>
          </div>
        </div></div>
      </div>`;
  }).join('');

  return `
    <div class="page-head"><div class="greet">Return-to-Play</div><h1>Recovery Protocol</h1></div>

    <div class="rec-note">${I.info('#7CA0EF')}
      <span>A <b>graduated, medically-supervised</b> return-to-sport plan. Each stage takes a minimum of 24 hours, and any return of symptoms means dropping back a stage. This is educational guidance — advance only under a licensed professional's care.</span>
    </div>

    ${rail}${labels}

    <div class="sec"><h2>Stages</h2><span class="count">${currentIdx + 1} / ${RECOVERY.length}</span></div>
    ${stages}

    <div class="rec-footer">${I.warn('#f0a3a5')}
      <p>If symptoms return at any stage — headache, dizziness, nausea, fogginess — <b>stop and rest 24 hrs</b>, then resume at the previous stage. Notify a medical professional.</p>
    </div>
  `;
}

/* ============================================================
   PAGE WIRING (event delegation per render)
   ============================================================ */
function wirePage() {
  const page = document.getElementById('page');

  page.querySelectorAll('[data-player]').forEach(r =>
    r.addEventListener('click', () => { STATE.detailId = r.dataset.player; renderPage(); page.scrollTop = 0; }));

  const back = page.querySelector('[data-back]');
  if (back) back.addEventListener('click', () => { STATE.detailId = null; renderPage(); });

  page.querySelectorAll('[data-eval]').forEach(b =>
    b.addEventListener('click', () => showToast('Evaluation recommended',
      'Athletic trainer notified. Player flagged for sideline evaluation.', 'high')));

  const rec = page.querySelector('[data-goto-recover]');
  if (rec) rec.addEventListener('click', () => go('recover'));

  // Season count-up + chart animation
  page.querySelectorAll('[data-count]').forEach(elm => countUp(elm));
  page.querySelectorAll('#chart .bar').forEach((b, i) =>
    setTimeout(() => b.style.height = b.dataset.h + '%', 80 + i * 60));

  // Live mode
  const simBtn = page.querySelector('#simBtn');
  if (simBtn) { startLive(); simBtn.addEventListener('click', () => triggerHit(true)); }

  // Recovery accordion (single-open)
  page.querySelectorAll('.stage-head').forEach(h =>
    h.addEventListener('click', () => {
      const card = h.closest('.stage-card');
      const wasOpen = card.classList.contains('open');
      page.querySelectorAll('.stage-card.open').forEach(c => c.classList.remove('open'));
      if (!wasOpen) card.classList.add('open');
    }));
}

/* ---------- count-up ---------- */
function countUp(elm) {
  const target = parseFloat(elm.dataset.count);
  const suffix = elm.dataset.suffix || '';
  const dur = 1200, start = performance.now();
  function tick(now) {
    const t = Math.min((now - start) / dur, 1);
    const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
    elm.textContent = Math.round(eased * target) + suffix;
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ============================================================
   LIVE SIMULATION
   ============================================================ */
function startLive() {
  stopLive();
  STATE.live.running = true;
  // ambient low readings + occasional auto-hit
  STATE.live.timer = setInterval(() => {
    if (Math.random() < 0.28) triggerHit(false);
    else setRing(Math.random() * 18 + 4, true);
  }, 2200);
}
function stopLive() {
  STATE.live.running = false;
  if (STATE.live.timer) clearInterval(STATE.live.timer);
  STATE.live.timer = null;
}

function setRing(g, ambient) {
  const arc = document.getElementById('gArc');
  const val = document.getElementById('gVal');
  const status = document.getElementById('liveStatus');
  if (!arc || !val) return;
  const capped = Math.min(g, 130);
  const offset = 465 - (capped / 130) * 465;
  arc.style.strokeDashoffset = offset;
  const color = g >= 90 ? '#EF4444' : g >= 55 ? '#F59E0B' : '#38BDF8';
  arc.style.stroke = color;
  val.textContent = Math.round(g);
  val.style.color = color;
  if (status) {
    status.textContent = ambient
      ? 'Monitoring for impacts…'
      : (g >= 90 ? '⚠ High impact detected — evaluate athlete'
        : g >= 55 ? 'Moderate impact logged' : 'Minor contact logged');
  }
  if (!ambient) setTimeout(() => setRing(6, true), 1400);
}

function triggerHit(big) {
  const g = big ? Math.round(Math.random() * 45 + 78) : Math.round(Math.random() * 70 + 30);
  const sev = sevFor(g);
  setRing(g, false);

  // pick a player (parent = child, coach = random)
  const p = STATE.role === 'coach' ? TEAM[Math.floor(Math.random() * TEAM.length)]
    : TEAM.find(x => x.id === STATE.childId);

  const feed = document.getElementById('liveFeed');
  const empty = document.getElementById('feedEmpty');
  if (empty) empty.remove();
  if (feed) {
    const item = el(`
      <div class="feed-item ${sevClass(sev)}">
        <div class="fi-g">${g} G</div>
        <div class="fi-txt"><h5>${p.name} · #${p.num}</h5><span>${sev} impact · just now</span></div>
      </div>`);
    feed.prepend(item);
    while (feed.children.length > 6) feed.lastElementChild.remove();
  }

  if (sev === 'HIGH') {
    showToast('High Impact Detected',
      `${p.name} · ${g}G. Recommend sideline evaluation. Not a diagnosis.`, 'high');
    if (navigator.vibrate) navigator.vibrate(60);
  }
}

/* ============================================================
   TOAST
   ============================================================ */
let toastTimer = null;
function showToast(title, body, kind = 'high') {
  const t = document.getElementById('toast');
  if (!t) return;
  t.innerHTML = `<div class="t-ico">${I.warn(kind === 'high' ? '#ff9a9a' : '#ffcf82')}</div>
    <div><h5>${title}</h5><p>${body}</p></div>`;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 4200);
}
/* ---------- misc ---------- */
function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
}
function clearScreens() { app.innerHTML = ''; }
function tickClock() {
  const c = document.getElementById('clock');
  if (c) { const d = new Date(); c.textContent = d.toTimeString().slice(0, 5); }
}
setInterval(tickClock, 1000); tickClock();

/* ---------- boot ---------- */
screenLoading();
