// ---------- Protocol maths (pure functions, no DOM) ----------

const GOAL_TINT = {
  restore: '#c1ddf7', weight: '#ff8787', glow: '#ffc3d6', energy: '#ff7848',
  growth: '#92e8a6', edge: '#febffc', vitality: '#f0ea6a', sleep: '#d0b3ff', custom: '#cfd2d7'
};

const FREQS = [
  { v: '1',   label: 'Once weekly',      short: '1× week',   n: 1,   days: [0] },
  { v: '2',   label: 'Twice weekly',     short: '2× week',   n: 2,   days: [0, 3] },
  { v: '3',   label: '3× per week',      short: '3× week',   n: 3,   days: [0, 2, 4] },
  { v: '3.5', label: 'Every other day',  short: 'every 2nd day', n: 3.5, days: [0, 2, 4, 6] },
  { v: '5',   label: '5 days on, 2 off', short: '5× week',   n: 5,   days: [0, 1, 2, 3, 4] },
  { v: '7',   label: 'Daily',            short: 'daily',     n: 7,   days: [0, 1, 2, 3, 4, 5, 6] },
  { v: '14',  label: 'Twice daily',      short: '2× day',    n: 14,  days: [0, 1, 2, 3, 4, 5, 6], perDay: 2 },
  { v: '28',  label: '4 times daily',    short: '4× day',    n: 28,  days: [0, 1, 2, 3, 4, 5, 6], perDay: 4 }
];
// The doses of a day, by how many there are: what each one is called in the trackers.
const SLOT_NAMES = { 2: ['Morning', 'Evening'], 3: ['Morning', 'Afternoon', 'Evening'], 4: ['Morning', 'Midday', 'Afternoon', 'Evening'] };
const slotName = (per, n) => (SLOT_NAMES[per] || [])[n] || 'Dose ' + (n + 1);
const FREQ = Object.fromEntries(FREQS.map(f => [f.v, f]));

const WHENS = [
  ['am', 'Morning, fasted'],
  ['ampm', 'Morning and before bed'],
  ['pre', 'Pre-workout'],
  ['pm', 'Evening, before sleep'],
  ['weekly', 'Weekly injections'],
  ['any', 'Any time, kept consistent']
];
const WHEN_LABEL = Object.fromEntries(WHENS);

const SITES = ['SubQ · abdomen', 'SubQ · outer thigh', 'SubQ · near the injury', 'IM · deltoid', 'IM · outer thigh'];

const ORAL_IDS = ['slu', 'bpcarg', 'enclo'];

// A compound added by hand is a vial to mix, or capsules or tablets to swallow (model.form: '', 'caps', 'tabs').
const ORAL_WORD = { caps: 'capsule', tabs: 'tablet' };
const oralWord = m => (m && ORAL_WORD[m.form]) || null;
const capFirst = s => String(s).replace(/^./, c => c.toUpperCase());
// "2 capsules", "1 tablet", "½ tablet", "1½ tablets"
function countText(n, word) {
  if (!(n > 0)) return '—';
  const whole = Math.floor(n + 1e-9), half = Math.abs(n - whole - 0.5) < 1e-9;
  return (half ? (whole || '') + '½' : trimNum(n, 2)) + ' ' + word + (n > 1 + 1e-9 ? 's' : '');
}

function num(s) {
  if (s === null || s === undefined) return null;
  let t = String(s).replace(/\s/g, '');
  // A comma is a thousands separator in 1,000 but the decimal point on a phone set to a European region (0,25).
  // Dropping it blindly would read 0,25 as 25: a hundred times the dose.
  if (t.indexOf(',') > -1) {
    if (t.indexOf('.') > -1) t = t.lastIndexOf(',') > t.lastIndexOf('.') ? t.replace(/\./g, '').replace(',', '.') : t.replace(/,/g, '');
    else if (/^-?[1-9]\d{0,2}(,\d{3})+(?!\d)/.test(t)) t = t.replace(/,/g, '');
    else if (t.split(',').length === 2) t = t.replace(',', '.');
    else return null;
  }
  const v = parseFloat(t);
  return isFinite(v) ? v : null;
}

function trimNum(v, dp) {
  return String(parseFloat(v.toFixed(dp)));
}

// Display an amount: mg below 0.1 shows as mcg; IU as whole numbers.
function fmtAmt(v, u) {
  if (v === null || v === undefined || !isFinite(v)) return '—';
  if (u === 'iu') return Math.round(v).toLocaleString('en-AU') + 'IU';
  if (v > 0 && v < 0.1) return trimNum(v * 1000, 1) + 'mcg';
  return trimNum(v, v >= 100 ? 1 : v >= 10 ? 2 : 3) + 'mg';   // 0.125mg, 13.65mg, 83.33mg, 166.7mg
}
// Capsule strengths can be entered in mcg; those stay in mcg until they reach a full milligram.
function fmtDose(v, u) {
  if (u !== 'mcg') return fmtAmt(v, u);
  if (v === null || v === undefined || !isFinite(v)) return '—';
  return v >= 1000 ? trimNum(v / 1000, 3) + 'mg' : trimNum(v, 1) + 'mcg';
}

function drawText(units) {
  if (units === null || !isFinite(units)) return '—';
  const shown = fmtUnits(units);
  return shown + (shown === '1' ? ' unit · ' : ' units · ') + fmtMl(parseFloat(shown) / 100) + 'ml';
}

function parseWeekRange(label) {
  const s = String(label);
  let m = s.match(/(\d+)\s*[–-]\s*(\d+)/);
  if (m) return [parseInt(m[1], 10), parseInt(m[2], 10)];
  m = s.match(/(\d+)\s*\+/);
  if (m) return [parseInt(m[1], 10), Infinity];
  m = s.match(/^\s*(\d+)\s*$/);
  if (m) return [parseInt(m[1], 10), parseInt(m[1], 10)];
  return null;
}

// Which table row applies in a given week (1-based)?
function rowIndexForWeek(rows, wk) {
  let lastBefore = -1, anyParsed = false;
  for (let i = 0; i < rows.length; i++) {
    const r = parseWeekRange(rows[i][0]);
    if (!r) continue;
    anyParsed = true;
    if (wk >= r[0] && wk <= r[1]) return i;
    if (r[1] < wk) lastBefore = i;
  }
  if (!anyParsed) return 0;
  return Math.min(lastBefore + 1, rows.length - 1);
}

// ---------- Listed compound helpers ----------

function specOf(p, k) {
  const s = p.specs.find(x => x[0] === k);
  return s ? s[1] : '';
}

function isOral(p) { return ORAL_IDS.indexOf(p.id) > -1 || !!specOf(p, 'Form'); }

function vialStrength(p, idx) {
  const txt = p.sizes ? p.sizes[Math.min(idx, p.sizes.length - 1)] : (specOf(p, 'Vial') || '');
  const a = parseAmounts(txt);
  return a ? { v: a.vals[0], u: a.u } : null;
}

function listedWater(p, bac) {
  if (bacEligible(p.specs)) return bac || BAC_BASE;
  const m = specOf(p, 'Reconstitution').match(/([\d.]+)ml/);
  return m ? parseFloat(m[1]) : null;
}

function concText(vial, water) {
  if (!vial || !water) return '';
  const perMl = vial.v / water;
  const per10 = perMl / 10;
  return fmtAmt(perMl, vial.u) + ' per ml · 10 units = ' + fmtAmt(per10, vial.u);
}

function freqForCount(n) {
  const best = FREQS.reduce((a, f) => Math.abs(f.n - n) < Math.abs(a.n - n) ? f : a, FREQS[0]);
  return best.v;
}

// Best-effort conversion of a listed table into weekly-dose steps (used to prefill
// "my own titration" and to estimate how long a vial lasts).
function listedSteps(p, idx) {
  const t = p.tables[Math.min(idx, p.tables.length - 1)];
  const sch = SCHEDULE_MAP[p.id] || ['am', '', [0, 1, 2, 3, 4, 5, 6]];
  const baseN = sch[0] === 'ampm' ? 14 : sch[2].length;
  const weeklyCol = t.headers.findIndex(h => /weekly dose/i.test(h));
  const steps = [];
  t.rows.forEach(r => {
    let n = baseN, weekly = null, unit = 'mg';
    const joined = r.join(' | ');
    let m = joined.match(/×\s*(\d+)\s*injections/i);
    if (m) n = parseInt(m[1], 10);
    m = joined.match(/×\s*(\d+)\s*\/\s*week/i);
    if (m) n = parseInt(m[1], 10);
    m = joined.match(/×\s*(\d+)\s*\/\s*day/i);
    if (m) n = parseInt(m[1], 10) * 7;
    if (weeklyCol > -1 && !/×\s*\d+\s*injections/i.test(joined)) {
      const a = parseAmounts(r[weeklyCol]);
      if (a) { weekly = a.vals[0]; unit = a.u; }
    }
    if (weeklyCol > -1 && weekly === null) {
      const a = parseAmounts(r[weeklyCol]);
      if (a) { weekly = a.vals[0]; unit = a.u; }
    }
    if (weekly === null) {
      const d = rowDose(r);
      if (d) { weekly = d.vals[0] * n; unit = d.u; }
    }
    const wr = parseWeekRange(r[0]);
    const weeks = wr && isFinite(wr[1]) ? String(wr[1] - wr[0] + 1) : '';
    steps.push({ weeks, weekly: weekly === null ? '' : trimNum(weekly, 4), freq: freqForCount(n), unit, label: r[0] });
  });
  return steps;
}

// ---------- Custom ladder ----------

function computeLadder(m) {
  const word = oralWord(m);
  if (word) return computeOralLadder(m, word);
  const unit = m.unit === 'iu' ? 'iu' : 'mg';
  const vial = num(m.vial), water = num(m.water);
  // A vial that comes ready mixed (an oil or a solution): nothing is added, `water` is the ml it holds, and the
  // 4-week rule for a vial you mix yourself does not apply.
  const ready = !!m.ready;
  const perMl = vial > 0 && water > 0 ? vial / water : null;
  let wk = 1, open = false, total = 0, allDefined = true; const run = [];
  const rows = (m.steps || []).map((s, i) => {
    const f = FREQ[s.freq] || FREQ['1'];
    const weekly = num(s.weekly);
    const n = parseInt(s.weeks, 10);
    const per = weekly > 0 ? weekly / f.n : null;
    const units = per !== null && perMl ? per / perMl * 100 : null;
    // What a week really uses is the doses the tracker schedules. Same as the weekly dose for every option
    // except "every other day", which the tracker lays out as 4 doses a week, not 3.5.
    const used = per !== null ? per * f.days.length * (f.perDay || 1) : null;
    let label, start = null, end = null;
    if (open) label = 'Then';
    else {
      start = wk;
      if (n > 0) { end = wk + n - 1; label = start === end ? 'Week ' + start : 'Weeks ' + start + '–' + end; wk += n; }
      else { label = 'Week ' + start + '+'; open = true; }
    }
    if (n > 0 && weekly > 0) { total += n * used; for (let k = 0; k < n; k++) run.push(used); } else allDefined = false;
    let warn = '';
    if (units !== null && units > 100) warn = 'More than one full 1ml syringe. Split it into two draws' + (ready ? '.' : ' or use less bac water.');
    else if (units !== null && units > 0 && units < 2) warn = 'A very small draw is hard to measure.' + (ready ? '' : ' Add more bac water so each dose is bigger.');
    return {
      i, label, start, end, freq: f, weekly, used, per, units,
      weeklyText: weekly > 0 ? fmtAmt(weekly, unit) + ' / week' : '—',
      perText: per !== null ? fmtAmt(per, unit) : '—',
      draw: drawText(units), warn,
      vialWeeks: used > 0 && vial > 0 ? vial / used : null
    };
  });
  const firstW = rows.find(r => r.vialWeeks);
  const lastW = [...rows].reverse().find(r => r.vialWeeks);
  const vialsNeeded = allDefined && vial > 0 && rows.length ? vialsForRun(run, vial) : null;
  return {
    oral: false, word: 'vial', unit, vial, water, perMl, rows, ready,
    conc: perMl ? fmtAmt(perMl, unit) + ' per ml · 10 units = ' + fmtAmt(perMl / 10, unit) : '',
    vialsNeeded,
    // Vials are counted from the doses alone (no throwing out what's left after a set time), so this stays false.
    shelf: false,
    totalWeeks: allDefined ? wk - 1 : null,
    vialStart: firstW ? firstW.vialWeeks : null,
    vialTop: lastW ? lastW.vialWeeks : null
  };
}

// Capsules or tablets: each phase is "this many each time, this often". No mixing, no draw.
function computeOralLadder(m, word) {
  const unit = m.unit === 'iu' ? 'iu' : m.unit === 'mcg' ? 'mcg' : 'mg';
  const each = num(m.vial);                                      // strength of one capsule or tablet
  const bottle = num(m.bottle) > 0 ? Math.round(num(m.bottle)) : null;
  let wk = 1, open = false, total = 0, allDefined = true;
  const rows = (m.steps || []).map((s, i) => {
    const f = FREQ[s.freq] || FREQ['7'];
    const caps = num(s.caps);
    const n = parseInt(s.weeks, 10);
    const doses = f.days.length * (f.perDay || 1);                // doses the tracker schedules in a week
    const perWeek = caps > 0 ? caps * doses : null;               // capsules a week
    const per = caps > 0 && each > 0 ? caps * each : null;        // amount each time
    let label, start = null, end = null;
    if (open) label = 'Then';
    else {
      start = wk;
      if (n > 0) { end = wk + n - 1; label = start === end ? 'Week ' + start : 'Weeks ' + start + '–' + end; wk += n; }
      else { label = 'Week ' + start + '+'; open = true; }
    }
    if (n > 0 && caps > 0) total += n * perWeek; else allDefined = false;
    const whole = Math.abs(caps - Math.round(caps)) < 1e-9, half = Math.abs(caps * 2 - Math.round(caps * 2)) < 1e-9;
    let warn = '';
    if (caps > 0 && word === 'capsule' && !whole) warn = 'A capsule cannot be split. Use a whole number, or a lower strength capsule.';
    else if (caps > 0 && word === 'tablet' && !half) warn = 'Hard to measure. Use whole or half tablets.';
    const weekly = per !== null ? per * doses : null;
    return {
      i, label, start, end, freq: f, caps, perWeek, weekly, used: weekly, per, units: null,
      weeklyText: weekly !== null ? fmtDose(weekly, unit) + ' / week' : '—',
      perText: per !== null ? fmtDose(per, unit) : '—',
      draw: countText(caps, word), warn, vialWeeks: null
    };
  });
  return {
    oral: true, word, unit, vial: each, water: null, perMl: null, rows, conc: '', bottle,
    strength: each > 0 ? fmtDose(each, unit) + ' per ' + word : '',
    vialsNeeded: null, shelf: false,
    capsNeeded: allDefined && rows.length ? Math.ceil(total - 1e-9) : null,
    totalWeeks: allDefined ? wk - 1 : null,
    vialStart: null, vialTop: null
  };
}

// What a hand-set dose plan takes for its weeks. { big, rest, sub } once every phase has its weeks and a dose,
// otherwise { hint } saying what is still missing.
function ladderNeed(L) {
  const s = n => n === 1 ? '' : 's';
  const span = 'for ' + L.totalWeeks + ' week' + s(L.totalWeeks);
  if (L.oral) {
    const w = L.word, first = L.rows.find(r => r.perWeek > 0);
    if (L.capsNeeded && L.totalWeeks) {
      const b = L.bottle ? Math.ceil(L.capsNeeded / L.bottle) : 0, over = b * L.bottle - L.capsNeeded;
      return { big: L.capsNeeded + ' ' + w + s(L.capsNeeded), rest: span, sub: b ? b + ' bottle' + s(b) + ' of ' + L.bottle + (over > 0 ? ', with ' + over + ' left over.' : '.') : '' };
    }
    return { hint: first ? countText(first.perWeek, w) + ' a week. Give every phase a number of weeks to see the total.' : 'Enter how many ' + w + 's each time to see how many this takes.' };
  }
  const cover = wks => wks < 1 ? 'less than a week' : 'about ' + weeksText(wks);
  if (L.vialsNeeded && L.totalWeeks) {
    const a = L.vialStart, z = L.vialTop;
    return { big: L.vialsNeeded + ' vial' + s(L.vialsNeeded), rest: span,
      sub: 'One vial covers ' + cover(a) + (Math.abs(z - a) > 0.4 ? ' at the starting dose and ' + cover(z) + ' at the top dose.' : ' at this dose.') };
  }
  const firstW = L.rows.find(r => r.vialWeeks);
  if (!(L.vial > 0)) return { hint: 'Enter the vial strength to see how many vials this takes.' };
  return { hint: firstW ? 'One vial covers ' + cover(firstW.vialWeeks) + ' at this dose. Give every phase a number of weeks to see the total.' : 'Enter a weekly dose to see how many vials this takes.' };
}

function rowForWeekCustom(ladder, wk) {
  const rows = ladder.rows;
  for (const r of rows) {
    if (r.start === null) continue;
    if (wk >= r.start && (r.end === null || wk <= r.end)) return r;
  }
  return rows.length ? rows[rows.length - 1] : null;
}

// ---------- How long a protocol runs and how many vials it takes ----------

// Vials are counted from the doses alone: every vial is used to the last dose, however long that takes (Hyrum's call,
// Dec 2026; the count used to throw out what was left in a vial 4 weeks after mixing).
const vialKeeps = () => Infinity;

function parseDuration(txt) {
  const s = String(txt || '');
  let m = s.match(/(\d+)\s*[–-]\s*(\d+)\s*weeks?/i);
  if (m) return { min: parseInt(m[1], 10), max: parseInt(m[2], 10), open: false };
  m = s.match(/(\d+)\s*\+\s*weeks?/i);
  if (m) return { min: parseInt(m[1], 10), max: parseInt(m[1], 10), open: true };
  m = s.match(/(\d+)\s*weeks?/i);
  if (m) return { min: parseInt(m[1], 10), max: parseInt(m[1], 10), open: false };
  return null;
}

// Vials to cover a list of weekly amounts. A dose can finish one vial and start the next. `keep` (weeks a vial is
// counted on once opened) is open-ended unless a caller sets it.
function vialsForRun(weekly, vialAmt, keep) {
  const keepWeeks = keep || Infinity;
  let vials = 0, left = 0, age = 0;
  weekly.forEach(amount => {
    if (left > 1e-9 && age >= keepWeeks) left = 0;
    let need = amount;
    while (need > 1e-9) {
      if (left <= 1e-9) { vials++; left = vialAmt; age = 0; }
      const use = Math.min(left, need); left -= use; need -= use;
    }
    age++;
  });
  return vials;
}

// Capsules a week from a cell such as "1 capsule twice daily". Null when it depends on training days.
function capsPerWeek(cell) {
  const s = String(cell || '');
  const m = s.match(/(\d+)\s*capsules?/i);
  if (!m) return null;
  const n = parseInt(m[1], 10);
  if (/twice daily/i.test(s)) return n * 14;
  const on = s.match(/(\d)\s*days on/i);
  if (on) return n * parseInt(on[1], 10);
  return /daily/i.test(s) ? n * 7 : null;
}

// it: a plan item (listed, own titration or custom). Returns the duration and, where the doses
// are known for every week of it, how many vials (or bottles of capsules) the protocol takes.
function protocolSupply(it) {
  const dur = parseDuration(it.duration);
  // Counted in vials, in bottles (capsules from the range) or in single capsules or tablets (a compound added by hand).
  const word = !it.oral ? 'vial' : (it.unitWord || 'bottle');
  const out = { dur, durText: it.duration || '', count: null, word, label: capFirst(word) + 's needed', text: '', more: '', forText: '', line: it.duration || '', shelf: false };
  if (!dur) return out;
  const countFor = n => {
    const a = [];
    for (let wk = 1; wk <= n; wk++) {
      const w = it.oral ? (it.capsAt ? it.capsAt(wk) : null) : (it.weeklyAt ? it.weeklyAt(wk) : null);
      if (!(w > 0)) return null;
      a.push(w);
    }
    const total = a.reduce((x, y) => x + y, 0);
    if (it.oral && it.unitWord) return [Math.ceil(total - 1e-9), false];
    if (it.oral) return it.bottle > 0 ? [Math.max(1, Math.ceil(total / it.bottle - 1e-9)), false] : null;
    if (!(it.vialAmt > 0)) return null;
    const v = vialsForRun(a, it.vialAmt, vialKeeps(it));
    return [v, v > Math.ceil(total / it.vialAmt - 1e-9)];
  };
  const lo = countFor(dur.min), hi = dur.max === dur.min ? lo : countFor(dur.max);
  if (!lo || !hi) return out;
  out.count = [lo[0], hi[0]];
  out.shelf = lo[1] || hi[1];
  out.text = (lo[0] === hi[0] ? lo[0] : lo[0] + '–' + hi[0]) + ' ' + word + (hi[0] === 1 ? '' : 's');
  if (it.oral && it.unitWord && it.bottle > 0) { const b = Math.ceil(hi[0] / it.bottle); out.more = b + (b === 1 ? ' bottle' : ' bottles') + ' of ' + it.bottle; }
  out.forText = dur.open ? 'for the first ' + dur.min + ' weeks' : '';
  out.line = out.durText + ' · ' + out.text + (out.more ? ' (' + out.more + ')' : '') + (out.forText ? ' ' + out.forText : '');
  return out;
}

function weeksText(w) {
  if (w === null || !isFinite(w)) return '';
  if (w < 1) return 'under a week';
  const r = Math.round(w * 2) / 2;
  return (r % 1 === 0 ? r : r.toFixed(1)) + (r === 1 ? ' week' : ' weeks');
}

// ---------- Share-link encoding ----------

function encodePlan(obj) {
  const json = JSON.stringify(obj);
  const b64 = btoa(unescape(encodeURIComponent(json)));
  return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function decodePlan(s) {
  let b64 = s.replace(/-/g, '+').replace(/_/g, '/');
  while (b64.length % 4) b64 += '=';
  return JSON.parse(decodeURIComponent(escape(atob(b64))));
}

// ---------- Same syringe ----------
// st.mix maps a compound to the one whose syringe it is drawn into. Only injections on a syringe (not capsules, not a
// pen) given on the same days, the same number of times a day, can share one; any other pairing is left out. Gives each
// compound in a group its group, in plan order: the first one is drawn first.
function syringeGroups(items, st) {
  const mix = (st && st.mix) || {}, byKey = {};
  items.forEach(it => { byKey[it.key] = it; });
  const sched = it => { const w = it.week(1); return w && w.days && w.days.length ? w.days.join(',') + '/' + (w.perDay || 1) : null; };
  const ok = it => !!it && !it.oral && !it.pen && sched(it) !== null && unitsOf((it.week(1) || {}).draw) !== null;
  const root = k => { const seen = {}; let r = k; while (mix[r] && byKey[mix[r]] && mix[r] !== r && !seen[r]) { seen[r] = 1; r = mix[r]; } return r; };
  const sets = {};
  items.forEach(it => {
    const r = root(it.key);
    if (r === it.key || !ok(byKey[r]) || !ok(it) || sched(byKey[r]) !== sched(it)) return;
    (sets[r] = sets[r] || {})[r] = 1; sets[r][it.key] = 1;
  });
  const out = {};
  Object.keys(sets).forEach(r => { const g = items.filter(it => sets[r][it.key]); if (g.length > 1) g.forEach(it => { out[it.key] = g; }); });
  return out;
}
// What goes into a shared syringe at the first dose: each draw and the running total the syringe should read after it.
// `changes` when any of them steps up or down later, so the totals change too.
function syringeDraws(g) {
  let tot = 0; const parts = [];
  for (const it of g || []) {
    const w = it.week(1), u = w ? unitsOf(w.draw) : null;
    if (u === null) return null;
    tot += u; parts.push({ it, u, tot, dose: w.dose });
  }
  const changes = (g || []).some(it => new Set(it.rows.map(r => r.units)).size > 1);
  return parts.length > 1 ? { parts, total: tot, changes } : null;
}
// For a compound that shares a syringe: who with, and the draws in order with the total to read after each. Or null.
function syringeSentence(it) {
  const d = syringeDraws(it && it.syringe);
  if (!d) return null;
  const others = it.syringe.filter(x => x.key !== it.key).map(x => x.name);
  const with_ = others.length > 1 ? others.slice(0, -1).join(', ') + ' and ' + others[others.length - 1] : others[0];
  const steps = d.parts.map((p, i) => (i === 0 ? 'Draw ' : 'then ') + p.it.name + ' to ' + fmtUnits(p.tot) + ' units').join(', ');
  return { with: with_, text: steps + '.'
    + (d.total > 100 ? ' Together that is more than a 1ml syringe holds, so split it across two.' : '')
    + (d.changes ? ' When a dose changes, add the new draws together the same way.' : '') };
}
// Injections a compound shares with the first compound in its syringe in a given week (counted once, as the first's).
function sharedShots(it, wk) {
  const g = it.syringe;
  if (!g || g[0].key === it.key) return 0;
  const w = it.week(wk), w0 = g[0].week(wk);
  return w && w0 && w.days.join() === w0.days.join() && (w.perDay || 1) === (w0.perDay || 1) ? w.days.length * (w.perDay || 1) : 0;
}
