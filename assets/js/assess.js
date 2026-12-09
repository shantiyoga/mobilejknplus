/* MyJKN+ · scripted symptom pre-assessment */


const treeOf = t => /chest|heart|dada|jantung/i.test(t) ? 'cardiac' : /cough|breath|phlegm|batuk|sesak|dahak/i.test(t) ? 'resp' : 'general';

const lab = (list, id) => (list.find(x => x[0] === id) || [, ''])[1];
const yes = id => (S.ck.fu[id] || {}).yn === 'yes';
const picked = id => { const f = S.ck.fu[id] || {}, t = TREES[treeOf(S.ck.text)].find(x => x.id === id); return t ? t.opts.filter(o => f.opts && f.opts[o[0]]).map(o => o[1]).concat(f.other ? [f.other] : []) : []; };

function assess() {
  const c = S.ck, tr = treeOf(c.text), shortDur = ['lt1h', '1to6h', '6to24h'].includes(c.dur), longDur = ['2to4w', '1to3m', 'gt3m'].includes(c.dur);
  const why = [];
  why.push(`${esc(c.text.trim() || 'Your complaint')}`);
  if (c.dur) why.push(`For ${lab(DUR, c.dur).toLowerCase()}, ${lab(PAT, c.pat).toLowerCase() || 'pattern not given'}`);
  const oth = OTHER.filter(o => c.other[o[0]] && o[0] !== 'none').map(o => o[1].toLowerCase());
  if (c.otherText.trim()) oth.push(esc(c.otherText.trim()));
  if (oth.length) why.push('Also: ' + oth.join(', '));
  if (tr === 'cardiac') {
    const f = c.fu, risks = picked('risk').filter(r => r !== 'None of these');
    let score = (shortDur ? 1 : 0) + (yes('radiate') ? 1 : 0) + ((f.ptype || {}).choice === 'pressure' ? 1 : 0) + (yes('assoc') ? 1 : 0) + (risks.length ? 1 : 0) + (c.pat === 'worse' ? 1 : 0);
    if (yes('radiate')) why.push('Pain spreads to: ' + picked('radiate').join(', ').toLowerCase());
    if ((f.ptype || {}).choice) why.push('Pain feels like: ' + lab(TREES.cardiac[1].opts, f.ptype.choice).toLowerCase());
    if (yes('assoc')) why.push('With: ' + picked('assoc').join(', ').toLowerCase());
    if (risks.length) why.push('Risk factors: ' + risks.join(', ').toLowerCase());
    if (score >= 2) return { level: 'er', title: 'Possible heart attack', sci: 'Acute coronary syndrome', why, similar: [['Unstable angina', 2, 'Reduced blood flow to the heart; also needs the ER.'], ['Pericarditis', 1, 'Inflamed lining around the heart; pain often sharper when lying down.'], ['Acid reflux (GERD)', 1, 'Burning pain after meals; only considered once the heart is ruled out.']] };
    return { level: 'urgent', title: 'Chest pain to check today', sci: 'Possible acid reflux or muscle pain', why, similar: [['Acid reflux (GERD)', 2, 'Burning pain, worse after eating or lying down.'], ['Chest wall muscle pain', 2, 'Hurts when pressing the chest or moving.'], ['Angina', 1, 'Heart-related pain during activity; the doctor will check.']] };
  }
  if (tr === 'resp') {
    const tb = longDur && (yes('tbs') || picked('phlegm').includes('Streaked with blood'));
    if (yes('phlegm')) why.push('Phlegm: ' + picked('phlegm').join(', ').toLowerCase());
    if (yes('tbs')) why.push('Also noticed: ' + picked('tbs').join(', ').toLowerCase());
    if (yes('contact')) why.push('Someone at home has had TB or a long cough');
    if (yes('sob')) why.push('Short of breath: ' + picked('sob').join(', ').toLowerCase());
    if (picked('sob').includes('Even at rest')) return { level: 'er', title: 'Breathing difficulty at rest', sci: 'Needs urgent assessment', why, similar: [['Pneumonia', 2, 'Lung infection with fever and fast breathing.'], ['Severe asthma attack', 2, 'Airways narrow; inhaler may not help.'], ['Pulmonary TB', 1, 'Long cough with night sweats or weight loss.']] };
    if (tb) return { level: 'ref', cond: 'tb', title: 'Possible pulmonary TB', sci: 'Tuberculosis (needs a sputum test to confirm)', why, similar: [['Bronchitis', 2, 'Long cough with phlegm after a cold.', 'bronk'], ['Asthma', 1, 'Cough that returns at night or in cold air.', 'asthma'], ['Pneumonia', 1, 'Lung infection, usually with fever.', 'pneu']] };
    return { level: 'ref', cond: 'bronk', title: 'Possible bronchitis', sci: 'Inflamed airways', why, similar: [['Asthma', 2, 'Cough that returns at night or in cold air.', 'asthma'], ['Flu or respiratory infection', 2, 'Usually clears within a week or two.', 'flu'], ['Pulmonary TB', 1, 'Worth testing if the cough passes 2 weeks.', 'tb']] };
  }
  if (yes('fever')) why.push('Fever: ' + picked('fever').join(', '));
  return { level: 'clinic', cond: 'flu', title: 'Likely a common infection', sci: 'Flu or respiratory infection', why, similar: [['Dengue fever', 1, 'High sudden fever; check platelets on day 3.'], ['Typhoid', 1, 'Fever that rises slowly, often with stomach pain.']] };
}
