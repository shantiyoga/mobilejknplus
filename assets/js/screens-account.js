/* MyJKN+ · screens: services, notifications, profile, records, membership, help */


V.services = () => {
  const q = (S.svcQ || '').toLowerCase().trim();
  const groups = SVC.map(g => [g[0], g[1].filter(x => !q || x[0].toLowerCase().includes(q))]).filter(g => g[1].length);
  return `<div class="scr">${topBar('All services', 'Everything in one place')}<div class="bd">
  <label style="display:flex;align-items:center;gap:10px;height:48px;padding:0 14px;border-radius:14px;border:1px solid #D5DCE6;background:#fff">${ic('M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4', '#4B5563', 20, 2)}<input id="svcq" data-k="svcq" value="${esc(S.svcQ || '')}" placeholder="Search services" aria-label="Search services" style="flex:1;border:0;outline:0;font:16px 'Plus Jakarta Sans',sans-serif;background:transparent;color:#111827"></label>
  ${groups.length ? groups.map(g => `<div style="display:flex;flex-direction:column;gap:10px"><span class="h2">${g[0]}</span><div class="card" style="padding:16px 8px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px 4px">${g[1].map((x, i) => `<button data-act="go" data-v="${x[1]}" style="border:0;background:transparent;display:flex;flex-direction:column;align-items:center;gap:8px;padding:0"><span style="width:50px;height:50px;border-radius:16px;background:${i % 2 ? 'var(--ok-soft)' : 'var(--p-soft)'};display:grid;place-items:center">${ic(x[2], i % 2 ? 'var(--ok)' : 'var(--p)', 24, 2)}</span><span style="font-size:12px;font-weight:600;line-height:1.3;text-align:center">${x[0]}</span></button>`).join('')}</div></div>`).join('') : `<div class="card mut" style="text-align:center">No service matches "${esc(q)}".</div>`}
  </div>${nav('services')}</div>`;
};

V.notifs = () => `<div class="scr">${topBar('Notifications', 'Updates about your care')}<div class="bd" style="gap:10px">
  ${NOTIFS().map(n => `<button class="lrow" data-act="go" data-v="${n[2]}" style="align-items:flex-start;${n[4] ? 'background:var(--b-soft);border-color:var(--on-p-2)' : ''}"><span style="width:10px;height:10px;border-radius:5px;margin-top:6px;flex:none;background:${n[4] ? 'var(--p)' : 'transparent'}"></span><span style="flex:1"><span style="display:flex;justify-content:space-between;gap:8px"><b style="font-size:14px">${n[0]}</b><span class="sub" style="white-space:nowrap">${n[3]}</span></span><span style="display:block;font-size:13px;color:#374151;line-height:1.45;margin-top:2px">${n[1]}</span></span></button>`).join('')}
  <span class="mut" style="font-size:12px;text-align:center">WhatsApp updates show only time, place and stage, never your diagnosis or medicines.</span>
  </div>${nav('notifs')}</div>`;

V.profile = () => {
  const p = S.pref;
  return `<div class="scr">${topBar('Profile', '')}<div class="bd">
  <div style="display:flex;align-items:center;gap:14px"><span style="width:56px;height:56px;border-radius:28px;background:#fff;border:1px solid #D5DCE6;color:var(--p);font-weight:800;font-size:18px;display:grid;place-items:center;flex:none">RK</span><div><b style="font-size:18px">RINA KUSUMA</b><div class="sub">JKN 0001 2345 6789 0 · Active, class 2</div></div></div>
  <button data-act="go" data-v="member" style="display:flex;align-items:center;gap:12px;padding:16px;border:0;border-radius:18px;background:linear-gradient(100deg,var(--p),#3D6FDB 55%,#4CAF50);color:#fff;text-align:left"><span style="flex:1"><b style="font-size:16px;display:block">My JKN membership</b><span style="font-size:13px;color:var(--on-p)">3 family members · Faskes 1 Puskesmas Sukamaju</span></span>${ic('M5 12h14M13 6l6 6-6 6', '#fff', 22, 2)}</button>
  <span class="h2">Account</span>
  <div class="card" style="padding:4px 12px">${row(I2.card, 'Member info', 'Card, status and Faskes 1', 'member')}${row(I2.fam, 'Family', '3 members', 'family')}${row(I2.wallet, 'Contributions', 'Rp300,000 due by 10 Dec', 'dues')}${row(I2.heart, 'Health record', 'Conditions, readings, medicines', 'health')}${row(I2.swap, 'Change Faskes 1', 'Current: Puskesmas Sukamaju', 'faskes')}</div>
  <span class="h2">Preferences</span>
  <div class="card" style="padding:14px;display:flex;flex-direction:column;gap:12px">
    <div style="display:flex;justify-content:space-between;align-items:center"><span><b style="font-size:14px;display:block">Language</b><span class="sub">The app is shown in English</span></span><span class="lang" style="margin:0;font-size:12px">${ic(I.globe, '#4B5563', 13, 2)}EN</span></div>
    <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px"><button class="chip on" aria-pressed="true">English (EN)</button><button class="chip" disabled style="opacity:.6;cursor:not-allowed">Bahasa Indonesia · soon</button></div>
    <div style="height:1px;background:#EEF1F6"></div>
    ${[['wa', 'WhatsApp queue updates', 'Time, place and stage only'], ['rem', 'Medicine reminders', 'Push notification at each dose time'], ['share', 'Share my symptom check with my doctor', 'So you don\'t repeat yourself'], ['research', 'Use my anonymised data to improve services', 'No name, NIK or diagnosis leaves the system'], ['bio', 'Log in with fingerprint or face', 'On this phone only']].map(x => `<div style="display:flex;justify-content:space-between;align-items:center;gap:12px"><span><b style="font-size:14px;display:block">${x[1]}</b><span class="sub">${x[2]}</span></span>${sw(p[x[0]], 'pref', x[0], x[1])}</div>`).join('')}
  </div>
  <span class="h2">Support</span>
  <div class="card" style="padding:4px 12px">${row(I2.help, 'Help and FAQ', 'Referrals, ER, bookings', 'help')}${row(I2.lock, 'Privacy and your data', 'How your health data is protected', 'privacy')}</div>
  <button class="btn o" data-act="toast" data-v="Demo: you would be logged out here.">Log out</button>
  <span class="sub" style="text-align:center;font-size:11px">MyJKN+ · team concept prototype · v0.9</span>
  </div>${nav('profile')}</div>`;
};

V.history = () => `<div class="scr">${topBar('Visit history', 'Summaries written from your doctor\'s notes')}<div class="bd" style="gap:10px">
  ${Object.entries(VISITS).map(([id, v]) => `<button class="lrow" data-act="visit" data-v="${id}" style="align-items:flex-start"><span class="kic" style="width:40px;height:40px;background:${v.kind === 'Faskes 1' ? 'var(--ok-soft)' : 'var(--p-soft)'}">${ic(v.kind === 'Faskes 1' ? I.home : I2.ref, v.kind === 'Faskes 1' ? 'var(--ok)' : 'var(--p)', 20, 2)}</span><span style="flex:1"><span class="sub" style="font-weight:600">${v.date} · ${v.kind}</span><b style="display:block;font-size:14px">${v.place}</b><span style="font-size:13px;color:#374151">${v.dx}</span></span>${ic('M9 6l6 6-6 6', '#9AA3B2', 18, 2)}</button>`).join('')}
  </div></div>`;

V.visit = () => {
  const v = VISITS[S.visit || 'v2'];
  const list = (a, d) => a.length ? a.map(t => `<div class="row" style="font-size:13px">${ic(d, 'var(--p)', 16, 2.2)}<span>${t}</span></div>`).join('') : `<span class="sub">None</span>`;
  return `<div class="scr">${topBar('Visit summary', v.date + ' · ' + v.place)}<div class="bd">
  <div class="card" style="display:flex;flex-direction:column;gap:6px"><span class="sub" style="font-weight:600">${v.kind} · ${v.doctor}</span><span style="font-size:13px;color:#374151">Reason: ${v.reason}</span><div style="background:var(--b-soft);border-radius:12px;padding:10px 12px;margin-top:4px"><span class="sub" style="font-weight:700;color:var(--p-ink)">Doctor's diagnosis</span><b style="display:block;font-size:16px">${v.dx}</b><span class="sub">ICD-10 ${v.code}</span></div></div>
  <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px">${v.vit.map(x => `<div class="card" style="padding:10px 12px"><span class="sub">${x[0]}</span><b style="display:block;font-size:15px">${x[1]}</b></div>`).join('')}</div>
  <div class="card" style="display:flex;flex-direction:column;gap:6px"><span class="h2">What the doctor said</span><span style="font-size:14px;line-height:1.55;color:#374151">${v.notes}</span><span class="ai" style="margin-top:4px">${ic(I.spark, 'var(--p-ink)', 13, 2)}Plain-language summary, approved by ${v.doctor.split(',')[0]}</span></div>
  <div class="card" style="display:flex;flex-direction:column;gap:8px"><span class="h2">Medicines</span>${list(v.meds, I.pill)}<span class="h2" style="margin-top:6px">Tests</span>${list(v.tests, I2.lab)}${v.tests.length ? `<button class="btn o sm" data-act="go" data-v="labs" style="align-self:flex-start">See lab results</button>` : ''}</div>
  <div style="background:#FFF4D6;border-radius:14px;padding:12px 14px"><b style="font-size:13px;color:#7A4B00">Next step</b><div style="font-size:13px;color:#4A3000">${v.next}</div></div>
  <div class="card" style="display:flex;justify-content:space-between;align-items:center;gap:10px"><span><b style="font-size:14px;display:block">You paid Rp0</b><span class="sub">${v.claim === 'paid' ? 'Hospital claim paid by BPJS' : 'Covered by Faskes 1 capitation'}</span></span><button class="btn o sm" data-act="go" data-v="claims">Bill details</button></div>
  </div></div>`;
};

V.labs = () => `<div class="scr">${topBar('Lab results', '18 Nov 2026 · RS Mitra Sehat lab')}<div class="bd" style="gap:10px">
  <div class="row" style="font-size:13px;background:var(--b-soft);border-radius:12px;padding:10px 12px">${ic(I.info, 'var(--p-ink)', 18, 2.2)}<span>Each result comes with a plain explanation, reviewed by dr. Andi Pratama. Ask your doctor about anything unclear.</span></div>
  ${LABS.map(l => { const c = l[4] === 'ok' ? ['var(--ok-soft)', 'var(--ok-ink)', 'Normal'] : l[4] === 'low' ? ['#FFF4D6', '#7A4B00', 'Low'] : ['#FDECEC', '#B42318', 'High']; return `<div class="card" style="padding:14px;display:flex;flex-direction:column;gap:6px"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b style="font-size:14px">${l[0]}</b><span class="badge" style="background:${c[0]};color:${c[1]}">${c[2]}</span></div><div style="display:flex;align-items:baseline;gap:6px"><b style="font-size:22px;color:${c[1]}">${l[1]}</b><span class="sub">${l[2]} · normal ${l[3]}</span></div><span style="font-size:13px;color:#374151;line-height:1.45">${l[5]}</span></div>`; }).join('')}
  </div></div>`;

V.claims = () => {
  const tl = [['Visit', '18 Nov'], ['Claim sent', '20 Nov'], ['Verified', '27 Nov'], ['Paid', '2 Dec']];
  return `<div class="scr">${topBar('Bills and claims', 'What your visits cost, and who paid')}<div class="bd">
  <div style="background:linear-gradient(110deg,#4CAF50,#3D6FDB 55%);color:#fff;border-radius:18px;padding:16px"><span style="font-size:12px;font-weight:700;opacity:.85">YOU PAID THIS YEAR</span><b style="display:block;font-size:30px">Rp0</b><span style="font-size:13px;color:var(--on-p)">3 visits since November, all covered by JKN</span></div>
  <div class="card" style="display:flex;flex-direction:column;gap:10px"><div style="display:flex;justify-content:space-between;gap:8px"><span><b style="font-size:14px;display:block">RS Mitra Sehat · 18 Nov</b><span class="sub">Internal medicine, outpatient</span></span><span class="badge" style="background:var(--ok-soft);color:var(--ok-ink);align-self:flex-start">Paid</span></div>
  <div style="display:flex;align-items:center;gap:4px">${tl.map((t, i) => `<span style="flex:none;display:flex;flex-direction:column;align-items:center;gap:4px;width:62px"><span style="width:22px;height:22px;border-radius:11px;background:var(--ok);display:grid;place-items:center">${ic(I.check, '#fff', 12, 3)}</span><span style="font-size:11px;font-weight:700;text-align:center">${t[0]}</span><span class="sub" style="font-size:11px">${t[1]}</span></span>${i < 3 ? '<span style="flex:1;height:2px;background:var(--ok);margin-top:-34px"></span>' : ''}`).join('')}</div>
  ${[['Specialist consultation', 'Covered'], ['Blood tests (2)', 'Covered'], ['Medicine (2 items)', 'Covered'], ['Your share', 'Rp0']].map(x => `<div style="display:flex;justify-content:space-between;font-size:13px;border-top:1px solid #EEF1F6;padding-top:8px"><span>${x[0]}</span><b>${x[1]}</b></div>`).join('')}
  <span class="ai">${ic(I.spark, 'var(--p-ink)', 13, 2)}All documents complete on first try</span></div>
  <div class="card" style="display:flex;justify-content:space-between;gap:8px"><span><b style="font-size:14px;display:block">Puskesmas Sukamaju · 2 Dec</b><span class="sub">Faskes 1 visits are paid through capitation, so no claim is needed</span></span><span class="badge" style="background:var(--p-soft);color:var(--p-ink);align-self:flex-start">Rp0</span></div>
  <span class="mut" style="font-size:12px">Asked to pay for something you think JKN covers? Report it in Help.</span>
  </div></div>`;
};

V.member = () => `<div class="scr">${topBar('Member info', 'Your JKN card')}<div class="bd">
  <div style="border-radius:20px;padding:18px;color:#fff;background:linear-gradient(120deg,var(--p),#3D6FDB 50%,#4CAF50);display:flex;flex-direction:column;gap:14px"><div style="display:flex;justify-content:space-between"><span style="font-size:13px;font-weight:700">JKN card · digital</span><span class="badge" style="background:rgba(255,255,255,.22);color:#fff">Active</span></div><div><span style="font-size:12px;opacity:.85">Card number</span><b style="display:block;font-size:21px;letter-spacing:.06em">0001 2345 6789 0</b></div><div style="display:flex;justify-content:space-between;font-size:12px"><span><span style="opacity:.85;display:block">Name</span><b>RINA KUSUMA</b></span><span><span style="opacity:.85;display:block">Class</span><b>2</b></span><span><span style="opacity:.85;display:block">Born</span><b>14 Apr 1988</b></span></div></div>
  <div class="card" style="padding:6px 14px">${[['NIK', '3273 •••• •••• 0042'], ['Segment', 'Self-paying worker (PBPU)'], ['Faskes 1', 'Puskesmas Sukamaju'], ['Member since', 'March 2016'], ['Phone', '0812 •••• 4471'], ['Email', 'rina•••@mail.com']].map(x => `<div style="display:flex;justify-content:space-between;gap:10px;padding:10px 0;border-bottom:1px solid #EEF1F6;font-size:13px"><span class="sub" style="font-size:13px">${x[0]}</span><b style="text-align:right">${x[1]}</b></div>`).join('')}</div>
  <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px"><button class="btn o" data-act="go" data-v="pass" style="height:46px">Show QR</button><button class="btn o" data-act="toast" data-v="Demo: data change request opens here." style="height:46px">Update data</button></div>
  </div></div>`;

V.family = () => `<div class="scr">${topBar('Family', 'Members on your family card')}<div class="bd" style="gap:10px">
  ${FAMILY.map((f, i) => `<div class="card" style="display:flex;align-items:center;gap:12px;padding:14px"><span style="width:44px;height:44px;border-radius:22px;background:${i ? 'var(--ok-soft)' : 'var(--p-soft)'};color:${i ? 'var(--ok-ink)' : 'var(--p-ink)'};font-weight:800;display:grid;place-items:center;flex:none">${f[0].split(' ').map(w => w[0]).join('')}</span><span style="flex:1"><b style="font-size:14px;display:block">${f[0]}</b><span class="sub">${f[1]} · ${f[2]}</span></span><span class="badge" style="background:var(--ok-soft);color:var(--ok-ink)">Active</span></div>`).join('')}
  <div class="row" style="font-size:13px;background:var(--b-soft);border-radius:12px;padding:10px 12px">${ic(I.info, 'var(--p-ink)', 18, 2.2)}<span>You can book visits and see queues for family members. Their health details stay private to them unless they are under 18.</span></div>
  <button class="btn o" data-act="toast" data-v="Demo: adding a family member opens here.">Add family member</button>
  </div></div>`;

V.dues = () => {
  const hist = [['December 2026', 'Due 10 Dec', 0], ['November 2026', 'Paid 8 Nov · auto-debit', 1], ['October 2026', 'Paid 7 Oct · auto-debit', 1], ['September 2026', 'Paid 9 Sep · e-wallet', 1]];
  return `<div class="scr">${topBar('Contributions', 'Monthly JKN payments')}<div class="bd">
  <div class="card" style="display:flex;flex-direction:column;gap:10px"><span class="sub" style="font-weight:600">December 2026 · 3 members · class 2</span><b style="font-size:28px">Rp300,000</b><span class="sub">Sample amount · due 10 Dec 2026</span><button class="btn" data-act="toast" data-v="Demo: payment continues in your bank or e-wallet app.">Pay now</button></div>
  <div class="card" style="display:flex;justify-content:space-between;align-items:center;gap:12px"><span><b style="font-size:14px;display:block">Auto-debit</b><span class="sub">Pay automatically on the 5th</span></span>${sw(S.autodebit, 'autodebit', '1', 'Auto-debit')}</div>
  <span class="h2">History</span>
  <div class="card" style="padding:4px 14px">${hist.map(h => `<div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid #EEF1F6"><span><b style="font-size:14px;display:block">${h[0]}</b><span class="sub">${h[1]}</span></span><span class="badge" style="background:${h[2] ? 'var(--ok-soft)' : '#FFF4D6'};color:${h[2] ? 'var(--ok-ink)' : '#7A4B00'}">${h[2] ? 'Paid' : 'Due'}</span></div>`).join('')}</div>
  <div class="row" style="font-size:13px;background:#FFF4D6;border-radius:12px;padding:10px 12px;color:#4A3000">${ic(I.info, '#7A4B00', 18, 2.2)}<span>If a payment is missed, membership becomes inactive. A staged payment plan can help you catch up.</span></div>
  </div></div>`;
};

V.faskes = () => {
  const O = [['Puskesmas Sukamaju', '1.4 km · Mon–Sat 07:30–14:00', 'Current'], ['Klinik Pratama Sehat Bersama', '0.9 km · Mon–Sat 08:00–21:00', 'Evening hours'], ['dr. Lina Marlina (family doctor)', '2.1 km · Mon–Fri 17:00–21:00', 'After work']];
  const sel = S.fk || 0;
  return `<div class="scr">${topBar('Change Faskes 1', 'Your primary clinic')}<div class="bd" style="gap:10px">
  <div class="row" style="font-size:13px;background:var(--b-soft);border-radius:12px;padding:10px 12px">${ic(I.info, 'var(--p-ink)', 18, 2.2)}<span>You can change once every 3 months. The new Faskes 1 is active from the 1st of next month.</span></div>
  ${O.map((o, i) => `<button class="sel${sel === i ? ' on' : ''}" data-act="fk" data-v="${i}"><span style="display:flex;justify-content:space-between;gap:8px;width:100%"><b style="font-size:14px">${o[0]}</b><span class="badge" style="background:${i ? '#EEF1F6' : 'var(--p-soft)'};color:${i ? '#4B5563' : 'var(--p-ink)'}">${o[2]}</span></span><span class="sub">${o[1]}</span></button>`).join('')}
  </div><div class="foot"><button class="btn" data-act="toast" data-v="${sel ? 'Demo: request sent. Active from 1 Jan 2027.' : 'This is already your Faskes 1.'}">${sel ? 'Change to this Faskes 1' : 'Choose a new Faskes 1'}</button></div></div>`;
};

V.health = () => {
  const bp = [[142, 'Jul'], [140, 'Aug'], [136, 'Sep'], [128, 'Nov'], [132, '18 Nov'], [138, '2 Dec']];
  return `<div class="scr">${topBar('Health record', 'From your visits at JKN facilities')}<div class="bd">
  <div class="card" style="display:flex;flex-direction:column;gap:8px"><span class="h2">Conditions</span>${[['High blood pressure', 'Since 2023 · controlled'], ['Iron-deficiency anaemia', 'Since Nov 2026 · on treatment']].map(c => `<div style="display:flex;justify-content:space-between;gap:8px;font-size:13px"><b>${c[0]}</b><span class="sub">${c[1]}</span></div>`).join('')}<span class="h2" style="margin-top:6px">Allergies</span><span class="sub" style="font-size:13px">None recorded</span></div>
  <div class="card" style="display:flex;flex-direction:column;gap:10px"><div style="display:flex;justify-content:space-between"><span class="h2">Blood pressure (top number)</span><span class="sub">target below 140</span></div>
  <div style="display:flex;align-items:flex-end;gap:8px;height:130px;border-bottom:1px solid #E3E8F0;position:relative"><span style="position:absolute;left:0;right:0;bottom:${(140 - 100) / 50 * 100}%;border-top:1.5px dashed #E5484D"></span>${bp.map(b => `<span style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;gap:4px"><b style="font-size:11px">${b[0]}</b><span style="width:100%;max-width:30px;border-radius:6px 6px 0 0;height:${(b[0] - 100) / 50 * 100}%;background:${b[0] >= 140 ? '#E5484D' : 'var(--p)'}"></span></span>`).join('')}</div>
  <div style="display:flex;gap:8px">${bp.map(b => `<span class="sub" style="flex:1;text-align:center;font-size:11px">${b[1]}</span>`).join('')}</div>
  <span style="font-size:13px;color:#374151">Down from 142 in July. Keep going with your morning amlodipine.</span></div>
  ${row(I.pill, 'Current medicines', 'Amlodipine, iron tablets, omeprazole', 'meds')}
  ${row(I2.hist, 'Visit history', '3 visits since November', 'history')}
  </div></div>`;
};

V.help = () => {
  const F = [['Do I need a referral for the ER?', 'No. In an emergency go straight to any ER or call 119. JKN covers emergency care without a referral.'], ['Why must I visit my Faskes 1 first?', 'Your Faskes 1 handles most problems. If you need a specialist, the doctor there issues a referral, which you then use to book a hospital in this app.'], ['How long is a referral valid?', '90 days from the day it is issued, for the specialist named on it.'], ['What if I miss my booked time?', 'Your place moves to the next free time that day if there is one. Otherwise rebook in the app.'], ['Who sees my symptom check answers?', 'Only the doctors treating you. WhatsApp messages never include your diagnosis or medicines.'], ['Is the symptom check a diagnosis?', 'No. It is an early estimate to help you go to the right place. The doctor makes the diagnosis.']];
  return `<div class="scr">${topBar('Help and FAQ', 'Answers to common questions')}<div class="bd" style="gap:10px">
  ${F.map((f, i) => `<details class="card" style="padding:0" ${i === 0 ? 'open' : ''}><summary style="padding:14px 16px;font-size:14px;font-weight:700;cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:8px">${f[0]}${ic('M6 9l6 6 6-6', '#6B7280', 18, 2)}</summary><div style="padding:0 16px 14px;font-size:13px;line-height:1.5;color:#374151">${f[1]}</div></details>`).join('')}
  <div class="card" style="display:flex;flex-direction:column;gap:8px"><b style="font-size:14px">Still need help?</b><span class="sub" style="font-size:13px">BPJS Kesehatan Care Center: <b style="color:#111827">165</b></span><button class="btn o sm" data-act="toast" data-v="Demo: a complaint form opens here." style="align-self:flex-start">Report a problem</button></div>
  </div></div>`;
};

V.privacy = () => `<div class="scr">${topBar('Privacy and your data', 'How your health data is protected')}<div class="bd">
  ${[['Timing data', 'A code instead of your name, plus timestamps. Used to predict waiting times.', 'var(--p-soft)', 'var(--p-ink)'], ['Admin documents', 'Referral, SEP and membership. Stay in BPJS and hospital systems.', '#EEF1F6', '#4B5563'], ['Clinical data', 'Notes, diagnoses and lab results. Processed only inside the hospital.', '#111827', '#fff']].map((t, i) => `<div style="border-radius:16px;padding:14px 16px;background:${t[2]};color:${t[3]}"><span style="font-size:12px;font-weight:700;opacity:.8">Level ${i + 1}</span><b style="display:block;font-size:15px">${t[0]}</b><span style="font-size:13px;line-height:1.45;opacity:.9">${t[1]}</span></div>`).join('')}
  <div class="card" style="font-size:13px;line-height:1.5;color:#374151">Your data is handled under Indonesia's Personal Data Protection Law (UU 27/2022) and medical record rules (Permenkes 24/2022). You can change what you share in Profile at any time.</div>
  </div></div>`;
