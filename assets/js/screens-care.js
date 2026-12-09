/* MyJKN+ · screens: home, symptom check, booking, pass, queue, medicines */


V.home = () => {
  const menu = [['Symptom check', 'check', I.plus, 'var(--ok)', 1], ['Book a visit', 'book', I.cal, 'var(--p)', 1], ['My queue', 'queue', I.clock, 'var(--p)', 0], ['What is covered?', 'cover', I.shield, 'var(--ok)', 0], ['My medicines', 'meds', I.pill, 'var(--p)', 0], ['More services', 'services', 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z', 'var(--ok)', 0]];
  return `<div class="scr" style="background:linear-gradient(180deg,var(--p-tint) 0,var(--app-bg) 260px)"><div class="bd home" style="padding-top:56px;padding-bottom:34px;gap:16px">
  <div style="display:flex;align-items:center;gap:10px">
    <span data-act="go" data-v="profile" role="button" tabindex="0" aria-label="Profile" style="cursor:pointer;width:46px;height:46px;border-radius:23px;background:#fff;border:1px solid #D5DCE6;color:var(--p);font-weight:800;display:grid;place-items:center;flex:none;position:relative">RK<span style="position:absolute;right:-2px;bottom:-2px;width:16px;height:16px;border-radius:8px;background:var(--p);border:2px solid #fff;display:grid;place-items:center">${ic(I.check, '#fff', 9, 3.5)}</span></span>
    <div style="flex:1"><div class="sub" style="font-size:13px">Good morning</div><div style="font-size:17px;font-weight:800;letter-spacing:.01em">RINA KUSUMA</div></div>
    <span class="lang" style="margin:0">${ic(I.globe, '#4B5563', 13, 2)}EN</span>
    <button data-act="go" data-v="help" style="min-height:36px;padding:0 12px;border-radius:18px;border:1px solid #D5DCE6;background:#fff;font-size:13px;font-weight:600;color:#111827">Help ›</button>
  </div>
  <label style="display:flex;align-items:center;gap:10px;height:48px;padding:0 14px;border-radius:14px;border:1px solid #D5DCE6;background:#fff"><input placeholder="What do you need?" aria-label="Search services" data-k="homeq" style="flex:1;border:0;outline:0;font:15px 'Plus Jakarta Sans',sans-serif;background:transparent;color:#111827">${ic('M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4', '#4B5563', 20, 2)}</label>
  <div style="border-radius:22px;padding:3px;background:linear-gradient(90deg,#4CAF50,#3D6FDB)">
    <div style="display:flex;align-items:center;gap:8px;padding:8px 14px 10px;color:#fff;font-size:13px">${ic(I.info, '#fff', 16, 2.2)}<span>Membership status</span><span style="opacity:.7">•</span><b>Active · Class 2</b></div>
    <div style="background:#fff;border-radius:19px;padding:18px 12px 14px;display:flex;flex-direction:column;gap:14px">
      <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px 6px">${menu.map(m => `<button data-act="go" data-v="${m[1]}" style="border:0;background:transparent;display:flex;flex-direction:column;align-items:center;gap:8px;padding:0;position:relative"><span style="width:52px;height:52px;border-radius:16px;background:${m[3] === 'var(--p)' ? 'var(--p-soft)' : 'var(--ok-soft)'};display:grid;place-items:center">${ic(m[2], m[3], 26, 2)}</span>${m[4] ? `<span style="position:absolute;top:-4px;left:50%;margin-left:16px;font-size:10px;font-weight:800;color:#fff;background:#E5484D;border-radius:999px;padding:2px 6px">New</span>` : ''}<span style="font-size:13px;font-weight:600;line-height:1.3;color:#111827">${m[0]}</span></button>`).join('')}</div>
      <div style="height:1px;background:#E3E8F0;margin:0 6px"></div>
      <button data-act="go" data-v="queue" style="border:0;background:transparent;text-align:left;padding:0 6px;display:flex;flex-direction:column;gap:8px">
        <span style="display:flex;justify-content:space-between;width:100%"><b style="font-size:16px">Your activity</b>${ic('M9 6l6 6-6 6', '#111827', 20, 2)}</span>
        <span style="display:flex;align-items:center;gap:12px;width:100%;background:var(--app-bg);border-radius:14px;padding:10px 12px"><span style="text-align:center;flex:none"><b style="display:block;font-size:20px;color:var(--p);line-height:1.1">09:52</b><span style="font-size:10px;color:#6B7280">est. call</span></span><span style="font-size:13px;line-height:1.4;color:#374151"><b>Internal medicine, RS Mitra Sehat</b><br>Arrive 09:30–10:00 · 3 people ahead</span></span>
      </button>
    </div>
  </div>
  <button data-act="go" data-v="check" style="display:flex;gap:14px;align-items:center;text-align:left;padding:16px;border:0;border-radius:18px;background:var(--p);color:#fff">
    <span style="width:46px;height:46px;border-radius:23px;background:rgba(255,255,255,.18);display:grid;place-items:center;flex:none">${ic(I.spark, '#fff', 22, 1.8)}</span>
    <span><b style="font-size:15px;display:block">Not feeling well?</b><span style="font-size:13px;color:var(--on-p)">Tell us in your own words. We'll tell you where to go and what to bring.</span></span>
  </button>
  <div style="display:flex;flex-direction:column;gap:10px"><b style="font-size:17px">Reminders</b>
  <button data-act="go" data-v="reminders" style="display:flex;gap:12px;align-items:center;padding:14px 16px;border:1px solid #E3E8F0;border-radius:16px;background:#fff;text-align:left"><span style="flex:none;font-size:15px;font-weight:800;color:var(--p)">20:00</span><span style="font-size:13px;color:#374151;line-height:1.45">Iron tablet after dinner. Not with tea or coffee.</span></button></div>
  <div class="sub" style="text-align:center;font-size:11px">MyJKN+ · team concept prototype, not an official BPJS Kesehatan app</div>
  </div>${nav('home')}</div>`;
};

V.check = () => {
  const c = S.ck, tree = TREES[treeOf(c.text)], total = 4 + tree.length;
  if (c.step === 'result') return resultView();
  if (c.step === 'prep') return prepView();
  const n = c.step + 1, isFu = c.step >= 4;
  const head = `<div class="top"><button class="ib" data-act="${c.step === 0 ? 'go' : 'ckback'}" data-v="${c.from || 'home'}" aria-label="Back">${ic(I.back)}</button><span class="ttl">Symptom check</span>${LANG}</div>
  <div style="padding:2px 20px 0;display:flex;flex-direction:column;gap:6px"><div class="prog"><i style="width:${Math.round(n / (total + 1) * 100)}%"></i></div><span class="sub" style="font-weight:600">Question ${n} of ${total}${isFu ? ' · tailored to your answers' : ''}</span></div>`;
  let body = '';
  if (c.step === 0) {
    body = `<h2 class="q">What is your main complaint?</h2><p class="mut" style="margin:0">Describe it in your own words: what you feel, where, and when it started.</p>
    <label for="ckText" class="sub" style="font-weight:600;margin-bottom:-8px">Your complaint</label>
    <textarea class="ta" id="ckText" data-k="text" rows="5" placeholder="e.g. My chest feels heavy since this morning">${esc(c.text)}</textarea>
    ${c.err ? `<span class="err">${c.err}</span>` : ''}
    <div class="card" style="padding:12px 14px;display:flex;flex-direction:column;gap:8px"><span class="sub" style="font-weight:700">Try a demo case</span><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="chip" data-act="case" data-v="1">Case 1: chest pain (ER)</button><button class="chip" data-act="case" data-v="2">Case 2: long cough (referral)</button></div></div>`;
  } else if (c.step === 1) {
    body = `<h2 class="q">How long have you had it?</h2><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px">${DUR.map(d => `<button class="chip${c.dur === d[0] ? ' on' : ''}" data-act="dur" data-v="${d[0]}" style="min-height:48px">${d[1]}</button>`).join('')}</div>${c.err ? `<span class="err">${c.err}</span>` : ''}`;
  } else if (c.step === 2) {
    body = `<h2 class="q">How does it behave over time?</h2><div style="display:flex;flex-direction:column;gap:8px">${PAT.map(p => `<button class="opt${c.pat === p[0] ? ' on' : ''}" data-act="pat" data-v="${p[0]}">${tick(c.pat === p[0], 1)}${p[1]}</button>`).join('')}</div>${c.err ? `<span class="err">${c.err}</span>` : ''}`;
  } else if (c.step === 3) {
    body = `<h2 class="q">Any other complaints?</h2><p class="mut" style="margin:0">Choose all that apply.</p><div style="display:flex;flex-wrap:wrap;gap:8px">${chips(OTHER, v => c.other[v], 'other')}</div>
    <label for="ckOther" class="sub" style="font-weight:600;margin-bottom:-8px">Anything else? (optional)</label><textarea class="ta" id="ckOther" data-k="otherText" rows="2" placeholder="e.g. my left hand feels tingly">${esc(c.otherText)}</textarea>`;
  } else {
    const q = tree[c.step - 4], f = c.fu[q.id] || (c.fu[q.id] = { opts: {}, other: '' });
    body = `<span class="ai">${ic(I.spark, 'var(--p-ink)', 13, 2)}AI follow-up question</span><h2 class="q">${q.q}</h2><p class="mut" style="margin:0"><b style="color:#374151">Why we ask:</b> ${q.why}</p>`;
    if (q.type === 'yn') {
      body += `<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">${[['yes', 'Yes'], ['no', 'No'], ['unsure', 'Not sure']].map(o => `<button class="chip${f.yn === o[0] ? ' on' : ''}" data-act="yn" data-v="${o[0]}" style="min-height:50px;font-size:14px">${o[1]}</button>`).join('')}</div>`;
      if (f.yn === 'yes' && q.opts.length) body += `<div class="fade" style="display:flex;flex-direction:column;gap:8px"><span class="h2">Which applies? <span style="font-weight:500;color:#6B7280">(choose one or more)</span></span>${q.opts.map(o => `<button class="opt${f.opts[o[0]] ? ' on' : ''}" data-act="fopt" data-v="${o[0]}">${tick(f.opts[o[0]])}${o[1]}</button>`).join('')}<label for="fuOther" class="sub" style="font-weight:600">Other</label><input class="ta" id="fuOther" data-k="fuOther" style="height:48px" placeholder="Type anything else" value="${esc(f.other || '')}"></div>`;
    } else if (q.type === 'choice') {
      body += `<div style="display:flex;flex-direction:column;gap:8px">${q.opts.map(o => `<button class="opt${f.choice === o[0] ? ' on' : ''}" data-act="fchoice" data-v="${o[0]}">${tick(f.choice === o[0], 1)}${o[1]}</button>`).join('')}</div>`;
    } else {
      body += `<div style="display:flex;flex-direction:column;gap:8px">${q.opts.map(o => `<button class="opt${f.opts[o[0]] ? ' on' : ''}" data-act="fopt" data-v="${o[0]}">${tick(f.opts[o[0]])}${o[1]}</button>`).join('')}<label for="fuOther" class="sub" style="font-weight:600">Other</label><input class="ta" id="fuOther" data-k="fuOther" style="height:48px" placeholder="Type anything else" value="${esc(f.other || '')}"></div>`;
    }
    if (c.err) body += `<span class="err">${c.err}</span>`;
  }
  const last = c.step === total - 1;
  return `<div class="scr">${head}<div class="bd" style="gap:14px;padding-top:18px">${body}</div><div class="foot"><button class="btn" data-act="cknext">${last ? 'See my pre-assessment' : 'Next'}</button></div></div>`;
};

function resultView() {
  const r = assess(), c = S.ck;
  const ST = { er: ['#A3321F', '#FBE9E5', 'Emergency', 'Go to the ER now', 'Don\'t wait for an appointment. Emergency care is covered by JKN without a referral.'], urgent: ['#7A4B00', '#FCEFD0', 'Urgent', 'See a doctor today', 'Visit your primary clinic today. Go to the ER if the pain gets worse or spreads.'], ref: ['var(--p)', 'var(--p-soft)', 'Clinic visit + referral', 'Visit your Faskes 1 within 1–3 days', 'Book Puskesmas Sukamaju for tests first. If you need a specialist, the doctor there issues a referral, then we suggest the hospital, doctor and time.'], clinic: ['var(--p)', 'var(--p-soft)', 'Routine', 'Visit your clinic when convenient', 'Rest, drink plenty of water and see your primary clinic if it doesn\'t improve in 3 days.'] }[r.level];
  const er = r.level === 'er';
  return `<div class="scr"><div class="top"><button class="ib" data-act="ckback" aria-label="Back">${ic(I.back)}</button><span class="ttl">Your pre-assessment</span>${LANG}</div><div class="bd">
  <span class="ai">${ic(I.spark, 'var(--p-ink)', 13, 2)}Generated from your ${4 + TREES[treeOf(c.text)].length} answers</span>
  <div style="background:${ST[1]};border-radius:20px;padding:18px;display:flex;flex-direction:column;gap:10px">
    <span class="badge" style="align-self:flex-start;background:${ST[0]};color:#fff">${ST[2]}</span>
    <div><div style="font-size:13px;font-weight:600;color:#374151">Most likely</div><div style="font-size:24px;font-weight:800;line-height:1.2;color:${ST[0]}">${r.title}</div><div style="font-size:13px;color:#374151">${r.sci}</div></div>
    <div style="background:#fff;border-radius:14px;padding:12px 14px"><b style="font-size:15px">Recommended: ${ST[3]}</b><div style="font-size:13px;line-height:1.5;color:#374151;margin-top:2px">${ST[4]}</div></div>
    ${er ? `<a class="btn" href="tel:119" style="background:#A3321F">${ic(I.phone, '#fff', 18, 2)} Call 119 (ambulance)</a>
    <div style="background:#fff;border-radius:14px;padding:12px 14px;display:flex;gap:10px;align-items:flex-start">${ic(I.pin, '#A3321F', 20, 2)}<div style="flex:1"><b style="font-size:14px">Nearest ER: RS Mitra Sehat</b><div class="sub">3.2 km · about 9 min by car · open 24 hours</div></div></div>` : ''}
  </div>
  <div class="card" style="display:flex;flex-direction:column;gap:8px"><span class="h2">Why we think so</span>${r.why.map(w => `<div class="row" style="font-size:13px">${ic(I.check, 'var(--p)', 16, 2.6)}<span>${w}</span></div>`).join('')}</div>
  ${er ? `<div class="card" style="display:flex;flex-direction:column;gap:8px"><span class="h2">While you get help</span>${['Stop what you are doing and sit or lie down.', 'Don\'t drive yourself. Call 119 or ask someone to take you.', 'Bring your JKN card and the list of medicines you take.', 'Unlock your door and stay where people can find you.'].map(t => `<div class="row" style="font-size:13px">${ic(I.info, '#A3321F', 16, 2.2)}<span>${t}</span></div>`).join('')}</div>` : ''}
  <div style="display:flex;flex-direction:column;gap:8px"><span class="h2">Similar conditions to rule out</span>${r.similar.map(s => `<div class="card" style="padding:12px 14px;display:flex;flex-direction:column;gap:6px"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><b style="font-size:14px">${s[0]}</b><span class="badge" style="background:${LV[s[1]][1]};color:${LV[s[1]][2]}">${LV[s[1]][0]}</span></div><span class="sub" style="font-size:13px;line-height:1.45">${s[2]}</span>${s[3] && P[s[3]] && !er ? `<button class="btn o sm" data-act="prep" data-v="${s[3]}" style="align-self:flex-start">What to prepare</button>` : ''}</div>`).join('')}</div>
  <span class="mut" style="font-size:12px">This is an AI pre-assessment, not a diagnosis. ${er ? 'The ER doctor' : 'Your doctor'} confirms after examining you. Your answers are sent with your visit so you don't have to repeat them.</span>
  </div>
  <div class="foot" style="flex-direction:column;gap:8px">${er
    ? `<button class="btn" data-act="sendEr" style="${c.sent ? 'background:var(--ok)' : ''}">${c.sent ? 'Summary sent to RS Mitra Sehat ER' : 'Send my answers to the ER'}</button>`
    : r.cond ? `<button class="btn" data-act="go" data-v="fslot">Book at Puskesmas Sukamaju (Faskes 1)</button><button class="btn o" data-act="prep" data-v="${r.cond}" style="height:44px">What to prepare</button>`
    : `<button class="btn" data-act="go" data-v="fslot">Book at Puskesmas Sukamaju (Faskes 1)</button>`}</div></div>`;
}

function prepView() {
  const p = P[S.cond], li = (arr, d, c) => arr.map(t => `<div class="row">${ic(d, c, 18, 2.4)}<span>${t}</span></div>`).join('');
  return `<div class="scr"><div class="top"><button class="ib" data-act="toResult" aria-label="Back">${ic(I.back)}</button><span class="ttl">Getting ready</span>${LANG}</div><div class="bd" style="gap:16px">
  <div><div class="sub" style="font-weight:600;font-size:13px">If it turns out to be</div><div style="font-size:22px;font-weight:800;line-height:1.25">${p[0]}</div></div>
  <div style="background:var(--p-soft);border-radius:16px;padding:14px 16px"><div style="font-size:13px;font-weight:700;color:var(--p)">Where to go first</div><div style="font-size:14px;line-height:1.5">${p[2]}</div></div>
  <div style="display:flex;flex-direction:column;gap:8px"><span class="h2">Covered by BPJS</span>${li(p[3], I.check, 'var(--p)')}</div>
  <div style="display:flex;flex-direction:column;gap:8px"><span class="h2">You may pay for</span>${li(p[4], I.info, '#B4690E')}</div>
  <div class="card" style="display:flex;flex-direction:column;gap:10px"><span class="h2">What to bring and do</span>${p[5].map(t => `<label class="row" style="cursor:pointer"><input type="checkbox" style="width:20px;height:20px;accent-color:var(--p);flex:none;margin:1px 0 0"><span>${t}</span></label>`).join('')}</div>
  <div><div style="font-size:14px;font-weight:700;color:#A3321F">Go to the ER straight away if</div><div class="mut" style="color:#374151">${p[6]}</div></div>
  </div><div class="foot"><button class="btn" data-act="go" data-v="fslot">Book at Puskesmas Sukamaju</button></div></div>`;
}

const flowSteps = n => `<div style="display:flex;gap:6px;align-items:center;font-size:12px;font-weight:700">${['Faskes 1', 'Screening', 'Time'].map((t, i) => `<span style="display:flex;align-items:center;gap:6px;color:${i <= n ? 'var(--p)' : '#6B7280'}"><span style="width:22px;height:22px;border-radius:11px;display:grid;place-items:center;background:${i < n ? 'var(--p)' : i === n ? 'var(--p-soft)' : '#EEF1F6'}">${i < n ? ic(I.check, '#fff', 12, 3) : i + 1}</span>${t}</span>`).join('<span style="flex:1;height:2px;background:#E3E8F0"></span>')}</div>`;

V.book = () => {
  const ref = S.bk.ref, b = S.bk;
  const sheet = `<button class="scrim" data-act="sheet" data-v="0" aria-label="Close"></button>
  <div class="sheet" role="dialog" aria-label="Choose the type of care">
    <span style="align-self:center;width:40px;height:5px;border-radius:3px;background:#D5DCE6"></span>
    <div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:19px">Where do you need care?</b><button class="ib" data-act="sheet" data-v="0" aria-label="Close" style="background:#EEF1F6;width:36px;height:36px">${ic('M6 6l12 12M18 6L6 18', '#111827', 18, 2.2)}</button></div>
    <button class="kind" data-act="pickKind" data-v="fktp"><span class="kic" style="background:var(--p-soft)">${ic(I.plus, 'var(--p)', 22, 1.9)}</span><span style="display:flex;flex-direction:column;gap:4px"><b style="font-size:15px">Primary care · Faskes 1</b><span style="font-size:13px;color:#374151;line-height:1.45">Puskesmas, clinic or family doctor. Start here for most complaints, no referral needed.</span><span class="badge" style="align-self:flex-start;background:var(--p-soft);color:var(--p-ink)">Yours: Puskesmas Sukamaju</span></span></button>
    <button class="kind" data-act="pickKind" data-v="hosp"><span class="kic" style="background:var(--b-soft)">${ic('M4 21V7l8-4 8 4v14M9 21v-5h6v5M10 9h4M12 7v4', 'var(--p-ink)', 22, 1.9)}</span><span style="display:flex;flex-direction:column;gap:4px"><b style="font-size:15px">Advanced care · Hospital (FKRTL)</b><span style="font-size:13px;color:#374151;line-height:1.45">Specialists at a hospital. You need a referral from your Faskes 1 doctor first.</span><span class="badge" style="align-self:flex-start;background:${ref ? 'var(--p-soft)' : '#FCEFD0'};color:${ref ? 'var(--p-ink)' : '#7A4B00'}">${ref ? 'Referral ready' : 'Referral needed'}</span></span></button>
    <div class="row" style="font-size:13px;color:#3B2A26;background:#FBE9E5;border-radius:12px;padding:10px 12px">${ic(I.info, '#A3321F', 18, 2.2)}<span><b>Emergency?</b> Go straight to any ER or call 119. No referral needed.</span></div>
  </div>`;
  return `<div class="scr">${topBar('Book a visit', 'Your bookings')}<div class="bd">
  <span class="h2">Upcoming</span>
  ${b.booked ? `<button class="card" data-act="go" data-v="pass" style="text-align:left;display:flex;flex-direction:column;gap:4px"><span class="badge" style="background:var(--p-soft);color:var(--p-ink)">Faskes 1</span><b style="font-size:15px">General clinic · Puskesmas Sukamaju</b><span class="sub">dr. Maya Lestari · ${DAYS[b.day]} · ${FS[fsIdx()]}</span></button>` : ''}
  ${b.hbooked ? `<button class="card" data-act="go" data-v="pass" style="text-align:left;display:flex;flex-direction:column;gap:4px"><span class="badge" style="background:var(--b-soft);color:var(--p-ink)">Hospital · referral</span><b style="font-size:15px">${spec()[2]} · ${HOSP[S.hosp][0]}</b><span class="sub">${doc(S.hosp)} · Wed ${HRS[S.slot]}:00</span></button>` : ''}
  ${!b.booked && !b.hbooked ? `<div class="card mut" style="text-align:center">No bookings yet.</div>` : ''}
  <button class="btn" data-act="sheet" data-v="1">New booking</button>
  <div class="card" style="background:var(--b-soft);border-color:var(--b-soft);display:flex;flex-direction:column;gap:8px"><b style="font-size:14px;color:var(--p-ink)">How care works with JKN</b>
  ${[['1', 'Start at your Faskes 1', 'Puskesmas Sukamaju sees you first.'], ['2', 'The doctor decides', 'Treated there, or referred if a specialist is needed.'], ['3', 'Hospital specialist', 'Book the hospital here with your referral.']].map(x => `<div class="row" style="font-size:13px"><span style="width:22px;height:22px;border-radius:11px;background:var(--p-ink);color:#fff;font-size:12px;font-weight:700;display:grid;place-items:center;flex:none">${x[0]}</span><span><b>${x[1]}.</b> ${x[2]}</span></div>`).join('')}</div>
  </div>${S.sheet ? sheet : ''}</div>`;
};

V.fktp = () => {
  const done = S.ck.done, r = done ? assess() : null;
  return `<div class="scr">${topBar('Faskes 1', 'Your primary clinic', 'book')}<div class="bd">
  ${flowSteps(0)}
  <div class="card" style="display:flex;flex-direction:column;gap:10px">
    <span class="badge" style="align-self:flex-start;background:var(--p-soft);color:var(--p-ink)">Assigned on your JKN card</span>
    <div><b style="font-size:18px">Puskesmas Sukamaju</b><div class="sub" style="font-size:13px">Jl. Merdeka No. 12, Kec. Sukamaju</div></div>
    ${[[I.pin, '1.4 km from home · about 6 min by motorbike'], [I.clock, 'Mon–Thu 07:30–14:00 · Fri 07:30–11:00 · Sat 07:30–12:00'], [I.user, 'GPs on duty today: dr. Maya Lestari, dr. Hendra Wijaya'], [I.plus, 'General clinic, dental, mother and child, basic lab, TB programme']].map(x => `<div class="row" style="font-size:13px">${ic(x[0], 'var(--p)', 18, 2)}<span>${x[1]}</span></div>`).join('')}
    <span class="sub">You can change your Faskes 1 after 3 months with the same one.</span>
  </div>
  <span class="h2">Next: a quick screening</span>
  ${done ? `<div class="card" style="display:flex;flex-direction:column;gap:6px;background:var(--p-soft);border-color:var(--p-soft)"><span class="sub" style="font-weight:700;color:var(--p-ink)">Screening done</span><b style="font-size:15px">${r.title}</b><span style="font-size:13px;color:#374151">Your answers go to the doctor with your booking.</span><button class="btn o sm" data-act="startScreen" style="align-self:flex-start">Redo screening</button></div>`
    : `<p class="mut" style="margin:0">A few questions about how you feel, so the clinic can prepare and prioritise your visit. About 2 minutes.</p>`}
  </div><div class="foot">${done ? `<button class="btn" data-act="go" data-v="fslot">Continue: choose a time</button>` : `<button class="btn" data-act="startScreen">Start screening</button>`}</div></div>`;
};
function fsIdx() { if (S.bk.fs != null) return S.bk.fs; return FL.findIndex(x => x > 0); }

V.fslot = () => {
  if (!S.ck.done) return `<div class="scr">${topBar('Choose a time', 'Puskesmas Sukamaju', 'fktp')}<div class="bd">${flowSteps(1)}<div class="card mut">Do the quick screening first, so the clinic knows why you're coming.</div></div><div class="foot"><button class="btn" data-act="startScreen">Start screening</button></div></div>`;
  const r = assess(), pri = r.level === 'ref' || r.level === 'urgent', fs = fsIdx();
  return `<div class="scr">${topBar('Choose a time', 'Puskesmas Sukamaju', 'fktp')}<div class="bd">
  ${flowSteps(2)}
  <div class="card" style="display:flex;flex-direction:column;gap:6px"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><span class="sub" style="font-weight:700">Screening attached</span><span class="badge" style="background:${pri ? '#FCEFD0' : 'var(--p-soft)'};color:${pri ? '#7A4B00' : 'var(--p-ink)'}">${pri ? 'Priority' : 'Routine'}</span></div><b style="font-size:15px">${r.title}</b><span style="font-size:13px;color:#374151">The doctor reads your answers before you arrive.</span></div>
  <div style="display:flex;flex-direction:column;gap:8px"><span class="h2">Day</span><div style="display:flex;gap:8px;flex-wrap:wrap">${DAYS.map((d, i) => `<button class="chip${S.bk.day === i ? ' on' : ''}" data-act="fday" data-v="${i}">${d}</button>`).join('')}</div></div>
  <div class="card" style="padding:12px 14px;display:flex;justify-content:space-between;gap:10px;align-items:center"><div><b style="font-size:14px">General clinic (Poli Umum)</b><div class="sub">dr. Maya Lestari · GP</div></div><span class="sub" style="font-weight:600">Picked from your screening</span></div>
  <div style="display:flex;flex-direction:column;gap:8px"><span class="h2">Time <span style="font-weight:500;color:#6B7280">· places left</span></span>
  <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px">${FS.map((t, i) => { const full = !FL[i], on = fs === i; return `<button data-act="fslotPick" data-v="${i}" ${full ? 'disabled' : ''} style="min-height:54px;border-radius:10px;border:1.5px solid ${on ? 'var(--p)' : '#E3E8F0'};background:${full ? '#EEF1F6' : on ? 'var(--p)' : '#fff'};color:${full ? '#6B7280' : on ? '#fff' : '#111827'};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;cursor:${full ? 'not-allowed' : 'pointer'}"><b style="font-size:13px">${t}</b><span style="font-size:11px">${full ? 'Full' : FL[i] + ' left'}</span></button>`; }).join('')}</div>
  ${pri ? `<span style="font-size:12px;color:#7A4B00;background:#FCEFD0;border-radius:10px;padding:8px 10px;line-height:1.45">Because of your screening we suggest the earliest free time. You can still pick another.</span>` : ''}</div>
  </div><div class="foot" style="flex-direction:column;gap:6px"><span class="sub">Puskesmas Sukamaju · ${DAYS[S.bk.day]} · ${FS[fs]}</span><button class="btn" data-act="bookF">Book this time</button></div></div>`;
};

V.hosp = () => {
  if (!S.bk.ref) return `<div class="scr">${topBar('Hospital visit', 'Advanced care (FKRTL)', 'book')}<div class="bd">
  <div class="card" style="display:flex;flex-direction:column;gap:10px;align-items:flex-start"><span class="badge" style="background:#FCEFD0;color:#7A4B00">Referral needed</span><b style="font-size:18px;line-height:1.3">You don't have an active referral yet</b><span style="font-size:14px;line-height:1.5;color:#374151">Hospital specialists need a referral from your Faskes 1 doctor. Book a visit at Puskesmas Sukamaju first. If the doctor can't treat you there, they issue a referral and it appears here.</span></div>
  <div class="row" style="font-size:13px;color:#3B2A26;background:#FBE9E5;border-radius:12px;padding:10px 12px">${ic(I.info, '#A3321F', 18, 2.2)}<span><b>Emergency?</b> The ER doesn't need a referral. Call 119.</span></div>
  </div><div class="foot"><button class="btn" data-act="go" data-v="fktp">Book Faskes 1 first</button></div></div>`;
  const h = HOSP[S.hosp], s = S.slot, sp = spec();
  return `<div class="scr">${topBar('Hospital visit', 'Using your Faskes 1 referral', 'book')}<div class="bd">
  <div class="card" style="padding:12px 14px"><div style="font-size:12px;font-weight:700;color:var(--p)">ACTIVE REFERRAL · from dr. Maya Lestari, Puskesmas Sukamaju</div><b style="font-size:14px">${sp[0]}</b><div class="sub">No. 0123B0040126P000123 · valid until 9 Mar 2027</div></div>
  <div><div class="h2">Hospitals for your referral</div><div class="sub" style="line-height:1.45;margin-top:2px">Ranked by the services available, doctor schedules, distance from home and usual waiting time.</div></div>
  ${HOSP.map((x, i) => `<button class="sel${S.hosp === i ? ' on' : ''}" data-act="hosp" data-v="${i}"><span style="display:flex;justify-content:space-between;gap:8px;width:100%"><b style="font-size:14px">${x[0]}</b><span class="badge" style="background:${i ? '#EEF1F6' : 'var(--p-soft)'};color:${i ? '#4B5563' : 'var(--p-ink)'}">${x[5]}</span></span><span class="sub">${doc(i)}</span><span style="display:flex;gap:14px;font-size:12px;color:#374151"><span>${x[2]}</span><span>Wait ~${x[3]}</span><span>${x[4]}</span></span></button>`).join('')}
  <div class="card" style="padding:14px;display:flex;flex-direction:column;gap:10px"><div style="display:flex;justify-content:space-between"><b style="font-size:14px">Wed, 16 Dec · places left</b><span class="sub">per hour</span></div>
  <div style="display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px">${HRS.map((hr, i) => { const full = !LEFT[i], on = s === i; return `<button data-act="slot" data-v="${i}" ${full ? 'disabled' : ''} style="min-height:54px;border-radius:10px;border:1.5px solid ${on ? 'var(--p)' : '#E3E8F0'};background:${full ? '#EEF1F6' : on ? 'var(--p)' : '#fff'};color:${full ? '#6B7280' : on ? '#fff' : '#111827'};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;cursor:${full ? 'not-allowed' : 'pointer'}"><b style="font-size:12px">${hr}:00</b><span style="font-size:11px">${full ? 'Full' : LEFT[i] + ' left'}</span></button>`; }).join('')}</div>
  <span style="font-size:12px;color:#374151;line-height:1.45">08:00–09:00 is usually full. Arriving at ${HRS[s]}:00, people usually wait ${s < 4 ? '20–30' : '10–20'} minutes.</span></div>
  </div><div class="foot" style="flex-direction:column;gap:6px"><span class="sub">${h[0]} · Wed 16 Dec ${HRS[s]}:00–${HRS[s]}:30</span><button class="btn" data-act="bookH">Book this time</button></div></div>`;
};

V.pass = () => {
  let q = '';
  for (let r = 0; r < 21; r++) for (let c = 0; c < 21; c++) {
    const f = (a, b) => a < 7 && b < 7 && (a === 0 || a === 6 || b === 0 || b === 6 || (a > 1 && a < 5 && b > 1 && b < 5));
    const on = r < 7 && c < 7 ? f(r, c) : r < 7 && c > 13 ? f(r, c - 14) : r > 13 && c < 7 ? f(r - 14, c) : ((r * 7 + c * 13 + r * c) % 5) < 2;
    if (on) q += `<rect x="${c}" y="${r}" width="1" height="1"/>`;
  }
  const F = S.bk.kind === 'fktp', H = HOSP[S.hosp], fs = fsIdx();
  const time = F ? `${FS[fs]} – ${FS[Math.min(fs + 1, 7)] === FS[fs] ? '11:30' : FS[fs + 1]}` : `${HRS[S.slot]}:00 – ${HRS[S.slot]}:30`;
  const date = F ? DAYS[S.bk.day].replace('Today, ', '') + ' December 2026' : 'Wed 16 December 2026';
  const info = F ? [['Clinic', 'Puskesmas Sukamaju'], ['Service', 'General clinic (Poli Umum)'], ['Doctor', 'dr. Maya Lestari'], ['Queue no.', 'A-07']] : [['Hospital', H[0]], ['Clinic', spec()[2] + ' · Floor 2'], ['Doctor', doc(S.hosp)], ['Queue no.', 'B-14']];
  const docs = F ? ['Membership active, contributions paid', 'Screening answers sent to the doctor', 'No referral needed at Faskes 1'] : ['Valid Faskes 1 referral (until 9 Mar 2027)', 'Membership active, contributions paid', 'Faskes 1 notes and screening sent to the specialist'];
  return `<div class="scr" style="background:linear-gradient(160deg,#4CAF50 0,#3D6FDB 45%,var(--p) 100%);color:#fff"><div class="top"><button class="ib" data-act="back" data-v="book" aria-label="Back">${ic(I.back, '#fff')}</button><div><div class="ttl">Entry pass</div><div style="font-size:12px;color:var(--on-p-2)">${F ? 'Faskes 1 visit' : 'Hospital visit with referral'}</div></div>${LANG}</div>
  <div class="bd"><div style="background:#fff;color:#111827;border-radius:22px;padding:20px;display:flex;flex-direction:column;align-items:center;gap:14px">
  <div style="text-align:center"><div class="sub" style="font-size:13px">Arrive between</div><div style="font-size:28px;font-weight:800;color:var(--p)">${time}</div><b style="font-size:13px">${date}</b></div>
  <svg viewBox="-1 -1 23 23" width="184" height="184" role="img" aria-label="Check-in QR code (sample)" style="border:1px solid #E3E8F0;border-radius:12px;padding:8px" fill="#111827">${q}</svg>
  <span class="mut" style="text-align:center;font-size:12px">${F ? 'Scan at the registration kiosk. No paper forms.' : 'Scan at the kiosk by the clinic. Your eligibility letter (SEP) is created as you scan.'}</span>
  <div style="width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;font-size:12px;border-top:1px dashed #D5DCE6;padding-top:12px">${info.map(x => `<div><div class="sub">${x[0]}</div><b>${x[1]}</b></div>`).join('')}</div></div>
  <div style="background:#fff;color:#111827;border-radius:18px;padding:14px;display:flex;flex-direction:column;gap:10px"><b style="font-size:14px">Your documents are ready</b>${docs.map(t => `<div class="row" style="align-items:center;font-size:13px"><span style="width:24px;height:24px;border-radius:12px;background:var(--p-soft);display:grid;place-items:center;flex:none">${ic(I.check, 'var(--p-ink)', 14, 3)}</span>${t}</div>`).join('')}</div>
  <button class="btn" data-act="go" data-v="queue" style="background:#fff;color:var(--p);flex:none">See my queue</button></div></div>`;
};

V.queue = () => {
  const F = S.bk.kind === 'fktp', ST = F ? FSTEPS : STEPS, c = S.cur, h = ST[Math.min(c, 5)], sp = spec();
  const refCard = !F ? '' : S.bk.ref
    ? `<div class="card fade" style="background:var(--p-soft);border-color:var(--p-soft);display:flex;flex-direction:column;gap:8px"><span class="badge" style="align-self:flex-start;background:var(--p);color:#fff">New referral</span><b style="font-size:16px">dr. Maya Lestari referred you to ${sp[0]}</b><span style="font-size:13px;color:#374151;line-height:1.45">Issued in P-Care · No. 0123B0040126P000123 · valid 90 days. We already matched hospitals, doctors and times for you.</span><button class="btn" data-act="go" data-v="hosp" style="height:46px">Book hospital with this referral</button></div>`
    : `<div class="card" style="display:flex;flex-direction:column;gap:8px"><b style="font-size:14px">After your consultation</b><span style="font-size:13px;color:#374151;line-height:1.45">If the doctor can treat you here, you get medicine and a follow-up. If you need a specialist, the doctor issues a referral and it appears here.</span><button class="btn o sm" data-act="refer" style="align-self:flex-start">Demo: doctor issues a referral</button></div>`;
  return `<div class="scr">${topBar('My queue', F ? 'Puskesmas Sukamaju · Faskes 1' : 'From arrival to medicine in hand')}<div class="bd">
  <div style="background:linear-gradient(110deg,#4CAF50,#3D6FDB 55%);color:#fff;border-radius:18px;padding:16px;display:flex;flex-direction:column;gap:8px"><span style="font-size:12px;font-weight:700;color:#fff;opacity:.85">RIGHT NOW</span><b style="font-size:20px">${h[3]}</b><div style="display:flex;justify-content:space-between;align-items:flex-end;gap:12px"><span style="font-size:13px;color:var(--on-p);line-height:1.4">${h[4]}</span><span style="text-align:right;flex:none"><span style="display:block;font-size:11px;color:var(--on-p-2)">Estimate</span><b style="font-size:26px">${h[5]}</b></span></div></div>
  ${refCard}
  <div class="card" style="padding:14px 14px 4px">${ST.map((x, i) => { const done = i < c || c > 5, now = i === c; return `<div style="display:flex;gap:12px;min-height:62px"><div style="display:flex;flex-direction:column;align-items:center;width:26px;flex:none"><span style="width:26px;height:26px;border-radius:13px;display:grid;place-items:center;font-size:12px;font-weight:700;background:${done ? 'var(--ok)' : now ? 'var(--p-ink)' : '#EEF1F6'};color:${done || now ? '#fff' : '#6B7280'}">${done ? ic(I.check, '#fff', 14, 3) : i + 1}</span><span style="flex:1;width:2px;background:${i === 5 ? 'transparent' : done ? 'var(--ok)' : '#E3E8F0'}"></span></div><div style="flex:1;padding-bottom:10px"><div style="display:flex;justify-content:space-between;gap:8px"><b style="font-size:14px">${x[0]}</b><span style="font-size:12px;font-weight:600;color:${done ? 'var(--p)' : now ? 'var(--p-ink)' : '#6B7280'};white-space:nowrap">${done ? 'Done ' + x[2] : now ? 'Now' : 'Next'}</span></div><div class="sub" style="line-height:1.4">${x[1]}</div></div></div>`; }).join('')}</div>
  <div style="background:var(--b-soft);border-radius:14px;padding:12px 14px"><b style="font-size:13px;color:var(--p-ink)">Why can the time change?</b><div style="font-size:12px;color:#374151;line-height:1.45">We estimate from today's clinic pace and the number of people ahead of you. You get a notification 10 minutes before your turn.</div></div>
  </div><div class="foot"><button class="btn" data-act="qreset" style="width:auto;padding:0 18px;background:#fff;color:#111827;border:1.5px solid #D5DCE6">Reset</button><button class="btn" data-act="qnext">Demo: next step</button></div></div>`;
};

V.cover = () => {
  const d = COVER[S.cover];
  return `<div class="scr">${topBar('What is covered?', 'Check before your visit')}<div class="bd">
  <label style="display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600">Search an illness or service<input id="cq" type="search" placeholder="e.g. TB, blood pressure, emergency" style="height:46px;border-radius:12px;border:1.5px solid #D5DCE6;padding:0 14px;font:16px 'Plus Jakarta Sans',sans-serif;background:#fff;color:#111827"></label>
  <div style="display:flex;gap:8px;flex-wrap:wrap">${chips([['tb', 'TB'], ['ht', 'High blood pressure'], ['er', 'Emergency']], v => S.cover === v, 'cover')}</div>
  <div style="background:var(--p);color:#fff;border-radius:16px;padding:14px 16px"><b style="font-size:16px">${d[0]}</b><div style="font-size:13px;color:var(--on-p);line-height:1.45">${d[1]}</div></div>
  ${d[2].map((items, i) => `<div class="card" style="padding:14px;display:flex;flex-direction:column;gap:8px"><span class="badge" style="align-self:flex-start;background:${GRP[i][1]};color:${GRP[i][2]}">${GRP[i][0]}</span>${items.map(t => `<div class="row" style="font-size:13px"><span style="color:${GRP[i][3]};font-weight:800">•</span><span>${t}</span></div>`).join('')}</div>`).join('')}
  <span class="mut" style="font-size:12px">A summary so there are no surprises at the cashier. Final decisions follow current regulations and the facility's checks.</span></div></div>`;
};

V.meds = () => {
  const r = S.redeemed, PK = [['RS Mitra Sehat pharmacy', 'Counter B, ground floor · right after your visit', 'Ready ~10:45 · queue ~15 min'], ['Apotek Sehat Sentosa (partner)', '1.1 km from home · open 08:00–21:00', 'Ready tomorrow from 10:00']];
  return `<div class="scr">${topBar('My medicines', 'From your doctor straight to the pharmacy')}<div class="bd">
  <div class="card" style="padding:14px;display:flex;flex-direction:column;gap:10px"><div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:14px">E-prescription · 9 Dec 2026</b><span class="badge" style="background:${r ? 'var(--p-soft)' : '#FCEFD0'};color:${r ? 'var(--p-ink)' : '#7A4B00'}">${r ? 'Collected' : 'Not collected'}</span></div><span class="sub">dr. Andi Pratama, Sp.PD · RS Mitra Sehat</span>
  ${MEDS.map(m => `<div style="border-top:1px solid #EEF1F6;padding-top:8px"><div style="font-size:14px;font-weight:600">${m[0]}</div><div style="font-size:12px;color:#374151;line-height:1.4">${m[1]}</div></div>`).join('')}</div>
  <span class="h2">Where will you collect?</span>
  ${PK.map((x, i) => `<button class="sel${S.pick === i ? ' on' : ''}" data-act="pick" data-v="${i}" ${r ? 'disabled' : ''}><b style="font-size:14px">${x[0]}</b><span class="sub">${x[1]}</span><span style="font-size:12px;font-weight:600;color:var(--p-ink)">${x[2]}</span></button>`).join('')}
  <div style="background:#FCEFD0;border-radius:14px;padding:12px 14px" class="row">${ic(I.shield, '#7A4B00', 20, 2)}<span style="font-size:12px;color:#4A3000;line-height:1.45">This prescription can be collected once. After that, no other pharmacy can fill it, so prescription-only drugs can't be bought again without a new prescription.</span></div>
  </div><div class="foot"><button class="btn" data-act="redeem">${r ? 'Collected · reset demo' : 'Demo: collect medicine'}</button></div></div>`;
};

V.reminders = () => {
  const n = Object.values(S.taken).filter(Boolean).length;
  const NX = [['Internal medicine check-up', '5 Jan 2027', 'Morning slots usually fill fast. Booking opens 29 Dec.', 'Choose a time', 'hosp'], ['Refill your regular medicine', 'In 7 days', '7 amlodipine tablets left. Collect at a partner pharmacy near home.', 'Arrange pickup', 'meds'], ['Routine blood test', 'Mar 2027', 'Your doctor suggests every 3 months to track your treatment.', 'See coverage', 'cover']];
  return `<div class="scr">${topBar('Reminders', 'Medicines, check-ups and next steps')}<div class="bd">
  <div style="display:flex;justify-content:space-between;align-items:baseline"><span class="h2">Today's medicines</span><span style="font-size:12px;font-weight:600;color:var(--p)">${n} of 3 taken</span></div>
  ${DOSES.map((d, i) => { const on = !!S.taken[i]; return `<div class="card" style="padding:12px 14px;display:flex;gap:12px;align-items:flex-start"><b style="font-size:14px;color:var(--p);width:44px;flex:none;padding-top:2px">${d[0]}</b><div style="flex:1"><b style="font-size:14px">${d[1]}</b><div style="font-size:12px;color:#374151;line-height:1.4">${d[2]}</div></div><button data-act="dose" data-v="${i}" aria-pressed="${on}" aria-label="${on ? 'Mark as not taken' : 'Mark as taken'}" style="width:44px;height:44px;border-radius:22px;flex:none;display:grid;place-items:center;border:1.5px solid ${on ? 'var(--ok)' : '#D5DCE6'};background:${on ? 'var(--ok)' : '#fff'}">${ic(I.check, on ? '#fff' : '#C3CBD6', 18, 3)}</button></div>`; }).join('')}
  <span class="h2" style="padding-top:4px">Coming up</span>
  ${NX.map(x => `<div class="card" style="padding:12px 14px;display:flex;flex-direction:column;gap:6px"><div style="display:flex;justify-content:space-between;gap:8px"><b style="font-size:14px">${x[0]}</b><span style="font-size:12px;font-weight:600;color:#7A4B00;white-space:nowrap">${x[1]}</span></div><span class="sub" style="line-height:1.4">${x[2]}</span><button data-act="go" data-v="${x[4]}" style="align-self:flex-start;min-height:36px;border:0;background:transparent;padding:0;font-size:13px;font-weight:700;color:var(--p)">${x[3]}</button></div>`).join('')}
  </div></div>`;
};
