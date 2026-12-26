// ================= Daily tracker, hero, box section, header, footer, root =================

const ROTATION = ['Abdomen 1', 'Abdomen 2', 'Abdomen 3', 'Abdomen 4', 'Abdomen 5', 'Abdomen 6', 'Abdomen 7', 'Abdomen 8', 'Left flank', 'Right flank', 'Left thigh', 'Right thigh'];
const BUCKET_ORDER = ['am', 'ampm', 'pre', 'any', 'pm', 'weekly'];
const trackKey = id => 'wpda-track-' + id;
function loadTrack(id) { try { const t = JSON.parse(localStorage.getItem(trackKey(id))); if (t && t.logs) return t; } catch (e) {} return { logs: {}, mixed: {}, rot: 0, notes: {} }; }

function dosesOn(items, start, date) {
  const di = daysBetween(start, date);
  if (di < 0) return [];
  const wk = Math.floor(di / 7) + 1, dow = di % 7;
  const out = [];
  items.forEach(it => {
    const w = it.week(wk);
    if (!w || w.days.indexOf(dow) === -1) return;
    const n = w.perDay || 1;
    for (let s = 0; s < n; s++) {
      out.push({ id: it.key + ':' + s, it, w, slot: n > 1 ? slotName(n, s) : it.whenLabel, bucket: n > 1 ? (s === 0 ? 'am' : s === n - 1 ? 'pm' : 'any') : it.when, units: unitsOf(w.draw) });
    }
  });
  return out.sort((a, b) => BUCKET_ORDER.indexOf(a.bucket) - BUCKET_ORDER.indexOf(b.bucket));
}

function Ring({ done, total }) {
  const r = 36, C = 2 * Math.PI * r, pct = total ? done / total : 0;
  return html`<div style="position:relative;width:96px;height:96px;flex:none" role="img" aria-label=${done + ' of ' + total + ' doses done today'}>
    <svg viewBox="0 0 84 84" style="width:100%;height:100%;transform:rotate(-90deg)"><circle cx="42" cy="42" r=${r} fill="none" stroke="rgba(34,35,38,.12)" stroke-width="7" /><circle cx="42" cy="42" r=${r} fill="none" stroke="#222326" stroke-width="7" stroke-linecap="round" stroke-dasharray=${(C * pct).toFixed(1) + ' ' + C.toFixed(1)} /></svg>
    <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1"><b style="font-size:22px;color:var(--ink);font-variant-numeric:tabular-nums">${done}<span style="font-size:13px;color:var(--n600)">/${total}</span></b><span style="font-size:10px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--n600);margin-top:3px">done</span></div>
  </div>`;
}

function Tracker({ st, set, items, onReorder }) {
  const [tr, setTr] = useState(() => loadTrack(st.planId));
  const [dayOff, setDayOff] = useState(0);
  useEffect(() => { setTr(loadTrack(st.planId)); }, [st.planId]);
  const saveTr = next => { setTr(next); try { localStorage.setItem(trackKey(st.planId), JSON.stringify(next)); } catch (e) {} };
  const t0 = today0();
  // Nothing to set up: day 1 is today until the first dose is ticked, then the plan counts from that day.
  const started = parseDay(st.start);
  const start = started || t0;
  const day = addDays(t0, dayOff);
  const dk = isoDay(day);
  const di = daysBetween(start, day);
  const wk = Math.floor(Math.max(0, di) / 7) + 1;
  const doses = dosesOn(items, start, day);
  const logs = tr.logs[dk] || {};
  const done = doses.filter(d => logs[d.id]).length;
  const next = doses.find(d => !logs[d.id]);
  const suggested = ROTATION[(tr.rot || 0) % ROTATION.length];
  const log = d => {
    const L = Object.assign({}, tr.logs);
    const dayLogs = Object.assign({}, L[dk] || {});
    if (dayLogs[d.id]) {
      delete dayLogs[d.id]; L[dk] = dayLogs;
      // un-ticking the only dose puts the plan back to "not started"
      const none = tr.auto && !Object.keys(L).some(k => Object.keys(L[k]).length);
      saveTr(Object.assign({}, tr, { logs: L, auto: none ? false : tr.auto })); if (none) set({ start: '' });
      return;
    }
    dayLogs[d.id] = { site: d.oral || d.it.oral ? 'Oral' : suggested, amt: d.w.perAmt || 0, t: Date.now() };
    L[dk] = dayLogs;
    saveTr(Object.assign({}, tr, { logs: L, rot: d.it.oral ? tr.rot : (tr.rot || 0) + 1, auto: started ? tr.auto : true }));
    if (!started) set({ start: isoDay(t0) });
  };
  const setSite = (d, site) => { const L = Object.assign({}, tr.logs); L[dk] = Object.assign({}, L[dk], { [d.id]: Object.assign({}, L[dk][d.id], { site }) }); saveTr(Object.assign({}, tr, { logs: L })); };
  const strip = Array.from({ length: 7 }, (_, i) => { const d = addDays(t0, i - 3); const k = isoDay(d); const ds = dosesOn(items, start, d); const n = ds.filter(x => (tr.logs[k] || {})[x.id]).length; return { d, k, off: i - 3, total: ds.length, n }; });
  // Vial supply per injectable item
  const supply = items.filter(it => !it.oral).map(it => {
    const vialAmt = it.kind === 'listed' ? (vialStrength(it.p, it.sizeIdx || 0) || {}).v : num(it.model.vial);
    const mixedOn = tr.mixed[it.key] || isoDay(start);
    let used = 0;
    Object.keys(tr.logs).forEach(k => { if (k >= mixedOn) Object.keys(tr.logs[k]).forEach(id => { if (id.split(':')[0] === it.key) used += tr.logs[k][id].amt || 0; }); });
    const w = it.week(wk);
    const per = w && w.perAmt;
    const left = vialAmt > 0 && per > 0 ? Math.max(0, Math.floor((vialAmt - used) / per + 1e-9)) : null;
    const age = daysBetween(parseDay(mixedOn), t0);
    return { it, vialAmt, used, left, age, pct: vialAmt > 0 ? Math.max(0, Math.min(1, 1 - used / vialAmt)) : 0, low: (left !== null && left <= 3) || age > 28, sup: protocolSupply(it) };
  });
  const oralSupply = items.filter(it => it.oral).map(it => ({ it, sup: protocolSupply(it) }));
  const weekOf = sup => di >= 0 && sup.dur ? (wk <= sup.dur.max ? 'Week ' + wk + ' of ' + (sup.dur.min === sup.dur.max ? sup.dur.max + (sup.dur.open ? '+' : '') : sup.dur.min + '–' + sup.dur.max) : (sup.dur.open ? 'Week ' + wk : 'Past week ' + sup.dur.max)) : '';
  return html`<div>
    <div class="page-head"><div class="eyebrow">${st.client ? st.client.trim().split(/\s+/)[0] + "'s protocol" : 'Your protocol'}</div><h1 id="h-today">${di < 0 && started ? 'Starts ' + fmtDay(start) : dayOff === 0 ? 'Today' : fmtDay(day)}</h1>
      <p class="muted">${di < 0 ? (started ? 'Your plan starts in ' + (-di) + ' day' + (-di === 1 ? '' : 's') + '. Mix your vials the day before.' : 'Your plan starts the day you tick your first dose.') : 'Week ' + wk + ' · day ' + (di + 1) + '. ' + (started ? 'Tick each dose as you take it.' : 'Your plan starts the day you tick your first dose.')}</p></div>
    <div class="banner" style="gap:16px">
      <div class="row g16"><${Ring} done=${done} total=${doses.length} />
        <div class="grow">${next ? html`<div class="lbl">Up next</div><div style="font-size:21px;font-weight:700;color:var(--ink);line-height:1.2">${next.it.name}</div><div class="small">${next.slot} · ${next.w.dose}${next.units !== null ? ' · ' + doseVerb(next.it) + ' ' + String(next.w.draw).split(' · ')[0] : ''}</div>${!next.it.oral ? html`<div class="tiny muted" style="margin-top:2px">Inject at: <b style="color:var(--ink)">${suggested}</b></div>` : null}`
          : html`<div class="lbl">${fmtDay(day)}</div><div style="font-size:21px;font-weight:700;color:var(--ink)">${doses.length ? 'All done' : 'Rest day'}</div><div class="small">${doses.length ? 'Every dose for the day is ticked off.' : 'Nothing scheduled. Keep vials in the fridge.'}</div>`}</div></div>
      <div class="row g4" role="group" aria-label="Choose a day">${strip.map(s => html`<button type="button" onClick=${() => setDayOff(s.off)} aria-pressed=${String(s.off === dayOff)} aria-label=${fmtDay(s.d) + ', ' + s.n + ' of ' + s.total + ' done'}
        style=${'flex:1 1 0;min-width:36px;min-height:58px;border-radius:14px;border:1px solid ' + (s.off === dayOff ? 'var(--ink)' : 'rgba(34,35,38,.12)') + ';background:' + (s.off === dayOff ? 'var(--ink)' : 'rgba(255,255,255,.7)') + ';color:' + (s.off === dayOff ? '#fff' : 'var(--ink)') + ';display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;cursor:pointer;font-size:11px;font-weight:600'}>
        <span>${DOW[s.d.getDay()]}</span><b style="font-size:16px;font-variant-numeric:tabular-nums">${s.d.getDate()}</b>
        <i style=${'width:6px;height:6px;border-radius:50%;background:' + (!s.total ? 'transparent' : s.n === s.total ? 'var(--ok)' : s.n ? '#ff7848' : (s.off === dayOff ? 'rgba(255,255,255,.5)' : 'var(--n300)'))}></i></button>`)}</div>
    </div>
    <div class="stack g8" style="margin-top:12px">
      ${doses.map(d => { const l = logs[d.id]; return html`<div class="card" style=${'padding:12px 14px;display:flex;gap:12px;align-items:center;' + (l ? 'background:var(--paper);border-color:var(--paper)' : '')}>
        <button type="button" onClick=${() => log(d)} aria-pressed=${String(!!l)} aria-label=${(l ? 'Undo ' : 'Log ') + d.it.name + ' ' + d.slot}
          style=${'width:40px;height:40px;flex:none;border-radius:12px;border:2px solid ' + (l ? 'var(--ink)' : 'var(--n300)') + ';background:' + (l ? 'var(--ink)' : '#fff') + ';color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer'}>${l ? html`<${Icon} name="check" size=${20} />` : null}</button>
        <div class="grow"><div style="font-weight:700;color:var(--ink)">${d.it.name}</div><div class="tiny muted">${d.slot} · ${d.w.dose}${d.units !== null ? ' · ' + d.w.draw : d.it.oral ? ' · ' + d.w.draw : ''}</div>
          ${l && !d.it.oral ? html`<label class="row g6 tiny" style="margin-top:4px"><span>Site</span><select class="select" style="min-height:32px;padding:2px 30px 2px 10px;font-size:13px;width:auto" value=${l.site} onChange=${e => setSite(d, e.target.value)}>${ROTATION.map(r => html`<option value=${r}>${r}</option>`)}</select></label>` : null}</div>
        ${d.units !== null ? html`<div style="width:96px;flex:none"><${DoseGraphic} it=${d.it} units=${d.units} small /></div>` : null}
      </div>`; })}
      ${!doses.length && di >= 0 ? html`<div class="empty">No doses scheduled on ${fmtDay(day)}.</div>` : null}
    </div>
    ${supply.length || oralSupply.length ? html`<h3 style="font-size:20px;margin:26px 0 10px">Duration and vials</h3>
      <div class="cgrid">${supply.map(s => html`<div class="card" style="padding:14px 16px;display:flex;flex-direction:column;gap:8px">
        <div class="row g8"><b class="grow" style="color:var(--ink)">${s.it.name}${s.it.kind === 'listed' && s.it.p.sizes ? ' ' + s.it.vial : ''}</b><span class="tiny muted">${s.left !== null ? '≈ ' + s.left + ' dose' + (s.left === 1 ? '' : 's') + ' left' : ''}</span></div>
        ${s.sup.durText ? html`<div class="pfull"><span><b>${s.sup.durText}</b>${s.sup.count ? html` · <b>${s.sup.text}</b>${s.sup.forText ? ' ' + s.sup.forText : ''}` : null}</span>${weekOf(s.sup) ? html`<i>${weekOf(s.sup)}</i>` : null}</div>` : null}
        <div style="height:8px;border-radius:999px;background:var(--sunken);overflow:hidden"><div style=${'height:100%;border-radius:999px;width:' + Math.round(s.pct * 100) + '%;background:' + (s.low ? 'var(--bad)' : 'var(--ink)')}></div></div>
        <div class="tiny muted">Mixed ${s.age <= 0 ? 'today' : s.age + ' day' + (s.age === 1 ? '' : 's') + ' ago'} · use within 4 weeks of mixing</div>
        ${s.low ? html`<div class="warn tiny">${s.age > 28 ? 'This vial has been mixed for over four weeks. Start a fresh one.' : 'Running low. Reorder now so you do not miss a dose.'}</div>` : null}
        <div class="row g8 wrapx"><button type="button" class="btn sm outline" onClick=${() => saveTr(Object.assign({}, tr, { mixed: Object.assign({}, tr.mixed, { [s.it.key]: dk }) }))}>I mixed a new vial</button>
          ${s.it.p && PROTOCOL_SKUS[s.it.p.id] ? html`<button type="button" class="btn sm soft" onClick=${() => onReorder(PROTOCOL_SKUS[s.it.p.id][s.it.sizeIdx || 0] || PROTOCOL_SKUS[s.it.p.id].filter(Boolean)[0])}>Reorder</button>` : null}</div>
      </div>`)}${oralSupply.map(s => html`<div class="card" style="padding:14px 16px;display:flex;flex-direction:column;gap:8px">
        <b style="color:var(--ink)">${s.it.name}</b>
        ${s.sup.durText ? html`<div class="pfull"><span><b>${s.sup.durText}</b>${s.sup.count ? html` · <b>${s.sup.text}</b>${s.sup.more ? ' (' + s.sup.more + ')' : ''}` : null}</span>${weekOf(s.sup) ? html`<i>${weekOf(s.sup)}</i>` : null}</div>` : null}
        <div class="tiny muted">${s.it.unitWord === 'tablet' ? 'Tablets' : 'Capsules'} · no mixing</div></div>`)}</div>
` : null}
    <label class="field" style="margin-top:20px"><span>How do you feel? (energy, sleep, appetite, side effects)</span><textarea class="textarea" placeholder="Saved on this device with the day's doses." value=${(tr.notes || {})[dk] || ''} onInput=${e => saveTr(Object.assign({}, tr, { notes: Object.assign({}, tr.notes, { [dk]: e.target.value }) }))}></textarea></label>
  </div>`;
}


// ---------- Bottom bars and the iPhone keyboard ----------
// iOS can leave a fixed bar floating mid-screen once the keyboard closes. The bars hide while you type
// and are laid out again once the screen has settled; the same happens when the browser's own bars resize the page.
(function () {
  const root = document.documentElement; let timer = null, vvTimer = null;
  const typing = el => !!el && (el.tagName === 'TEXTAREA' || el.isContentEditable || (el.tagName === 'INPUT' && !/^(checkbox|radio|file|button|submit|reset|range|color|date|month|week|time|datetime-local)$/i.test(el.type || 'text')));
  const relay = () => document.querySelectorAll('.tabbar, .tray').forEach(el => { const d = el.style.display; el.style.display = 'none'; void el.offsetHeight; el.style.display = d; });
  const settle = () => { clearTimeout(timer); timer = setTimeout(() => { if (typing(document.activeElement)) return; root.classList.remove('typing'); relay(); }, 350); };
  document.addEventListener('focusin', e => { if (typing(e.target)) { clearTimeout(timer); root.classList.add('typing'); } });
  document.addEventListener('focusout', settle);
  if (window.visualViewport) window.visualViewport.addEventListener('resize', () => {
    if (root.classList.contains('typing')) { if (!typing(document.activeElement)) settle(); return; }
    clearTimeout(vvTimer); vvTimer = setTimeout(relay, 200);
  });
  window.addEventListener('pageshow', relay);
  window.addEventListener('orientationchange', () => setTimeout(relay, 300));
})();

// ---------- Add to Home Screen ----------
const A2HS_KEY = 'optml-a2hs-dismissed';
const IS_IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const IS_ANDROID = /Android/i.test(navigator.userAgent);
const IS_STANDALONE = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
// Android/desktop Chrome can install from a manifest. iOS is left without one on purpose so its Home Screen icon keeps the page address, which carries the plan.
if (!IS_IOS && !WHOLESALE && !PROTOCOL_PAGE) { const l = document.createElement('link'); l.rel = 'manifest'; l.href = 'manifest.webmanifest'; document.head.appendChild(l); }
if (WHOLESALE) document.title = 'optml · wholesale price list';
if (WHOLESALE_SITE) { const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex, nofollow'; document.head.appendChild(m); }   // wholesale rates stay out of search
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); window.__bip = e; window.dispatchEvent(new Event('bipready')); });

function InstallSheet({ st, onClose }) {
  const [os, setOs] = useState(IS_ANDROID ? 'android' : 'ios');
  const [bip, setBip] = useState(window.__bip || null);
  useEffect(() => {
    const k = e => { if (e.key === 'Escape') onClose(); }; const r = () => setBip(window.__bip);
    document.addEventListener('keydown', k); window.addEventListener('bipready', r);
    const prev = document.body.style.overflow; document.body.style.overflow = 'hidden';
    // While the steps are open on iPhone, the address carries the plan so the Home Screen icon opens with it.
    const was = location.hash; let swapped = false;
    try { if (IS_IOS && st.order.length) { history.replaceState(null, '', location.pathname + location.search + '#home=' + encodePlan(planPayload(st))); swapped = true; } } catch (e) {}
    return () => { document.removeEventListener('keydown', k); window.removeEventListener('bipready', r); document.body.style.overflow = prev;
      try { if (swapped) history.replaceState(null, '', location.pathname + location.search + was); } catch (e) {} };
  }, []);
  const install = () => { const e = window.__bip; if (!e) return; e.prompt(); (e.userChoice || Promise.resolve()).then(() => { window.__bip = null; setBip(null); onClose(); }); };
  return html`<div class="qa-back" onClick=${e => { if (e.target === e.currentTarget) onClose(); }}>
    <div class="qa" role="dialog" aria-modal="true" aria-label="Add optml to your Home Screen" tabindex="-1">
      <div class="qa-head"><div class="grow"><h2>Add optml to your Home Screen</h2><div class="psub">The icon opens straight to your protocol and today's doses.</div></div>
        <button type="button" class="qa-x" aria-label="Close" onClick=${onClose}>×</button></div>
      <div class="hs-icon"><img src="assets/brand/app-192.png" alt="" /><span>optml</span></div>
      ${!IS_IOS && !IS_ANDROID ? html`<div class="seg hs-tabs" role="group" aria-label="Your phone"><button type="button" aria-pressed=${String(os === 'ios')} onClick=${() => setOs('ios')}>iPhone</button><button type="button" aria-pressed=${String(os === 'android')} onClick=${() => setOs('android')}>Android</button></div>` : null}
      ${os === 'android' && bip ? html`<button type="button" class="btn block" onClick=${install}><${Icon} name="plus" size=${16} /> Add to Home Screen</button><p class="tiny muted">Or do it by hand:</p>` : null}
      ${os === 'ios' ? html`<ol class="hs-steps">
          <li><span>Tap <span class="key"><${Icon} name="share" size=${18} /></span> <b>Share</b> in Safari's toolbar.</span></li>
          <li><span>Scroll down and tap <span class="key"><${Icon} name="plusbox" size=${18} /></span> <b>Add to Home Screen</b>.</span></li>
          <li><span>Tap <b>Add</b>. Look for the black optml icon.</span></li>
        </ol><p class="tiny muted">No Share button? Open this page in Safari first, then follow the steps.</p>`
        : html`<ol class="hs-steps">
          <li><span>Tap <span class="key"><${Icon} name="dots" size=${18} /></span> <b>Menu</b> at the top right of Chrome.</span></li>
          <li><span>Tap <b>Add to Home screen</b> (or <b>Install app</b>).</span></li>
          <li><span>Tap <b>Add</b>. Look for the black optml icon.</span></li>
        </ol>`}
      <button type="button" class="btn outline block" onClick=${onClose}>Done</button>
    </div>
  </div>`;
}

// Slim prompt for phones that haven't added the site yet. dismissKey set = can be closed for good.
function InstallPrompt({ onOpen, title, text, dismissable }) {
  const [gone, setGone] = useState(() => { try { return !!localStorage.getItem(A2HS_KEY); } catch (e) { return false; } });
  if (IS_STANDALONE || !(IS_IOS || IS_ANDROID) || (dismissable && gone)) return null;
  return html`<div class="a2hs"><button type="button" class="go" onClick=${onOpen}><img src="assets/brand/app-192.png" alt="" />
      <span class="grow"><b>${title}</b>${text}</span>${dismissable ? null : html`<${Icon} name="chev" size=${18} />`}</button>
    ${dismissable ? html`<button type="button" class="x" aria-label="Dismiss" onClick=${() => { try { localStorage.setItem(A2HS_KEY, '1'); } catch (e) {} setGone(true); }}>×</button>` : null}
  </div>`;
}

// ---------- Routing ----------
function parseRoute() {
  const h = location.hash || '';
  if (h.startsWith('#/p/')) { const parts = h.slice(4).split('/'); return { page: 'product', sku: decodeURIComponent(parts[0]).toUpperCase(), tab: parts[1] || '' }; }
  if (h.startsWith('#/guide')) return { page: 'guide', chapter: h.split('/')[2] || 'mix' };
  const m = h.match(/^#\/(order|checkout|pay|plan|build|coa|protocols)$/);
  if (m) return { page: m[1] };
  return { page: 'shop' };
}

function Ticker() {
  const row = hidden => html`<div class="tk-row" aria-hidden=${hidden ? 'true' : null}>
    ${SALE_ON ? html`<span><b>${XMAS ? '🎅 ' : ''}${SALE_HEAD}</b></span><i></i><span>${SALE_EARLY ? SALE_PCT + '% ends ' + SALE_ENDS_TEXT : 'Ends ' + SALE_ENDS_TEXT}</span><i></i>${SALE_EARLY ? html`<span>Then ${SALE.pct}% off until ${SALE_FINAL_TEXT}</span><i></i>` : null}${SALE.orderBy ? html`<span>${XMAS ? '🎁 ' : ''}${SALE.orderBy}</span><i></i>` : null}` : null}
    <span>Free express shipping over $200 AUD</span><i></i><span><${ShipCountdown} /></span><i></i>
    <span>Free bac water with every vial</span><i></i><span>Batch-matched certificate with every order</span><i></i></div>`;
  return html`<div class="ticker screen"><div class="tk-track">${row(false)}${row(true)}</div></div>`;
}

// The hero while a sale is on. One job: make the offer impossible to miss. The headline fills the panel, the deals
// themselves are the picture (the brand's own coloured tiles on black), and the single bit of motion is each
// crossed-out price running down to its sale price once, as the page loads.
function PriceDrop({ from, to }) {
  const [v, setV] = useState(from);
  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(to); return; }
    let raf = 0, t0 = 0; const wait = 450, dur = 1100;
    const step = t => { if (!t0) t0 = t; const k = Math.min(1, Math.max(0, (t - t0 - wait) / dur)); setV(Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3)))); if (k < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);
  return html`<b>${money(v)}</b>`;
}
function SaleHero() {
  // the three deepest deals that have a photo: doorbusters first, then whatever is cut the most
  const off = p => 1 - p.prices[1] / p.reg[1];
  const deals = SHOP_PRODUCTS.filter(p => p.reg && PRODUCT_PHOTOS[p.sku]).slice().sort((a, b) => (b.door ? 1 : 0) - (a.door ? 1 : 0) || off(b) - off(a)).slice(0, 3);
  const chosen = (SALE.feature || []).map(k => SHOP_PRODUCTS.find(p => p.sku === k && p.reg && PRODUCT_PHOTOS[k])).filter(Boolean);
  if (chosen.length === 3) deals.splice(0, 3, chosen[0], chosen[1], chosen[2]);
  const big = SALE_CLAIM > SALE_PCT;
  const toDeals = () => { const el = document.getElementById('shop'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  return html`<section class="wrap"><div class=${'bfhero' + (XMAS ? ' xm' : '')}>
    ${XMAS ? html`<span class="xm-lights" aria-hidden="true"></span>` : null}
    <div class="bfh-copy">
      <h1><span class="o">${SALE.name.split(' ').map((w, i, a) => html`${w}${i === a.length - 1 ? '.' : html`<br />`}`)}</span><span>${big ? html`Up to<br />${SALE_CLAIM}% off.` : html`${SALE_PCT}% off<br />everything.`}</span></h1>
      <p class="lead">${SALE_EARLY ? html`Until ${SALE_ENDS_SHORT}. Then ${SALE.pct}% off until ${SALE_FINAL_TEXT}.` : SALE.early ? html`Every product, until ${SALE_FINAL_TEXT} at midnight.` : html`Every product on the list is reduced until ${SALE_ENDS_TEXT}.`}<span class="more"> Free bac water and a batch certificate in every box.</span></p>
      <div class="bfh-count"><span class="bfh-count-l">${SALE_EARLY ? SALE_PCT + '% off ends in' : 'Sale prices end in'}</span><${SaleClock} boxes /></div>
      <div class="bfh-act"><button type="button" class="btn bfh-cta" onClick=${toDeals}>Shop the deals</button></div>
    </div>
    <div class="bfh-deals">${deals.map((p, i) => html`<a class=${'bfd bfd' + i} href=${'#/p/' + p.sku} aria-label=${p.name + ', was ' + money(p.reg[1]) + ', now ' + money(p.prices[1])}>
      <img src=${PRODUCT_PHOTOS[p.sku]} alt="" />
      <i class="bfd-off">−${SALE_OFF(off(p))}%</i>
      <span class="bfd-tag"><s>${money(p.reg[1])}</s><${PriceDrop} from=${p.reg[1]} to=${p.prices[1]} /></span></a>`)}</div>
  </div>
  <ul class="sh-feats bfh-feats">
    <li><a href="#/coa"><img src="assets/features/tested.svg" alt="" /><span><b>98%+ purity</b>View certificates</span></a></li>
    <li><div><img src="assets/features/auto.svg" alt="" /><span><b>Free bac water</b>In every box</span></div></li>
    <li><div><img src="assets/features/discreet.svg" alt="" /><span><b>Free express</b>Orders over $200</span></div></li>
    <li><a href="#/guide"><img class="seal" src="assets/brand/label-circle.png" alt="" /><span><b>Dosing guide</b>For every order</span></a></li>
  </ul></section>`;
}

function ShopHero() {
  if (SALE_ON) return html`<${SaleHero} />`;
  const best = Math.max.apply(null, SHOP_PRODUCTS.map(p => Math.max.apply(null, TIERS.filter(n => n > 1 && p.prices[n]).map(n => 1 - p.prices[n] / (p.prices[1] * n)).concat([0]))));
  return html`<section class="wrap"><div class="shero">
    <figure class="sh-photo"><img src="assets/brand/hero-box.webp" alt="Open blue optml box with two labelled vials in a fitted tray" fetchpriority="high" />
      <figcaption class="sh-pill"><img src="assets/features/save.svg" alt="" />${WHOLESALE_SITE ? 'Up to ' + Math.floor(best * 100) + '% under RRP' : 'Packs up to ' + Math.floor(best * 100) + '% off'}</figcaption></figure>
    <div class="sh-copy">
      <h1>${WHOLESALE ? 'Wholesale price list' : 'Research‑grade peptides, properly tested.'}</h1>
      <p class="lead">${WHOLESALE_SITE ? 'Wholesale rates by the 10-pack. Every vial is boxed with bac water and a batch certificate.' : WHOLESALE ? 'Your confirmed wholesale rates, boxed with bac water and a batch certificate.' : 'Boxed with free bac water and a batch certificate. Order before 2pm AEST and it ships today.'}</p>
      <ul class="sh-feats">
        <li><a href="#/coa"><img src="assets/features/tested.svg" alt="" /><span><b>98%+ purity</b>View certificates</span></a></li>
        <li><div><img src="assets/features/auto.svg" alt="" /><span><b>Free bac water</b>In every box</span></div></li>
        <li><div><img src="assets/features/discreet.svg" alt="" /><span><b>Fast shipping</b>Tracked, discreet</span></div></li>
        <li><a href="#/guide"><img class="seal" src="assets/brand/label-circle.png" alt="" /><span><b>Dosing guide</b>For every order</span></a></li>
      </ul>
    </div>
  </div></section>`;
}

function GuideCard() {
  return html`<section class="wrap"><div class="gcard">
    <img src="assets/brand/label-circle.png" alt="World Peptide Dosage Association" />
    <div class="stack g8"><h2>Not sure how to dose or mix?</h2>
      <p>Every compound on this list has a guide: the dose week by week, mixing steps, injection sites and a daily tracker.</p></div>
    <div class="row g8 wrapx"><a class="btn on-dark" href="#/protocols">View all protocols</a><a class="btn on-dark-outline" href="#/guide">How to mix and inject</a></div>
  </div></section>`;
}

function AfterOrder() {
  return html`<section class="wrap" aria-labelledby="h-after"><div class="after">
    <h2 id="h-after">What happens after you order</h2>
    <ol class="flow">
      <li><b>Pay by PayID</b><span>Place your order and the PayID details show straight away. Nothing is charged on this page.</span></li>
      <li><b>We confirm and ship express</b><span>Send your payment screenshot on WhatsApp. We confirm it, pack your box with free bac water and send it express.</span></li>
      <li><b>Your guide is ready</b><span>My plan shows what to draw, where to inject and what's due each day.</span></li>
    </ol>
  </div></section>`;
}

function Header({ route, count, total, planCount }) {
  const cur = p => (route.page === p || (p === 'shop' && route.page === 'product')) ? 'page' : null;
  const [stuck, setStuck] = useState(false);
  useEffect(() => { const on = () => setStuck(window.scrollY > 4); on(); window.addEventListener('scroll', on, { passive: true }); return () => window.removeEventListener('scroll', on); }, []);
  return html`<header class=${'top screen' + (stuck ? ' stuck' : '')}>
    ${SALE_PREVIEW ? html`<div class="bfprev">Preview only, not live${SALE.early ? ' · ' + SALE_PCT + '% stage' : ''}</div>` : null}
    ${SELLER ? html`<div class="sendbar"><span><b>Payment link mode.</b> ${WHOLESALE ? 'Wholesale prices.' : 'Retail prices.'}</span><span class="row g12"><a href=${WHOLESALE_SITE ? 'https://stayoptml.vercel.app/?send' : WHOLESALE ? '/?send' : '/wholesale?send'}>${WHOLESALE ? 'Retail' : 'Wholesale'}</a><a href=${WHOLESALE && !WHOLESALE_SITE ? '/wholesale' : '/'}>Exit</a></span></div>` : null}
    ${SALE_ON && route.page !== 'pay' && !(SALE.early && route.page === 'shop') ? html`<a class="bfbar" href="#/"><span>${XMAS ? '🎄 ' : ''}${SALE.early ? SALE_PCT + '% off ends in' : SALE.name + ' prices end in'}</span><${SaleClock} /></a>` : null}
    <div class="wrap inner">
    <a href="#/" aria-label=${WHOLESALE ? 'optml wholesale price list home' : 'optml price list home'} style="justify-self:start;display:flex;align-items:center;gap:10px;min-height:40px;text-decoration:none">${XMAS ? html`<span class="logo-w"><img class="logo" src="assets/brand/optml-wordmark-dark.svg" alt="optml" style="height:24px" /><img class="xhat" src="assets/xmas/hat.svg" alt="" /></span>` : html`<img class="logo" src="assets/brand/optml-wordmark-dark.svg" alt="optml" style="height:24px" />`}${WHOLESALE ? html`<span class="wtag" aria-hidden="true"><span class="wl">Wholesale price list</span><span class="ws">Wholesale</span></span>` : null}</a>
    <a class=${'btn sm plan' + (count ? '' : ' outline')} href="#/order" aria-label=${count ? 'Your order, ' + count + ' pack' + (count === 1 ? '' : 's') + ', ' + money(total) : 'Your order, empty'}>${count ? html`${money(total)}<span class="count">${count}</span>` : 'Order'}</a>
    <nav aria-label="Pages" class="desk"><a href="#/" aria-current=${cur('shop')}>Price list</a><a href="#/guide" aria-current=${cur('guide')}>How to use</a><a href="#/plan" aria-current=${cur('plan') || cur('protocols')}>My plan${planCount ? html`<i class="navdot">${planCount}</i>` : null}</a><a href="#/coa" aria-current=${cur('coa')}>Certificates</a><a href="#/build" aria-current=${cur('build')}>Build a protocol</a></nav>
  </div></header>`;
}

function TabBar({ route, count, planCount }) {
  const tabs = [['shop', '#/', 'Shop', 'shop'], ['guide', '#/guide', 'How to use', 'book'], ['plan', '#/plan', 'My plan', 'plan'], ['order', '#/order', 'Order', 'bag']];
  return html`<nav class="tabbar screen" aria-label="Pages">${tabs.map(t => { const on = route.page === t[0] || (t[0] === 'shop' && route.page === 'product') || (t[0] === 'plan' && route.page === 'protocols') || (t[0] === 'order' && (route.page === 'checkout' || route.page === 'pay'));
    return html`<a href=${t[1]} aria-current=${on ? 'page' : null}><span class="ico"><${Icon} name=${t[3]} size=${23} />${t[0] === 'order' && count ? html`<i class="dot">${count}</i>` : t[0] === 'plan' && planCount ? html`<i class="dot soft">${planCount}</i>` : null}</span>${t[2]}</a>`; })}</nav>`;
}

function PlanPage({ st, set, items, onReorder, openInstall, flash }) {
  if (!items.length) return html`<div class="wrap page narrow"><div class="page-head"><h1>Your guide lives here</h1>
      <p class="lead">Add a product to your cart and its guide appears here: the units to draw, how to mix each vial, where to inject and what's due each day.</p></div>
    <div class="stack g12">
      <div class="row g8 wrapx"><a class="btn" href="#/protocols">View all protocols</a><a class="btn outline" href="#/">Browse the price list</a></div>
      <p class="small muted">Dosing something that isn't on the list? <a href="#/build" style="color:var(--ink);font-weight:600">Build a protocol yourself</a>.</p></div></div>`;
  return html`<div class="wrap page narrow">
    <${Tracker} st=${st} set=${set} items=${items} onReorder=${onReorder} />
    <${InstallPrompt} onOpen=${openInstall} title="Add to your Home Screen" text="Open your protocol in one tap." />
    <div class="card plancard"><div><div class="small muted">Your plan</div><b>${items.map(i => i.name).join(', ')}</b></div>
      <button type="button" class="btn block" onClick=${() => printDoc()}><${Icon} name="print" size=${16} /> Save my guide as PDF</button>
      <button type="button" class="btn outline block" onClick=${() => exportWeb(st, flash)}><${Icon} name="share" size=${16} /> Send my guide as a web page</button>
      <div class="pair"><a class="btn outline" href="#/build">Edit plan</a><a class="btn outline" href="#/protocols">All protocols</a></div></div>
  </div>`;
}

// Every compound's protocol in one list, grouped by goal. Rows open the product's how-to-use page.
function ProtocolsPage({ st, exportPdf, openInstall, flash }) {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(null);
  const toggle = id => setSel(s => Object.assign({}, s, { [id]: !s[id] }));
  const startSel = () => setSel(st.order.reduce((a, id) => { if (PROTOCOL_SKUS[id]) a[id] = true; return a; }, {}));
  const chosen = sel ? Object.keys(sel).filter(id => sel[id]) : [];
  const idxOf = id => { const skus = PROTOCOL_SKUS[id]; const cur = st.sizeIdx[id]; return st.order.indexOf(id) > -1 && skus[cur] ? cur : skus.findIndex(Boolean); };
  const term = q.trim().toLowerCase();
  const rows = PRODUCTS.filter(p => PROTOCOL_SKUS[p.id] && PROTOCOL_SKUS[p.id].filter(Boolean).length).map(p => {
    const skus = PROTOCOL_SKUS[p.id].filter(Boolean); const sp = SHOP_BY_SKU[skus[0]];
    const it = listedItem(p, Object.assign({}, st, { mode: {}, sizeIdx: Object.assign({}, st.sizeIdx, { [p.id]: SKU_PROTOCOL[skus[0]][1] }) }));
    // duration and vials: one count for a single strength, one per strength when there are several
    const sups = skus.map(k => protocolSupply(listedItem(p, Object.assign({}, st, { mode: {}, sizeIdx: Object.assign({}, st.sizeIdx, { [p.id]: SKU_PROTOCOL[k][1] }) }))));
    const weeksFor = sups[0].dur && sups[0].dur.open ? ' for ' + sups[0].dur.min + ' weeks' : '';
    const perSize = skus.length > 1 && sups.every(s => s.count) ? skus.map((k, i) => sups[i].text.split(' ')[0] + ' × ' + splitName(SHOP_BY_SKU[k].name)[1]) : null;
    const vials = perSize ? '' : (sups[0].count ? sups[0].text + weeksFor : '');
    const strengths = skus.length > 1 ? (perSize ? perSize.slice(0, -1).join(', ') + ' or ' + perSize[perSize.length - 1] + ' vials' + weeksFor : skus.map(k => splitName(SHOP_BY_SKU[k].name)[1]).join(', ')) : '';
    return { p, sku: skus[0], goal: sp.goal, name: skus.length > 1 ? splitName(sp.name)[0] : sp.name, strengths, vials, freq: it.freqText, duration: it.duration, oral: it.oral, mine: st.order.indexOf(p.id) > -1 };
  }).filter(r => !term || (r.name + ' ' + r.p.name + ' ' + GOAL_LABELS[r.goal] + ' ' + r.sku).toLowerCase().includes(term));
  return html`<div class="wrap page narrow">
    <a class="back" href="#/plan"><${Icon} name="back" size=${18} /> My plan</a>
    <div class="page-head"><h1>All protocols</h1>
      <p class="lead">${sel ? 'Tick the protocols you want, then save them as a PDF or a web page.' : 'The dose week by week, mixing and timing for every compound on the price list. Tap one to open it.'}</p>
      <div class="row g8 wrapx">${sel ? html`<button type="button" class="btn sm outline" onClick=${() => setSel(null)}>Cancel</button>`
        : html`<button type="button" class="btn sm outline" onClick=${startSel}><${Icon} name="print" size=${16} /> Export as PDF</button>`}</div></div>
    <label class="field"><span class="sr">Search protocols</span><input class="input" type="search" style="border-radius:var(--pill);padding-left:22px" placeholder="Search — reta, bpc, ghk…" value=${q} onInput=${e => setQ(e.target.value)} /></label>
    ${GOALS.filter(g => rows.some(r => r.goal === g)).map(g => html`<section class="pgroup" aria-labelledby=${'pg-' + g}>
      <h2 id=${'pg-' + g}><img src=${GOAL_ICONS[g]} alt="" />${GOAL_LABELS[g]}</h2>
      ${rows.filter(r => r.goal === g).map(r => { const body = html`<img src=${PRODUCT_PHOTOS[r.sku] || GOAL_ICONS[g]} alt="" loading="lazy" />
        <span class="grow"><b>${r.name}</b><span>${[r.freq, r.oral ? 'Capsules' : ''].filter(x => x && x !== '—').join(' · ')}</span><span class="pdur">${[r.duration, r.vials].filter(x => x && x !== '—').join(' · ')}</span>${r.strengths ? html`<span>${r.strengths}</span>` : null}</span>`;
        return sel ? html`<button type="button" class="prow2" role="checkbox" aria-checked=${String(!!sel[r.p.id])} onClick=${() => toggle(r.p.id)}>${body}<span class=${'tick' + (sel[r.p.id] ? ' on' : '')}>${sel[r.p.id] ? html`<${Icon} name="check" size=${16} />` : null}</span></button>`
          : html`<a class="prow2" href=${'#/p/' + r.sku}>${body}${r.mine ? html`<i>In My plan</i>` : null}<${Icon} name="chev" size=${18} /></a>`; })}
    </section>`)}
    ${rows.length === 0 ? html`<div class="empty" style="margin-top:16px">Nothing matches "${q.trim()}". Try a compound name.</div>` : null}
    ${sel ? null : html`<${InstallPrompt} onOpen=${openInstall} title="Add to your Home Screen" text="Open your protocol in one tap." />`}
    <p class="small muted" style="margin-top:22px">Dosing something that isn't here? <a href="#/build" style="color:var(--ink);font-weight:600">Build a protocol yourself</a>.</p>
    ${sel ? html`<div class="selbar screen"><span>${chosen.length ? chosen.length + ' selected' : 'Tick protocols to export'}</span>
      <span class="row g6"><button type="button" class="btn sm outline" disabled=${!chosen.length} onClick=${() => exportWeb(stForPicks(st, chosen.map(id => [id, idxOf(id)])), flash)}>Web page</button>
      <button type="button" class="btn" disabled=${!chosen.length} onClick=${() => exportPdf(chosen.map(id => [id, idxOf(id)]))}><${Icon} name="print" size=${16} /> Save as PDF</button></span></div>` : null}
  </div>`;
}

function Footer({ openInstall }) {
  return html`<footer class="foot screen"><div class="wrap" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:28px">
    <div class="stack g12"><img src="assets/brand/optml-wordmark-dark.svg" alt="optml" style="height:22px;width:auto;align-self:flex-start;filter:invert(1)" /><p>Research-grade peptides with free bac water and a batch-matched certificate. Guides by the World Peptide Dosage Association.</p></div>
    <div class="stack g8"><div class="lbl" style="color:rgba(255,255,255,.6)">Contact</div><a href=${'https://wa.me/' + WA_NUMBER} target="_blank" rel="noopener">WhatsApp</a><a href=${'mailto:' + CONTACT}>${CONTACT}</a></div>
    <div class="stack g8"><div class="lbl" style="color:rgba(255,255,255,.6)">Pages</div><a href="#/">Price list</a><a href="#/guide">How to use</a><a href="#/protocols">All protocols</a><a href="#/coa">Certificates</a><a href="#/build">Build a protocol</a></div>
    ${XMAS ? html`<p class="xm-foot" style="grid-column:1/-1">Merry Christmas from all of us at optml 🎄</p>` : null}
    <p class="tiny" style="grid-column:1/-1;border-top:1px solid rgba(255,255,255,.14);padding-top:18px;color:rgba(255,255,255,.6)">Supplied for laboratory research use. ${DISCLAIMER}</p>
  </div></footer>`;
}

function App() {
  const [st, setSt] = useState(loadState);
  const set = patch => setSt(s => Object.assign({}, s, typeof patch === 'function' ? patch(s) : patch));
  const [sh, setShRaw] = useState(loadShop);
  const setSh = patch => setShRaw(s => Object.assign({}, s, typeof patch === 'function' ? patch(s) : patch));
  const [route, setRoute] = useState(parseRoute);
  const [ptab, setPtab] = useState('use');
  const [toast, setToast] = useState('');
  // PDF export of chosen protocols (from a product page or the All protocols list) without touching My plan.
  const [a2hs, setA2hs] = useState(false);
  const openInstall = () => setA2hs(true);
  const [weblink, setWeblink] = useState(null);   // the plan being sent as a web page link
  useEffect(() => { openWebLink = s => setWeblink({ st: s, n: Date.now() }); return () => { openWebLink = null; }; }, []);
  const [exp, setExp] = useState(null);
  useEffect(() => { if (!exp) return; const t = setTimeout(() => printDoc(), 120); return () => clearTimeout(t); }, [exp]);
  const exportPdf = picks => setExp({ picks, n: Date.now() });
  // The web-page export embeds the font and wordmark, so fetch them ahead of the tap.
  useEffect(() => { const t = setTimeout(warmWebAssets, 1200); return () => clearTimeout(t); }, []);
  // A sale that's switched on but hasn't started yet: reload at the start time so the prices change by themselves.
  useEffect(() => { const wait = SALE_STARTS - Date.now(); if (!SALE.on || SALE_ON || wait <= 0 || wait > 2147e6) return; const t = setTimeout(() => location.reload(), wait + 500); return () => clearTimeout(t); }, []);
  const items = planItems(st);
  const o = computeOrder(sh, Date.now());
  const [hasPrev, setHasPrev] = useState(() => { try { return !!localStorage.getItem('wpda-hub-prev'); } catch (e) { return false; } });

  useEffect(() => {
    // Coming back from a product page (Back, or the "Price list" link) returns to the same spot in the list, not the top.
    let page = parseRoute().page, shopY = 0;
    const onScroll = () => { if (page === 'shop') shopY = window.scrollY; };
    const on = () => {
      const r = parseRoute(); const back = r.page === 'shop' && page === 'product' ? shopY : 0; page = r.page;
      setRoute(r); setPtab('use'); setExp(null); window.scrollTo({ top: 0, behavior: 'instant' });
      if (back > 0) requestAnimationFrame(() => requestAnimationFrame(() => window.scrollTo({ top: back, behavior: 'instant' })));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('hashchange', on);
    if (st.shared) {
      try {
        const raw = localStorage.getItem(STORE_KEY);
        if (raw) { const prev = JSON.parse(raw); if (prev.planId && prev.planId !== st.planId && prev.order && prev.order.length) { localStorage.setItem('wpda-hub-prev', raw); setHasPrev(true); } }
      } catch (e) {}
      location.replace('#/plan');
    } else if (st.fromHome) location.replace('#/plan');
    return () => { window.removeEventListener('hashchange', on); window.removeEventListener('scroll', onScroll); };
  }, []);
  useEffect(() => { try { const x = {}; PERSIST.forEach(k => { x[k] = st[k]; }); localStorage.setItem(STORE_KEY, JSON.stringify(x)); } catch (e) {} }, PERSIST.map(k => st[k]));
  useEffect(() => { try { const x = {}; SHOP_SAVED.forEach(k => { x[k] = sh[k]; }); localStorage.setItem(SHOP_KEY, JSON.stringify(x)); } catch (e) {} }, SHOP_SAVED.map(k => sh[k]));
  // An order priced by a payment link's code (LINK_CODE) has the sale switched off for this page. Once that code is gone
  // (removed, or a new order begun), save and reload so the sale prices come back.
  useEffect(() => { if (!LINK_CODE || sh.code === LINK_CODE || sh.done) return;
    try { const x = {}; SHOP_SAVED.forEach(k => { x[k] = sh[k]; }); localStorage.setItem(SHOP_KEY, JSON.stringify(x)); } catch (e) {} location.reload(); }, [sh.code, sh.done]);

  // My plan follows the cart: adding a product adds its guide, taking it out again removes it.
  // Guides the customer added or removed by hand, and anything from a sent order, are left alone.
  const cartKey = Object.keys(sh.cart).filter(k => sh.cart[k] > 0).sort().join(',');
  useEffect(() => {
    if (SELLER) return;   // a customer's order being put together for a link is not the sender's plan
    const inCart = {};
    cartKey.split(',').forEach(k => { const m = SKU_PROTOCOL[k.split(':')[0]]; if (m && PRODUCT[m[0]]) (inCart[m[0]] = inCart[m[0]] || []).push(m[1]); });
    set(s => {
      const seen = Object.assign({}, s.cartAdded || {}); let order = s.order; const sizeIdx = Object.assign({}, s.sizeIdx); let changed = false;
      Object.keys(inCart).forEach(id => {
        if (!seen[id]) { if (order.indexOf(id) === -1) { order = order.concat([id]); seen[id] = 'added'; sizeIdx[id] = inCart[id][0]; } else seen[id] = 'had'; changed = true; }
        else if (seen[id] === 'added' && inCart[id].indexOf(sizeIdx[id] || 0) === -1) { sizeIdx[id] = inCart[id][0]; changed = true; }
      });
      Object.keys(seen).forEach(id => { if (inCart[id]) return; if (seen[id] === 'added') order = order.filter(x => x !== id); delete seen[id]; changed = true; });
      return changed ? { order, sizeIdx, cartAdded: seen } : {};
    });
  }, [cartKey]);

  const flash = m => { setToast(m); clearTimeout(window.__tt); window.__tt = setTimeout(() => setToast(''), 1800); };
  const bump = (key, d) => {
    setSh(s => { const base = freshOrder(s); const cart = Object.assign({}, base.ref ? {} : s.cart); cart[key] = Math.min(MAX_QTY, (cart[key] || 0) + d); if (cart[key] <= 0) delete cart[key]; return Object.assign(base, { cart, sent: false }); });
    if (d > 0) { const b = key.split(':'); const p = SHOP_BY_SKU[b[0]]; if (p) flash('Added ' + p.name + ' · ' + b[1] + ' ' + unitWord(p.sku, +b[1])); }
  };
  const act = {
    flash,
    add: id => set(s => {
      if (id === 'stack') {
        const ids = ['reta', 'tesa', 'mots', 'klow']; const w = s.bac.stack || BAC_BASE;
        return { order: s.order.concat(ids.filter(x => s.order.indexOf(x) === -1)), sizeIdx: Object.assign({}, s.sizeIdx, { reta: 1 }), bac: Object.assign({}, s.bac, { reta: w, tesa: w, mots: w, klow: w }) };
      }
      return s.order.indexOf(id) > -1 ? { order: s.order.filter(x => x !== id) } : { order: s.order.concat([id]) };
    }),
    remove: key => set(s => { const customs = Object.assign({}, s.customs); delete customs[key]; const mix = {}; Object.keys(s.mix || {}).forEach(k => { if (k !== key && s.mix[k] !== key) mix[k] = s.mix[k]; }); return { order: s.order.filter(x => x !== key), customs, mix, openItem: s.openItem === key ? null : s.openItem }; }),
    addCustom: () => {
      set(s => { const id = 'x' + s.nextId; return { customs: Object.assign({}, s.customs, { [id]: blankCustom(id) }), order: s.order.concat([id]), nextId: s.nextId + 1, openItem: id }; });
      setTimeout(() => { const el = document.querySelector('.item:last-of-type'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 60);
    },
    own: (id, on) => set(s => {
      const mode = Object.assign({}, s.mode, { [id]: on ? 'own' : 'std' });
      if (!on || s.own[id]) return { mode };
      const p = PRODUCT[id], idx = s.sizeIdx[id] || 0, vs = vialStrength(p, idx);
      const sch = SCHEDULE_MAP[id] || ['any'];
      let steps = listedSteps(p, idx);
      if (!steps.some(x => parseWeekRange(x.label))) steps = steps.slice(0, 1).map(x => Object.assign({}, x, { weeks: '' }));
      const model = { id, name: p.name, unit: vs && vs.u === 'iu' ? 'iu' : 'mg', vial: vs ? String(vs.v) : '', water: String(listedWater(p, s.bac[id]) || 2), when: sch[0], site: /thigh/i.test(specOf(p, 'Site')) ? SITES[1] : SITES[0], steps: steps.map(x => ({ weeks: x.weeks, weekly: x.weekly, freq: x.freq })) };
      return { mode, own: Object.assign({}, s.own, { [id]: model }) };
    }),
    model: (key, patch) => set(s => s.customs[key] ? { customs: Object.assign({}, s.customs, { [key]: Object.assign({}, s.customs[key], patch) }) } : { own: Object.assign({}, s.own, { [key]: Object.assign({}, s.own[key], patch) }) }),
    clear: () => set({ order: [], customs: {}, own: {}, mode: {}, inotes: {}, prices: {}, method: {}, mix: {}, client: '', by: '', start: '', notes: '', shared: false, planId: Math.random().toString(36).slice(2, 10) }),
    // syringe or peptide pen: one compound, or every compound in the plan (which clears the one-off choices)
    method: (key, m) => set(s => ({ method: Object.assign({}, s.method, { [key]: m }) })),
    methodAll: m => set({ method: { '*': m } }),
    // Same syringe: `lead` is the compound whose syringe this one is drawn into ('' for its own syringe).
    mix: (key, lead) => set(s => { const mix = Object.assign({}, s.mix); if (lead && lead !== key) mix[key] = lead; else delete mix[key]; Object.keys(mix).forEach(k => { if (mix[k] === key && lead === k) delete mix[k]; }); return { mix }; }),
    hasPrev: hasPrev && st.shared,
    restorePrev: () => { try { const prev = JSON.parse(localStorage.getItem('wpda-hub-prev')); localStorage.removeItem('wpda-hub-prev'); setHasPrev(false); set(Object.assign({}, prev, { shared: false })); } catch (e) {} }
  };
  // After an order is sent: build "My plan" from exactly what was ordered.
  const onSent = orderItems => {
    setSh(s => ({ sent: true, lastOrder: { cart: s.cart, ref: s.ref, at: Date.now() } }));
    setTimeout(() => window.scrollTo({ top: 0, behavior: 'instant' }), 30);
    set(s => {
      const order = s.order.slice(); const sizeIdx = Object.assign({}, s.sizeIdx);
      orderItems.forEach(it => { const m = SKU_PROTOCOL[it.p.sku]; if (!m) return; if (order.indexOf(m[0]) === -1) order.push(m[0]); sizeIdx[m[0]] = m[1]; });
      const kept = {}; Object.keys(s.cartAdded || {}).forEach(id => { kept[id] = 'had'; });
      return { order, sizeIdx, client: s.client || sh.name.trim(), cartAdded: kept };
    });
  };
  const reorder = sku => { if (!sku) return; bump(sku + ':1', 1); location.hash = '#/order'; };
  const planReady = o.items.some(it => SKU_PROTOCOL[it.p.sku]);

  const expSt = exp ? stForPicks(st, exp.picks) : null;
  const docSt = Object.assign({}, expSt || st, { preview: !exp && st.preview && route.page === 'build' });
  const docItems = expSt ? planItems(expSt) : items;
  let page;
  if (route.page === 'product') page = html`<${ProductPage} sku=${route.sku} st=${st} set=${set} sh=${sh} bump=${bump} o=${o} tab=${ptab} setTab=${setPtab} flash=${flash} exportPdf=${exportPdf} />`;
  else if (route.page === 'order' || (SELLER && (route.page === 'checkout' || route.page === 'pay'))) page = html`<${OrderSection} sh=${sh} setSh=${setSh} bump=${bump} o=${o} planReady=${planReady} />`;
  else if (route.page === 'checkout') page = html`<${CheckoutPage} sh=${sh} setSh=${setSh} o=${o} onSent=${onSent} />`;
  else if (route.page === 'pay') page = html`<${PayPage} sh=${sh} setSh=${setSh} hasPlan=${items.length > 0} />`;
  else if (route.page === 'guide') page = html`<${Guide} st=${st} set=${set} chapter=${route.chapter} />`;
  else if (route.page === 'plan') page = html`<${PlanPage} st=${st} set=${set} items=${items} onReorder=${reorder} openInstall=${openInstall} flash=${flash} />`;
  else if (route.page === 'build') page = html`<${Builder} st=${st} set=${set} items=${items} act=${act} />`;
  else if (route.page === 'coa') page = html`<${CoaSection} />`;
  else if (route.page === 'protocols') page = html`<${ProtocolsPage} st=${st} exportPdf=${exportPdf} openInstall=${openInstall} flash=${flash} />`;
  else page = html`<${ShopHero} /><${ShopSection} sh=${sh} setSh=${setSh} bump=${bump} o=${o} /><${AfterOrder} /><${GuideCard} />`;

  return html`${route.page === 'shop' ? html`<${Ticker} />` : null}<${Header} route=${route} count=${o.packCount} total=${o.total} planCount=${items.length} />
    <main class="screen" id="main">${page}</main>
    <${Doc} st=${docSt} items=${docItems} />
    <${Footer} openInstall=${openInstall} />
    ${a2hs ? html`<${InstallSheet} st=${st} onClose=${() => setA2hs(false)} />` : null}
    ${weblink ? html`<${WebLinkSheet} key=${weblink.n} st=${weblink.st} flash=${flash} onClose=${() => setWeblink(null)} />` : null}
    <${TabBar} route=${route} count=${o.packCount} planCount=${items.length} />
    ${toast ? html`<div class="toast screen" role="status">${toast}</div>` : null}`;
}

if (PROTOCOL_PAGE) openProtocolPage(); else render(html`<${App} />`, document.getElementById('app'));
