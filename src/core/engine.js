import { buildCSS } from './css.js';
import { detectDir } from './bidi.js';
import { fontUrl, fontsInUse } from './fonts.js';
import { SITE } from './site.js';
import { resolveMode } from './schema.js';
import { translate, translateFixed, FLIP_ICONS } from './hebrew-ui.js';
import { Mirror } from './mirror.js';

const BLOCKS = 'p,h1,h2,h3,h4,h5,h6,ul,ol,table,blockquote,details,summary';
// Text the user or the model wrote, documentation articles, and editors: never translated.
const PRIVATE = `${SITE.markdown}, ms-cmark-node, ms-text-chunk, ms-docs-ast-node, pre, code, textarea, input, [contenteditable]:not([contenteditable="false"]), .monaco-editor, script, style, studio-style, ss-tools, ${SITE.icons}`;
// The user's own titles next to a few fixed labels: only the labels are translated.
const NAMES = 'ms-library-table tbody, .flyout-item-link, .page-title, .mode-title';
// Whole English sentences in a right-to-left page still read left to right, or their full stops jump to the wrong end.
const PROSE = 'p, h1, h2, h3, h4, h5, h6, li, ul, ol, td, th, dd, blockquote';
const ENGLISH = /[A-Za-z]{2,}(?:[^A-Za-z]+[A-Za-z][\w'’-]*){3}/;
const ATTRS = ['aria-label', 'title', 'placeholder', 'alt'];
const ATTR_SEL = ATTRS.map((a) => `[${a}]`).join(',');
const CONTROL = 'button, [role="button"], [ms-button], textarea, input';

/** Applies the store's settings to the page and keeps them applied while the app re-renders. */
export class Engine {
  constructor(store, doc = document) {
    this.store = store;
    this.doc = doc;
    this.root = doc.documentElement;
    this.css = null;
    this.dirty = new Set();
    this.translated = new Map(); // text node → what we replaced
    this.attrs = new Map(); // element → attribute → what we replaced
    this.mirror = new Mirror(doc);
    this.siteMode = null;
    this.media = matchMedia('(prefers-color-scheme: dark)');
  }

  start() {
    this.style = this.doc.createElement('style');
    this.style.id = 'studiostyle-css';
    this.apply();
    this.unsubscribe = this.store.subscribe((_, why) => { if (why !== 'saved') this.apply(); });
    setInterval(() => { if (this.settings.mode === 'time' && this.root.dataset.ssMode !== this.mode) this.syncMode(); }, 30000);
    this.media.addEventListener('change', () => this.apply());
    this.observer = new MutationObserver((list) => this.onMutations(list));
    this.observer.observe(this.root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class', 'data-studiostyle', ...ATTRS] });
    this.doc.addEventListener('input', (e) => { if (e.target?.localName === 'textarea') this.inputDir(e.target); }, true);
  }

  // ---- light / dark -------------------------------------------------------
  classMode() {
    const has = (c) => this.doc.body?.classList.contains(c) || this.root.classList.contains(c);
    return has('dark-theme') ? 'dark' : has('light-theme') ? 'light' : null;
  }
  systemMode() { return this.media.matches ? 'dark' : 'light'; }
  get mode() {
    const m = this.settings.mode;
    if (m === 'site') return this.classMode() || this.systemMode();
    return resolveMode(this.settings, this.systemMode());
  }
  syncMode() {
    const want = this.on && this.settings.mode !== 'site' ? this.mode : null;
    const now = this.classMode();
    if (want && now && now !== want) {
      this.siteMode = now; // what the app itself chose; restored when we let go
      this.swapMode(now, want);
    } else if (!want && this.siteMode) {
      if (now && now !== this.siteMode) this.swapMode(now, this.siteMode);
      this.siteMode = null;
    }
    const m = this.mode;
    if (this.on && this.root.dataset.ssMode !== m) { this.root.dataset.ssMode = m; this.onMode?.(m); }
  }
  swapMode(from, to) {
    for (const el of [this.root, this.doc.body]) if (el?.classList.contains(`${from}-theme`)) el.classList.replace(`${from}-theme`, `${to}-theme`);
  }

  // ---- stylesheet ---------------------------------------------------------
  apply() {
    this.on = this.store.prefs.enabled;
    const prev = this.settings;
    this.settings = this.store.settings;
    if (this.on) {
      if (this.root.dataset.studiostyle !== 'on') this.root.dataset.studiostyle = 'on';
      const css = buildCSS(this.settings);
      if (css !== this.css) { this.css = css; this.style.textContent = css; }
      this.attach();
      this.loadFonts(fontsInUse(this.settings));
    } else {
      delete this.root.dataset.studiostyle;
      delete this.root.dataset.ssMode;
      this.style.remove();
    }
    this.mirror.set(this.on && this.settings.siteDir === 'rtl');
    this.syncMode();
    const s = this.settings;
    const key = JSON.stringify([this.on, s.msgDir, s.inputDir, s.siteLang, s.siteDir]);
    if (key !== this.textKey) { this.textKey = key; if (prev) this.resetText(); this.scanAll(); }
  }
  attach() {
    // Stay last in <head>, so the app's lazily added styles never outrank ours.
    const head = this.doc.head || this.root;
    if (this.style.parentNode !== head) head.append(this.style);
  }
  loadFonts(ids) {
    for (const id of ids) {
      if (this.doc.querySelector(`link[data-ss-font="${id}"]`)) continue;
      const l = this.doc.createElement('link');
      l.rel = 'stylesheet'; l.href = fontUrl(id); l.dataset.ssFont = id;
      (this.doc.head || this.root).append(l);
    }
  }

  // ---- watching the app ---------------------------------------------------
  onMutations(list) {
    let modeChanged = false, sheets = false;
    for (const m of list) {
      if (m.type === 'attributes' && ATTRS.includes(m.attributeName)) { if (this.on && this.settings.siteLang === 'he') this.translateAttr(m.target, m.attributeName); continue; }
      if (m.type === 'attributes') { if (m.target === this.root || m.target === this.doc.body) modeChanged = true; continue; }
      if (m.type === 'characterData') { this.dirty.add(m.target); continue; }
      if (m.target.localName === 'style' || m.target.localName === 'head') sheets = true;
      for (const n of m.addedNodes) {
        if (n.localName === 'style' || n.localName === 'link') sheets = true;
        if (n !== this.style && n.localName !== 'studio-style' && n.localName !== 'ss-tools') this.dirty.add(n);
      }
      if (m.addedNodes.length === 0 && m.removedNodes.length) this.dirty.add(m.target);
      if (m.target === this.root) modeChanged = true;
    }
    if (this.on && (!this.style.isConnected || this.root.dataset.studiostyle !== 'on')) { this.root.dataset.studiostyle = 'on'; this.attach(); }
    if (sheets) this.mirror.scan(); // before the next paint, so new parts never appear unmirrored
    if (modeChanged) this.syncMode();
    if (this.dirty.size && !this.pending) this.pending = setTimeout(() => this.flush(), 80);
  }
  flush() {
    this.pending = null;
    const nodes = [...this.dirty];
    this.dirty.clear();
    if (!this.on) return;
    const boxes = new Set();
    for (const n of nodes) {
      if (!n.isConnected) continue;
      const el = n.nodeType === 1 ? n : n.parentElement;
      if (!el) continue;
      const box = this.outerBox(el);
      if (box) boxes.add(box); else if (n.nodeType === 1) this.boxesIn(el).forEach((b) => boxes.add(b));
      if (!box) this.translateTree(n);
      if (n.nodeType === 1) this.textareas(el);
    }
    boxes.forEach((b) => this.messageDir(b));
    for (const map of [this.translated, this.attrs]) if (map.size > 800) for (const n of map.keys()) if (!n.isConnected) map.delete(n);
    this.onChange?.();
  }
  scanAll() {
    if (!this.on || !this.doc.body) return;
    this.mirror.scan();
    this.boxesIn(this.doc.body).forEach((b) => this.messageDir(b));
    this.textareas(this.doc.body);
    this.translateTree(this.doc.body);
  }

  // ---- direction ----------------------------------------------------------
  outerBox(el) {
    let box = el.closest(SITE.markdown);
    for (let p = box; (p = p?.parentElement?.closest(SITE.markdown));) box = p;
    return box?.closest(SITE.anyTurn) ? box : null;
  }
  boxesIn(el) {
    return [...el.querySelectorAll(SITE.markdown)].filter((b) => b.closest(SITE.anyTurn) && !b.parentElement.closest(SITE.markdown));
  }
  textOf(el) {
    // Code says nothing about the language of the sentence around it.
    let out = '';
    const w = this.doc.createTreeWalker(el, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, (n) => (n.nodeType === 1 && n.matches(`pre,code,.inline-code,.katex,ms-code-block,${SITE.icons}`) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT));
    for (let n; out.length < 4000 && (n = w.nextNode());) if (n.nodeType === 3) out += n.data + ' ';
    return out;
  }
  setDir(el, dir) {
    if (dir) { if (el.getAttribute('dir') !== dir) el.setAttribute('dir', dir); el.dataset.ssDir = dir; } else if (el.dataset.ssDir) { el.removeAttribute('dir'); delete el.dataset.ssDir; }
  }
  messageDir(box) {
    const mode = this.settings.msgDir;
    if (mode === 'site') return;
    const own = detectDir(this.textOf(box), mode);
    this.setDir(box, own);
    for (const b of box.querySelectorAll(BLOCKS)) {
      if (b.closest('ms-code-block, pre, .katex')) continue;
      this.setDir(b, detectDir(this.textOf(b), mode) || own);
    }
  }
  textareas(el) {
    if (el.localName === 'textarea') this.inputDir(el);
    el.querySelectorAll?.('textarea').forEach((t) => this.inputDir(t));
  }
  inputDir(t) {
    if (!this.on || !t.closest(SITE.app) && !t.closest('.cdk-overlay-container')) return;
    if (t.closest('.monaco-editor')) return;
    const mode = this.settings.inputDir;
    // An empty box follows its placeholder, which may itself be translated.
    const d = mode === 'site' ? null : detectDir(t.value || t.placeholder, mode);
    if (d) { if (t.dataset.ssDir !== d) t.dataset.ssDir = d; } else delete t.dataset.ssDir;
  }

  // ---- interface language -------------------------------------------------
  translateTree(node) {
    const he = this.settings.siteLang === 'he', flip = this.settings.siteDir === 'rtl';
    if (!he && !flip) return;
    if (node.nodeType === 3) { if (he && node.parentElement && !node.parentElement.closest(PRIVATE)) this.translateText(node); if (flip && node.parentElement) this.prose(node.parentElement); return; }
    if (node.nodeType !== 1 || node.closest('studio-style, ss-tools')) return;
    if (flip) for (const i of node.matches(SITE.icons) ? [node] : node.querySelectorAll(SITE.icons)) i.toggleAttribute('data-ss-flip', FLIP_ICONS.has(i.textContent.trim()) && !i.querySelector('span'));
    if (flip) this.prose(node);
    if (!he) return;
    for (const el of [...(node.matches(ATTR_SEL) ? [node] : []), ...node.querySelectorAll(ATTR_SEL)]) for (const a of ATTRS) if (el.hasAttribute(a)) this.translateAttr(el, a);
    if (node.closest(PRIVATE)) return;
    const w = this.doc.createTreeWalker(node, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, (n) => (n.nodeType === 1 ? (n.matches(PRIVATE) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP) : NodeFilter.FILTER_ACCEPT));
    const texts = [];
    for (let n; (n = w.nextNode());) texts.push(n);
    texts.forEach((n) => this.translateText(n));
    if (flip) this.prose(node);
  }
  prose(node) {
    const up = node.closest(PROSE);
    for (const b of [...(up ? [up] : []), ...node.querySelectorAll(PROSE)]) {
      if (b.closest(`${SITE.markdown}, studio-style, ss-tools`)) continue;
      const x = b.textContent;
      b.toggleAttribute('data-ss-ltr', ENGLISH.test(x) && !/[א-ת]/.test(x));
    }
  }
  translateText(n) {
    const v = (n.parentElement?.closest(NAMES) ? translateFixed : translate)(n.data);
    if (v) { this.translated.set(n, { from: n.data, to: v }); n.data = v; }
  }
  translateAttr(el, name) {
    const from = el.getAttribute(name);
    if (!from || this.attrs.get(el)?.[name]?.to === from) return;
    // Inside messages and editors only controls carry interface text; the rest belongs to the author.
    if (el.closest('studio-style, ss-tools') || (el.closest(PRIVATE) && !el.matches(CONTROL))) return;
    const v = (el.closest(NAMES) ? translateFixed : translate)(from);
    if (!v) return;
    const mine = this.attrs.get(el) || {};
    mine[name] = { from, to: v };
    this.attrs.set(el, mine);
    el.setAttribute(name, v);
    if (name === 'placeholder' && el.localName === 'textarea') this.inputDir(el);
  }

  resetText() {
    for (const el of this.doc.querySelectorAll('[data-ss-dir]')) { if (el.localName !== 'textarea') el.removeAttribute('dir'); delete el.dataset.ssDir; }
    this.doc.querySelectorAll('[data-ss-flip]').forEach((i) => i.removeAttribute('data-ss-flip'));
    this.doc.querySelectorAll('[data-ss-ltr]').forEach((e) => e.removeAttribute('data-ss-ltr'));
    // Only undo what is still ours; the app may have changed it since.
    for (const [n, { from, to }] of this.translated) if (n.data === to) n.data = from;
    for (const [el, names] of this.attrs) for (const [a, { from, to }] of Object.entries(names)) if (el.getAttribute(a) === to) el.setAttribute(a, from);
    this.translated.clear();
    this.attrs.clear();
  }
}

/** Which known landmarks are on this page? Shown in the settings, to diagnose site changes. */
export function diagnose(doc = document) {
  const found = (sel) => { try { return !!doc.querySelector(sel); } catch { return false; } };
  const tokens = getComputedStyle(doc.body);
  return {
    app: found(SITE.app), nav: found(SITE.nav), toolbar: found(SITE.toolbar), chat: found(SITE.chat), composer: found(SITE.composer), run: found(SITE.runPanel),
    tokens: !!tokens.getPropertyValue('--color-v3-surface') && !!tokens.getPropertyValue('--color-v3-text'),
  };
}
