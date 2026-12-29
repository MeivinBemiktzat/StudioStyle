import { paletteFor, SYNTAX } from './themes.js';
import { textStack, codeStack } from './fonts.js';
import { SITE, TOKEN_HOSTS, HIDEABLE } from './site.js';
import { alpha, mix, readable } from './color.js';
import { goodUrl } from './schema.js';

// What a reader takes in at once; paragraphs inside list items and quotes belong to their parent.
const READ = `${SITE.cmark} :is(p,h1,h2,h3,h4,h5,h6,li,blockquote,table,${SITE.code}):not(:is(li,blockquote,table,${SITE.code}) *)`;
export const ROOT = ':root[data-studiostyle]';
const imp = (o) => Object.entries(o).filter(([, v]) => v != null).map(([k, v]) => `${k}:${v}!important`).join(';');
const rule = (sel, o) => { const b = typeof o === 'string' ? o : imp(o); return b ? `${sel}{${b}}\n` : ''; };
const under = (list, prefix = ROOT) => list.split(',').map((s) => `${prefix} ${s.trim()}`).join(',');

const SHADOWS = {
  none: ['none', 'none', 'none'],
  soft: ['0 1px 2px rgba(0,0,0,.05)', '0 2px 10px rgba(0,0,0,.07)', '0 10px 30px rgba(0,0,0,.12)'],
  medium: ['0 1px 3px rgba(0,0,0,.12)', '0 4px 16px rgba(0,0,0,.13)', '0 14px 40px rgba(0,0,0,.2)'],
  strong: ['0 2px 5px rgba(0,0,0,.2)', '0 8px 26px rgba(0,0,0,.24)', '0 20px 56px rgba(0,0,0,.34)'],
};
const DENSITY = { compact: [28, 4, 0.6], cozy: [34, 8, 1.1], roomy: [40, 12, 1.6] };

function tokens(p) {
  return {
    '--v4-bg-stage': p.bg, '--v4-bg-elevated': p.surface, '--v4-bg-subtle': p.raised, '--v4-bg-subtle-strong': p.raisedHigh,
    '--v4-bg-control': p.raised, '--v4-bg-hover': p.hover, '--v4-bg-active': p.active, '--v4-bg-sidebar': p.sidebar,
    '--v4-button-container-cta': p.accent, '--v4-button-container-cta-hover': p.accentHover,
    '--v4-text-primary': p.text, '--v4-text-secondary': p.muted, '--v4-text-disabled': p.disabled, '--v4-text-link': p.link,
    '--v4-icon-primary': p.text, '--v4-icon-secondary': p.muted,
    '--v4-border-subtle': p.border, '--v4-border-strong': p.borderStrong, '--v4-border-active': p.accent, '--v4-border-card': p.border,
    '--v4-inline-code-bg': p.codeBg,
    '--v4-nav-surface-container': p.surface, '--v4-nav-surface-high': p.raised, '--v4-nav-surface-highest': p.raisedHigh,
    '--v4-nav-control-bg': p.surface, '--v4-nav-control-border': p.border,
    '--v4-composer-bg-primary': p.composerBg, '--v4-composer-text-secondary': readable(p.muted, p.composerBg, 4.5),
    '--v4-composer-panel-add-bg': mix(p.composerBg, p.text, 0.07), '--v4-composer-panel-add-hover': mix(p.composerBg, p.text, 0.13),
    '--v4-composer-send-bg': p.accent, '--v4-composer-send-bg-hover': p.accentHover, '--v4-composer-send-bg-active': p.accentHover, '--v4-composer-send-fg': p.onAccent,
    '--v4-composer-send-disabled-bg': mix(p.composerBg, p.text, 0.09), '--v4-composer-send-disabled-fg': p.disabled, '--v4-composer-focus-ring': p.accent,
    '--color-v3-surface': p.bg, '--color-v3-surface-left-nav': p.sidebar, '--color-v3-surface-left-nav-border': p.border,
    '--color-v3-overlay-background': alpha(p.bg, 0.72),
    '--color-v3-surface-container': p.surface, '--color-v3-surface-container-high': p.raised, '--color-v3-surface-container-highest': p.raisedHigh,
    '--color-v3-dialog-surface': p.surface,
    '--color-v3-button-container': p.surface, '--color-v3-button-container-high': p.raisedHigh, '--color-v3-button-container-highest': mix(p.surface, p.text, 0.18),
    '--color-v3-button-container-accent': p.accentSoft, '--color-v3-button-container-accent-hover': mix(p.surface, p.accent, 0.34),
    '--color-v3-text': p.text, '--color-v3-text-var': p.muted, '--color-v3-text-disable': p.disabled, '--color-v3-text-on-button': p.text, '--color-v3-text-link': p.link,
    '--color-v3-outline': p.borderStrong, '--color-v3-outline-var': p.border, '--color-v3-outline-active': p.accent, '--color-v3-outline-accent': p.accent,
    '--color-v3-hover': p.hover, '--color-nav-item-hover': p.hover, '--color-nav-item-active': p.active, '--color-v3-orchestrator-bubble': p.userBg,
    '--color-loading-background': p.raised, '--color-loading-background-contrast': p.raisedHigh, '--color-logo-lockup': p.text,
    '--mat-sys-primary': p.accent, '--mat-sys-on-primary': p.onAccent, '--mat-sys-background': p.bg, '--mat-sys-on-background': p.text,
    '--mat-sys-surface': p.surface, '--mat-sys-on-surface': p.text, '--mat-sys-on-surface-variant': p.muted,
    '--mat-sys-surface-container': p.surface, '--mat-sys-surface-container-high': p.raised, '--mat-sys-surface-container-highest': p.raisedHigh,
    '--mat-sys-outline': p.borderStrong, '--mat-sys-outline-variant': p.border,
    '--mat-app-background-color': p.bg, '--mat-app-text-color': p.text,
    '--mat-option-label-text-color': p.text, '--mat-menu-container-color': p.surface, '--mat-menu-item-label-text-color': p.text, '--mat-menu-item-icon-color': p.muted,
  };
}

function syntax(root, id, p) {
  const [kw, fn, str, num, com, type] = SYNTAX[id][p.mode].map((c, i) => readable(c, p.codeBg, i === 4 ? 4 : 4.5));
  const h = (names, c) => rule(names.map((n) => `${root} .hljs-${n}`).join(','), { color: c });
  return rule(`${root} .hljs`, { color: readable(p.text, p.codeBg, 7) })
    + h(['keyword', 'doctag', 'template-tag', 'selector-tag', 'deletion'], kw) + h(['title', 'section', 'name'], fn)
    + h(['string', 'regexp', 'addition'], str) + h(['number', 'literal', 'attr', 'attribute', 'meta', 'variable', 'operator', 'selector-attr', 'selector-class', 'selector-id'], num)
    + h(['comment', 'quote', 'code', 'formula'], com) + h(['built_in', 'symbol', 'type', 'bullet'], type);
}

/** Compile settings (with defaults filled in) to a stylesheet. Pure: no DOM access. */
export function buildCSS(s) {
  let css = '';
  const themed = s.theme !== 'none' || Object.keys(s.colors.light).length || Object.keys(s.colors.dark).length;
  const T = SITE.turn, B = SITE.turnBox;

  for (const mode of ['light', 'dark']) {
    const R = `${ROOT}[data-ss-mode="${mode}"]`;
    const p = paletteFor(s, mode);
    if (themed) {
      css += rule(TOKEN_HOSTS.map((h) => `${R} ${h}`).join(','), tokens(p));
      css += rule(`${R},${R} body`, { 'background-color': p.bg });
      css += rule(`${R} ${SITE.app}`, { background: p.bg });
      // In these styles the user's text sits directly on the page or card, not in a bubble.
      const flat = ['cards', 'lines', 'plain'].includes(s.msgStyle);
      css += rule(`${R} ${T}`, { '--ms-chat-user-bubble-bg': flat ? 'transparent' : p.userBg, '--ms-chat-user-link-color': p.link });
      css += rule(`${R} ${T} ${B}.user ms-prompt-chunk.text-chunk`, { color: flat && s.msgStyle !== 'cards' ? p.text : p.userText });
      css += rule(`${R} ${SITE.composer} textarea`, { color: p.composerText, 'caret-color': p.accent });
      css += rule(`${R} ${SITE.composer}`, { '--ms-composer-bg': p.composerBg });
      css += rule(`${R} ${SITE.code}`, { '--code-block-bg': p.codeBg });
      css += rule(`${R} ${SITE.code} :is(pre,code,.hljs)`, { 'background-color': 'transparent' });
      css += rule(`${R} ::selection`, { 'background-color': alpha(p.accent, 0.3) });
      css += rule(`${R} body`, { 'accent-color': p.accent });
    }
    if (s.syntax !== 'site') css += syntax(R, s.syntax, p);
    if (s.msgStyle === 'bubbles') css += rule(`${R} ${T} ${B}.model:not(.agent-environment) ${SITE.turnContent}`, { 'background-color': p.modelBg, color: p.modelText, border: `var(--ss-bw,1px) solid ${p.border}` });
    if (s.msgStyle === 'cards') css += rule(`${R} ${T} ${B}:not(.agent-environment)`, { 'background-color': p.modelBg, color: p.modelText, border: `var(--ss-bw,1px) solid ${p.border}` })
      + rule(`${R} ${T} ${B}.user`, { 'background-color': p.userBg, color: p.userText });
    if (s.msgStyle === 'lines') css += rule(`${R} ${T} ${B}:not(.agent-environment)`, { 'border-inline-start': `3px solid ${p.border}` }) + rule(`${R} ${T} ${B}.user`, { 'border-inline-start-color': p.accent });
    if (s.cFrame !== 'site') css += rule(`${R} ${SITE.composer} ${SITE.composerBox}`, { border: s.cFrame === 'none' ? 'none' : `${s.borderWidth ?? (s.cFrame === 'accent' ? 1.5 : 1)}px solid ${s.cFrame === 'accent' ? p.accent : p.borderStrong}`, ...(s.cFrame === 'none' ? { 'box-shadow': 'none' } : {}) }) + rule(`${R} ${SITE.composer} ${SITE.composerBox}::after`, { display: 'none' });
    if (s.headStyle !== 'site') css += rule(`${R} ${T} ${SITE.cmark} :is(h1,h2,h3)`, s.headStyle === 'accent' ? { color: p.link } : { 'border-bottom': `1px solid ${p.borderStrong}`, 'padding-bottom': '.25em' });
    if (s.tableStyle !== 'site') css += rule(`${R} ${T} ${SITE.cmark} table`, { 'border-collapse': 'collapse' }) + (s.tableStyle === 'zebra' ? rule(`${R} ${T} ${SITE.cmark} tr:nth-child(odd):not(.table-header):not(:first-child)`, { 'background-color': alpha(p.text, 0.055) }) : rule(`${R} ${T} ${SITE.cmark} :is(th,td)`, { border: `1px solid ${p.borderStrong}` }));
    css += backdrop(R, s, p);
    if (s.scrollbar === 'accent') css += rule(`${R} *`, { 'scrollbar-width': 'thin', 'scrollbar-color': `${mix(p.bg, p.accent, 0.6)} transparent` });
    if (s.glass) {
      const g = (c) => ({ 'background-color': alpha(c, 0.62), 'backdrop-filter': 'blur(18px) saturate(1.3)' });
      css += rule(`${R} ${SITE.nav} ${SITE.navContent}`, g(p.sidebar)) + rule(`${R} ${SITE.runSettings}`, { '--ms-run-settings-surface': alpha(p.bg, 0.55), ...g(p.bg) })
        + rule(`${R} ${SITE.composer} ${SITE.composerBox}`, g(p.composerBg)) + rule(`${R} ${SITE.runPanel} .panel-drawer,${R} ${SITE.nav}`, { background: 'transparent' });
    }
  }

  css += typography(s) + shape(s) + messages(s) + composer(s) + code(s) + layout(s) + direction(s);

  // Marks found text without touching the page's DOM.
  css += '::highlight(ss-find){background-color:Mark;color:MarkText}\n::highlight(ss-found){background-color:Highlight;color:HighlightText}\n';
  if (s.warmth || s.dim) {
    const w = (s.warmth || 0) / 100, d = 1 - (s.dim || 0) / 100;
    const ch = [1, 1 - 0.22 * w, 1 - 0.58 * w].map((x) => Math.round(255 * x * d));
    css += rule(`${ROOT}::after`, { content: '""', position: 'fixed', inset: '0', 'z-index': '2147483646', 'pointer-events': 'none', background: `rgb(${ch})`, 'mix-blend-mode': 'multiply' });
  }
  if (s.readFocus) css += `@media (hover:hover){${rule(`${ROOT} ${T} ${B}.model:has(${READ}:hover) ${READ}:not(:hover)`, { opacity: '.4' })}${rule(`${ROOT} ${T} ${B}.model ${READ}`, { transition: 'opacity .18s' })}}\n`;
  if (s.scrollbar === 'thin') css += rule(`${ROOT} *`, { 'scrollbar-width': 'thin' });
  if (s.scrollbar === 'hidden') css += rule(`${ROOT} *`, { 'scrollbar-width': 'none' });
  if (s.calm) css += rule(`${ROOT} *,${ROOT} *::before,${ROOT} *::after`, { 'animation-duration': '.01ms', 'animation-iteration-count': '1', 'transition-duration': '.01ms', 'scroll-behavior': 'auto' });

  const hidden = HIDEABLE.filter(([id]) => s.hide.includes(id)).map((h) => h[3]);
  // One rule per selector: a selector the browser rejects must not disable the others.
  for (const sel of hidden) css += rule(under(sel), { display: 'none' });
  for (const sel of s.customHide) css += rule(`${ROOT} :is(${sel})`, { display: 'none' });
  if (s.focus) css += rule(under(`${SITE.nav}, ${SITE.runPanel}, ${SITE.toolbar}, ms-global-banner, ms-hallucinations-disclaimer, ${SITE.main} ms-paid-api-key-callout`), { display: 'none' })
    + rule(`${ROOT} ${SITE.chat}`, { 'padding-top': '16px' });

  if (s.customCss) css += `\n/* custom */\n${s.customCss}\n`;
  return css;
}

function backdrop(R, s, p) {
  if (s.bgKind === 'none' || (s.bgKind === 'image' && !(s.bgImage && goodUrl(s.bgImage)))) return '';
  const k = (s.bgStrength ?? 40) / 100;
  const ink = (n) => alpha(p.accent, n * k);
  const bg = {
    aurora: { 'background-image': `radial-gradient(60vw 60vh at 12% 8%,${ink(0.5)},transparent 70%),radial-gradient(50vw 55vh at 92% 22%,${alpha(mix(p.accent, '#ff5fa2', 0.6), 0.4 * k)},transparent 70%),radial-gradient(60vw 50vh at 60% 105%,${alpha(mix(p.accent, '#19c9b0', 0.65), 0.4 * k)},transparent 70%)` },
    dots: { 'background-image': `radial-gradient(${ink(0.75)} 1.2px,transparent 1.3px)`, 'background-size': '22px 22px' },
    grid: { 'background-image': `linear-gradient(${ink(0.35)} 1px,transparent 1px),linear-gradient(90deg,${ink(0.35)} 1px,transparent 1px)`, 'background-size': '32px 32px' },
    gradient: { 'background-image': `linear-gradient(160deg,${ink(0.42)},transparent 45%,${alpha(mix(p.accent, p.mode === 'dark' ? '#19c9b0' : '#ffb35c', 0.6), 0.34 * k)})` },
    rings: { 'background-image': `repeating-radial-gradient(circle at 50% 120%,${ink(0.3)} 0 1.5px,transparent 1.5px 34px)` },
    paper: { 'background-image': `linear-gradient(transparent calc(100% - 1px),${ink(0.45)} 0)`, 'background-size': '100% 32px' },
    image: { 'background-image': `linear-gradient(${alpha(p.bg, 1 - k * 0.85)},${alpha(p.bg, 1 - k * 0.85)}),url("${s.bgImage}")`, 'background-size': 'cover', 'background-position': 'center' },
  }[s.bgKind];
  return rule(`${R} ${SITE.frame}`, { 'background-color': p.bg, ...bg })
    + rule(under(`${SITE.layout}, ${SITE.content}, .layout-main, ${SITE.main}`, R), { 'background-color': 'transparent' })
    + rule(under(`${SITE.header}::after, ${SITE.code} mat-expansion-panel-header.sticky::after`, R), { display: 'none' });
}

function typography(s) {
  let c = '';
  const lat = s.fontLat === 'match' ? 'none' : s.fontLat;
  const stack = s.fontLat === 'match' && s.fontHe === 'site' ? null : textStack(s.fontHe, lat);
  const code = 'pre, pre *, code, code *, kbd, samp, .inline-code, .hljs, .hljs *, .monaco-editor *, .katex, .katex *';
  if (stack) c += rule(`${ROOT} body,${ROOT} body *:not(:is(${SITE.icons}, [class*="material-symbols"], ${code}))`, { 'font-family': stack });
  if (s.uiScale) c += rule(`${ROOT} ${SITE.app},${ROOT} .cdk-overlay-container`, { zoom: s.uiScale / 100 });
  const md = under(SITE.markdown, `${ROOT} ${SITE.anyTurn}`);
  c += rule(md, { 'font-size': s.msgSize && `${s.msgSize}px`, 'line-height': s.msgLine ?? (s.msgSize ? 1.55 : null) });
  if (s.fontHead !== 'site') c += rule(`${ROOT} ${SITE.anyTurn} ${SITE.cmark} :is(h1,h2,h3,h4,h5,h6)${''},${ROOT} ${SITE.anyTurn} ${SITE.cmark} :is(h1,h2,h3,h4,h5,h6) *:not(:is(${code}))`, { 'font-family': textStack(s.fontHead, 'none') });
  if (s.paraGap != null) c += rule(`${ROOT} ${SITE.turn} ${SITE.cmark} :is(p,ul,ol,blockquote,table):not(:last-child)`, { 'margin-bottom': `${s.paraGap}px` });
  return c;
}

function shape(s) {
  let c = '';
  if (s.radius != null) {
    const r = s.radius, px = (n) => `${Math.round(n)}px`;
    c += rule(`${ROOT} body`, { '--mat-dialog-container-shape': px(r * 1.5), '--mat-menu-container-shape': px(r), '--mat-select-container-shape': px(r), '--mat-autocomplete-container-shape': px(r), '--docs-card-radius': px(r) });
    c += rule(`${ROOT} [ms-button]:not(.ms-button-borderless.ms-button-icon):not(.ms-button-as)`, { 'border-radius': px(r) });
    c += rule(`${ROOT} :is(.mat-mdc-menu-panel,.mat-mdc-select-panel,.cdk-overlay-pane .mat-mdc-dialog-surface,.system-instructions-card)`, { 'border-radius': px(r * 1.2) });
    if (s.codeRadius == null) c += codeRadius(r);
    if (s.cRadius == null) c += rule(`${ROOT} ${SITE.composer}`, { '--ms-composer-radius': px(r * 1.6), '--ms-composer-control-radius': px(r), '--ms-composer-send-radius': px(r) }) + rule(`${ROOT} ${SITE.composerBox}`, { 'border-radius': px(r * 1.6) });
  }
  if (s.borderWidth != null) {
    const w = `${s.borderWidth}px`;
    c += rule(`${ROOT}`, { '--ss-bw': w });
    c += rule(under(`${SITE.code} .container, [ms-button].ms-button-primary, [ms-button].ms-button-secondary:not(.ms-button-icon), .system-instructions-card, .mat-mdc-menu-panel`), { 'border-width': w, 'border-style': 'solid' });
  }
  if (s.shadow !== 'site') {
    const [a, b, d] = SHADOWS[s.shadow];
    c += rule(TOKEN_HOSTS.map((h) => `${ROOT} ${h}`).join(','), { '--v4-shadow-control': a, '--v4-shadow-card': b, '--v3-shadow-card': b, '--v3-shadow-card-hover': b, '--v3-shadow-xs': a, '--v3-shadow-sm': a, '--v3-shadow-md': b, '--v3-shadow-lg': d, '--v3-shadow-xl': d, '--v3-shadow-dropdown': d, '--v3-shadow-popover': d, '--v3-shadow-dialog': d, '--v4-composer-shadow-panel': b, '--v4-composer-shadow-panel-hover': b, '--ms-composer-shadow': b, '--ms-composer-shadow-hover': b });
  }
  if (s.density !== 'site') {
    const [h, pad, k] = DENSITY[s.density];
    c += rule(under(`${SITE.nav} [ms-button], ${SITE.runSettings} [ms-button]:not(.ms-button-small)`), { '--ms-button-height-override': `${h}px`, 'min-height': `${h}px` });
    c += rule(under(`${SITE.runSettings} .settings-item`), { 'margin-block': `${pad}px` });
    c += rule(under('.mat-mdc-menu-item, mat-option'), { 'min-height': `${h + 4}px` });
  }
  return c;
}
const codeRadius = (r) => rule(under(`${SITE.code} .container, ${SITE.code} mat-expansion-panel, ${SITE.code} mat-expansion-panel-header`), { 'border-radius': `${r}px` });
const gap = (n) => rule(`${ROOT} ${SITE.chat}`, { '--ms-chat-exchange-gap': `${n}px`, '--ms-chat-reply-gap': `${n}px`, '--ms-chat-block-gap': `${n}px` });

/** A physical side as a flex keyword, which depends on the interface direction. */
const flexSide = (s, side) => ((side === 'right') === (s.siteDir === 'rtl') ? 'flex-start' : 'flex-end');

const cssString = (v) => `"${v.replace(/["\\<>\n\r\f]/g, (x) => `\\${x.codePointAt(0).toString(16)} `)}"`;

function messages(s) {
  const T = `${ROOT} ${SITE.turn}`, B = SITE.turnBox;
  let c = '';
  const r = s.msgRadius ?? s.radius, pad = s.msgPad;
  if (s.chatWidth) c += rule(under(`${SITE.editor}, ${SITE.chat}, ${SITE.composer}`), { '--ms-chat-column-max-width': `${s.chatWidth}px`, '--ms-chat-session-content-max-width': `${s.chatWidth}px` });
  // Filled bubbles and cards need air between them that the site's flat layout does not.
  const boxed = ['bubbles', 'cards'].includes(s.msgStyle), k = DENSITY[s.density]?.[2];
  if (s.msgGap != null || boxed || k) c += gap(s.msgGap ?? Math.round((boxed ? 16 : 10) * (k ?? 1)));
  if (s.msgStyle === 'bubbles') {
    c += rule(T, { '--ms-chat-user-bubble-align': flexSide(s, 'right'), '--ms-chat-user-bubble-width': 'fit-content', '--ms-chat-user-bubble-max-width': '85%', '--ms-chat-user-text-min-width': '0px', '--ms-chat-user-bubble-inset': '0px', '--ms-chat-user-bubble-radius': `${r ?? 18}px`, '--ms-chat-user-bubble-padding': `${pad ?? 10}px ${(pad ?? 10) + 6}px` });
    c += rule(`${T} ${B}.model:not(.agent-environment) ${SITE.turnContent}`, { 'border-radius': `${r ?? 18}px`, padding: `${pad ?? 14}px ${(pad ?? 14) + 4}px`, 'box-sizing': 'border-box' });
  } else if (s.msgStyle === 'cards') {
    c += rule(`${T} ${B}:not(.agent-environment)`, { 'border-radius': `${r ?? 14}px`, padding: `${pad ?? 16}px ${(pad ?? 16) + 4}px` });
    c += rule(T, { '--ms-chat-user-bubble-bg': 'transparent', '--ms-chat-user-bubble-padding': '0', '--ms-chat-user-bubble-width': '100%', '--ms-chat-user-bubble-max-width': '100%', '--ms-chat-user-bubble-inset': '0px', '--ms-chat-user-bubble-align': 'stretch' });
  } else if (s.msgStyle === 'lines' || s.msgStyle === 'plain') {
    c += rule(T, { '--ms-chat-user-bubble-bg': 'transparent', '--ms-chat-user-bubble-padding': '0', '--ms-chat-user-bubble-width': '100%', '--ms-chat-user-bubble-max-width': '100%', '--ms-chat-user-bubble-inset': '0px', '--ms-chat-user-bubble-align': 'stretch' });
    if (s.msgStyle === 'lines') c += rule(`${T} ${B}:not(.agent-environment)`, { 'border-radius': '0', 'padding-inline': `${pad ?? 16}px` });
    else if (pad != null) c += rule(`${T} ${B}:not(.agent-environment)`, { 'padding-inline': `${pad}px` });
  } else {
    c += rule(T, { '--ms-chat-user-bubble-radius': s.msgRadius != null ? `${r}px` : null, '--ms-chat-user-bubble-padding': pad != null ? `${pad}px ${pad + 6}px` : null });
  }
  if (s.userAlign !== 'site') {
    const full = s.userAlign === 'full';
    c += rule(T, { '--ms-chat-user-bubble-align': full ? 'stretch' : flexSide(s, s.userAlign), '--ms-chat-user-bubble-inset': '0px', '--ms-chat-user-bubble-width': full ? '100%' : 'fit-content', '--ms-chat-user-bubble-max-width': full ? '100%' : '85%', '--ms-chat-user-text-min-width': '0px' });
  } else if (s.siteDir === 'rtl' && s.msgStyle === 'site') {
    // The site aligns my messages with flex-end, which becomes the left edge once the interface runs right to left.
    c += rule(T, { '--ms-chat-user-bubble-align': 'flex-start', '--ms-chat-user-bubble-inset': '0px', '--ms-chat-user-bubble-max-width': '85%' });
  }
  if (s.userMax != null) c += rule(`${T} ${B}.user ms-prompt-chunk.text-chunk`, { 'max-height': `${s.userMax}px`, 'overflow-y': 'auto', 'scrollbar-width': 'thin' });
  for (const [who, name] of [['user', s.nameMe], ['model', s.nameModel]]) if (name) {
    const L = `${T} ${B}.${who} .author-label`;
    c += rule(L, { 'font-size': '0', opacity: '1' }) + rule(`${L} > .timestamp`, { 'font-size': '11px' }) + rule(`${L}::before`, { content: cssString(name), 'font-size': '12px', 'font-weight': '600', 'unicode-bidi': 'isolate' });
  }
  // The live and Build conversations have markup of their own, with the same trap.
  if (s.userAlign !== 'site' || s.siteDir === 'rtl') {
    const full = s.userAlign === 'full', right = s.userAlign !== 'left', side = full ? 'stretch' : flexSide(s, right ? 'right' : 'left');
    c += rule(`${ROOT} ms-bidi-turn .turn.user`, { 'justify-content': full ? 'stretch' : side }) + rule(`${ROOT} ms-bidi-turn .turn.user .content`, { 'align-items': side, ...(full ? { 'max-width': '100%', width: '100%' } : {}) });
    c += rule(`${ROOT} ms-console-turn .bubble.user`, { 'align-self': side, 'margin-left': right && !full ? 'auto' : '0', 'margin-right': right || full ? '0' : 'auto', ...(full ? { 'max-width': '100%', width: '100%' } : {}) });
  }
  return c;
}

function composer(s) {
  const C = `${ROOT} ${SITE.composer}`;
  const w = s.cWidth ?? s.chatWidth;
  let c = rule(C, {
    '--ms-composer-radius': s.cRadius != null ? `${s.cRadius}px` : null, '--ms-composer-padding': s.cPad != null ? `${s.cPad}px` : null,
    '--ms-composer-input-font-size': s.cSize ? `${s.cSize}px` : null, '--ms-composer-input-line-height': s.cSize ? `${Math.round(s.cSize * 1.5)}px` : null,
    'max-width': w ? `${w}px` : null, '--ms-chat-column-max-width': w ? `${w}px` : null,
  });
  c += rule(`${C} ${SITE.composerBox}`, { 'border-radius': s.cRadius != null ? `${s.cRadius}px` : null, padding: s.cPad != null ? `${s.cPad}px` : null });
  c += rule(`${C} textarea`, { 'font-size': s.cSize ? `${s.cSize}px` : null, 'line-height': s.cSize ? '1.5' : null });
  c += rule(`${C} .text-wrapper`, { 'min-height': s.cMin ? `${s.cMin}px` : null });
  return c;
}

function code(s) {
  const C = `${ROOT} ${SITE.code}`;
  let c = '';
  const stack = codeStack(s.fontCode);
  if (stack) c += rule(`${ROOT} :is(pre,code,kbd,samp,.inline-code,.hljs),${ROOT} :is(pre,code,.hljs) *:not(${SITE.icons})`, { 'font-family': stack });
  c += rule(`${C} :is(pre,code)`, { 'font-size': s.codeSize ? `${s.codeSize}px` : null, 'line-height': s.codeLine ?? null });
  if (s.codeRadius != null) c += codeRadius(s.codeRadius);
  if (s.codeMax) c += rule(`${C} pre`, { 'max-height': `${s.codeMax}px`, 'overflow-y': 'auto' });
  if (s.codeWrap === 'wrap') c += rule(`${C} :is(pre,code)`, { 'white-space': 'pre-wrap', 'overflow-wrap': 'anywhere' });
  if (s.codeWrap === 'scroll') c += rule(`${C} :is(pre,code)`, { 'white-space': 'pre' }) + rule(`${C} pre`, { 'overflow-x': 'auto' });
  return c;
}

function layout(s) {
  const rtl = s.siteDir === 'rtl';
  let wide = '';
  // The bar comes first in the DOM, the run panel last. "Natural" sides flip with the interface direction.
  const order = (side, natural, moved) => (side === 'site' || side === natural ? null : moved);
  const nav = order(s.navSide, rtl ? 'right' : 'left', 9);
  const run = order(s.runSide, rtl ? 'left' : 'right', -1);
  if (nav != null) wide += rule(`${ROOT} ${SITE.nav}`, { order: nav });
  if (run != null) wide += rule(`${ROOT} ${SITE.runPanel}`, { order: run });
  // The site draws each border and button for the natural side (mirror.js has already turned them round for RTL).
  const line = '1px solid var(--color-v3-outline-var)';
  const edge = (right) => ({ 'border-right': right ? 'none' : line, 'border-left': right ? line : 'none' });
  if (nav != null) { const right = s.navSide === 'right'; wide += rule(`${ROOT} ${SITE.nav} ${SITE.navContent}`, edge(right)) + rule(`${ROOT} ${SITE.nav} ${SITE.navToggle}`, right ? { left: 'auto', right: '20px' } : { left: '20px', right: 'auto' }) + rule(`${ROOT} ${SITE.layout}:has(${SITE.navContent}.collapsed) ${SITE.header}`, { 'padding-left': '20px', 'padding-right': '20px' }); }
  if (run != null) wide += rule(`${ROOT} ${SITE.runSettings}`, edge(s.runSide === 'right'));
  if (s.navWidth) wide += rule(`${ROOT} ${SITE.nav} ${SITE.navContent}.expanded`, { width: `${s.navWidth}px` });
  if (s.runWidth) wide += rule(`${ROOT} ${SITE.runPanel}:not(:has(.is-model-selection)) .content-container`, { width: `${s.runWidth}px` })
    + rule(`${ROOT} ${SITE.runSettings}:not(.is-model-selection)`, { width: '100%' }) + rule(`${ROOT} ${SITE.runSettings}:not(.is-model-selection) .settings-items-wrapper`, { width: '100%' });
  let c = wide ? `@media (min-width:961px){${wide}}\n` : '';
  if (s.navSize) c += rule(`${ROOT} ${SITE.nav} [ms-button],${ROOT} ${SITE.nav} [ms-button] span:not(${SITE.icons})`, { 'font-size': `${s.navSize}px` });
  return c;
}

function direction(s) {
  let c = '';
  // Code and formulas always read left to right, whatever surrounds them.
  c += rule(under('pre, code, kbd, samp, .katex, .inline-code, ms-code-block'), { direction: 'ltr', 'unicode-bidi': 'isolate' }) + rule(under('pre, ms-code-block'), { 'text-align': 'left' });
  if (s.msgDir !== 'site') {
    const M = `${ROOT} ${SITE.anyTurn}`;
    c += rule(`${M} [dir]`, { 'text-align': 'start' });
    c += rule(`${M} [dir="rtl"]`, { direction: 'rtl', 'letter-spacing': '0' }) + rule(`${M} [dir="ltr"]`, { direction: 'ltr' });
    c += rule(`${M} ${SITE.cmark} :is(ul,ol)`, { 'padding-left': '0', 'padding-right': '0', 'padding-inline-start': '26px' });
    c += rule(`${M} ${SITE.cmark} :is(td,th)`, { 'text-align': 'start' });
    c += rule(`${M} blockquote[dir="rtl"]`, { 'border-left': 'none', 'border-right': '3px solid var(--color-v3-outline)', 'padding-left': '0', 'padding-right': '16px' });
    c += rule(`${M} a`, { 'unicode-bidi': 'isolate' });
  }
  if (s.inputDir !== 'site') c += rule(`${ROOT} textarea[data-ss-dir="rtl"]`, { direction: 'rtl', 'text-align': 'right' }) + rule(`${ROOT} textarea[data-ss-dir="ltr"]`, { direction: 'ltr', 'text-align': 'left' });
  if (s.siteDir === 'rtl') {
    // `direction` instead of the dir attribute: Angular reads dir at startup and would invert its sliders.
    // Physical positions, margins and borders are turned round in mirror.js.
    c += rule(under(`app-root, .glue-cookie-notification-bar, ${SITE.app}, ${SITE.layout}, .cdk-overlay-pane > *`), { direction: 'rtl' });
    c += rule(under('ms-code-block'), { direction: 'rtl' }) + rule(under('[data-ss-ltr], pre, code, kbd, samp, .inline-code, .katex'), { direction: 'ltr' });
    // Documentation articles stay in English, so they read as English from heading to last line.
    c += rule(under('ms-docs-ast-node'), { direction: 'ltr', 'text-align': 'left' });
    // "1,204 tokens" keeps its word order in either language.
    c += rule(under('.token-container, .token-count-value, .v3-token-count-value, .turn-footer-token-pill, .model-run-time-pill'), { 'unicode-bidi': 'plaintext' });
    c += rule(under('mat-slider, .mat-mdc-slider, ms-slider input[type="range"], .mat-mdc-slide-toggle button, .mdc-switch, input[type="number"], input[type="url"], input[type="email"], .monaco-editor, audio, video'), { direction: 'ltr' });
    // Icons that point somewhere must point the other way. `scale` leaves the site's own rotations in place.
    c += rule(under('[data-ss-flip]'), { scale: '-1 1' });
  }
  return c;
}
