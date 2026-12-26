// ================= App: shared helpers, state, catalogue, compound sheet =================
const { html, render, useState, useEffect, useRef, useMemo } = htmPreact;

const STORE_KEY = 'wpda-hub-v1';
const LOG_KEY = 'wpda-log-v1';
const SHOP_URL = 'https://stayoptml.com/shop/';
const CONTACT = 'hello@stayoptml.com';
const DISCLAIMER = 'Reference material for research use. Nothing here is medical advice or a prescription. Protocols should be reviewed with a qualified healthcare professional before anything is administered.';
const PRODUCT = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
const STACK = STACKS[0];

const today0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const isoDay = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const parseDay = s => { if (!s) return null; const [y, m, d] = s.split('-').map(Number); if (!y) return null; return new Date(y, m - 1, d); };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const daysBetween = (a, b) => Math.round((b - a) / 86400000);
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const fmtDay = d => DOW[d.getDay()] + ' ' + d.getDate() + ' ' + d.toLocaleDateString('en-AU', { month: 'short' });
const fmtLong = d => d.toLocaleDateString('en-AU', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const initials = s => { const w = String(s || '').trim().split(/\s+/).filter(x => /^[A-Za-z]/.test(x)); if (!w.length) return '?'; return (w.length > 1 ? w[0][0] + w[1][0] : w[0].slice(0, 2)).replace(/^./, c => c.toUpperCase()); };
const unitsOf = draw => { const m = String(draw).match(/^([\d.]+)/); return m && /units?|clicks?/.test(draw) ? parseFloat(m[1]) : null; };
// A pen counts the same 0.01ml steps in clicks: "10 units · 0.10ml" reads "10 clicks · 0.10ml".
const clicksText = s => s === null || s === undefined ? s : String(s).replace(/(\d[\d.]*(?:\s*[–-]\s*\d[\d.]*)?)\s*units?\b/g, (m, n) => n + (n === '1' ? ' click' : ' clicks'));
const shortDraw = draw => { const u = unitsOf(draw); if (u === null) return String(draw).replace(/ capsules?/, ' cap').replace(/ tablets?/, ' tab').replace(' daily', ''); const m = String(draw).match(/^([\d.]+(?:[–-][\d.]+)?)/); const n = m ? m[1] : String(u); return /clicks?/.test(draw) ? n + (n === '1' ? ' click' : ' clicks') : n + 'u'; };

function blankCustom(id) {
  return { id, name: '', unit: 'mg', vial: '10', water: '2', when: 'any', site: SITES[0], steps: [{ weeks: '4', weekly: '', freq: '1' }] };
}

function defaultState() {
  return {
    query: '', goal: 'all', sheet: null, sizeIdx: {}, bac: {}, chapter: 0, site: 'abdomen', view: 'front',
    calc: { strength: '10', water: '2', dose: '0.25' },
    order: [], customs: {}, own: {}, mode: {}, nextId: 1,
    client: '', by: '', start: '', notes: '', inotes: {}, prices: {}, method: {}, mix: {}, openItem: null, preview: false, shared: false, planId: ''
  };
}

const PERSIST = ['sizeIdx', 'bac', 'order', 'customs', 'own', 'mode', 'nextId', 'client', 'by', 'start', 'notes', 'inotes', 'prices', 'method', 'mix', 'planId', 'cartAdded'];

function planPayload(st) {
  const out = {
    v: 2, id: st.planId, n: st.client, b: st.by, d: st.start, t: st.notes, o: st.inotes,
    i: st.order.map(k => st.customs[k] ? ['c', st.customs[k]] : [k, st.sizeIdx[k] || 0, st.bac[k] || 2, st.mode[k] === 'own' ? st.own[k] : 0])
  };
  // Prices (pr), syringe-or-pen (me) and same-syringe pairs (sy) only ride along when they're set, and only for compounds in the plan,
  // so a plan without them makes exactly the link it always did.
  const only = (o, extra) => { const r = {}; Object.keys(o || {}).forEach(k => { if (st.order.indexOf(k) > -1 || k === extra) r[k] = o[k]; }); return r; };
  const pr = only(st.prices), me = only(st.method, '*');
  if (Object.keys(pr).length) out.pr = pr;
  if (Object.keys(me).length) out.me = me;
  const sy = {}; Object.keys(st.mix || {}).forEach(k => { if (st.order.indexOf(k) > -1 && st.order.indexOf(st.mix[k]) > -1 && st.mix[k] !== k) sy[k] = st.mix[k]; });
  if (Object.keys(sy).length) out.sy = sy;
  return out;
}

function stateFromPayload(p) {
  const s = { order: [], customs: {}, own: {}, mode: {}, sizeIdx: {}, bac: {}, client: p.n || '', by: p.b || '', start: p.d || '', notes: p.t || '', inotes: p.o || {}, prices: p.pr || {}, method: p.me || {}, mix: p.sy || {}, planId: p.id || '' };
  let next = 1;
  (p.i || []).forEach(e => {
    if (e[0] === 'c' && e[1]) { const m = e[1]; s.customs[m.id] = m; s.order.push(m.id); next = Math.max(next, (parseInt(String(m.id).slice(1), 10) || 0) + 1); return; }
    const [id, idx, bac, own] = e;
    if (!PRODUCT[id]) return;
    s.order.push(id); s.sizeIdx[id] = idx || 0; s.bac[id] = bac || 2;
    if (own) { s.own[id] = own; s.mode[id] = 'own'; }
  });
  s.nextId = next;
  return s;
}

function legacyFromHash(h) {
  const params = new URLSearchParams(h);
  const p = params.get('p');
  if (!p) return null;
  const s = { order: [], sizeIdx: {}, bac: {}, client: params.get('n') || '' };
  p.split(',').forEach(tok => {
    const b = tok.split(':');
    if (!PRODUCT[b[0]]) return;
    s.order.push(b[0]);
    if (b[1]) s.sizeIdx[b[0]] = parseInt(b[1], 10) || 0;
    const w = parseInt(b[2], 10); if (BAC_OPTIONS.indexOf(w) > -1) s.bac[b[0]] = w;
  });
  return s.order.length ? s : null;
}

function loadState() {
  const st = defaultState();
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) { const saved = JSON.parse(raw); PERSIST.forEach(k => { if (saved[k] !== undefined) st[k] = saved[k]; }); }
  } catch (e) {}
  try {
    const h = (location.hash || '').replace(/^#/, '');
    if (h.startsWith('home=')) {
      // Opened from the Home Screen icon: bring the plan across once, then the copy saved in the app wins.
      st.fromHome = true;
      try {
        const fromLink = stateFromPayload(decodePlan(h.slice(5))); let done = '';
        try { done = localStorage.getItem('optml-home-imported') || ''; } catch (e) {}
        if (!st.order.length && fromLink.order.length && done !== fromLink.planId) { Object.assign(st, fromLink); try { localStorage.setItem('optml-home-imported', fromLink.planId || '1'); } catch (e) {} }
      } catch (e) {}
    }
    else if (h.startsWith('plan=')) { Object.assign(st, stateFromPayload(decodePlan(h.slice(5))), { shared: true }); }
    else { const leg = legacyFromHash(h); if (leg) Object.assign(st, defaultState(), leg, { shared: true }); }
  } catch (e) {}
  cleanState(st);
  if (!st.planId) st.planId = Math.random().toString(36).slice(2, 10);
  dropTypedStart(st);
  return st;
}
// A plan starts the day its first dose is ticked; a start date can no longer be typed in. One left over from the old
// field (saved on this device, or carried by an older link) is dropped. It stays where doses are already ticked against
// it, and on a Home Screen copy, whose start day came across from the browser where the ticks live.
function dropTypedStart(st) {
  if (!st.start || st.fromHome) return;
  try {
    if (localStorage.getItem('optml-home-imported') === st.planId) return;
    const logs = loadTrack(st.planId).logs || {};
    if (Object.keys(logs).some(k => logs[k] && Object.keys(logs[k]).length)) return;
  } catch (e) { return; }
  st.start = '';
}
// Saved or linked data of the wrong shape (an old version, a half-written save, a mangled link) is put right field by
// field. Without this one bad value blanks the whole site, and it stays blank because the bad value is still saved.
function cleanState(st) {
  const obj = v => !!v && typeof v === 'object' && !Array.isArray(v);
  ['sizeIdx', 'bac', 'customs', 'own', 'mode', 'inotes', 'prices', 'method', 'mix', 'cartAdded'].forEach(k => { if (!obj(st[k])) st[k] = {}; });
  Object.keys(st.mix).forEach(k => { if (typeof st.mix[k] !== 'string' || st.mix[k] === k) delete st.mix[k]; });
  Object.keys(st.prices).forEach(k => { const v = st.prices[k]; if (!obj(v)) { delete st.prices[k]; return; } ['n', 'was', 'now'].forEach(f => { if (v[f] !== undefined && typeof v[f] !== 'string') v[f] = String(v[f]); }); });
  Object.keys(st.method).forEach(k => { if (st.method[k] !== 'pen' && st.method[k] !== 'syringe') delete st.method[k]; });
  ['client', 'by', 'start', 'notes', 'planId'].forEach(k => { if (typeof st[k] !== 'string') st[k] = ''; });
  ['customs', 'own'].forEach(k => Object.keys(st[k]).forEach(id => { const m = st[k][id]; if (!obj(m) || !Array.isArray(m.steps)) { delete st[k][id]; if (k === 'own') delete st.mode[id]; } }));
  // Capsules and tablets are only for compounds added by hand; a vial from the range with its own titration stays a vial.
  Object.keys(st.own).forEach(id => { delete st.own[id].form; });
  Object.keys(st.customs).forEach(id => { const m = st.customs[id]; if (m.form && !ORAL_WORD[m.form]) delete m.form; });
  st.order = (Array.isArray(st.order) ? st.order : []).filter((k, i, a) => typeof k === 'string' && a.indexOf(k) === i);
  if (!(st.nextId >= 1)) st.nextId = 1;
  return st;
}

// ---------- Plan items: listed, own titration, or custom ----------

function view(p, st) {
  const idx = st.sizeIdx[p.id] || 0;
  const raw = p.tables[Math.min(idx, p.tables.length - 1)];
  const can = bacEligible(p.specs);
  const w = can ? (st.bac[p.id] || BAC_BASE) : BAC_BASE;
  const vialSpec = p.sizes ? p.sizes[Math.min(idx, p.sizes.length - 1)] : specOf(p, 'Vial');
  return { idx, can, w, t: scaleTable(raw, w, vialSpec), specs: p.specs.map(s => [s[0], scaleSpec(s[0], s[1], w)]) };
}

// A product's note can describe its standard ladder by week number ("Weeks 1–2 are split into two injections…").
// On your own titration those weeks aren't yours, so those sentences are left out. The rest of the note still applies.
function ownNote(note) {
  return String(note || '').replace(/([.!?])\s+/g, '$1\u0001').split('\u0001').filter(x => !/\bweeks?\s*\d/i.test(x)).join(' ').trim();
}

function customItem(key, m, p) {
  const L = computeLadder(m);
  const first = L.rows[0];
  const freqs = [...new Set(L.rows.map(r => r.freq.v))];
  const name = p ? p.name : (m.name || 'Custom compound');
  const freqText = first ? first.freq.label + (freqs.length > 1 ? ', changing by phase' : '') : '—';
  const week = wk => {
    const r = rowForWeekCustom(L, wk);
    if (!r) return null;
    return { dose: r.perText, weeklyText: r.weeklyText, draw: r.draw, weekly: r.used, perAmt: r.per, days: r.freq.days, perDay: r.freq.perDay || 1, n: r.freq.n };
  };
  // Capsules or tablets added by hand: same shape as a capsule product from the range, counted one by one.
  if (L.oral && !p) {
    const W = capFirst(L.word) + 's';
    return {
      key, kind: 'custom', p: null, model: m, ladder: L,
      name, sub: W + (L.strength ? ' · ' + L.strength : ''), goal: 'custom', icon: null, desc: '', oral: true, unitWord: L.word,
      vialLabel: 'Form', vial: L.strength || W, water: null, conc: '',
      when: m.when || 'any', whenLabel: WHEN_LABEL[m.when] || 'Any time', freqText,
      site: 'Oral', duration: L.totalWeeks ? L.totalWeeks + ' weeks' : 'Ongoing',
      headers: ['Weeks', 'Dose', 'How often', W],
      tableRows: L.rows.map(r => [r.label, r.perText, r.freq.label, r.draw]),
      rows: L.rows.map(r => ({ label: r.label, dose: r.perText !== '—' ? r.perText : r.draw, extra: r.freq.label + (r.perWeek ? ' · ' + countText(r.perWeek, L.word) + ' a week' : ''), draw: r.draw, units: null, warn: r.warn })),
      note: '', prep: 'No mixing · ' + W.toLowerCase(),
      vialStart: null, vialTop: null, vialsNeeded: null, vialAmt: null, weeklyAt: () => null,
      bottle: L.bottle, capsAt: wk => { const r = rowForWeekCustom(L, wk); return r && r.perWeek > 0 ? r.perWeek : null; },
      week
    };
  }
  return {
    key, kind: p ? 'own' : 'custom', p, model: m, ladder: L,
    name, sub: p ? p.sub : 'Custom compound', goal: p ? p.goal : 'custom', icon: p ? GOAL_ICONS[p.goal] : null,
    desc: p ? p.desc : '', oral: false,
    // Ready mixed: no bac water anywhere (`water` stays empty, so nothing asks for mixing); `vialMl` is what the vial holds.
    ready: !!L.ready, vialMl: L.ready ? L.water : null,
    vialLabel: 'Vial', vial: L.vial ? fmtAmt(L.vial, L.unit) : '—', water: L.ready ? null : L.water, conc: L.conc,
    when: m.when || 'any', whenLabel: WHEN_LABEL[m.when] || 'Any time',
    freqText,
    site: m.site || SITES[0], duration: L.totalWeeks ? L.totalWeeks + ' weeks' : (p ? specOf(p, 'Duration') : 'Ongoing'),
    headers: ['Weeks', 'Weekly dose', 'Per injection', 'How often', 'Draw'],
    tableRows: L.rows.map(r => [r.label, r.weeklyText, r.perText, r.freq.label, r.draw]),
    rows: L.rows.map(r => ({ label: r.label, dose: r.weeklyText, extra: r.perText + ' per injection · ' + r.freq.label.toLowerCase(), draw: r.draw, units: r.units, warn: r.warn })),
    note: p ? ownNote(p.note) : '',
    prep: L.ready ? 'Ready mixed · nothing to add' : (L.water ? 'Add ' + trimNum(L.water, 2) + 'ml bac water' : ''),
    vialStart: L.vialStart, vialTop: L.vialTop, vialsNeeded: L.vialsNeeded,
    vialAmt: L.vial, weeklyAt: wk => { const r = rowForWeekCustom(L, wk); return r && r.used > 0 ? r.used : null; },
    week
  };
}

function listedItem(p, st) {
  if (st.mode[p.id] === 'own' && st.own[p.id]) return customItem(p.id, st.own[p.id], p);
  const v = view(p, st);
  const oral = isOral(p);
  const vs = vialStrength(p, v.idx);
  const water = oral ? null : listedWater(p, st.bac[p.id]);
  const sch = SCHEDULE_MAP[p.id] || ['any', 'See protocol card', [0, 1, 2, 3, 4, 5, 6]];
  const steps = oral ? [] : listedSteps(p, v.idx);
  const weeklyHead = /weekly/i.test(v.t.headers[1] || '');
  const rows = v.t.rows.map(r => {
    const draw = r[r.length - 1];
    const units = unitsOf(draw);
    let warn = '';
    if (units !== null && units > 100) warn = 'More than one 1ml syringe. Split into two draws, use less bac water or a stronger vial.';
    return { label: r[0], dose: r[1] + (weeklyHead ? ' / week' : ''), extra: r.slice(2, -1).join(' · '), draw, units, warn };
  });
  const st0 = steps[0], stN = steps[steps.length - 1];
  const vw = s => s && vs && num(s.weekly) > 0 && s.unit === vs.u ? vs.v / num(s.weekly) : null;
  return {
    key: p.id, kind: 'listed', p, name: p.name, sub: p.sub, goal: p.goal, icon: GOAL_ICONS[p.goal], desc: p.desc, oral,
    vialLabel: oral ? 'Form' : 'Vial', vial: oral ? (specOf(p, 'Strength') || specOf(p, 'Form')) : (vs ? fmtAmt(vs.v, vs.u) : ''),
    water, conc: oral ? '' : concText(vs, water),
    when: sch[0], whenLabel: WHEN_LABEL[sch[0]] || 'Any time', freqText: sch[1],
    site: oral ? 'Oral' : (specOf(p, 'Site') || 'SubQ · abdomen'), timing: specOf(p, 'Timing'), duration: specOf(p, 'Duration'),
    headers: v.t.headers, tableRows: v.t.rows, rows, note: p.note || '', specs: v.specs,
    prep: oral ? 'No mixing — ' + (specOf(p, 'Form') || 'oral').toLowerCase() : (water ? 'Add ' + trimNum(water, 2) + 'ml bac water' : ''),
    vialStart: vw(st0), vialTop: vw(stN), vialsNeeded: null, sizeIdx: v.idx, bacOk: v.can, bac: v.w,
    // weekly amount for a given week, only where the table says which weeks a row covers
    vialAmt: vs ? vs.v : null,
    weeklyAt: wk => { const ri = rowIndexForWeek(v.t.rows, wk); const r = parseWeekRange(v.t.rows[ri][0]); const s = steps[ri]; return r && wk >= r[0] && wk <= r[1] && s && vs && s.unit === vs.u && num(s.weekly) > 0 ? num(s.weekly) : null; },
    bottle: oral ? parseInt((String(p.sub).match(/(\d+)\s*per bottle/i) || [])[1], 10) || null : null,
    capsAt: wk => { const ri = rowIndexForWeek(v.t.rows, wk); const row = v.t.rows[ri]; const r = parseWeekRange(row[0]); return r && wk >= r[0] && wk <= r[1] ? capsPerWeek(row[row.length - 1]) : null; },
    week: wk => {
      const ri = rowIndexForWeek(v.t.rows, wk);
      const r = v.t.rows[ri];
      const s = steps[ri];
      const f = s ? FREQ[s.freq] : null;
      const days = f ? f.days : sch[2];
      const d = rowDose(r);
      const dose = d ? d.vals.map(x => fmtAmt(x, d.u)).join('–') : r[1];
      const perAmt = d && vs && d.u === vs.u ? d.vals[0] : null;
      return { dose, weeklyText: r[1], draw: r[r.length - 1], weekly: s ? num(s.weekly) : null, unit: s ? s.unit : null, perAmt, days, perDay: f ? (f.perDay || 1) : (sch[0] === 'ampm' ? 2 : 1), n: f ? f.n : days.length };
    }
  };
}

function planItems(st) {
  const list = st.order.map(k => st.customs[k] ? customItem(k, st.customs[k], null) : (PRODUCT[k] ? listedItem(PRODUCT[k], st) : null)).filter(Boolean).map(it => withMethod(it, st));
  // Compounds drawn into one syringe carry their group (`syringe`), so the guides, trackers and supply counts can see it.
  const groups = syringeGroups(list, st);
  return list.map(it => groups[it.key] ? Object.assign({}, it, { syringe: groups[it.key] }) : it);
}

// ---------- Syringe or peptide pen ----------
// st.method: '*' is the plan's choice for every injectable and a compound's own key overrides it. Unset means syringe.
// A pen dials in clicks of 0.01ml, the same step as a syringe unit, so the numbers don't change, only the word. What
// changes: it dials at most PEN_MAX clicks a dose, in whole clicks, and each dose primes PEN_PRIME clicks first, which the
// vial counts allow for.
const methodOf = (st, key) => { const m = (st && st.method) || {}; return m[key] || m['*'] || 'syringe'; };
const doseVerb = it => it && it.pen ? 'dial' : 'draw';

function penWarn(units, ready, warn, stronger) {
  if (units === null || units === undefined || !(units > 0)) return warn || '';
  if (units > PEN_MAX) return 'More than a pen dials in one go (most stop at ' + PEN_MAX + ' clicks). Dial it in two goes' + (ready ? '.' : stronger ? ', use less bac water or a stronger vial.' : ', or mix with less bac water.');
  if (Math.abs(units - Math.round(units)) > 0.05) return 'A pen dials whole clicks. Change the bac water so each dose lands on a whole number of clicks.';
  return warn && /syringe/.test(warn) ? '' : (warn || '');
}

function withMethod(it, st) {
  if (it.oral || methodOf(st, it.key) !== 'pen') return it;
  const ml = it.ready ? it.vialMl : it.water;
  const perMl = it.vialAmt > 0 && ml > 0 ? it.vialAmt / ml : null;
  const prime = perMl ? PEN_PRIME / 100 * perMl : 0;   // what a prime uses, in the vial's own unit (mg or IU)
  const shots = w => w ? w.days.length * (w.perDay || 1) : 0;
  const weeklyAt = it.weeklyAt, week = it.week;
  const w1 = it.week(1);
  const wTop = [52, 26, 16, 12, 8, 4, 2, 1].map(wk => it.week(wk)).find(w => w && w.weekly > 0) || w1;
  const lasts = (w, keep) => keep !== null && keep !== undefined && w && w.weekly > 0 && it.vialAmt > 0 ? it.vialAmt / (w.weekly + shots(w) * prime) : keep;
  const note = it.note && /syringe/i.test(it.note) ? it.note + ' On a pen the most it dials in one go is ' + PEN_MAX + ' clicks.' : it.note;
  return Object.assign({}, it, {
    pen: true, primeAmt: prime, note,
    // a cartridge holds 3ml, so a vial mixed with more fills it in batches
    cartFills: ml > PEN_CART_ML ? Math.ceil(ml / PEN_CART_ML - 1e-9) : 1,
    headers: it.headers.map(h => h.replace(/\bDraw\b/, 'Dial')),
    rows: it.rows.map(r => Object.assign({}, r, { draw: clicksText(r.draw), extra: clicksText(r.extra), warn: penWarn(r.units, it.ready, r.warn, !!(it.p && it.p.sizes)) })),
    tableRows: it.tableRows && it.tableRows.map(r => r.map(clicksText)),
    conc: clicksText(it.conc),
    week: wk => { const w = week(wk); return w ? Object.assign({}, w, { draw: clicksText(w.draw) }) : w; },
    weeklyAt: wk => { const v = weeklyAt(wk); return v > 0 ? v + shots(it.week(wk)) * prime : v; },
    vialStart: lasts(w1, it.vialStart), vialTop: lasts(wTop, it.vialTop)
  });
}

// ---------- Price on a protocol ----------
// Typed in the builder for each compound (st.prices[key]): how many vials, the original price per vial and the
// protocol price per vial. Nothing is filled in by itself; the price list's own prices are only shown beside the boxes.
const priceNum = v => { const n = parseFloat(String(v === null || v === undefined ? '' : v).replace(/[^\d.]/g, '')); return n > 0 ? Math.round(n * 100) / 100 : 0; };
const countOf = (n, word) => n + ' ' + word + (n === 1 ? '' : 's');

// How many vials (or bottles) the protocol takes: the quantity when none is typed.
function priceQty(it) {
  const word = it.oral ? 'bottle' : 'vial';
  const ps = protocolSupply(it);
  if (!ps.count) return { n: 1, word, known: false };
  if (it.oral && it.unitWord) return it.bottle > 0 ? { n: Math.max(1, Math.ceil(ps.count[1] / it.bottle - 1e-9)), word, known: true } : { n: 1, word, known: false };
  return { n: ps.count[1], word, known: true };
}

function priceLine(it, st) {
  const pr = (st.prices || {})[it.key];
  if (!pr) return null;
  const was = priceNum(pr.was), now = priceNum(pr.now);
  if (!was && !now) return null;
  const q = priceQty(it);
  const typed = parseInt(pr.n, 10);
  const n = typed > 0 ? typed : q.n;
  const each = now || was;
  const round = v => Math.round(v * 100) / 100;
  const total = round(n * each);
  const wasTotal = was > each ? round(n * was) : total;
  return { it, n, word: q.word, was: was > each ? was : 0, each, total, wasTotal, save: round(wasTotal - total) };
}

// Every priced compound in the plan, the total, and the saving on the original prices. null when nothing is priced.
function planPrice(items, st) {
  const lines = items.map(it => priceLine(it, st)).filter(Boolean);
  if (!lines.length) return null;
  const total = Math.round(lines.reduce((a, l) => a + l.total, 0) * 100) / 100;
  const wasTotal = Math.round(lines.reduce((a, l) => a + l.wasTotal, 0) * 100) / 100;
  const save = Math.round((wasTotal - total) * 100) / 100;
  return { lines, total, wasTotal, save, pct: save > 0 ? Math.floor(save / wasTotal * 100 + 1e-9) : 0 };
}

// The price list's prices for the strength in the plan, shown beside the price boxes. Regular prices, never a sale's.
function priceRef(it, st) {
  if (!it.p) return '';
  const idx = (st.sizeIdx && st.sizeIdx[it.p.id]) || 0;
  const sku = Object.keys(SKU_PROTOCOL).find(k => SKU_PROTOCOL[k][0] === it.p.id && SKU_PROTOCOL[k][1] === idx) || Object.keys(SKU_PROTOCOL).find(k => SKU_PROTOCOL[k][0] === it.p.id);
  const sp = sku && SHOP_BY_SKU[sku];
  if (!sp) return '';
  const reg = sp.reg || sp.prices;
  const word = it.oral ? 'bottle' : 'vial';
  const out = [];
  if (reg[1]) out.push(moneyC(reg[1]) + ' for one');
  (WHOLESALE_SITE ? [5, 10] : [3, 5]).forEach(n => { if (reg[n]) out.push(moneyC(Math.round(reg[n] / n * 100) / 100) + ' a ' + word + ' in a ' + n + '-pack'); });
  if (sp.was && sp.was[1] > (reg[1] || 0)) out.push('was ' + moneyC(sp.was[1]));
  return out.join(' · ');
}

// ---------- Small UI atoms ----------

function Icon({ name, size = 20 }) {
  const P = {
    share: 'M12 15V3M8 7l4-4 4 4M8 11H6a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-2', plusbox: 'M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM12 8v8M8 12h8', dots: 'M12 5.5v.01M12 12v.01M12 18.5v.01',
    close: 'M6 6l12 12M18 6L6 18', plus: 'M12 5v14M5 12h14', check: 'M5 12.5l4.5 4.5L19 7', arrow: 'M5 12h14M13 6l6 6-6 6', chev: 'M9.5 6.5L15 12l-5.5 5.5',
    search: 'M11 4a7 7 0 1 0 0 14a7 7 0 0 0 0-14zM20 20l-4-4', link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
    print: 'M7 9V4h10v5M7 17H5a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-2M7 14h10v6H7z', trash: 'M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12',
    back: 'M19 12H5M11 6l-6 6 6 6', ext: 'M14 5h5v5M19 5l-8 8M18 14v5H5V6h5', eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
    body: 'M12 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM8 9h8l-1 6h-2l-1 6-1-6H9z', drop: 'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z',
    // Kit and how-to icons for the protocol page: vial, syringe, pen, cartridge, pen needle, swab, sharps container, ruler, fridge, question.
    vial: 'M9 2h6v4H9zM8.5 6h7v12.5a2.5 2.5 0 0 1-2.5 2.5h-2a2.5 2.5 0 0 1-2.5-2.5zM8.5 12h7', syringe: 'M3.87 15.18 L8.82 20.13M6.34 17.66 L8.82 15.18M5.99 12.35 L11.65 18.01M7.05 13.41 L14.83 5.64 L18.36 9.17 L10.59 16.95zM9.88 10.59 L11.65 12.35M12.35 8.11 L14.12 9.88M16.6 7.4 L20.13 3.87',
    pen: 'M4.05 15.71 L13.24 6.52 L17.48 10.76 L8.29 19.95zM13.94 7.23 L15.71 5.46 L18.54 8.29 L16.77 10.06M17.13 6.87 L19.95 4.05M8.29 14.3 L10.41 12.18 L11.82 13.59 L9.7 15.71z', cart: 'M4.75 15.71 L14.65 5.81 L18.19 9.35 L8.29 19.25zM7.23 13.24 L10.76 16.77M15.36 6.52 L17.13 4.75 L19.25 6.87 L17.48 8.64',
    needle: 'M7 3h10M8.5 3l1 8h5l1-8M12 11v10', swab: 'M5 5h14v14H5zM8.5 12.5c1.2-1.4 2.3-1.4 3.5 0s2.3 1.4 3.5 0', sharps: 'M4 6h16v3H4zM5.5 9h13l-1 11h-11zM10 6V4h4v2M9.5 14h5',
    ruler: 'M3 8h18v8H3zM6.5 8v3M10 8v4M13.5 8v3M17 8v4', fridge: 'M6 3h12v18H6zM6 10h12M9 6v1.5M9 13v3', help: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.6 9.3a2.5 2.5 0 0 1 4.9.7c0 1.7-2.5 2.1-2.5 3.8M12 17.2v.1',
    shop: 'M4 7h16l-1.5 12a2 2 0 0 1-2 1.8H7.5a2 2 0 0 1-2-1.8zM9 7V6a3 3 0 0 1 6 0v1', book: 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M8 7h7', plan: 'M7 3v3M17 3v3M4 8h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM9 14l2 2 4-4', bag: 'M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L20 8H6M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM17 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2z'
  };
  return html`<svg width=${size} height=${size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${P[name]} /></svg>`;
}

function Syringe({ units, small }) {
  const u = units === null || units === undefined ? 0 : units;
  const pct = Math.max(u > 0 ? 1.5 : 0, Math.min(100, u));
  const label = units === null || units === undefined ? 'Syringe' : 'Syringe filled to ' + fmtUnits(u) + ' of 100 units';
  return html`<div class=${'syr' + (small ? ' sm' : '')} role="img" aria-label=${label}>
    <span class="needle"></span><span class="hub"></span>
    <span class="barrel"><span class=${'fill' + (u > 100 ? ' over' : '')} style=${'width:' + pct + '%'}></span>
      <span class="ticks">${Array.from({ length: 10 }, () => html`<span></span>`)}</span></span>
    <span class="flange"></span><span class="rod"></span><span class="thumb"></span>
  </div>`;
}

// A reusable peptide pen, dialled to a dose: the number sits in the dose window, the cartridge shows the solution.
function Pen({ units, small }) {
  const u = units === null || units === undefined ? 0 : units;
  const label = units === null || units === undefined ? 'Peptide pen' : 'Peptide pen dialled to ' + fmtUnits(u) + (fmtUnits(u) === '1' ? ' click' : ' clicks');
  return html`<div class=${'pen' + (small ? ' sm' : '')} role="img" aria-label=${label}>
    <span class="pneedle"></span><span class="phub"></span>
    <span class="pcart"><span class="pliq"></span></span>
    <span class="pbody"><span class=${'pwin' + (u > PEN_MAX ? ' over' : '')}>${fmtUnits(u)}</span></span>
    <span class="pdial"></span><span class="pbtn"></span>
  </div>`;
}
// The dose graphic for an item: a pen dialled to the clicks, or a syringe drawn to the units.
function DoseGraphic({ it, units, small }) {
  return it && it.pen ? html`<${Pen} units=${units} small=${small} />` : html`<${Syringe} units=${units} small=${small} />`;
}

function Ladder({ rows, syringes = true, pen = false }) {
  return html`<div class="ladder">${rows.map(r => html`<div class="rung">
    <div><div class="wk">${/^\d/.test(r.label) ? 'Weeks ' + r.label : r.label}</div><div class="dose">${r.dose}</div>${r.extra ? html`<div class="extra">${r.extra}</div>` : null}</div>
    <div class="draw">${r.units !== null ? html`${pen ? 'Dial ' : ''}${String(r.draw).split(' · ')[0]}<small>${String(r.draw).split(' · ')[1] || ''}</small>` : r.draw}</div>
    ${syringes && r.units !== null ? (pen ? html`<${Pen} units=${r.units} small />` : html`<${Syringe} units=${r.units} small />`) : null}
    ${r.warn ? html`<div class="warn">${r.warn}</div>` : null}
  </div>`)}</div>`;
}

// The plain-English guide to a compound (GUIDE in data.js): what it is and does and what it's studied for, and for a
// blend, a card for each peptide inside it with its goal badge. The same markup goes into the web page and the PDF.
// `goal` colours the block (the compound's goal); each peptide card takes its own.
function GuideView({ g, goal, compact }) {
  if (!g) return null;
  const uses = list => list && list.length ? html`<ul class="gd-uses">${list.map(u => html`<li><span class="gd-ck" aria-hidden="true"></span><span>${u}</span></li>`)}</ul>` : null;
  return html`<div class=${'gd gt-' + (goal || 'custom') + (compact ? ' compact' : '')}>
    <p class="gd-what">${g.what} ${g.does}</p>
    ${g.uses ? html`<h4 class="gd-h">What it's studied for</h4>${uses(g.uses)}` : null}
    ${g.care ? html`<p class="gd-care"><b>Good to know:</b> ${g.care}</p>` : null}
    ${g.parts && g.parts.length ? html`<h4 class="gd-h">What's in it</h4>
      <div class="gd-parts">${g.parts.map(pt => html`<div class=${'gd-part gt-' + (pt.goal || goal || 'custom')}>
        <div class="gd-ph">${pt.goal && GOAL_ICONS[pt.goal] ? html`<img src=${GOAL_ICONS[pt.goal]} alt="" />` : null}
          <div class="gd-pn"><h5>${pt.name}</h5>${pt.role ? html`<span class="gd-role">${pt.role}</span>` : null}</div>
          ${pt.amount ? html`<span class="gd-amt">${pt.amount}</span>` : null}</div>
        <p>${pt.what} ${pt.does}</p>${uses(pt.uses)}</div>`)}</div>` : null}
  </div>`;
}

function Pills({ options, value, onPick, label }) {
  return html`<div class="pills" role="group" aria-label=${label}>${options.map(o => html`<button type="button" class="pill" aria-pressed=${String(o.v === value)} onClick=${() => onPick(o.v)}>${o.label}</button>`)}</div>`;
}

// ---------- Product page: buy at the top, how-to below in tabs ----------

function ProductPage({ sku, st, set, sh, bump, o, tab, setTab, flash, exportPdf }) {
  const [rq, setRq] = useState(null);        // "You may also like": which card's pack sheet is open, and the strength picked on each card
  const [rpick, setRpickRaw] = useState({});
  const sp = SHOP_BY_SKU[sku];
  if (!sp) return html`<div class="wrap page narrow"><a class="back" href="#/">Price list</a><div class="empty" style="margin-top:16px">That product isn't on the price list.</div></div>`;
  const map = SKU_PROTOCOL[sku];
  const p = map ? PRODUCT[map[0]] : null;
  const idx = map ? map[1] : 0;
  const it = p ? listedItem(p, Object.assign({}, st, { mode: {}, sizeIdx: Object.assign({}, st.sizeIdx, { [p.id]: idx }) })) : null;
  const [base, strength] = splitName(sp.name);
  const coa = COAS[sku];
  const sizes = p && PROTOCOL_SKUS[p.id] ? PROTOCOL_SKUS[p.id].filter(Boolean) : [];
  const first = it ? it.rows[0] : null;
  const sup = it ? protocolSupply(it) : null;
  const facts = it ? [['How often', it.freqText], ['When', it.timing || it.whenLabel], ['Site', it.site], ['Duration', it.duration]].concat(sup.count ? [[it.oral ? 'Bottles needed' : 'Vials needed', sup.text + (sup.forText ? ' ' + sup.forText : '')]] : []) : [];
  const bac = sp.sku === 'NA1000' ? '10ml' : (it && it.oral ? '' : '3ml');
  const t = tab || 'use';
  const photo = PRODUCT_PHOTOS[sku];
  const setRpick = (key, k) => setRpickRaw(x => Object.assign({}, x, { [key]: k }));
  const allGroups = groupProducts(SHOP_PRODUCTS);
  const mine = allGroups.find(g => g.items.some(x => x.p.sku === sku));
  const rcur = g => g.items.find(x => x.p.sku === rpick[g.key]) || g.items[0];
  // Same goal first, then the top sellers, one card per product, never this one.
  const related = []; const seen = {};
  SHOP_PRODUCTS.filter(x => x.goal === sp.goal).map(x => x.sku).concat(TOP_SELLERS).forEach(k => { const g = allGroups.find(x => x.items.some(y => y.p.sku === k)); if (g && g !== mine && !seen[g.key]) { seen[g.key] = 1; related.push(k); } });
  const rg = rq ? allGroups.find(g => g.key === rq) : null;
  return html`<div class="wrap page pdp-page">
    <a class="back" href="#/"><${Icon} name="back" size=${18} /> Price list</a>
    <div class="pdp">
      <div class=${'pdp-media s-' + sp.goal}>
        ${photo ? html`<img class="pdp-photo" src=${photo} alt=${sp.name + (it && it.oral ? ' bottle' : ' vial')} width="640" height="640" fetchpriority="high" />` : html`<img class="pglyph" src=${GOAL_ICONS[sp.goal]} alt="" />`}
        ${SALE_ON && sp.reg ? html`<span class="pflag">${SALE.name} −${SALE_OFF(1 - sp.prices[1] / sp.reg[1])}%</span>` : null}
      </div>
      <div class="pdp-info">
        <div class="pdp-head">
          <span class="pdp-goal"><img src=${GOAL_ICONS[sp.goal]} alt="" />${GOAL_LABELS[sp.goal]}</span>
          <h1>${base}${strength ? html` <span>${strength}</span>` : null}</h1>
          ${coa ? html`<div class="pdp-meta"><a class="pur-btn" href=${COA_BASE + coa[2]} target="_blank" rel="noopener" aria-label=${coa[0] + ' pure, open the certificate of analysis'}><i class="okdot"></i>${coa[0]} pure<${Icon} name="ext" size=${12} /></a><span>Tested ${coa[1]}</span></div>` : null}
        </div>
        ${sizes.length > 1 ? html`<div class="pdp-opt"><div class="pdp-lbl">Strength</div><nav class="pdp-sizes" aria-label="Vial strength">${sizes.map(k => html`<a href=${'#/p/' + k} aria-current=${k === sku ? 'page' : null}>${splitName(SHOP_BY_SKU[k].name)[1] || k}</a>`)}</nav></div>` : null}
        <div class="pdp-buy">${WHOLESALE_SITE ? html`<${WsBuy} p=${sp} sh=${sh} bump=${bump} />` : html`<${Tiers} p=${sp} sh=${sh} bump=${bump} />`}</div>
        <ul class="pdp-trust">
          ${bac ? html`<li><img src="assets/features/auto.svg" alt="" /><span><b>Free ${bac} bac water</b> in the box. Nothing extra to buy.</span></li>` : null}
          ${coa ? html`<li><img src="assets/features/tested.svg" alt="" /><span><b>${coa[0]} pure.</b> Batch certificate with every order.</span></li>` : null}
          <li><img src="assets/features/discreet.svg" alt="" /><span>${WHOLESALE_SITE ? html`<b>Free express shipping</b> in Australia. Tracked and discreet.` : html`<b>Express shipping</b>, tracked and discreet. Free over $200.`}</span></li>
        </ul>
        ${INFO[sku] ? html`<p class="pintro">${INFO[sku]}</p>` : null}
    ${it ? html`
      <div class="seg full" role="tablist" aria-label="Product information" style="margin-top:20px">
        <button type="button" role="tab" aria-selected=${String(t === 'use')} aria-pressed=${String(t === 'use')} onClick=${() => setTab('use')}>How to use</button>
        ${!it.oral ? html`<button type="button" role="tab" aria-selected=${String(t === 'mix')} aria-pressed=${String(t === 'mix')} onClick=${() => setTab('mix')}>Mix and draw</button>` : null}
        <button type="button" role="tab" aria-selected=${String(t === 'about')} aria-pressed=${String(t === 'about')} onClick=${() => setTab('about')}>About</button>
      </div>
      <div role="tabpanel" class="stack g16" style="margin-top:16px">
        ${t === 'use' ? html`
          <dl class="facts4" style="margin:0">${facts.map(f => html`<div class="fact"><dt>${f[0]}</dt><dd>${f[1] || '—'}</dd></div>`)}</dl>
          <div class="stack g8"><h2 style="font-size:19px;letter-spacing:-.02em">Dose by week${it.bacOk ? html` <span class="muted" style="font-weight:500;font-size:14px">mixed with ${trimNum(it.water, 2)}ml bac water</span>` : ''}</h2><${Ladder} rows=${it.rows} syringes=${!it.oral} /></div>
          ${p.note ? html`<div class="note">${p.note}</div>` : null}
          <div class="row g8 wrapx">${st.order.indexOf(p.id) > -1 ? html`<a class="btn soft" href="#/plan"><${Icon} name="check" size=${16} /> In My plan</a>`
            : html`<button type="button" class="btn" onClick=${() => { set(s => ({ order: s.order.concat([p.id]), sizeIdx: Object.assign({}, s.sizeIdx, { [p.id]: idx }) })); flash && flash(p.name + ' added to My plan'); }}><${Icon} name="plus" size=${16} /> Add to My plan</button>`}
            ${!it.oral ? html`<a class="btn outline" href="#/guide/sites"><${Icon} name="body" size=${16} /> Where to inject</a>` : null}
            ${exportPdf ? html`<button type="button" class="btn outline" onClick=${() => exportPdf([[p.id, idx]])}><${Icon} name="print" size=${16} /> Save as PDF</button>` : null}</div>` : null}
        ${t === 'mix' && !it.oral ? html`
          ${it.bacOk ? html`<div class="stack g8"><div class="small" style="font-weight:600;color:var(--ink)">How much bac water are you adding?</div>
            <${Pills} label="Bac water" value=${it.bac} options=${BAC_OPTIONS.map(v => ({ v, label: v + 'ml' }))} onPick=${v => set(s => ({ bac: Object.assign({}, s.bac, { [p.id]: v }) }))} /></div>` : null}
          <div class="inbox"><${Icon} name="drop" size=${20} /><span>${it.vial} vial + ${trimNum(it.water || 0, 2)}ml water = <b>${it.conc}</b></span></div>
          ${first && first.units !== null ? html`<div class="stack g8"><div class="small" style="font-weight:600;color:var(--ink)">First dose: draw to ${String(first.draw).split(' · ')[0]}</div><${Syringe} units=${first.units} /><div class="syr-scale"><span>0</span><span>25</span><span>50</span><span>75</span><span>100</span></div></div>` : null}
          <ol class="mixsteps">${[['Warm up', 'Vial and bac water out of the fridge for 10–15 minutes.'], ['Swab', 'Fresh alcohol swab on both stoppers. Let them dry.'], ['Add the water', 'Draw ' + trimNum(it.water || 2, 2) + 'ml of bac water and run it slowly down the inside wall of the vial.'], ['Roll, never shake', 'Roll gently until clear. Label with the date and refrigerate at 2–8°C.']].map((x, i) => html`<li><span class="n">${i + 1}</span><div><b>${x[0]}</b><p class="small">${x[1]}</p></div></li>`)}</ol>
          <a class="btn outline" href="#/guide/measure">Open the dose calculator</a>` : null}
        ${t === 'about' ? html`
          ${guideOf(p.id) ? html`<${GuideView} g=${guideOf(p.id)} goal=${p.goal} />` : html`<p>${p.desc}</p>`}
          <div class="row g8 wrapx">${it.specs.filter(s => ['Frequency', 'Timing', 'Site', 'Duration'].indexOf(s[0]) === -1).map(s => html`<span class="tiny" style="background:var(--paper);border-radius:999px;padding:6px 12px"><b style="color:var(--ink)">${s[0]}:</b> ${s[1]}</span>`)}</div>
          ${p.stacks && p.stacks.length ? html`<div class="stack g8"><div class="lbl">Commonly stacked with</div><div class="row g8 wrapx">${p.stacks.map(x => html`<span class="tiny" style="background:var(--paper);border-radius:999px;padding:6px 12px;color:var(--ink);font-weight:500">${x}</span>`)}</div></div>` : null}
          <div class="note"><b style="color:var(--ink)">Storage:</b> ${SHOP_STORAGE}</div>
          ${coa ? html`<a class="btn outline coa" href=${COA_BASE + coa[2]} target="_blank" rel="noopener"><span>Certificate of analysis</span><small>${coa[0]} pure · tested ${coa[1]}</small></a>` : null}
          <p class="tiny muted">${DISCLAIMER}</p>` : null}
      </div>` : null}
      </div>
    </div>
    ${related.length ? html`<${TopSellers} groups=${allGroups} current=${rcur} pick=${rpick} sh=${sh} onOpen=${(key, k) => { if (k) setRpick(key, k); setRq(key); }} bump=${bump} onPick=${setRpick} title="You may also like" skus=${related.slice(0, 8)} id="h-rel" />` : null}
    ${rg ? html`<${QuickAdd} g=${rg} cur=${rcur(rg)} setPick=${setRpick} sh=${sh} bump=${bump} o=${o} onClose=${() => setRq(null)} />` : null}
  </div>`;
}
