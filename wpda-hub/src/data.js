const PRODUCTS = [
  { id:'reta', name:'Retatrutide', sub:'Triple-agonist research compound', goal:'weight', badge:'#1 Best seller',
    url:'https://stayoptml.com/retatrutide/',
    desc:'Triple GLP-1 / GIP / glucagon receptor agonist — the most potent incretin compound currently in research, with the largest observed reductions in body weight and improvements in insulin sensitivity.',
    specs:[['Frequency','Split over 2 injections for weeks 1–2, then once weekly'],['Duration','12+ weeks'],['Dose range','2–10mg per week'],['Reconstitution','2.0ml bac water per vial'],['Timing','Fasted — 90 min either side of food'],['Site','SubQ abdomen']],
    sizes:['10mg','20mg','30mg'],
    tables:[
      { headers:['Weeks','Weekly dose','Schedule','Draw per injection (10mg vial)'], rows:[['1–2','2mg','1mg × 2 injections','20 units · 0.20ml'],['3–4','2mg','1 injection','40 units · 0.40ml'],['5–8','4mg','1 injection','80 units · 0.80ml'],['9–12','6mg','1 injection','120 units · 1.20ml'],['13+','8–10mg','1 injection','160–200 units · 1.60–2.0ml']] },
      { headers:['Weeks','Weekly dose','Schedule','Draw per injection (20mg vial)'], rows:[['1–2','2mg','1mg × 2 injections','10 units · 0.10ml'],['3–4','2mg','1 injection','20 units · 0.20ml'],['5–8','4mg','1 injection','40 units · 0.40ml'],['9–12','6mg','1 injection','60 units · 0.60ml'],['13+','8–10mg','1 injection','80–100 units · 0.80–1.0ml']] },
      { headers:['Weeks','Weekly dose','Schedule','Draw per injection (30mg vial)'], rows:[['1–2','2mg','1mg × 2 injections','7 units · 0.07ml'],['3–4','2mg','1 injection','13 units · 0.13ml'],['5–8','4mg','1 injection','27 units · 0.27ml'],['9–12','6mg','1 injection','40 units · 0.40ml'],['13+','8–10mg','1 injection','53–67 units · 0.53–0.67ml']] }],
    stacks:['Tesamorelin','MOTS-c'],
    note:'Weeks 1–2 are split into two injections to ease the introduction — from week 3 the full weekly dose goes in as a single injection. Draws over 100 units do not fit one 1ml syringe, so move to the 20mg or 30mg vial once you pass 4mg weekly. Nausea is dose-related: hold a step an extra two weeks rather than pushing up.' },

  { id:'tirz', name:'Tirzepatide', sub:'GIP / GLP-1 research agonist', goal:'weight', badge:'Bestseller',
    url:'https://stayoptml.com/tirzepatide/',
    desc:'Dual GIP and GLP-1 receptor agonist. Enhances insulin secretion, suppresses glucagon, slows gastric emptying and reduces appetite.',
    specs:[['Frequency','Split over 2 injections for weeks 1–2, then once weekly'],['Duration','12+ weeks'],['Dose range','2.5–10mg per week'],['Reconstitution','2.0ml bac water per vial'],['Timing','Fasted — 90 min either side of food'],['Site','SubQ abdomen']],
    sizes:['10mg','20mg','30mg'],
    tables:[
      { headers:['Weeks','Weekly dose','Schedule','Draw per injection (10mg vial)'], rows:[['1–2','2.5mg','1.25mg × 2 injections','25 units · 0.25ml'],['3–4','2.5mg','1 injection','50 units · 0.50ml'],['5–8','5mg','1 injection','100 units · 1.0ml'],['9–12','7.5mg','1 injection','150 units · 1.50ml'],['13+','10mg','1 injection','200 units · 2.0ml']] },
      { headers:['Weeks','Weekly dose','Schedule','Draw per injection (20mg vial)'], rows:[['1–2','2.5mg','1.25mg × 2 injections','13 units · 0.13ml'],['3–4','2.5mg','1 injection','25 units · 0.25ml'],['5–8','5mg','1 injection','50 units · 0.50ml'],['9–12','7.5mg','1 injection','75 units · 0.75ml'],['13+','10mg','1 injection','100 units · 1.0ml']] },
      { headers:['Weeks','Weekly dose','Schedule','Draw per injection (30mg vial)'], rows:[['1–2','2.5mg','1.25mg × 2 injections','8 units · 0.08ml'],['3–4','2.5mg','1 injection','17 units · 0.17ml'],['5–8','5mg','1 injection','33 units · 0.33ml'],['9–12','7.5mg','1 injection','50 units · 0.50ml'],['13+','10mg','1 injection','67 units · 0.67ml']] }],
    stacks:['Tesamorelin','MOTS-c'],
    note:'Weeks 1–2 are split into two injections to ease the introduction — from week 3 the full weekly dose goes in as a single injection. Draws over 100 units do not fit one 1ml syringe, so move to the 20mg or 30mg vial once you pass 5mg weekly.' },

  { id:'tesa', name:'Tesamorelin 10mg', sub:'GHRH research analogue', goal:'weight', badge:'',
    url:'https://stayoptml.com/tesamorelin-10mg/',
    desc:'GHRH analogue targeting visceral abdominal fat. Stimulates natural GH release, improving body composition and lipid profile without exogenous GH.',
    specs:[['Frequency','Once daily'],['Duration','12+ weeks'],['Dose range','250mcg–1mg daily'],['Vial','10mg'],['Reconstitution','2.0ml bac water · 200 units'],['Timing','Before sleep, fasted']],
    sizes:null,
    tables:[{ headers:['Weeks','Dose','Draw'], rows:[['1–2','250mcg','5 units · 0.05ml'],['3–4','500mcg','10 units · 0.10ml'],['5+','1mg','20 units · 0.20ml']] }],
    stacks:['CJC / Ipamorelin','MOTS-c','Retatrutide'] },

  { id:'slu', name:'SLU-PP-332', sub:'1mg research caps · 100 per bottle', goal:'weight', badge:'',
    url:'https://stayoptml.com/slu-pp-332/',
    desc:'Oral ERR agonist studied as an exercise mimetic — increases fatty acid oxidation and mitochondrial output. No injection required.',
    specs:[['Form','Oral capsule'],['Strength','1mg per capsule'],['Duration','8–12 weeks'],['Dose range','2–3mg pre-workout'],['Timing','15–30 min pre-workout'],['Food','With or without']],
    sizes:null,
    tables:[{ headers:['Weeks','Dose','Capsules'], rows:[['1–4','2mg','2 capsules pre-workout'],['5+','3mg','3 capsules pre-workout']] }],
    stacks:['MOTS-c','NAD+'] },

  { id:'bpc', name:'BPC-157 10mg', sub:'Body-protection compound · lyophilised', goal:'restore', badge:'Bestseller',
    url:'https://stayoptml.com/bpc-157-10mg/',
    desc:'Tissue-repair and anti-inflammatory peptide. Studied for tendon, muscle and ligament healing, and for gut lining repair.',
    specs:[['Frequency','Twice daily'],['Duration','8–12 weeks'],['Dose','250mcg per injection'],['Vial','10mg'],['Reconstitution','2.0ml bac water · 200 units'],['Timing','Morning + before bed']],
    sizes:null,
    tables:[{ headers:['Weeks','Dose','Draw'], rows:[['1–12','0.25mg × 2/day','5 units · 0.05ml']] }],
    stacks:['TB-500','KPV','GHK-Cu'],
    note:'For a localised injury, inject subcutaneously in the skin nearest the site — never into a joint.' },

  { id:'tb', name:'TB-500 10mg', sub:'Thymosin beta-4 fragment', goal:'restore', badge:'',
    url:'https://stayoptml.com/tb-500-10mg/',
    desc:'Promotes cell migration to injury sites, supports angiogenesis and reduces inflammation. Systemic partner to BPC-157.',
    specs:[['Frequency','Twice weekly'],['Duration','8–12 weeks'],['Dose range','2–2.5mg per injection'],['Vial','10mg'],['Reconstitution','2.0ml bac water · 200 units'],['Timing','Any time, consistent']],
    sizes:null,
    tables:[{ headers:['Phase','Dose','Draw'], rows:[['Loading (wk 1–4)','2.5mg × 2/week','50 units · 0.50ml'],['Maintenance (wk 5+)','2.5mg × 1/week','50 units · 0.50ml']] }],
    stacks:['BPC-157','KPV','Wolverine Stack'] },

  { id:'kpv', name:'KPV 10mg', sub:'Alpha-MSH tripeptide fragment', goal:'restore', badge:'',
    url:'https://stayoptml.com/kpv-10mg/',
    desc:'Anti-inflammatory tripeptide studied for autoimmune and chronic inflammatory presentations. Reduces cytokine signalling in gut, skin and systemic tissue.',
    specs:[['Frequency','Once daily'],['Duration','8–12 weeks'],['Dose range','0.25–0.5mg daily'],['Vial','10mg'],['Reconstitution','2.0ml bac water · 200 units'],['Timing','Best alongside BPC-157']],
    sizes:null,
    tables:[{ headers:['Weeks','Dose','Draw'], rows:[['1–3','0.25mg','5 units · 0.05ml'],['4+','0.5mg','10 units · 0.10ml']] }],
    stacks:['BPC-157','TB-500','GHK-Cu'] },

  { id:'wolv', name:'Wolverine Stack 20mg', sub:'BPC-157 + TB-500 blend', goal:'restore', badge:'',
    url:'https://stayoptml.com/wolverine-stack-20mg/',
    desc:'Both repair peptides in one vial — 10mg BPC-157 and 10mg TB-500. One draw instead of two, for recovery-focused protocols.',
    specs:[['Frequency','Once daily'],['Duration','8–12 weeks'],['Dose range','0.5–1mg blend daily'],['Vial','20mg total'],['Reconstitution','2.0ml bac water · 200 units'],['Timing','Morning or before bed']],
    sizes:null,
    tables:[{ headers:['Weeks','Dose','Draw'], rows:[['1–2','0.5mg','5 units · 0.05ml'],['3–12','1mg','10 units · 0.10ml']] }],
    stacks:['KPV','GHK-Cu'] },

  { id:'bpcarg', name:'BPC-157 Arginate', sub:'500mcg oral caps · 60 per bottle', goal:'restore', badge:'',
    url:'https://stayoptml.com/bpc-157-arginate/',
    desc:'Arginate salt form, stable in the gut. The oral route of choice when the target is the digestive tract rather than a peripheral injury.',
    specs:[['Form','Oral capsule'],['Strength','500mcg per capsule'],['Duration','8–12 weeks'],['Dose range','500mcg–1mg daily'],['Timing','Morning, empty stomach'],['Injection','Not required']],
    sizes:null,
    tables:[{ headers:['Weeks','Dose','Capsules'], rows:[['1–2','500mcg','1 capsule daily'],['3+','1mg','1 capsule twice daily']] }],
    stacks:['KPV'] },

  { id:'ghk', name:'GHK-Cu', sub:'Copper tripeptide-1', goal:'glow', badge:'Bestseller',
    url:'https://stayoptml.com/ghk-cu/',
    desc:'Copper peptide studied for collagen synthesis, skin firmness and wound healing. Also researched for hair follicle stimulation.',
    specs:[['Frequency','Once daily'],['Duration','12+ weeks'],['Dose range','1.25–2.5mg daily'],['Reconstitution','2.0ml bac water per vial'],['Timing','Evening'],['Site','SubQ, rotate']],
    sizes:['50mg','100mg'],
    tables:[
      { headers:['Weeks','Dose','Draw (50mg vial)'], rows:[['1–3','1.25mg','5 units · 0.05ml'],['4+','2.5mg','10 units · 0.10ml']] },
      { headers:['Weeks','Dose','Draw (100mg vial)'], rows:[['1–3','1.25mg','3 units · 0.025ml'],['4+','2.5mg','5 units · 0.05ml']] }],
    stacks:['BPC-157','Melanotan II','Glow Stack'],
    note:'Solution is deep blue — that is the copper, not contamination.' },

  { id:'mt2', name:'Melanotan II 10mg', sub:'Alpha-MSH research analogue', goal:'glow', badge:'Popular',
    url:'https://stayoptml.com/melanotan-ii-10mg/',
    desc:'Stimulates melanogenesis for pigmentation with minimal UV exposure. Also studied for libido effects.',
    specs:[['Frequency','Once daily, then taper'],['Duration','Until target reached'],['Dose range','0.25–0.5mg'],['Vial','10mg'],['Reconstitution','2.0ml bac water · 200 units'],['Timing','Evening, before bed']],
    sizes:null,
    tables:[{ headers:['Phase','Dose','Draw'], rows:[['Weeks 1–2 (start)','0.25mg','5 units · 0.05ml'],['Loading','0.5mg','10 units · 0.10ml'],['Maintenance','0.25mg × 2/week','5 units · 0.05ml']] }],
    stacks:['GHK-Cu'],
    note:'Nausea and facial flush in the first week are common and settle. Dosing before sleep avoids most of it.' },

  { id:'glow', name:'Glow Stack 70mg', sub:'GHK-Cu + BPC-157 + TB-500 blend', goal:'glow', badge:'',
    url:'https://stayoptml.com/glow-stack-70mg/',
    desc:'Skin and repair blend in a single vial. Collagen synthesis, radiance and tissue recovery from one daily draw.',
    specs:[['Frequency','Once daily'],['Duration','12+ weeks'],['Dose range','1.75–3.5mg daily'],['Vial','70mg total'],['Reconstitution','2.0ml bac water · 200 units'],['Timing','Evening']],
    sizes:null,
    tables:[{ headers:['Weeks','Dose','Draw'], rows:[['1–3','1.75mg','5 units · 0.05ml'],['4+','3.5mg','10 units · 0.10ml']] }],
    stacks:['KPV','Melanotan II'] },

  { id:'klow', name:'Klow Stack 80mg', sub:'GHK-Cu + BPC-157 + TB-500 + KPV blend', goal:'glow', badge:'',
    url:'https://stayoptml.com/klow-stack-80mg/',
    desc:'Glow Stack plus KPV — for protocols where inflammatory burden is the limiting factor rather than repair capacity.',
    specs:[['Frequency','Once daily'],['Duration','12+ weeks'],['Dose range','1.95–3.9mg daily'],['Vial','80mg total'],['Reconstitution','2.0ml bac water · 200 units'],['Timing','Morning or evening']],
    sizes:null,
    tables:[{ headers:['Weeks','Dose','Draw'], rows:[['1–3','1.95mg','5 units · 0.05ml'],['4+','3.9mg','10 units · 0.10ml']] }],
    stacks:['Melanotan II'] },

  { id:'mots', name:'MOTS-c', sub:'Mitochondrial-derived peptide', goal:'energy', badge:'Popular',
    url:'https://stayoptml.com/mots-c/',
    desc:'Exercise mimetic regulating metabolic homeostasis. Improves insulin sensitivity and glucose uptake, and supports mitochondrial efficiency.',
    specs:[['Frequency','3× per week'],['Duration','12+ weeks'],['Dose range','0.85–3.33mg per injection'],['Reconstitution','2.0ml bac water per vial'],['Timing','Morning, fasted'],['Site','SubQ abdomen']],
    sizes:['10mg','40mg'],
    tables:[
      { headers:['Weeks','Dose','Draw (10mg vial)'], rows:[['1–3','0.85mg','17 units · 0.17ml'],['4–6','1.70mg','33 units · 0.33ml'],['7–12','3.33mg','66 units · 0.66ml']] },
      { headers:['Weeks','Dose','Draw (40mg vial)'], rows:[['1–3','0.85mg','4 units · 0.04ml'],['4–6','1.70mg','8 units · 0.08ml'],['7–12','3.33mg','16 units · 0.16ml']] }],
    stacks:['NAD+','Retatrutide','SLU-PP-332'],
    note:'Take a one-week break every eight weeks.' },

  { id:'nad', name:'NAD+', sub:'Nicotinamide adenine dinucleotide · 1000mg', goal:'energy', badge:'',
    url:'https://stayoptml.com/nad/',
    desc:'Coenzyme central to energy production, DNA repair and cell survival. Studied for mitochondrial function, inflammation and cognition.',
    specs:[['Frequency','Once daily'],['Duration','12+ weeks'],['Dose range','50–100mg daily'],['Vial','1000mg'],['Reconstitution','10.0ml bac water · 100mg/ml'],['Timing','Morning, fasted']],
    sizes:null,
    tables:[{ headers:['Weeks','Dose','Draw'], rows:[['1–3','50mg','50 units · 0.50ml'],['4–6','75mg','75 units · 0.75ml'],['7–12','100mg','100 units · 1.0ml']] }],
    stacks:['MOTS-c','SLU-PP-332'],
    note:'Push very slowly. Injecting fast is what causes the flush and chest tightness people report.' },

  { id:'cjc', name:'CJC / Ipamorelin', sub:'5mg / 5mg blend', goal:'growth', badge:'Bestseller',
    url:'https://stayoptml.com/cjc-ipamorelin/',
    desc:'GHRH analogue paired with a selective GH secretagogue. Amplifies natural GH pulses without significant cortisol or prolactin effect.',
    specs:[['Frequency','Once daily'],['Duration','12+ weeks'],['Dose range','0.25–0.5mg daily'],['Vial','10mg total'],['Reconstitution','2.0ml bac water · 200 units'],['Timing','Before sleep, fasted 2h']],
    sizes:null,
    tables:[{ headers:['Weeks','Dose','Draw'], rows:[['1–2','0.25mg','5 units · 0.05ml'],['3+','0.5mg','10 units · 0.10ml']] }],
    stacks:['Tesamorelin','GHRP-6'],
    note:'Food blunts the GH pulse. Leave two hours after your last meal.' },

  { id:'ghrp', name:'GHRP-6 10mg', sub:'Growth-hormone releasing peptide', goal:'growth', badge:'',
    url:'https://stayoptml.com/ghrp-6-10mg/',
    desc:'Ghrelin-receptor secretagogue. Triggers a strong GH pulse and a marked increase in appetite — used where mass gain is the goal.',
    specs:[['Frequency','1–3× daily'],['Duration','8–12 weeks'],['Dose range','100–300mcg per dose'],['Vial','10mg'],['Reconstitution','2.0ml bac water · 200 units'],['Timing','Fasted, pre-bed or pre-workout']],
    sizes:null,
    tables:[{ headers:['Weeks','Dose','Draw'], rows:[['1–2','100mcg','2 units · 0.02ml'],['3–4','200mcg','4 units · 0.04ml'],['5+','300mcg','6 units · 0.06ml']] }],
    stacks:['CJC / Ipamorelin'],
    note:'Appetite response is immediate and strong. Plan meals around it or it works against a fat-loss protocol.' },

  { id:'selank', name:'Selank 10mg', sub:'Anxiolytic research peptide', goal:'edge', badge:'',
    url:'https://stayoptml.com/selank-10mg/',
    desc:'Non-sedating, non-addictive anxiolytic and nootropic. Studied for generalised anxiety, mood stability and working memory.',
    specs:[['Frequency','Once daily'],['Duration','8–12 weeks'],['Dose range','0.3–0.5mg daily'],['Vial','10mg'],['Reconstitution','2.0ml bac water · 200 units'],['Timing','Morning']],
    sizes:null,
    tables:[{ headers:['Weeks','Dose','Draw'], rows:[['1–4','0.3mg','6 units · 0.06ml'],['5+','0.5mg','10 units · 0.10ml']] }],
    stacks:['Semax','DSIP'] },

  { id:'semax', name:'Semax 10mg', sub:'Nootropic research peptide', goal:'edge', badge:'Popular',
    url:'https://stayoptml.com/semax-10mg/',
    desc:'ACTH fragment that raises BDNF and modulates dopamine and serotonin. Studied for focus, memory consolidation and neuroprotection.',
    specs:[['Frequency','Once daily'],['Duration','8–12 weeks'],['Dose range','0.5–1mg daily'],['Vial','10mg'],['Reconstitution','2.0ml bac water · 200 units'],['Timing','Morning']],
    sizes:null,
    tables:[{ headers:['Weeks','Dose','Draw'], rows:[['1–2','0.5mg','10 units · 0.10ml'],['3+','1mg','20 units · 0.20ml']] }],
    stacks:['Selank'] },

  { id:'kiss', name:'Kisspeptin 10mg', sub:'GnRH-axis research peptide', goal:'vitality', badge:'',
    url:'https://stayoptml.com/kisspeptin-10mg/',
    desc:'Upstream signalling neuropeptide regulating the reproductive axis. Studied for libido, arousal and endogenous hormone signalling.',
    specs:[['Frequency','Once daily'],['Duration','12 weeks'],['Dose range','0.2–0.4mg daily'],['Vial','10mg'],['Reconstitution','2.0ml bac water · 200 units'],['Timing','Before sleep']],
    sizes:null,
    tables:[{ headers:['Weeks','Dose','Draw'], rows:[['1–2','0.2mg','4 units · 0.04ml'],['3–4','0.3mg','6 units · 0.06ml'],['5–12','0.4mg','8 units · 0.08ml']] }],
    stacks:['CJC / Ipamorelin'] },

  { id:'hcg', name:'HCG', sub:'Human chorionic gonadotropin · 10,000IU', goal:'vitality', badge:'',
    url:'https://stayoptml.com/shop/',
    desc:'Mimics luteinising hormone, driving endogenous testosterone production and maintaining testicular volume and fertility. The standard support compound alongside or after exogenous hormone use.',
    specs:[['Frequency','3× per week'],['Duration','12 weeks'],['Dose range','500–3000IU'],['Vial','10,000IU'],['Reconstitution','2.0ml bac water · 5000IU/ml'],['Timing','Evening, consistent days']],
    sizes:null,
    tables:[{ headers:['Use','Dose','Draw'], rows:[['Support alongside therapy','500IU × 3/week','10 units · 0.10ml'],['Fertility support','1000IU × 3/week','20 units · 0.20ml'],['Post-cycle restart','3000IU × 3/week','60 units · 0.60ml']] }],
    stacks:['Enclomiphene','Kisspeptin'],
    note:'Reconstituted HCG is the least stable compound on this page — keep it refrigerated at all times and use within four weeks.' },

  { id:'enclo', name:'Enclomiphene', sub:'Oral SERM · 12.5mg per capsule', goal:'vitality', badge:'',
    url:'https://stayoptml.com/shop/',
    desc:'Selective oestrogen receptor modulator that raises LH and FSH, lifting natural testosterone without suppressing sperm production. No injection required.',
    specs:[['Form','Oral capsule'],['Strength','12.5mg per capsule'],['Duration','8–12 weeks'],['Dose range','12.5–25mg daily'],['Timing','Morning, same time daily'],['Injection','Not required']],
    sizes:null,
    tables:[{ headers:['Weeks','Dose','Capsules'], rows:[['1–2','12.5mg','1 capsule daily'],['3+','25mg','2 capsules daily'],['Maintenance','12.5mg','1 capsule, 5 days on / 2 off']] }],
    stacks:['HCG','Kisspeptin'],
    note:'Bloodwork before starting and again at week six is the only way to know whether the dose is right — this one is not a guess-and-see compound.' },

  { id:'dsip', name:'DSIP 10mg', sub:'Delta sleep-inducing peptide', goal:'sleep', badge:'',
    url:'https://stayoptml.com/dsip-10mg/',
    desc:'Promotes slow-wave sleep and restores disturbed sleep architecture. Reduces sleep latency and lowers evening cortisol.',
    specs:[['Frequency','Once daily'],['Duration','8–12 weeks'],['Dose range','0.2–0.5mg daily'],['Vial','10mg'],['Reconstitution','2.0ml bac water · 200 units'],['Timing','30 min before sleep']],
    sizes:null,
    tables:[{ headers:['Weeks','Dose','Draw'], rows:[['1–2','0.2mg','4 units · 0.04ml'],['3–4','0.3mg','6 units · 0.06ml'],['5–7','0.4mg','8 units · 0.08ml'],['8–12','0.5mg','10 units · 0.10ml']] }],
    stacks:['Selank','CJC / Ipamorelin'] }
];

const GOALS = ['restore','weight','glow','energy','growth','edge','vitality','sleep'];
const GOAL_ICONS = {
  restore: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20xmlns%3Axlink%3D%22http%3A%2F%2Fwww.w3.org%2F1999%2Fxlink%22%20width%3D%22147%22%20zoomAndPan%3D%22magnify%22%20viewBox%3D%220%200%20110.25%20110.249996%22%20height%3D%22147%22%20preserveAspectRatio%3D%22xMidYMid%20meet%22%20version%3D%221.0%22%3E%3Cdefs%3E%3CclipPath%20id%3D%22864226c61d%22%3E%3Cpath%20d%3D%22M%200%200%20L%20108.976562%200%20L%20108.976562%20108.976562%20L%200%20108.976562%20Z%20M%200%200%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%22403340e3df%22%3E%3Cpath%20d%3D%22M%2054.488281%200%20C%2024.394531%200%200%2024.394531%200%2054.488281%20C%200%2084.582031%2024.394531%20108.976562%2054.488281%20108.976562%20C%2084.582031%20108.976562%20108.976562%2084.582031%20108.976562%2054.488281%20C%20108.976562%2024.394531%2084.582031%200%2054.488281%200%20Z%20M%2054.488281%200%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%22803d67034a%22%3E%3Cpath%20d%3D%22M%200%200%20L%20108.976562%200%20L%20108.976562%20108.976562%20L%200%20108.976562%20Z%20M%200%200%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%220a54f963bd%22%3E%3Cpath%20d%3D%22M%2054.488281%200%20C%2024.394531%200%200%2024.394531%200%2054.488281%20C%200%2084.582031%2024.394531%20108.976562%2054.488281%20108.976562%20C%2084.582031%20108.976562%20108.976562%2084.582031%20108.976562%2054.488281%20C%20108.976562%2024.394531%2084.582031%200%2054.488281%200%20Z%20M%2054.488281%200%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%225b1f3e3d69%22%3E%3Crect%20x%3D%220%22%20width%3D%22109%22%20y%3D%220%22%20height%3D%22109%22%3E%3C%2Frect%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%221abbe4a351%22%3E%3Cpath%20d%3D%22M%2027.503906%2023.503906%20L%2081.140625%2023.503906%20L%2081.140625%2085.335938%20L%2027.503906%2085.335938%20Z%20M%2027.503906%2023.503906%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3C%2Fdefs%3E%3Cg%20clip-path%3D%22url(%23864226c61d)%22%3E%3Cg%20clip-path%3D%22url(%23403340e3df)%22%3E%3Cg%20transform%3D%22matrix(1%2C%200%2C%200%2C%201%2C%200%2C%200.000000000000001051)%22%3E%3Cg%20clip-path%3D%22url(%235b1f3e3d69)%22%3E%3Cg%20clip-path%3D%22url(%23803d67034a)%22%3E%3Cg%20clip-path%3D%22url(%230a54f963bd)%22%3E%3Cpath%20fill%3D%22%23bcdeff%22%20d%3D%22M%200%200%20L%20108.976562%200%20L%20108.976562%20108.976562%20L%200%20108.976562%20Z%20M%200%200%20%22%20fill-opacity%3D%221%22%20fill-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3Cg%20clip-path%3D%22url(%231abbe4a351)%22%3E%3Cpath%20fill%3D%22%231e4cbb%22%20d%3D%22M%2067.847656%2061.59375%20C%2066.320312%2062.902344%2065.453125%2064.820312%2065.480469%2066.832031%20L%2065.480469%2082.453125%20C%2065.472656%2084.109375%2066.804688%2085.457031%2068.460938%2085.464844%20C%2068.566406%2085.464844%2068.671875%2085.460938%2068.777344%2085.449219%20C%2070.351562%2085.238281%2071.515625%2083.871094%2071.472656%2082.28125%20L%2071.472656%2066.46875%20L%2071.832031%2066.167969%20C%2077%2061.875%2080.351562%2055.789062%2081.214844%2049.125%20C%2082.429688%2040.269531%2079.191406%2031.382812%2072.554688%2025.390625%20C%2071.117188%2024.152344%2069.28125%2023.484375%2067.386719%2023.511719%20C%2063.039062%2023.496094%2059.503906%2027.007812%2059.488281%2031.351562%20C%2059.488281%2031.355469%2059.488281%2031.359375%2059.488281%2031.363281%20L%2059.488281%2042.492188%20L%2049.496094%2042.492188%20L%2049.496094%2031.363281%20C%2049.496094%2027.027344%2045.976562%2023.511719%2041.640625%2023.511719%20C%2039.722656%2023.484375%2037.859375%2024.171875%2036.417969%2025.441406%20C%2029.78125%2031.433594%2026.539062%2040.320312%2027.757812%2049.179688%20C%2028.621094%2055.839844%2031.96875%2061.925781%2037.136719%2066.222656%20L%2037.503906%2066.472656%20L%2037.503906%2082.285156%20C%2037.464844%2083.875%2038.628906%2085.238281%2040.203125%2085.453125%20C%2041.851562%2085.617188%2043.320312%2084.417969%2043.484375%2082.769531%20C%2043.496094%2082.667969%2043.5%2082.5625%2043.5%2082.453125%20L%2043.5%2066.832031%20C%2043.53125%2064.816406%2042.664062%2062.894531%2041.132812%2061.585938%20C%2032.210938%2054.242188%2030.929688%2041.0625%2038.269531%2032.140625%20C%2038.894531%2031.382812%2039.570312%2030.667969%2040.292969%2030.007812%20C%2040.851562%2029.492188%2041.664062%2029.363281%2042.351562%2029.675781%20C%2043.050781%2029.988281%2043.503906%2030.679688%2043.5%2031.445312%20L%2043.5%2041.496094%20C%2043.5%2045.355469%2046.632812%2048.488281%2050.496094%2048.488281%20L%2058.484375%2048.488281%20C%2062.347656%2048.488281%2065.480469%2045.355469%2065.480469%2041.496094%20L%2065.480469%2031.445312%20C%2065.480469%2030.375%2066.347656%2029.507812%2067.417969%2029.507812%20C%2067.886719%2029.507812%2068.339844%2029.6875%2068.6875%2030.007812%20C%2077.207031%2037.8125%2077.785156%2051.042969%2069.980469%2059.5625%20C%2069.316406%2060.285156%2068.605469%2060.960938%2067.847656%2061.585938%20Z%20M%2067.847656%2061.59375%20%22%20fill-opacity%3D%221%22%20fill-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2Fg%3E%3C%2Fsvg%3E',
  weight: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20xmlns%3Axlink%3D%22http%3A%2F%2Fwww.w3.org%2F1999%2Fxlink%22%20width%3D%22147%22%20zoomAndPan%3D%22magnify%22%20viewBox%3D%220%200%20110.25%20110.249996%22%20height%3D%22147%22%20preserveAspectRatio%3D%22xMidYMid%20meet%22%20version%3D%221.0%22%3E%3Cdefs%3E%3CclipPath%20id%3D%2292d3c1971c%22%3E%3Cpath%20d%3D%22M%200%200%20L%20108.976562%200%20L%20108.976562%20108.976562%20L%200%20108.976562%20Z%20M%200%200%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%22922de9e30c%22%3E%3Cpath%20d%3D%22M%2054.488281%200%20C%2024.394531%200%200%2024.394531%200%2054.488281%20C%200%2084.582031%2024.394531%20108.976562%2054.488281%20108.976562%20C%2084.582031%20108.976562%20108.976562%2084.582031%20108.976562%2054.488281%20C%20108.976562%2024.394531%2084.582031%200%2054.488281%200%20Z%20M%2054.488281%200%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%2279ac44c5c0%22%3E%3Cpath%20d%3D%22M%200%200%20L%20108.976562%200%20L%20108.976562%20108.976562%20L%200%20108.976562%20Z%20M%200%200%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%226d1460c6ad%22%3E%3Cpath%20d%3D%22M%2054.488281%200%20C%2024.394531%200%200%2024.394531%200%2054.488281%20C%200%2084.582031%2024.394531%20108.976562%2054.488281%20108.976562%20C%2084.582031%20108.976562%20108.976562%2084.582031%20108.976562%2054.488281%20C%20108.976562%2024.394531%2084.582031%200%2054.488281%200%20Z%20M%2054.488281%200%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%2267711fc627%22%3E%3Crect%20x%3D%220%22%20width%3D%22109%22%20y%3D%220%22%20height%3D%22109%22%3E%3C%2Frect%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%22e662f2ffd7%22%3E%3Cpath%20d%3D%22M%2017.996094%2017.996094%20L%2090.996094%2017.996094%20L%2090.996094%2090.996094%20L%2017.996094%2090.996094%20Z%20M%2017.996094%2017.996094%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3C%2Fdefs%3E%3Cg%20clip-path%3D%22url(%2392d3c1971c)%22%3E%3Cg%20clip-path%3D%22url(%23922de9e30c)%22%3E%3Cg%20transform%3D%22matrix(1%2C%200%2C%200%2C%201%2C%20-0%2C%200.000000000000001051)%22%3E%3Cg%20clip-path%3D%22url(%2367711fc627)%22%3E%3Cg%20clip-path%3D%22url(%2379ac44c5c0)%22%3E%3Cg%20clip-path%3D%22url(%236d1460c6ad)%22%3E%3Cpath%20fill%3D%22%23fe8b8c%22%20d%3D%22M%200%200%20L%20108.976562%200%20L%20108.976562%20108.976562%20L%200%20108.976562%20Z%20M%200%200%20%22%20fill-opacity%3D%221%22%20fill-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3Cg%20clip-path%3D%22url(%23e662f2ffd7)%22%3E%3Cpath%20fill%3D%22%23792122%22%20d%3D%22M%2054.484375%2017.996094%20C%2034.363281%2017.996094%2017.996094%2034.363281%2017.996094%2054.484375%20C%2017.996094%2074.601562%2034.363281%2090.972656%2054.484375%2090.972656%20C%2074.601562%2090.972656%2090.972656%2074.601562%2090.972656%2054.484375%20C%2090.972656%2034.363281%2074.605469%2017.996094%2054.484375%2017.996094%20Z%20M%2084.585938%2054.484375%20C%2084.585938%2071.082031%2071.082031%2084.585938%2054.484375%2084.585938%20C%2037.882812%2084.585938%2024.382812%2071.082031%2024.382812%2054.484375%20C%2024.382812%2037.882812%2037.886719%2024.382812%2054.484375%2024.382812%20C%2071.082031%2024.382812%2084.585938%2037.886719%2084.585938%2054.484375%20Z%20M%2084.585938%2054.484375%20%22%20fill-opacity%3D%221%22%20fill-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2Fg%3E%3Cpath%20fill%3D%22%23792122%22%20d%3D%22M%2039.464844%2040.808594%20C%2038.21875%2039.566406%2036.191406%2039.570312%2034.953125%2040.808594%20C%2034.347656%2041.410156%2034.015625%2042.210938%2034.015625%2043.0625%20C%2034.015625%2043.917969%2034.34375%2044.722656%2034.949219%2045.328125%20C%2034.949219%2045.328125%2039.179688%2049.550781%2043.804688%2054.179688%20C%2043.898438%2054.273438%2043.953125%2054.402344%2043.953125%2054.542969%20C%2043.953125%2054.679688%2043.898438%2054.808594%2043.800781%2054.902344%20L%2034.949219%2063.753906%20C%2034.34375%2064.359375%2034.011719%2065.160156%2034.015625%2066.015625%20C%2034.015625%2066.871094%2034.347656%2067.671875%2034.949219%2068.269531%20C%2035.550781%2068.871094%2036.351562%2069.207031%2037.207031%2069.207031%20C%2038.058594%2069.207031%2038.859375%2068.875%2039.464844%2068.273438%20L%2048.3125%2059.421875%20C%2049.617188%2058.117188%2050.335938%2056.382812%2050.335938%2054.542969%20C%2050.335938%2052.699219%2049.617188%2050.964844%2048.3125%2049.660156%20L%2039.460938%2040.808594%20Z%20M%2039.464844%2040.808594%20%22%20fill-opacity%3D%221%22%20fill-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3Cpath%20fill%3D%22%23792122%22%20d%3D%22M%2074.707031%2045.222656%20C%2075.3125%2044.617188%2075.648438%2043.8125%2075.644531%2042.953125%20C%2075.644531%2042.101562%2075.3125%2041.300781%2074.707031%2040.703125%20C%2074.105469%2040.101562%2073.304688%2039.765625%2072.453125%2039.765625%20C%2071.597656%2039.765625%2070.796875%2040.097656%2070.191406%2040.699219%20C%2070.191406%2040.699219%2065.960938%2044.929688%2061.34375%2049.546875%20C%2060.039062%2050.855469%2059.324219%2052.585938%2059.324219%2054.429688%20C%2059.324219%2056.269531%2060.039062%2058.003906%2061.34375%2059.3125%20C%2063.253906%2061.222656%2063.367188%2061.335938%2063.5%2061.46875%20C%2063.699219%2061.667969%2063.949219%2061.914062%2070.191406%2068.160156%20C%2070.816406%2068.78125%2071.632812%2069.09375%2072.453125%2069.09375%20C%2073.269531%2069.09375%2074.085938%2068.78125%2074.707031%2068.160156%20C%2075.3125%2067.558594%2075.640625%2066.757812%2075.644531%2065.90625%20C%2075.644531%2065.050781%2075.3125%2064.246094%2074.707031%2063.640625%20C%2068.898438%2057.832031%2068.277344%2057.214844%2068.058594%2056.992188%20L%2065.855469%2054.789062%20C%2065.761719%2054.695312%2065.710938%2054.5625%2065.710938%2054.429688%20C%2065.710938%2054.292969%2065.761719%2054.164062%2065.863281%2054.066406%20C%2070.480469%2049.445312%2074.710938%2045.21875%2074.710938%2045.21875%20Z%20M%2074.707031%2045.222656%20%22%20fill-opacity%3D%221%22%20fill-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E',
  glow: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20xmlns%3Axlink%3D%22http%3A%2F%2Fwww.w3.org%2F1999%2Fxlink%22%20width%3D%22147%22%20zoomAndPan%3D%22magnify%22%20viewBox%3D%220%200%20110.25%20110.249996%22%20height%3D%22147%22%20preserveAspectRatio%3D%22xMidYMid%20meet%22%20version%3D%221.0%22%3E%3Cdefs%3E%3CclipPath%20id%3D%227342d344c7%22%3E%3Cpath%20d%3D%22M%200%200%20L%20109.425781%200%20L%20109.425781%20109.425781%20L%200%20109.425781%20Z%20M%200%200%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%22b245e79c78%22%3E%3Cpath%20d%3D%22M%2054.714844%200%20C%2024.496094%200%200%2024.496094%200%2054.714844%20C%200%2084.929688%2024.496094%20109.425781%2054.714844%20109.425781%20C%2084.929688%20109.425781%20109.425781%2084.929688%20109.425781%2054.714844%20C%20109.425781%2024.496094%2084.929688%200%2054.714844%200%20Z%20M%2054.714844%200%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%22043bf47973%22%3E%3Cpath%20d%3D%22M%200%200%20L%20109.425781%200%20L%20109.425781%20109.425781%20L%200%20109.425781%20Z%20M%200%200%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%229b7f272683%22%3E%3Cpath%20d%3D%22M%2054.714844%200%20C%2024.496094%200%200%2024.496094%200%2054.714844%20C%200%2084.929688%2024.496094%20109.425781%2054.714844%20109.425781%20C%2084.929688%20109.425781%20109.425781%2084.929688%20109.425781%2054.714844%20C%20109.425781%2024.496094%2084.929688%200%2054.714844%200%20Z%20M%2054.714844%200%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%220de7bba1b7%22%3E%3Crect%20x%3D%220%22%20width%3D%22110%22%20y%3D%220%22%20height%3D%22110%22%3E%3C%2Frect%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%229199fa77f4%22%3E%3Cpath%20d%3D%22M%2052%2019.605469%20L%2058%2019.605469%20L%2058%2036%20L%2052%2036%20Z%20M%2052%2019.605469%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%220bafd6e61c%22%3E%3Cpath%20d%3D%22M%2052%2073%20L%2058%2073%20L%2058%2089.628906%20L%2052%2089.628906%20Z%20M%2052%2073%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%22debb17e101%22%3E%3Cpath%20d%3D%22M%2073%2052%20L%2089.628906%2052%20L%2089.628906%2058%20L%2073%2058%20Z%20M%2073%2052%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%22dab5e2fc2f%22%3E%3Cpath%20d%3D%22M%2019.605469%2052%20L%2036%2052%20L%2036%2058%20L%2019.605469%2058%20Z%20M%2019.605469%2052%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3C%2Fdefs%3E%3Cg%20clip-path%3D%22url(%237342d344c7)%22%3E%3Cg%20clip-path%3D%22url(%23b245e79c78)%22%3E%3Cg%20transform%3D%22matrix(1%2C%200%2C%200%2C%201%2C%20-0%2C%200.000000000000001051)%22%3E%3Cg%20clip-path%3D%22url(%230de7bba1b7)%22%3E%3Cg%20clip-path%3D%22url(%23043bf47973)%22%3E%3Cg%20clip-path%3D%22url(%239b7f272683)%22%3E%3Cpath%20fill%3D%22%23ffc3d6%22%20d%3D%22M%200%200%20L%20109.425781%200%20L%20109.425781%20109.425781%20L%200%20109.425781%20Z%20M%200%200%20%22%20fill-opacity%3D%221%22%20fill-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3Cpath%20fill%3D%22%23a93e74%22%20d%3D%22M%2054.710938%2038.507812%20C%2054.179688%2038.507812%2053.652344%2038.535156%2053.121094%2038.585938%20C%2052.59375%2038.636719%2052.070312%2038.714844%2051.550781%2038.820312%20C%2051.027344%2038.921875%2050.515625%2039.050781%2050.007812%2039.207031%20C%2049.5%2039.359375%2049%2039.539062%2048.511719%2039.742188%20C%2048.019531%2039.945312%2047.539062%2040.171875%2047.074219%2040.421875%20C%2046.605469%2040.671875%2046.148438%2040.945312%2045.710938%2041.238281%20C%2045.269531%2041.535156%2044.84375%2041.847656%2044.433594%2042.1875%20C%2044.023438%2042.523438%2043.628906%2042.878906%2043.253906%2043.253906%20C%2042.878906%2043.628906%2042.523438%2044.023438%2042.1875%2044.433594%20C%2041.847656%2044.84375%2041.535156%2045.269531%2041.238281%2045.710938%20C%2040.945312%2046.148438%2040.671875%2046.605469%2040.421875%2047.074219%20C%2040.171875%2047.539062%2039.945312%2048.019531%2039.742188%2048.511719%20C%2039.539062%2049%2039.359375%2049.5%2039.207031%2050.007812%20C%2039.050781%2050.515625%2038.921875%2051.027344%2038.820312%2051.550781%20C%2038.714844%2052.070312%2038.636719%2052.59375%2038.585938%2053.121094%20C%2038.535156%2053.652344%2038.507812%2054.179688%2038.507812%2054.710938%20C%2038.507812%2055.242188%2038.535156%2055.769531%2038.585938%2056.296875%20C%2038.636719%2056.828125%2038.714844%2057.351562%2038.820312%2057.871094%20C%2038.921875%2058.390625%2039.050781%2058.90625%2039.207031%2059.414062%20C%2039.359375%2059.921875%2039.539062%2060.421875%2039.742188%2060.910156%20C%2039.945312%2061.402344%2040.171875%2061.878906%2040.421875%2062.347656%20C%2040.671875%2062.816406%2040.945312%2063.269531%2041.238281%2063.710938%20C%2041.535156%2064.152344%2041.847656%2064.578125%2042.1875%2064.988281%20C%2042.523438%2065.398438%2042.878906%2065.792969%2043.253906%2066.167969%20C%2043.628906%2066.542969%2044.023438%2066.898438%2044.433594%2067.234375%20C%2044.84375%2067.570312%2045.269531%2067.886719%2045.710938%2068.183594%20C%2046.148438%2068.476562%2046.605469%2068.75%2047.074219%2069%20C%2047.539062%2069.25%2048.019531%2069.476562%2048.511719%2069.679688%20C%2049%2069.882812%2049.5%2070.0625%2050.007812%2070.214844%20C%2050.515625%2070.371094%2051.027344%2070.496094%2051.550781%2070.601562%20C%2052.070312%2070.703125%2052.59375%2070.78125%2053.121094%2070.835938%20C%2053.652344%2070.886719%2054.179688%2070.914062%2054.710938%2070.914062%20C%2055.242188%2070.914062%2055.769531%2070.886719%2056.296875%2070.835938%20C%2056.828125%2070.78125%2057.351562%2070.703125%2057.871094%2070.601562%20C%2058.390625%2070.496094%2058.90625%2070.371094%2059.414062%2070.214844%20C%2059.921875%2070.0625%2060.421875%2069.882812%2060.910156%2069.679688%20C%2061.402344%2069.476562%2061.878906%2069.25%2062.347656%2069%20C%2062.816406%2068.75%2063.269531%2068.476562%2063.710938%2068.183594%20C%2064.152344%2067.886719%2064.578125%2067.570312%2064.988281%2067.234375%20C%2065.398438%2066.898438%2065.792969%2066.542969%2066.167969%2066.167969%20C%2066.542969%2065.792969%2066.898438%2065.398438%2067.234375%2064.988281%20C%2067.570312%2064.578125%2067.886719%2064.152344%2068.183594%2063.710938%20C%2068.476562%2063.269531%2068.75%2062.816406%2069%2062.347656%20C%2069.25%2061.878906%2069.476562%2061.402344%2069.679688%2060.910156%20C%2069.882812%2060.421875%2070.0625%2059.921875%2070.214844%2059.414062%20C%2070.371094%2058.90625%2070.496094%2058.390625%2070.601562%2057.871094%20C%2070.703125%2057.351562%2070.78125%2056.828125%2070.835938%2056.296875%20C%2070.886719%2055.769531%2070.914062%2055.242188%2070.914062%2054.710938%20C%2070.914062%2054.179688%2070.886719%2053.652344%2070.835938%2053.121094%20C%2070.78125%2052.59375%2070.703125%2052.070312%2070.601562%2051.550781%20C%2070.496094%2051.027344%2070.371094%2050.515625%2070.214844%2050.007812%20C%2070.0625%2049.5%2069.882812%2049%2069.679688%2048.511719%20C%2069.476562%2048.019531%2069.25%2047.539062%2069%2047.074219%20C%2068.75%2046.605469%2068.476562%2046.148438%2068.183594%2045.710938%20C%2067.886719%2045.269531%2067.570312%2044.84375%2067.234375%2044.433594%20C%2066.898438%2044.023438%2066.542969%2043.628906%2066.167969%2043.253906%20C%2065.792969%2042.878906%2065.398438%2042.523438%2064.988281%2042.1875%20C%2064.578125%2041.847656%2064.152344%2041.535156%2063.710938%2041.238281%20C%2063.269531%2040.945312%2062.816406%2040.671875%2062.347656%2040.421875%20C%2061.878906%2040.171875%2061.402344%2039.945312%2060.910156%2039.742188%20C%2060.421875%2039.539062%2059.921875%2039.359375%2059.414062%2039.207031%20C%2058.90625%2039.050781%2058.390625%2038.921875%2057.871094%2038.820312%20C%2057.351562%2038.714844%2056.828125%2038.636719%2056.296875%2038.585938%20C%2055.769531%2038.535156%2055.242188%2038.507812%2054.710938%2038.507812%20Z%20M%2054.710938%2065.511719%20C%2054%2065.511719%2053.300781%2065.441406%2052.601562%2065.304688%20C%2051.90625%2065.167969%2051.230469%2064.960938%2050.578125%2064.691406%20C%2049.921875%2064.417969%2049.300781%2064.085938%2048.710938%2063.691406%20C%2048.121094%2063.296875%2047.574219%2062.851562%2047.074219%2062.347656%20C%2046.570312%2061.847656%2046.125%2061.300781%2045.730469%2060.710938%20C%2045.335938%2060.121094%2045.003906%2059.5%2044.730469%2058.84375%20C%2044.460938%2058.1875%2044.253906%2057.511719%2044.117188%2056.816406%20C%2043.976562%2056.121094%2043.910156%2055.417969%2043.910156%2054.710938%20C%2043.910156%2054%2043.976562%2053.300781%2044.117188%2052.601562%20C%2044.253906%2051.90625%2044.460938%2051.230469%2044.730469%2050.578125%20C%2045.003906%2049.921875%2045.335938%2049.300781%2045.730469%2048.710938%20C%2046.125%2048.121094%2046.570312%2047.574219%2047.074219%2047.074219%20C%2047.574219%2046.570312%2048.121094%2046.125%2048.710938%2045.730469%20C%2049.300781%2045.335938%2049.921875%2045.003906%2050.578125%2044.730469%20C%2051.230469%2044.460938%2051.90625%2044.253906%2052.601562%2044.117188%20C%2053.300781%2043.976562%2054%2043.910156%2054.710938%2043.910156%20C%2055.417969%2043.910156%2056.121094%2043.976562%2056.816406%2044.117188%20C%2057.511719%2044.253906%2058.1875%2044.460938%2058.84375%2044.730469%20C%2059.5%2045.003906%2060.121094%2045.335938%2060.710938%2045.730469%20C%2061.300781%2046.125%2061.847656%2046.570312%2062.347656%2047.074219%20C%2062.851562%2047.574219%2063.296875%2048.121094%2063.691406%2048.710938%20C%2064.085938%2049.300781%2064.417969%2049.921875%2064.691406%2050.578125%20C%2064.960938%2051.230469%2065.167969%2051.90625%2065.304688%2052.601562%20C%2065.441406%2053.300781%2065.511719%2054%2065.511719%2054.710938%20C%2065.511719%2055.417969%2065.441406%2056.121094%2065.304688%2056.816406%20C%2065.167969%2057.511719%2064.960938%2058.1875%2064.691406%2058.84375%20C%2064.417969%2059.5%2064.085938%2060.121094%2063.691406%2060.710938%20C%2063.296875%2061.300781%2062.851562%2061.847656%2062.347656%2062.347656%20C%2061.847656%2062.851562%2061.300781%2063.296875%2060.710938%2063.691406%20C%2060.121094%2064.085938%2059.5%2064.417969%2058.84375%2064.691406%20C%2058.1875%2064.960938%2057.511719%2065.167969%2056.816406%2065.304688%20C%2056.121094%2065.441406%2055.417969%2065.511719%2054.710938%2065.511719%20Z%20M%2054.710938%2065.511719%20%22%20fill-opacity%3D%221%22%20fill-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3Cg%20clip-path%3D%22url(%239199fa77f4)%22%3E%3Cpath%20fill%3D%22%23a93e74%22%20d%3D%22M%2054.710938%2035.808594%20C%2055.070312%2035.808594%2055.414062%2035.738281%2055.742188%2035.601562%20C%2056.074219%2035.464844%2056.367188%2035.269531%2056.621094%2035.015625%20C%2056.875%2034.765625%2057.070312%2034.472656%2057.207031%2034.140625%20C%2057.34375%2033.808594%2057.410156%2033.464844%2057.410156%2033.109375%20L%2057.410156%2022.304688%20C%2057.410156%2021.949219%2057.34375%2021.601562%2057.207031%2021.273438%20C%2057.070312%2020.941406%2056.875%2020.648438%2056.621094%2020.398438%20C%2056.367188%2020.144531%2056.074219%2019.949219%2055.742188%2019.8125%20C%2055.414062%2019.675781%2055.070312%2019.605469%2054.710938%2019.605469%20C%2054.351562%2019.605469%2054.007812%2019.675781%2053.675781%2019.8125%20C%2053.347656%2019.949219%2053.054688%2020.144531%2052.800781%2020.398438%20C%2052.546875%2020.648438%2052.351562%2020.941406%2052.214844%2021.273438%20C%2052.078125%2021.601562%2052.011719%2021.949219%2052.011719%2022.304688%20L%2052.011719%2033.109375%20C%2052.011719%2033.464844%2052.078125%2033.808594%2052.214844%2034.140625%20C%2052.351562%2034.472656%2052.546875%2034.765625%2052.800781%2035.015625%20C%2053.054688%2035.269531%2053.347656%2035.464844%2053.675781%2035.601562%20C%2054.007812%2035.738281%2054.351562%2035.808594%2054.710938%2035.808594%20Z%20M%2054.710938%2035.808594%20%22%20fill-opacity%3D%221%22%20fill-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2Fg%3E%3Cg%20clip-path%3D%22url(%230bafd6e61c)%22%3E%3Cpath%20fill%3D%22%23a93e74%22%20d%3D%22M%2054.710938%2073.613281%20C%2054.351562%2073.613281%2054.007812%2073.683594%2053.675781%2073.820312%20C%2053.347656%2073.957031%2053.054688%2074.152344%2052.800781%2074.402344%20C%2052.546875%2074.65625%2052.351562%2074.949219%2052.214844%2075.28125%20C%2052.078125%2075.609375%2052.011719%2075.957031%2052.011719%2076.3125%20L%2052.011719%2087.113281%20C%2052.011719%2087.472656%2052.078125%2087.816406%2052.214844%2088.148438%20C%2052.351562%2088.480469%2052.546875%2088.769531%2052.800781%2089.023438%20C%2053.054688%2089.277344%2053.347656%2089.472656%2053.675781%2089.609375%20C%2054.007812%2089.746094%2054.351562%2089.816406%2054.710938%2089.816406%20C%2055.070312%2089.816406%2055.414062%2089.746094%2055.742188%2089.609375%20C%2056.074219%2089.472656%2056.367188%2089.277344%2056.621094%2089.023438%20C%2056.875%2088.769531%2057.070312%2088.480469%2057.207031%2088.148438%20C%2057.34375%2087.816406%2057.410156%2087.472656%2057.410156%2087.113281%20L%2057.410156%2076.3125%20C%2057.410156%2075.957031%2057.34375%2075.609375%2057.207031%2075.28125%20C%2057.070312%2074.949219%2056.875%2074.65625%2056.621094%2074.402344%20C%2056.367188%2074.152344%2056.074219%2073.957031%2055.742188%2073.820312%20C%2055.414062%2073.683594%2055.070312%2073.613281%2054.710938%2073.613281%20Z%20M%2054.710938%2073.613281%20%22%20fill-opacity%3D%221%22%20fill-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2Fg%3E%3Cg%20clip-path%3D%22url(%23debb17e101)%22%3E%3Cpath%20fill%3D%22%23a93e74%22%20d%3D%22M%2087.113281%2052.011719%20L%2076.3125%2052.011719%20C%2075.957031%2052.011719%2075.609375%2052.078125%2075.28125%2052.214844%20C%2074.949219%2052.351562%2074.65625%2052.546875%2074.402344%2052.800781%20C%2074.152344%2053.054688%2073.957031%2053.347656%2073.820312%2053.675781%20C%2073.683594%2054.007812%2073.613281%2054.351562%2073.613281%2054.710938%20C%2073.613281%2055.070312%2073.683594%2055.414062%2073.820312%2055.742188%20C%2073.957031%2056.074219%2074.152344%2056.367188%2074.402344%2056.621094%20C%2074.65625%2056.875%2074.949219%2057.070312%2075.28125%2057.207031%20C%2075.609375%2057.34375%2075.957031%2057.410156%2076.3125%2057.410156%20L%2087.113281%2057.410156%20C%2087.472656%2057.410156%2087.816406%2057.34375%2088.148438%2057.207031%20C%2088.480469%2057.070312%2088.769531%2056.875%2089.023438%2056.621094%20C%2089.277344%2056.367188%2089.472656%2056.074219%2089.609375%2055.742188%20C%2089.746094%2055.414062%2089.816406%2055.070312%2089.816406%2054.710938%20C%2089.816406%2054.351562%2089.746094%2054.007812%2089.609375%2053.675781%20C%2089.472656%2053.347656%2089.277344%2053.054688%2089.023438%2052.800781%20C%2088.769531%2052.546875%2088.480469%2052.351562%2088.148438%2052.214844%20C%2087.816406%2052.078125%2087.472656%2052.011719%2087.113281%2052.011719%20Z%20M%2087.113281%2052.011719%20%22%20fill-opacity%3D%221%22%20fill-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2Fg%3E%3Cpath%20fill%3D%22%23a93e74%22%20d%3D%22M%2069.804688%2042.316406%20C%2070.542969%2042.3125%2071.171875%2042.050781%2071.695312%2041.53125%20L%2079.339844%2033.890625%20C%2079.558594%2033.632812%2079.726562%2033.34375%2079.835938%2033.019531%20C%2079.949219%2032.699219%2080%2032.371094%2079.984375%2032.03125%20C%2079.972656%2031.691406%2079.898438%2031.363281%2079.761719%2031.054688%20C%2079.625%2030.742188%2079.4375%2030.464844%2079.195312%2030.226562%20C%2078.957031%2029.984375%2078.679688%2029.796875%2078.367188%2029.660156%20C%2078.058594%2029.523438%2077.730469%2029.449219%2077.390625%2029.4375%20C%2077.050781%2029.421875%2076.722656%2029.472656%2076.398438%2029.582031%20C%2076.078125%2029.695312%2075.789062%2029.863281%2075.53125%2030.082031%20L%2067.886719%2037.726562%20C%2067.636719%2037.976562%2067.441406%2038.269531%2067.308594%2038.597656%20C%2067.171875%2038.929688%2067.101562%2039.273438%2067.101562%2039.628906%20C%2067.101562%2039.984375%2067.171875%2040.328125%2067.308594%2040.660156%20C%2067.441406%2040.988281%2067.636719%2041.28125%2067.886719%2041.53125%20C%2068.417969%2042.058594%2069.058594%2042.320312%2069.804688%2042.316406%20Z%20M%2069.804688%2042.316406%20%22%20fill-opacity%3D%221%22%20fill-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3Cpath%20fill%3D%22%23a93e74%22%20d%3D%22M%2037.726562%2041.53125%20C%2037.976562%2041.785156%2038.269531%2041.976562%2038.597656%2042.113281%20C%2038.929688%2042.25%2039.273438%2042.316406%2039.628906%2042.316406%20C%2039.984375%2042.316406%2040.328125%2042.25%2040.660156%2042.113281%20C%2040.988281%2041.976562%2041.28125%2041.785156%2041.53125%2041.53125%20C%2041.785156%2041.28125%2041.976562%2040.988281%2042.113281%2040.660156%20C%2042.25%2040.328125%2042.316406%2039.984375%2042.316406%2039.628906%20C%2042.316406%2039.273438%2042.25%2038.929688%2042.113281%2038.597656%20C%2041.976562%2038.269531%2041.785156%2037.976562%2041.53125%2037.726562%20L%2033.890625%2030.082031%20C%2033.644531%2029.796875%2033.355469%2029.574219%2033.015625%2029.410156%20C%2032.675781%2029.246094%2032.320312%2029.15625%2031.945312%2029.140625%20C%2031.566406%2029.125%2031.203125%2029.1875%2030.855469%2029.324219%20C%2030.503906%2029.460938%2030.195312%2029.664062%2029.929688%2029.929688%20C%2029.664062%2030.195312%2029.460938%2030.503906%2029.324219%2030.855469%20C%2029.1875%2031.203125%2029.125%2031.566406%2029.140625%2031.945312%20C%2029.15625%2032.320312%2029.246094%2032.675781%2029.410156%2033.015625%20C%2029.574219%2033.355469%2029.796875%2033.644531%2030.082031%2033.890625%20Z%20M%2037.726562%2041.53125%20%22%20fill-opacity%3D%221%22%20fill-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3Cpath%20fill%3D%22%23a93e74%22%20d%3D%22M%2071.695312%2070.589844%20C%2071.4375%2070.367188%2071.148438%2070.199219%2070.828125%2070.089844%20C%2070.503906%2069.976562%2070.175781%2069.929688%2069.835938%2069.941406%20C%2069.496094%2069.953125%2069.167969%2070.027344%2068.859375%2070.164062%20C%2068.546875%2070.300781%2068.269531%2070.488281%2068.03125%2070.730469%20C%2067.789062%2070.972656%2067.601562%2071.246094%2067.464844%2071.558594%20C%2067.328125%2071.871094%2067.253906%2072.195312%2067.242188%2072.535156%20C%2067.226562%2072.875%2067.277344%2073.207031%2067.390625%2073.527344%20C%2067.5%2073.847656%2067.667969%2074.136719%2067.886719%2074.394531%20L%2075.53125%2082.039062%20C%2075.785156%2082.289062%2076.074219%2082.484375%2076.40625%2082.621094%20C%2076.734375%2082.753906%2077.078125%2082.824219%2077.433594%2082.824219%20C%2077.789062%2082.824219%2078.132812%2082.753906%2078.464844%2082.621094%20C%2078.792969%2082.484375%2079.085938%2082.289062%2079.339844%2082.039062%20C%2079.589844%2081.785156%2079.785156%2081.492188%2079.917969%2081.164062%20C%2080.054688%2080.835938%2080.125%2080.492188%2080.125%2080.132812%20C%2080.125%2079.777344%2080.054688%2079.433594%2079.917969%2079.105469%20C%2079.785156%2078.773438%2079.589844%2078.484375%2079.339844%2078.230469%20Z%20M%2071.695312%2070.589844%20%22%20fill-opacity%3D%221%22%20fill-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3Cpath%20fill%3D%22%23a93e74%22%20d%3D%22M%2037.726562%2067.886719%20L%2030.082031%2075.53125%20C%2029.832031%2075.785156%2029.636719%2076.074219%2029.5%2076.40625%20C%2029.367188%2076.734375%2029.296875%2077.078125%2029.296875%2077.433594%20C%2029.296875%2077.789062%2029.367188%2078.132812%2029.5%2078.464844%20C%2029.636719%2078.792969%2029.832031%2079.085938%2030.082031%2079.339844%20C%2030.335938%2079.589844%2030.628906%2079.785156%2030.957031%2079.917969%20C%2031.285156%2080.054688%2031.628906%2080.125%2031.988281%2080.125%20C%2032.34375%2080.125%2032.6875%2080.054688%2033.015625%2079.917969%20C%2033.347656%2079.785156%2033.636719%2079.589844%2033.890625%2079.339844%20L%2041.53125%2071.695312%20C%2041.753906%2071.4375%2041.921875%2071.148438%2042.03125%2070.828125%20C%2042.144531%2070.503906%2042.191406%2070.175781%2042.179688%2069.835938%20C%2042.167969%2069.496094%2042.09375%2069.167969%2041.957031%2068.859375%20C%2041.820312%2068.546875%2041.632812%2068.269531%2041.390625%2068.03125%20C%2041.152344%2067.789062%2040.875%2067.601562%2040.5625%2067.464844%20C%2040.25%2067.328125%2039.925781%2067.253906%2039.585938%2067.242188%20C%2039.246094%2067.226562%2038.914062%2067.277344%2038.59375%2067.390625%20C%2038.273438%2067.5%2037.984375%2067.667969%2037.726562%2067.886719%20Z%20M%2037.726562%2067.886719%20%22%20fill-opacity%3D%221%22%20fill-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3Cg%20clip-path%3D%22url(%23dab5e2fc2f)%22%3E%3Cpath%20fill%3D%22%23a93e74%22%20d%3D%22M%2035.808594%2054.710938%20C%2035.808594%2054.351562%2035.738281%2054.007812%2035.601562%2053.675781%20C%2035.464844%2053.347656%2035.269531%2053.054688%2035.015625%2052.800781%20C%2034.765625%2052.546875%2034.472656%2052.351562%2034.140625%2052.214844%20C%2033.808594%2052.078125%2033.464844%2052.011719%2033.109375%2052.011719%20L%2022.304688%2052.011719%20C%2021.949219%2052.011719%2021.601562%2052.078125%2021.273438%2052.214844%20C%2020.941406%2052.351562%2020.648438%2052.546875%2020.398438%2052.800781%20C%2020.144531%2053.054688%2019.949219%2053.347656%2019.8125%2053.675781%20C%2019.675781%2054.007812%2019.605469%2054.351562%2019.605469%2054.710938%20C%2019.605469%2055.070312%2019.675781%2055.414062%2019.8125%2055.742188%20C%2019.949219%2056.074219%2020.144531%2056.367188%2020.398438%2056.621094%20C%2020.648438%2056.875%2020.941406%2057.070312%2021.273438%2057.207031%20C%2021.601562%2057.34375%2021.949219%2057.410156%2022.304688%2057.410156%20L%2033.109375%2057.410156%20C%2033.464844%2057.410156%2033.808594%2057.34375%2034.140625%2057.207031%20C%2034.472656%2057.070312%2034.765625%2056.875%2035.015625%2056.621094%20C%2035.269531%2056.367188%2035.464844%2056.074219%2035.601562%2055.742188%20C%2035.738281%2055.414062%2035.808594%2055.070312%2035.808594%2054.710938%20Z%20M%2035.808594%2054.710938%20%22%20fill-opacity%3D%221%22%20fill-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2Fg%3E%3C%2Fsvg%3E',
  energy: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20xmlns%3Axlink%3D%22http%3A%2F%2Fwww.w3.org%2F1999%2Fxlink%22%20width%3D%22147%22%20zoomAndPan%3D%22magnify%22%20viewBox%3D%220%200%20110.25%20110.249996%22%20height%3D%22147%22%20preserveAspectRatio%3D%22xMidYMid%20meet%22%20version%3D%221.0%22%3E%3Cdefs%3E%3CclipPath%20id%3D%22d471142e11%22%3E%3Cpath%20d%3D%22M%200%200%20L%20108.976562%200%20L%20108.976562%20108.976562%20L%200%20108.976562%20Z%20M%200%200%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%221c21cbbc0b%22%3E%3Cpath%20d%3D%22M%2054.488281%200%20C%2024.394531%200%200%2024.394531%200%2054.488281%20C%200%2084.582031%2024.394531%20108.976562%2054.488281%20108.976562%20C%2084.582031%20108.976562%20108.976562%2084.582031%20108.976562%2054.488281%20C%20108.976562%2024.394531%2084.582031%200%2054.488281%200%20Z%20M%2054.488281%200%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%224d4efcdbdc%22%3E%3Cpath%20d%3D%22M%200%200%20L%20108.976562%200%20L%20108.976562%20108.976562%20L%200%20108.976562%20Z%20M%200%200%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%22865bb0b763%22%3E%3Cpath%20d%3D%22M%2054.488281%200%20C%2024.394531%200%200%2024.394531%200%2054.488281%20C%200%2084.582031%2024.394531%20108.976562%2054.488281%20108.976562%20C%2084.582031%20108.976562%20108.976562%2084.582031%20108.976562%2054.488281%20C%20108.976562%2024.394531%2084.582031%200%2054.488281%200%20Z%20M%2054.488281%200%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%2262882989ab%22%3E%3Crect%20x%3D%220%22%20width%3D%22109%22%20y%3D%220%22%20height%3D%22109%22%3E%3C%2Frect%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%22b8ae2d57f0%22%3E%3Cpath%20d%3D%22M%2026.28125%2017%20L%2082.898438%2017%20L%2082.898438%2092%20L%2026.28125%2092%20Z%20M%2026.28125%2017%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3C%2Fdefs%3E%3Cg%20clip-path%3D%22url(%23d471142e11)%22%3E%3Cg%20clip-path%3D%22url(%231c21cbbc0b)%22%3E%3Cg%20transform%3D%22matrix(1%2C%200%2C%200%2C%201%2C%200%2C%200.000000000000001051)%22%3E%3Cg%20clip-path%3D%22url(%2362882989ab)%22%3E%3Cg%20clip-path%3D%22url(%234d4efcdbdc)%22%3E%3Cg%20clip-path%3D%22url(%23865bb0b763)%22%3E%3Cpath%20fill%3D%22%23fe7d4e%22%20d%3D%22M%200%200%20L%20108.976562%200%20L%20108.976562%20108.976562%20L%200%20108.976562%20Z%20M%200%200%20%22%20fill-opacity%3D%221%22%20fill-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3Cg%20clip-path%3D%22url(%23b8ae2d57f0)%22%3E%3Cpath%20fill%3D%22%235f240f%22%20d%3D%22M%2049.855469%2091.683594%20C%2050.4375%2091.867188%2051.039062%2091.957031%2051.640625%2091.957031%20C%2053.601562%2091.957031%2055.4375%2090.992188%2056.550781%2089.375%20L%2081.632812%2052.996094%20C%2082.890625%2051.171875%2083.035156%2048.796875%2082.003906%2046.832031%20C%2080.972656%2044.863281%2078.933594%2043.632812%2076.710938%2043.636719%20L%2063.308594%2043.636719%20L%2063.308594%2022.980469%20C%2063.308594%2020.367188%2061.605469%2018.058594%2059.113281%2017.28125%20C%2056.613281%2016.507812%2053.902344%2017.441406%2052.417969%2019.589844%20L%2027.339844%2055.96875%20C%2026.082031%2057.796875%2025.933594%2060.167969%2026.96875%2062.132812%20C%2028%2064.101562%2030.035156%2065.332031%2032.257812%2065.328125%20L%2045.660156%2065.328125%20L%2045.660156%2085.972656%20C%2045.640625%2088.597656%2047.351562%2090.917969%2049.859375%2091.6875%20Z%20M%2034.082031%2058.414062%20L%2056.378906%2026.058594%20L%2056.378906%2050.554688%20L%2074.890625%2050.554688%20L%2052.613281%2082.910156%20L%2052.613281%2058.414062%20Z%20M%2034.082031%2058.414062%20%22%20fill-opacity%3D%221%22%20fill-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2Fg%3E%3C%2Fsvg%3E',
  growth: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20xmlns%3Axlink%3D%22http%3A%2F%2Fwww.w3.org%2F1999%2Fxlink%22%20width%3D%22147%22%20zoomAndPan%3D%22magnify%22%20viewBox%3D%220%200%20110.25%20110.249996%22%20height%3D%22147%22%20preserveAspectRatio%3D%22xMidYMid%20meet%22%20version%3D%221.0%22%3E%3Cdefs%3E%3CclipPath%20id%3D%2260734c0493%22%3E%3Cpath%20d%3D%22M%200%200%20L%20108.976562%200%20L%20108.976562%20108.976562%20L%200%20108.976562%20Z%20M%200%200%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%225f601e7f95%22%3E%3Cpath%20d%3D%22M%2054.488281%200%20C%2024.394531%200%200%2024.394531%200%2054.488281%20C%200%2084.582031%2024.394531%20108.976562%2054.488281%20108.976562%20C%2084.582031%20108.976562%20108.976562%2084.582031%20108.976562%2054.488281%20C%20108.976562%2024.394531%2084.582031%200%2054.488281%200%20Z%20M%2054.488281%200%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%226a9ede7c4e%22%3E%3Cpath%20d%3D%22M%200%200%20L%20108.976562%200%20L%20108.976562%20108.976562%20L%200%20108.976562%20Z%20M%200%200%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%224dea04e5d6%22%3E%3Cpath%20d%3D%22M%2054.488281%200%20C%2024.394531%200%200%2024.394531%200%2054.488281%20C%200%2084.582031%2024.394531%20108.976562%2054.488281%20108.976562%20C%2084.582031%20108.976562%20108.976562%2084.582031%20108.976562%2054.488281%20C%20108.976562%2024.394531%2084.582031%200%2054.488281%200%20Z%20M%2054.488281%200%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%22dd0817fb29%22%3E%3Crect%20x%3D%220%22%20width%3D%22109%22%20y%3D%220%22%20height%3D%22109%22%3E%3C%2Frect%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%221501f89ecd%22%3E%3Cpath%20d%3D%22M%2020.5%2020.5%20L%2088.289062%2020.5%20L%2088.289062%2088.289062%20L%2020.5%2088.289062%20Z%20M%2020.5%2020.5%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3C%2Fdefs%3E%3Cg%20clip-path%3D%22url(%2360734c0493)%22%3E%3Cg%20clip-path%3D%22url(%235f601e7f95)%22%3E%3Cg%20transform%3D%22matrix(1%2C%200%2C%200%2C%201%2C%200%2C%200.000000000000001051)%22%3E%3Cg%20clip-path%3D%22url(%23dd0817fb29)%22%3E%3Cg%20clip-path%3D%22url(%236a9ede7c4e)%22%3E%3Cg%20clip-path%3D%22url(%234dea04e5d6)%22%3E%3Cpath%20fill%3D%22%2396e9a9%22%20d%3D%22M%200%200%20L%20108.976562%200%20L%20108.976562%20108.976562%20L%200%20108.976562%20Z%20M%200%200%20%22%20fill-opacity%3D%221%22%20fill-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3Cg%20clip-path%3D%22url(%231501f89ecd)%22%3E%3Cpath%20fill%3D%22%2324462c%22%20d%3D%22M%2054.546875%2088.472656%20C%2048.390625%2088.449219%2043.410156%2083.464844%2043.382812%2077.3125%20L%2043.382812%2065.609375%20L%2031.679688%2065.605469%20C%2025.511719%2065.605469%2020.515625%2060.605469%2020.515625%2054.441406%20C%2020.515625%2048.277344%2025.511719%2043.28125%2031.679688%2043.28125%20L%2043.386719%2043.28125%20L%2043.382812%2031.574219%20C%2043.429688%2025.445312%2048.414062%2020.496094%2054.546875%2020.5%20C%2060.679688%2020.5%2065.664062%2025.445312%2065.710938%2031.574219%20L%2065.710938%2043.277344%20L%2077.417969%2043.277344%20L%2077.414062%2043.28125%20C%2083.519531%2043.34375%2088.441406%2048.300781%2088.460938%2054.402344%20C%2088.484375%2060.507812%2083.601562%2065.496094%2077.5%2065.609375%20C%2077.394531%2065.679688%2065.8125%2065.558594%2065.710938%2065.609375%20L%2065.710938%2077.3125%20C%2065.699219%2083.476562%2060.707031%2088.46875%2054.546875%2088.472656%20Z%20M%2031.675781%2049.808594%20C%2029.144531%2049.847656%2027.105469%2051.910156%2027.105469%2054.445312%20C%2027.105469%2056.976562%2029.144531%2059.042969%2031.675781%2059.078125%20L%2046.644531%2059.078125%20C%2047.511719%2059.078125%2048.34375%2059.425781%2048.953125%2060.039062%20C%2049.566406%2060.648438%2049.910156%2061.480469%2049.910156%2062.34375%20L%2049.910156%2077.3125%20C%2049.910156%2079.867188%2051.988281%2081.945312%2054.542969%2081.945312%20C%2057.101562%2081.945312%2059.179688%2079.867188%2059.179688%2077.3125%20L%2059.179688%2062.34375%20C%2059.179688%2061.476562%2059.519531%2060.648438%2060.132812%2060.039062%20C%2060.746094%2059.425781%2061.578125%2059.078125%2062.441406%2059.078125%20L%2077.371094%2059.078125%20C%2078.601562%2059.082031%2079.789062%2058.59375%2080.664062%2057.71875%20C%2081.535156%2056.847656%2082.023438%2055.660156%2082.015625%2054.425781%20C%2082.011719%2053.191406%2081.515625%2052.011719%2080.636719%2051.140625%20C%2079.757812%2050.273438%2078.566406%2049.792969%2077.332031%2049.804688%20L%2062.445312%2049.804688%20L%2062.445312%2049.808594%20C%2061.578125%2049.808594%2060.746094%2049.464844%2060.136719%2048.851562%20C%2059.523438%2048.238281%2059.179688%2047.410156%2059.179688%2046.546875%20L%2059.179688%2031.574219%20C%2059.183594%2030.347656%2058.695312%2029.164062%2057.828125%2028.296875%20C%2056.492188%2026.996094%2054.507812%2026.621094%2052.792969%2027.332031%20C%2051.070312%2028.046875%2049.941406%2029.714844%2049.910156%2031.574219%20L%2049.910156%2046.542969%20C%2049.910156%2047.410156%2049.570312%2048.238281%2048.957031%2048.847656%20C%2048.34375%2049.460938%2047.515625%2049.808594%2046.648438%2049.808594%20Z%20M%2031.675781%2049.808594%20%22%20fill-opacity%3D%221%22%20fill-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2Fg%3E%3C%2Fsvg%3E',
  edge: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20xmlns%3Axlink%3D%22http%3A%2F%2Fwww.w3.org%2F1999%2Fxlink%22%20width%3D%22147%22%20zoomAndPan%3D%22magnify%22%20viewBox%3D%220%200%20110.25%20110.249996%22%20height%3D%22147%22%20preserveAspectRatio%3D%22xMidYMid%20meet%22%20version%3D%221.0%22%3E%3Cdefs%3E%3CclipPath%20id%3D%223096b8e984%22%3E%3Cpath%20d%3D%22M%200%200%20L%20108.976562%200%20L%20108.976562%20108.976562%20L%200%20108.976562%20Z%20M%200%200%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%22c36cf34156%22%3E%3Cpath%20d%3D%22M%2054.488281%200%20C%2024.394531%200%200%2024.394531%200%2054.488281%20C%200%2084.582031%2024.394531%20108.976562%2054.488281%20108.976562%20C%2084.582031%20108.976562%20108.976562%2084.582031%20108.976562%2054.488281%20C%20108.976562%2024.394531%2084.582031%200%2054.488281%200%20Z%20M%2054.488281%200%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%22f20b4c062c%22%3E%3Cpath%20d%3D%22M%200%200%20L%20108.976562%200%20L%20108.976562%20108.976562%20L%200%20108.976562%20Z%20M%200%200%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%225dcb5c131d%22%3E%3Cpath%20d%3D%22M%2054.488281%200%20C%2024.394531%200%200%2024.394531%200%2054.488281%20C%200%2084.582031%2024.394531%20108.976562%2054.488281%20108.976562%20C%2084.582031%20108.976562%20108.976562%2084.582031%20108.976562%2054.488281%20C%20108.976562%2024.394531%2084.582031%200%2054.488281%200%20Z%20M%2054.488281%200%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%22dde3cdeca8%22%3E%3Crect%20x%3D%220%22%20width%3D%22109%22%20y%3D%220%22%20height%3D%22109%22%3E%3C%2Frect%3E%3C%2FclipPath%3E%3C%2Fdefs%3E%3Cg%20clip-path%3D%22url(%233096b8e984)%22%3E%3Cg%20clip-path%3D%22url(%23c36cf34156)%22%3E%3Cg%20transform%3D%22matrix(1%2C%200%2C%200%2C%201%2C%20-0%2C%200.000000000000001051)%22%3E%3Cg%20clip-path%3D%22url(%23dde3cdeca8)%22%3E%3Cg%20clip-path%3D%22url(%23f20b4c062c)%22%3E%3Cg%20clip-path%3D%22url(%235dcb5c131d)%22%3E%3Cpath%20fill%3D%22%23fdc2fb%22%20d%3D%22M%200%200%20L%20108.976562%200%20L%20108.976562%20108.976562%20L%200%20108.976562%20Z%20M%200%200%20%22%20fill-opacity%3D%221%22%20fill-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3Cpath%20fill%3D%22%23553653%22%20d%3D%22M%2061.246094%2041.375%20L%2054.917969%2027.699219%20C%2054.851562%2027.554688%2054.789062%2027.507812%2054.753906%2027.488281%20C%2054.699219%2027.457031%2054.609375%2027.421875%2054.488281%2027.421875%20C%2054.367188%2027.421875%2054.277344%2027.457031%2054.222656%2027.488281%20C%2054.1875%2027.507812%2054.125%2027.554688%2054.058594%2027.699219%20L%2047.730469%2041.375%20C%2046.609375%2043.796875%2044.316406%2045.464844%2041.664062%2045.789062%20L%2026.714844%2047.605469%20C%2026.554688%2047.625%2026.496094%2047.671875%2026.464844%2047.699219%20C%2026.417969%2047.738281%2026.355469%2047.816406%2026.320312%2047.929688%20C%2026.28125%2048.042969%2026.285156%2048.140625%2026.300781%2048.203125%20C%2026.308594%2048.242188%2026.332031%2048.316406%2026.445312%2048.425781%20L%2037.5%2058.734375%20C%2039.441406%2060.550781%2040.316406%2063.238281%2039.804688%2065.847656%20L%2036.90625%2080.6875%20C%2036.878906%2080.84375%2036.902344%2080.914062%2036.917969%2080.953125%20C%2036.941406%2081.011719%2036.996094%2081.09375%2037.09375%2081.164062%20C%2037.191406%2081.234375%2037.285156%2081.261719%2037.347656%2081.265625%20C%2037.390625%2081.269531%2037.464844%2081.269531%2037.605469%2081.191406%20L%2050.730469%2073.863281%20C%2053.066406%2072.558594%2055.910156%2072.558594%2058.246094%2073.863281%20L%2071.371094%2081.191406%20C%2071.511719%2081.269531%2071.585938%2081.269531%2071.625%2081.265625%20C%2071.691406%2081.261719%2071.785156%2081.234375%2071.882812%2081.164062%20C%2071.976562%2081.09375%2072.035156%2081.011719%2072.058594%2080.953125%20C%2072.074219%2080.914062%2072.097656%2080.84375%2072.066406%2080.6875%20L%2069.171875%2065.847656%20C%2068.660156%2063.238281%2069.53125%2060.550781%2071.476562%2058.734375%20L%2082.527344%2048.425781%20C%2082.644531%2048.316406%2082.667969%2048.242188%2082.675781%2048.203125%20C%2082.691406%2048.140625%2082.695312%2048.042969%2082.65625%2047.929688%20C%2082.621094%2047.816406%2082.558594%2047.738281%2082.511719%2047.699219%20C%2082.480469%2047.671875%2082.421875%2047.625%2082.261719%2047.605469%20L%2067.3125%2045.789062%20C%2064.660156%2045.464844%2062.367188%2043.796875%2061.246094%2041.375%20Z%20M%2059.4375%2025.605469%20C%2057.488281%2021.386719%2051.488281%2021.386719%2049.539062%2025.605469%20L%2043.210938%2039.28125%20C%2042.8125%2040.140625%2042%2040.730469%2041.0625%2040.84375%20L%2026.113281%2042.664062%20C%2021.511719%2043.222656%2019.660156%2048.902344%2023.050781%2052.066406%20L%2034.101562%2062.378906%20C%2034.789062%2063.019531%2035.097656%2063.96875%2034.917969%2064.894531%20L%2032.019531%2079.734375%20C%2031.128906%2084.289062%2035.976562%2087.804688%2040.03125%2085.539062%20L%2053.15625%2078.210938%20C%2053.984375%2077.75%2054.992188%2077.75%2055.816406%2078.210938%20L%2068.941406%2085.539062%20C%2072.996094%2087.804688%2077.847656%2084.289062%2076.957031%2079.734375%20L%2074.058594%2064.894531%20C%2073.878906%2063.96875%2074.1875%2063.019531%2074.875%2062.378906%20L%2085.925781%2052.066406%20C%2089.316406%2048.902344%2087.464844%2043.222656%2082.863281%2042.664062%20L%2067.914062%2040.84375%20C%2066.972656%2040.730469%2066.164062%2040.140625%2065.765625%2039.28125%20Z%20M%2059.4375%2025.605469%20%22%20fill-opacity%3D%221%22%20fill-rule%3D%22evenodd%22%3E%3C%2Fpath%3E%3Cpath%20fill%3D%22%23553653%22%20d%3D%22M%2060.480469%2042.855469%20L%2054.867188%2030.726562%20C%2054.804688%2030.597656%2054.75%2030.558594%2054.722656%2030.539062%20C%2054.671875%2030.511719%2054.589844%2030.480469%2054.484375%2030.480469%20C%2054.378906%2030.480469%2054.296875%2030.511719%2054.246094%2030.539062%20C%2054.21875%2030.558594%2054.160156%2030.597656%2054.101562%2030.726562%20L%2048.488281%2042.855469%20C%2047.496094%2045.003906%2045.460938%2046.488281%2043.109375%2046.773438%20L%2029.84375%2048.386719%20C%2029.707031%2048.402344%2029.652344%2048.445312%2029.625%2048.46875%20C%2029.582031%2048.503906%2029.527344%2048.574219%2029.496094%2048.675781%20C%2029.460938%2048.773438%2029.464844%2048.859375%2029.476562%2048.917969%20C%2029.488281%2048.953125%2029.503906%2049.015625%2029.609375%2049.113281%20L%2039.414062%2058.257812%20C%2041.136719%2059.867188%2041.910156%2062.253906%2041.460938%2064.570312%20L%2038.886719%2077.734375%20C%2038.863281%2077.871094%2038.882812%2077.933594%2038.898438%2077.96875%20C%2038.917969%2078.019531%2038.96875%2078.089844%2039.054688%2078.152344%20C%2039.140625%2078.214844%2039.222656%2078.242188%2039.28125%2078.246094%20C%2039.316406%2078.25%2039.382812%2078.25%2039.507812%2078.179688%20L%2051.152344%2071.679688%20C%2053.222656%2070.523438%2055.746094%2070.523438%2057.816406%2071.679688%20L%2069.460938%2078.179688%20C%2069.585938%2078.25%2069.652344%2078.25%2069.6875%2078.246094%20C%2069.746094%2078.242188%2069.828125%2078.214844%2069.914062%2078.152344%20C%2070%2078.089844%2070.050781%2078.019531%2070.070312%2077.96875%20C%2070.085938%2077.933594%2070.105469%2077.871094%2070.078125%2077.734375%20L%2067.507812%2064.570312%20C%2067.058594%2062.253906%2067.832031%2059.867188%2069.554688%2058.257812%20L%2079.359375%2049.113281%20C%2079.460938%2049.015625%2079.480469%2048.953125%2079.492188%2048.917969%20C%2079.503906%2048.859375%2079.503906%2048.773438%2079.472656%2048.675781%20C%2079.441406%2048.574219%2079.386719%2048.503906%2079.34375%2048.46875%20C%2079.316406%2048.445312%2079.261719%2048.402344%2079.125%2048.386719%20L%2065.859375%2046.773438%20C%2063.507812%2046.488281%2061.472656%2045.003906%2060.480469%2042.855469%20Z%20M%2058.875%2028.871094%20C%2057.144531%2025.128906%2051.824219%2025.128906%2050.09375%2028.871094%20L%2044.480469%2041%20C%2044.128906%2041.761719%2043.40625%2042.285156%2042.574219%2042.386719%20L%2029.3125%2044%20C%2025.230469%2044.496094%2023.589844%2049.535156%2026.59375%2052.34375%20L%2036.398438%2061.488281%20C%2037.007812%2062.058594%2037.28125%2062.902344%2037.121094%2063.722656%20L%2034.550781%2076.886719%20C%2033.761719%2080.929688%2038.0625%2084.046875%2041.660156%2082.039062%20L%2053.304688%2075.535156%20C%2054.039062%2075.128906%2054.929688%2075.128906%2055.664062%2075.535156%20L%2067.308594%2082.039062%20C%2070.90625%2084.046875%2075.207031%2080.929688%2074.414062%2076.886719%20L%2071.84375%2063.722656%20C%2071.683594%2062.902344%2071.960938%2062.058594%2072.570312%2061.488281%20L%2082.375%2052.34375%20C%2085.378906%2049.535156%2083.738281%2044.496094%2079.65625%2044%20L%2066.394531%2042.386719%20C%2065.5625%2042.285156%2064.839844%2041.761719%2064.488281%2041%20Z%20M%2058.875%2028.871094%20%22%20fill-opacity%3D%221%22%20fill-rule%3D%22evenodd%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E',
  vitality: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20xmlns%3Axlink%3D%22http%3A%2F%2Fwww.w3.org%2F1999%2Fxlink%22%20width%3D%22147%22%20zoomAndPan%3D%22magnify%22%20viewBox%3D%220%200%20110.25%20110.249996%22%20height%3D%22147%22%20preserveAspectRatio%3D%22xMidYMid%20meet%22%20version%3D%221.0%22%3E%3Cdefs%3E%3CclipPath%20id%3D%22877c88ed60%22%3E%3Cpath%20d%3D%22M%200%200%20L%20108.976562%200%20L%20108.976562%20108.976562%20L%200%20108.976562%20Z%20M%200%200%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%22fc58a07668%22%3E%3Cpath%20d%3D%22M%2054.488281%200%20C%2024.394531%200%200%2024.394531%200%2054.488281%20C%200%2084.582031%2024.394531%20108.976562%2054.488281%20108.976562%20C%2084.582031%20108.976562%20108.976562%2084.582031%20108.976562%2054.488281%20C%20108.976562%2024.394531%2084.582031%200%2054.488281%200%20Z%20M%2054.488281%200%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%2227f36df46d%22%3E%3Cpath%20d%3D%22M%200%200%20L%20108.976562%200%20L%20108.976562%20108.976562%20L%200%20108.976562%20Z%20M%200%200%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%224a0211ca91%22%3E%3Cpath%20d%3D%22M%2054.488281%200%20C%2024.394531%200%200%2024.394531%200%2054.488281%20C%200%2084.582031%2024.394531%20108.976562%2054.488281%20108.976562%20C%2084.582031%20108.976562%20108.976562%2084.582031%20108.976562%2054.488281%20C%20108.976562%2024.394531%2084.582031%200%2054.488281%200%20Z%20M%2054.488281%200%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%222af2e58c5c%22%3E%3Crect%20x%3D%220%22%20width%3D%22109%22%20y%3D%220%22%20height%3D%22109%22%3E%3C%2Frect%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%22167dfaab0e%22%3E%3Cpath%20d%3D%22M%2022.609375%2022.496094%20L%2086.675781%2022.496094%20L%2086.675781%2086.558594%20L%2022.609375%2086.558594%20Z%20M%2022.609375%2022.496094%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3C%2Fdefs%3E%3Cg%20clip-path%3D%22url(%23877c88ed60)%22%3E%3Cg%20clip-path%3D%22url(%23fc58a07668)%22%3E%3Cg%20transform%3D%22matrix(1%2C%200%2C%200%2C%201%2C%200%2C%200.000000000000001051)%22%3E%3Cg%20clip-path%3D%22url(%232af2e58c5c)%22%3E%3Cg%20clip-path%3D%22url(%2327f36df46d)%22%3E%3Cg%20clip-path%3D%22url(%234a0211ca91)%22%3E%3Cpath%20fill%3D%22%23f0e96c%22%20d%3D%22M%200%200%20L%20108.976562%200%20L%20108.976562%20108.976562%20L%200%20108.976562%20Z%20M%200%200%20%22%20fill-opacity%3D%221%22%20fill-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3Cg%20clip-path%3D%22url(%23167dfaab0e)%22%3E%3Cpath%20fill%3D%22%23383110%22%20d%3D%22M%2067.597656%2022.785156%20C%2066.753906%2023.066406%2066.039062%2023.644531%2065.585938%2024.414062%20C%2065.265625%2024.96875%2065.203125%2025.230469%2065.203125%2026.132812%20C%2065.203125%2027.035156%2065.261719%2027.296875%2065.597656%2027.867188%20C%2065.816406%2028.234375%2066.210938%2028.707031%2066.488281%2028.910156%20C%2067.390625%2029.601562%2067.808594%2029.667969%2071.171875%2029.675781%20L%2074.292969%2029.683594%20L%2062.261719%2041.714844%20L%2061.132812%2040.960938%20C%2058.039062%2038.917969%2054.535156%2037.582031%2050.863281%2037.050781%20C%2049.21875%2036.816406%2045.550781%2036.816406%2043.90625%2037.050781%20C%2033.953125%2038.472656%2025.742188%2045.835938%2023.320312%2055.511719%20C%2022.757812%2057.757812%2022.609375%2059.023438%2022.609375%2061.632812%20C%2022.609375%2063%2022.691406%2064.632812%2022.792969%2065.253906%20C%2024.566406%2076.230469%2032.78125%2084.445312%2043.757812%2086.222656%20C%2045.222656%2086.457031%2049.535156%2086.457031%2051%2086.222656%20C%2061.96875%2084.453125%2070.199219%2076.21875%2071.96875%2065.253906%20C%2072.066406%2064.628906%2072.148438%2063%2072.148438%2061.632812%20C%2072.148438%2060.269531%2072.066406%2058.636719%2071.96875%2058.015625%20C%2071.394531%2054.398438%2070.058594%2050.945312%2068.054688%2047.886719%20L%2067.296875%2046.757812%20L%2073.304688%2040.75%20L%2079.316406%2034.742188%20L%2079.355469%2038.078125%20L%2079.402344%2041.421875%20L%2079.832031%2042.117188%20C%2080.828125%2043.800781%2083.003906%2044.359375%2084.6875%2043.363281%20C%2085.199219%2043.058594%2085.628906%2042.632812%2085.933594%2042.117188%20L%2086.359375%2041.417969%20L%2086.359375%2025.070312%20L%2085.976562%2024.417969%20C%2085.53125%2023.660156%2084.832031%2023.082031%2084.003906%2022.789062%20C%2083.191406%2022.507812%2068.511719%2022.5%2067.597656%2022.785156%20M%2049.339844%2044.035156%20C%2055.972656%2044.777344%2061.632812%2049.171875%2063.996094%2055.417969%20C%2065.457031%2059.222656%2065.433594%2064.191406%2063.933594%2068%20C%2062.007812%2072.902344%2058.035156%2076.714844%2053.0625%2078.433594%20C%2051.085938%2079.109375%2049.761719%2079.316406%2047.382812%2079.316406%20C%2045.003906%2079.316406%2043.675781%2079.109375%2041.699219%2078.433594%20C%2036.035156%2076.488281%2031.71875%2071.835938%2030.203125%2066.039062%20C%2029.347656%2062.726562%2029.570312%2058.53125%2030.765625%2055.417969%20C%2033.628906%2047.820312%2041.277344%2043.136719%2049.34375%2044.035156%20%22%20fill-opacity%3D%221%22%20fill-rule%3D%22evenodd%22%3E%3C%2Fpath%3E%3C%2Fg%3E%3C%2Fsvg%3E',
  sleep: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20xmlns%3Axlink%3D%22http%3A%2F%2Fwww.w3.org%2F1999%2Fxlink%22%20width%3D%22147%22%20zoomAndPan%3D%22magnify%22%20viewBox%3D%220%200%20110.25%20110.249996%22%20height%3D%22147%22%20preserveAspectRatio%3D%22xMidYMid%20meet%22%20version%3D%221.0%22%3E%3Cdefs%3E%3CclipPath%20id%3D%22de146c5e9a%22%3E%3Cpath%20d%3D%22M%200%200%20L%20109.425781%200%20L%20109.425781%20109.425781%20L%200%20109.425781%20Z%20M%200%200%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%22c7ef88e3e9%22%3E%3Cpath%20d%3D%22M%2054.714844%200%20C%2024.496094%200%200%2024.496094%200%2054.714844%20C%200%2084.929688%2024.496094%20109.425781%2054.714844%20109.425781%20C%2084.929688%20109.425781%20109.425781%2084.929688%20109.425781%2054.714844%20C%20109.425781%2024.496094%2084.929688%200%2054.714844%200%20Z%20M%2054.714844%200%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%2207b69be503%22%3E%3Cpath%20d%3D%22M%200%200%20L%20109.425781%200%20L%20109.425781%20109.425781%20L%200%20109.425781%20Z%20M%200%200%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%225cff6ae646%22%3E%3Cpath%20d%3D%22M%2054.714844%200%20C%2024.496094%200%200%2024.496094%200%2054.714844%20C%200%2084.929688%2024.496094%20109.425781%2054.714844%20109.425781%20C%2084.929688%20109.425781%20109.425781%2084.929688%20109.425781%2054.714844%20C%20109.425781%2024.496094%2084.929688%200%2054.714844%200%20Z%20M%2054.714844%200%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%2225cc669d22%22%3E%3Crect%20x%3D%220%22%20width%3D%22110%22%20y%3D%220%22%20height%3D%22110%22%3E%3C%2Frect%3E%3C%2FclipPath%3E%3CclipPath%20id%3D%22f590ded19a%22%3E%3Cpath%20d%3D%22M%2021.609375%2021.609375%20L%2087.910156%2021.609375%20L%2087.910156%2087.910156%20L%2021.609375%2087.910156%20Z%20M%2021.609375%2021.609375%20%22%20clip-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2FclipPath%3E%3C%2Fdefs%3E%3Cg%20clip-path%3D%22url(%23de146c5e9a)%22%3E%3Cg%20clip-path%3D%22url(%23c7ef88e3e9)%22%3E%3Cg%20transform%3D%22matrix(1%2C%200%2C%200%2C%201%2C%20-0%2C%200.000000000000001051)%22%3E%3Cg%20clip-path%3D%22url(%2325cc669d22)%22%3E%3Cg%20clip-path%3D%22url(%2307b69be503)%22%3E%3Cg%20clip-path%3D%22url(%235cff6ae646)%22%3E%3Cpath%20fill%3D%22%23d1b5ff%22%20d%3D%22M%200%200%20L%20109.425781%200%20L%20109.425781%20109.425781%20L%200%20109.425781%20Z%20M%200%200%20%22%20fill-opacity%3D%221%22%20fill-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3Cg%20clip-path%3D%22url(%23f590ded19a)%22%3E%3Cpath%20fill%3D%22%233b2a57%22%20d%3D%22M%2087.332031%2049.242188%20C%2087.097656%2047.851562%2085.90625%2046.820312%2084.492188%2046.792969%20C%2083.085938%2046.78125%2081.855469%2047.761719%2081.570312%2049.125%20C%2079.84375%2057.390625%2072.453125%2063.386719%2064%2063.386719%20C%2054.097656%2063.386719%2046.042969%2055.332031%2046.042969%2045.433594%20C%2046.042969%2036.980469%2052.039062%2029.585938%2060.304688%2027.859375%20C%2061.683594%2027.570312%2062.664062%2026.339844%2062.636719%2024.925781%20C%2062.605469%2023.519531%2061.574219%2022.328125%2060.183594%2022.097656%20C%2058.226562%2021.769531%2056.4375%2021.609375%2054.71875%2021.609375%20C%2036.460938%2021.609375%2021.609375%2036.460938%2021.609375%2054.710938%20C%2021.609375%2072.964844%2036.460938%2087.816406%2054.710938%2087.816406%20C%2059.128906%2087.816406%2063.421875%2086.957031%2067.460938%2085.265625%20C%2068.1875%2084.964844%2068.75%2084.402344%2069.046875%2083.679688%20C%2069.34375%2082.953125%2069.34375%2082.15625%2069.039062%2081.433594%20C%2068.738281%2080.710938%2068.175781%2080.148438%2067.453125%2079.851562%20C%2066.726562%2079.554688%2065.929688%2079.554688%2065.203125%2079.859375%20C%2061.878906%2081.246094%2058.347656%2081.949219%2054.710938%2081.949219%20C%2039.691406%2081.949219%2027.476562%2069.730469%2027.476562%2054.710938%20C%2027.476562%2042.472656%2035.660156%2031.804688%2047.25%2028.507812%20C%2042.726562%2032.984375%2040.171875%2039.027344%2040.171875%2045.425781%20C%2040.171875%2058.5625%2050.859375%2069.246094%2063.992188%2069.246094%20C%2070.394531%2069.246094%2076.4375%2066.691406%2080.910156%2062.164062%20C%2079.417969%2067.410156%2076.351562%2072.140625%2072.113281%2075.664062%20C%2070.871094%2076.699219%2070.703125%2078.550781%2071.734375%2079.792969%20C%2072.769531%2081.035156%2074.625%2081.207031%2075.863281%2080.171875%20C%2083.386719%2073.921875%2087.730469%2064.765625%2087.816406%2055.007812%20L%2087.816406%2054.710938%20C%2087.816406%2052.988281%2087.660156%2051.199219%2087.332031%2049.238281%20Z%20M%2087.332031%2049.242188%20%22%20fill-opacity%3D%221%22%20fill-rule%3D%22nonzero%22%3E%3C%2Fpath%3E%3C%2Fg%3E%3C%2Fsvg%3E'
};
const GOAL_LABELS = { restore:'Restore', weight:'Weight', glow:'Glow', energy:'Energy', growth:'Growth', edge:'Edge', vitality:'Vitality', sleep:'Sleep' };

const SCHEDULE_MAP = {
  reta:['weekly','Once weekly · weeks 1–2 split into two injections',[0]],
  tirz:['weekly','Once weekly · weeks 1–2 split into two injections',[0]],
  tb:['weekly','Twice weekly loading, then once weekly',[0,3]],
  hcg:['weekly','Three times per week',[0,2,4]],
  tesa:['pm','Once daily before sleep',[0,1,2,3,4,5,6]],
  cjc:['pm','Once daily before sleep, fasted 2h',[0,1,2,3,4,5,6]],
  ghrp:['pm','Once daily before sleep, fasted',[0,1,2,3,4,5,6]],
  ghk:['pm','Once daily, evening',[0,1,2,3,4,5,6]],
  mt2:['pm','Once daily, evening',[0,1,2,3,4,5,6]],
  glow:['pm','Once daily, evening',[0,1,2,3,4,5,6]],
  kiss:['pm','Once daily before sleep',[0,1,2,3,4,5,6]],
  dsip:['pm','30 minutes before sleep',[0,1,2,3,4,5,6]],
  bpc:['ampm','Twice daily — morning and before bed',[0,1,2,3,4,5,6]],
  kpv:['am','Once daily, morning',[0,1,2,3,4,5,6]],
  wolv:['am','Once daily, morning',[0,1,2,3,4,5,6]],
  bpcarg:['am','Once daily, morning, empty stomach',[0,1,2,3,4,5,6]],
  klow:['am','Once daily, morning',[0,1,2,3,4,5,6]],
  mots:['am','Three times per week, morning fasted',[0,2,4]],
  nad:['am','Once daily, morning fasted',[0,1,2,3,4,5,6]],
  selank:['am','Once daily, morning',[0,1,2,3,4,5,6]],
  semax:['am','Once daily, morning',[0,1,2,3,4,5,6]],
  enclo:['am','Once daily, morning',[0,1,2,3,4,5,6]],
  slu:['pre','15–30 minutes pre-workout',[0,1,2,3,4,5,6]]
};

const DAY_NAMES = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];

const BUCKETS = [
  ['am','Morning, fasted'],
  ['ampm','Morning and before bed'],
  ['pre','Pre-workout'],
  ['pm','Evening, before sleep'],
  ['weekly','Weekly injections']
];

const STACKS = [
  { id:'recomp', name:'Metabolic recomposition', badge:'Advanced protocol',
    sub:'Retatrutide · Tesamorelin · MOTS-c · Klow Stack',
    desc:'Four compounds running together to attack fat loss, visceral reduction, mitochondrial efficiency and systemic recovery at the same time. This is a committed sixteen-week protocol — not a starting point.',
    specs:[['Duration','16+ weeks'],['Injections','2–3 per day depending on the week'],['Goal','Fat loss · visceral reduction · recovery'],['Reconstitution','All vials: 2.0ml bac water · 200 units']],
    phases:[
      { title:'1 · Retatrutide — split for weeks 1–2, then once weekly, fasted, SubQ abdomen',
        headers:['Weeks','Weekly dose','Schedule','Draw (20mg vial)'],
        rows:[['1–2','2mg','1mg × 2 injections','10 units · 0.10ml'],['3–4','2mg','1 injection','20 units · 0.20ml'],['5–8','4mg','1 injection','40 units · 0.40ml'],['9–16','6mg','1 injection','60 units · 0.60ml']] },
      { title:'2 · Tesamorelin — once daily, before sleep, SubQ abdomen',
        headers:['Weeks','Dose','Draw (10mg vial)'],
        rows:[['1–2','250mcg','5 units · 0.05ml'],['3–4','500mcg','10 units · 0.10ml'],['5+','1mg','20 units · 0.20ml']] },
      { title:'3 · MOTS-c — 3× per week, morning fasted, SubQ',
        headers:['Weeks','Dose','Draw (10mg vial)','Draw (40mg vial)'],
        rows:[['1–3','0.85mg','17 units · 0.17ml','4 units · 0.04ml'],['4–6','1.70mg','33 units · 0.33ml','8 units · 0.08ml'],['7+','3.33mg','66 units · 0.66ml','16 units · 0.16ml']] },
      { title:'4 · Klow Stack — once daily, morning, SubQ',
        headers:['Weeks','Dose','Draw (80mg vial)'],
        rows:[['1–3','1.95mg','5 units · 0.05ml'],['4+','3.9mg','10 units · 0.10ml']] }],
    schedule:[
      { when:'Morning, fasted', what:'Klow Stack daily · MOTS-c on training days' },
      { when:'Evening, before sleep', what:'Tesamorelin daily' },
      { when:'Once weekly', what:'Retatrutide — separated from other injections by at least two hours' }],
    note:'Rotate sites every dose: abdomen either side of the navel, outer thigh, then deltoid. Leave at least 48 hours between Retatrutide doses during the split weeks, and take a one-week break from MOTS-c every eight weeks.' }
];

const STEPS = [
  { n:'1', title:'Warm the vials to room temperature', body:'Take both the peptide vial and the bac water out of the fridge 10–15 minutes before you start. Cold solution stings more going in and dissolves more slowly.', tip:'10–15 minutes on the bench' },
  { n:'2', title:'Swab both stoppers', body:'One fresh alcohol swab per rubber stopper, one firm wipe each. Let them air dry for 15–20 seconds before any needle goes near them.', tip:'Fresh swab per stopper · let dry' },
  { n:'3', title:'Draw the bac water', body:'Push the plunger fully in, insert into the bac water vial, invert, and pull slowly to your volume. Flick out any air bubbles and push them back before withdrawing.', tip:'2.0ml is standard — 1ml or 3ml also work; set it on each protocol card' },
  { n:'4', title:'Add the water down the glass wall', body:'Tilt the peptide vial to about 45° and aim the needle tip at the glass wall, not the powder. Press the plunger slowly over 10–15 seconds.', tip:'Squirting onto the powder is the most common mistake' },
  { n:'5', title:'Roll gently — never shake', body:'Stand the vial upright and wait one to five minutes. Roll it slowly between your palms until the solution is completely clear.', tip:'Clear or faintly yellow is fine · cloudy means discard' },
  { n:'6', title:'Label and refrigerate straight away', body:'Write the reconstitution date on the vial, then store it upright at 2–8°C. Swab the stopper again with a fresh swab every time you draw a dose.', tip:'2–8°C · label the date · never freeze once mixed' }
];

const TABS = {
  types:[
    { title:'Subcutaneous (SubQ)', body:'The needle goes into the fatty layer just under the skin — not muscle. Pinch a fold of skin and insert at 45°. This is the default for almost every peptide.', meta:'45° · just under the skin' },
    { title:'Intramuscular (IM)', body:'Deeper, into the muscle belly, at 90°. Faster absorption but more discomfort. Rarely needed for the peptides in this range.', meta:'90° · outer thigh or deltoid' },
    { title:'Site injection', body:'For BPC-157 and TB-500 with a localised injury, inject subcutaneously in the skin nearest the affected area. Never into the joint itself.', meta:'SubQ near the injury · never into a joint' },
    { title:'Oral', body:'BPC-157 Arginate and SLU-PP-332 are capsules — no needle, no reconstitution. Take with water at the time listed on the protocol card.', meta:'No needle required' }],
  needles:[
    { title:'Insulin syringe — 29–31G', body:'The recommended tool for all SubQ peptide work. Fine gauge, minimal discomfort, and the barrel is marked in units so you can draw exactly what the protocol says.', meta:'6–8mm · abdomen and thigh' },
    { title:'IM syringe — 25–27G', body:'Longer and thicker, needed only when a protocol calls for intramuscular delivery. Not used for standard peptide protocols.', meta:'12–16mm · deltoid or outer thigh' },
    { title:'Reading the barrel', body:'A 1ml insulin syringe is 100 units. Each unit is 0.01ml. "Draw 40 units" means pull the plunger to the 40 mark, which is 0.4ml.', meta:'1ml = 100 units · 1 unit = 0.01ml' },
    { title:'Gauge, plainly', body:'A higher number means a thinner needle — 31G is finer than 25G. Go as thin as your dose volume allows: less pain, less tissue trauma.', meta:'Higher number = thinner needle' },
    { title:'One needle, one use', body:'Never reuse a needle. A single use leaves the tip microscopically barbed, which means more pain and more tissue damage next time.', meta:'Fresh needle every injection' }],
  sites:[
    { title:'Abdomen', body:'Two to five centimetres either side of the navel. Pinch, insert at 45°, inject slowly. The most convenient site for daily protocols and the best absorption.', meta:'Best SubQ site' },
    { title:'Outer thigh', body:'The outer middle third. Easy to reach and easy to self-administer. Works for both SubQ and IM.', meta:'SubQ or IM' },
    { title:'Upper arm', body:'The outer upper arm. A good rotation site, though easier if someone else is doing the injection.', meta:'Rotation site' },
    { title:'Never inject into', body:'Veins, the navel itself, joints, scar tissue, bruised or inflamed skin, or any area that feels numb.', meta:'Stop and pick another site' },
    { title:'Rotation', body:'Treat your abdomen like a clock face and move one position clockwise each day. You will never hit the same spot twice in a row, and scar tissue never gets a chance to build.', meta:'Move one position every dose' }],
  technique:[
    { title:'SubQ, step by step', body:'Swab and let dry. Pinch a 2–3cm fold of skin firmly. Hold the syringe at 45° and insert in one confident motion — hesitating hurts more. Release the pinch, press the plunger slowly over 5–10 seconds, then withdraw at the same angle.', meta:'Gentle pressure after · do not rub' },
    { title:'IM, step by step', body:'Swab and let dry, then relax the muscle completely. Spread the skin taut rather than pinching. Insert at 90° in one smooth motion, inject slowly, and withdraw at the same angle.', meta:'Taut skin · 90° · relaxed muscle' },
    { title:'Do', body:'Let the swab dry fully before injecting. Inject slowly and steadily. Rotate sites every dose. Use a fresh needle every time. Bring the solution to room temperature first. Dispose of sharps in a proper container.', meta:'Six habits that make it painless' },
    { title:'Don\u2019t', body:'Reuse needles. Inject into irritated or bruised skin. Rub the site afterwards. Inject cold solution straight from the fridge. Hesitate mid-insertion. Share needles or vials with anyone, ever.', meta:'Six things that cause problems' }]
};

const STORAGE = [
  { title:'Dry powder', body:'Under four weeks, room temperature away from heat and light is fine. Longer than that, keep it in the fridge. For months, freeze at -20°C.', meta:'Room temp short term · fridge or freezer long term' },
  { title:'Reconstituted solution', body:'Refrigerate immediately after mixing. Bacteriostatic water keeps peptides stable for several weeks. Store upright and label with the date you mixed it.', meta:'2–8°C · label the date' },
  { title:'Light and heat', body:'Peptides degrade under UV. Keep vials in their original packaging or wrapped in foil. Never on a windowsill, never in a hot car.', meta:'Back of the fridge, not the door shelf' },
  { title:'Travelling', body:'Dry powder is stable for short trips. Reconstituted vials need an insulated cooler with an ice pack that is not touching the glass. Carry it in hand luggage.', meta:'Dry travels well · mixed needs a cooler' },
  { title:'Sharps disposal', body:'Used needles never go in a household bin. Free sharps containers are available from most Australian pharmacies, and full containers go back to a pharmacy or council disposal point.', meta:'Free containers at most Australian pharmacies' }
];

const SUPPLIES = [
  { title:'Bacteriostatic water', spec:'Ships free with every optml vial', body:'Every vial arrives with bac water included, so there is nothing extra to source. 2.0ml is the standard volume, and every protocol card lets you switch to 1ml or 3ml and recalculates the draws.', href:'', linkLabel:'' },
  { title:'Insulin syringes', spec:'1ml · 31G · 8mm · BD Ultra-Fine II', body:'The syringe we recommend for all subcutaneous work — fine gauge, minimal discomfort, precise unit markings. Available over the counter at Australian pharmacies or in bulk packs from laboratory suppliers.', href:'https://www.glassvials.com.au/needles-with-syringes/1299-1ml-31g-025mm-x-8mm-bd-ultra-fine-ii-syringes-bulk-packs.html', linkLabel:'Order from Glass Vials Australia ↗' },
  { title:'Alcohol swabs', spec:'70% isopropyl, individually wrapped', body:'Two per reconstitution and one per dose. Buy a box of a hundred — running out mid-protocol is how corners get cut.', href:'', linkLabel:'' },
  { title:'Sharps container', spec:'Free from most pharmacies', body:'Ask at the counter. Return it full and they will exchange it. Council disposal points also accept them.', href:'', linkLabel:'' }
];

const FAQS = [
  { q:'Does it hurt?', a:'With a 29–31G insulin needle most people feel a brief pinch at most. Pain almost always traces back to one of three things: cold solution, a reused needle, or injecting too fast. Fix those and it becomes routine within a week.' },
  { q:'There is a small lump after injecting — is that normal?', a:'A raised wheal straight after a subcutaneous injection is normal. It is simply the fluid sitting in the tissue and it absorbs within about thirty minutes. Hard lumps that persist for days mean you are hitting the same spot too often — rotate more aggressively.' },
  { q:'I injected a small air bubble. Is that dangerous?', a:'For a subcutaneous injection, no. The fatty tissue absorbs a small bubble harmlessly. It is still worth clearing bubbles because they throw out your dose accuracy, but there is no safety risk.' },
  { q:'What if I miss a dose?', a:'On a daily protocol, take it the same day if you remember, otherwise skip it and carry on. Never double up. On a twice-weekly protocol like Retatrutide or Tirzepatide, take it as soon as you remember and reset the weekly schedule from that day.' },
  { q:'How long before I know it is working?', a:'Incretin compounds usually show appetite suppression within one to two weeks. Repair peptides like BPC-157 and TB-500 show up as improved recovery at two to three weeks. Skin and longevity compounds such as GHK-Cu need six to twelve weeks. Consistency matters more than dose.' },
  { q:'Should I inject fasted?', a:'Check the protocol card — it varies. Incretins and MOTS-c work best fasted, ninety minutes either side of food. GH-axis peptides like CJC/Ipamorelin and Tesamorelin want an empty stomach before sleep. SLU-PP-332 goes in pre-workout.' },
  { q:'Can I mix two peptides in one syringe?', a:'As a rule, no. Draw and inject them separately unless they were supplied pre-blended in the same vial, like the Wolverine, Glow and Klow stacks. Mixing changes stability and makes it impossible to tell which compound caused a reaction.' },
  { q:'How do I read my certificate of analysis?', a:'The COA lists the batch number, the identity test confirming the compound is what the label says, and the purity result as a percentage. optml guarantees 98% or better. Match the batch number on your vial to the certificate before you reconstitute.' }
];


const BAC_OPTIONS = [1, 2, 3];
const BAC_BASE = 2;

function bacEligible(specs) {
  const r = (specs.find(x => x[0] === 'Reconstitution') || [])[1] || '';
  return /^(All vials: )?2\.0ml bac water/.test(r);
}

function fmtUnits(u) {
  if (u >= 10) return String(Math.round(u));
  const r = Math.round(u * 10) / 10;
  return (r % 1 === 0) ? String(r) : r.toFixed(1);
}
function fmtMl(ml) {
  if (ml >= 0.1) return ml.toFixed(2);
  return String(parseFloat(ml.toFixed(3)));
}
function toBase(n, unit) {
  unit = unit.toLowerCase();
  if (unit === 'mcg') return { v: n / 1000, u: 'mg' };
  if (unit === 'iu') return { v: n, u: 'iu' };
  return { v: n, u: 'mg' };
}
function parseAmounts(str) {
  const m = String(str).replace(/,/g, '').match(/([\d.]+)(?:\s*[–-]\s*([\d.]+))?\s*(mcg|mg|IU)\b/i);
  if (!m) return null;
  const a = toBase(parseFloat(m[1]), m[3]);
  const out = { u: a.u, vals: [a.v] };
  if (m[2]) out.vals.push(toBase(parseFloat(m[2]), m[3]).v);
  return out;
}
const DRAW_RE = /^([\d.]+)(?:[–-]([\d.]+))? units · ([\d.]+)(?:[–-]([\d.]+))?ml$/;

// Per-injection dose for a row: an "Xmg × N injections" cell wins, else the first cell with an amount.
function rowDose(row) {
  for (let i = 1; i < row.length; i++) {
    const m = String(row[i]).match(/([\d.]+)\s*(mcg|mg|IU)\s*×\s*\d+\s*injections/i);
    if (m) { const a = toBase(parseFloat(m[1]), m[2]); return { u: a.u, vals: [a.v] }; }
  }
  for (let i = 1; i < row.length; i++) {
    if (DRAW_RE.test(row[i])) continue;
    const a = parseAmounts(row[i]);
    if (a) return a;
  }
  return null;
}

// Rescale a 2ml draw table to w ml of bac water.
function scaleTable(t, w, vialSpec) {
  if (w === BAC_BASE) return t;
  const f = w / BAC_BASE;
  const nCols = t.headers.length;
  const colC = {};
  for (let c = 0; c < nCols; c++) {
    let best = null;
    t.rows.forEach(r => {
      const m = String(r[c]).match(DRAW_RE); if (!m) return;
      const d = rowDose(r); if (!d) return;
      const units = parseFloat(m[2] || m[1]);
      const dose = d.vals[d.vals.length - 1];
      if (dose > 0 && (!best || units > best.units)) best = { units, c: units / dose, u: d.u };
    });
    if (!best) continue;
    // Prefer the exact vial strength when the header or spec names it and it agrees with the table.
    const hv = parseAmounts((String(t.headers[c]).match(/\(([^)]*vial)\)/) || [])[1] || '') || parseAmounts(vialSpec || '');
    if (hv && hv.u === best.u && hv.vals[0] > 0) {
      const exact = 100 * BAC_BASE / hv.vals[0];
      if (Math.abs(exact - best.c) / exact < 0.1) best.c = exact;
    }
    colC[c] = best;
  }
  const rows = t.rows.map(r => r.map((cell, c) => {
    const m = String(cell).match(DRAW_RE);
    if (!m) return cell;
    const d = rowDose(r);
    const k = colC[c];
    let us;
    if (k && d && d.u === k.u) {
      const nums = (m[2] && d.vals.length === 2) ? d.vals : [d.vals[d.vals.length - 1]];
      us = nums.map(v => v * k.c * f);
    } else {
      us = [parseFloat(m[1])].concat(m[2] ? [parseFloat(m[2])] : []).map(v => v * f);
    }
    const shown = us.map(fmtUnits);
    const uStr = shown.join('–');
    const mlStr = shown.map(u => fmtMl(parseFloat(u) / 100)).join('–');
    return uStr + (uStr === '1' ? ' unit · ' : ' units · ') + mlStr + 'ml';
  }));
  return { headers: t.headers, rows };
}

function scaleSpec(label, value, w) {
  if (label !== 'Reconstitution' || w === BAC_BASE) return value;
  return value
    .replace(/2\.0ml bac water/, w.toFixed(1) + 'ml bac water')
    .replace(/· 200 units/, '· ' + (w * 100) + ' units')
    .replace(/([\d,]+)IU\/ml/, (all, n) => Math.round(parseFloat(n.replace(/,/g, '')) * BAC_BASE / w) + 'IU/ml');
}

// ================= Plain-English guide to each compound =================
// What it is, what it does, what research looks at it for, and how far that research has got. Written for someone new
// to peptides. It says "studied for", never "treats": most of the range is research compounds, and the evidence line
// says plainly whether that research is in people or only in animals. A blend lists the peptides inside it, each with its
// own breakdown (PEPTIDE_INFO), and the amount in the vial where the product data states it. Each peptide has a goal
// (its icon and colours, the same badges as the price list) and a short role line.
// `ev`/`evNote` (how strong the evidence is) are kept for reference but not shown: Hyrum took them off the pages.

const EVIDENCE = {
  approved: 'Approved medicine',
  trials: 'Human trials',
  early: 'Early human studies',
  animal: 'Mostly animal studies'
};

const PEPTIDE_INFO = {
  bpc: { name:'BPC-157', goal:'restore', role:'Repair',
    what:'A chain of 15 amino acids based on a protein found in stomach juice. The best-known repair peptide.',
    does:'Researchers think it speeds up healing by growing new small blood vessels into damaged tissue and calming the inflammation around it.',
    uses:['Tendon and ligament injuries', 'Muscle strains and tears', 'Gut lining and stomach ulcers', 'Bone healing'],
    ev:'animal', evNote:'Many animal studies show faster healing. Only a few very small human studies so far.' },
  tb: { name:'TB-500', goal:'restore', role:'Recovery',
    what:'A lab-made piece of thymosin beta-4, a repair protein found in almost every cell in the body.',
    does:'Thymosin beta-4 helps repair cells travel to an injury and helps new blood vessels form there.',
    uses:['Muscle and soft-tissue recovery', 'Wound and skin healing', 'Calming inflammation'],
    ev:'animal', evNote:'The full thymosin beta-4 protein has some human trials for eye and skin healing. TB-500 itself has barely been studied in people.' },
  ghk: { name:'GHK-Cu', goal:'glow', role:'Skin and collagen',
    what:'A tiny copper-carrying peptide, three amino acids long, that your body makes itself. Levels fall as you age.',
    does:'It delivers copper to skin cells and signals them to make collagen and elastin, the proteins that keep skin firm and help wounds close.',
    uses:['Collagen and skin firmness', 'Fine lines and skin texture', 'Wound healing', 'Hair thickness'],
    ev:'early', evNote:'Skin creams with GHK-Cu have been tested in people and improved firmness and fine lines. Injections haven’t been tested in people.' },
  kpv: { name:'KPV', goal:'restore', role:'Calms inflammation',
    what:'Three amino acids taken from the tail end of alpha-MSH, a natural hormone that calms inflammation.',
    does:'It gets inside cells and turns down the signals that drive inflammation.',
    uses:['Gut inflammation (colitis and IBD)', 'Skin inflammation', 'Calming inflammation through the body'],
    ev:'animal', evNote:'Clear results in mouse studies of gut inflammation. Not yet tested in people.' },
  cjc1295: { name:'CJC-1295', goal:'growth', role:'Growth hormone signal',
    what:'A longer-lasting, lab-made version of GHRH, the signal your brain sends to release growth hormone.',
    does:'It makes your body’s own growth hormone pulses bigger, which raises IGF-1, the hormone that carries many of growth hormone’s effects.',
    uses:['Raising your own growth hormone', 'Recovery and deep sleep', 'Lean muscle and fat loss'],
    ev:'early', evNote:'Studies in people show it raises growth hormone and IGF-1. Effects on muscle and fat haven’t been proven.' },
  ipa: { name:'Ipamorelin', goal:'growth', role:'Growth hormone pulse',
    what:'A small peptide that copies ghrelin, the hunger hormone, at the growth hormone receptor.',
    does:'It triggers a short pulse of growth hormone. It’s known for being selective: it doesn’t push up stress hormones the way older peptides like GHRP-6 can.',
    uses:['Growth hormone pulses', 'Recovery and sleep', 'A stronger effect alongside CJC-1295'],
    ev:'early', evNote:'Small human studies show the growth hormone pulse. Long-term effects haven’t been studied.' }
};

const GUIDE = {
  reta: { what:'A once-a-week peptide that works on three hunger and metabolism hormones at once: GLP-1, GIP and glucagon.',
    does:'It turns appetite right down, keeps you full for longer and pushes your body to burn more fat for energy.',
    uses:['Weight loss', 'Blood sugar control', 'Liver fat', 'Knee pain and sleep apnoea linked to weight'],
    ev:'trials', evNote:'Several large phase 3 trials. In the biggest, people on the top dose lost 28% of their body weight on average over 80 weeks. Not yet approved.' },
  tirz: { what:'A once-a-week peptide that works on two gut hormones, GLP-1 and GIP. It’s the active ingredient in Mounjaro.',
    does:'It lowers appetite, keeps you full for longer and helps your body handle sugar better.',
    uses:['Weight loss', 'Type 2 diabetes', 'Sleep apnoea linked to weight'],
    ev:'approved', evNote:'Approved medicine. In its main weight-loss trial, people lost 16–22% of their body weight on average over 72 weeks.' },
  tesa: { what:'A lab-made version of GHRH, the signal your brain sends to release growth hormone.',
    does:'It raises your own growth hormone, which helps the body burn deep belly fat, the kind packed around the organs.',
    uses:['Deep belly (visceral) fat', 'Liver fat', 'Body composition'],
    ev:'approved', evNote:'Approved in the US for one use: reducing belly fat in adults with HIV. In those trials deep belly fat fell by about 17% in six months.' },
  slu: { what:'An experimental capsule known as an exercise mimetic: it switches on some of the same muscle programs that exercise does.',
    does:'It activates ERR proteins, which tell muscle cells to burn more fat and build more mitochondria, the parts of a cell that make energy.',
    uses:['Fat burning and metabolism', 'Endurance', 'Muscle energy'],
    ev:'animal', evNote:'Only tested in mice so far. Obese mice lost weight without eating less or moving more, and lean mice ran further.' },
  bpc: { pep:'bpc' },
  tb: { pep:'tb' },
  kpv: { pep:'kpv' },
  ghk: { pep:'ghk' },
  wolv: { what:'BPC-157 and TB-500 in one vial: the two best-known repair peptides.',
    does:'They’re paired because they’re thought to work in different ways: BPC-157 mainly where the damage is, TB-500 more through the whole body.',
    parts:[['bpc', '10mg'], ['tb', '10mg']] },
  bpcarg: { what:'BPC-157 in a capsule. The arginate form is a salt that holds up better in stomach acid.',
    does:'Because it’s swallowed, it’s used when the gut itself is the target rather than an injury somewhere else.',
    uses:['Gut lining repair', 'Stomach ulcers and reflux damage', 'Gut inflammation'],
    ev:'animal', evNote:'Studied in animals. How well the capsules are absorbed in people hasn’t been properly tested.' },
  mt2: { what:'A lab-made copy of alpha-MSH, the hormone that tells your skin to make melanin, the pigment in a tan.',
    does:'It switches on the skin’s pigment cells so you tan with much less sun. It also acts on the brain pathways for sexual arousal.',
    uses:['Tanning with less sun exposure', 'Libido and arousal'],
    ev:'early', evNote:'Only small human studies, and it isn’t approved for any use.',
    care:'It darkens moles and freckles too. Keep an eye on them and get any mole that changes checked by a doctor.' },
  glow: { what:'Three peptides in one vial for skin and repair.',
    does:'GHK-Cu works on collagen and skin quality, while BPC-157 and TB-500 support healing underneath.',
    parts:[['ghk'], ['bpc'], ['tb']] },
  klow: { what:'The Glow Stack plus KPV: four peptides in one vial.',
    does:'GHK-Cu for skin and collagen, BPC-157 and TB-500 for repair, and KPV to calm inflammation.',
    parts:[['ghk'], ['bpc'], ['tb'], ['kpv']] },
  mots: { what:'A small peptide made by your mitochondria, the energy factories inside your cells. Levels rise when you exercise and fall with age.',
    does:'It helps muscles pull in sugar and burn fat, acting like one of the signals exercise sends.',
    uses:['Insulin sensitivity and blood sugar', 'Metabolism and fat loss', 'Exercise capacity', 'Healthy ageing'],
    ev:'animal', evNote:'Strong results in mice. In people, research so far mostly shows that levels rise with exercise.' },
  nad: { what:'A molecule every cell needs to turn food into energy and to repair DNA. Levels drop as you get older.',
    does:'Topping it up is meant to support the cell’s energy production and repair systems.',
    uses:['Energy and fatigue', 'Healthy ageing', 'Focus and brain function', 'Recovery'],
    ev:'early', evNote:'Strong results in animals. Human studies are small and haven’t shown clear benefits yet.' },
  cjc: { what:'Two growth hormone peptides in one vial.',
    does:'CJC-1295 makes your body’s growth hormone signal stronger and Ipamorelin adds a pulse on top, so together they’re thought to raise it more than either alone.',
    parts:[['cjc1295', '5mg'], ['ipa', '5mg']] },
  ghrp: { what:'A small peptide that copies ghrelin, the hunger hormone, to trigger a strong release of growth hormone.',
    does:'It gives a big pulse of growth hormone and a strong spike in hunger soon after.',
    uses:['Raising growth hormone', 'Gaining weight and muscle', 'Appetite when it’s hard to eat enough'],
    ev:'early', evNote:'Studies in people show it raises growth hormone. Long-term effects haven’t been studied.' },
  selank: { what:'A lab-made peptide based on tuftsin, a small peptide from the immune system. Developed in Russia.',
    does:'It’s studied for easing anxiety without making you sleepy, and for steadying mood.',
    uses:['Anxiety and stress', 'Mood', 'Focus and memory'],
    ev:'early', evNote:'Approved in Russia for anxiety, backed by a few small trials there. Little research elsewhere.' },
  semax: { what:'A lab-made peptide based on a piece of ACTH, a brain hormone. Developed in Russia.',
    does:'It’s thought to raise BDNF, a protein that helps brain cells grow, connect and recover.',
    uses:['Focus and mental energy', 'Memory', 'Recovery after stroke'],
    ev:'early', evNote:'Approved in Russia for stroke. Good-quality trials are scarce, and there’s little evidence for healthy people.' },
  kiss: { what:'A natural hormone that acts as the master switch for the reproductive system.',
    does:'It tells the brain to release LH and FSH, the hormones that drive testosterone, sperm and ovulation.',
    uses:['Testosterone and LH levels', 'Fertility', 'Libido and sexual desire'],
    ev:'early', evNote:'Small human studies show it raises LH and testosterone. It’s being researched as a fertility treatment.' },
  hcg: { what:'A hormone that copies LH, the signal that tells the testes or ovaries to work.',
    does:'In men it switches on the testes’ own testosterone and sperm production.',
    uses:['Natural testosterone production', 'Fertility and sperm count', 'Keeping testicle size on or after TRT'],
    ev:'approved', evNote:'An approved fertility medicine, in use for decades.' },
  enclo: { what:'A capsule that stops oestrogen putting the brakes on your brain’s hormone signals.',
    does:'Your brain then sends out more LH and FSH, so your testes make more of their own testosterone, without shutting down sperm production the way TRT does.',
    uses:['Low testosterone', 'Raising testosterone while keeping fertility', 'Restarting natural production after TRT'],
    ev:'trials', evNote:'Human trials show it raises testosterone while keeping sperm counts up. Not approved as a medicine.' },
  dsip: { what:'A natural brain peptide, first found in rabbits during deep sleep, which is how it got its name.',
    does:'It’s studied for helping you fall asleep and reach deeper, more restful sleep.',
    uses:['Falling asleep', 'Deep sleep quality', 'Stress and recovery'],
    ev:'early', evNote:'A handful of small human studies from the 1980s, with mixed results.' }
};

// The guide for a compound from the range, with the peptides of a blend filled in. null for anything not in GUIDE.
function guideOf(id) {
  const g = GUIDE[id];
  if (!g) return null;
  if (g.pep) return Object.assign({ single: true }, PEPTIDE_INFO[g.pep]);
  return Object.assign({}, g, { parts: (g.parts || []).map(x => Object.assign({ amount: x[1] || '' }, PEPTIDE_INFO[x[0]])) });
}

// ================= Peptide pen =================
// A reusable peptide pen takes a 3ml cartridge and dials in clicks of 0.01ml: the same step as a unit on an insulin
// syringe, so every dose reads the same number either way, in clicks on a pen. Most pens dial up to 60 clicks in one go.
// A new pen needle is primed with 2 clicks before each dose (the standard pen-needle check); the vial counts allow for it.
const PEN_MAX = 60;
const PEN_CART_ML = 3;
const PEN_PRIME = 2;
const PEN_STEPS = [
  { n:'1', title:'Mix the vial first', body:'Mix the peptide with bac water in its own vial, the same way as for a syringe. Wait until it’s completely clear.', tip:'Same mixing steps as for a syringe' },
  { n:'2', title:'Swab the vial and the cartridge', body:'A fresh alcohol swab on the vial stopper and on the rubber seal of an empty 3ml pen cartridge. Let both dry.', tip:'One swab each · let them dry' },
  { n:'3', title:'Draw up the mixed solution', body:'With a fresh syringe, draw the solution out of the vial. A cartridge holds up to 3ml, so a vial mixed with 2ml fits in one go.', tip:'Up to 3ml per cartridge' },
  { n:'4', title:'Fill the cartridge slowly', body:'Most empty cartridges need an air vent: push a second clean needle into the seal first. Then inject the solution slowly down the inside wall, take both needles out and tap the cartridge to lift any bubbles.', tip:'Vent needle first · go slowly' },
  { n:'5', title:'Load the pen and date it', body:'Put the cartridge into the pen and screw it together. Write today’s date on it and keep the pen in the fridge between doses.', tip:'Use within 4 weeks of mixing' },
  { n:'6', title:'Prime before every dose', body:'Screw on a new pen needle. Point it up, dial 2 clicks and press the button until a drop appears at the tip. No drop? Do it again.', tip:'New needle · 2 clicks · wait for the drop' }
];
const PEN_INJECT = { title:'Injecting with a pen', body:'Dial the clicks on your plan and check the window. Push the needle straight in at 90°, press the button all the way down and count to 10 before you lift it out, so the whole dose goes in. Unscrew the needle straight after and put the cap back on.', meta:'90° · press · count to 10' };
