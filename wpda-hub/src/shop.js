// ================= Shop: price list, order, certificates =================

// The wholesale price list is its own Vercel project (optml-wholesale) built from this same code. On an address with
// "wholesale" in it the site opens in wholesale mode and sells one thing per product: the 10-pack, shown with what a
// single works out to and the retail price (RRP) of one. /wholesale on the retail address keeps 1, 3, 5 and 10.
const WHOLESALE_SITE = /wholesale/i.test(location.hostname);
const WHOLESALE = WHOLESALE_SITE || /^\/wholesale/i.test(location.pathname) || /[?&]wholesale\b/i.test(location.search);
const TIERS = WHOLESALE_SITE ? [10] : WHOLESALE ? [1, 3, 5, 10] : [1, 3, 5];
const WS_PACK = 10;
// Payment link mode (?send): build a customer's order here and send it to them as a link. It keeps its own saved cart,
// so it never mixes with an order of the sender's own, and it never touches My plan.
const SELLER = /[?&]send\b/i.test(location.search);
const SHOP_KEY = 'optml-shop-' + (WHOLESALE ? 'wholesale' : 'retail') + (SELLER ? '-send' : '') + '-v1';
const MAX_QTY = 99;   // of one pack; the POS takes up to 100
const SHOP_BY_SKU = Object.fromEntries(SHOP_PRODUCTS.map(p => [p.sku, p]));
// A payment link: #cart=SKU:pack:qty,…&code=OPTML10&for=Sam&id=k3x9q2. It comes off the address straight away, so a
// reload or Back never refills a cart the customer has changed since. Anything not on this price list is skipped.
const CART_LINK = (() => {
  const h = (location.hash || '').replace(/^#/, '');
  if (!/^cart=/.test(h)) return null;
  try { history.replaceState(null, '', location.pathname + location.search + '#/order'); } catch (e) {}
  if (SELLER) return null;
  const q = new URLSearchParams(h), cart = {};
  String(q.get('cart') || '').split(',').forEach(t => {
    const b = t.split(':'), p = SHOP_BY_SKU[String(b[0] || '').toUpperCase()], n = parseInt(b[1], 10), k = Math.floor(Number(b[2]));
    if (p && TIERS.indexOf(n) > -1 && p.prices[n] && k >= 1) cart[p.sku + ':' + n] = Math.min(k, MAX_QTY);
  });
  if (!Object.keys(cart).length) return null;
  return { cart, code: String(q.get('code') || '').toUpperCase().slice(0, 20), name: String(q.get('for') || '').trim().slice(0, 40), id: String(q.get('id') || '').replace(/[^a-z0-9]/gi, '').slice(0, 12) };
})();

// ---- Sale engine. When the sale is on, each product's prices become the sale prices and `was` becomes the price
// charged the day before (never an older, higher figure), so every crossed-out price on the site is a real one.
const SALE_STARTS = Date.parse(SALE.starts), SALE_ENDS = Date.parse(SALE.ends);
// The preview (?bf=1 / ?bf=2) works while the sale is switched off and, once it is switched on, until it starts.
const SALE_PREVIEW_STAGE = (() => { try { const v = new URLSearchParams(location.search).get('bf');
  if (v === '1' || v === '2') localStorage.setItem('optml-bf-preview', v); if (v === '0') localStorage.removeItem('optml-bf-preview');
  const s = localStorage.getItem('optml-bf-preview'); return (!SALE.on || Date.now() < SALE_STARTS) && (s === '1' || s === '2') ? s : ''; } catch (e) { return ''; } })();
const SALE_PREVIEW = !!SALE_PREVIEW_STAGE;
const SALE_LIVE = !WHOLESALE && Date.now() < SALE_ENDS && ((SALE.on && Date.now() >= SALE_STARTS) || SALE_PREVIEW);
// A payment link can carry a discount code that takes more off than the sale does. That order is priced at the normal
// prices less the code, in place of the sale prices and never on top of them: the sale is off for this page, and stays
// off on later visits while the saved order still carries the link and its code. submit_web_order follows the same rule
// (a code bigger than the sale's % switches the sale off for that order), so the POS agrees with the total.
const LINK_CODE = (() => {
  if (!SALE_LIVE || SELLER) return '';
  try {
    let code = CART_LINK ? CART_LINK.code : '';
    if (!CART_LINK) { const s = JSON.parse(localStorage.getItem(SHOP_KEY) || 'null'); if (s && s.link && typeof s.link === 'string' && typeof s.code === 'string' && !s.done) code = s.code; }
    const rule = parseCodes(DEFAULT_CODES)[code];
    const early = !!SALE.early && SALE_PREVIEW_STAGE !== '2' && Date.now() < Math.min(Date.parse(SALE.early.ends), SALE_ENDS);
    const best = Object.keys(SALE.door).reduce((m, k) => { const p = SHOP_BY_SKU[k]; return p && p.prices[1] ? Math.max(m, (1 - SALE.door[k] / p.prices[1]) * 100) : m; }, early ? SALE.early.pct : SALE.pct);
    return rule && !rule.fixed && !rule.min && rule.value > best ? code : '';
  } catch (e) { return ''; }
})();
const SALE_ON = SALE_LIVE && !LINK_CODE;
// Opening deal: a bigger % until its own deadline, then the sale steps back to SALE.pct (?bf=2 previews the later stage).
const SALE_EARLY_ENDS = SALE.early ? Math.min(Date.parse(SALE.early.ends), SALE_ENDS) : 0;
const SALE_EARLY = SALE_ON && !!SALE.early && SALE_PREVIEW_STAGE !== '2' && Date.now() < SALE_EARLY_ENDS;
const SALE_PCT = SALE_EARLY ? SALE.early.pct : SALE.pct;
const SALE_DEADLINE = SALE_EARLY ? SALE_EARLY_ENDS : SALE_ENDS;   // what every clock counts down to
let SALE_MAX = 0;
if (SALE_ON) SHOP_PRODUCTS.forEach(p => {
  const reg = Object.assign({}, p.prices), next = {}, door = SALE.door[p.sku];
  Object.keys(reg).forEach(k => { const n = +k;
    if (n === 10) { next[n] = reg[n]; return; }
    // packs:'single' → the % comes off the single vial and a pack is that price times the vials in it (never more than
    // the pack's usual price). Otherwise the % comes off each pack's own price. Prices round down to the dollar, or up with
    // round:'up' ($149 at 50% is $75, not $74).
    const one = (SALE.round === 'up' ? Math.ceil : Math.floor)(reg[1] * (1 - SALE_PCT / 100) - 1e-9 * (SALE.round === 'up' ? 1 : 0));
    const cut = SALE.packs === 'single' && reg[1] ? Math.min(reg[n], one * n) : Math.floor(reg[n] * (1 - SALE_PCT / 100));
    next[n] = door ? Math.min(cut, door * n) : cut;
    SALE_MAX = Math.max(SALE_MAX, 1 - next[n] / reg[n]); });
  p.reg = reg; p.was = reg; p.prices = next; p.door = !!door;
});
const XMAS = SALE_ON && SALE.theme === 'xmas';
if (SALE_ON && SALE.theme) document.documentElement.classList.add('sale-' + SALE.theme);   // the festive look lives and dies with the sale
// The % shown on a sale price. With round:'up' a price a dollar's rounding short of the promised % still reads as that %
// ($75 on $149 and $35 on $69 both read −50%); anything else shows its real saving, rounded down.
const SALE_OFF = f => { const v = f * 100; return SALE.round === 'up' && v < SALE_PCT && v > SALE_PCT - 2 ? SALE_PCT : Math.floor(v + 1e-9); };
const SALE_CLAIM = SALE_ON ? Math.min(SALE.claim, SALE_OFF(SALE_MAX)) : 0;
const SALE_HEAD = SALE_ON ? SALE.name + '. ' + (SALE_CLAIM > SALE_PCT ? 'Up to ' + SALE_CLAIM + '% off.' : SALE_PCT + '% off everything.') : '';
const SALE_FINAL_TEXT = new Date(SALE_ENDS).toLocaleDateString('en-AU', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Australia/Brisbane' });
const SALE_ENDS_SHORT = (() => { const d = new Date(SALE_DEADLINE); const o = { timeZone: 'Australia/Brisbane' };   // "Wednesday 11:59pm"
  return d.toLocaleDateString('en-AU', Object.assign({ weekday: 'long' }, o)) + ' ' + d.toLocaleTimeString('en-AU', Object.assign({ hour: 'numeric', minute: '2-digit' }, o)).replace(/\s/g, ''); })();
const SALE_ENDS_TEXT = (() => { const d = new Date(SALE_DEADLINE); const o = { timeZone: 'Australia/Brisbane' };
  return d.toLocaleDateString('en-AU', Object.assign({ weekday: 'long', day: 'numeric', month: 'long' }, o)) + ', ' + d.toLocaleTimeString('en-AU', Object.assign({ hour: 'numeric', minute: '2-digit' }, o)).replace(/\s/g, '') + ' AEST'; })();
const SALE_DOORS = SALE_ON ? Object.keys(SALE.door).filter(k => SHOP_PRODUCTS.some(p => p.sku === k)) : [];
function useCountdown(to) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const ms = Math.max(0, to - now);
  return { ms, d: Math.floor(ms / 864e5), h: Math.floor(ms % 864e5 / 36e5), m: Math.floor(ms % 36e5 / 6e4), s: Math.floor(ms % 6e4 / 1e3) };
}
// Counts down to the end of the sale; at zero the page reloads on normal prices.
function SaleClock({ boxes }) {
  const c = useCountdown(SALE_DEADLINE); const over = c.ms <= 0; const pad = n => String(n).padStart(2, '0');
  useEffect(() => { if (over) location.reload(); }, [over]);
  const say = 'Ends in ' + c.d + ' days, ' + c.h + ' hours, ' + c.m + ' minutes';
  return boxes ? html`<div class="bfclock" role="timer" aria-label=${say}>${[['Days', c.d], ['Hours', c.h], ['Mins', c.m], ['Secs', c.s]].map(x => html`<span><b>${pad(x[1])}</b>${x[0]}</span>`)}</div>`
    : html`<b class="bfc" role="timer" aria-label=${say}>${(c.d ? c.d + 'd ' : '') + pad(c.h) + 'h ' + pad(c.m) + 'm ' + pad(c.s) + 's'}</b>`;
}
const WA_NUMBER = '61468315677';
const ORDER_EMAIL = 'hello@stayoptml.com';
const PAYMENT_NOTE = 'Pay by PayID once we confirm your order. Details come by reply.';
const PAYID = '0408769377';
// Orders go straight into the OPTML POS (Supabase function submit_web_order):
//   stage "started" = the customer has typed a name and mobile at checkout but hasn't confirmed yet (saved quietly as they go,
//                     so a checkout that's abandoned still leaves us their details and cart);
//   stage "placed"  = they pressed Confirm your order (pending payment).
// WhatsApp still carries the whole order at the end, so a failed call never blocks the customer.
const POS_RPC = 'https://suhxeslmyugjedjqwgtz.supabase.co/rest/v1/rpc/submit_web_order';
const POS_KEY = 'sb_publishable_qnqBl5G9ybuh_9n9YpXSPw_kptUSiZi';
function posPayload(sh, o, stage) {
  return { ref: sh.ref, stage: stage || 'placed', wholesale: WHOLESALE, country: o.nz ? 'NZ' : 'AU', nz_ship: sh.nzShip,
    items: o.items.map(it => ({ sku: it.p.sku, name: it.p.name, pack: it.n, qty: it.qty, amount: it.amount })),
    subtotal: o.subtotal, code: o.codeActive ? sh.code : '', discount: o.discount, shipping: o.shipping, total: o.total,
    name: sh.name.trim(), phone: sh.phone.trim(), email: sh.email.trim(), street: sh.street.trim(), suburb: sh.suburb.trim(),
    region: sh.region, postcode: sh.postcode.trim(), notes: sh.notes.trim(), message: o.waText };
}
function postToPos(p, keepalive) {
  try {
    return fetch(POS_RPC, { method: 'POST', keepalive: !!keepalive, headers: { 'Content-Type': 'application/json', apikey: POS_KEY, Authorization: 'Bearer ' + POS_KEY }, body: JSON.stringify({ p }) })
      .then(r => r.ok ? r.json() : null).catch(() => null);
  } catch (e) { return Promise.resolve(null); }
}
const REPLY_NOTE = 'We reply within 30 minutes, 8am–8pm AEST.';
const SHOP_SAVED = ['cart', 'name', 'phone', 'email', 'street', 'suburb', 'region', 'postcode', 'notes', 'code', 'ref', 'sent', 'country', 'nzShip', 'lastOrder', 'placed', 'proof', 'done', 'paid1', 'link', 'linkFor'];
const SHOP_TYPES = { cart: 'object', lastOrder: 'object', placed: 'object', proof: 'object', sent: 'boolean', done: 'boolean', paid1: 'boolean' };   // every other saved field is text
const LINKS_KEY = 'optml-shop-links';   // link id → the order reference it was opened as, on this device
function applyCartLink(sh, L) {
  let used = {}; try { used = JSON.parse(localStorage.getItem(LINKS_KEY) || '{}') || {}; } catch (e) {}
  const was = L.id && typeof used[L.id] === 'string' ? used[L.id] : '';
  // This link's order is already placed here: leave it alone and show where it's up to.
  if (was && sh.placed && sh.placed.ref === was) { try { history.replaceState(null, '', location.pathname + location.search + '#/pay'); } catch (e) {} return; }
  // Opened again before ordering: same reference. Ordered from it before: a new order.
  const ref = /^OPT-[A-Z0-9]{4,10}$/.test(was) && !(sh.lastOrder && sh.lastOrder.ref === was) ? was : makeRef();
  const codes = parseCodes(DEFAULT_CODES);
  Object.assign(sh, { cart: Object.assign({}, L.cart), sent: false, placed: null, proof: null, done: false, paid1: false, ref,
    code: !SALE_ON && codes[L.code] ? L.code : '', codeInput: '', codeOpen: false, codeError: '', link: L.id || 'yes', linkFor: L.name });
  if (L.id) { used[L.id] = ref; try { localStorage.setItem(LINKS_KEY, JSON.stringify(used)); } catch (e) {} }
}
// The link the sender forwards. Wholesale prices only open from the wholesale address.
function cartLinkFor(sh, name, id) {
  const base = location.origin + location.pathname + (WHOLESALE && !WHOLESALE_SITE && !/^\/wholesale/i.test(location.pathname) ? '?wholesale' : '');
  const items = Object.keys(sh.cart).filter(k => sh.cart[k] > 0 && SHOP_BY_SKU[k.split(':')[0]]).sort().map(k => k + ':' + sh.cart[k]).join(',');
  const q = ['cart=' + items];
  if (sh.code && !SALE_ON) q.push('code=' + encodeURIComponent(sh.code));
  if (name) q.push('for=' + encodeURIComponent(name));
  q.push('id=' + id);
  return base + '#' + q.join('&');
}
// The two capsule products come as a bottle, not a vial, and have no bac water in the box.
const isCaps = sku => { const m = SKU_PROTOCOL[sku]; const p = m && PRODUCTS.find(x => x.id === m[0]); return !!p && isOral(p); };
const unitWord = (sku, n) => (isCaps(sku) ? 'bottle' : 'vial') + (n === 1 ? '' : 's');
const money = n => '$' + Math.round(n).toLocaleString('en-AU');
const moneyC = n => Math.abs(n - Math.round(n)) < 0.005 ? money(n) : '$' + n.toFixed(2);   // cents only when there are some

// Price list SKU -> WPDA protocol (and which vial size it is)
const SKU_PROTOCOL = {
  RE10: ['reta', 0], RE20: ['reta', 1], RE30: ['reta', 2], TI10: ['tirz', 0], TI20: ['tirz', 1], TI30: ['tirz', 2],
  TE10: ['tesa', 0], SL10: ['slu', 0], BP10: ['bpc', 0], TB10: ['tb', 0], KP10: ['kpv', 0], WO20: ['wolv', 0], BA50: ['bpcarg', 0],
  GH50: ['ghk', 0], GH100: ['ghk', 1], ME10: ['mt2', 0], GL70: ['glow', 0], KL80: ['klow', 0], MO10: ['mots', 0], MO40: ['mots', 1],
  NA1000: ['nad', 0], CJ10: ['cjc', 0], GH10: ['ghrp', 0], SK10: ['selank', 0], SX10: ['semax', 0], KI10: ['kiss', 0], DS10: ['dsip', 0]
};
const PROTOCOL_SKUS = {};
Object.keys(SKU_PROTOCOL).forEach(sku => { const [pid, idx] = SKU_PROTOCOL[sku]; (PROTOCOL_SKUS[pid] = PROTOCOL_SKUS[pid] || [])[idx] = sku; });

function splitName(name) {
  const m = String(name).match(/^(.*?)\s+(\d[\d.,]*\s*(?:mg|mcg|g|iu)\b.*)$/i);
  return m ? [m[1], m[2]] : [name, ''];
}

function defaultShop() {
  return { cart: {}, name: '', phone: '', email: '', street: '', suburb: '', region: '', postcode: '', notes: '', country: 'AU', nzShip: 'standard',
    touched: {}, code: '', codeInput: '', codeOpen: false, codeError: '', ref: makeRef(), sent: false, lastOrder: null, paid1: false, q: '', goal: 'all', copied: false, toast: '' };
}
function loadShop() {
  const sh = defaultShop();
  // Saved data of the wrong shape is dropped field by field; one bad value must never blank the site.
  try { const saved = JSON.parse(localStorage.getItem(SHOP_KEY) || 'null');
    if (saved && typeof saved === 'object') SHOP_SAVED.forEach(k => { const v = saved[k]; if (v !== undefined && v !== null && typeof v === (SHOP_TYPES[k] || 'string') && !Array.isArray(v)) sh[k] = v; }); } catch (e) {}
  const cart = {}; Object.keys(sh.cart).forEach(k => { const q = Math.floor(Number(sh.cart[k])); if (/^[A-Z0-9]+:(1|3|5|10)$/.test(k) && q >= 1 && (!WHOLESALE_SITE || TIERS.indexOf(+k.split(':')[1]) > -1)) cart[k] = Math.min(q, MAX_QTY); }); sh.cart = cart;
  if (!/^OPT-[A-Z0-9]{4,10}$/.test(sh.ref)) sh.ref = makeRef();
  if (sh.country !== 'NZ') sh.country = 'AU';
  if (sh.nzShip !== 'express') sh.nzShip = 'standard';
  if (sh.placed && !(typeof sh.placed.ref === 'string' && sh.placed.total >= 0)) { sh.placed = null; sh.proof = null; sh.done = false; sh.paid1 = false; }
  // a finished order clears after 12 hours, an unpaid placed one after 3 days, so the next visit starts a fresh order
  const age = sh.lastOrder && sh.lastOrder.at ? Date.now() - sh.lastOrder.at : 0;
  if ((sh.done && age > 12 * 3600e3) || (sh.placed && !sh.done && age > 72 * 3600e3) || (sh.sent && !sh.placed && age > 12 * 3600e3))
    Object.assign(sh, { cart: {}, sent: false, code: '', ref: makeRef(), placed: null, proof: null, done: false, paid1: false, link: '', linkFor: '' });
  if (CART_LINK) applyCartLink(sh, CART_LINK);
  return sh;
}

// Order maths and the WhatsApp message. The message format is the one the OPTML CRM's "paste web order" reads.
function computeOrder(sh, now) {
  const items = Object.keys(sh.cart).filter(k => sh.cart[k] > 0 && SHOP_BY_SKU[k.split(':')[0]]).map(key => {
    const bits = key.split(':'); const p = SHOP_BY_SKU[bits[0]]; const n = parseInt(bits[1], 10); const qty = sh.cart[key];
    const pack = n === 1 ? 'single vial' : n + '-vial pack';   // the words the POS reads in the WhatsApp message; never reword
    return { key, p, n, qty, amount: (p.prices[n] || 0) * qty, pack, show: isCaps(p.sku) ? pack.replace('vial', 'bottle') : pack };
  }).filter(it => it.p.prices[it.n] && (WHOLESALE || it.n !== 10));
  const subtotal = items.reduce((s, it) => s + it.amount, 0);
  const packCount = items.reduce((s, it) => s + it.qty, 0);
  const codes = parseCodes(DEFAULT_CODES);
  const rule = !SALE_ON && sh.code && codes[sh.code] ? codes[sh.code] : null;   // codes don't stack on sale prices
  const saleSaved = SALE_ON ? items.reduce((s, it) => s + Math.max(0, ((it.p.reg && it.p.reg[it.n]) || 0) * it.qty - it.amount), 0) : 0;
  // Codes never discount wholesale 10-vial packs (standing rule); the POS works the discount out the same way.
  const codeBase = items.reduce((s, it) => s + (it.n === 10 ? 0 : it.amount), 0);
  let discount = 0, codeNote = '', codeActive = false;
  if (rule) {
    if (subtotal > 0 && codeBase === 0) codeNote = sh.code + " doesn't apply to 10-vial packs.";
    else if (subtotal > 0 && subtotal >= rule.min) { discount = rule.fixed ? Math.min(rule.value, codeBase) : Math.round(codeBase * rule.value / 100); codeActive = true; codeNote = sh.code + ' applied: ' + (rule.fixed ? money(rule.value) : rule.value + '%') + ' off' + (codeBase < subtotal ? ' everything except 10-vial packs' : ''); }
    else codeNote = sh.code + ' works on orders over ' + money(rule.min) + '. Add ' + money(rule.min - subtotal) + ' more.';
  }
  const afterDiscount = Math.max(0, subtotal - discount);
  const nz = sh.country === 'NZ', nzExp = sh.nzShip === 'express';
  const shipFee = nz ? (nzExp ? 25 : 20) : SHIP_FLAT;
  const shipName = nz ? (nzExp ? 'NZ express shipping' : 'NZ standard shipping') : 'Express shipping';
  const freeShip = !nz && afterDiscount >= FREE_SHIP_AT;
  const shipping = items.length && !freeShip ? shipFee : 0;
  const total = afterDiscount + shipping;
  const remaining = Math.max(0, FREE_SHIP_AT - afterDiscount);
  const digits = sh.phone.replace(/\D/g, ''); const emailTrim = sh.email.trim();
  const ok = {
    name: sh.name.trim().length >= 2, phone: digits.length >= 8 && digits.length <= 13, email: !emailTrim || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrim),
    street: sh.street.trim().length >= 4, suburb: sh.suburb.trim().length >= 2, region: (nz ? NZ_REGIONS : STATES).indexOf(sh.region) >= 0, postcode: /^\d{4}$/.test(sh.postcode.trim())
  };
  const msgs = { name: 'Enter your full name', phone: nz ? 'Enter a mobile number, e.g. 021 123 4567' : 'Enter a mobile number, e.g. 0412 345 678', email: "That email doesn't look right",
    street: 'Enter your street address', suburb: 'Enter your suburb', region: nz ? 'Choose a region' : 'Choose a state', postcode: 'Enter a 4-digit postcode' };
  const names = { name: 'name', phone: 'mobile', email: 'email', street: 'street address', suburb: nz ? 'suburb / town' : 'suburb', region: nz ? 'region' : 'state', postcode: 'postcode' };
  const err = {}; Object.keys(ok).forEach(k => { err[k] = sh.touched[k] && !ok[k] ? msgs[k] : ''; });
  const pcState = nz ? '' : stateFromPostcode(sh.postcode.trim());
  const regionWarn = ok.postcode && ok.region && pcState && pcState !== sh.region ? 'Postcode ' + sh.postcode.trim() + ' is usually in ' + pcState + '. Double-check the state.' : '';
  const missing = Object.keys(ok).filter(k => !ok[k]).map(k => names[k]);
  const detailsOk = missing.length === 0 && items.length > 0;
  // message
  const when = new Date(now);
  const stamp = when.toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric' }) + ', ' + when.toLocaleTimeString('en-AU', { hour: 'numeric', minute: '2-digit' });
  const addr = [sh.street.trim(), [sh.suburb.trim(), sh.region, sh.postcode.trim()].filter(Boolean).join(' '), nz ? 'New Zealand' : 'Australia'].filter(Boolean);
  const W = 26; const FENCE = String.fromCharCode(96, 96, 96);
  const row = (label, value) => { const gap = W - label.length - value.length; return gap >= 1 ? label + ' '.repeat(gap) + value : label + '\n' + ' '.repeat(Math.max(0, W - value.length)) + value; };
  const mono = items.map(it => it.qty + '× ' + it.p.name + '\n' + row('   ' + it.pack, money(it.amount)))
    .concat(['-'.repeat(W), row('Subtotal', money(subtotal))])
    .concat(discount ? [row('Discount · ' + sh.code, '-' + money(discount))] : [])
    .concat([row(nz ? (nzExp ? 'NZ express' : 'NZ standard') : 'Express shipping', freeShip ? 'Free' : money(shipFee)), row('TOTAL', money(total) + ' AUD')])
    .join('\n');
  const lines = ['*optml*', '*' + (WHOLESALE ? 'WHOLESALE ORDER ' : 'ORDER ') + sh.ref + '*', stamp, '', FENCE + mono + FENCE, '', '*Bill to*', sh.name.trim(), sh.phone.trim()]
    .concat(emailTrim ? [emailTrim] : []).concat(['', '*Ship to*']).concat(addr)
    .concat(sh.notes.trim() ? ['Notes: ' + sh.notes.trim()] : [])
    .concat(['', '*Payment*', 'PayID — details sent on confirmation', 'Status: awaiting confirmation', '', '_Sent from the optml price list_']);
  const waText = lines.join('\n');
  const plainText = waText.replace(new RegExp('[*_' + String.fromCharCode(96) + ']', 'g'), '');
  return { items, subtotal, packCount, discount, codeNote, codeActive, rule, saleSaved, afterDiscount, nz, nzExp, shipFee, shipName, freeShip, shipping, total, remaining,
    ok, err, regionWarn, missing, detailsOk, waText, plainText,
    orderHref: 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(waText),
    emailHref: 'mailto:' + ORDER_EMAIL + '?subject=' + encodeURIComponent('optml order ' + sh.ref) + '&body=' + encodeURIComponent(plainText) };
}

function tierInfo(p, n, qty) {
  const save = n > 1 ? Math.round((1 - p.prices[n] / (p.prices[1] * n)) * 100) : 0;
  const saveAmt = n > 1 ? p.prices[1] * n - p.prices[n] : 0;
  const wasN = (p.was && p.was[n]) || 0;
  const onSale = wasN > p.prices[n];
  return { n, qty, price: money(p.prices[n]), was: onSale ? money(wasN) : '', label: n + ' ' + unitWord(p.sku, n),
    each: n > 1 ? money(Math.round(p.prices[n] / n)) + ' each' : '', saveAmt: SALE_ON && onSale ? 'Save ' + money(wasN - p.prices[n]) : saveAmt > 0 ? 'Save ' + money(saveAmt) : '',
    badge: onSale ? '−' + (SALE_ON ? SALE_OFF(1 - p.prices[n] / wasN) : Math.round((1 - p.prices[n] / wasN) * 100)) + '%' : (save >= 5 ? 'Save ' + save + '%' : '') };
}

function ShipCountdown() {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  // 2pm on the Gold Coast (UTC+10 all year), not 2pm on the customer's own clock: Perth is two hours behind, Sydney an hour ahead in summer.
  const AEST = 10 * 3600e3; const here = new Date(now + AEST);
  const ms = Date.UTC(here.getUTCFullYear(), here.getUTCMonth(), here.getUTCDate(), 14) - AEST - now;
  if (ms <= 0) return html`<span>Same-day dispatch before 2pm AEST. Orders now ship next business day.</span>`;
  const h = Math.floor(ms / 3600000), m = Math.floor((ms % 3600000) / 60000), s = Math.floor((ms % 60000) / 1000);
  return html`<span>Same-day dispatch: order within <b style="font-variant-numeric:tabular-nums">${(h ? h + 'h ' : '') + m + 'm' + (h ? '' : ' ' + s + 's')}</b></span>`;
}

// Offer to turn one or two single vials into a 3-pack when that saves money.
function packOffer(p, cart) {
  const q1 = cart[p.sku + ':1'] || 0;
  if (TIERS.indexOf(3) < 0 || !p.prices[3] || q1 < 1 || q1 > 2) return null;
  const save = p.prices[1] * 3 - p.prices[3]; const extra = p.prices[3] - p.prices[1] * q1;
  return save > 0 && extra > 0 ? { q1, save, extra } : null;
}
function PackNudge({ p, sh, bump, dark }) {
  const of = packOffer(p, sh.cart);
  if (!of) return null;
  return html`<button type="button" class=${'nudge' + (dark ? ' dark' : '')} onClick=${() => { bump(p.sku + ':1', -of.q1); bump(p.sku + ':3', 1); }}>
    <span><b>Make it a 3-pack</b> for ${money(of.extra)} more</span><i>Save ${money(of.save)}</i></button>`;
}
function bestTier(p) {
  const ts = TIERS.filter(n => n > 1 && p.prices[n]);
  const b = ts.length ? ts.reduce((a, n) => p.prices[n] / n < p.prices[a] / a ? n : a, ts[0]) : 0;
  return b && p.prices[b] / b < p.prices[1] ? b : 0;   // no "best value" when every pack costs the same per vial
}

// With onSel (the quick-add sheet) a tap chooses a pack and the sheet's button adds it; without, a tap adds straight away.
function Tiers({ p, sh, bump, compact, sel, onSel }) {
  const tiers = TIERS.filter(n => p.prices[n]); const bestN = compact ? 0 : bestTier(p);
  return html`<div class="tiers" style=${'grid-template-columns:repeat(' + tiers.length + ',minmax(0,1fr))'}>${tiers.map(n => {
    const key = p.sku + ':' + n; const t = tierInfo(p, n, sh.cart[key] || 0); const picked = !!onSel && sel === n;
    return t.qty ? html`<div class="tier on" role="group" aria-label=${t.label + ' of ' + p.name + ', ' + t.qty + ' in your order'}>
        <span class="tl">${t.label}${compact ? '' : ', ' + t.price}</span>
        <span class="stepper"><button type="button" aria-label=${'Remove one ' + t.label + ' of ' + p.name} onClick=${() => bump(key, -1)}>−</button><b>${t.qty}</b><button type="button" aria-label=${'Add another ' + t.label + ' of ' + p.name} onClick=${() => bump(key, 1)}>+</button></span>
      </div>`
      : html`<button type="button" class=${'tier' + (n === bestN ? ' best' : '') + (picked ? ' sel' : '')} aria-pressed=${onSel ? String(picked) : null} aria-label=${(onSel ? 'Choose ' : 'Add ') + t.label + ' of ' + p.name + ', ' + t.price + (n === bestN ? ', best value' : '')} onClick=${() => onSel ? onSel(picked ? 0 : n) : bump(key, 1)}>
        ${n === bestN ? html`<span class="tag">Best value</span>` : null}<span class="tl">${t.label}</span><span class="tp">${t.price}</span>
        <span class="tn">${n === 1 || SALE_ON ? (t.was ? html`<s>${t.was}</s>` : null) : t.each}</span>
        ${!compact && (n > 1 || SALE_ON) && t.saveAmt ? html`<span class="sv">${t.saveAmt}</span>` : null}
      </button>`;
  })}</div>`;
}

function groupProducts(list) {
  const groups = [], by = {};
  list.forEach(p => { const [base, strength] = splitName(p.name); const k = strength ? base + '|' + p.goal : p.sku;
    if (!by[k]) { by[k] = { key: k, base: strength ? base : p.name, goal: p.goal, items: [] }; groups.push(by[k]); }
    by[k].items.push({ p, strength }); });
  return groups;
}

// Wholesale site: the 10-pack price, what one works out to, and the retail price of one.
function wsPrice(p) {
  const price = p.prices[WS_PACK]; if (!price) return null;
  return { price, each: price / WS_PACK, rrp: p.prices[1] || 0, units: WS_PACK + ' ' + unitWord(p.sku, WS_PACK), key: p.sku + ':' + WS_PACK };
}
// Add button that turns into − n + once the pack is in the order.
function WsAdd({ p, w, sh, bump, big }) {
  const q = sh.cart[w.key] || 0;
  return q ? html`<div class=${'pbuy ws on' + (big ? ' big' : '')} role="group" aria-label=${p.name + ', ' + q + ' ' + WS_PACK + '-pack' + (q === 1 ? '' : 's') + ' in your order'}>
      <button type="button" aria-label=${'Remove one ' + WS_PACK + '-pack of ' + p.name} onClick=${() => bump(w.key, -1)}>−</button><b>${q}<span> in order</span></b><button type="button" aria-label=${'Add another ' + WS_PACK + '-pack of ' + p.name} onClick=${() => bump(w.key, 1)}>+</button></div>`
    : html`<button type="button" class=${'pbuy ws' + (big ? ' big' : '')} aria-label=${'Add a ' + WS_PACK + '-pack of ' + p.name + ' to your order, ' + money(w.price)} onClick=${() => bump(w.key, 1)}>Add ${WS_PACK}-pack${big ? html`<b>${money(w.price)}</b>` : null}</button>`;
}
function WsCard({ g, cur, sh, bump, onPick }) {
  const p = cur.p; const coa = COAS[p.sku]; const w = wsPrice(p); const photo = PRODUCT_PHOTOS[p.sku];
  const go = () => { location.hash = '#/p/' + p.sku; };
  return html`<article class=${'pcard wsc s-' + g.goal}>
    <div class="pmedia" onClick=${go}>
      ${photo ? html`<img class="pphoto" src=${photo} alt=${p.name + ' vial'} loading="lazy" />` : html`<img class="pglyph" src=${GOAL_ICONS[g.goal]} alt="" />`}
    </div>
    <div class="pbody">
      <a class="ptitle" href=${'#/p/' + p.sku}>${g.base}${g.items.length === 1 && cur.strength ? ' ' + cur.strength : ''}</a>
      <span class="psub">${coa ? html`<a class="pur-btn" href=${COA_BASE + coa[2]} target="_blank" rel="noopener" aria-label=${coa[0] + ' pure. Open the certificate of analysis for ' + p.name}><i class="okdot"></i>${coa[0]} pure<${Icon} name="ext" size=${12} /></a>` : 'Research peptide'}</span>
      ${g.items.length > 1 ? html`<div class="dose-row" role="group" aria-label=${g.base + ' strength'}>${g.items.map(x => html`<button type="button" class="dose-pill" aria-pressed=${String(x.p.sku === p.sku)} aria-label=${g.base + ' ' + x.strength} onClick=${() => onPick(g.key, x.p.sku)}>${x.strength}</button>`)}</div>` : null}
      ${w ? html`<div class="wsp" aria-label=${money(w.price) + ' for ' + w.units + ', ' + moneyC(w.each) + ' each. Retail price ' + money(w.rrp) + ' each'}>
          <div class="wsp-main"><b>${money(w.price)}</b><span>${moneyC(w.each)} each</span></div>
          <div class="wsp-rrp">RRP ${money(w.rrp)}</div></div>
        <${WsAdd} p=${p} w=${w} sh=${sh} bump=${bump} />` : html`<div class="wsp"><div class="wsp-rrp">Ask us for a 10-pack price</div></div>`}
    </div>
  </article>`;
}
// The same on a product's own page.
function WsBuy({ p, sh, bump }) {
  const w = wsPrice(p); if (!w) return null;
  const save = w.rrp > w.each ? Math.round((1 - w.each / w.rrp) * 100) : 0;
  return html`<div class="wsbuy">
    <div class="wsbuy-top"><div class="wsbuy-price"><b>${money(w.price)}</b><span>for ${w.units}</span></div>${save ? html`<span class="wsbuy-save">${save}% under RRP</span>` : null}</div>
    <dl class="wsbuy-facts"><div><dt>Each</dt><dd>${moneyC(w.each)}</dd></div><div><dt>RRP each</dt><dd>${money(w.rrp)}</dd></div><div><dt>Margin each</dt><dd>${moneyC(w.rrp - w.each)}</dd></div></dl>
    <${WsAdd} p=${p} w=${w} sh=${sh} bump=${bump} big />
  </div>`;
}

function ProductCard({ g, cur, sh, onOpen, bump, onPick }) {
  if (WHOLESALE_SITE) return html`<${WsCard} g=${g} cur=${cur} sh=${sh} bump=${bump} onPick=${onPick} />`;
  const p = cur.p; const coa = COAS[p.sku]; const t1 = tierInfo(p, 1, 0);
  const inOrder = g.items.reduce((a, x) => a + TIERS.reduce((b, n) => b + (sh.cart[x.p.sku + ':' + n] || 0), 0), 0);
  const photo = PRODUCT_PHOTOS[p.sku];
  return html`<article class=${'pcard s-' + g.goal + (SALE_ON ? ' bf' : '') + (SALE_ON && p.door ? ' door' : '')}>
    <div class="pmedia" onClick=${() => onOpen(g.key, p.sku)}>
      ${t1.was ? html`<span class="pflag">${SALE_ON && p.door ? html`<i>Doorbuster</i>` : null}${t1.badge}</span>` : null}
      ${photo ? html`<img class="pphoto" src=${photo} alt=${p.name + ' vial'} loading="lazy" />` : html`<img class="pglyph" src=${GOAL_ICONS[g.goal]} alt="" />`}
      <button type="button" class=${'padd' + (inOrder ? ' has' : '')} aria-label=${inOrder ? g.base + ': ' + inOrder + ' in your order. Change packs' : 'Choose a pack of ' + p.name}>${inOrder ? inOrder : '+'}</button>
    </div>
    <div class="pbody">
      <a class="ptitle" href=${'#/p/' + p.sku}>${g.base}${g.items.length === 1 && cur.strength ? ' ' + cur.strength : ''}</a>
      <span class="psub">${coa ? html`<a class="pur-btn" href=${COA_BASE + coa[2]} target="_blank" rel="noopener" aria-label=${coa[0] + ' pure. Open the certificate of analysis for ' + p.name}><i class="okdot"></i>${coa[0]} pure<${Icon} name="ext" size=${12} /></a>` : 'Research peptide'}</span>
      ${g.items.length > 1 ? html`<div class="dose-row" role="group" aria-label=${g.base + ' strength'}>${g.items.map(x => html`<button type="button" class="dose-pill" aria-pressed=${String(x.p.sku === p.sku)} aria-label=${g.base + ' ' + x.strength + ': choose a pack'} onClick=${() => onOpen(g.key, x.p.sku)}>${x.strength}</button>`)}</div>` : null}
      <button type="button" class="pbuy" aria-label=${'Add ' + p.name + ' to cart, from ' + t1.price + '. Choose a pack'} onClick=${() => onOpen(g.key, p.sku)}><span>Add to cart</span>${SALE_ON && t1.was ? html`<span class="pp"><s>${t1.was}</s><b>${t1.price}</b></span>` : html`<b>${t1.price}</b>`}</button>
    </div>
  </article>`;
}

// Bottom sheet opened by a card's + button: pick a pack for the chosen strength.
function QuickAdd({ g, cur, setPick, sh, bump, o, onClose }) {
  useEffect(() => {
    const k = e => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', k);
    const prev = document.body.style.overflow; document.body.style.overflow = 'hidden';
    const el = document.querySelector('.qa'); if (el) el.focus();
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = prev; };
  }, []);
  const p = cur.p; const coa = COAS[p.sku];
  // The pack the customer has tapped but not added yet. It survives a change of strength when that pack exists there.
  const [sel, setSel] = useState(0);
  const selN = sel && p.prices[sel] && !sh.cart[p.sku + ':' + sel] ? sel : 0;
  const add = () => { bump(p.sku + ':' + selN, 1); setSel(0); };
  return html`<div class="qa-back" onClick=${e => { if (e.target === e.currentTarget) onClose(); }}>
    <div class="qa" role="dialog" aria-modal="true" aria-label=${'Add ' + p.name + ' to your order'} tabindex="-1">
      <div class="qa-head"><img class=${PRODUCT_PHOTOS[p.sku] ? 'ph' : ''} src=${PRODUCT_PHOTOS[p.sku] || GOAL_ICONS[g.goal]} alt="" />
        <div class="grow"><h2>${g.base}${g.items.length === 1 && cur.strength ? ' ' + cur.strength : ''}</h2><div class="psub">${coa ? html`<a class="pur-btn" href=${COA_BASE + coa[2]} target="_blank" rel="noopener" aria-label=${coa[0] + ' pure. Open the certificate of analysis'}><i class="okdot"></i>${coa[0]} pure<${Icon} name="ext" size=${12} /></a>` : GOAL_LABELS[g.goal]}</div></div>
        <button type="button" class="qa-x" aria-label="Close" onClick=${onClose}>×</button></div>
      ${g.items.length > 1 ? html`<div class="dose-row" role="group" aria-label=${g.base + ' strength'}>${g.items.map(x => html`<button type="button" class="dose-pill lg" aria-pressed=${String(x.p.sku === p.sku)} onClick=${() => setPick(g.key, x.p.sku)}>${x.strength}</button>`)}</div>` : null}
      <${Tiers} p=${p} sh=${sh} bump=${bump} sel=${selN} onSel=${setSel} />
      <${PackNudge} p=${p} sh=${sh} bump=${bump} />
      ${isCaps(p.sku) ? null : html`<p class="qa-note"><img src="assets/features/auto.svg" alt="" />Bac water comes free in the box with every vial.</p>`}
      <div class="qa-foot">${selN
        ? html`<button type="button" class="btn" aria-label=${'Add ' + selN + ' ' + unitWord(p.sku, selN) + ' of ' + p.name + ' to cart, ' + money(p.prices[selN])} onClick=${add}>Add to cart<b>${money(p.prices[selN])}</b></button>`
        : o.packCount ? html`<a class="btn" href="#/order">View order, ${money(o.total)}</a>`
        : html`<button type="button" class="btn outline" onClick=${onClose}>Done</button>`}</div>
    </div>
  </div>`;
}

function TopSellers({ groups, current, pick, sh, onOpen, bump, onPick, title = 'Top sellers', skus = TOP_SELLERS, id = 'h-top' }) {
  const ref = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const sync = () => { const el = ref.current; if (el) setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 }); };
  useEffect(() => { sync(); window.addEventListener('resize', sync); return () => window.removeEventListener('resize', sync); }, []);
  const step = dir => { const el = ref.current; if (!el) return; const card = el.querySelector('.pcard'); const w = card ? card.getBoundingClientRect().width + 14 : 240;
    el.scrollBy({ left: dir * w * Math.max(1, Math.floor(el.clientWidth / w)), behavior: 'smooth' }); };
  const items = skus.map(sku => { const g = groups.find(x => x.items.some(i => i.p.sku === sku)); return g ? { g, top: g.items.find(i => i.p.sku === sku) } : null; }).filter(Boolean);
  if (!items.length) return null;
  return html`<section class="tsell" aria-labelledby=${id}>
    <div class="tsell-head"><h2 id=${id}>${title}${XMAS ? html` <span class="xmoji" aria-hidden="true">${id === 'h-top' ? '🎅' : '🎁'}</span>` : null}</h2>
      <div class="tsell-nav"><button type="button" aria-label=${'Previous ' + title.toLowerCase()} disabled=${edge.start} onClick=${() => step(-1)}><${Icon} name="back" size=${18} /></button><button type="button" aria-label=${'More ' + title.toLowerCase()} disabled=${edge.end} onClick=${() => step(1)}><${Icon} name="arrow" size=${18} /></button></div></div>
    <div class="tsell-track" ref=${ref} onScroll=${sync}>
      ${items.map(x => { const cur = pick[x.g.key] ? current(x.g) : x.top;
        return html`<${ProductCard} key=${x.g.key} g=${x.g} cur=${cur} sh=${sh} onOpen=${onOpen} bump=${bump} onPick=${onPick} />`; })}
    </div>
  </section>`;
}

function ShopSection({ sh, setSh, bump, o }) {
  const [pick, setPickRaw] = useState({});
  const [quick, setQuick] = useState(null);
  const setPick = (key, sku) => setPickRaw(s => Object.assign({}, s, { [key]: sku }));
  const q = sh.q.trim().toLowerCase();
  const list = SHOP_PRODUCTS.filter(p => (sh.goal === 'all' || p.goal === sh.goal) && (!q || (p.name + ' ' + p.sku + ' ' + GOAL_LABELS[p.goal] + ' ' + (INFO[p.sku] || '')).toLowerCase().includes(q)));
  const groups = groupProducts(list);
  const inCart = sku => TIERS.some(n => sh.cart[sku + ':' + n] > 0);
  const current = g => g.items.find(x => x.p.sku === pick[g.key]) || g.items.find(x => inCart(x.p.sku)) || g.items[0];
  const allGroups = groupProducts(SHOP_PRODUCTS);
  const qg = quick ? allGroups.find(g => g.key === quick) : null;
  const browsing = !q && sh.goal === 'all';
  const open = (key, sku) => { if (sku) setPick(key, sku); setQuick(key); };
  return html`<section id="shop" aria-labelledby="h-shop"><div class="wrap">
    ${browsing && SALE_DOORS.length ? html`<${TopSellers} groups=${allGroups} current=${current} pick=${pick} sh=${sh} onOpen=${open} title=${SALE.name + ' doorbusters'} skus=${SALE_DOORS} id="h-door" />` : null}
    ${browsing ? html`<${TopSellers} groups=${allGroups} current=${current} pick=${pick} sh=${sh} onOpen=${open} bump=${bump} onPick=${setPick} />` : null}
    <h2 id="h-shop" class=${browsing ? 'allhead' : 'sr'}>${WHOLESALE ? 'Wholesale price list' : 'All products'}${XMAS ? html` <span class="xmoji" aria-hidden="true">🎄</span>` : null}</h2>
    <div class="finder">
      <label class="field"><span class="sr">Search the price list</span><input class="input" type="search" placeholder="Search — reta, bpc, ghk…" value=${sh.q} onInput=${e => setSh({ q: e.target.value })} /></label>
      <div class="sticky-filters">
        <div class="scrollx" role="group" aria-label="Filter by goal">
          <button type="button" class="pill" aria-pressed=${String(sh.goal === 'all')} onClick=${() => setSh({ goal: 'all' })}>All</button>
          ${GOALS.map(g => html`<button type="button" class="pill" aria-pressed=${String(sh.goal === g)} onClick=${() => setSh({ goal: sh.goal === g ? 'all' : g })}><img src=${GOAL_ICONS[g]} alt="" />${GOAL_LABELS[g]}</button>`)}
        </div>
      </div>
    </div>
    ${WHOLESALE_SITE ? html`<p class="wsnote">Every price is for a pack of ${WS_PACK}. RRP is the retail price of one.</p>`
      : html`<p class="taphint"><span aria-hidden="true">+</span>Tap a product to choose ${TIERS.slice(0, -1).join(', ')} or ${TIERS[TIERS.length - 1]} vials.</p>`}
    <div class="pgrid">
      ${groups.map(g => html`<${ProductCard} key=${g.key} g=${g} cur=${current(g)} sh=${sh} onOpen=${open} bump=${bump} onPick=${setPick} />`)}
    </div>
    ${list.length === 0 ? html`<div class="empty" style="margin-top:12px">Nothing matches "${sh.q.trim()}". Try a compound name or clear the search.</div>` : null}
    <p class="listnote">${WHOLESALE_SITE ? 'Prices in AUD for a pack of ' + WS_PACK + '. Express shipping is free in Australia on every pack. New Zealand from $20.' : 'Prices in AUD' + (WHOLESALE ? '; 10-vial rates are wholesale only' : '') + '. Express shipping is $15 in Australia and free over $200. New Zealand from $20.'}</p>
    ${qg ? html`<${QuickAdd} g=${qg} cur=${current(qg)} setPick=${setPick} sh=${sh} bump=${bump} o=${o} onClose=${() => setQuick(null)} />` : null}
  </div></section>`;
}

function copyPay(v, k, setSh) {
  const done = () => { setSh({ copiedPay: k }); setTimeout(() => setSh({ copiedPay: '' }), 1800); };
  try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v).then(done, done); else done(); } catch (e) { done(); }
}
const fmtPayId = v => String(v).replace(/^(\d{4})(\d{3})(\d{3})$/, '$1 $2 $3');
// a finished order (sent to WhatsApp) means the next thing added starts a fresh order with a new reference
function freshOrder(s) { return s.done ? { ref: makeRef(), placed: null, proof: null, done: false, paid1: false, code: '', codeInput: '', link: '', linkFor: '' } : {}; }
// phone screenshots are shrunk to a JPEG (~200 KB) before upload
function shrinkImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file); const img = new Image();
    img.onload = () => {
      const k = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight)); const w = Math.round(img.naturalWidth * k), h = Math.round(img.naturalHeight * k);
      const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.drawImage(img, 0, 0, w, h); URL.revokeObjectURL(url);
      let q = 0.82, d = c.toDataURL('image/jpeg', q); while (d.length > 2400000 && q > 0.35) { q -= 0.15; d = c.toDataURL('image/jpeg', q); } resolve(d);
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("We couldn't read that file. Upload a screenshot or photo (PNG or JPG).")); };
    img.src = url;
  });
}
function uploadProof(id, token, image) {
  return fetch(POS_RPC.replace('submit_web_order', 'attach_payment_proof'), { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: POS_KEY, Authorization: 'Bearer ' + POS_KEY }, body: JSON.stringify({ p_id: id, p_token: token, p_image: image }) })
    .then(r => r.ok ? r.json() : null).then(j => !!(j && j.ok)).catch(() => false);
}

// Order flow: #/order cart → #/checkout your details → Place order (saved in the POS as pending payment) → #/pay PayID, screenshot, WhatsApp
// Green means done everywhere in the flow: a finished step, a filled-in field, unlocked shipping, a copied value, an uploaded screenshot.
function Tick({ size = 12 }) {
  return html`<svg width=${size} height=${size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7" /></svg>`;
}
const ORDER_STEPS = [['Cart', '#/order'], ['Details', '#/checkout'], ['Pay', '#/pay']];
// The three steps across the top of every order page. On the details step, Cart links back.
function OrderSteps({ step }) {
  return html`<ol class="orail" aria-label="Order progress">${ORDER_STEPS.map((s, i) => {
    const n = i + 1, done = n < step;
    const body = html`<span class="dot" aria-hidden="true">${done ? html`<${Tick} size=${14} />` : n}</span><span class="lb">${s[0]}${done ? html`<span class="sr">, done</span>` : null}</span>`;
    return html`<li class=${done ? 'done' : n === step ? 'now' : ''} aria-current=${n === step ? 'step' : null}>${done && step === 2 ? html`<a href=${s[1]}>${body}</a>` : html`<span class="st">${body}</span>`}</li>`; })}</ol>`;
}
function OrderHead({ step, title }) {
  return html`<header class="ohead"><${OrderSteps} step=${step} />${WHOLESALE ? html`<span class="otag">Wholesale order</span>` : null}<h1 id="h-order">${title}</h1></header>`;
}
function OrderTotals({ o, sh }) {
  return html`<div class="otot">
    ${o.saleSaved ? html`<div class="bfsave"><span>${SALE.name} saving</span><b>−${money(o.saleSaved)}</b></div>` : null}
    <div><span>Subtotal</span><b>${money(o.subtotal)}</b></div>
    ${o.discount ? html`<div class="disc"><span>Discount (${sh.code})</span><b>−${money(o.discount)}</b></div>` : null}
    <div class=${o.freeShip ? 'free' : ''}><span>${o.shipName}</span><b>${o.freeShip ? 'Free' : money(o.shipFee)}</b></div>
    <div class="grand"><span>Total</span><b>${money(o.total)} <small>AUD</small></b></div></div>`;
}
// The next step, always in reach: sits just above the tab bar until the end of the page.
function OrderBar({ total, children }) {
  return html`<div class="obar"><div class="obar-in"><span class="obar-t"><small>Total (AUD)</small><b>${money(total)}</b></span>${children}</div></div>`;
}
const emptyCart = (sh, setSh, lastItems) => html`<div class="oempty"><p>Your cart is empty. Tap any price in the list to add a pack.</p>
  ${lastItems.length ? html`<button type="button" class="btn" onClick=${() => { const c = {}; lastItems.forEach(it => { c[it.key] = it.qty; }); setSh(s => Object.assign(freshOrder(s), { cart: c, sent: false })); }}>Order again: ${lastItems.slice(0, 2).map(it => it.qty + '× ' + it.p.name).join(', ')}${lastItems.length > 2 ? ' + more' : ''}</button>` : html`<a class="btn" href="#/">Browse the price list</a>`}</div>`;

const cartLines = (o, bump, sh) => html`<ul class="olines" aria-label="In your cart">${o.items.map(it => html`<li class="oline">
  ${PRODUCT_PHOTOS[it.p.sku] ? html`<img class="oth" src=${PRODUCT_PHOTOS[it.p.sku]} alt="" loading="lazy" />` : html`<span class="oth"></span>`}
  <b class="on">${it.p.name}</b><b class="op">${money(it.amount)}</b>
  <span class="ok">${it.show}${it.qty > 1 ? ', ' + money(it.p.prices[it.n]) + ' each' : ''}</span>
  <span class="stepper lite"><button type="button" aria-label=${(it.qty > 1 ? 'One less ' : 'Remove ') + it.p.name + ' ' + it.show} onClick=${() => bump(it.key, -1)}>${it.qty > 1 ? '−' : html`<${Icon} name="trash" size=${15} />`}</button><b>${it.qty}</b><button type="button" aria-label=${'One more ' + it.p.name + ' ' + it.pack} onClick=${() => bump(it.key, 1)}>+</button></span>
  ${sh && it.key.split(':')[1] === '1' ? html`<${PackNudge} p=${it.p} sh=${sh} bump=${bump} />` : null}</li>`)}</ul>`;
const codeBox = (sh, setSh, o, applyCode) => html`<div class="ocode">${sh.code && !SALE_ON ? html`<div class="ocode-on">${o.codeActive ? html`<span class="tkc sm"><${Tick} size=${10} /></span>` : null}<span>${o.codeNote}</span><button type="button" class="linkbtn" onClick=${() => setSh({ code: '', codeOpen: false, codeError: '' })}>Remove<span class="sr"> code</span></button></div>`
  : sh.codeOpen ? html`<div class="row g8"><label class="grow"><span class="sr">Discount code</span><input class="input" placeholder="Discount code" autocapitalize="characters" autocomplete="off" value=${sh.codeInput} onInput=${e => setSh({ codeInput: e.target.value.toUpperCase(), codeError: '' })} onKeyDown=${e => { if (e.key === 'Enter') { e.preventDefault(); applyCode(); } }} /></label><button type="button" class="btn" onClick=${applyCode}>Apply</button></div>${sh.codeError ? html`<div class="oerr" role="alert">${sh.codeError}</div>` : null}`
  : SALE_ON ? html`<span class="tiny muted">${SALE.name} prices are already applied. Codes are paused until it ends.</span>`
  : html`<button type="button" class="linkbtn" onClick=${() => setSh({ codeOpen: true, codeError: '' })}>${SELLER ? 'Add a discount code' : 'Have a discount code?'}</button>`}</div>`;

// Payment link mode: the order goes out as a link. On a phone, Send link opens the share sheet (Messages, WhatsApp);
// elsewhere it copies the message. A new link id whenever the order changes, so an edited order is a new link.
function SendLink({ sh, setSh, o }) {
  const [name, setName] = useState('');
  const [done, setDone] = useState('');
  const sig = o.items.map(it => it.key + ':' + it.qty).sort().join(',') + '|' + (sh.code || '');
  const id = useMemo(() => Math.random().toString(36).slice(2, 8), [sig]);
  useEffect(() => setDone(''), [sig]);
  const who = name.trim().split(/\s+/)[0] || '';
  const url = cartLinkFor(sh, who, id);
  const text = 'Hi' + (who ? ' ' + who : '') + ", here's your order 😊\n\nTap the link to check it, add your delivery details and pay by PayID:\n" + url;
  const copy = (v, k) => { const ok = () => setDone(k); try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v).then(ok, ok); else ok(); } catch (e) { ok(); } };
  const send = async () => {
    if (navigator.share) { try { await navigator.share({ text }); setDone('sent'); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    copy(text, 'message');
  };
  const clear = () => { setSh({ cart: {}, code: '', codeInput: '', codeOpen: false, codeError: '' }); setName(''); setDone(''); window.scrollTo({ top: 0, behavior: 'instant' }); };
  return html`<div class="sendbox">
    <label class="field"><span>Their first name (optional)</span><input class="input" autocomplete="off" autocapitalize="words" placeholder="e.g. Sam" value=${name} onInput=${e => setName(e.target.value)} /></label>
    <div class="sendmsg" aria-label="The message they get">${text}</div>
    ${done ? html`<div class="onote ok" role="status"><span class="tkc"><${Tick} /></span><span>${done === 'sent' ? 'Sent. Their order arrives in the POS once they place it.' : done === 'link' ? 'Link copied.' : 'Message copied. Paste it to them.'}</span></div>` : null}
    <div class="row g8 wrapx"><button type="button" class="btn" onClick=${send}>Send link</button><button type="button" class="btn outline" onClick=${() => copy(url, 'link')}>Copy link</button>${done ? html`<button type="button" class="btn outline" onClick=${clear}>Start the next one</button>` : null}</div>
    <p class="oassure">They see these prices${sh.code && o.codeActive ? ' with ' + sh.code : ''}, worked out again when they open it. Shipping is added at checkout from their address.</p>
  </div>`;
}

// 1 · Cart
function OrderSection({ sh, setSh, bump, o, planReady }) {
  const applyCode = () => { const c = sh.codeInput.trim().toUpperCase(); if (!c) return; const codes = parseCodes(DEFAULT_CODES); if (codes[c]) setSh({ code: c, codeError: '', codeOpen: false, codeInput: '' }); else setSh({ codeError: "That code isn't valid. Check the spelling and try again." }); };
  const lastItems = sh.lastOrder && sh.lastOrder.cart ? Object.keys(sh.lastOrder.cart).map(k => { const b = k.split(':'); const p = SHOP_BY_SKU[b[0]]; const n = parseInt(b[1], 10); return p && p.prices[n] ? { key: k, qty: sh.lastOrder.cart[k], p, n } : null; }).filter(Boolean) : [];
  const waiting = sh.placed && !sh.done;
  if (SELLER) return html`<div class="wrap page" id="order"><div class="orderbox">
    <header class="ohead">${WHOLESALE ? html`<span class="otag">Wholesale order</span>` : null}<h1 id="h-order">Payment link</h1><p class="small muted" style="margin:0">Add their order, then send it. They check it, add their details and pay by PayID.</p></header>
    ${!o.items.length ? html`<div class="oempty"><p>Nothing in this order yet. Tap any price in the list to add a pack.</p><a class="btn" href="#/">Browse the price list</a></div>` : html`
      ${cartLines(o, bump)}
      <div class="ocard"><${OrderTotals} o=${o} sh=${sh} />${codeBox(sh, setSh, o, applyCode)}</div>
      <${SendLink} sh=${sh} setSh=${setSh} o=${o} />`}
  </div></div>`;
  return html`<div class="wrap page" id="order"><div class="orderbox">
    <${OrderHead} step=${1} title="Your cart" />
    ${sh.link && !sh.placed && o.items.length ? html`<div class="onote ok"><span class="tkc"><${Tick} /></span><span>${sh.linkFor ? 'Hi ' + sh.linkFor + '. ' : ''}Your order is ready. Check it, then tap Checkout to add your details and pay by PayID.</span></div>` : null}
    ${waiting ? html`<a class="onote" href="#/pay"><${Icon} name="bag" size=${18} /><span>Order ${sh.placed.ref} is placed and waiting for payment. <b>Go to payment</b></span><${Icon} name="chev" size=${16} /></a>` : null}
    ${sh.done && !o.items.length ? html`<a class="onote ok" href="#/pay"><span class="tkc"><${Tick} /></span><span>Order ${sh.placed ? sh.placed.ref : ''} is with us. We'll confirm on WhatsApp.</span><${Icon} name="chev" size=${16} /></a>` : null}
    ${!o.items.length ? emptyCart(sh, setSh, lastItems) : html`
      ${cartLines(o, bump, sh)}
      ${!o.nz ? html`<div class=${'oship' + (o.freeShip ? ' ok' : '')}>${o.freeShip ? html`<span class="tkc"><${Tick} /></span><b>Free express shipping unlocked</b>`
        : html`<span>Add <b>${money(o.remaining)}</b> more for free express shipping</span><div class="bar"><i style=${'width:' + Math.min(100, Math.round(o.afterDiscount / FREE_SHIP_AT * 100)) + '%'}></i></div>`}</div>` : null}
      <div class="ocard">
        <${OrderTotals} o=${o} sh=${sh} />
        ${codeBox(sh, setSh, o, applyCode)}
      </div>
      ${planReady ? html`<a class="onote" href="#/plan"><${Icon} name="plan" size=${18} /><span>The guide for these is ready in <b>My plan</b></span><${Icon} name="chev" size=${16} /></a>` : null}
      <p class="oassure">Nothing is charged on this site. You pay by PayID after you place the order.</p>
      <${OrderBar} total=${o.total}><a class="btn on-dark" href="#/checkout">${waiting ? 'Update order' : 'Checkout'}<${Icon} name="arrow" size=${18} /></a></${OrderBar}>`}
  </div></div>`;
}

// 2 · Your details: collapsed order summary + contact and address → Place order
function CheckoutPage({ sh, setSh, o, onSent }) {
  const [tried, setTried] = useState(false);
  const field = k => e => { const v = e.target.value; setSh(prev => { const next = { [k]: v }; if (k === 'postcode' && prev.country !== 'NZ' && /^\d{4}$/.test(v) && !prev.region) { const s = stateFromPostcode(v); if (s) next.region = s; } return next; }); };
  const blur = k => () => setSh(prev => ({ touched: Object.assign({}, prev.touched, { [k]: true }) }));
  // a green tick beside the label as soon as a field is filled in properly
  const lab = (k, label) => html`<span class="flab">${label}${o.ok[k] && String(sh[k] || '').trim() ? html`<i class="fok"><${Tick} size=${10} /><span class="sr"> done</span></i>` : null}</span>`;
  const inp = (k, label, extra = {}) => html`<label class="field">${lab(k, label)}<input class="input" id=${'f-' + k} style=${o.err[k] ? 'border-color:var(--bad)' : ''} value=${sh[k]} onInput=${field(k)} onBlur=${blur(k)} aria-invalid=${o.err[k] ? 'true' : 'false'} ...${extra} />${o.err[k] ? html`<small>${o.err[k]}</small>` : null}</label>`;
  // Save the checkout to the POS as "started" once there's a name and a mobile, and again whenever it changes, so an
  // order that never gets confirmed still reaches us. Sent a moment after typing stops, and when the page is left.
  const draftSig = o.items.length && o.ok.name && o.ok.phone && !sh.placed ? JSON.stringify([sh.ref, o.items.map(it => [it.key, it.qty]), sh.name.trim(), sh.phone.trim(), sh.email.trim(), sh.street.trim(), sh.suburb.trim(), sh.region, sh.postcode.trim(), sh.notes.trim(), sh.country, sh.nzShip, o.codeActive ? sh.code : '']) : '';
  const live = useRef(null); live.current = { sh, o, sig: draftSig };
  const draft = useRef({ sent: '', stop: false });
  const saveDraft = keep => { const c = live.current, d = draft.current; if (!c.sig || d.stop || c.sig === d.sent) return; d.sent = c.sig; postToPos(posPayload(c.sh, c.o, 'started'), keep); };
  useEffect(() => { if (!draftSig) return; const t = setTimeout(() => saveDraft(false), 1500); return () => clearTimeout(t); }, [draftSig]);
  useEffect(() => {
    const leave = () => saveDraft(true);
    const vis = () => { if (document.visibilityState === 'hidden') leave(); };
    window.addEventListener('pagehide', leave); document.addEventListener('visibilitychange', vis);
    return () => { window.removeEventListener('pagehide', leave); document.removeEventListener('visibilitychange', vis); leave(); };
  }, []);
  if (!o.items.length) return html`<div class="wrap page" id="order"><div class="orderbox"><${OrderHead} step=${2} title="Your details" /><div class="oempty"><p>Your cart is empty.</p><a class="btn" href="#/">Browse the price list</a></div></div></div>`;
  const place = async () => {
    if (sh.busy) return;
    if (!o.detailsOk) {
      setTried(true);
      setSh({ touched: { name: true, phone: true, email: true, street: true, suburb: true, region: true, postcode: true } });
      // take them to the first thing that's missing instead of leaving them at the button
      const first = ['name', 'phone', 'email', 'street', 'suburb', 'region', 'postcode'].find(k => !o.ok[k]);
      const el = first && document.getElementById('f-' + first);
      if (el) { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); try { el.focus({ preventScroll: true }); } catch (e) {} }
      return;
    }
    draft.current.stop = true;
    setSh({ busy: true, placeError: '' });
    const payload = posPayload(sh, o, 'placed');
    const r = await postToPos(payload);
    if (r && !r.ok && r.error === 'details') { draft.current.stop = false; setSh({ busy: false, placeError: 'Check your name and mobile number, then try again.' }); return; }
    // saved in the POS → pay page. If we couldn't reach it, carry on anyway: the pay page keeps retrying in the background
    // and the WhatsApp message at the end carries the whole order.
    setSh({ busy: false, placed: { id: r && r.ok ? r.id : '', token: r && r.ok ? (r.token || '') : '', ref: sh.ref, total: o.total, payid: (r && r.payid) || PAYID, at: Date.now(), text: o.waText, offline: !(r && r.ok), payload: r ? null : payload }, proof: null, done: false, paid1: false, upState: '', upError: '', upPreview: '' });
    onSent(o.items); location.hash = '#/pay';
  };
  const count = o.packCount;
  return html`<div class="wrap page" id="order"><div class="orderbox">
    <${OrderHead} step=${2} title="Your details" />
    <details class="osum">
      <summary><span class="osum-k"><${Icon} name="bag" size=${18} />Your order<i>${count} item${count === 1 ? '' : 's'}</i></span><b>${money(o.total)} AUD</b><span class="osum-c"><${Icon} name="chev" size=${16} /></span></summary>
      <div class="osum-b">
        <ul class="osum-l">${o.items.map(it => html`<li><span>${it.qty}× ${it.p.name}<small>${it.show}</small></span><b>${money(it.amount)}</b></li>`)}</ul>
        <${OrderTotals} o=${o} sh=${sh} />
        <a class="linkbtn" href="#/order">Edit cart</a>
      </div>
    </details>
    <div class="odetails">
      <section class="ofs" aria-labelledby="h-contact"><h2 id="h-contact">Contact</h2>
        <div class="fgrid light">
          ${inp('name', 'Full name', { autocomplete: 'name' })}
          ${inp('phone', 'Mobile', { autocomplete: 'tel', inputmode: 'tel' })}
          ${inp('email', 'Email (optional)', { autocomplete: 'email', inputmode: 'email' })}
        </div></section>
      <section class="ofs" aria-labelledby="h-addr">
        <div class="ofs-h"><h2 id="h-addr">Delivery address</h2>
          <div class="seg" role="group" aria-label="Shipping country"><button type="button" aria-pressed=${String(!o.nz)} onClick=${() => setSh(p => p.country === 'NZ' ? { country: 'AU', region: '' } : {})}>Australia</button><button type="button" aria-pressed=${String(o.nz)} onClick=${() => setSh(p => p.country !== 'NZ' ? { country: 'NZ', region: '' } : {})}>New Zealand</button></div></div>
        <div class="fgrid light">
          ${inp('street', 'Street address', { autocomplete: 'street-address' })}
          ${inp('suburb', o.nz ? 'Suburb / town' : 'Suburb', { autocomplete: 'address-level2' })}
          <div class="fpair"><label class="field">${lab('region', o.nz ? 'Region' : 'State')}<select class="select" id="f-region" style=${o.err.region ? 'border-color:var(--bad)' : ''} value=${sh.region} onChange=${field('region')} onBlur=${blur('region')}><option value="">Choose…</option>${(o.nz ? NZ_REGIONS : STATES).map(r => html`<option value=${r}>${r}</option>`)}</select>${o.err.region ? html`<small>${o.err.region}</small>` : null}</label>
          ${inp('postcode', 'Postcode', { autocomplete: 'postal-code', inputmode: 'numeric' })}</div>
        </div>
        ${o.regionWarn ? html`<div class="warn">${o.regionWarn}</div>` : null}
        ${o.nz ? html`<div class="seg" role="group" aria-label="NZ shipping"><button type="button" aria-pressed=${String(!o.nzExp)} onClick=${() => setSh({ nzShip: 'standard' })}>Standard · $20</button><button type="button" aria-pressed=${String(o.nzExp)} onClick=${() => setSh({ nzShip: 'express' })}>Express · $25</button></div>` : null}
        <label class="field"><span>Delivery notes (optional)</span><textarea class="textarea" value=${sh.notes} onInput=${field('notes')}></textarea></label>
      </section>
      ${SALE_PREVIEW ? html`<div class="warn">Preview only: the ${SALE.name} isn't live, so orders are switched off here. Open the site with ?bf=0 to leave the preview.</div>` : null}
      ${tried && !o.detailsOk ? html`<div class="oerr" role="alert">Still needed: ${o.missing.join(', ')}</div>` : null}
      ${sh.placeError ? html`<div class="warn" role="alert">${sh.placeError}</div>` : null}
      <p class="oassure">Next you'll see our PayID details. Nothing is charged on this site. Your details are saved as you fill them in, so we can help finish your order if you get stuck.</p>
    </div>
    <${OrderBar} total=${o.total}><button type="button" class="btn on-dark" disabled=${!!sh.busy || SALE_PREVIEW} onClick=${place}>${sh.busy ? 'Placing your order…' : html`Place order<${Icon} name="arrow" size=${18} />`}</button></${OrderBar}>
  </div></div>`;
}

// 3 · Pay: PayID details → payment screenshot → WhatsApp. One solid button at a time: the next thing to do.
function PayPage({ sh, setSh, hasPlan }) {
  const pl = sh.placed;
  // The POS couldn't be reached at Place order: keep trying while this page is open (and as soon as the phone is back online).
  useEffect(() => {
    if (!pl || !pl.offline || !pl.payload) return;
    let dead = false, n = 0, t = null;
    const attempt = async () => {
      if (dead) return;
      const r = await postToPos(pl.payload);
      if (dead) return;
      if (r && r.ok) { setSh(s => s.placed && s.placed.ref === pl.ref ? { placed: Object.assign({}, s.placed, { id: r.id, token: r.token || '', payid: r.payid || s.placed.payid, offline: false, payload: null }) } : {}); return; }
      if (r) { setSh(s => s.placed && s.placed.ref === pl.ref ? { placed: Object.assign({}, s.placed, { payload: null }) } : {}); return; }   // turned down, trying again won't help
      if (++n < 7) t = setTimeout(attempt, Math.min(60000, 4000 * Math.pow(2, n)));
    };
    t = setTimeout(attempt, 3000);
    const online = () => { clearTimeout(t); attempt(); };
    window.addEventListener('online', online);
    return () => { dead = true; clearTimeout(t); window.removeEventListener('online', online); };
  }, [pl && pl.ref, pl && pl.offline]);
  // …and once it's saved, upload the screenshot they'd already chosen.
  useEffect(() => {
    if (!pl || !pl.token || sh.upState !== 'local' || !sh.upPreview) return;
    setSh({ upState: 'busy' });
    uploadProof(pl.id, pl.token, sh.upPreview).then(ok => setSh(ok ? { upState: 'done', proof: { at: Date.now() } } : { upState: 'local' }));
  }, [pl && pl.token]);
  if (!pl) return html`<div class="wrap page" id="order"><div class="orderbox"><${OrderHead} step=${3} title="Pay by PayID" /><div class="oempty"><p>There's no order waiting for payment.</p><a class="btn" href="#/order">Go to your cart</a></div></div></div>`;
  const payid = pl.payid || PAYID; const proof = !!sh.proof;
  const pick = async e => {
    const f = e.target.files && e.target.files[0]; e.target.value = ''; if (!f) return;
    setSh({ upState: 'busy', upError: '' });
    try {
      const data = await shrinkImage(f); setSh({ upPreview: data });
      if (!pl.token) { setSh({ upState: 'local', proof: null }); return; }
      const ok = await uploadProof(pl.id, pl.token, data);
      setSh(ok ? { upState: 'done', proof: { at: Date.now() } } : { upState: 'error', upError: "The upload didn't go through. Try again, or send the screenshot in WhatsApp." });
    } catch (err) { setSh({ upState: 'error', upError: err.message || "We couldn't read that file." }); }
  };
  // The order summary that goes to WhatsApp. Wherever it says paid, it carries a tick.
  const shotLocal = sh.upState === 'local', saidPaid = proof || shotLocal || !!sh.paid1;
  const payLine = proof ? 'PayID — paid ✅ (screenshot uploaded)' : shotLocal ? 'PayID — paid ✅ (screenshot sent here)' : sh.paid1 ? 'PayID — paid ✅ (screenshot to follow)' : 'PayID — paying now';
  const body = String(pl.text || '').replace('PayID — details sent on confirmation\nStatus: awaiting confirmation', payLine);
  const hello = 'Hi! ' + (saidPaid ? "I've paid for order " : "Here's my order ") + pl.ref + ' (' + money(pl.total) + ' AUD)';
  const waText = (proof ? hello + ' ✅ Payment screenshot uploaded.' : shotLocal ? hello + ' ✅ Sending the screenshot here 📎' : sh.paid1 ? hello + ' ✅' : hello + '.') + '\n\n' + body;
  const waHref = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(waText);
  const finish = () => { setSh({ done: true, cart: {}, code: '', codeInput: '', sent: true }); setTimeout(() => window.scrollTo({ top: 0, behavior: 'instant' }), 60); };
  if (sh.done) return html`<div class="wrap page" id="order"><div class="orderbox">
      <${OrderHead} step=${4} title="Order sent" />
      <div class="oplaced"><span class="tkc lg"><${Tick} size=${18} /></span><div><b>Order ${pl.ref} is with us</b><span>${proof ? "We've got your order and your payment screenshot." : "We've got your order."}</span></div></div>
      <div class="osent"><p>${proof ? "We'll check the payment, confirm on WhatsApp and send it out." : "Once your payment lands we'll confirm on WhatsApp and send it out."} ${REPLY_NOTE}</p>
        <div class="row g8 wrapx"><a class="btn outline" href=${waHref} target="_blank" rel="noopener">Open WhatsApp again</a><button type="button" class="btn outline" onClick=${() => { setSh({ cart: {}, sent: false, code: '', codeInput: '', ref: makeRef(), placed: null, proof: null, done: false, paid1: false, upState: '', upPreview: '' }); location.hash = '#/'; }}>Start a new order</button></div>
        ${hasPlan ? html`<div class="guidecard"><b>Your guide is ready</b><p class="small">Exact units to draw for each compound, how to mix it with the bac water in the box, where to inject, and a daily tracker.</p><div class="row g8 wrapx"><a class="btn sm" href="#/plan">Open my tracker</a></div></div>` : null}
      </div></div></div>`;
  // where they're up to: 1 pay, 2 screenshot, 3 send
  const s1 = !!(sh.paid1 || proof || sh.upPreview), s2 = !!(proof || sh.upState === 'local');
  const next = !s1 ? 1 : !s2 ? 2 : 3;
  const cls = (n, done) => done ? 'done' : next === n ? 'now' : '';
  const num = (n, done) => html`<span class="pn" aria-hidden="true">${done ? html`<${Tick} size=${15} />` : n}</span>`;
  const copyBtn = (v, k, what) => html`<button type="button" class=${'pcopy' + (sh.copiedPay === k ? ' on' : '')} aria-label=${'Copy ' + what} onClick=${() => copyPay(v, k, setSh)}>${sh.copiedPay === k ? html`<${Tick} size=${12} />Copied` : 'Copy'}</button>`;
  const paid = () => { setSh({ paid1: true }); setTimeout(() => { const el = document.getElementById('pay-shot'); if (el) el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 80); };
  return html`<div class="wrap page" id="order"><div class="orderbox">
    <${OrderHead} step=${3} title="Pay by PayID" />
    <div class="oplaced"><span class="tkc lg"><${Tick} size=${18} /></span><div><b>Your order is placed</b><span>Three steps left: pay, add your screenshot, send it to us.</span></div></div>
    <ol class="psteps">
      <li class=${cls(1, s1)}>${num(1, s1)}
        <div class="pc"><h2>Make the payment</h2>
          <p>Open your banking app and pay <b>${money(pl.total)} AUD</b> to this PayID.</p>
          <div class="paybox" role="group" aria-label="Payment details">
            <div class="payrow"><span>PayID</span><b>${fmtPayId(payid)}</b>${copyBtn(payid, 'PayID', 'PayID')}</div>
            <div class="payrow"><span>Reference</span><b>${pl.ref}</b>${copyBtn(pl.ref, 'ref', 'reference')}</div>
            <div class="payrow"><span>Amount</span><b>${money(pl.total)} AUD</b>${copyBtn(String(Math.round(pl.total)), 'amt', 'amount')}</div>
          </div>
          <p class="tiny">Put the reference in the payment description so we can match it.</p>
          ${s1 ? html`<div class="pdone"><span class="tkc sm"><${Tick} size=${10} /></span>Paid</div>` : html`<button type="button" class="btn" onClick=${paid}>I've paid</button>`}
        </div></li>
      <li class=${cls(2, s2)} id="pay-shot">${num(2, s2)}
        <div class="pc"><h2>Add your payment screenshot</h2>
          <p>Screenshot the payment in your banking app and add it here.</p>
          ${sh.upPreview ? html`<img class="upthumb" src=${sh.upPreview} alt="Your payment screenshot" />` : null}
          ${proof ? html`<div class="pdone"><span class="tkc sm"><${Tick} size=${10} /></span>Screenshot received</div>` : null}
          <label class=${'btn' + (next === 2 ? '' : ' outline') + (sh.upState === 'busy' ? ' disabled' : '')}>${sh.upState === 'busy' ? 'Uploading…' : proof || sh.upPreview ? 'Choose a different screenshot' : 'Choose screenshot'}<input type="file" accept="image/*" onChange=${pick} style="display:none" disabled=${sh.upState === 'busy'} /></label>
          ${sh.upState === 'local' ? html`<p class="tiny">We couldn't save it here. Send this screenshot in WhatsApp after it opens.</p>` : null}
          ${sh.upError ? html`<div class="oerr" role="alert">${sh.upError}</div>` : null}
        </div></li>
      <li class=${cls(3, false)}>${num(3, false)}
        <div class="pc"><h2>Send it to us on WhatsApp</h2>
          <p>This sends us your order so we can confirm it and pack it. ${REPLY_NOTE}</p>
          <a class=${'btn' + (next === 3 ? '' : ' outline')} href=${waHref} target="_blank" rel="noopener" onClick=${finish}>Send to WhatsApp</a>
          ${!s2 ? html`<p class="tiny">Add your screenshot first so we can match the payment quickly. Paying later? You can still send the order now.</p>` : null}
        </div></li>
    </ol>
  </div></div>`;
}

function CartBar({ sh, o }) {
  if (!o.items.length) return null;
  const waiting = sh.placed && !sh.done;
  return html`<div class="tray screen" role="region" aria-label="Your order"><span>${o.packCount} pack${o.packCount === 1 ? '' : 's'} · ${money(o.total)} AUD</span>
    ${waiting ? html`<a class="btn sm on-dark" href="#/pay">Go to payment</a>` : html`<a class="btn sm on-dark" href="#/checkout">Checkout</a>`}</div>`;
}

function CoaSection({ goal }) {
  const [all, setAll] = useState(false);
  const withCoa = SHOP_PRODUCTS.filter(p => COAS[p.sku]);
  const shown = all ? withCoa : withCoa.slice(0, 8);
  const purities = withCoa.map(p => parseFloat(COAS[p.sku][0]));
  const pending = SHOP_PRODUCTS.filter(p => !COAS[p.sku]).map(p => p.name);
  return html`<div class="wrap page" id="coa">
    <div class="page-head"><h1>Every batch, independently tested.</h1>
      <p class="lead">${withCoa.length} compounds with batch certificates, purity ${Math.min.apply(null, purities).toFixed(2)}–${Math.max.apply(null, purities).toFixed(2)}%. Identity confirmed by HPLC-MS. Tap one to open the PDF.</p></div>
    <div class="coagrid">${shown.map(p => html`<a class="coacard" href=${COA_BASE + COAS[p.sku][2]} target="_blank" rel="noopener"><img src=${GOAL_ICONS[p.goal]} alt="" /><div class="grow"><b>${p.name}</b><div class="tiny muted">Tested ${COAS[p.sku][1]}</div></div><span class="pur">${COAS[p.sku][0]}</span></a>`)}</div>
    <div class="row g8 wrapx" style="margin-top:12px"><button type="button" class="btn sm outline" onClick=${() => setAll(!all)}>${all ? 'Show fewer' : 'Show all ' + withCoa.length + ' certificates'}</button>
      ${pending.length ? html`<a class="btn sm ghost" href=${'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent('Hi, could you please send the latest COA' + (pending.length > 1 ? 's' : '') + ' for ' + pending.join(', ') + '?')} target="_blank" rel="noopener">Request the other ${pending.length} on WhatsApp</a>` : null}</div>
  </div>`;
}
