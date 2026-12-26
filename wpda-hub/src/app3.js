// ================= Builder: plan details, compound editors, titration, sharing =================

function TitrationEditor({ m, onChange, pen }) {
  const L = computeLadder(m);
  const oral = L.oral, w = L.word;
  const unitLbl = m.unit === 'iu' ? 'IU' : 'mg';
  const setStep = (i, patch) => onChange({ steps: m.steps.map((s, j) => j === i ? Object.assign({}, s, patch) : s) });
  const addStep = () => { const last = m.steps[m.steps.length - 1] || { weeks: '4', weekly: '', freq: oral ? '7' : '1' }; const next = { weeks: '4', weekly: last.weekly, freq: last.freq }; if (oral) next.caps = last.caps || '1'; onChange({ steps: m.steps.concat([next]) }); };
  const delStep = i => onChange({ steps: m.steps.filter((_, j) => j !== i) });
  const need = ladderNeed(L);
  return html`<div class="stack g10">
    <div class="row g8" style="justify-content:space-between"><div class="lbl">${oral ? 'Dose by phase' : 'Titration · weekly dose by phase'}</div><span class="tiny muted">${L.totalWeeks ? L.totalWeeks + ' week' + (L.totalWeeks === 1 ? '' : 's') + ' planned' : 'Last phase ongoing'}</span></div>
    ${m.steps.map((s, i) => { const r = L.rows[i]; return html`<div class="tstep">
      <div class="row g8"><b style="color:var(--ink);font-size:14px">Phase ${i + 1}</b><span class="tiny muted grow">${r ? r.label : ''}</span>
        ${m.steps.length > 1 ? html`<button type="button" class="iconbtn sm" aria-label=${'Remove phase ' + (i + 1)} onClick=${() => delStep(i)}><${Icon} name="close" size=${16} /></button>` : null}</div>
      <div class="tgrid">
        <label class="field"><span>Weeks</span><input class="input" inputmode="numeric" placeholder="Ongoing" value=${s.weeks} onInput=${e => setStep(i, { weeks: e.target.value.replace(/[^\d]/g, '') })} /></label>
        ${oral ? html`<label class="field"><span>${capFirst(w)}s each time</span><input class="input" inputmode="decimal" placeholder="1" value=${s.caps === undefined ? '' : s.caps} onInput=${e => setStep(i, { caps: e.target.value })} /></label>`
          : html`<label class="field"><span>Weekly dose (${unitLbl})</span><input class="input" inputmode="decimal" placeholder=${m.unit === 'iu' ? '1500' : '2'} value=${s.weekly} onInput=${e => setStep(i, { weekly: e.target.value })} /></label>`}
        <label class="field"><span>How often</span><select class="select" value=${s.freq} onChange=${e => setStep(i, { freq: e.target.value })}>${FREQS.map(f => html`<option value=${f.v}>${f.label}</option>`)}</select></label>
      </div>
      ${oral ? (r && r.caps > 0 ? html`<div class="out">${r.perText !== '—' ? html`<b>${r.perText}</b> each time · ` : null}${countText(r.perWeek, w)} a week</div>` : html`<div class="tiny muted">Enter how many ${w}s each time.</div>`)
        : (r && r.units !== null ? html`<div class="row g12" style="align-items:center"><div class="out grow">${r.perText} per injection · ${pen ? 'dial' : 'draw'} <b>${pen ? clicksText(r.draw) : r.draw}</b></div></div>${pen ? html`<${Pen} units=${r.units} small />` : html`<${Syringe} units=${r.units} small />`}` : html`<div class="tiny muted">Enter a weekly dose to see the ${pen ? 'units to dial' : 'draw'}.</div>`)}
      ${r && (pen ? penWarn(r.units, m.ready, r.warn) : r.warn) ? html`<div class="warn">${pen ? penWarn(r.units, m.ready, r.warn) : r.warn}</div>` : null}
    </div>`; })}
    <div><button type="button" class="btn outline sm" onClick=${addStep}><${Icon} name="plus" size=${16} /> Add phase</button></div>
    ${need.big ? html`<div class="need" role="status"><div><b>${need.big}</b> ${need.rest}</div>${need.sub ? html`<span>${need.sub}</span>` : null}</div>` : html`<div class="need off"><span>${need.hint}</span></div>`}
  </div>`;
}

function ModelFields({ m, onChange, isCustom, pen }) {
  const wNum = num(m.water);
  const L = computeLadder(m);
  const oral = L.oral, w = L.word;
  const form = oral ? m.form : 'vial';
  const setForm = f => {
    if (f === form) return;
    if (f === 'vial') return onChange({ form: '', unit: m.unit === 'mcg' ? 'mg' : m.unit });
    // First time away from a vial, each phase starts at one a day; a count already typed is kept.
    onChange({ form: f, when: m.when === 'weekly' ? 'any' : m.when, steps: m.steps.map(s => s.caps !== undefined && s.caps !== '' ? s : Object.assign({}, s, { caps: '1', freq: num(s.weekly) > 0 ? s.freq : '7' })) });
  };
  return html`<div class="stack g16">
    ${isCustom ? html`<label class="field"><span>Compound name</span><input class="input" placeholder="e.g. Ipamorelin 5mg" value=${m.name} onInput=${e => onChange({ name: e.target.value })} /></label>
      <div class="field"><span>Comes as</span><div class="seg full" role="group" aria-label="Comes as">${[['vial', 'Vial'], ['caps', 'Capsules'], ['tabs', 'Tablets']].map(o => html`<button type="button" aria-pressed=${String(form === o[0])} onClick=${() => setForm(o[0])}>${o[1]}</button>`)}</div></div>` : null}
    <div class="fgrid">
      ${oral ? html`
      <div class="field"><span>Strength per ${w}</span><div class="row g8"><input class="input grow" inputmode="decimal" aria-label=${'Strength per ' + w} value=${m.vial} onInput=${e => onChange({ vial: e.target.value })} />
        <select class="select" style="width:96px" aria-label="Unit" value=${m.unit} onChange=${e => onChange({ unit: e.target.value })}><option value="mg">mg</option><option value="mcg">mcg</option><option value="iu">IU</option></select></div></div>
      <label class="field"><span>${capFirst(w)}s per bottle (optional)</span><input class="input" inputmode="numeric" placeholder="e.g. 60" value=${m.bottle || ''} onInput=${e => onChange({ bottle: e.target.value.replace(/[^\d]/g, '') })} /></label>` : html`
      <div class="field"><span>Vial strength</span><div class="row g8"><input class="input grow" inputmode="decimal" aria-label="Vial strength" value=${m.vial} onInput=${e => onChange({ vial: e.target.value })} />
        <select class="select" style="width:96px" aria-label="Unit" value=${m.unit} onChange=${e => onChange({ unit: e.target.value })}><option value="mg">mg</option><option value="iu">IU</option></select></div></div>
      ${isCustom ? html`<div class="field"><span>In the vial</span><div class="seg full" role="group" aria-label="In the vial"><button type="button" aria-pressed=${String(!m.ready)} onClick=${() => onChange({ ready: false })}>Powder to mix</button><button type="button" aria-pressed=${String(!!m.ready)} onClick=${() => onChange({ ready: true })}>Ready mixed</button></div></div>` : null}
      ${m.ready ? html`<label class="field"><span>Vial size (ml)</span><input class="input" inputmode="decimal" placeholder="e.g. 10" value=${m.water} onInput=${e => onChange({ water: e.target.value })} /></label>` : html`
      <div class="field"><span>Bac water added (ml)</span><div class="row g6 wrapx">${BAC_OPTIONS.map(v => html`<button type="button" class="pill" aria-pressed=${String(wNum === v)} onClick=${() => onChange({ water: String(v) })}>${v}ml</button>`)}
        <input class="input" style="width:84px" inputmode="decimal" aria-label="Other water volume (ml)" value=${m.water} onInput=${e => onChange({ water: e.target.value })} /></div></div>`}`}
      <label class="field"><span>Time of day</span><select class="select" value=${m.when} onChange=${e => onChange({ when: e.target.value })}>${WHENS.filter(x => !oral || x[0] !== 'weekly').map(x => html`<option value=${x[0]}>${x[1]}</option>`)}</select></label>
      ${oral ? null : html`<label class="field"><span>Injection site</span><select class="select" value=${m.site} onChange=${e => onChange({ site: e.target.value })}>${SITES.map(x => html`<option value=${x}>${x}</option>`)}</select></label>`}
    </div>
    ${!oral && L.conc ? html`<div class="okbox">${fmtAmt(num(m.vial), m.unit === 'iu' ? 'iu' : 'mg')} ${m.ready ? 'in a ' + m.water + 'ml vial' : '+ ' + m.water + 'ml water'} = <b>${L.conc}</b></div>` : null}
    <${TitrationEditor} m=${m} onChange=${onChange} pen=${pen} />
  </div>`;
}

// Price on the protocol for one compound: how many vials, the original price and the protocol price, each per vial.
// Typed by hand. The price list's prices sit underneath for reference, and the vial count defaults to what the protocol takes.
// The price boxes for one compound, typed by hand: how many vials (blank = what the full protocol takes), the original
// price and the protocol price, both per vial. Lives in the builder's Cost step.
function PriceFields({ it, st, set }) {
  const pr = (st.prices || {})[it.key] || {};
  const q = priceQty(it);
  const ref = priceRef(it, st);
  const put = (k, v) => set(s => ({ prices: Object.assign({}, s.prices, { [it.key]: Object.assign({}, (s.prices || {})[it.key], { [k]: v }) }) }));
  const dollars = (k, label) => html`<label class="field"><span>${label}</span><div class="money"><span aria-hidden="true">$</span><input class="input" inputmode="decimal" aria-label=${label + ' per ' + q.word + ' for ' + it.name + ', in dollars'} value=${pr[k] || ''} onInput=${e => put(k, e.target.value.replace(/[^\d.]/g, ''))} /></div></label>`;
  return html`<div class="stack g8">
    <div class="prgrid">
      <label class="field"><span>${capFirst(q.word)}s</span><input class="input" inputmode="numeric" placeholder=${String(q.n)} aria-label=${'Number of ' + q.word + 's of ' + it.name} value=${pr.n || ''} onInput=${e => put('n', e.target.value.replace(/[^\d]/g, ''))} /></label>
      ${dollars('was', 'Original price')}
      ${dollars('now', 'Protocol price')}
    </div>
    ${q.known && !pr.n ? html`<div class="tiny muted">${countOf(q.n, q.word)} is what the full protocol takes. Type another number to change it.</div>` : null}
    ${ref ? html`<div class="tiny muted">Price list: ${ref}</div>` : null}
  </div>`;
}

// Step 3 of the builder: a price for each compound, the total and what the client saves. Optional: with no prices
// the PDF and the web page leave the cost out.
function CostStep({ items, st, set }) {
  const pp = planPrice(items, st);
  if (!items.length) return html`<div class="empty">Add a compound in step 2 to price it.</div>`;
  return html`<div class="stack g10">
    ${items.map(it => { const line = priceLine(it, st); return html`<div class="item cost" style=${'--tint:' + GOAL_TINT[it.goal]}>
      <div class="ihead">${it.icon ? html`<img src=${it.icon} alt="" />` : html`<span class="av">${initials(it.name)}</span>`}
        <div class="grow" style="min-width:0"><div class="cname">${it.name}</div>
          <div class="tiny muted">${line ? countOf(line.n, line.word) + ' × ' + moneyC(line.each) + (line.was ? ' · original ' + moneyC(line.was) : '') : 'No price yet'}</div></div>
        ${line ? html`<div class="ctot"><b>${moneyC(line.total)}</b>${line.save > 0 ? html`<small>saves ${moneyC(line.save)}</small>` : null}</div>` : null}</div>
      <div class="ibody"><${PriceFields} it=${it} st=${st} set=${set} /></div></div>`; })}
    ${pp ? html`<div class="costsum" aria-live="polite">
      <div class="crow"><span><b>Total</b>${pp.save > 0 ? html`<small>Original price <s>${moneyC(pp.wasTotal)}</s></small>` : null}</span><b class="q">${moneyC(pp.total)}</b></div>
      ${pp.save > 0 ? html`<div class="csave"><b>Your client saves ${moneyC(pp.save)}</b>${pp.pct > 0 ? html`<span>${pp.pct}% off</span>` : null}</div>` : null}</div>` : null}
  </div>`;
}

function ItemEditor({ it, items, st, set, act }) {
  const open = st.openItem === it.key;
  // Compounds it can share a syringe with: injected on a syringe on the same days, the same times a day.
  const sched = x => { const w = x.week(1); return w && w.days ? w.days.join(',') + '/' + (w.perDay || 1) : ''; };
  const mates = it.oral || it.pen || !sched(it) ? [] : (items || []).filter(x => x.key !== it.key && !x.oral && !x.pen && sched(x) === sched(it) && unitsOf((x.week(1) || {}).draw) !== null);
  const sd = syringeDraws(it.syringe);
  const p = it.p;
  const w1 = it.week(1) || {};
  const summary = [it.vial && (it.vialLabel === 'Vial' ? it.vial + ' vial' : it.vial), it.water ? trimNum(it.water, 2) + 'ml water' : null, w1.dose && w1.dose !== '—' ? 'starts ' + w1.dose + (unitsOf(w1.draw) !== null ? ' → ' + doseVerb(it) + ' ' + String(w1.draw).split(' · ')[0] : '') : null, it.unitWord && w1.draw && w1.draw !== '—' ? w1.draw + ' ' + String(it.freqText).split(',')[0].toLowerCase() : null, it.pen ? 'pen' : null].filter(Boolean).join(' · ');
  return html`<div class="item" style=${'--tint:' + GOAL_TINT[it.goal]}>
    <div class="ihead">
      ${it.icon ? html`<img src=${it.icon} alt="" />` : html`<span class="av">${initials(it.name)}</span>`}
      <button type="button" class="grow" style="background:none;border:0;padding:0;text-align:left;cursor:pointer;min-width:0" aria-expanded=${String(open)} onClick=${() => set({ openItem: open ? null : it.key })}>
        <div style="font-weight:700;color:var(--ink);font-size:17px">${it.kind === 'custom' ? (it.model.name || 'New custom compound') : it.name}${it.kind === 'own' ? html` <span class="chip" style="font-size:10px;padding:3px 8px;vertical-align:2px">Own titration</span>` : null}</div>
        <div class="tiny muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${summary || 'Tap to set up'}</div></button>
      <button type="button" class="iconbtn sm" aria-label=${(open ? 'Collapse ' : 'Edit ') + it.name} onClick=${() => set({ openItem: open ? null : it.key })}><span style=${'display:inline-flex;transform:rotate(' + (open ? 90 : 0) + 'deg);transition:transform .15s'}><${Icon} name="arrow" size=${16} /></span></button>
      <button type="button" class="iconbtn sm" aria-label=${'Remove ' + it.name + ' from the plan'} onClick=${() => act.remove(it.key)}><${Icon} name="trash" size=${16} /></button>
    </div>
    ${open ? html`<div class="ibody">
      ${p && !it.oral ? html`<div class="seg" role="group" aria-label="Dosing"><button type="button" aria-pressed=${String(it.kind !== 'own')} onClick=${() => act.own(p.id, false)}>Standard ladder</button><button type="button" aria-pressed=${String(it.kind === 'own')} onClick=${() => act.own(p.id, true)}>My own titration</button></div>` : null}
      ${!it.oral ? html`<div class="stack g8"><div class="small" style="font-weight:600;color:var(--ink)">Injected with</div>
        <div class="seg" role="group" aria-label=${'How ' + it.name + ' is injected'}><button type="button" aria-pressed=${String(!it.pen)} onClick=${() => act.method(it.key, 'syringe')}>Syringe</button><button type="button" aria-pressed=${String(!!it.pen)} onClick=${() => act.method(it.key, 'pen')}>Peptide pen</button></div>
        ${mates.length ? html`<label class="field"><span>Syringe</span><select class="select" aria-label=${'Syringe for ' + it.name} value=${(st.mix || {})[it.key] || ''} onChange=${e => act.mix(it.key, e.target.value)}>
          <option value="">Its own syringe</option>${mates.map(x => html`<option value=${x.key}>Same syringe as ${x.name}</option>`)}</select></label>` : null}
        ${sd ? html`<div class="okbox">One syringe: ${sd.parts.map((p, i) => (i ? ', then ' : '') + p.it.name + ' to ' + fmtUnits(p.tot))} units.${sd.total > 100 ? ' Over 100 units, so it needs two syringes.' : ''}</div>` : null}
        ${it.pen ? html`<div class="tiny muted">Doses show as clicks to dial on a 3ml pen: 1 click is 0.01ml, the same as 1 unit on a syringe, up to ${PEN_MAX} clicks a dose. Each dose primes ${PEN_PRIME} clicks first, and the vial count allows for it.${it.cartFills > 1 ? ' Mixed with ' + trimNum(it.water || it.vialMl, 2) + 'ml, a vial fills the 3ml cartridge ' + it.cartFills + ' times.' : ''}</div>` : null}</div>` : null}
      ${it.kind === 'listed' ? html`
        ${p.sizes ? html`<div class="stack g8"><div class="small" style="font-weight:600;color:var(--ink)">Vial size</div><${Pills} label="Vial size" value=${it.sizeIdx} options=${p.sizes.map((s, i) => ({ v: i, label: s }))} onPick=${i => set(s => ({ sizeIdx: Object.assign({}, s.sizeIdx, { [p.id]: i }) }))} /></div>` : null}
        ${it.bacOk ? html`<div class="stack g8"><div class="small" style="font-weight:600;color:var(--ink)">Bac water added</div><${Pills} label="Bac water" value=${it.bac} options=${BAC_OPTIONS.map(v => ({ v, label: v + 'ml' }))} onPick=${v => set(s => ({ bac: Object.assign({}, s.bac, { [p.id]: v }) }))} /></div>` : null}
        ${it.conc ? html`<div class="okbox">${it.vial} + ${trimNum(it.water, 2)}ml water = <b>${it.conc}</b></div>` : null}
        ${protocolSupply(it).durText ? html`<div class="small" style="color:var(--ink);font-weight:600">Full protocol: ${protocolSupply(it).line}</div>` : null}
        <${Ladder} rows=${it.rows} syringes=${!it.oral} pen=${!!it.pen} />` : null}
      ${it.kind === 'own' ? html`<${ModelFields} m=${it.model} pen=${!!it.pen} onChange=${patch => act.model(it.key, patch)} />` : null}
      ${it.kind === 'custom' ? html`<${ModelFields} m=${it.model} isCustom pen=${!!it.pen} onChange=${patch => act.model(it.key, patch)} />` : null}
      <label class="field"><span>Notes for this compound (shown in the export)</span><textarea class="textarea" placeholder="e.g. Take with food if nauseous. Check in after week 4." value=${st.inotes[it.key] || ''} onInput=${e => { const v = e.target.value; set(s => ({ inotes: Object.assign({}, s.inotes, { [it.key]: v }) })); }}></textarea></label>
    </div>` : null}
  </div>`;
}

function planLink(st, base) {
  // A plan starts the day its first dose is ticked, so the day this device started stays behind and whoever opens the link starts fresh.
  return (base || location.origin + location.pathname) + '#plan=' + encodePlan(planPayload(Object.assign({}, st, { start: '' })));
}

function Builder({ st, set, items, act }) {
  const [copied, setCopied] = useState('');
  const [confirmClear, setConfirmClear] = useState(false);
  const link = items.length ? planLink(st) : '';
  const injPerWeek = items.reduce((a, it) => { const w = it.week(1); return a + (it.oral || !w ? 0 : w.days.length * (w.perDay || 1)); }, 0);
  const inj = items.filter(it => !it.oral);
  const allMethod = !inj.length ? '' : inj.every(it => it.pen) ? 'pen' : inj.every(it => !it.pen) ? 'syringe' : 'mixed';
  const pp = planPrice(items, st);
  const shareText = (st.client ? st.client + ', here' : 'Here') + ' is your protocol' + (st.by ? ' from ' + st.by : '') + '. Open it to see your doses, mixing and injection guide, and a daily tracker:';
  const copy = () => {
    const done = () => { setCopied('Link copied'); setTimeout(() => setCopied(''), 2200); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(done, () => setCopied('Select and copy the link below'));
    else setCopied('Select and copy the link below');
  };
  const share = () => { if (navigator.share) navigator.share({ title: 'Your protocol · optml', text: shareText, url: link }).catch(() => {}); else copy(); };
  return html`<section class="blk" id="build" aria-labelledby="h-build"><div class="wrap">
    <div class="sec-head"><h2 id="h-build">Build a protocol in four steps</h2>
      <p class="lead">Pick from the range or add anything that is not on the list, set weekly doses and titrations, add your prices, then export a client-ready PDF or send a link with a built-in daily tracker.</p></div>
    ${st.shared ? html`<div class="banner"><b style="color:var(--ink);font-size:17px">${st.client ? 'Protocol for ' + st.client : 'A protocol was shared with you'}${st.by ? ' · prepared by ' + st.by : ''}</b>
      <p class="small">Everything below is your plan. Your daily tracker is at the top of the page, and you can export the full PDF guide any time.</p>
      <div class="row g8 wrapx"><button type="button" class="btn sm" onClick=${() => printDoc()}><${Icon} name="print" size=${16} /> Export PDF</button><a class="btn sm outline" href="#/plan">Open my tracker</a>
      ${act.hasPrev ? html`<button type="button" class="btn sm ghost" onClick=${act.restorePrev}>Restore my previous draft</button>` : null}</div></div>` : null}

    <div class="bstep"><span class="n">1</span><div class="stack g12"><div><h3>Who it is for</h3><p class="small muted">Appears on the cover of the PDF and in the shared link.</p></div>
      <div class="fgrid">
        <label class="field"><span>Client name</span><input class="input" autocomplete="off" placeholder="e.g. Sarah M" value=${st.client} onInput=${e => set({ client: e.target.value })} /></label>
        <label class="field"><span>Prepared by</span><input class="input" placeholder="Your name or clinic" value=${st.by} onInput=${e => set({ by: e.target.value })} /></label>
      </div>
      <label class="field"><span>Notes for the client</span><textarea class="textarea" placeholder="Goals, check-in dates, bloodwork reminders, anything they should know." value=${st.notes} onInput=${e => set({ notes: e.target.value })}></textarea></label>
    </div></div>

    <div class="bstep"><span class="n">2</span><div class="stack g16"><div><h3>Compounds and doses</h3><p class="small muted">Tap to add from the range. Switch any compound to your own titration, or add one that is not on the list.</p></div>
      <div class="picker" role="group" aria-label="Add compounds from the range">${PRODUCTS.map(p => { const on = st.order.indexOf(p.id) > -1; return html`<button type="button" class="pill" aria-pressed=${String(on)} onClick=${() => act.add(p.id)}><img src=${GOAL_ICONS[p.goal]} alt="" />${p.name}</button>`; })}</div>
      <div class="row g8 wrapx"><button type="button" class="btn outline" onClick=${act.addCustom}><${Icon} name="plus" size=${16} /> Add a compound not on the list</button>
        <button type="button" class="btn ghost" onClick=${() => act.add('stack')}>Add the metabolic recomp stack</button></div>
      ${inj.length ? html`<div class="methodrow"><span class="small" style="font-weight:600;color:var(--ink)">Inject with</span>
        <div class="seg" role="group" aria-label="Inject every compound with"><button type="button" aria-pressed=${String(allMethod === 'syringe')} onClick=${() => act.methodAll('syringe')}>Syringe</button><button type="button" aria-pressed=${String(allMethod === 'pen')} onClick=${() => act.methodAll('pen')}>Peptide pen</button></div>
        ${allMethod === 'mixed' ? html`<span class="tiny muted">Some of each. Change one inside its card.</span>` : null}</div>` : null}
      ${items.length ? html`<div class="stack g10">${items.map(it => html`<${ItemEditor} key=${it.key} it=${it} items=${items} st=${st} set=${set} act=${act} />`)}</div>`
        : html`<div class="empty">Nothing in the plan yet. Tap a compound above, add one from the catalogue, or add a custom compound.</div>`}
    </div></div>

    <div class="bstep" id="cost"><span class="n">3</span><div class="stack g16"><div><h3>Cost</h3><p class="small muted">Optional. Type your price per vial for each compound and the original price it saves on. Your client sees the cost and the saving in the PDF and on the web page. Leave it blank to send the protocol without a price.</p></div>
      <${CostStep} items=${items} st=${st} set=${set} />
    </div></div>

    <div class="bstep"><span class="n">4</span><div class="stack g16"><div><h3>Export and share</h3><p class="small muted">The PDF and the web page both hold the plan, a four-week tracker, a supplies list and the full mixing and injection guide. The web page goes out as a link with a preview, fits any screen and has boxes to tick. Share link opens this site with the plan loaded and a daily tracker.</p></div>
      ${items.length ? html`<div class="summary"><span>${items.length} compound${items.length === 1 ? '' : 's'}</span><span>${injPerWeek} injection${injPerWeek === 1 ? '' : 's'} a week to start</span>${allMethod === 'pen' ? html`<span>Peptide pen</span>` : null}${pp ? html`<span>${moneyC(pp.total)}${pp.save > 0 ? ' · saves ' + moneyC(pp.save) : ''}</span>` : null}</div>
      <div class="needlist"><div class="lbl">What the full protocol takes</div>
        ${items.map(it => { const ps = protocolSupply(it); return html`<div class="nrow"><span><b>${it.name}</b><small>${[it.vial && it.vial !== '—' ? (it.oral ? it.vial : it.vial + ' vial') : '', ps.durText].filter(Boolean).join(' · ')}</small></span>
          <span class="q">${ps.count ? html`<b>${ps.text}</b>${ps.more || ps.forText ? html`<small>${ps.more || ps.forText}</small>` : null}` : html`<small>${it.kind === 'listed' ? 'Depends on your dose' : 'Add weeks and a dose'}</small>`}</span></div>`; })}
      </div>` : null}
      <div class="row g8 wrapx">
        <button type="button" class="btn" disabled=${!items.length} onClick=${() => printDoc()}><${Icon} name="print" size=${16} /> Export PDF</button>
        <button type="button" class="btn outline" disabled=${!items.length} onClick=${() => exportWeb(st, act.flash)}><${Icon} name="share" size=${16} /> Send web page</button>
        <button type="button" class="btn outline" disabled=${!items.length} onClick=${share}><${Icon} name="link" size=${16} /> Share link</button>
        <button type="button" class="btn ghost" disabled=${!items.length} onClick=${copy}>${copied || 'Copy link'}</button>
        <button type="button" class="btn ghost" disabled=${!items.length} aria-pressed=${String(st.preview)} onClick=${() => set({ preview: !st.preview })}><${Icon} name="eye" size=${16} /> ${st.preview ? 'Hide preview' : 'Preview document'}</button>
      </div>
      ${items.length ? html`<div class="row g8 wrapx">
        <a class="btn sm soft" href=${'https://wa.me/?text=' + encodeURIComponent(shareText + ' ' + link)} target="_blank" rel="noopener">WhatsApp</a>
        <a class="btn sm soft" href=${'sms:?&body=' + encodeURIComponent(shareText + ' ' + link)}>Text message</a>
        <a class="btn sm soft" href=${'mailto:?subject=' + encodeURIComponent('Your protocol') + '&body=' + encodeURIComponent(shareText + '\n\n' + link)}>Email</a>
      </div>` : null}
      ${copied && copied.startsWith('Select') ? html`<input class="input" readonly value=${link} onFocus=${e => e.target.select()} aria-label="Shareable link" />` : null}
      <p class="tiny muted">On a phone, choose "Save as PDF" in the print screen. Plans save automatically in this browser.</p>
      ${items.length ? html`<div>${confirmClear ? html`<div class="row g8 wrapx"><span class="small">Clear every compound and detail?</span><button type="button" class="btn sm danger outline" onClick=${() => { act.clear(); setConfirmClear(false); }}>Yes, clear the plan</button><button type="button" class="btn sm ghost" onClick=${() => setConfirmClear(false)}>Keep it</button></div>`
        : html`<button type="button" class="btn sm ghost danger" onClick=${() => setConfirmClear(true)}><${Icon} name="trash" size=${16} /> Clear plan</button>`}</div>` : null}
    </div></div>
  </div></section>`;
}
