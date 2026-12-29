import { h, icon, logo } from './dom.js';
import { STR } from './strings.js';
import { CSS_TEXT, themeVars } from './styles.js';
import { preview } from './preview.js';
import { CATEGORIES, SETTINGS, PRESETS, DEFAULTS, isDefault, sanitizeSettings } from '../core/schema.js';
import { THEMES, COLOR_KEYS, palette, paletteFor, hsl } from '../core/themes.js';
import { HIDEABLE, HIDE_GROUPS } from '../core/site.js';
import { FONTS } from '../core/fonts.js';
import { contrast, normalizeHex } from '../core/color.js';
import { diagnose } from '../core/engine.js';
import { pick } from '../core/picker.js';
import { parseImport, serialize, toCode, fromCode } from '../core/store.js';

/**
 * Settings window and edge tab, isolated in a shadow root.
 * env: { version, checkUpdate(): Promise<string|null>, updateUrl, projectUrl }
 */
export class Panel {
  constructor(store, engine, env) {
    Object.assign(this, { store, engine, env });
    this.cat = 'themes';
    this.query = '';
    this.host = document.createElement('studio-style');
    this.host.style.cssText = 'all:initial';
    this.shadow = this.host.attachShadow({ mode: 'open' });
    this.root = h('div', { class: 'root' });
    this.shadow.append(h('style', {}, CSS_TEXT), this.root);
    // Keystrokes typed here must not trigger the site's own shortcuts.
    for (const t of ['keydown', 'keyup', 'keypress']) this.root.addEventListener(t, (e) => { if (!(e.altKey && e.shiftKey)) e.stopPropagation(); });
    this.root.addEventListener('keydown', (e) => { if (e.key === 'Escape') this.modal ? this.closeModal() : this.close(); });
  }

  mount() {
    const attach = () => { if (document.body && this.host.parentNode !== document.body) document.body.append(this.host); };
    attach();
    // The app may replace body content while starting up.
    new MutationObserver(attach).observe(document.documentElement, { childList: true });
    if (document.body) new MutationObserver(attach).observe(document.body, { childList: true });
    this.store.subscribe((_, why) => this.onStore(why));
    this.engine.onMode = () => { this.paint(); if (this.isOpen) this.renderMain(); };
    document.addEventListener('keydown', (e) => this.hotkey(e), true);
    this.render();
    if (!this.store.prefs.welcomed) this.open();
  }

  get t() { return STR[this.store.prefs.lang]; }
  get li() { return this.store.prefs.lang === 'he' ? 0 : 1; }
  get rtl() { return this.li === 0; }
  l(pair) { return pair?.[this.li]; }
  get side() { const s = this.store.prefs.panelSide; return s === 'auto' ? (this.rtl ? 'left' : 'right') : s; }

  hotkey(e) {
    // `code` rather than `key`, so shortcuts work with a Hebrew keyboard layout too.
    if (!this.store.prefs.shortcuts || !e.altKey || !e.shiftKey || e.ctrlKey || e.metaKey) return;
    const act = { KeyS: () => this.toggle(), KeyP: () => this.nextProfile(), KeyF: () => this.store.set('focus', !this.store.settings.focus), KeyK: () => this.tools?.palette(), KeyO: () => this.tools?.toggle('find'), KeyU: () => this.tools?.toggle('snippets'), ArrowUp: () => this.tools?.turn(-1), ArrowDown: () => this.tools?.turn(1) }[e.code];
    // Alt+Shift+arrows select text while typing; leave that alone.
    if (e.code.startsWith('Arrow') && e.composedPath()[0]?.matches?.('input,textarea,[contenteditable]') && e.composedPath()[0].value) return;
    if (act) { e.preventDefault(); e.stopPropagation(); act(); }
  }
  nextProfile() { this.toast(this.t.switched(this.store.cycle().name)); }

  onStore(why) {
    if (why === 'saved') return;
    if (why === 'save-failed') return this.toast(this.t.saveFailed);
    this.paint();
    if (!this.isOpen) return this.renderTab();
    if (this.live && why === 'set') return this.refreshLight(); // keep focus while typing or dragging
    this.render();
  }

  // ---- shell --------------------------------------------------------------
  pal(mode = this.engine.mode) { return paletteFor(this.store.settings, mode); }
  paint() {
    this.tools?.paint();
    const p = this.pal();
    for (const [k, v] of Object.entries(themeVars(p))) this.root.style.setProperty(k, v);
    this.root.style.colorScheme = p.mode;
  }
  toggle() { this.isOpen ? this.close() : this.open(); }
  open(cat) {
    this.engine.loadFonts(['heebo', 'inter']);
    if (cat) this.cat = cat;
    this.back = document.activeElement;
    this.isOpen = true;
    this.render();
    this.shadow.querySelector('main')?.focus({ preventScroll: true });
    if (!this.store.prefs.welcomed) this.welcome();
  }
  close() { this.isOpen = false; this.live = false; this.modal = null; this.render(); this.back?.focus?.({ preventScroll: true }); }

  render() {
    this.paint();
    const scroll = this.shadow.querySelector('main')?.scrollTop || 0;
    const focus = this.focusKey();
    this.root.dir = this.rtl ? 'rtl' : 'ltr';
    this.root.lang = this.store.prefs.lang;
    const toast = this.root.querySelector('.toast');
    this.root.replaceChildren();
    this.renderTab();
    if (this.isOpen) {
      this.root.append(this.window());
      this.renderMain();
      this.shadow.querySelector('main').scrollTop = scroll;
      this.restoreFocus(focus);
      if (this.modal) this.panel.append(this.modal);
    }
    if (toast) this.root.append(toast);
  }
  // Rebuilding the DOM must not drop keyboard focus.
  focusKey() { return this.shadow.activeElement?.closest('[data-k]')?.dataset.k; }
  restoreFocus(k) { if (k) this.shadow.querySelector(`[data-k="${k}"]`)?.focus({ preventScroll: true }); }

  renderTab() {
    this.root.querySelector('.tab')?.remove();
    const { launcher, launcherY } = this.store.prefs;
    if (!launcher || this.isOpen) return;
    const tab = h('button', { class: 'tab', 'data-side': this.side, 'aria-label': this.t.open, title: this.t.open, style: { top: `calc(${launcherY}% - 27px)` } }, logo(22));
    let y = null, moved = false;
    tab.addEventListener('pointerdown', (e) => { y = e.clientY; moved = false; tab.setPointerCapture(e.pointerId); });
    tab.addEventListener('pointermove', (e) => { if (y == null || (!moved && Math.abs(e.clientY - y) < 5)) return; moved = true; tab.style.top = `${Math.min(innerHeight - 60, Math.max(8, e.clientY - 27))}px`; });
    tab.addEventListener('pointerup', (e) => { if (moved) this.store.setPref('launcherY', Math.min(95, Math.max(5, Math.round((e.clientY / innerHeight) * 100)))); y = null; });
    tab.addEventListener('click', () => { if (!moved) this.open(); });
    this.root.prepend(tab);
  }

  ib(name, label, on, extra = {}, flip) { return h('button', { class: 'ib', 'aria-label': label, title: label, onclick: on, ...extra }, icon(name, { flip })); }

  window() {
    const { t, store } = this;
    const search = h('input', { class: 'input', type: 'search', placeholder: t.search, 'aria-label': t.search, value: this.query, 'data-k': 'search', oninput: (e) => { this.query = e.target.value; this.renderMain(); } });
    this.panel = h('section', { class: 'panel', role: 'dialog', 'aria-label': t.title, 'data-side': this.side },
      h('header', {}, logo(34), h('div', { class: 'who' }, h('h2', {}, t.title), h('p', {}, t.tagline)),
        this.ib('undo', t.undo, () => { if (store.undo()) this.toast(t.undone); }, { disabled: !store.canUndo, 'data-k': 'undo' }, !this.rtl ? false : true),
        this.ib('side', t.side, () => store.setPref('panelSide', this.side === 'left' ? 'right' : 'left')),
        this.ib('close', t.close, () => this.close())),
      h('div', { class: 'bar' }, h('div', { class: 'field' }, icon('search', { size: 19 }), search),
        h('select', { 'aria-label': t.profiles, style: { width: '150px' }, 'data-k': 'profile', onchange: (e) => store.activate(e.target.value) }, store.state.profiles.map((p) => h('option', { value: p.id, selected: p.id === store.state.active }, p.name)))),
      h('nav', { role: 'tablist', 'aria-orientation': 'vertical', onkeydown: (e) => this.navKeys(e) }, CATEGORIES.map(([id, name, ic]) => h('button', { role: 'tab', 'aria-selected': String(!this.query && this.cat === id), tabindex: this.cat === id ? 0 : -1, 'data-k': `cat-${id}`, onclick: () => this.go(id) }, icon(ic, { size: 21 }), this.l(name)))),
      h('main', { tabindex: -1 }),
      h('footer', {}, h('span', {}, store.prefs.enabled ? t.saved : t.disabledNote),
        h('div', { class: 'lang', role: 'group', 'aria-label': t.lang }, [['he', 'עברית'], ['en', 'English']].map(([id, n]) => h('button', { lang: id, 'aria-pressed': String(store.prefs.lang === id), 'data-k': `lang-${id}`, onclick: () => store.setPref('lang', id) }, n)))));
    return this.panel;
  }
  go(id) {
    this.cat = id; this.query = '';
    const had = this.focusKey();
    this.shadow.querySelector('.bar input').value = '';
    this.shadow.querySelectorAll('nav button').forEach((b) => { const on = b.dataset.k === `cat-${id}`; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
    this.renderMain();
    this.shadow.querySelector('main').scrollTop = 0;
    if (had?.startsWith('cat-')) this.restoreFocus(`cat-${id}`);
  }
  navKeys(e) {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const ids = CATEGORIES.map((c) => c[0]);
    this.go(ids[(ids.indexOf(this.cat) + step + ids.length) % ids.length]);
  }

  renderMain() {
    const main = this.shadow.querySelector('main');
    if (!main) return;
    this.live = false;
    const q = this.query.trim().toLowerCase();
    if (q) {
      const hits = SETTINGS.filter((d) => [...d.label, ...(d.help || []), ...CATEGORIES.find((c) => c[0] === d.cat)[1], ...(d.options || []).flatMap((o) => o[1])].join(' ').toLowerCase().includes(q));
      const cats = CATEGORIES.filter((c) => c[1].join(' ').toLowerCase().includes(q));
      main.replaceChildren(h('div', { class: 'head' }, h('h3', {}, this.t.results)),
        h('div', { class: 'btns', style: { marginBottom: '8px' } }, cats.map((c) => h('button', { class: 'btn', onclick: () => this.go(c[0]) }, icon(c[2], { size: 18 }), this.l(c[1])))),
        ...(hits.length ? hits.map((d) => this.control(d, true)) : cats.length ? [] : [h('p', { class: 'note' }, this.t.noResults)]));
      return;
    }
    const [id, name] = CATEGORIES.find((c) => c[0] === this.cat);
    const ids = SETTINGS.filter((d) => d.cat === id).map((d) => d.id);
    const custom = { themes: () => this.themes(), colors: () => this.colors(), hide: () => this.hide(), profiles: () => this.profiles(), advanced: () => this.advanced(), tools: () => this.toolsPage() }[id];
    const changed = ids.some((i) => i in this.store.profile.s);
    const showPv = !['hide', 'profiles', 'advanced', 'tools'].includes(id);
    main.replaceChildren(...[
      h('div', { class: 'head' }, h('h3', {}, this.l(name)), changed && h('button', { class: 'link', 'data-k': 'reset-cat', onclick: () => this.store.reset(ids) }, this.t.resetCat)),
      showPv && preview(this),
      ...(custom ? custom() : SETTINGS.filter((d) => d.cat === id && (!d.when || d.when(this.store.settings))).map((d) => this.control(d))),
    ].flat().filter(Boolean));
  }
  /** Update only what depends on the value being edited. */
  refreshLight() {
    const old = this.shadow.querySelector('.pv');
    if (old) old.replaceWith(preview(this));
    this.shadow.querySelectorAll('.row[data-id]').forEach((r) => { r.querySelector('.clr')?.toggleAttribute('hidden', !(r.dataset.id in this.store.profile.s)); });
    const u = this.shadow.querySelector('[data-k=undo]'); if (u) u.disabled = !this.store.canUndo;
  }

  // ---- controls -----------------------------------------------------------
  setLive(id, v) { this.live = true; const ok = this.store.set(id, v); this.live = false; return ok; }

  control(d, search) {
    const v = this.store.settings[d.id];
    if (search && !['range', 'choice', 'toggle', 'text'].includes(d.type) || (search && d.ui === 'themes')) {
      return h('div', { class: 'row' }, h('div', { class: 'top' }, h('span', { class: 'lbl' }, this.l(d.label)), h('button', { class: 'btn', onclick: () => this.go(d.cat) }, this.l(CATEGORIES.find((c) => c[0] === d.cat)[1]))));
    }
    const id = `c-${d.id}`;
    const clear = h('button', { class: 'ib clr', 'aria-label': `${this.t.reset}: ${this.l(d.label)}`, title: this.t.reset, hidden: !(d.id in this.store.profile.s), onclick: () => this.store.reset([d.id]) }, icon('reset', { size: 16, flip: true }));
    const note = d.help && h('p', { class: 'note', id: `${id}-n` }, this.l(d.help));
    const row = (top, ...body) => h('div', { class: 'row', 'data-id': d.id }, h('div', { class: 'top' }, top, clear), ...body, note);
    const label = h('span', { class: 'lbl', id: `${id}-l` }, this.l(d.label));

    if (d.type === 'toggle') return h('div', { class: 'row', 'data-id': d.id }, h('div', { class: 'top' }, label, this.switch(v, `${id}-l`, (x) => this.store.set(d.id, x), d.id)), note);
    if (d.type === 'range') return this.range(d, v, label, id, clear, note);
    if (d.ui === 'select') return row(label, h('select', { 'aria-labelledby': `${id}-l`, 'data-k': d.id, onchange: (e) => this.store.set(d.id, e.target.value) }, d.options.map(([o, n]) => h('option', { value: o, selected: o === v }, this.l(n)))));
    if (d.ui === 'fonts') return row(label, this.fonts(d, v, id));
    if (d.type === 'choice') return row(label, this.radios(`${id}-l`, d.options, v, d.id));
    if (d.type === 'text') return row(label, h('input', { class: 'input', style: { marginTop: '8px' }, dir: 'auto', maxlength: d.max, 'aria-labelledby': `${id}-l`, placeholder: this.t.def, value: v, 'data-k': d.id, oninput: (e) => this.setLive(d.id, e.target.value) }));
    if (d.type === 'url') return row(label, h('input', { class: 'input ltr', type: 'url', style: { marginTop: '8px' }, 'aria-labelledby': `${id}-l`, placeholder: 'https://', value: v, 'data-k': d.id, oninput: (e) => { const ok = this.setLive(d.id, e.target.value.trim()); e.target.setAttribute('aria-invalid', String(!ok)); e.target.style.borderColor = ok ? '' : '#e5484d'; } }));
    if (d.type === 'css') {
      let timer;
      return row(label, h('textarea', { class: 'css', spellcheck: 'false', 'aria-labelledby': `${id}-l`, placeholder: 'ms-chat-turn {\n  \n}', value: v, 'data-k': d.id, oninput: (e) => { clearTimeout(timer); const x = e.target.value; timer = setTimeout(() => this.setLive(d.id, x), 350); } }));
    }
    return null;
  }

  switch(on, labelledby, change, key) { return h('button', { class: 'sw', role: 'switch', 'aria-checked': String(!!on), 'aria-labelledby': labelledby, 'data-k': key, onclick: () => change(!on) }); }

  radios(labelledby, options, value, key, cls = 'chip', wrap = 'seg', render) {
    const pickAt = (i) => this.store.set(key, options[i][0]);
    return h('div', { class: wrap, role: 'radiogroup', 'aria-labelledby': labelledby, onkeydown: (e) => {
      // Arrow keys follow what is on screen, so Left moves left in both directions.
      const fwd = this.rtl ? 'ArrowLeft' : 'ArrowRight', bwd = this.rtl ? 'ArrowRight' : 'ArrowLeft';
      const step = { [fwd]: 1, ArrowDown: 1, [bwd]: -1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      const i = Math.max(0, options.findIndex(([o]) => o === this.store.settings[key]));
      const n = (i + step + options.length) % options.length;
      pickAt(n);
      this.restoreFocus(`${key}-${options[n][0]}`);
    } }, options.map(([o, n], i) => h('button', { class: cls, role: 'radio', 'aria-checked': String(o === value), tabindex: o === value ? 0 : -1, 'data-k': `${key}-${o}`, onclick: () => pickAt(i) }, render ? render(o, n) : this.l(n))));
  }

  range(d, v, label, id, clear, note) {
    const cur = v ?? d.base;
    const fmt = (x) => (d.unit === '%' ? `${x}%` : d.unit === '×' ? `${x}` : d.unit === 'h' ? `${String(x).padStart(2, '0')}:00` : `${x}px`);
    const out = h('output', { class: v == null ? '' : 'ltr' }, v == null ? this.t.def : fmt(v));
    const slider = h('input', { type: 'range', min: d.min, max: d.max, step: d.step, 'aria-labelledby': `${id}-l`, 'aria-valuetext': fmt(cur), 'data-k': d.id });
    slider.value = cur;
    const num = h('input', { class: 'num', type: 'number', min: d.min, max: d.max, step: d.step, 'aria-labelledby': `${id}-l`, 'data-k': `${d.id}-n` });
    num.value = cur;
    const write = (x, from) => {
      if (!Number.isFinite(x)) return;
      const y = Math.min(d.max, Math.max(d.min, x));
      this.setLive(d.id, y);
      if (from !== slider) slider.value = y;
      if (from !== num) num.value = y;
      slider.setAttribute('aria-valuetext', fmt(y));
      out.textContent = fmt(y); out.className = 'ltr';
    };
    slider.addEventListener('input', () => write(slider.valueAsNumber, slider));
    num.addEventListener('input', () => { const x = num.valueAsNumber; if (x >= d.min && x <= d.max) write(x, num); });
    num.addEventListener('change', () => write(num.valueAsNumber));
    return h('div', { class: 'row', 'data-id': d.id }, h('div', { class: 'top' }, label, out, clear), h('div', { class: 'slide' }, slider, num), note);
  }

  fonts(d, v, id) {
    this.engine.loadFonts(d.options.map((o) => o[0]).filter((o) => FONTS[o]));
    return this.radios(`${id}-l`, d.options, v, d.id, 'font', 'fonts', (o, n) => {
      const b = h('b', { lang: 'he', dir: 'rtl', style: { textAlign: this.rtl ? 'right' : 'left' } }, 'שלום לכולם');
      if (FONTS[o]) b.style.fontFamily = `"${FONTS[o].family}"`;
      return [b, h('small', { class: o === 'site' ? '' : 'ltr' }, this.l(n))];
    });
  }

  // ---- pages --------------------------------------------------------------
  themes() {
    const { t, store } = this, mode = this.engine.mode, s = store.settings;
    const byId = (id) => SETTINGS.find((d) => d.id === id);
    const art = (id) => {
      if (id === 'none') return h('div', { class: 'art', style: { background: mode === 'dark' ? '#191919' : '#fcfcfc' } }, h('i', { style: { background: mode === 'dark' ? '#262626' : '#f0f0f0' } }), h('div', {}, h('i', { style: { background: mode === 'dark' ? '#d4d4d4' : '#1c1c1c', width: '70%' } }), h('i', { style: { background: '#1a73e8', width: '40%' } })));
      const p = id === 'own' ? paletteFor({ ...s, theme: 'own', colors: {} }, mode) : palette(id, mode);
      return h('div', { class: 'art', style: { background: p.bg } }, h('i', { style: { background: p.sidebar, borderInlineEnd: `1px solid ${p.border}` } }), h('div', {}, h('i', { style: { background: p.userBg, width: '62%', justifySelf: 'end', height: '13px' } }), h('i', { style: { background: p.text, width: '78%', height: '5px', opacity: '.75' } }), h('i', { style: { background: p.accent, width: '34%' } })));
    };
    return [
      this.control(byId('mode')),
      h('h4', {}, t.presets), h('p', { class: 'note' }, t.presetsNote),
      h('div', { class: 'presets' }, PRESETS.map((x) => {
        const p = palette(x.s.theme, mode);
        return h('button', { class: 'preset', 'data-k': `preset-${x.id}`, onclick: () => this.preset(x) }, h('i', { style: { background: `linear-gradient(${p.accent} 0 34%,${p.userBg} 34% 60%,${p.bg} 60%)` } }), h('b', {}, this.l(x.name)), h('small', {}, this.l(x.note)));
      })),
      h('h4', {}, t.grow), h('p', { class: 'note' }, t.growNote),
      this.grower(),
      s.theme === 'own' && this.control(byId('seedTone')),
      h('h4', { id: 'c-theme-l', style: { marginBottom: '10px' } }, t.allThemes),
      this.radios('c-theme-l', byId('theme').options, s.theme, 'theme', 'theme', 'themes', (o, n) => [art(o), h('span', {}, this.l(n))]),
    ];
  }
  grower() {
    const { t, store } = this, s = store.settings;
    const use = (c, live) => { const v = normalizeHex(c); if (!v) return; if (live) this.live = true; store.patch({ seed: v, theme: 'own' }); if (store.profile.s.seed && v === DEFAULTS.seed) store.reset(['seed']); this.live = false; };
    const swatch = h('input', { type: 'color', 'aria-label': t.grow, 'data-k': 'seed' });
    swatch.value = s.seed;
    swatch.addEventListener('input', () => use(swatch.value, true));
    swatch.addEventListener('change', () => this.render());
    return h('div', { class: 'grow' }, swatch, ['#0a7a98', '#0c7a57', '#a25a14', '#b0213f', '#7443c0', '#2f5fd0'].map((c) => h('button', { class: 'sd', style: { background: c }, 'aria-label': `${t.grow}: ${c}`, 'aria-pressed': String(s.theme === 'own' && s.seed === c), 'data-k': `sd-${c}`, onclick: () => use(c) })), h('button', { class: 'btn', 'data-k': 'shuffle', onclick: () => this.shuffle() }, icon('dice', { size: 18 }), t.shuffle));
  }
  /** A random colour in a range that always gives a pleasant, readable theme. */
  shuffle() {
    const r = Math.random;
    this.store.patch({ theme: 'own', seed: hsl(r() * 360, 0.45 + r() * 0.35, 0.36 + r() * 0.12), seedTone: ['calm', 'soft', 'vivid'][Math.floor(r() * 3)] });
  }
  toolsPage() {
    const { t, tools } = this, T = tools.t, go = (f) => () => { this.close(); f(); };
    const b = (k, ic, label, run, kb) => h('button', { class: 'btn', 'data-k': k, onclick: go(run) }, icon(ic, { size: 18, flip: ic === 'list' }), h('span', { style: { flex: '1', textAlign: 'start' } }, label), kb && h('kbd', {}, kb));
    return [h('div', { class: 'stack' }, b('o-pal', 'command', T.palette, () => tools.palette(), 'Alt+Shift+K'), b('o-find', 'list', T.find, () => tools.show('find'), 'Alt+Shift+O'), b('o-snip', 'bookmark', T.snippets, () => tools.show('snippets'), 'Alt+Shift+U'), b('o-exp', 'file', T.export, () => tools.show('export'))),
      h('p', { class: 'note' }, t.arrows, ' ', h('span', { class: 'ltr' }, 'Alt+Shift+↑ / ↓')), ...SETTINGS.filter((d) => d.cat === 'tools').map((d) => this.control(d))];
  }
  preset(x) {
    // A preset is a whole look: keep only choices that are about language and content, not style.
    const keep = {};
    for (const k of ['mode', 'siteDir', 'siteLang', 'msgDir', 'inputDir', 'customCss', 'customHide', 'navSide', 'runSide', 'nameMe', 'nameModel', 'rail', 'counter', 'draft', 'doneAlert', 'userMax', 'dayStart', 'dayEnd']) if (k in this.store.profile.s) keep[k] = this.store.profile.s[k];
    this.store.replace({ ...keep, ...x.s });
    this.toast(this.t.applied(this.l(x.name)), this.t.undo, () => this.store.undo());
  }

  colors() {
    const { t, store } = this, page = this.engine.mode;
    const mode = this.editMode || page, own = store.settings.colors, p = this.pal(mode);
    const name = (m) => t[m];
    const save = (k, v) => { const c = store.settings.colors; if (v) c[mode][k] = v; else delete c[mode][k]; return c; };
    // Colors derive from one another, so refresh the rest in place: rebuilding on blur would swallow the click that caused it.
    const syncs = [], sync = () => syncs.forEach((f) => f(this.pal(mode)));
    const bgFor = { text: ['bg', 'surface'], muted: ['bg'], link: ['bg'] };
    return [
      h('p', { class: 'note' }, t.colorsNote),
      h('div', { class: 'row' }, h('div', { class: 'top' }, h('span', { class: 'lbl' }, t.editing), h('div', { class: 'seg' }, ['light', 'dark'].map((m) => h('button', { class: 'chip', 'aria-pressed': String(m === mode), 'data-k': `em-${m}`, onclick: () => { this.editMode = m; this.renderMain(); this.restoreFocus(`em-${m}`); } }, name(m)))))),
      mode !== page && h('div', { class: 'warn' }, t.otherMode(name(page)), h('button', { class: 'link', onclick: () => store.set('mode', mode) }, t.switchTo(name(mode)))),
      ...COLOR_KEYS.map(([k, label]) => {
        const warn = h('p', { class: 'note', hidden: true }, t.lowContrast);
        const check = () => { const q = this.pal(mode); warn.hidden = !(bgFor[k] || []).some((b) => contrast(q[k], q[b]) < 4.5); };
        const swatch = h('input', { type: 'color', 'aria-label': this.l(label), 'data-k': `col-${k}` });
        swatch.value = p[k];
        const hex = h('input', { class: 'num', 'aria-label': `${t.hex}: ${this.l(label)}`, maxlength: 7, spellcheck: 'false', value: p[k], 'data-k': `hex-${k}` });
        const clr = h('button', { class: 'ib clr', title: t.reset, 'aria-label': `${t.reset}: ${this.l(label)}`, hidden: !(k in own[mode]), onclick: () => store.set('colors', save(k, null)) }, icon('reset', { size: 16, flip: true }));
        const write = (v) => { this.setLive('colors', save(k, v)); clr.hidden = false; check(); };
        swatch.addEventListener('input', () => { hex.value = swatch.value; write(swatch.value); });
        swatch.addEventListener('change', sync);
        hex.addEventListener('input', () => { const v = normalizeHex(hex.value.startsWith('#') ? hex.value : `#${hex.value}`); if (v) { swatch.value = v; write(v); } });
        hex.addEventListener('change', sync);
        syncs.push((q) => { swatch.value = hex.value = q[k]; check(); });
        check();
        return h('div', { class: 'color' }, swatch, h('div', { class: 'lbl' }, this.l(label), warn), clr, hex);
      }),
    ].filter(Boolean);
  }

  hide() {
    const { t, store } = this, s = store.settings;
    return [
      h('p', { class: 'note' }, t.hideNote),
      ...HIDE_GROUPS.flatMap(([g, name]) => [h('h4', {}, this.l(name)), h('div', {}, HIDEABLE.filter((x) => x[2] === g).map(([id, label]) => {
        const shown = !s.hide.includes(id);
        return h('div', { class: 'line' }, h('span', { class: 'lbl', id: `h-${id}` }, this.l(label)), this.switch(shown, `h-${id}`, () => store.set('hide', shown ? [...s.hide, id] : s.hide.filter((x) => x !== id)), `hide-${id}`));
      }))]),
      h('h4', {}, this.l(SETTINGS.find((d) => d.id === 'customHide').label)), h('p', { class: 'note' }, t.pickNote),
      h('div', { class: 'btns' }, h('button', { class: 'btn main', onclick: () => this.pick() }, icon('target', { size: 18 }), t.pick)),
      h('div', {}, s.customHide.map((sel) => h('div', { class: 'line' }, h('code', { class: 'lbl' }, sel), h('button', { class: 'btn', onclick: () => store.set('customHide', s.customHide.filter((x) => x !== sel)) }, t.showAgain)))),
    ];
  }
  pick() {
    this.close();
    pick({ message: this.t.picking, onEnd: () => this.open('hide'), onPick: (sel) => { this.store.set('customHide', [...this.store.settings.customHide, sel]); this.toast(this.t.hidden, this.t.undo, () => this.store.undo()); } });
  }

  profiles() {
    const { t, store } = this, { profiles, active } = store.state;
    const file = h('input', { type: 'file', accept: '.json,application/json', hidden: true, onchange: (e) => { const f = e.target.files[0]; e.target.value = ''; f?.text().then((x) => this.import(x)); } });
    return [
      ...profiles.map((p) => h('div', { class: 'prof', 'data-on': p.id === active },
        h('button', { class: 'nm', 'aria-current': p.id === active ? 'true' : null, 'data-k': `p-${p.id}`, onclick: () => store.activate(p.id) }, p.name),
        p.id === active && h('small', {}, t.active),
        this.ib('edit', `${t.rename}: ${p.name}`, () => this.ask(t.rename, p.name, (n) => store.rename(p.id, n))),
        this.ib('copy', `${t.duplicate}: ${p.name}`, () => store.add(t.copyOf(p.name), p.s)),
        this.ib('trash', `${t.remove}: ${p.name}`, () => { if (store.remove(p.id)) this.toast(t.removed(p.name), t.undo, () => store.undo()); }, { disabled: profiles.length < 2 }))),
      h('div', { class: 'btns' }, h('button', { class: 'btn main', onclick: () => this.ask(t.newProfile, '', (n) => store.add(n)) }, icon('plus', { size: 18 }), t.newProfile), h('button', { class: 'btn', onclick: () => store.replace({}) }, t.resetProfile)),
      h('h4', {}, t.share), h('p', { class: 'note' }, t.shareNote),
      h('div', { class: 'btns' }, h('button', { class: 'btn', 'data-k': 'code-copy', onclick: () => navigator.clipboard.writeText(toCode(store.profile)).then(() => this.toast(t.codeCopied), () => this.toast(t.copyFailed)) }, icon('share', { size: 18 }), t.codeCopy),
        h('button', { class: 'btn', 'data-k': 'code-paste', onclick: () => this.ask(t.codePaste, '', (v) => { try { const p = fromCode(v); store.add(p.name, p.s); this.toast(t.imported(1)); } catch { this.toast(t.badCode); } }, 'SS1-…', 20000) }, icon('up', { size: 18 }), t.codePaste)),
      h('h4', {}, t.io), h('p', { class: 'note' }, t.ioNote), file,
      h('div', { class: 'btns' },
        h('button', { class: 'btn', onclick: () => file.click() }, icon('up', { size: 18 }), t.import),
        h('button', { class: 'btn', onclick: () => this.download([store.profile], store.profile.name) }, icon('down', { size: 18 }), t.exportOne),
        (profiles.length > 1 || store.snippets.length > 0) && h('button', { class: 'btn', onclick: () => this.download(profiles, 'studiostyle-profiles', store.snippets) }, icon('down', { size: 18 }), t.exportAll)),
    ];
  }
  download(profiles, name, snippets) {
    const url = URL.createObjectURL(new Blob([serialize(profiles, snippets)], { type: 'application/json' }));
    const a = h('a', { href: url, download: `${name.replace(/[\\/:*?"<>|]+/g, '-')}.studiostyle.json` });
    this.root.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  }
  import(text) {
    const { t, store } = this;
    let r;
    try { r = parseImport(text); } catch (e) { return this.toast(e.message === 'newer' ? t.newerFile : t.badFile); }
    const go = (css) => { this.closeModal(); for (const p of r.profiles) { const s = { ...p.s }; if (!css) delete s.customCss; store.add(p.name, s); } const have = new Set(store.snippets.map((x) => x.text)), fresh = r.snippets.filter((x) => !have.has(x.text)); if (fresh.length) store.setSnippets([...store.snippets, ...fresh]); this.toast(t.imported(r.profiles.length)); };
    if (!r.hasCss) return go(false);
    this.showModal(h('h3', {}, t.import), h('p', { class: 'note' }, t.cssAsk), h('div', { class: 'btns' }, h('button', { class: 'btn main', onclick: () => go(false) }, t.noCss), h('button', { class: 'btn', onclick: () => go(true) }, t.withCss), h('button', { class: 'btn', onclick: () => this.closeModal() }, t.cancel)));
  }

  advanced() {
    const { t, store, env } = this, p = store.prefs;
    const line = (key, label, note) => h('div', { class: 'row' }, h('div', { class: 'top' }, h('span', { class: 'lbl', id: `p-${key}` }, label), this.switch(p[key], `p-${key}`, (x) => store.setPref(key, x), `pref-${key}`)), note && h('p', { class: 'note' }, note));
    const status = h('p', { class: 'note', role: 'status' });
    const d = diagnose();
    return [
      line('enabled', t.enable), ...SETTINGS.filter((x) => x.cat === 'advanced').map((x) => this.control(x)),
      h('h4', {}, t.general), line('launcher', t.launcher, t.launcherNote), line('shortcuts', t.shortcuts),
      h('div', {}, [['Alt+Shift+S', t.scOpen], ['Alt+Shift+P', t.scProfile], ['Alt+Shift+F', t.scFocus], ['Alt+Shift+K', this.tools.t.palette], ['Alt+Shift+O', this.tools.t.find], ['Alt+Shift+U', this.tools.t.snippets], ['Alt+Shift+↑', this.tools.t.prevTurn], ['Alt+Shift+↓', this.tools.t.nextTurn]].map(([k, n]) => h('div', { class: 'line' }, h('span', { class: 'lbl' }, n), h('kbd', {}, k)))),
      h('h4', {}, t.version, ' ', h('span', { class: 'ltr' }, env.version)), line('updates', t.updates, t.updatesNote), status,
      h('div', { class: 'btns' }, h('button', { class: 'btn', onclick: async () => {
        status.textContent = '…';
        try { const v = await env.checkUpdate(); status.replaceChildren(v ? this.updateLink(v) : t.upToDate); } catch { status.textContent = t.checkFailed; }
      } }, t.checkNow), h('a', { class: 'btn', href: env.projectUrl, target: '_blank', rel: 'noopener', style: { textDecoration: 'none', color: 'inherit' } }, t.project)),
      h('h4', {}, t.health), h('p', { class: 'note' }, t.healthNote),
      h('div', {}, Object.entries(d).map(([k, ok]) => h('div', { class: 'line' }, h('span', { class: 'lbl' }, t.parts[k]), h('span', { class: ok ? 'st ok' : 'st' }, ok ? t.found : t.missing)))),
    ];
  }
  updateLink(v) { return h('a', { class: 'link', href: this.env.updateUrl, target: '_blank', rel: 'noopener' }, `${this.t.newVersion(v)} – ${this.t.getUpdate}`); }
  announceUpdate(v) { this.toast(this.t.newVersion(v), this.t.getUpdate, () => window.open(this.env.updateUrl, '_blank', 'noopener'), 12000); }

  // ---- dialogs ------------------------------------------------------------
  showModal(...body) {
    this.closeModal();
    this.modal = h('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true' }, h('div', { class: 'card' }, ...body));
    this.panel.append(this.modal);
    this.modal.querySelector('input,button')?.focus();
    this.modal.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      const all = [...this.modal.querySelectorAll('input,button')], i = all.indexOf(this.shadow.activeElement);
      const n = i + (e.shiftKey ? -1 : 1);
      if (n < 0 || n >= all.length) { e.preventDefault(); all[(n + all.length) % all.length].focus(); }
    });
  }
  closeModal() { this.modal?.remove(); this.modal = null; }
  ask(title, value, done, hint = this.t.profileName, max = 60) {
    const input = h('input', { class: 'input', maxlength: max, value, dir: 'auto', 'aria-label': title, placeholder: hint });
    const ok = () => { const v = input.value.trim(); if (!v) return input.focus(); this.closeModal(); done(v); };
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') ok(); });
    this.showModal(h('h3', {}, title), input, h('div', { class: 'btns' }, h('button', { class: 'btn main', onclick: ok }, this.t.save), h('button', { class: 'btn', onclick: () => this.closeModal() }, this.t.cancel)));
    input.select();
  }
  welcome() {
    const { t, store } = this;
    const done = (s) => { this.closeModal(); if (s) store.patch(s); store.setPref('welcomed', true); };
    const he = h('button', { class: `choice${this.rtl ? ' main' : ''}`, onclick: () => done(sanitizeSettings({ siteDir: 'rtl', siteLang: 'he' })) }, h('b', {}, t.welcomeHe), h('small', {}, t.welcomeHeNote));
    const en = h('button', { class: `choice${this.rtl ? '' : ' main'}`, onclick: () => done() }, h('b', {}, t.welcomeGo), h('small', {}, t.welcomeGoNote));
    this.showModal(logo(40), h('h3', { style: { marginTop: '10px' } }, t.welcome), h('p', { class: 'note' }, t.welcomeText), ...(this.rtl ? [he, en] : [en, he]));
  }

  toast(text, action, run, ms = 5000) {
    this.root.querySelector('.toast')?.remove();
    const el = h('div', { class: 'toast', role: 'status' }, h('span', { dir: 'auto' }, text), action && h('button', { onclick: () => { el.remove(); run(); } }, action));
    this.root.append(el);
    setTimeout(() => el.remove(), ms);
  }
}
