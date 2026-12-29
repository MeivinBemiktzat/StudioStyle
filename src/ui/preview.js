import { h } from './dom.js';
import { SYNTAX } from '../core/themes.js';
import { textStack, codeStack } from '../core/fonts.js';
import { readable, alpha } from '../core/color.js';

/** Miniature conversation. Useful when the page behind has no open chat to show the change on. */
export function preview(panel) {
  const s = panel.store.settings, t = panel.t;
  const p = panel.pal(panel.cat === 'colors' && panel.editMode ? panel.editMode : panel.engine.mode);
  const px = (n) => `${n}px`, k = 0.87;
  const font = textStack(s.fontHe, s.fontLat === 'match' ? 'none' : s.fontLat) || 'Inter, Arial, sans-serif';
  const mono = codeStack(s.fontCode) || 'Consolas, monospace';
  const syn = (SYNTAX[s.syntax] || SYNTAX.github)[p.mode].map((c) => readable(c, p.codeBg, 4.5));
  const size = px((s.msgSize ?? 15) * k), line = s.msgLine ?? 1.55;
  const bw = px(s.borderWidth ?? 1), pad = s.msgPad ?? 10, r = s.msgRadius ?? s.radius ?? 16;
  const style = s.msgStyle;
  const boxed = style === 'bubbles' || style === 'cards';
  const user = { padding: `${pad * 0.7}px ${pad}px`, borderRadius: px(r), background: p.userBg, color: p.userText, maxWidth: '88%', alignSelf: s.userAlign === 'full' || (style === 'cards' && s.userAlign === 'site') ? 'stretch' : (s.userAlign !== 'left') === panel.rtl ? 'flex-start' : 'flex-end' };
  const model = boxed ? { padding: `${pad * 0.8}px ${pad}px`, borderRadius: px(r), background: p.modelBg, color: p.modelText, border: `${bw} solid ${p.border}` } : {};
  if (style === 'lines') { Object.assign(user, { background: 'none', borderRadius: 0, borderInlineStart: `3px solid ${p.accent}`, alignSelf: 'stretch', color: p.text }); Object.assign(model, { paddingInlineStart: px(pad), borderInlineStart: `3px solid ${p.border}` }); }
  if (style === 'plain') Object.assign(user, { background: 'none', padding: 0, alignSelf: 'stretch', color: p.text, fontWeight: 600 });
  const shadow = { none: 'none', soft: '0 2px 10px rgba(0,0,0,.07)', medium: '0 4px 16px rgba(0,0,0,.15)', strong: '0 8px 26px rgba(0,0,0,.26)' }[s.shadow] || '0 1px 4px rgba(0,0,0,.06)';
  const dirOf = (m) => (m === 'rtl' || m === 'ltr' ? m : panel.rtl ? 'rtl' : 'ltr');
  const c = (i, x) => h('span', { style: { color: syn[i] } }, x);
  const bg = { dots: `radial-gradient(${alpha(p.accent, 0.4)} 1px,transparent 1.2px) 0 0/14px 14px`, grid: `linear-gradient(${alpha(p.accent, 0.16)} 1px,transparent 1px) 0 0/18px 18px,linear-gradient(90deg,${alpha(p.accent, 0.16)} 1px,transparent 1px) 0 0/18px 18px`, gradient: `linear-gradient(160deg,${alpha(p.accent, 0.32)},transparent 60%)`, rings: `repeating-radial-gradient(circle at 50% 120%,${alpha(p.accent, 0.22)} 0 1px,transparent 1px 16px)`, paper: `linear-gradient(transparent calc(100% - 1px),${alpha(p.accent, 0.25)} 0) 0 0/100% 18px`, aurora: `radial-gradient(circle at 10% 0,${alpha(p.accent, 0.4)},transparent 60%),radial-gradient(circle at 100% 100%,${alpha('#ff5fa2', 0.25)},transparent 55%)` }[s.bgKind];
  const rtlSite = s.siteDir === 'rtl';
  const navRight = s.navSide === 'right' || (s.navSide === 'site' && rtlSite);
  const lineStyle = { fontSize: size, lineHeight: line };
  return h('div', { class: 'pv', 'data-nav': navRight === panel.rtl ? 'start' : 'right', role: 'img', 'aria-label': t.preview, style: { background: p.bg, color: p.text, fontFamily: font } },
    h('div', { class: 'pv-nav', style: { background: p.sidebar, fontSize: px((s.navSize ?? 14) * k), color: p.muted } }, t.pvNav.map((n, i) => h('span', { style: i ? {} : { background: p.active, color: p.text, borderRadius: px(s.radius ?? 8) } }, n))),
    h('div', { class: 'pv-main', style: { background: bg ? `${bg},${p.bg}` : p.bg, gap: px(Math.max(6, (s.msgGap ?? 8) * 0.8)) } },
      h('p', { dir: dirOf(s.msgDir), style: { ...user, ...lineStyle } }, t.pvUser),
      h('div', { dir: dirOf(s.msgDir), style: model }, h('p', { style: { ...lineStyle, unicodeBidi: 'isolate' } }, t.pvModel),
        h('pre', { style: { background: p.codeBg, border: `${bw} solid ${p.border}`, borderRadius: px(s.codeRadius ?? s.radius ?? 10), padding: '7px 10px', font: `${(s.codeSize ?? 13) * k}px/${s.codeLine ?? 1.5} ${mono}` } }, c(0, 'def '), c(1, 'add'), '(a, b):\n    ', c(0, 'return '), 'a + b  ', c(4, `# ${t.pvComment}`))),
      h('div', { class: 'pv-in', style: { background: p.composerBg, color: p.muted, borderRadius: px((s.cRadius ?? 20) * 0.75), padding: `${(s.cPad ?? 10) * 0.8}px 12px`, fontSize: px((s.cSize ?? 14) * k), boxShadow: shadow, border: `${bw} solid ${s.cFrame === 'accent' ? p.accent : p.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' } }, t.pvInput, h('i', { style: { width: '20px', height: '20px', borderRadius: '50%', background: p.accent } }))));
}
