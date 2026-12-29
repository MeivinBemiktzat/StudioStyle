import { Store } from '../core/store.js';
import { chromeBackend } from './chrome-backend.js';
import { h, icon, logo } from '../ui/dom.js';
import { STR } from '../ui/strings.js';
import { CSS_TEXT, themeVars } from '../ui/styles.js';
import { palette, THEMES } from '../core/themes.js';
import { settingById } from '../core/schema.js';

const EXTRA = `body{margin:0;width:340px}.root{position:static;pointer-events:auto;background:var(--bg);padding:16px}.root header{padding:0 0 14px}
.sws{display:grid;grid-template-columns:repeat(7,1fr);gap:9px;margin:8px 0 4px}.dot{height:34px;border-radius:10px;border:1px solid var(--border-strong)}.dot[aria-checked=true]{outline:2.5px solid var(--accent);outline-offset:2px}
.btn.main{width:100%;margin-top:14px}.row{padding:11px 0}`;
document.head.append(h('style', {}, CSS_TEXT + EXTRA));

const store = await new Store(chromeBackend).load();
const dark = matchMedia('(prefers-color-scheme: dark)');

async function openPanel() {
  await store.flush();
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  try { if ((await chrome.tabs.sendMessage(tab.id, { type: 'studiostyle-open' }))?.ok) return window.close(); } catch { /* not an AI Studio tab */ }
  await chrome.tabs.create({ url: 'https://aistudio.google.com/prompts/new_chat' });
  window.close();
}

function render() {
  const s = store.settings, li = store.prefs.lang === 'he' ? 0 : 1, t = STR[store.prefs.lang];
  const mode = s.mode === 'light' || s.mode === 'dark' ? s.mode : dark.matches ? 'dark' : 'light';
  const p = palette(s.theme === 'none' ? 'studio' : s.theme, mode, s.colors[mode]);
  document.documentElement.lang = store.prefs.lang;
  document.title = t.title;
  const focus = document.activeElement?.dataset?.k;
  document.body.replaceChildren(h('div', { class: 'root', dir: li ? 'ltr' : 'rtl', style: { ...themeVars(p), colorScheme: mode } },
    h('header', {}, logo(34), h('div', { class: 'who' }, h('h2', {}, t.title), h('p', {}, store.prefs.enabled ? t.on : t.off)),
      h('button', { class: 'sw', role: 'switch', 'aria-checked': String(store.prefs.enabled), 'aria-label': t.enable, 'data-k': 'on', onclick: () => store.setPref('enabled', !store.prefs.enabled) })),
    h('div', { class: 'row' }, h('label', { for: 'pr' }, t.profiles), h('select', { id: 'pr', style: { marginTop: '6px' }, 'data-k': 'pr', onchange: (e) => store.activate(e.target.value) }, store.state.profiles.map((x) => h('option', { value: x.id, selected: x.id === store.state.active }, x.name)))),
    h('div', { class: 'row' }, h('span', { class: 'lbl' }, settingById.mode.label[li]), h('div', { class: 'seg', role: 'radiogroup' }, settingById.mode.options.map(([id, n]) => h('button', { class: 'chip', role: 'radio', 'aria-checked': String(s.mode === id), 'data-k': `m-${id}`, onclick: () => store.set('mode', id) }, n[li])))),
    h('div', { class: 'row' }, h('span', { class: 'lbl' }, settingById.theme.label[li]), h('div', { class: 'sws', role: 'radiogroup' }, THEMES.map((x) => { const q = palette(x.id, mode); return h('button', { class: 'dot', role: 'radio', 'aria-checked': String(s.theme === x.id), 'aria-label': x.name[li], title: x.name[li], 'data-k': `t-${x.id}`, style: { background: `linear-gradient(135deg,${q.bg} 50%,${q.accent} 50%)` }, onclick: () => store.set('theme', x.id) }); }))),
    h('button', { class: 'btn main', onclick: openPanel }, icon('sliders', { size: 19 }), t.open)));
  if (focus) document.querySelector(`[data-k="${focus}"]`)?.focus();
}
store.subscribe((_, why) => { if (why !== 'saved') render(); });
addEventListener('pagehide', () => store.flush());
render();
