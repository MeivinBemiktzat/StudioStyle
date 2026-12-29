import { buildCSS } from './css.js';
import { detectDir } from './bidi.js';
import { fontUrl, fontsInUse } from './fonts.js';
import { SITE } from './site.js';
import { translate, FLIP_ICONS } from './hebrew-ui.js';

const BLOCKS = 'p,h1,h2,h3,h4,h5,h6,ul,ol,table,blockquote,details,summary';
// Text the user or the model wrote, and editors: never translated.
const PRIVATE = `${SITE.markdown}, ms-cmark-node, ms-text-chunk, ms-prompt-renderer, ms-prompt-chunk, pre, code, textarea, input, [contenteditable], .monaco-editor, ms-library-table tbody, .flyout-item-link, .page-title, .mode-title, script, style, studio-style, ${SITE.icons}`;

/** Applies the store's settings to the page and keeps them applied while the app re-renders. */
export class Engine {
  constructor(store, doc = document) {
    this.store = store;
    this.doc = doc;
    this.root = doc.documentElement;
    this.css = null;
    this.dirty = new Set();
    this.translated = new Map();
    this.siteMode = null;
    this.media = matchMedia('(prefers-color-scheme: dark)');
  }

  start() {
    this.style = this.doc.createElement('style');
    this.style.id = 'studiostyle-css';
    this.apply();
    this.unsubscribe = this.store.subscribe((_, why) => { if (why !== 'saved') this.apply(); });
    this.media.addEventListener('change', () => this.apply());
    this.observer = new MutationObserver((list) => this.onMutations(list));
    this.observer.observe(this.root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class', 'data-studiostyle'] });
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
    return m === 'system' ? this.systemMode() : m;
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
    let modeChanged = false;
    for (const m of list) {
      if (m.type === 'attributes') { if (m.target === this.root || m.target === this.doc.body) modeChanged = true; continue; }
      if (m.type === 'characterData') { this.dirty.add(m.target); continue; }
      for (const n of m.addedNodes) if (n !== this.style && n.localName !== 'studio-style') this.dirty.add(n);
      if (m.addedNodes.length === 0 && m.removedNodes.length) this.dirty.add(m.target);
      if (m.target === this.root) modeChanged = true;
    }
    if (this.on && (!this.style.isConnected || this.root.dataset.studiostyle !== 'on')) { this.root.dataset.studiostyle = 'on'; this.attach(); }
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
    if (this.translated.size > 500) for (const n of this.translated.keys()) if (!(n.element || n).isConnected) this.translated.delete(n);
  }
  scanAll() {
    if (!this.on || !this.doc.body) return;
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
    if (node.nodeType === 3) { if (he && node.parentElement && !node.parentElement.closest(PRIVATE)) this.translateText(node); return; }
    if (node.nodeType !== 1 || node.localName === 'studio-style') return;
    if (flip) for (const i of node.matches(SITE.icons) ? [node] : node.querySelectorAll(SITE.icons)) i.toggleAttribute('data-ss-flip', FLIP_ICONS.has(i.textContent.trim()) && !i.querySelector('span'));
    if (!he) return;
    const inputs = node.matches('textarea,input') ? [node] : node.querySelectorAll('textarea[placeholder],input[placeholder]');
    for (const el of inputs) {
      if (el.closest('studio-style')) continue;
      const v = translate(el.placeholder);
      if (v) { this.translated.set({ element: el }, { from: el.placeholder, to: v }); el.placeholder = v; if (el.localName === 'textarea') this.inputDir(el); }
    }
    if (node.closest(PRIVATE)) return;
    const w = this.doc.createTreeWalker(node, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, (n) => (n.nodeType === 1 ? (n.matches(PRIVATE) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP) : NodeFilter.FILTER_ACCEPT));
    const texts = [];
    for (let n; (n = w.nextNode());) texts.push(n);
    texts.forEach((n) => this.translateText(n));
  }
  translateText(n) {
    const v = translate(n.data);
    if (v) { this.translated.set(n, { from: n.data, to: v }); n.data = v; }
  }

  resetText() {
    for (const el of this.doc.querySelectorAll('[data-ss-dir]')) { if (el.localName !== 'textarea') el.removeAttribute('dir'); delete el.dataset.ssDir; }
    this.doc.querySelectorAll('[data-ss-flip]').forEach((i) => i.removeAttribute('data-ss-flip'));
    for (const [n, { from, to }] of this.translated) {
      // Only undo what is still ours; the app may have changed it since.
      if (n.element) { if (n.element.placeholder === to) n.element.placeholder = from; } else if (n.data === to) n.data = from;
    }
    this.translated.clear();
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
