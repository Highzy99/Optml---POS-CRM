// ================= Export document (screen preview + print/PDF) =================

function supplyPlan(items) {
  // First four weeks: injections, vials, water. A course shorter than four weeks stops where it ends.
  let injections = 0, vials = 0, mixVials = 0, water = 0;   // mixVials: the ones you mix yourself (bac water, a syringe and swabs each)
  const lines = items.map(it => {
    const sup = protocolSupply(it);
    const last = sup.dur && !sup.dur.open ? Math.min(4, sup.dur.max) : 4;
    if (it.oral) {
      let caps = 0;
      for (let wk = 1; wk <= last && caps !== null; wk++) { const c = it.capsAt ? it.capsAt(wk) : null; caps = c > 0 ? caps + c : null; }
      return { it, inj: 0, vials: null, caps: caps ? Math.ceil(caps - 1e-9) : null, sup };
    }
    let inj = 0, amount = 0, amountKnown = true;
    for (let wk = 1; wk <= last; wk++) {
      const w = it.week(wk);
      if (!w) continue;
      const n = w.days.length * (w.perDay || 1);
      inj += n;
      if (w.weekly > 0) amount += w.weekly; else amountKnown = false;
    }
    const vialAmt = it.kind === 'listed' ? (vialStrength(it.p, it.sizeIdx || 0) || {}).v : num(it.model && it.model.vial);
    const nv = amountKnown && vialAmt > 0 ? Math.max(1, Math.ceil(amount / vialAmt - 1e-9)) : 1;
    const mix = it.ready ? 0 : nv;
    injections += inj; vials += nv; mixVials += mix; water += mix * (it.water || 0);
    return { it, inj, vials: nv, sup };
  });
  return { lines, injections, vials, mixVials, water, syringes: injections + mixVials, swabs: injections + mixVials * 2 };
}

function DocSyringeRow({ label, units }) {
  return html`<div class="stack g4" style="max-width:340px"><div class="tiny" style="font-weight:600;color:var(--ink)">${label}</div><${Syringe} units=${units} /><div class="syr-scale"><span>0</span><span>25</span><span>50</span><span>75</span><span>100</span></div></div>`;
}

// Cards go in rows of two. A row never splits across pages, and a heading stays with its first row.
function CardRows({ head, list, card }) {
  const rows = [];
  for (let i = 0; i < list.length; i += 2) rows.push(list.slice(i, i + 2));
  if (!rows.length) return head || null;
  return rows.map((r, i) => {
    const row = html`<div class="row2">${r.map(card)}${r.length === 1 ? html`<div class="ghost"></div>` : null}</div>`;
    return i === 0 && head ? html`<div class="keep">${head}${row}</div>` : row;
  });
}

function printDoc() { window.print(); }

// Links that stay live in the saved PDF: the batch certificate (COA) for the size in the plan, and its page on the price list.
function docLinks(it, st) {
  if (!it.p) return null;
  const idx = (st.sizeIdx && st.sizeIdx[it.p.id]) || 0;
  const sku = Object.keys(SKU_PROTOCOL).find(k => SKU_PROTOCOL[k][0] === it.p.id && SKU_PROTOCOL[k][1] === idx) || Object.keys(SKU_PROTOCOL).find(k => SKU_PROTOCOL[k][0] === it.p.id);
  if (!sku) return null;
  const coa = COAS[sku], page = 'https://stayoptml.vercel.app/#/p/' + sku;
  // The address is printed in full so it can be read, highlighted and copied from the PDF, as well as tapped.
  return html`<div class="dlinks">${coa ? html`<div><b>Certificate of analysis (COA)</b><span>${coa[0]} pure, tested ${coa[1]}</span><a href=${COA_BASE + coa[2]} target="_blank" rel="noopener">${COA_BASE + coa[2]}</a></div>` : null}
    <div><b>Product page</b><a href=${page} target="_blank" rel="noopener">${page}</a></div></div>`;
}
function Doc({ st, items }) {
  if (!items.length) return null;
  const generated = new Date();
  const sup = supplyPlan(items);
  const title = st.client ? 'Protocol for ' + st.client : 'Your protocol';
  const groups = WHENS.map(w => ({ key: w[0], label: w[1], items: items.filter(i => i.when === w[0]) })).filter(g => g.items.length);
  const firstDraw = it => { const w = it.week(1); return w ? w.draw : ''; };
  const dayHead = (wk, i) => 'Day ' + ((wk - 1) * 7 + i + 1);
  return html`<div class=${'doc' + (st.preview ? ' show' : '')} aria-label="Protocol document preview"><div class="wrap"><div class="paper">

    <div class="dpage">
      <div class="cover">
        <div class="row g12" style="justify-content:space-between"><img src="assets/brand/wordmark-dark.svg" alt="World Peptide Dosage Association" style="height:30px;width:auto" /><img src="assets/brand/label-circle.png" alt="" style="width:64px;height:64px" /></div>
        <div class="stack g8"><div class="lbl">Peptide protocol</div><h1>${title}</h1>
          <div class="dmeta">${st.by ? html`<span><b>Prepared by</b> ${st.by}</span>` : null}<span><b>Created</b> ${fmtLong(generated)}</span></div></div>
      </div>
      <div class="keep"><h3 class="dh3">At a glance</h3>
      <div class="tblwrap"><table class="tbl"><thead><tr><th scope="col">Compound</th><th scope="col">Vial and water</th><th scope="col">First dose</th><th scope="col">Draw</th><th scope="col">When</th></tr></thead>
        <tbody>${items.map(it => { const w = it.week(1); return html`<tr><td><b style="color:var(--ink)">${it.name}</b>${it.kind === 'own' ? html`<div class="tiny muted">Custom titration</div>` : null}</td><td>${it.oral ? it.vial : it.vial + (it.water ? ' + ' + trimNum(it.water, 2) + 'ml' : '')}</td><td>${w ? w.dose : '—'}</td><td><b style="color:var(--ink)">${w ? (unitsOf(w.draw) !== null ? String(w.draw).split(' · ')[0] : w.draw) : '—'}</b></td><td>${it.whenLabel}<div class="tiny muted">${it.freqText}</div></td></tr>`; })}</tbody></table></div></div>
      ${st.notes ? html`<div class="keep"><h3 class="dh3">Notes from ${st.by || 'your practitioner'}</h3><div class="note" style="white-space:pre-line">${st.notes}</div></div>` : null}
      <div class="keep"><h3 class="dh3">Your first five steps</h3>
      <ul class="checks">
        <li><span class="box"></span><span>Check your supplies against the next page.${sup.mixVials ? ' Bacteriostatic water comes free with every optml vial.' : ''}</span></li>
        ${sup.mixVials ? html`<li><span class="box"></span><span>Mix each vial with the volume of bac water shown for it (step-by-step guide near the end). Label it with the date.</span></li>` : null}
        <li><span class="box"></span><span>Learn to read the syringe: 100 units is 1ml, every unit is 0.01ml.</span></li>
        <li><span class="box"></span><span>First injection: ${items.filter(i => !i.oral).map(i => i.name + ' ' + firstDraw(i).split(' · ')[0]).join(', ') || 'see your plan'}.</span></li>
        <li><span class="box"></span><span>Tick each dose off in the four-week tracker and rotate your injection site every time.</span></li>
      </ul>
      <p class="dfoot">${DISCLAIMER}</p></div>
    </div>

    <div class="dpage">
      <div class="keep"><h2 class="dh">What you need</h2><p class="dsub">Quantities cover the first four weeks.</p>
      <div class="tblwrap"><table class="tbl"><thead><tr><th scope="col">Item</th><th scope="col">How many</th><th scope="col">Notes</th></tr></thead><tbody>
        ${sup.lines.map(l => html`<tr><td><b style="color:var(--ink)">${l.it.name}</b></td><td>${l.it.oral ? (l.it.unitWord ? (l.caps ? l.caps + ' ' + l.it.unitWord + (l.caps === 1 ? '' : 's') : capFirst(l.it.unitWord) + 's') : 'One bottle') : l.vials + ' vial' + (l.vials === 1 ? '' : 's')}</td><td>${l.it.oral ? l.it.vial : l.it.vial + ' vial' + (l.it.vialStart ? ' · one vial lasts about ' + weeksText(Math.min(l.it.vialStart, vialKeeps(l.it))) + ' at the starting dose' : '')}${l.sup.count ? html`<br /><b style="color:var(--ink)">Full protocol:</b> ${l.sup.line}` : null}</td></tr>`)}
        ${sup.mixVials ? html`<tr><td><b style="color:var(--ink)">Bacteriostatic water</b></td><td>${sup.mixVials} vial${sup.mixVials === 1 ? '' : 's'}</td><td>Included free with every optml vial. You need ${trimNum(sup.water, 2)}ml in total.</td></tr>` : null}
        ${sup.injections ? html`<tr><td><b style="color:var(--ink)">Insulin syringes</b></td><td>About ${sup.syringes}</td><td>1ml (100 unit), 31G, 6–8mm. One per injection${sup.mixVials ? ' plus one per vial you mix' : ''}.</td></tr>
        <tr><td><b style="color:var(--ink)">Alcohol swabs</b></td><td>About ${sup.swabs}</td><td>One per injection${sup.mixVials ? ', two per vial you mix' : ''}.</td></tr>
        <tr><td><b style="color:var(--ink)">Sharps container</b></td><td>1</td><td>Free from most Australian pharmacies.</td></tr>` : null}
      </tbody></table></div></div>
      <${CardRows} head=${html`<h3 class="dh3">Your daily rhythm</h3>`} list=${groups} card=${g => html`<div class="mini"><h4>${g.label}</h4>${g.items.map(it => { const w = it.week(1); return html`<p><b style="color:var(--ink)">${it.name}</b> · ${w ? w.dose : ''}${w && unitsOf(w.draw) !== null ? ' · draw ' + String(w.draw).split(' · ')[0] : ''}<br /><span class="muted">${it.freqText}</span></p>`; })}</div>`} />
      <div class="keep"><h3 class="dh3">Week one</h3>
      <div class="tblwrap"><table class="tbl track"><thead><tr><th scope="col">Compound</th>${Array.from({ length: 7 }, (_, i) => html`<th scope="col">${dayHead(1, i)}</th>`)}</tr></thead>
        <tbody>${items.map(it => { const w = it.week(1); return html`<tr><td>${it.name}</td>${Array.from({ length: 7 }, (_, i) => w && w.days.indexOf(i) > -1 ? html`<td class="on">${w.perDay > 1 ? 'AM + PM' : '●'}</td>` : html`<td></td>`)}</tr>`; })}</tbody></table></div></div>
    </div>

    ${items.map(it => { const w1 = it.week(1); return html`<div class="dpage">
      <div class="keep"><div class="row g12" style="margin-bottom:6px">${it.icon ? html`<img src=${it.icon} alt="" style="width:44px;height:44px" />` : html`<span class="av" style="width:44px;height:44px">${initials(it.name)}</span>`}
        <div><h2 class="dh" style="margin:0">${it.name}</h2><div class="dsub" style="margin:0">${it.sub}${it.kind === 'own' ? ' · custom titration' : ''}</div></div></div>
      ${it.desc ? html`<p class="small" style="margin:10px 0">${it.desc}</p>` : null}
      <dl class="kv"><div><dt>${it.vialLabel}</dt><dd>${it.vial || '—'}</dd></div>${it.ready ? html`<div><dt>Vial size</dt><dd>${it.vialMl ? trimNum(it.vialMl, 2) + 'ml, ready mixed' : 'Ready mixed'}</dd></div><div><dt>Strength</dt><dd>${it.conc || '—'}</dd></div>` : !it.oral ? html`<div><dt>Bac water</dt><dd>${it.water ? trimNum(it.water, 2) + 'ml' : '—'}</dd></div><div><dt>Strength once mixed</dt><dd>${it.conc || '—'}</dd></div>` : null}
        <div><dt>When</dt><dd>${it.timing || it.whenLabel}</dd></div><div><dt>How often</dt><dd>${it.freqText}</dd></div><div><dt>Site</dt><dd>${it.site}</dd></div>${it.duration ? html`<div><dt>Duration</dt><dd>${it.duration}</dd></div>` : null}${protocolSupply(it).count ? html`<div><dt>${protocolSupply(it).label}</dt><dd>${protocolSupply(it).text}${protocolSupply(it).more ? ' (' + protocolSupply(it).more + ')' : ''}${protocolSupply(it).forText ? ' ' + protocolSupply(it).forText : ''}</dd></div>` : null}</dl>
      ${docLinks(it, st)}
      ${it.ready ? html`<div class="note"><b style="color:var(--ink)">Ready to use:</b> nothing is added to this vial. Swab the stopper before each draw.${it.vialStart ? ' One vial lasts about ' + weeksText(it.vialStart) + ' at the starting dose' + (it.vialTop && Math.abs(it.vialTop - it.vialStart) > 0.4 ? ' and ' + weeksText(it.vialTop) + ' at the top dose.' : '.') : ''}</div>` : null}
      ${!it.oral && it.water ? html`<div class="note"><b style="color:var(--ink)">To mix:</b> add ${trimNum(it.water, 2)}ml of bac water slowly down the inside wall of the vial. Roll gently, never shake. Write today's date on the label and refrigerate at 2–8°C.${it.vialStart ? ' One vial lasts about ' + weeksText(Math.min(it.vialStart, MIXED_WEEKS)) + ' at the starting dose' + (it.vialTop && Math.abs(Math.min(it.vialTop, MIXED_WEEKS) - Math.min(it.vialStart, MIXED_WEEKS)) > 0.4 ? ' and ' + weeksText(Math.min(it.vialTop, MIXED_WEEKS)) + ' at the top dose.' : '.') + ' Use a mixed vial within 4 weeks.' : ''}</div>` : null}</div>
      <div class="keep"><h3 class="dh3">Dose plan</h3>
      <div class="tblwrap"><table class="tbl"><thead><tr>${it.headers.map(h => html`<th scope="col">${h}</th>`)}</tr></thead><tbody>${it.tableRows.map(r => html`<tr>${r.map((c, i) => html`<td>${i === r.length - 1 ? html`<b style="color:var(--ink)">${c}</b>` : c}</td>`)}</tr>`)}</tbody></table></div>
      ${it.rows.some(r => r.warn) ? html`<div class="warn" style="margin-top:10px">${it.rows.find(r => r.warn).warn}</div>` : null}
      ${!it.oral && w1 && unitsOf(w1.draw) !== null ? html`<div style="margin-top:14px"><${DocSyringeRow} label=${'Your first dose: draw to ' + String(w1.draw).split(' · ')[0]} units=${unitsOf(w1.draw)} /></div>` : null}</div>
      ${st.inotes[it.key] ? html`<div class="keep"><h3 class="dh3">Notes</h3><div class="note" style="white-space:pre-line">${st.inotes[it.key]}</div></div>` : null}
      ${it.note ? html`<div class="note" style="margin-top:10px">${it.note}</div>` : null}
    </div>`; })}

    <div class="dpage">
      ${[1, 2, 3, 4].map(wk => html`<div class="wkblock">${wk === 1 ? html`<h2 class="dh">Four-week tracker</h2><p class="dsub">Tick each dose as you take it. The number is what to draw on a 1ml insulin syringe. Write the site you used underneath if it helps you rotate.</p>` : null}<h3 class="dh3">Week ${wk}</h3>
        <div class="tblwrap"><table class="tbl track"><thead><tr><th scope="col">Compound</th>${Array.from({ length: 7 }, (_, i) => html`<th scope="col">${dayHead(wk, i)}</th>`)}</tr></thead>
        <tbody>${items.map(it => { const w = it.week(wk); return html`<tr><td>${it.name}</td>${Array.from({ length: 7 }, (_, i) => w && w.days.indexOf(i) > -1 ? html`<td class="on"><span class="box"></span>${w.perDay > 1 ? html`<span class="box"></span>` : null}${shortDraw(w.draw)}</td>` : html`<td></td>`)}</tr>`; })}</tbody></table></div></div>`)}
    </div>

    <div class="dpage">
      ${!items.some(i => !i.oral && !i.ready) ? null : STEPS.map((s, i) => { const step = html`<div class="stepc"><span class="n">${s.n}</span><div><h4>${s.title}</h4><p class="small">${s.body}</p><div class="tip">${s.tip}</div></div></div>`; return i === 0 ? html`<div class="keep"><h2 class="dh">How to mix a vial</h2><p class="dsub">Under five minutes. Do it on a clean, flat surface.</p>${step}</div>` : step; })}
      <div class="keep"><h3 class="dh3">Reading your syringe</h3>
      <div class="row2"><div class="mini"><h4>100 units = 1ml</h4><p>Every unit is 0.01ml. "Draw 20 units" means pull the plunger until the top edge of the black stopper sits on the 20 line (0.2ml).</p></div>
        <div class="mini"><${DocSyringeRow} label="Example: 20 units" units=${20} /></div></div></div>
    </div>

    <div class="dpage">
      <${CardRows} head=${html`<h2 class="dh">How to inject</h2><p class="dsub">Subcutaneous: into the fat just under the skin, not the muscle.</p>`} list=${TABS.technique} card=${c => html`<div class="mini"><h4>${c.title}</h4><p>${c.body}</p></div>`} />
      <${CardRows} head=${html`<h3 class="dh3">Where to inject and how to rotate</h3>`} list=${['abdomen', 'flank', 'thigh', 'arm']} card=${k => html`<div class="mini"><h4>${SITE_INFO[k].name} · ${SITE_INFO[k].route}</h4><p>${SITE_INFO[k].why}</p><p class="muted">Avoid: ${SITE_INFO[k].avoid}</p></div>`} />
      <div class="note">Treat your abdomen like a clock face around the navel, at least 5cm out. Move one position clockwise every dose: eight positions brings you back to the same spot about once a week.</div>
    </div>

    <div class="dpage">
      <${CardRows} head=${html`<h2 class="dh">Storage, safety and common questions</h2>`} list=${STORAGE} card=${c => html`<div class="mini"><h4>${c.title}</h4><p>${c.body}</p></div>`} />
      <${CardRows} head=${html`<h3 class="dh3">Common questions</h3>`} list=${FAQS.filter((_, i) => [0, 1, 2, 3, 6].indexOf(i) > -1)} card=${f => html`<div class="mini"><h4>${f.q}</h4><p>${f.a}</p></div>`} />
      <div class="keep"><h3 class="dh3">Before every injection</h3>
      <ul class="checks"><li><span class="box"></span>Vial at room temperature for 10–15 minutes.</li><li><span class="box"></span>Fresh swab on the stopper, let it dry.</li><li><span class="box"></span>New 31G insulin syringe, draw to the units on your plan.</li><li><span class="box"></span>Pinch, 45°, inject slowly over 5–10 seconds.</li><li><span class="box"></span>Next site in your rotation. Sharps straight into the container.</li></ul>
      <p class="dfoot">Questions about your order: ${CONTACT}. ${DISCLAIMER} Generated by the World Peptide Dosage Association protocol hub.</p></div>
    </div>

  </div></div></div>`;
}
