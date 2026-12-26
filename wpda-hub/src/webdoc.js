// ================= Web guide: the protocol as one self-contained, responsive HTML file =================
// Looks like the site (same type, colours, pills, cards). Nothing is loaded from the internet, so it opens
// anywhere. Ticks and accordions are native controls, so they still work where scripts are switched off
// (mail and file previews); the small script only adds saving, progress and the syringe slider.

const WEB_ASSETS = { font: '', mark: '', ready: false };
let webWarm = null;
function warmWebAssets() {
  if (webWarm) return webWarm;
  const asData = url => fetch(url).then(r => r.ok ? r.blob() : Promise.reject(new Error('missing'))).then(b => new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(String(fr.result)); fr.onerror = rej; fr.readAsDataURL(b); }));
  webWarm = Promise.all([
    asData('assets/fonts/onest.woff2').then(d => { WEB_ASSETS.font = d; }).catch(() => {}),
    fetch('assets/brand/optml-wordmark-dark.svg').then(r => r.ok ? r.text() : '').then(t => { if (/^\s*<svg[\s>]/.test(t) && !/<scr/i.test(t)) WEB_ASSETS.mark = t.trim(); }).catch(() => {})
  ]).then(() => { WEB_ASSETS.ready = true; });
  return webWarm;
}

const WEB_CSS = `
:root{--ink:#222326;--paper:#f5f6f7;--sunken:#eceef0;--n200:#e0e2e6;--n300:#cfd2d7;--n500:#7c8089;--n600:#5b5e66;--n700:#3f4147;--ok-soft:#e3f6e8;--bad:#c8433f;--warn-soft:#ffe9dc;--warn-text:#5f240f;--lid-soft:#eef0fc;--lid-ink:#353a96;--font:'Onest',ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif;color-scheme:light}
*{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:16px;-webkit-text-size-adjust:100%}
body{margin:0;font-family:var(--font);font-size:16.5px;line-height:1.6;color:var(--n700);background:#fff;-webkit-font-smoothing:antialiased}
h1,h2,h3,h4{color:var(--ink);margin:0;letter-spacing:-.02em;line-height:1.12;font-weight:700;text-wrap:balance}
p{margin:0;text-wrap:pretty}
a{color:var(--ink)}
b{color:var(--ink);font-weight:700}
button,input{font:inherit;color:inherit}
:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
html:not(.js) .jsonly{display:none!important}
.wrap{max-width:720px;margin:0 auto;padding:0 20px}
.muted{color:var(--n600)}.small{font-size:14.5px}
.lbl{font-size:13px;font-weight:600;color:var(--n600)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 22px;border-radius:999px;border:1px solid var(--ink);background:var(--ink);color:#fff;font-size:15.5px;font-weight:500;cursor:pointer;text-decoration:none;white-space:nowrap;transition:transform .1s ease,background-color .15s ease}
.btn:hover{background:#34363b}.btn:active{transform:scale(.97)}
.btn.outline{background:#fff;color:var(--ink);border-color:var(--n300)}.btn.outline:hover{background:var(--paper)}
.btn.sm{min-height:36px;padding:0 14px;font-size:14px}
.btn.on-dark{background:#fff;color:var(--ink);border-color:#fff}
.btn.on-dark-outline{background:transparent;color:#fff;border-color:rgba(255,255,255,.45)}

.top{background:#fff;border-bottom:1px solid var(--n200)}
.top .inner{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:60px}
.mark{display:inline-flex;align-items:center;min-height:40px;text-decoration:none;font-size:25px;font-weight:700;letter-spacing:-.05em;color:var(--ink)}
.mark svg{height:24px;width:auto;display:block}

.hero{border-radius:28px;background:linear-gradient(160deg,var(--paper) 35%,#dce9f8 100%);padding:28px 18px 18px;margin-top:14px;display:flex;flex-direction:column;gap:12px}
.hero h1{font-size:clamp(38px,10.5vw,60px);letter-spacing:-.04em;line-height:.98}
.hero h1 span{display:block;font-weight:400;opacity:.8}
.hero .lead{font-size:17px;line-height:1.45}
.stats{list-style:none;margin:8px 0 0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.stats li{display:flex;flex-direction:column;gap:2px;min-width:0;padding:11px 10px 10px 12px;border-radius:16px;background:rgba(255,255,255,.8);font-size:12.5px;line-height:1.3;color:var(--n600)}
.stats b{font-size:clamp(16px,4.6vw,20px);letter-spacing:-.02em;line-height:1.15;white-space:nowrap}
.cta{display:flex;flex-wrap:wrap;gap:8px}
.hero .cta{margin-top:6px}
.inplan{list-style:none;margin:2px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:6px}
.inplan a{display:inline-flex;align-items:center;gap:8px;min-height:40px;padding:4px 14px 4px 4px;border-radius:999px;background:rgba(255,255,255,.86);text-decoration:none;font-size:14.5px;font-weight:600;line-height:1.2;color:var(--ink);transition:background-color .15s ease}
.inplan a:hover{background:#fff}
.inplan img,.inplan .av{width:32px;height:32px;flex:none;font-size:12px}
/* every day: the doses at a glance */
.glance{border:1px solid var(--n200);border-radius:22px;overflow:hidden;background:#fff}
.gl{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:12px;padding:14px 16px;border-top:1px solid var(--n200);text-decoration:none;color:var(--ink)}
.gl:first-child{border-top:0}
.glb{display:flex;align-items:center}
.glb img,.glb .av{width:38px;height:38px;flex:none;font-size:13px;border-radius:50%;box-shadow:0 0 0 2px #fff}
.glb>*+*{margin-left:-6px}
.gln{min-width:0}.gln b{display:block;font-size:16px;line-height:1.3}
.gln small,.glq small{display:block;margin-top:2px;font-size:13.5px;color:var(--n600);line-height:1.35}
.glq{text-align:right;max-width:46%}.glq b{display:block;font-size:22px;letter-spacing:-.02em;line-height:1.15;white-space:nowrap}
.glnote{margin-top:10px;font-size:14px;color:var(--n600)}
.inbox.mixb{background:var(--paper);color:var(--ink)}
@media (max-width:420px){.gl{grid-template-columns:auto minmax(0,1fr);gap:4px 12px}.glb{grid-row:span 2;align-self:start}.glq{grid-column:2;text-align:left;max-width:none;display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}.glq small{margin:0}}
.memo{margin:0;display:flex;gap:14px;align-items:flex-start;padding:18px 18px 20px;border-radius:22px;background:var(--paper)}
.memo .av{width:40px;height:40px;flex:none;font-size:15px}
.memo blockquote{margin:0;padding-top:7px;font-size:16.5px;line-height:1.6;color:var(--ink);white-space:pre-line}

section{padding-top:52px}
.sec-h{margin-bottom:18px}
.sec-h h2{font-size:clamp(28px,7.2vw,38px);letter-spacing:-.03em;line-height:1.04}
.sec-h p{margin-top:8px;color:var(--n600);max-width:56ch}

.cmp+.cmp{margin-top:44px;padding-top:40px;border-top:1px solid var(--n200)}
.g-restore{--gs:#eef0fc}.g-weight{--gs:#ffeded}.g-glow{--gs:#fff1f5}.g-energy{--gs:#ffeee6}.g-growth{--gs:#eafaee}.g-edge{--gs:#fef1fe}.g-vitality{--gs:#fbf9dc}.g-sleep{--gs:#f4eeff}
.cmph{display:flex;align-items:center;gap:14px}
.cmph img,.cmph .av{width:48px;height:48px;flex:none}
.cmph h3{font-size:26px;letter-spacing:-.03em;line-height:1.05}
.cmph h3 span{font-weight:400;opacity:.75}
.cmph p{font-size:14.5px;color:var(--n600);margin-top:2px}
.av{border-radius:50%;background:var(--ink);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:16px}
.intro{margin-top:14px;max-width:60ch}
.first{margin-top:18px;border-radius:22px;background:var(--gs,var(--paper));padding:20px;display:flex;flex-direction:column;gap:16px}
.first .big{display:block;font-size:44px;letter-spacing:-.04em;line-height:1;margin:4px 0 6px}
.first .big.long{font-size:30px;letter-spacing:-.03em;line-height:1.1}
.first .how{font-size:15.5px;color:var(--n700)}
h4.h4{font-size:18px;letter-spacing:-.01em;margin:28px 0 4px}
/* week by week: a ladder, its bars showing how the draw steps up */
.lad{width:100%;border-collapse:separate;border-spacing:0;border:1px solid var(--n200);border-radius:20px;overflow:hidden;background:#fff;line-height:1.3}
.lad th,.lad td{padding:14px 8px;text-align:left;vertical-align:middle;border-top:1px solid var(--n200)}
.lad th{padding-top:10px;padding-bottom:10px;border-top:0;background:var(--gs,var(--paper));font-size:12.5px;font-weight:700;color:var(--ink);white-space:nowrap}
.lad tr>:first-child{padding-left:16px}.lad tr>:last-child{padding-right:16px;text-align:right}
.lwk{width:24%;font-size:15.5px;font-weight:700;color:var(--ink)}
.nw{white-space:nowrap}
.ldraw{width:1%;white-space:nowrap}
.ldraw.wr{width:36%;white-space:normal}
.ldose b,.ldraw b{display:block;color:var(--ink);line-height:1.25}
.ldose b{font-size:16px}
.ldraw b{font-size:17px;letter-spacing:-.01em}
.ldose small,.ldraw small{display:block;margin-top:2px;font-size:13px;font-weight:500;color:var(--n600);line-height:1.3}
.lbar{display:flex;justify-content:flex-end;height:5px;margin-top:7px;border-radius:999px;background:var(--sunken);overflow:hidden}
.lbar i{display:block;height:100%;border-radius:999px;background:var(--gb,var(--n500))}
@media (max-width:420px){.lad th,.lad td{padding-left:6px;padding-right:6px}.lad tr>:first-child{padding-left:14px}.lad tr>:last-child{padding-right:14px}.lwk{width:20%;font-size:15px}.ldraw b{font-size:16px}}
/* the details: one tile each */
.facts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.fact{display:flex;flex-direction:column;gap:3px;min-width:0;padding:13px 14px 14px;border-radius:16px;background:var(--paper)}
.fact span{font-size:12.5px;font-weight:600;color:var(--n600);line-height:1.3}
.fact b{font-size:16px;line-height:1.3;overflow-wrap:anywhere}
.fact small{font-size:13px;color:var(--n600);line-height:1.35}
.fact:last-child:nth-child(odd){grid-column:1/-1}
.note{background:var(--paper);border-radius:14px;padding:13px 16px;font-size:15px;line-height:1.6;margin-top:16px}
.warn{background:var(--warn-soft);color:var(--warn-text);border-radius:14px;padding:11px 14px;font-size:14.5px;line-height:1.5;margin-top:12px}
.inbox{display:flex;gap:12px;align-items:flex-start;padding:14px 16px;border-radius:18px;background:var(--lid-soft);color:var(--lid-ink);font-size:15px;line-height:1.5;margin-top:16px}
.inbox .ic{width:32px;height:32px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;flex:none}
.inbox svg{display:block}.inbox b{color:inherit}.inbox>span:last-child{padding-top:4px}

.syr{display:flex;align-items:center;width:100%;max-width:420px}
.syr .needle{width:22px;height:2px;background:var(--ink);flex:none}
.syr .hub{width:8px;height:14px;background:var(--ink);border-radius:2px 0 0 2px;flex:none}
.syr .barrel{position:relative;flex:1;height:30px;border:2px solid var(--ink);border-radius:3px 7px 7px 3px;background:#fff;overflow:hidden}
.syr .fill{position:absolute;left:0;top:0;bottom:0;background:var(--ink)}
.syr .fill.over{background:var(--bad)}
.syr .ticks{position:absolute;inset:0;display:flex;pointer-events:none}
.syr .ticks span{flex:1;border-right:1px solid rgba(124,128,137,.45)}
.syr .ticks span:nth-child(5){border-right-color:rgba(124,128,137,.9)}
.syr .ticks span:last-child{border-right:0}
.syr .flange{width:6px;height:20px;background:var(--ink);border-radius:0 2px 2px 0;flex:none}
.syr .rod{width:18px;height:5px;background:var(--ink);flex:none}
.syr .thumb{width:5px;height:22px;background:var(--ink);border-radius:2px;flex:none}
.syr-scale{display:flex;justify-content:space-between;max-width:420px;font-size:12px;color:var(--n600);padding:4px 34px 0 30px}
.pen{display:flex;align-items:center;width:100%;max-width:420px}
.pen .pneedle{width:16px;height:2px;background:var(--ink);flex:none}
.pen .phub{width:9px;height:12px;background:var(--ink);border-radius:2px 0 0 2px;flex:none}
.pen .pcart{position:relative;flex:1.1;height:24px;border:2px solid var(--ink);border-right:0;border-radius:6px 0 0 6px;background:#fff;overflow:hidden}
.pen .pliq{position:absolute;left:0;top:0;bottom:0;width:70%;background:var(--lid-soft);border-right:2px solid var(--n300)}
.pen .pbody{flex:1.7;height:32px;background:var(--ink);border-radius:0 4px 4px 0;display:flex;align-items:center;justify-content:flex-end;padding-right:10px}
.pen .pwin{min-width:46px;height:22px;padding:0 6px;border-radius:5px;background:#fff;color:var(--ink);font-weight:700;font-size:15px;line-height:1;display:flex;align-items:center;justify-content:center;font-variant-numeric:tabular-nums}
.pen .pwin.over{background:var(--bad);color:#fff}
.pen .pdial{width:16px;height:30px;margin-left:2px;border-radius:3px;background:repeating-linear-gradient(90deg,var(--ink) 0 2px,var(--n600) 2px 4px);flex:none}
.pen .pbtn{width:8px;height:18px;margin-left:2px;border-radius:0 4px 4px 0;background:var(--ink);flex:none}

/* the guide: the goal's colours (badge, ink, wash) from the price list's goal badges */
.gt-restore{--gb:#bcdeff;--gi:#1e4cbb;--gw:#eff6ff}.gt-weight{--gb:#fe8b8c;--gi:#792122;--gw:#fff1f1}.gt-glow{--gb:#ffc3d6;--gi:#a93e74;--gw:#fff2f7}.gt-energy{--gb:#fe7d4e;--gi:#5f240f;--gw:#fff2eb}.gt-growth{--gb:#96e9a9;--gi:#24462c;--gw:#eefbf1}.gt-edge{--gb:#fdc2fb;--gi:#553653;--gw:#fff1fe}.gt-vitality{--gb:#f0e96c;--gi:#383110;--gw:#fdfbe2}.gt-sleep{--gb:#d1b5ff;--gi:#3b2a57;--gw:#f6f1ff}.gt-custom{--gb:#cfd2d7;--gi:#3f4147;--gw:#f5f6f7}
.gd{display:flex;flex-direction:column;gap:12px;margin-top:16px}
.gd-what{font-size:17px;line-height:1.6;max-width:60ch}
.gd-h{font-size:16.5px;letter-spacing:-.01em;margin-top:10px}
.gd-uses{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:9px}
.gd-uses li{display:flex;align-items:flex-start;gap:11px;font-size:15.5px;line-height:1.4;font-weight:500;color:var(--ink)}
.gd-ck{position:relative;flex:none;width:22px;height:22px;border-radius:50%;background:var(--gb)}
.gd-ck::after{content:'';position:absolute;left:8px;top:4.5px;width:5px;height:10px;border:solid var(--gi);border-width:0 2.2px 2.2px 0;transform:rotate(45deg)}
.gd>.gd-uses{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.gd>.gd-uses li{align-items:center;min-height:58px;padding:12px 14px;border-radius:18px;background:var(--gw)}
@media (max-width:520px){.gd>.gd-uses{grid-template-columns:1fr;gap:6px}.gd>.gd-uses li{min-height:0;padding:12px 14px}}
.gd-care{background:var(--warn-soft);color:var(--warn-text);border-radius:16px;padding:13px 16px;font-size:15px;line-height:1.5}
.gd-care b{color:inherit}
.gd-parts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:12px}
.gd-part{display:flex;flex-direction:column;gap:14px;padding:18px 18px 20px;border-radius:24px;background:linear-gradient(165deg,var(--gw) 0%,#fff 58%);box-shadow:inset 0 0 0 1px rgba(34,35,38,.08)}
.gd-ph{display:flex;align-items:center;gap:12px}
.gd-ph img{width:46px;height:46px;flex:none}
.gd-pn{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.gd-pn h5{margin:0;font-size:20px;letter-spacing:-.025em;line-height:1.1;color:var(--ink)}
.gd-role{font-size:14px;font-weight:600;color:var(--gi)}
.gd-amt{flex:none;align-self:flex-start;font-size:13px;font-weight:700;color:var(--ink);background:#fff;border-radius:999px;padding:5px 11px;box-shadow:inset 0 0 0 1px rgba(34,35,38,.12)}
.gd-part p{font-size:15px;line-height:1.55}
.gd-part .gd-uses{padding-top:14px;border-top:1px solid rgba(34,35,38,.08)}

.price{border:1px solid var(--n200);border-radius:22px;overflow:hidden;background:#fff}
.prow{display:flex;align-items:center;gap:12px;padding:14px 16px;border-bottom:1px solid var(--n200)}
.prow:last-child{border-bottom:0}
.prow>img,.prow>.av{width:36px;height:36px;flex:none;font-size:13px}
.prow .pn{flex:1;min-width:0}
.prow .pn b{display:block;font-size:16px;line-height:1.3}
.prow small{display:block;margin-top:2px;font-size:14px;color:var(--n600)}
.prow s{color:var(--n500)}
.prow .q{font-size:17px;white-space:nowrap}
.prow.tot{background:var(--paper);border-bottom:0;padding:16px}
.prow.tot .q{font-size:26px;letter-spacing:-.02em}
.saving{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;background:var(--ok-soft);color:#1d5c33}
.saving b{color:#1d5c33;font-size:18px;letter-spacing:-.01em}
.saving span{flex:none;background:#fff;border-radius:999px;padding:4px 12px;font-size:13.5px;font-weight:700}

.prog{display:flex;align-items:center;gap:12px;margin-bottom:14px;font-size:14px;font-weight:600;color:var(--ink)}
.prog .bar{flex:1;height:8px;border-radius:999px;background:var(--sunken);overflow:hidden}
.prog .bar i{display:block;height:100%;width:0;border-radius:999px;background:var(--ink);transition:width .25s ease}
.weeks{border-top:1px solid var(--n200)}
summary{list-style:none;cursor:pointer}
summary::-webkit-details-marker{display:none}
details.wk{border-bottom:1px solid var(--n200)}
details.wk summary{display:flex;align-items:center;gap:10px;padding:15px 0;min-height:56px}
.wkn{font-size:17px;font-weight:700;color:var(--ink);letter-spacing:-.01em;flex:none;min-width:74px}
.wks{font-size:14.5px;color:var(--n600);flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cnt{flex:none;font-size:13px;font-weight:600;color:var(--n600);background:var(--paper);border-radius:999px;padding:4px 11px}
details.wk.done .cnt{background:var(--ok-soft);color:#1d5c33}
details.wk summary::after,details.acc summary::after{content:'+';flex:none;width:18px;text-align:center;font-size:22px;font-weight:400;line-height:1;color:var(--n600)}
details.wk[open] summary::after,details.acc[open] summary::after{content:'−'}
.wkb{padding:0 0 18px;display:flex;flex-direction:column;gap:14px}
.tname{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px;font-size:14.5px;color:var(--n600)}
.tname b{font-size:15.5px}
.tname .tn{display:flex;align-items:center;gap:8px;min-width:0}
.tname img,.tname .av{width:24px;height:24px;flex:none;font-size:10px}
.days{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;max-width:420px}
.days+.days{margin-top:6px}
.slot{font-size:12px;font-weight:600;color:var(--n600);margin:8px 0 4px}
.dbox{position:relative;aspect-ratio:1;border-radius:12px;border:1.5px solid var(--n300);background:#fff;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:600;color:var(--n600);cursor:pointer;transition:background-color .15s ease,border-color .15s ease}
.dbox input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}
.dbox i{position:absolute;inset:0;border-radius:10.5px;display:flex;align-items:center;justify-content:center;font-style:normal}
.dbox i::after{content:'';width:7px;height:13px;border:solid #fff;border-width:0 2.5px 2.5px 0;transform:translateY(-1.5px) rotate(45deg);opacity:0}
.dbox input:checked+i{background:var(--ink);box-shadow:0 0 0 1.5px var(--ink)}
.dbox input:checked+i::after{opacity:1}
.dbox input:focus-visible+i{outline:2px solid var(--ink);outline-offset:3px}
.dbox.off{border-style:dashed;border-color:var(--n200);cursor:default;color:var(--n300)}
.foot-row{display:flex;justify-content:flex-end;padding-top:12px}

.sgrp>h4.h4{margin:0 0 8px}
.sgrp+.sgrp{margin-top:30px}
.sup{display:grid;grid-template-columns:40px minmax(0,1fr) auto;gap:3px 12px;align-items:center;padding:14px 0;border-bottom:1px solid var(--n200)}
.sgrp>h4+.sup{border-top:1px solid var(--n200)}
.sup .si{grid-row:span 2;align-self:start;width:40px;height:40px;border-radius:12px;background:var(--paper);display:flex;align-items:center;justify-content:center;color:var(--ink)}
.sup .si.b{background:none}
.sup .si img,.sup .si .av{width:40px;height:40px;font-size:14px}
.sup b{font-size:16px;line-height:1.3}
.sup .q{justify-self:end;font-size:14px;font-weight:700;color:var(--ink);white-space:nowrap;background:var(--paper);border-radius:999px;padding:3px 11px}
.sup p{grid-column:2/-1;font-size:14.5px;color:var(--n600);line-height:1.5}

.accs{border-top:1px solid var(--n200)}
details.acc{border-bottom:1px solid var(--n200)}
details.acc summary{display:flex;align-items:center;gap:14px;padding:18px 0}
details.acc summary .ai{width:44px;height:44px;border-radius:14px;background:var(--paper);display:flex;align-items:center;justify-content:center;flex:none;color:var(--ink)}
details.acc summary .t{flex:1;min-width:0;display:flex;flex-direction:column}
details.acc summary .t b{font-size:18px;letter-spacing:-.01em}
details.acc summary .t span{font-size:14px;color:var(--n600)}
.accb{padding:0 0 24px;display:flex;flex-direction:column;gap:18px}
.steps{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:18px}
.steps li{display:flex;gap:14px}
.steps .n{width:30px;height:30px;border-radius:50%;background:var(--ink);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px;flex:none;margin-top:1px}
.steps h4{font-size:16.5px;letter-spacing:-.01em;margin-bottom:3px}
.steps .tip{margin-top:5px;font-size:13.5px;font-weight:500;color:var(--n600)}
.item h4{font-size:16.5px;letter-spacing:-.01em;margin-bottom:3px}
.item .tip{margin-top:5px;font-size:13.5px;font-weight:500;color:var(--n600)}
.read{font-size:30px;font-weight:700;color:var(--ink);letter-spacing:-.03em;line-height:1.1}
.slide{display:flex;flex-direction:column;gap:2px;font-size:13px;font-weight:600;color:var(--n600);max-width:420px}
input[type=range]{width:100%;height:34px;margin:0;accent-color:var(--ink)}
.ck{position:relative;display:flex;gap:12px;align-items:flex-start;padding:10px 0;cursor:pointer;font-size:15.5px;line-height:1.45}
.ck input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}
.bx{width:26px;height:26px;flex:none;border-radius:8px;border:2px solid var(--n300);background:#fff;display:flex;align-items:center;justify-content:center}
.bx::after{content:'';width:6px;height:11px;border:solid #fff;border-width:0 2.5px 2.5px 0;transform:translateY(-1.5px) rotate(45deg);opacity:0}
.ck input:checked+.bx{background:var(--ink);border-color:var(--ink)}
.ck input:checked+.bx::after{opacity:1}
.ck input:focus-visible+.bx{outline:2px solid var(--ink);outline-offset:2px}
.ck input:checked~.tx{color:var(--n500)}

footer{background:var(--ink);color:rgba(255,255,255,.72);margin-top:64px;padding:40px 0 calc(36px + env(safe-area-inset-bottom));font-size:15px}
footer .mark{color:#fff}footer .mark svg{filter:brightness(0) invert(1)}
footer h2{color:#fff;font-size:clamp(24px,6vw,32px);letter-spacing:-.03em;margin:14px 0 6px}
footer .cta{margin:18px 0 0}
footer a{color:#fff}
footer .fine{border-top:1px solid rgba(255,255,255,.14);padding-top:18px;margin-top:26px;font-size:13px;line-height:1.6;color:rgba(255,255,255,.6)}

@media (min-width:640px){
  .hero{padding:40px 36px 30px}
  .first{flex-direction:row;align-items:center;justify-content:space-between;padding:26px 28px}
  .first .fl{flex:none}.first .fr{flex:1;max-width:400px}
  .facts{grid-template-columns:repeat(3,minmax(0,1fr))}
  .fact:last-child:nth-child(odd){grid-column:auto}
  .lad th,.lad td{padding-left:12px;padding-right:12px}.lad tr>:first-child{padding-left:20px}.lad tr>:last-child{padding-right:20px}
}
@media print{
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
  .top,.cta,.jsonly,.prog{display:none!important}
  body{font-size:13.5px}section{padding-top:26px}
  .gl,.first,.steps li,.item,.sup,.ck,.trow,.note,.warn,.inbox,.lad tr,.fact,.memo,.gd-part,.gd-uses li,.prow,.saving{break-inside:avoid}
  footer{background:#fff;color:var(--n600);margin-top:24px;padding:16px 0}footer .mark{color:var(--ink)}footer .mark svg{filter:none}footer h2{display:none}footer .fine{color:var(--n600);border-color:var(--n200)}
}
`;

const WEB_JS = `
(function(){
  var d=document,root=d.documentElement;root.className+=' js';
  var each=function(sel,fn,ctx){Array.prototype.forEach.call((ctx||d).querySelectorAll(sel),fn)};
  var KEY='optml-guide-'+(root.getAttribute('data-id')||''),S={};
  try{S=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){S={}}
  var save=function(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
  var count=function(ctx){var n=0,t=0;each('input[data-k]',function(b){t++;if(b.checked)n++},ctx);return[n,t]};
  var prog=function(){
    var tr=d.getElementById('tracker');if(!tr)return;
    var c=count(tr),bar=d.querySelector('[data-bar]'),lab=d.querySelector('[data-prog]');
    if(bar)bar.style.width=(c[1]?c[0]/c[1]*100:0)+'%';
    if(lab)lab.textContent=c[0]+' of '+c[1]+' doses done';
    each('details.wk',function(w){var k=count(w),e=w.querySelector('.cnt'),all=k[1]>0&&k[0]===k[1];if(e&&k[1])e.textContent=all?'Done':k[0]+' of '+k[1];w.classList.toggle('done',all)});
  };
  each('input[data-k]',function(b){
    var k=b.getAttribute('data-k');if(S[k])b.checked=true;
    b.addEventListener('change',function(){if(b.checked)S[k]=1;else delete S[k];save();prog()});
  });
  var opened=false;
  each('details.wk',function(w){var k=count(w),todo=k[1]>0&&k[0]<k[1];w.open=todo&&!opened;if(todo)opened=true});
  if(!opened){var w0=d.querySelector('details.wk');if(w0)w0.open=true}
  prog();
  each('[data-reset]',function(btn){btn.addEventListener('click',function(){each('input[data-k]',function(b){b.checked=false;delete S[b.getAttribute('data-k')]},d.getElementById(btn.getAttribute('data-reset')));save();prog()})});
  var r=d.querySelector('[data-range]');
  if(r){var f=d.querySelector('[data-fill]'),o=d.querySelector('[data-read]'),u=function(){var v=+r.value;f.style.width=Math.max(v>0?1.5:0,v)+'%';o.textContent=v+' units = '+(v/100).toFixed(2)+'ml'};r.addEventListener('input',u);u()}
  each('[data-print]',function(b){b.addEventListener('click',function(){window.print()})});
  var was=[];
  window.addEventListener('beforeprint',function(){was=[];each('details',function(x){was.push([x,x.open]);x.open=true})});
  window.addEventListener('afterprint',function(){was.forEach(function(p){p[0].open=p[1]})});
})();
`;

function WebCheck({ k, children }) {
  return html`<label class="ck"><input type="checkbox" data-k=${k} /><span class="bx"></span><span class="tx">${children}</span></label>`;
}
function WebAcc({ title, hint, icon, children }) {
  return html`<details class="acc"><summary>${icon ? html`<span class="ai"><${Icon} name=${icon} size=${22} /></span>` : null}<span class="t"><b>${title}</b>${hint ? html`<span>${hint}</span>` : null}</span></summary><div class="accb">${children}</div></details>`;
}

function WebDoc({ st, items, link, home, title }) {
  const generated = new Date();
  const day = generated.toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric' });
  const inj = items.filter(i => !i.oral);
  const drawOf = w => w ? (unitsOf(w.draw) !== null ? String(w.draw).split(' · ')[0] : String(w.draw)) : '—';
  const cid = it => 'c-' + String(it.key).replace(/[^a-zA-Z0-9_-]/g, '');
  // Name and strength apart ("Glow Stack" + "70mg"), without repeating a strength the name already carries.
  const parts = it => { const sp = splitName(it.name); const str = sp[1] || (!it.oral && it.vial && it.name.indexOf(it.vial) < 0 ? it.vial : ''); return [sp[1] ? sp[0] : it.name, str]; };
  const lower = s => String(s || '').replace(/^./, c => c.toLowerCase());
  const badge = it => it.icon ? html`<img src=${it.icon} alt="" />` : html`<span class="av">${initials(it.name)}</span>`;
  const fact = (k, v, sm) => html`<div class="fact"><span>${k}</span><b>${v}</b>${sm ? html`<small>${sm}</small>` : null}</div>`;
  const kitIcon = t => /syringe/i.test(t) ? 'syringe' : /cartridge/i.test(t) ? 'cart' : /needle/i.test(t) ? 'needle' : /pen/i.test(t) ? 'pen' : /swab/i.test(t) ? 'swab' : /sharps/i.test(t) ? 'sharps' : 'vial';

  // The tracker runs the full length of the protocol (the longest compound), between 4 and 16 weeks.
  const sups = items.map(it => protocolSupply(it));
  const lens = sups.map(p => p.dur ? p.dur.max : 0);
  const known = Math.max.apply(null, lens.concat([0]));
  const weeksN = Math.max(4, Math.min(16, known || 4));
  const runsTo = i => sups[i].dur && !sups[i].dur.open ? sups[i].dur.max : weeksN;
  const weeks = Array.from({ length: weeksN }, (_, k) => {
    const wk = k + 1;
    const rows = items.map((it, i) => { const w = wk <= runsTo(i) ? it.week(wk) : null; return w && w.days.length ? { it, w, per: w.perDay || 1 } : null; }).filter(Boolean);
    return { wk, rows, n: rows.reduce((a, r) => a + r.w.days.length * r.per, 0) };
  });
  const totalDoses = weeks.reduce((a, w) => a + w.n, 0);
  // Injections: a compound drawn into another's syringe adds none of its own.
  const injTotal = weeks.reduce((a, w) => a + w.rows.reduce((b, r) => b + (r.it.oral ? 0 : r.w.days.length * r.per - sharedShots(r.it, w.wk)), 0), 0);
  const four = supplyPlan(items);
  // Vials for the whole run where the dose table lets us work it out, otherwise the first four weeks.
  const lines = items.map((it, i) => { const ps = sups[i]; const l4 = four.lines[i];
    return { it, ps, n: ps.count ? ps.count[1] : (it.oral ? (l4.caps || 1) : l4.vials), full: !!ps.count, counted: !!ps.count || !!l4.caps }; });
  // Capsules from the range come by the bottle; capsules or tablets added by hand are counted one by one.
  const oralQty = l => { const w = l.it.unitWord; if (!w) return l.full ? l.n + ' bottle' + (l.n === 1 ? '' : 's') : 'One bottle'; return l.counted ? l.n + ' ' + w + (l.n === 1 ? '' : 's') : capFirst(w) + 's'; };
  // Every compound worked out for its full run → totals for the whole protocol; otherwise totals stay at the first four weeks.
  const full = known > 0 && lines.every(l => l.full);
  const vials = full ? lines.reduce((a, l) => a + (l.it.oral ? 0 : l.n), 0) : four.vials;
  const water = full ? lines.reduce((a, l) => a + (l.it.oral ? 0 : l.n * (l.it.water || 0)), 0) : four.water;
  // Vials you mix yourself: each takes bac water, a syringe and two swabs. A ready-mixed vial takes none.
  const mixVials = full ? lines.reduce((a, l) => a + (l.it.oral || l.it.ready ? 0 : l.n), 0) : four.mixVials;
  const injSpan = full ? injTotal : four.injections;
  // On a pen: its injections, the cartridges filled (one per vial, more when a vial holds over 3ml) and one pen each.
  const penInjTotal = weeks.reduce((a, w) => a + w.rows.reduce((b, r) => b + (r.it.pen ? r.w.days.length * r.per : 0), 0), 0);
  const penInj = full ? penInjTotal : four.penInj;
  const fills = full ? lines.reduce((a, l) => a + (l.it.pen ? l.n * (l.it.cartFills || 1) : 0), 0) : four.fills;
  const kit = { injections: injSpan, mixVials, penInj, fills, pens: four.pens, syrInj: injSpan - penInj };
  kit.syringes = kit.syrInj + mixVials + fills; kit.swabs = injSpan + mixVials * 2 + fills;
  const anyPen = inj.some(i => i.pen), allPen = inj.length > 0 && inj.every(i => i.pen);
  const pp = planPrice(items, st);
  const lineSpan = l => l.full ? (l.ps.dur ? l.ps.dur.max + ' weeks' : 'the full protocol') : 'the first four weeks';
  const slot = slotName;
  const one = items.length === 1 ? items[0] : null;
  // The doses at a glance: one line per injection (compounds sharing a syringe make one line) or per capsule, at week 1.
  const seenG = {}, glance = [];
  items.forEach(it => {
    if (seenG[it.key]) return;
    const sd = syringeDraws(it.syringe), g = sd ? it.syringe : [it], w = g[0].week(1);
    g.forEach(x => { seenG[x.key] = 1; });
    if (!w) return;
    const per = w.perDay || 1, slots = SLOT_NAMES[per];
    const how = (per > 1 ? per + ' times a day' : w.days.length === 7 ? 'Once a day' : lower(g[0].freqText)) + (slots ? ': ' + slots.map(lower).join(', ').replace(/, ([^,]*)$/, ' and $1') : g[0].when && g[0].when !== 'any' ? ', ' + lower(g[0].whenLabel) : '');
    const amount = sd ? fmtUnits(sd.total) + ' units' : unitsOf(w.draw) !== null ? drawOf(w) : (g[0].oral ? shortDraw(w.draw) : w.dose);
    const sub = sd ? 'One syringe: ' + sd.parts.map((p, i) => (i ? 'then ' : '') + fmtUnits(p.u) + ' units ' + p.it.name).join(', ') : (w.dose && w.dose !== amount ? w.dose : '');
    glance.push({ g, amount, how, sub, steps: g.some(x => new Set(x.rows.map(r => r.draw)).size > 1) });
  });
  const allDaily = glance.length > 0 && glance.every(e => { const w = e.g[0].week(1); return w && w.days.length === 7; });
  const headParts = st.client ? ['Protocol for ' + st.client.trim(), ''] : one ? parts(one) : ['Your protocol', ''];

  return html`<header class="top"><div class="wrap inner"><a class="mark" href=${home} aria-label="optml price list"><i data-mark="1"></i></a><a class="btn sm" href=${link}>Open live tracker</a></div></header>
    <main class="wrap">
    <div class="hero">
      <div class="lbl">${known ? weeksN + '-week protocol' : 'Peptide protocol'}</div>
      <h1>${headParts[0]}${headParts[1] ? html`<span>${headParts[1]}</span>` : null}</h1>
      <p class="lead">${[st.by ? 'Prepared by ' + st.by : '', day].filter(Boolean).join(' · ')}</p>
      ${st.client || !one ? html`<ul class="inplan" aria-label="In this protocol">${items.map(it => html`<li><a href=${'#' + cid(it)}>${badge(it)}<span>${parts(it).filter(Boolean).join(' ')}</span></a></li>`)}</ul>` : null}
      <ul class="stats">
        <li><b>${known ? weeksN + ' weeks' : items.length + (items.length === 1 ? ' compound' : ' compounds')}</b>${known ? 'Full protocol' : 'In this plan'}</li>
        <li><b>${weeks[0].n} dose${weeks[0].n === 1 ? '' : 's'}</b>In week one</li>
        <li><b>${inj.length ? vials + ' vial' + (vials === 1 ? '' : 's') : (items.every(i => i.unitWord === 'tablet') ? 'Tablets' : 'Capsules')}</b>${inj.length ? (full ? 'For ' + weeksN + ' weeks' : 'First 4 weeks') : 'No needles'}</li>
      </ul>
      <div class="cta"><a class="btn" href="#tracker">Start the tracker</a><button type="button" class="btn outline jsonly" data-print="1"><${Icon} name="print" size=${16} /> Print</button></div>
    </div>

    ${glance.length ? html`<section id="daily" aria-labelledby="h-daily"><div class="sec-h"><h2 id="h-daily">${allDaily ? 'Every day' : 'Your doses'}</h2><p>${allDaily ? 'What to take each day, at a glance.' : 'What to take and how often, at a glance.'}</p></div>
      <div class="glance">${glance.map(e => html`<a class="gl" href=${'#' + cid(e.g[0])}>
        <span class="glb" aria-hidden="true">${e.g.map(x => badge(x))}</span>
        <span class="gln"><b>${e.g.map(x => x.name).join(' + ')}</b>${e.sub ? html`<small>${e.sub}</small>` : null}</span>
        <span class="glq"><b>${e.amount}</b><small>${e.how}</small></span></a>`)}</div>
      ${glance.some(e => e.steps) ? html`<p class="glnote">These are the week 1 doses. Where a dose steps up, its section below has the weeks.</p>` : null}</section>` : null}
    ${st.notes ? html`<section><div class="sec-h"><h2>A note from ${st.by || 'your practitioner'}</h2></div><figure class="memo"><span class="av">${String(st.by || 'optml').trim().charAt(0).toUpperCase()}</span><blockquote>${st.notes}</blockquote></figure></section>` : null}

    ${pp ? html`<section id="price"><div class="sec-h"><h2>Your price</h2><p>${pp.save > 0 ? 'Your protocol pricing, and what it saves on the original price.' : 'What the protocol costs.'}</p></div>
      <div class="price">${pp.lines.map(l => html`<div class="prow">${badge(l.it)}<span class="pn"><b>${l.it.name}</b><small>${countOf(l.n, l.word)} × ${moneyC(l.each)}${l.was ? html` <s>${moneyC(l.was)}</s>` : null}</small></span><b class="q">${moneyC(l.total)}</b></div>`)}
        <div class="prow tot"><span class="pn"><b>Total</b>${pp.save > 0 ? html`<small>Original price <s>${moneyC(pp.wasTotal)}</s></small>` : null}</span><b class="q">${moneyC(pp.total)}</b></div>
        ${pp.save > 0 ? html`<div class="saving"><b>You save ${moneyC(pp.save)}</b>${pp.pct > 0 ? html`<span>${pp.pct}% off</span>` : null}</div>` : null}</div>
    </section>` : null}

    <section id="dose"><div class="sec-h"><h2>Your dose</h2><p>What to take, when to take it, and how it steps up.</p></div>
      ${items.map((it, i) => { const ps = sups[i]; const w1 = it.week(1); const u = w1 ? unitsOf(w1.draw) : null; const pp = parts(it);
        // The ladder's bars, under each draw, show how the draw steps up when it changes from step to step.
        const us = it.rows.map(r => r.units || 0), topU = Math.max.apply(null, us.concat([0])), bars = topU > 0 && new Set(us.filter(x => x > 0)).size > 1;
        return html`<article class=${'cmp gt-' + (it.goal || 'custom') + (it.goal ? ' g-' + it.goal : '')} id=${cid(it)}>
        <div class="cmph">${it.icon ? html`<img src=${it.icon} alt="" />` : html`<span class="av">${initials(it.name)}</span>`}
          <div><h3>${pp[0]}${pp[1] ? html` <span>${pp[1]}</span>` : null}</h3><p>${it.sub}${it.kind === 'own' || it.kind === 'custom' ? ' · custom titration' : ''}</p></div></div>
        ${it.p && guideOf(it.p.id) ? html`<${GuideView} g=${guideOf(it.p.id)} goal=${it.goal} />` : it.desc ? html`<p class="intro">${it.desc}</p>` : null}
        <div class="first"><div class="fl"><span class="lbl">${it.pen ? 'Dial on your pen' : 'Start with'}</span><b class=${'big' + (u === null && String(drawOf(w1)).length > 12 ? ' long' : '')}>${drawOf(w1)}</b><span class="how">${[w1 ? w1.dose : '', lower(it.freqText)].filter(Boolean).join(' · ')}</span></div>
          ${!it.oral && u !== null ? html`<div class="fr">${it.pen ? html`<${Pen} units=${u} />` : html`<${Syringe} units=${u} /><div class="syr-scale"><span>0</span><span>25</span><span>50</span><span>75</span><span>100</span></div>`}</div>` : null}</div>
        ${syringeSentence(it) ? html`<div class="inbox mixb"><span class="ic"><${Icon} name="syringe" size=${18} /></span><span><b>Same syringe as ${syringeSentence(it).with}.</b> ${syringeSentence(it).text}</span></div>` : null}
        <h4 class="h4">Week by week</h4>
        <table class="lad"><thead><tr><th scope="col">Weeks</th><th scope="col">Dose</th><th scope="col">${it.oral ? 'Take' : it.pen ? 'Dial' : 'Draw'}</th></tr></thead><tbody>
          ${it.rows.map(r => { const d = String(r.draw).split(' · '); return html`<tr>
            <td class="lwk">${(m => m ? html`<span class="nw">${m[1]}</span>${m[2]}` : r.label)(/^([\d][\d–+-]*)(.*)$/.exec(String(r.label).replace(/^weeks?\s+/i, '')))}</td>
            <td class="ldose"><b>${r.dose}</b>${r.extra ? html`<small>${r.extra}</small>` : null}</td>
            <td class=${'ldraw' + (r.units === null ? ' wr' : '')}><b>${r.units !== null ? d[0] : r.draw}</b>${r.units !== null && d[1] ? html`<small>${d[1]}</small>` : null}${bars && r.units ? html`<i class="lbar" aria-hidden="true"><i style=${'width:' + Math.max(6, Math.round(r.units / topU * 100)) + '%'}></i></i>` : null}</td></tr>`; })}
        </tbody></table>
        ${it.rows.some(r => r.warn) ? html`<div class="warn">${it.rows.find(r => r.warn).warn}</div>` : null}
        <h4 class="h4">The details</h4>
        <div class="facts">
          ${fact(it.vialLabel, it.vial || '—')}
          ${it.ready ? html`${fact('Vial size', it.vialMl ? trimNum(it.vialMl, 2) + 'ml' : '—', 'Ready mixed, nothing to add')}${fact('Strength', it.conc ? String(it.conc).split(' · ')[0] : '—', it.conc && String(it.conc).split(' · ')[1])}`
            : !it.oral ? html`${fact('Mix with', it.water ? trimNum(it.water, 2) + 'ml bac water' : '—')}${fact('Once mixed', it.conc ? String(it.conc).split(' · ')[0] : '—', it.conc && String(it.conc).split(' · ')[1])}` : null}
          ${fact('How often', it.freqText)}
          ${fact('When', it.timing || it.whenLabel)}
          ${fact('Where', it.site)}
          ${it.pen ? fact('Injected with', 'Peptide pen', '3ml cartridge, primed with ' + PEN_PRIME + ' clicks before each dose') : null}
          ${it.duration ? fact('For how long', it.duration) : null}
          ${ps.count ? fact(ps.label, ps.text, ps.more || ps.forText ? capFirst(ps.more || ps.forText) : '') : null}
        </div>
        ${it.ready ? html`<div class="inbox"><span class="ic"><${Icon} name="drop" size=${18} /></span><span><b>Ready to use:</b> nothing is added to this vial. Swab the stopper before each draw.</span></div>` : null}
        ${!it.oral && it.water ? html`<div class="inbox"><span class="ic"><${Icon} name="drop" size=${18} /></span><span><b>To mix:</b> add ${trimNum(it.water, 2)}ml of bac water slowly down the inside wall of the vial. Roll gently, never shake.${it.pen ? (it.cartFills > 1 ? ' Then fill a pen cartridge from it 3ml at a time and keep the rest in the vial.' : ' Then fill a pen cartridge with it (steps below).') : ''} Date the label, keep it in the fridge and use it within 4 weeks.</span></div>` : null}
        ${st.inotes[it.key] ? html`<div class="note" style="white-space:pre-line"><b>Note:</b> ${st.inotes[it.key]}</div>` : null}
        ${it.note ? html`<div class="note">${it.note}</div>` : null}
      </article>`; })}
    </section>

    <section id="tracker"><div class="sec-h"><h2>${weeksN}-week tracker</h2><p>Tap a day when the dose is done. ${inj.length ? 'Move to a new injection site each time.' : ''}</p></div>
      <div class="prog jsonly"><div class="bar"><i data-bar="1"></i></div><span data-prog="1"></span></div>
      <div class="weeks">${weeks.map(wkd => html`<details class="wk" open=${wkd.wk === 1}><summary><span class="wkn">Week ${wkd.wk}</span>
          <span class="wks">${wkd.rows.length === 1 ? [wkd.rows[0].w.dose, unitsOf(wkd.rows[0].w.draw) !== null ? doseVerb(wkd.rows[0].it) + ' ' + drawOf(wkd.rows[0].w) : (wkd.rows[0].it.oral ? shortDraw(wkd.rows[0].w.draw) : '')].filter(Boolean).join(' · ') : wkd.rows.length ? wkd.rows.length + ' compounds' : 'Nothing scheduled'}</span>
          <span class="cnt">${wkd.n} dose${wkd.n === 1 ? '' : 's'}</span></summary>
        <div class="wkb">${wkd.rows.map(r => html`<div class="trow">
          ${items.length > 1 ? html`<div class="tname"><span class="tn">${badge(r.it)}<b>${r.it.name}</b></span><span>${[r.w.dose, unitsOf(r.w.draw) !== null ? drawOf(r.w) : (r.it.oral ? shortDraw(r.w.draw) : ''), r.it.syringe ? 'same syringe as ' + r.it.syringe.filter(x => x.key !== r.it.key).map(x => x.name).join(' and ') : ''].filter(Boolean).join(' · ')}</span></div>` : null}
          ${Array.from({ length: r.per }, (_, n) => html`${r.per > 1 ? html`<div class="slot">${slot(r.per, n)}</div>` : null}<div class="days">
            ${Array.from({ length: 7 }, (_, i) => { const dn = (wkd.wk - 1) * 7 + i + 1; return r.w.days.indexOf(i) > -1
              ? html`<label class="dbox" aria-label=${'Day ' + dn + (r.per > 1 ? ', ' + slot(r.per, n).toLowerCase() : '') + ', ' + r.it.name}>${dn}<input type="checkbox" data-k=${'t' + wkd.wk + '-' + i + '-' + cid(r.it) + '-' + n} /><i></i></label>`
              : html`<span class="dbox off" aria-hidden="true">${dn}</span>`; })}</div>`)}
        </div>`)}</div>
      </details>`)}</div>
      <div class="foot-row jsonly"><button type="button" class="btn sm outline" data-reset="tracker">Clear the tracker</button></div>
    </section>

    <section id="supplies"><div class="sec-h"><h2>What you need</h2><p>${full ? 'Enough for all ' + weeksN + ' weeks.' : 'What to have on hand.'}</p></div>
      <div class="sgrp"><h4 class="h4">Compounds</h4>
        ${lines.map(l => html`<div class="sup"><span class="si b">${badge(l.it)}</span><b>${l.it.name}</b><span class="q">${l.it.oral ? oralQty(l) : l.n + ' vial' + (l.n === 1 ? '' : 's')}</span>
          <p>${l.it.oral ? l.it.vial + '.' + (l.ps.more ? ' ' + capFirst(l.ps.more) + '.' : '') : l.it.vial + ' vial' + (l.it.vialStart ? '. One lasts about ' + weeksText(Math.min(l.it.vialStart, vialKeeps(l.it))) + ' at the starting dose' + (l.it.vialTop && Math.abs(Math.min(l.it.vialTop, vialKeeps(l.it)) - Math.min(l.it.vialStart, vialKeeps(l.it))) > 0.4 ? ', ' + weeksText(Math.min(l.it.vialTop, vialKeeps(l.it))) + ' at the top dose' : '') + '.' : '.')}${full ? '' : ' Enough for ' + lineSpan(l) + '.'}</p></div>`)}
      </div>
      ${inj.length ? html`<div class="sgrp"><h4 class="h4">Kit</h4>
        ${mixVials ? html`<div class="sup"><span class="si"><${Icon} name="drop" size=${20} /></span><b>Bacteriostatic water</b><span class="q">${mixVials} vial${mixVials === 1 ? '' : 's'}</span><p>Free with every optml vial. You need ${trimNum(water, 2)}ml${full ? ' in total' : ' for the first four weeks'}.</p></div>` : null}
        ${kitRows(kit).map(r => html`<div class="sup"><span class="si"><${Icon} name=${kitIcon(r[0])} size=${20} /></span><b>${r[0]}</b><span class="q">${r[1]}</span><p>${r[2]}${full || !/^About/.test(r[1]) ? '' : ' Covers the first four weeks.'}</p></div>`)}
      </div>` : null}
    </section>

    <section id="guide"><div class="sec-h"><h2>How to do it</h2><p>Open what you need. It's all here when you want it.</p></div>
      <div class="accs">
      ${inj.length ? html`
        ${inj.some(i => !i.ready) ? html`<${WebAcc} icon="vial" title="Mix a vial" hint="Six steps, under five minutes">
          <ol class="steps">${STEPS.map(s => html`<li><span class="n">${s.n}</span><div><h4>${s.title}</h4><p>${s.body}</p><div class="tip">${s.tip}</div></div></li>`)}</ol><//>` : null}
        ${anyPen ? html`<${WebAcc} icon="cart" title="Fill the pen" hint="Once for every vial">
          <ol class="steps">${PEN_STEPS.map(s => html`<li><span class="n">${s.n}</span><div><h4>${s.title}</h4><p>${s.body}</p><div class="tip">${s.tip}</div></div></li>`)}</ol><//>
        <${WebAcc} icon="pen" title="Read the pen" hint="The window shows clicks">
          <div class="read">20 clicks = 0.20ml</div>
          <div><${Pen} units=${20} /></div>
          <p>Turn the dial until the number of clicks on your plan sits in the window. Each click is 0.01ml, the same as one unit on a syringe. Most pens stop at ${PEN_MAX} clicks a dose; past that, dial it in two goes.</p><//>` : null}
        ${allPen ? null : html`<${WebAcc} icon="ruler" title="Read the syringe" hint="100 units is 1ml">
          <div class="read" data-read="1">20 units = 0.20ml</div>
          <div><div class="syr" role="img" aria-label="Syringe"><span class="needle"></span><span class="hub"></span><span class="barrel"><span class="fill" data-fill="1" style="width:20%"></span><span class="ticks">${Array.from({ length: 10 }, () => html`<span></span>`)}</span></span><span class="flange"></span><span class="rod"></span><span class="thumb"></span></div>
            <div class="syr-scale"><span>0</span><span>25</span><span>50</span><span>75</span><span>100</span></div></div>
          <label class="slide jsonly">Slide to see where the plunger sits<input type="range" min="0" max="100" step="1" data-range="1" aria-label="Units to draw" /></label>
          <p>A 1ml insulin syringe holds 100 units, so every unit is 0.01ml. "Draw 20 units" means pull the plunger until the top edge of the black stopper sits on the 20 line.</p><//>`}
        <${WebAcc} icon="syringe" title="Inject" hint="Into the fat just under the skin">
          ${(anyPen ? [PEN_INJECT].concat(allPen ? TABS.technique.filter(c => !/^SubQ/.test(c.title)) : TABS.technique) : TABS.technique).map(c => html`<div class="item"><h4>${c.title}</h4><p>${c.body}</p></div>`)}
          ${anyPen ? html`<div id="prepen"><h4 style="font-size:16.5px;margin-bottom:4px">Before every pen dose</h4>
            <${WebCheck} k="n1">Pen out of the fridge for 10–15 minutes.<//>
            <${WebCheck} k="n2">Swab the cartridge seal, screw on a new pen needle.<//>
            <${WebCheck} k="n3">Prime: dial 2 clicks, point it up, press until a drop appears.<//>
            <${WebCheck} k="n4">Dial the clicks on your plan. Straight in at 90°, press, count to 10.<//>
            <${WebCheck} k="n5">Needle off into the sharps container, cap on, pen back in the fridge.<//>
            <div class="foot-row jsonly" style="justify-content:flex-start"><button type="button" class="btn sm outline" data-reset="prepen">Clear for next time</button></div></div>` : null}
          ${allPen ? null : html`<div id="pre"><h4 style="font-size:16.5px;margin-bottom:4px">Before every ${anyPen ? 'syringe ' : ''}injection</h4>
            <${WebCheck} k="p1">Vial at room temperature for 10–15 minutes.<//>
            <${WebCheck} k="p2">Fresh swab on the stopper, let it dry.<//>
            <${WebCheck} k="p3">New 31G insulin syringe, draw to the units on your plan.<//>
            <${WebCheck} k="p4">Pinch, 45°, inject slowly over 5–10 seconds.<//>
            <${WebCheck} k="p5">Next site in your rotation. Sharps straight into the container.<//>
            <div class="foot-row jsonly" style="justify-content:flex-start"><button type="button" class="btn sm outline" data-reset="pre">Clear for next time</button></div></div>`}<//>
        <${WebAcc} icon="body" title="Where to inject" hint="Four sites, and how to rotate">
          ${['abdomen', 'flank', 'thigh', 'arm'].map(k => html`<div class="item"><h4>${SITE_INFO[k].name}</h4><p>${SITE_INFO[k].why}</p><div class="tip">Avoid: ${SITE_INFO[k].avoid}</div></div>`)}
          <div class="note" style="margin-top:0">Treat your abdomen like a clock face around the navel, at least 5cm out. Move one position clockwise every dose: eight positions brings you back to the same spot about once a week.</div><//>` : null}
        <${WebAcc} icon="fridge" title="Storage" hint="Fridge, light and travel">
          ${STORAGE.map(c => html`<div class="item"><h4>${c.title}</h4><p>${c.body}</p></div>`)}<//>
        ${inj.length ? html`<${WebAcc} icon="help" title="Common questions" hint=${FAQS.length + ' quick answers'}>
          ${FAQS.map(f => html`<div class="item"><h4>${f.q}</h4><p>${f.a}</p></div>`)}<//>` : null}
      </div>
    </section>
    </main>

    <footer><div class="wrap"><a class="mark" href=${home} aria-label="optml price list"><i data-mark="1"></i></a>
      <h2>Need more, or have a question?</h2>
      <p>Reorder from the price list, or email <a href=${'mailto:' + CONTACT}>${CONTACT}</a> about your order.</p>
      <div class="cta"><a class="btn on-dark" href=${home}>Open the price list</a><a class="btn on-dark-outline" href=${link}>Open live tracker</a></div>
      <p class="fine">${DISCLAIMER}</p></div></footer>`;
}

function webDocTitle(st, items) { return st.client && st.client.trim() ? 'Protocol for ' + st.client.trim() : (items.length === 1 ? items[0].name + ' protocol' : 'Your protocol'); }
// opts.id: the key its ticks are saved under (a sent link keeps the same one on every visit). opts.home, opts.link: where its two links go.
function buildWebDoc(st, items, opts) {
  opts = opts || {};
  const title = webDocTitle(st, items);
  const home = opts.home || location.origin + location.pathname;
  const link = opts.link || planLink(st);
  const box = document.createElement('div');
  render(html`<${WebDoc} st=${st} items=${items} link=${link} home=${home} title=${title} />`, box);
  const range = box.querySelector('[data-range]'); if (range) range.setAttribute('value', '20');
  let body = box.innerHTML;
  render(null, box);
  body = body.split('<i data-mark="1"></i>').join(WEB_ASSETS.mark || 'optml');
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const font = WEB_ASSETS.font ? "@font-face{font-family:'Onest';src:url(" + WEB_ASSETS.font + ") format('woff2');font-weight:100 900;font-display:swap}" : '';
  const doc = '<!DOCTYPE html>\n<html lang="en-AU" data-id="' + esc(opts.id || 'g' + Date.now().toString(36)) + '">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>' + esc(title) + ' · optml</title>\n<meta name="robots" content="noindex">\n<meta name="theme-color" content="#ffffff">\n<style>' + font + WEB_CSS + '</style>\n</head>\n<body>\n' + body + '\n<scr' + 'ipt>' + WEB_JS + '</scr' + 'ipt>\n</body>\n</html>\n';
  const slug = String(st.client || (items.length === 1 ? items[0].name : '')).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);
  return { name: 'optml-protocol' + (slug ? '-' + slug : '') + '.html', html: doc, title };
}

// The guide as a file: share sheet on phones (Mail, WhatsApp, Files…), a plain download everywhere else.
function saveWebFile(st, flash) {
  const items = planItems(st);
  if (!items.length) return;
  const say = m => { if (flash) flash(m); };
  const go = () => {
    const out = buildWebDoc(st, items);
    const blob = new Blob([out.html], { type: 'text/html' });
    const download = () => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = out.name; a.style.display = 'none';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      say('Saved ' + out.name);
    };
    let file = null;
    try { file = new File([blob], out.name, { type: 'text/html' }); } catch (e) { file = null; }
    const touch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    if (touch && file && navigator.canShare && navigator.canShare({ files: [file] })) {
      navigator.share({ files: [file], title: out.title }).catch(err => { if (!err || err.name !== 'AbortError') download(); });
    } else download();
  };
  if (WEB_ASSETS.ready) go(); else warmWebAssets().then(go, go);
}

// ================= The web guide as a link =================
// Sent as a file, the guide lands in a chat as a bare .html attachment. Sent as a link it arrives with a preview card,
// like any other optml link. The plan is saved in the POS database under a short id, and the page at
// <site>/protocol/<id> builds the same guide from it. If saving fails the plan rides in the link itself: long, still works.

const PROTOCOL_RE = /\/protocol(?:\.html)?(?:\/([a-z0-9]{8,20}))?\/?$/i;
const PROTOCOL_PAGE = PROTOCOL_RE.test(location.pathname);
const DEV_HOST = location.protocol === 'file:' || /^(localhost|127\.0\.0\.1)$|\.test$/i.test(location.hostname);   // no /protocol/<id> rewrite off Vercel

function siteRoot() {
  if (WHOLESALE_SITE) return 'https://stayoptml.vercel.app/';   // whoever opens it lands on the retail site, never the wholesale list
  if (location.protocol === 'file:') return location.href.replace(/[?#].*$/, '').replace(/[^/]*$/, '');
  return location.origin + (PROTOCOL_PAGE ? location.pathname.replace(PROTOCOL_RE, '/') : location.pathname.replace(/[^/]*$/, ''));
}
function protocolUrl(id, enc) {
  const root = siteRoot(), dev = DEV_HOST && !WHOLESALE_SITE;
  if (!id) return root + (dev ? 'protocol.html' : 'protocol') + '#plan=' + enc;
  return root + (dev ? 'protocol.html?id=' + id : 'protocol/' + id);
}
function posRpc(name, body, ms) {
  const ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const t = ctl ? setTimeout(() => ctl.abort(), ms || 8000) : 0;
  const done = () => clearTimeout(t);
  return fetch(POS_RPC.replace('submit_web_order', name), { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: POS_KEY, Authorization: 'Bearer ' + POS_KEY }, body: JSON.stringify(body), signal: ctl ? ctl.signal : undefined })
    .then(r => { done(); return r.ok ? r.json() : Promise.reject(new Error('rpc ' + r.status)); }, e => { done(); throw e; });
}
const protoLinks = {};   // plan → its short link, so sending the same plan twice gives the same link
function protocolLink(st) {
  const payload = planPayload(Object.assign({}, st, { start: '' }));   // whoever opens it starts fresh
  const enc = encodePlan(payload);
  if (protoLinks[enc]) return Promise.resolve(protoLinks[enc]);
  return posRpc('share_protocol', { p: payload }, 8000)
    .then(id => { if (typeof id !== 'string' || !/^[a-z0-9]{8,20}$/.test(id)) throw new Error('no id'); return (protoLinks[enc] = { url: protocolUrl(id), short: true }); })
    .catch(() => ({ url: protocolUrl('', enc), short: false }));
}

let openWebLink = null;   // set by the app root: opens the sheet below
function exportWeb(st, flash) {
  if (!planItems(st).length) return;
  if (openWebLink) openWebLink(st); else saveWebFile(st, flash);
}

// Makes the link, then hands it to the phone's share sheet. A phone only opens that sheet off a tap, and the tap can
// lapse while the link is being made, so the sheet stays up with a Send link button that always works.
function WebLinkSheet({ st, onClose, flash }) {
  const [l, setL] = useState(null);
  const [done, setDone] = useState('');
  const items = planItems(st);
  const title = webDocTitle(st, items);
  const who = st.client && st.client.trim();
  const text = (who ? who + ', here' : 'Here') + ' is your protocol' + (st.by && st.by.trim() ? ' from ' + st.by.trim() : '') + '. Open it to see your doses, the mixing and injection guide, and a tracker:';
  const phone = !!navigator.share && !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
  const send = url => navigator.share({ title: title + ' · optml', text, url }).then(() => setDone('sent'), e => { if (!e || e.name !== 'AbortError') setDone('tap'); });
  const make = auto => { setL(null); setDone(''); protocolLink(st).then(x => { setL(x); if (auto && phone) send(x.url); }); };
  useEffect(() => {
    make(true);
    const k = e => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', k);
    const prev = document.body.style.overflow; document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = prev; };
  }, []);
  const copy = () => { const ok = () => setDone('copied'), no = () => setDone('select'); try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(l.url).then(ok, no); else no(); } catch (e) { no(); } };
  const note = done === 'sent' ? 'Sent.' : done === 'copied' ? 'Link copied. Paste it into a message.' : '';
  return html`<div class="qa-back" onClick=${e => { if (e.target === e.currentTarget) onClose(); }}>
    <div class="qa wl" role="dialog" aria-modal="true" aria-label="Send as a web page" tabindex="-1">
      <div class="qa-head"><div class="grow"><h2>Send as a web page</h2><div class="psub">${title}</div></div>
        <button type="button" class="qa-x" aria-label="Close" onClick=${onClose}>×</button></div>
      ${!l ? html`<div class="wl-wait" role="status"><i class="wl-spin"></i>Making your link…</div>` : html`
        <div class="wl-card" aria-label="How the link looks in a chat"><img src="og-protocol.jpg" alt="" width="1200" height="630" /><div><b>Your protocol · optml</b><span>${l.url.replace(/^https?:\/\//, '').replace(/[/?#].*$/, '')}</span></div></div>
        ${done === 'select' ? html`<input class="input" readonly value=${l.url} onFocus=${e => e.target.select()} aria-label="The link" />` : html`<div class=${'sendmsg wl-url' + (l.short ? '' : ' long')}>${l.url}</div>`}
        ${l.short ? null : html`<p class="tiny muted">The short link couldn't be made just now, so this one is long. It opens the same page. <button type="button" class="linkbtn" onClick=${() => make(false)}>Try again</button></p>`}
        ${note ? html`<div class="onote ok" role="status"><span class="tkc"><${Tick} /></span><span>${note}</span></div>` : null}
        ${done === 'select' ? html`<p class="tiny muted">Press and hold the link above to copy it.</p>` : null}
        <div class="wl-btns">${phone ? html`<button type="button" class="btn" onClick=${() => send(l.url)}><${Icon} name="share" size=${16} /> Send link</button>` : null}
          <button type="button" class=${'btn' + (phone ? ' outline' : '')} onClick=${copy}><${Icon} name="link" size=${16} /> Copy link</button></div>
        <p class="tiny muted">It opens as a web page with the doses, the mixing and injection guide and a tracker. Anyone with the link can open it. <button type="button" class="linkbtn" onClick=${() => { saveWebFile(st, flash); onClose(); }}>Save it as a file</button></p>`}
    </div>
  </div>`;
}

// The page behind a sent link: /protocol/<id> (or /protocol#plan=… when the plan rides in the link).
function openProtocolPage() {
  const app = document.getElementById('app');
  const home = siteRoot();
  const page = body => render(html`<main class="ppage"><a class="ppage-mark" href=${home} aria-label="optml"><img src="assets/brand/optml-wordmark-dark.svg" alt="optml" width="112" height="33" /></a>${body}</main>`, app);
  const fail = (head, body, retry) => page(html`<h1>${head}</h1><p>${body}</p>
    <div class="row g8 wrapx">${retry ? html`<button type="button" class="btn" onClick=${() => location.reload()}>Try again</button>` : null}<a class=${'btn' + (retry ? ' outline' : '')} href=${home}>Go to optml</a></div>`);
  const hashKey = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(36); };
  const open = (payload, key) => {
    let st = null, items = [];
    try { st = Object.assign(defaultState(), stateFromPayload(payload)); cleanState(st); items = planItems(st); } catch (e) { items = []; }
    if (!items.length) return fail("This protocol can't be opened", 'The link is incomplete or out of date. Ask whoever sent it for a new one.');
    const go = () => { const out = buildWebDoc(st, items, { id: key, home, link: planLink(st, home) }); document.open(); document.write(out.html); document.close(); };
    warmWebAssets().then(go, go);
  };
  const seg = PROTOCOL_RE.exec(location.pathname), q = /[?&]id=([a-z0-9]{8,20})(?:&|$)/i.exec(location.search);
  const id = String((seg && seg[1]) || (q && q[1]) || '').toLowerCase();
  const h = (location.hash || '').replace(/^#/, '');
  let inline = h.startsWith('plan=') ? h.slice(5) : '';
  // Tapping a link inside the guide (#tracker) replaces the hash, so keep the plan it arrived with for a reload.
  try { if (inline) sessionStorage.setItem('optml-doc-plan', inline); else if (!id) inline = sessionStorage.getItem('optml-doc-plan') || ''; } catch (e) {}
  if (inline && !id) { let p = null; try { p = decodePlan(inline); } catch (e) {} return p ? open(p, 'i' + hashKey(inline)) : fail("This protocol can't be opened", 'The link is incomplete. Ask whoever sent it to send it again.'); }
  if (!id) return fail('There is no protocol at this address', 'Open the link you were sent again, or ask for a new one.');
  let cached = null; try { cached = JSON.parse(localStorage.getItem('optml-doc-' + id) || 'null'); } catch (e) {}
  if (cached) {
    // The copy kept on this phone opens at once, offline too. A link can be updated after it was sent, so the latest
    // copy is fetched behind it and shown when it differs.
    open(cached, 'p' + id);
    posRpc('get_shared_protocol', { p_id: id }, 12000).then(p => {
      if (!p || JSON.stringify(p) === JSON.stringify(cached)) return;
      try { localStorage.setItem('optml-doc-' + id, JSON.stringify(p)); } catch (e) {}
      open(p, 'p' + id);
    }, () => {});
    return;
  }
  page(html`<div class="wl-wait" role="status"><i class="wl-spin"></i>Opening your protocol…</div>`);
  posRpc('get_shared_protocol', { p_id: id }, 12000).then(p => {
    if (!p) return fail("This protocol link isn't working", 'It may have lost its last few characters when it was copied. Ask whoever sent it to send it again.');
    try { localStorage.setItem('optml-doc-' + id, JSON.stringify(p)); } catch (e) {}
    open(p, 'p' + id);
  }, () => fail("Your protocol didn't load", 'Check your connection, then try again.', true));
}

// Plan state for a hand-picked set of listed protocols (product page, All protocols), leaving My plan alone.
function stForPicks(st, picks) {
  return Object.assign({}, st, { order: picks.map(x => x[0]), customs: {}, own: {}, mode: {}, notes: '', inotes: {}, prices: {}, method: {}, mix: {}, start: '', sizeIdx: Object.assign({}, st.sizeIdx, picks.reduce((a, x) => { a[x[0]] = x[1]; return a; }, {})) });
}
