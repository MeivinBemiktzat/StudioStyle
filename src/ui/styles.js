// The panel wears the active theme, so its own surface is part of the preview.
export const CSS_TEXT = `
:host{all:initial}
*{box-sizing:border-box;margin:0}
[hidden]{display:none!important}
.root{--r:12px;position:fixed;inset:0;pointer-events:none;z-index:2147483600;font:400 15px/1.6 Heebo,"Segoe UI",Arial,sans-serif;color:var(--text);-webkit-font-smoothing:antialiased}
.root[dir=ltr]{font-family:Inter,"Segoe UI",Arial,sans-serif;font-size:14px;line-height:1.5}
.root>*{pointer-events:auto}
button,input,select,textarea{font:inherit;color:inherit}
button{cursor:pointer;background:none;border:0;padding:0}
button:disabled{opacity:.4;cursor:default}
:focus-visible{outline:2px solid var(--accent);outline-offset:2px}main:focus-visible{outline:none}
[dir=rtl] .flip{transform:scaleX(-1)}
.ltr{direction:ltr;unicode-bidi:isolate}

.tab{position:fixed;width:30px;height:54px;display:grid;place-items:center;background:var(--surface);border:1px solid var(--border);box-shadow:0 4px 18px rgba(0,0,0,.16);touch-action:none;transition:width .15s}
.tab:hover{width:38px}
.tab[data-side=right]{right:0;border-right:0;border-radius:14px 0 0 14px}
.tab[data-side=left]{left:0;border-left:0;border-radius:0 14px 14px 0}

.panel{position:fixed;top:12px;bottom:12px;width:min(500px,calc(100vw - 24px));display:grid;grid-template:auto auto 1fr auto/104px 1fr;background:var(--bg);border:1px solid var(--border);border-radius:20px;box-shadow:0 24px 70px rgba(0,0,0,.28);overflow:hidden}
.panel[data-side=right]{right:12px}.panel[data-side=left]{left:12px}
header{grid-column:1/-1;display:flex;align-items:center;gap:10px;padding:14px 16px 12px}
header h2{font-size:18px;font-weight:700;line-height:1.25}
header p{font-size:13px;color:var(--muted);line-height:1.35}
header .who{flex:1;min-width:0}
.ib{width:36px;height:36px;display:inline-grid;place-items:center;border-radius:10px;color:var(--muted);flex:none}
.ib:hover:not(:disabled){background:var(--hover);color:var(--text)}
.bar{grid-column:1/-1;display:flex;gap:8px;padding:0 16px 12px;border-bottom:1px solid var(--border)}
.field{position:relative;flex:1;min-width:0}
.field svg{position:absolute;inset-inline-start:10px;top:9px;color:var(--muted);pointer-events:none}
.input,select{width:100%;height:38px;background:var(--surface);border:1px solid var(--border-strong);border-radius:10px;padding-inline:12px}
.field .input{padding-inline-start:36px}
.input::placeholder{color:var(--muted);opacity:1}
select{appearance:none;padding-inline-end:32px;background-image:linear-gradient(45deg,transparent 50%,var(--muted) 50%),linear-gradient(-45deg,transparent 50%,var(--muted) 50%);background-size:6px 6px;background-repeat:no-repeat;background-position:right 17px center,right 12px center;text-overflow:ellipsis}
[dir=rtl] select{background-position:left 12px center,left 17px center}
option{background:var(--surface);color:var(--text)}
nav{overflow-y:auto;padding:8px;background:var(--sidebar);border-inline-end:1px solid var(--border);scrollbar-width:thin}
nav button{width:100%;display:grid;justify-items:center;gap:3px;padding:9px 4px 8px;border-radius:12px;font-size:13px;line-height:1.25;color:var(--muted);text-align:center}
nav button:hover{background:var(--hover);color:var(--text)}
nav button[aria-selected=true]{background:var(--active);color:var(--text);font-weight:600}
nav button[aria-selected=true] svg{color:var(--link)}
main{overflow-y:auto;padding:16px;scrollbar-width:thin;scrollbar-color:var(--border-strong) transparent;outline:none}
footer{grid-column:1/-1;display:flex;align-items:center;gap:12px;padding:9px 16px;border-top:1px solid var(--border);font-size:13px;color:var(--muted)}
footer span{flex:1}
.lang{display:flex;border:1px solid var(--border-strong);border-radius:9px;overflow:hidden}
.lang button{padding:3px 11px;font-size:13px;color:var(--muted)}
.lang button[aria-pressed=true]{background:var(--accent);color:var(--on-accent)}

.head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px;min-height:34px}
h3{font-size:19px;font-weight:700;line-height:1.3}
h4{font-size:15px;font-weight:600;margin:24px 0 4px}
h4:first-child{margin-top:0}
.note{font-size:13.5px;color:var(--muted);line-height:1.5;max-width:46ch}
h4+.note{margin-bottom:10px}
.link{color:var(--link);font-size:13.5px;padding:4px 0;text-decoration:none}
.link:hover{text-decoration:underline}
.row{padding:13px 0;border-bottom:1px solid var(--border)}
.row:last-child{border-bottom:0}
.top{display:flex;align-items:center;gap:8px;min-height:28px}
.top label,.top .lbl{font-weight:500;flex:1}
.top output{color:var(--muted);font-size:13.5px;font-variant-numeric:tabular-nums}
.row .note{margin-top:4px}
.clr{width:28px;height:28px;border-radius:8px}
.row>.seg,.row>select,.row>.slide{margin-top:8px}
.seg{display:flex;flex-wrap:wrap;gap:6px}
.chip{min-height:34px;padding:5px 13px;border:1px solid var(--border-strong);border-radius:10px;background:var(--surface);line-height:1.4;font-size:14px}
.chip:hover{background:var(--hover)}
.chip[aria-checked=true],.chip[aria-pressed=true]{background:var(--accent);border-color:var(--accent);color:var(--on-accent);font-weight:500}
.slide{display:flex;align-items:center;gap:12px}
.slide input[type=range]{flex:1;min-width:0;height:24px;accent-color:var(--accent);cursor:pointer}
.num{width:74px;height:34px;text-align:center;direction:ltr;background:var(--surface);border:1px solid var(--border-strong);border-radius:9px;font-variant-numeric:tabular-nums}
.sw{position:relative;width:44px;height:26px;flex:none;border-radius:99px;background:var(--border-strong);transition:background .15s}
.sw::after{content:"";position:absolute;top:3px;inset-inline-start:3px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.35);transition:inset-inline-start .15s}
.sw[aria-checked=true]{background:var(--accent)}
.sw[aria-checked=true]::after{inset-inline-start:21px}
.line{display:flex;align-items:center;gap:12px;padding:8px 0;min-height:44px}
.line .lbl{flex:1;min-width:0}
.line+.line{border-top:1px solid var(--border)}

.presets{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.preset{display:grid;grid-template-columns:auto 1fr;gap:2px 10px;align-items:center;text-align:start;padding:11px 12px;border:1px solid var(--border);border-radius:12px;background:var(--surface)}
.preset:hover{border-color:var(--accent)}
.preset b{font-weight:600}.preset small{grid-column:2;font-size:13px;color:var(--muted);line-height:1.35}
.preset i{grid-row:1/3;width:26px;height:38px;border-radius:7px;border:1px solid var(--border)}
.themes{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.theme{text-align:start;border-radius:12px}
.theme .art{height:66px;border-radius:11px;border:1px solid var(--border);display:grid;grid-template-columns:22% 1fr;overflow:hidden;position:relative}
.theme .art>i{display:block}
.theme .art div{padding:9px 8px;display:grid;gap:6px;align-content:start}
.theme .art div i{height:9px;border-radius:5px}
.theme span{display:block;padding:5px 2px 0;font-size:14px;line-height:1.3}
.theme[aria-checked=true] .art{outline:2.5px solid var(--accent);outline-offset:2px}
.theme[aria-checked=true] span{font-weight:600}
.grow{display:flex;flex-wrap:wrap;align-items:center;gap:8px}.grow input[type=color]{width:46px;height:38px;padding:0;border:1px solid var(--border-strong);border-radius:11px;background:none;cursor:pointer}.grow input::-webkit-color-swatch-wrapper{padding:4px}.grow input::-webkit-color-swatch{border:0;border-radius:7px}
.sd{width:28px;height:28px;border-radius:50%;border:2px solid var(--surface);box-shadow:0 0 0 1px var(--border-strong)}.sd[aria-pressed=true]{box-shadow:0 0 0 2px var(--accent)}.grow .btn{margin-inline-start:auto}
.stack{display:grid;gap:8px;margin-bottom:10px}.stack .btn{justify-content:flex-start}
.fonts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}
.font{padding:9px 12px;border:1px solid var(--border-strong);border-radius:11px;background:var(--surface);text-align:start;line-height:1.35}
.font b{display:block;font-weight:400;font-size:18px}
.font small{color:var(--muted);font:400 12.5px/1.4 Inter,"Segoe UI",Arial,sans-serif;display:block}
.font[aria-checked=true]{border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent)}

.color{display:flex;align-items:center;gap:10px;padding:8px 0;min-height:50px}
.color+.color{border-top:1px solid var(--border)}
.color .lbl{flex:1}
.color input[type=color]{width:38px;height:34px;padding:0;border:1px solid var(--border-strong);border-radius:9px;background:none;cursor:pointer}
.color input[type=color]::-webkit-color-swatch-wrapper{padding:3px}
.color input[type=color]::-webkit-color-swatch{border:0;border-radius:6px}
.color .num{width:92px;font-family:ui-monospace,Consolas,monospace;font-size:13px}
.warn{background:color-mix(in srgb,#e0a100 16%,var(--surface));border:1px solid color-mix(in srgb,#e0a100 45%,var(--surface));border-radius:11px;padding:10px 13px;font-size:14px;margin-bottom:12px}
.warn .link{display:block}
textarea.css{width:100%;min-height:150px;margin-top:8px;padding:11px;direction:ltr;text-align:left;font:13px/1.55 "JetBrains Mono",Consolas,monospace;background:var(--surface);border:1px solid var(--border-strong);border-radius:11px;resize:vertical}

.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:38px;padding:6px 14px;border:1px solid var(--border-strong);border-radius:11px;background:var(--surface);font-weight:500}
.btn:hover{background:var(--hover)}
.btn.main{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}
.btns{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.prof{display:flex;align-items:center;gap:4px;padding:6px;padding-inline-start:12px;border:1px solid var(--border);border-radius:12px;background:var(--surface);margin-bottom:8px}
.prof[data-on]{border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent)}
.prof .nm{flex:1;min-width:0;text-align:start;padding:6px 0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;unicode-bidi:plaintext;font-weight:500}
[dir=rtl] .prof .nm{text-align:right}[dir=ltr] .prof .nm{text-align:left}
.prof small{font-size:12.5px;color:var(--link);font-weight:500;padding-inline:6px}
kbd{font:500 12.5px/1 Inter,"Segoe UI",Arial,sans-serif;direction:ltr;unicode-bidi:isolate;padding:6px 9px;border:1px solid var(--border-strong);border-bottom-width:2px;border-radius:7px;background:var(--surface)}
code{direction:ltr;unicode-bidi:isolate;font:12.5px/1.5 Consolas,monospace;overflow-wrap:anywhere}
.st{font-size:13.5px;color:var(--muted)}.st.ok{color:var(--link)}

.pv{border:1px solid var(--border);border-radius:14px;overflow:hidden;margin-bottom:18px;display:grid;grid-template-columns:88px 1fr;font-size:13px;max-height:250px}
.pv[data-nav=right] .pv-nav{order:2}
.pv-nav{padding:12px 8px;display:grid;gap:4px;align-content:start}
.pv-nav span{padding:3px 8px;border-radius:7px}
.pv-main{padding:12px;display:flex;flex-direction:column;overflow:hidden;min-width:0;position:relative}
.pv-main p{unicode-bidi:plaintext;text-align:start}
.pv pre{direction:ltr;text-align:left;overflow:hidden;white-space:pre;margin-top:6px}
.pv-in{margin-top:auto}

.modal{position:absolute;inset:0;background:color-mix(in srgb,var(--bg) 70%,transparent);backdrop-filter:blur(3px);display:grid;place-items:center;padding:24px;z-index:5}
.card{background:var(--surface);border:1px solid var(--border-strong);border-radius:18px;box-shadow:0 20px 60px rgba(0,0,0,.3);padding:22px;width:100%;max-width:380px}
.card h3{margin-bottom:8px}.card .input{margin-top:10px}
.choice{display:block;width:100%;text-align:start;padding:13px 15px;border:1px solid var(--border-strong);border-radius:13px;margin-top:10px}
.choice:hover{border-color:var(--accent);background:var(--hover)}
.choice b{display:block;font-weight:600}.choice small{font-size:13.5px;color:var(--muted)}
.choice.main{border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent)}
.toast{position:fixed;bottom:28px;left:50%;transform:translateX(-50%);background:#22222e;color:#fff;border-radius:12px;padding:10px 18px;box-shadow:0 10px 34px rgba(0,0,0,.35);display:flex;gap:14px;align-items:center;max-width:92vw}
.toast button{color:#b9b4ff;font-weight:600}
@media(max-width:620px){
  .panel{inset:auto 0 0 0!important;top:12vh!important;width:100%;border-radius:20px 20px 0 0;grid-template:auto auto auto 1fr auto/1fr}
  nav{display:flex;gap:4px;overflow-x:auto;border-inline-end:0;border-bottom:1px solid var(--border);padding:6px 10px}
  nav button{width:auto;min-width:76px;flex:none}
  .bar{border-bottom:0}.pv{grid-template-columns:70px 1fr}
}
@media(max-width:400px){.themes{grid-template-columns:1fr 1fr}.presets{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
`;

export const themeVars = (p) => ({ '--bg': p.bg, '--sidebar': p.sidebar, '--surface': p.surface, '--text': p.text, '--muted': p.muted, '--border': p.border, '--border-strong': p.borderStrong, '--accent': p.accent, '--on-accent': p.onAccent, '--hover': p.hover, '--active': p.active, '--link': p.link });
