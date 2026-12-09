/* MyJKN+ · core: state, helpers, icons, shared UI pieces */


const blankCheck = () => ({ step: 0, text: '', dur: null, pat: null, other: {}, otherText: '', fu: {}, err: '', sent: false });
const S = { scr: 'home', hist: [], toast: '', pref: { wa: true, rem: true, share: true, research: false, bio: false }, autodebit: true, fk: 0, svcQ: '', visit: 'v2', sheet: false, bk: { kind: 'hosp', day: 0, fs: null, booked: false, hbooked: false, ref: false }, ck: blankCheck(), cond: 'tb', hosp: 0, slot: 2, cur: 2, cover: 'tb', pick: 0, redeemed: false, taken: { 0: true, 1: true } };
const SCREENS = [['home', 'Home'], ['check', 'Symptom check'], ['book', 'Book a visit'], ['fktp', 'Faskes 1'], ['hosp', 'Hospital (referral)'], ['pass', 'Entry pass'], ['queue', 'My queue'], ['cover', 'What is covered?'], ['meds', 'My medicines'], ['reminders', 'Reminders'], ['services', 'All services'], ['notifs', 'Notifications'], ['profile', 'Profile'], ['history', 'Visit history'], ['labs', 'Lab results'], ['claims', 'Bills & claims'], ['member', 'Member info'], ['dues', 'Contributions'], ['help', 'Help']];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ic = (d, c = 'currentColor', s = 22, w = 1.9) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" style="color:${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;

const I = {
  back: 'M15 18l-6-6 6-6', bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0',
  plus: 'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z', cal: 'M4 5h16v15H4zM4 10h16M9 3v4M15 3v4', clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
  qr: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z', shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',
  pill: 'M10.5 20.5l10-10a4.9 4.9 0 0 0-7-7l-10 10a4.9 4.9 0 0 0 7 7zM8.5 8.5l7 7', doc: 'M4 4h12l4 4v12H4zM8 12h8M8 16h5',
  home: 'M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z', user: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c0-4 4-6 8-6s8 2 8 6',
  check: 'M5 12l5 5 9-10', info: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8v5M12 16h.01',
  globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18', spark: 'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z',
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2', pin: 'M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12zM12 7a2 2 0 1 0 0 4 2 2 0 0 0 0-4'
};


const LANG =`<span class="lang" title="Language: English">${ic(I.globe, '#4B5563', 13, 2)}EN</span>`;
const topBar = (t, sub, back = 'home', act = 'back') => `<div class="top"><button class="ib" data-act="${act}" data-v="${back}" aria-label="Back">${ic(I.back)}</button><div><div class="ttl">${t}</div>${sub ? `<div class="sub">${sub}</div>` : ''}</div>${LANG}</div>`;
const chips = (list, on, act) => list.map(([v, l]) => `<button class="chip${on(v) ? ' on' : ''}" data-act="${act}" data-v="${v}">${l}</button>`).join('');
const tick = (on, round) => `<span class="box${round ? ' round' : ''}">${on ? ic(I.check, '#fff', 14, 3) : ''}</span>`;

const V = {};
const nav = on => `<nav class="nav" aria-label="Main menu">
  <button class="${on === 'home' ? 'on' : ''}" data-act="go" data-v="home">${ic(I.home)}Home</button>
  <button class="${on === 'services' ? 'on' : ''}" data-act="go" data-v="services">${ic('M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z')}Services</button>
  <button class="fab" data-act="go" data-v="pass" aria-label="JKN card and QR"><span>${ic('M3 6h18v12H3zM3 10h18M7 15h4', '#fff', 26, 2)}</span></button>
  <button class="${on === 'notifs' ? 'on' : ''}" data-act="go" data-v="notifs" style="position:relative">${ic(I.bell)}<span style="position:absolute;top:13px;left:50%;margin-left:6px;width:7px;height:7px;border-radius:4px;background:#E5484D"></span>Notifications</button>
  <button class="${on === 'profile' ? 'on' : ''}" data-act="go" data-v="profile">${ic(I.user)}Profile</button></nav>`;

const row = (icon, t, sub, v, right = '', tint = 'var(--p-soft)', col = 'var(--p)') => `<button class="lrow" data-act="go" data-v="${v}"><span class="kic" style="width:40px;height:40px;background:${tint}">${ic(icon, col, 20, 2)}</span><span style="flex:1;min-width:0"><b style="display:block;font-size:14px">${t}</b>${sub ? `<span class="sub" style="font-size:12px;line-height:1.4">${sub}</span>` : ''}</span>${right}${ic('M9 6l6 6-6 6', '#9AA3B2', 18, 2)}</button>`;
const sw = (on, act, v, label) => `<button class="sw${on ? ' on' : ''}" role="switch" aria-checked="${on}" aria-label="${label}" data-act="${act}" data-v="${v}"><i></i></button>`;
const I2 = { hist: 'M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2', lab: 'M9 3h6M10 3v6L5 19a1.5 1.5 0 0 0 1.3 2h11.4a1.5 1.5 0 0 0 1.3-2L14 9V3M7 15h10', bill: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6', fam: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-6 7-6s7 2 7 6M17 11a3 3 0 1 0 0-6M22 21c0-3-2-5-5-5.5', card: 'M3 6h18v12H3zM3 10h18M7 15h4', wallet: 'M3 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H3zM3 7l12-4v4M16 13h2', swap: 'M7 7h13l-4-4M17 17H4l4 4', heart: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z', help: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6M12 17h.01', chat: 'M4 5h16v11H9l-5 4z', lock: 'M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3', ref: 'M5 12h14M13 6l6 6-6 6' };
