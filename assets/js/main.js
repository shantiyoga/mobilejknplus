/* MyJKN+ · render loop, navigation, actions, device scaling */


/* ---------- render & events ---------- */
const app = document.getElementById('app'), jump = document.getElementById('jump');
function render(fade, keepScroll) {
  const sc = app.querySelector('.bd'), y = keepScroll && sc ? sc.scrollTop : 0;
  app.innerHTML = V[S.scr]() + (S.toast ? `<div class="toast" role="status">${esc(S.toast)}</div>` : '');
  if (fade) app.firstElementChild.classList.add('fade');
  const nb = app.querySelector('.bd'); if (nb) nb.scrollTop = y;
  jump.innerHTML = SCREENS.map(s => `<button data-go="${s[0]}" aria-current="${S.scr === s[0]}">${s[1]}</button>`).join('');
}
function go(v, noPush) {
  if (!V[v]) v = 'home';
  if (!noPush && v !== S.scr) { S.hist.push(S.scr); if (S.hist.length > 30) S.hist.shift(); }
  if (v === 'book' && S.scr !== 'book') S.sheet = true;
  S.scr = v;
  try { if (location.hash !== '#' + v) history.replaceState(null, '', '#' + v); } catch (e) {}
  render(true);
}
let toastT;
function toast(t) { S.toast = t; render(false, true); clearTimeout(toastT); toastT = setTimeout(() => { S.toast = ''; const el = app.querySelector('.toast'); if (el) el.remove(); }, 2600); }
function curQ() { const c = S.ck; return c.step >= 4 && typeof c.step === 'number' ? TREES[treeOf(c.text)][c.step - 4] : null; }
function startCase(n) { S.ck = JSON.parse(JSON.stringify(CASES[n])); go('check'); }
const A = {
  go,
  case: v => startCase(v),
  back: v => { const p = S.hist.pop(); go(p && p !== S.scr ? p : (v || 'home'), true); },
  visit: v => { S.visit = v; go('visit'); },
  pref: v => { S.pref[v] = !S.pref[v]; render(false, true); },
  autodebit: () => { S.autodebit = !S.autodebit; render(false, true); },
  fk: v => { S.fk = +v; render(false, true); },
  toast: v => toast(v),
  sheet: v => { S.sheet = v === '1'; render(); },
  pickKind: v => { S.sheet = false; go(v); },
  startScreen: () => { S.ck = blankCheck(); S.ck.from = 'fktp'; go('check'); },
  fday: v => { S.bk.day = +v; render(false, true); },
  fslotPick: v => { S.bk.fs = +v; render(false, true); },
  bookF: () => { S.bk.fs = fsIdx(); S.bk.booked = true; S.bk.kind = 'fktp'; S.cur = 2; go('pass'); },
  bookH: () => { S.bk.hbooked = true; S.bk.kind = 'hosp'; S.cur = 0; go('pass'); },
  refer: () => { S.bk.ref = true; S.cur = 6; render(false, true); },
  dur: v => { S.ck.dur = v; S.ck.err = ''; render(false, true); },
  pat: v => { S.ck.pat = v; S.ck.err = ''; render(false, true); },
  other: v => { const o = S.ck.other; if (v === 'none') { S.ck.other = o.none ? {} : { none: true }; } else { o[v] = !o[v]; delete o.none; } render(false, true); },
  yn: v => { const q = curQ(), f = S.ck.fu[q.id]; f.yn = v; S.ck.err = ''; render(false, true); },
  fchoice: v => { S.ck.fu[curQ().id].choice = v; S.ck.err = ''; render(false, true); },
  fopt: v => { const q = curQ(), f = S.ck.fu[q.id]; if (v === 'none') { f.opts = f.opts.none ? {} : { none: true }; } else { f.opts[v] = !f.opts[v]; delete f.opts.none; } S.ck.err = ''; render(false, true); },
  cknext: () => {
    const c = S.ck, total = 4 + TREES[treeOf(c.text)].length;
    if (c.step === 0 && c.text.trim().length < 3) { c.err = 'Tell us a little about how you feel first.'; return render(false, true); }
    if (c.step === 1 && !c.dur) { c.err = 'Choose how long you have had it.'; return render(false, true); }
    if (c.step === 2 && !c.pat) { c.err = 'Choose the option closest to how it feels.'; return render(false, true); }
    const q = curQ();
    if (q && q.type === 'yn' && !(c.fu[q.id] || {}).yn) { c.err = 'Choose Yes, No or Not sure.'; return render(false, true); }
    if (q && q.type === 'choice' && !(c.fu[q.id] || {}).choice) { c.err = 'Choose one option.'; return render(false, true); }
    c.err = ''; c.step = c.step + 1 >= total ? 'result' : c.step + 1; if (c.step === 'result') c.done = true; render(true);
  },
  ckback: () => { const c = S.ck, total = 4 + TREES[treeOf(c.text)].length; c.err = ''; c.step = c.step === 'result' ? total - 1 : Math.max(0, c.step - 1); render(true); },
  toResult: () => { S.ck.step = 'result'; render(true); },
  prep: v => { S.cond = v; S.ck.step = 'prep'; render(true); },
  sendEr: () => { S.ck.sent = true; render(false, true); },
  hosp: v => { S.hosp = +v; render(false, true); }, slot: v => { S.slot = +v; render(false, true); },
  qnext: () => { S.cur = Math.min(S.cur + 1, 6); render(false, true); }, qreset: () => { S.cur = 2; render(false, true); },
  cover: v => { S.cover = v; render(false, true); }, pick: v => { S.pick = +v; render(false, true); },
  redeem: () => { S.redeemed = !S.redeemed; render(false, true); },
  dose: v => { S.taken[v] = !S.taken[v]; render(false, true); }
};
app.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b || b.disabled || !A[b.dataset.act]) return; A[b.dataset.act](b.dataset.v); });
app.addEventListener('input', e => {
  const k = e.target.dataset.k;
  if (k === 'text') { const old = treeOf(S.ck.text); S.ck.text = e.target.value; if (treeOf(S.ck.text) !== old) S.ck.fu = {}; }
  else if (k === 'otherText') S.ck.otherText = e.target.value;
  else if (k === 'svcq' || k === 'homeq') { S.svcQ = e.target.value; if (k === 'homeq') go('services'); else render(false, true); const i = document.getElementById('svcq'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }
  else if (k === 'fuOther') { const q = curQ(); if (q) S.ck.fu[q.id].other = e.target.value; }
  else if (e.target.id === 'cq') {
    const t = e.target.value.toLowerCase(), m = /tb|tuber|cough|lung/.test(t) ? 'tb' : /blood pressure|hyper|tension/.test(t) ? 'ht' : /emerg|er\b|accident|igd/.test(t) ? 'er' : null;
    if (m && m !== S.cover) { S.cover = m; const v = e.target.value; render(); const i = document.getElementById('cq'); i.value = v; i.focus(); }
  }
});
/* ---------- landing page controls (desktop only) ---------- */
document.addEventListener('click', e => {
  const c = e.target.closest('[data-case]'); if (c) return startCase(c.dataset.case);
  const j = e.target.closest('[data-go]'); if (j) go(j.dataset.go);
});
window.addEventListener('hashchange', () => { const h = location.hash.slice(1); if (h && h !== S.scr && V[h]) go(h); });

/* ---------- fit the phone frame to the window ----------
   The frame is 414×868 (390×844 screen + 12px bezel). On desktop it scales down to fit the
   viewport height; on phones (see the media query in landing.css) the app fills the screen. */
const PHONE = window.matchMedia('(max-width: 600px), (pointer: coarse) and (max-height: 520px)');
const fit = () => {
  const s = PHONE.matches ? 1 : Math.min(1, (innerHeight - 48) / 868, (innerWidth - 32) / 414);
  document.documentElement.style.setProperty('--s', Math.max(.5, s).toFixed(3));
  document.documentElement.classList.toggle('is-phone', PHONE.matches);
};
addEventListener('resize', fit); PHONE.addEventListener('change', fit); fit();

const h0 = location.hash.slice(1); if (V[h0]) S.scr = h0;
render();
