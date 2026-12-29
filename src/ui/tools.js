import { h, icon } from './dom.js';
import { TSTR } from './tool-strings.js';
import { CSS_TEXT, themeVars } from './styles.js';
import { SITE } from '../core/site.js';
import { CATEGORIES, SETTINGS, PRESETS } from '../core/schema.js';
import { THEMES } from '../core/themes.js';
import { detectDir } from '../core/bidi.js';
import { translate } from '../core/hebrew-ui.js';
import { Conversation, asHtml, asMarkdown, composerOf, SKIP, insertText, isRunning, scrollerOf, titleOf, turnsOf } from '../core/conversation.js';

const LOOK = `
.rail{position:fixed;width:30px;display:grid;gap:2px;opacity:.72;transition:opacity .15s}
.rail:hover,.rail:focus-within,.rail[data-open]{opacity:1}
.rail .ib{width:30px;height:32px;border-radius:9px}
.rail .ib[aria-expanded=true]{background:var(--active);color:var(--text)}
.pop{position:fixed;width:min(350px,calc(100vw - 24px));max-height:min(560px,calc(100vh - 100px));display:flex;flex-direction:column;background:var(--bg);border:1px solid var(--border-strong);border-radius:16px;box-shadow:0 18px 54px rgba(0,0,0,.24);overflow:hidden}
.pop>.ph{display:flex;align-items:center;gap:8px;padding:12px 14px 8px}.pop .ph h3{flex:1;font-size:16.5px}
.pop .ph .ib{width:30px;height:30px}
.pop>.pb{overflow-y:auto;padding:4px 14px 14px;scrollbar-width:thin}
.pop .search{padding:0 14px 8px;display:flex;gap:6px;align-items:center}.pop .search .input{flex:1}
.pop .search .ib{width:32px;height:32px}
.it{display:block;width:100%;text-align:start;padding:8px 10px;border-radius:10px;line-height:1.4;overflow-wrap:anywhere}
.it:hover,.it[data-on]{background:var(--hover)}.it[aria-current]{background:var(--active)}
.it.sub{padding-block:4px;padding-inline-start:26px;font-size:13.5px;color:var(--muted)}
.it.me{font-weight:500}.it b{color:var(--link);font-weight:600}.it small{display:block;color:var(--muted);font-size:13px}
.clamp,.it small.clamp{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.snip{display:flex;align-items:center;gap:2px}.snip .it{flex:1;min-width:0}.snip .ib{width:30px;height:30px}
.pop .btn{width:100%;justify-content:flex-start;margin-top:8px}.pop .btns .btn{width:auto}
.area{width:100%;min-height:130px;margin-top:8px;padding:10px 12px;resize:vertical;background:var(--surface);border:1px solid var(--border-strong);border-radius:10px;line-height:1.6}
.pal{position:fixed;inset:0;background:rgba(0,0,0,.32);display:grid;justify-items:center;align-items:start;padding:12vh 12px 0}
.pal .box{width:min(580px,100%);max-height:66vh;display:flex;flex-direction:column;background:var(--bg);border:1px solid var(--border-strong);border-radius:18px;box-shadow:0 24px 80px rgba(0,0,0,.35);overflow:hidden}
.pal .q{padding:14px;border-bottom:1px solid var(--border)}.pal .q .input{height:44px;font-size:16.5px}
.pal .ls{overflow-y:auto;padding:8px;scrollbar-width:thin}
.pal .it{display:flex;align-items:center;gap:11px;padding:8px 11px}.pal .it svg{color:var(--muted);flex:none}.pal .it span{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pal .it small{display:inline;white-space:nowrap}
.count{position:fixed;padding:2px 10px;border-radius:9px;background:var(--surface);border:1px solid var(--border);color:var(--muted);font-size:12.5px;font-variant-numeric:tabular-nums;pointer-events:none!important;white-space:nowrap}
.pal kbd{padding:1px 8px;border-bottom-width:1px;color:var(--muted);background:none}`;

const DRAFT = 'studiostyle-draft';
const DONE = '✓ ';

/** Tools for working with a conversation: a slim rail beside it, small windows, and a command palette. */
export class Tools {
  constructor(store, engine, panel) {
    Object.assign(this, { store, engine, panel, talk: new Conversation(), view: null, query: '' });
    this.host = document.createElement('ss-tools');
    this.host.style.cssText = 'all:initial';
    this.shadow = this.host.attachShadow({ mode: 'open' });
    this.root = h('div', { class: 'root', style: { zIndex: 2147483500 } });
    this.shadow.append(h('style', {}, CSS_TEXT + LOOK), this.root);
    for (const t of ['keydown', 'keyup', 'keypress']) this.root.addEventListener(t, (e) => { if (!(e.altKey && e.shiftKey)) e.stopPropagation(); });
    this.root.addEventListener('keydown', (e) => { if (e.key === 'Escape') this.close(); });
  }
  get t() { return TSTR[this.store.prefs.lang]; }
  get li() { return this.panel.li; }
  get on() { return this.store.prefs.enabled; }
  get s() { return this.store.settings; }

  mount() {
    const attach = () => { if (document.body && this.host.parentNode !== document.body) document.body.append(this.host); };
    attach();
    new MutationObserver(attach).observe(document.body, { childList: true });
    this.store.subscribe((_, why) => { if (why !== 'saved') this.render(); });
    this.engine.onChange = () => this.soon();
    addEventListener('resize', () => this.place());
    this.sizes = new ResizeObserver(() => this.place());
    document.addEventListener('scroll', () => this.markSoon(), { capture: true, passive: true });
    document.addEventListener('input', (e) => { if (e.target === composerOf()) this.typed(e.target); }, true);
    document.addEventListener('pointerdown', (e) => { const p = e.composedPath(); if (this.view && !p.includes(this.host) && !p.includes(this.panel.host)) this.close(); }, true);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) this.untitle(); });
    this.render();
    this.tick();
  }

  // ---- keeping up with the page -------------------------------------------
  soon() { this.timer ||= setTimeout(() => { this.timer = null; this.tick(); }, 350); }
  tick() {
    if (!this.on) return;
    this.watchRun();
    const n = turnsOf().length;
    if (n !== this.count) { this.count = n; this.render(true); }
    if (n && (this.s.rail || this.view === 'find')) this.talk.read();
    if (this.view === 'find') this.renderFind();
    this.offerDraft();
    this.place();
  }
  watchRun() {
    const now = isRunning();
    if (now) this.dropDraft();
    if (this.running && !now && document.hidden && this.s.doneAlert !== 'off') {
      if (!document.title.startsWith(DONE)) { this.title = document.title; document.title = this.mine = `${DONE}${this.t.ready}`; }
      if (this.s.doneAlert === 'sound') this.chime();
    }
    this.running = now;
  }
  untitle() { if (this.mine && document.title === this.mine) document.title = this.title; this.mine = null; }
  chime() {
    try {
      const a = new AudioContext();
      [[587, 0], [880, 0.16]].forEach(([f, at]) => { const o = a.createOscillator(), g = a.createGain(), t0 = a.currentTime + at; o.frequency.value = f; g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(0.12, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.5); o.connect(g).connect(a.destination); o.start(t0); o.stop(t0 + 0.55); });
      setTimeout(() => a.close(), 1200);
    } catch { /* sound is a bonus */ }
  }

  // ---- drafts and counter -------------------------------------------------
  typed(box) {
    this.place();
    if (!this.s.draft) return;
    if (!box.value.trim()) return this.dropDraft();
    clearTimeout(this.draftTimer);
    this.draftTimer = setTimeout(() => { if (box.value.trim()) try { sessionStorage.setItem(DRAFT, JSON.stringify({ path: location.pathname, text: box.value.slice(0, 200000) })); } catch { /* storage full */ } }, 400);
  }
  dropDraft() { clearTimeout(this.draftTimer); try { sessionStorage.removeItem(DRAFT); } catch { /* blocked */ } }
  offerDraft() {
    if (this.offered) return;
    const box = composerOf();
    if (!box) return;
    this.offered = true; // once per page load
    if (!this.s.draft) return;
    let d = null;
    try { d = JSON.parse(sessionStorage.getItem(DRAFT)); } catch { /* damaged or blocked */ }
    if (!d || d.path !== location.pathname || typeof d.text !== 'string' || d.text.trim().length < 10 || box.value.trim()) return;
    this.panel.toast(this.t.draftFound, this.t.restore, () => { const b = composerOf(); if (b && !b.value.trim()) insertText(b, d.text); }, 15000);
  }

  // ---- layout -------------------------------------------------------------
  region() { return document.querySelector(SITE.main) || document.querySelector(SITE.editor) || document.querySelector(SITE.chat); }
  place() {
    const el = this.region(), rail = this.root.querySelector('.rail');
    if (el !== this.watched) { this.sizes?.disconnect(); if (el) this.sizes?.observe(el); this.watched = el; }
    const r = el?.getBoundingClientRect(), rtl = this.s.siteDir === 'rtl';
    const fits = r && r.width >= 560 && r.height > 320;
    if (rail) {
      rail.hidden = !fits;
      if (fits) { rail.style.top = `${Math.round(r.top + 84)}px`; rail.style.left = `${Math.round(rtl ? r.right - 33 : r.left + 3)}px`; }
    }
    const pop = this.root.querySelector('.pop');
    if (pop) {
      const w = pop.offsetWidth, x = fits ? (rtl ? r.right - 42 - w : r.left + 42) : (innerWidth - w) / 2;
      pop.style.left = `${Math.max(12, Math.min(innerWidth - w - 12, x))}px`;
      pop.style.top = `${fits ? Math.round(r.top + 84) : 70}px`;
      pop.style.maxHeight = `${Math.min(560, innerHeight - (fits ? r.top + 100 : 90))}px`;
    }
    this.root.querySelector('.count')?.remove();
    const box = this.on && this.s.counter && composerOf();
    if (box && box.value.trim()) {
      const c = box.closest(SITE.composerBox) || box, b = c.getBoundingClientRect(), v = box.value;
      const words = v.trim().split(/\s+/).length;
      const el2 = h('div', { class: 'count' }, this.t.count(words.toLocaleString(), [...v].length.toLocaleString()));
      this.root.append(el2);
      el2.style.top = `${b.top - el2.offsetHeight - 5}px`;
      el2.style.left = `${rtl ? b.left + 14 : b.right - el2.offsetWidth - 14}px`;
    }
  }
  paint() { for (const [k, v] of Object.entries(themeVars(this.panel.pal()))) this.root.style.setProperty(k, v); this.root.style.colorScheme = this.engine.mode; }

  render(keepOpen = false) {
    this.paint();
    this.root.dir = this.panel.rtl ? 'rtl' : 'ltr';
    this.root.lang = this.store.prefs.lang;
    this.root.querySelector('.rail')?.remove();
    if (!this.on) { this.close(); this.root.replaceChildren(); return; }
    if (this.s.rail && this.region()) {
      const has = turnsOf().length > 0, b = (ic, label, run, view, kb) => h('button', { class: 'ib', 'aria-label': label, title: kb ? `${label} (${kb})` : label, 'data-k': `t-${view || ic}`, 'aria-expanded': view ? String(this.view === view) : null, onclick: run }, icon(ic, { size: 18, flip: ic === 'list' }));
      this.root.prepend(h('div', { class: 'rail', role: 'toolbar', 'aria-orientation': 'vertical', 'aria-label': this.t.tools, 'data-open': !!this.view },
        has && b('list', this.t.find, () => this.toggle('find'), 'find', 'Alt+Shift+O'),
        has && b('top', this.t.toTop, () => this.edge(false)), has && b('bottom', this.t.toBottom, () => this.edge(true)),
        has && b('file', this.t.export, () => this.toggle('export'), 'export'),
        b('bookmark', this.t.snippets, () => this.toggle('snippets'), 'snippets', 'Alt+Shift+U'),
        b('command', this.t.palette, () => this.palette(), null, 'Alt+Shift+K')));
    }
    if (this.view && !keepOpen && this.view !== 'edit') this.show(this.view);
    this.place();
  }

  // ---- windows ------------------------------------------------------------
  toggle(view) { this.view === view ? this.close() : this.show(view); }
  close() {
    if (!this.view && !this.root.querySelector('.pal')) return;
    this.view = null; this.query = '';
    this.unmark();
    this.root.querySelectorAll('.pop,.pal').forEach((x) => x.remove());
    this.root.querySelectorAll('.rail [aria-expanded]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
    this.root.querySelector('.rail')?.removeAttribute('data-open');
    if (this.back?.isConnected) this.back.focus({ preventScroll: true });
    this.back = null;
  }
  show(view) {
    if (!this.on) return;
    if (!this.view) this.back = document.activeElement;
    this.view = view;
    this.engine.loadFonts(['heebo', 'inter']);
    const [title, body] = { find: () => this.find(), export: () => this.exporter(), snippets: () => this.snippets() }[view]();
    this.window(title, body);
  }
  window(title, body, back) {
    this.root.querySelectorAll('.pop,.pal').forEach((x) => x.remove());
    this.root.append(h('section', { class: 'pop', role: 'dialog', 'aria-label': title }, h('div', { class: 'ph' }, back && this.panel.ib('more', this.t.back, back, {}, !this.panel.rtl ? true : false), h('h3', {}, title), this.panel.ib('close', this.panel.t.close, () => this.close())), ...body));
    this.root.querySelectorAll('.rail [aria-expanded]').forEach((b) => b.setAttribute('aria-expanded', String(b.dataset.k === `t-${this.view}`)));
    this.place();
    this.root.querySelector('.pop :is(input,textarea,.it,.btn)')?.focus({ preventScroll: true });
    if (this.view === 'find') this.renderFind();
  }

  // ---- outline and search -------------------------------------------------
  find() {
    const { t } = this;
    const input = h('input', { class: 'input', type: 'search', placeholder: t.findHint, 'aria-label': t.findHint, value: this.query, 'data-k': 'find', oninput: (e) => { this.query = e.target.value; this.hit = -1; this.renderFind(); }, onkeydown: (e) => { if (e.key === 'Enter') { e.preventDefault(); this.step(e.shiftKey ? -1 : 1); } } });
    this.hit = -1;
    this.talk.read();
    return [t.find, [h('div', { class: 'search' }, input, this.panel.ib('prev', t.prevHit, () => this.step(-1)), this.panel.ib('next', t.nextHit, () => this.step(1))), h('div', { class: 'pb', 'data-find': true })]];
  }
  renderFind() {
    const box = this.shadow.querySelector('[data-find]');
    if (!box) return;
    const { t } = this, list = this.talk.read(), q = this.query.trim().toLowerCase();
    const unknown = list.filter((m) => !m.known).length;
    const more = unknown > 0 && h('button', { class: 'btn', onclick: (e) => this.readAll(e.currentTarget) }, t.readAll(unknown));
    const out = [];
    this.hits = [];
    if (!q) {
      this.unmark();
      list.forEach((m) => {
        if (m.user) out.push(h('button', { class: 'it me', dir: detectDir(m.text) || null, 'data-turn': m.key, onclick: () => this.jump(m.el) }, h('span', { class: 'clamp' }, m.text.slice(0, 160) || t.unread)));
        m.heads.slice(0, 12).forEach((x, i) => out.push(h('button', { class: 'it sub', dir: detectDir(x) || null, onclick: () => this.jump(m.el, i) }, x.slice(0, 120))));
      });
      if (!out.length) out.push(h('p', { class: 'note' }, t.noTurns));
    } else {
      for (const m of list) {
        const low = m.text.toLowerCase();
        for (let i = low.indexOf(q), n = 0; i >= 0; i = low.indexOf(q, i + q.length), n++) this.hits.push({ m, i, n });
      }
      out.push(h('p', { class: 'note', role: 'status' }, this.hits.length ? t.hits(this.hits.length) : t.noHits));
      this.hits.slice(0, 200).forEach((x, k) => {
        const a = Math.max(0, x.i - 36), text = x.m.text, end = x.i + q.length;
        out.push(h('button', { class: 'it', dir: detectDir(text.slice(a, end + 60)) || null, 'data-on': k === this.hit, onclick: () => { this.hit = k; this.goHit(); } }, h('small', {}, x.m.user ? this.names[0] : this.names[1]), a ? '…' : '', text.slice(a, x.i), h('b', {}, text.slice(x.i, end)), text.slice(end, end + 60)));
      });
      this.markAll(q);
    }
    if (more) out.push(more);
    const sig = out.map((x) => x.textContent).join('|') + this.hit;
    if (box.childNodes.length && sig === this.findSig) return; // nothing new: keep focus and scroll position
    const focused = [...box.children].indexOf(this.shadow.activeElement);
    this.findSig = sig;
    box.replaceChildren(...out);
    if (focused >= 0) box.children[focused]?.focus({ preventScroll: true });
    this.mark();
  }
  get names() { return [this.s.nameMe || this.t.me, this.s.nameModel || this.t.model]; }
  async readAll(btn) {
    btn.disabled = true;
    await this.talk.collect((i, n) => { btn.textContent = this.t.reading(i, n); }, () => ({}));
    this.findSig = null;
    this.renderFind();
  }
  step(d) {
    if (!this.query.trim()) return this.turn(d);
    if (!this.hits?.length) return;
    this.hit = (this.hit + d + this.hits.length) % this.hits.length;
    if (this.hit < 0) this.hit = this.hits.length - 1;
    this.goHit();
  }
  async goHit() {
    const x = this.hits[this.hit];
    if (!x) return;
    this.shadow.querySelectorAll('[data-find] .it').forEach((b, i) => b.toggleAttribute('data-on', i === this.hit));
    this.shadow.querySelector('[data-find] .it[data-on]')?.scrollIntoView({ block: 'nearest' });
    const q = this.query.trim().toLowerCase();
    let ranges = this.ranges(x.m.el, q);
    if (!ranges.length) { this.jump(x.m.el, null, 'instant'); await new Promise((r) => setTimeout(r, 350)); ranges = this.ranges(x.m.el, q); }
    this.markAll(q);
    const r = ranges[Math.min(x.n, ranges.length - 1)];
    if (!r) return this.jump(x.m.el);
    if (globalThis.CSS?.highlights) CSS.highlights.set('ss-found', new Highlight(r));
    this.scrollTo(r.getBoundingClientRect().top, x.m.el, innerHeight / 3);
  }
  ranges(el, q) {
    // A match may cross formatting ("**bold** text"), so search the joined text and map back.
    const nodes = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, (n) => (n.nodeType === 1 ? (n.matches(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP) : NodeFilter.FILTER_ACCEPT));
    let all = '';
    for (let n; (n = w.nextNode());) { nodes.push([all.length, n]); all += n.data.replace(/[\n\t]/g, ' '); }
    const at = (i) => { let k = nodes.length - 1; while (k > 0 && nodes[k][0] > i) k--; return [nodes[k][1], i - nodes[k][0]]; };
    const low = all.toLowerCase(), out = [];
    if (low.length !== all.length) return out;
    for (let i = low.indexOf(q); i >= 0 && out.length < 500; i = low.indexOf(q, i + q.length)) { const r = new Range(), [a, x] = at(i), [b, y] = at(i + q.length - 1); r.setStart(a, x); r.setEnd(b, y + 1); out.push(r); }
    return out;
  }
  markAll(q) { if (globalThis.CSS?.highlights) CSS.highlights.set('ss-find', new Highlight(...turnsOf().flatMap((el) => this.ranges(el, q)))); }
  unmark() { globalThis.CSS?.highlights?.delete('ss-find'); globalThis.CSS?.highlights?.delete('ss-found'); }

  // ---- moving around ------------------------------------------------------
  scrollTo(top, el, room = 76, behavior) {
    const s = scrollerOf(el), base = s === document.scrollingElement ? 0 : s.getBoundingClientRect().top;
    s.scrollBy({ top: top - base - room, behavior: behavior || (this.s.calm || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth') });
  }
  jump(el, head, behavior) {
    const target = () => (head != null && [...el.querySelectorAll('ms-cmark-node :is(h1,h2,h3)')].filter((x) => !x.closest('ms-thought-chunk'))[head]) || el;
    this.scrollTo(target().getBoundingClientRect().top, el, 76, behavior);
    // Messages on the way may change height as they render, so land once more.
    if (behavior !== 'instant') { clearTimeout(this.land); this.land = setTimeout(() => { if (Math.abs(target().getBoundingClientRect().top - (scrollerOf(el).getBoundingClientRect?.().top || 0) - 76) > 40) this.scrollTo(target().getBoundingClientRect().top, el, 76); }, 700); }
  }
  edge(bottom) { const list = turnsOf(); if (!list.length) return; const s = scrollerOf(list[0]); s.scrollTo({ top: bottom ? s.scrollHeight : 0, behavior: this.s.calm ? 'instant' : 'smooth' }); }
  current() { const list = turnsOf().filter((x) => x.querySelector(`${SITE.turnBox}.user`)); if (!list.length) return [list, -1]; const top = Math.max(0, scrollerOf(list[0]).getBoundingClientRect().top); let k = -1; list.forEach((el, i) => { if (el.getBoundingClientRect().top - top <= 90) k = i; }); return [list, k]; }
  /** To my previous or next message. */
  turn(d) {
    const [list, k] = this.current();
    if (!list.length) return;
    let n = k + d;
    if (d < 0 && k >= 0) { const s = scrollerOf(list[k]).getBoundingClientRect().top; if (list[k].getBoundingClientRect().top - s < 40) n = k; } // back to the start of this one first
    if (n < 0) return this.edge(false);
    if (n >= list.length) return this.edge(true);
    this.jump(list[n]);
  }
  markSoon() { if (this.view === 'find') this.markTimer ||= setTimeout(() => { this.markTimer = null; this.mark(); }, 120); }
  mark() {
    const [list, k] = this.current(), id = list[Math.max(0, k)]?.id;
    this.shadow.querySelectorAll('[data-turn]').forEach((b) => { if (b.dataset.turn === id) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
  }

  // ---- export -------------------------------------------------------------
  exporter() {
    const { t } = this, status = h('p', { class: 'note', role: 'status' });
    const run = (make) => async (e) => {
      if (isRunning()) { status.textContent = t.stillRunning; return; }
      const all = [...e.currentTarget.parentNode.querySelectorAll('.btn')];
      all.forEach((b) => { b.disabled = true; });
      try {
        const { messages, missing } = await this.talk.collect((i, n) => { status.textContent = t.reading(i, n); });
        if (!messages.length) { status.textContent = t.noTurns; return; }
        await make(titleOf(), messages);
        status.textContent = missing ? t.partial(missing) : t.exported;
      } catch (err) { console.warn('[StudioStyle] export', err); status.textContent = t.exportFailed; } finally { all.forEach((b) => { b.disabled = false; }); }
    };
    const save = (name, type, text) => { const url = URL.createObjectURL(new Blob([text], { type })), a = h('a', { href: url, download: name }); this.root.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 10000); };
    const file = (title, ext) => `${title.replace(/[\\/:*?"<>|\n]+/g, '-').slice(0, 80)}.${ext}`;
    return [t.export, [h('div', { class: 'pb' }, h('p', { class: 'note' }, t.exportNote),
      h('button', { class: 'btn', 'data-k': 'x-copy', onclick: run(async (ti, m) => navigator.clipboard.writeText(asMarkdown(ti, m, this.names))) }, icon('copy', { size: 18 }), t.copyMd),
      h('button', { class: 'btn', 'data-k': 'x-html', onclick: run((ti, m) => save(file(ti, 'html'), 'text/html', asHtml(ti, m, this.names, this.store.prefs.lang))) }, icon('down', { size: 18 }), t.saveHtml),
      h('button', { class: 'btn', 'data-k': 'x-md', onclick: run((ti, m) => save(file(ti, 'md'), 'text/markdown', asMarkdown(ti, m, this.names))) }, icon('down', { size: 18 }), t.saveMd), status)]];
  }

  // ---- saved prompts ------------------------------------------------------
  snippets() {
    const { t, store } = this, list = store.snippets, now = composerOf()?.value.trim();
    return [t.snippets, [h('div', { class: 'pb' },
      !list.length && h('p', { class: 'note' }, t.snippetsNote),
      ...list.map((x) => h('div', { class: 'snip' }, h('button', { class: 'it', 'data-k': `s-${x.id}`, onclick: () => this.use(x) }, h('span', { dir: 'auto' }, x.name), h('small', { class: 'clamp', dir: detectDir(x.text) || 'auto' }, x.text.slice(0, 140))), this.panel.ib('edit', `${t.edit}: ${x.name}`, () => this.editSnippet(x)), this.panel.ib('trash', `${t.remove}: ${x.name}`, () => { const before = store.snippets; store.setSnippets(before.filter((y) => y.id !== x.id)); this.panel.toast(t.removed(x.name), this.panel.t.undo, () => store.setSnippets(before)); }))),
      h('button', { class: 'btn', 'data-k': 's-new', onclick: () => this.editSnippet({ name: '', text: '' }) }, icon('plus', { size: 18 }), t.newSnippet),
      now && h('button', { class: 'btn', 'data-k': 's-keep', onclick: () => this.editSnippet({ name: '', text: composerOf()?.value.trim() || '' }) }, icon('bookmark', { size: 18 }), t.keepCurrent),
      !list.length && h('button', { class: 'btn', 'data-k': 's-samples', onclick: () => store.setSnippets(t.samples.map(([name, text]) => ({ name, text }))) }, icon('layers', { size: 18 }), t.addSamples))]];
  }
  editSnippet(x) {
    const { t, store } = this;
    const name = h('input', { class: 'input', maxlength: 60, dir: 'auto', placeholder: t.snippetName, 'aria-label': t.snippetName, value: x.name, 'data-k': 'e-name' });
    const text = h('textarea', { class: 'area', dir: 'auto', maxlength: 20000, placeholder: t.snippetText, 'aria-label': t.snippetText, value: x.text, 'data-k': 'e-text' });
    const save = () => { if (!text.value.trim()) return text.focus(); const y = { ...x, name: name.value, text: text.value }; this.view = 'snippets'; store.setSnippets(x.id ? store.snippets.map((s) => (s.id === x.id ? y : s)) : [...store.snippets, y]); };
    this.view = 'edit';
    this.window(x.id ? t.edit : t.newSnippet, [h('div', { class: 'pb' }, name, text, h('p', { class: 'note' }, t.fieldsNote), h('div', { class: 'btns' }, h('button', { class: 'btn main', 'data-k': 'e-save', onclick: save }, t.save), h('button', { class: 'btn', onclick: () => this.show('snippets') }, t.cancel)))], () => this.show('snippets'));
  }
  use(x) {
    const { t } = this, fields = [...new Set([...x.text.matchAll(/\{\{\s*([^{}\n]{1,60}?)\s*\}\}/g)].map((m) => m[1]))];
    const put = (text) => { const box = composerOf(); this.back = null; this.close(); if (!box) return this.panel.toast(t.noComposer); insertText(box, (box.value && !/\s$/.test(box.value.slice(0, box.selectionStart)) && box.selectionStart ? '\n' : '') + text); };
    if (!fields.length) return put(x.text);
    const inputs = fields.map((f) => h('textarea', { class: 'area', style: { minHeight: '52px' }, dir: 'auto', 'aria-label': f, 'data-k': `f-${f}` }));
    const go = () => put(x.text.replace(/\{\{\s*([^{}\n]{1,60}?)\s*\}\}/g, (_, f) => inputs[fields.indexOf(f)].value));
    this.view = 'edit';
    this.window(x.name, [h('div', { class: 'pb' }, fields.map((f, i) => h('label', { style: { display: 'block', marginTop: '8px' } }, f, inputs[i])), h('div', { class: 'btns' }, h('button', { class: 'btn main', 'data-k': 'f-go', onclick: go }, t.insert)))], () => this.show('snippets'));
  }

  // ---- command palette ----------------------------------------------------
  commands() {
    const { t, store, panel } = this, L = (p) => panel.l(p), has = turnsOf().length > 0, s = this.s, by = (id) => SETTINGS.find((d) => d.id === id);
    const c = [], add = (ic, label, hint, run, kb) => c.push({ ic, label, hint, run, kb });
    if (has) { add('list', t.find, t.tools, () => this.show('find'), 'Alt+Shift+O'); add('file', t.export, t.tools, () => this.show('export')); add('prev', t.prevTurn, t.tools, () => this.turn(-1), 'Alt+Shift+↑'); add('next', t.nextTurn, t.tools, () => this.turn(1), 'Alt+Shift+↓'); add('top', t.toTop, t.tools, () => this.edge(false)); add('bottom', t.toBottom, t.tools, () => this.edge(true)); }
    add('bookmark', t.snippets, t.tools, () => this.show('snippets'), 'Alt+Shift+U');
    store.snippets.forEach((x) => add('bookmark', x.name, t.snippetHint, () => this.use(x)));
    add('sliders', panel.t.open, '', () => panel.open(), 'Alt+Shift+S');
    by('mode').options.forEach(([id, n]) => add(id === 'dark' ? 'moon' : 'sun', L(n), L(by('mode').label), () => store.set('mode', id)));
    SETTINGS.filter((d) => d.type === 'toggle').forEach((d) => add('eye', L(d.label), s[d.id] ? t.turnOff : t.turnOn, () => store.set(d.id, !s[d.id]), d.id === 'focus' ? 'Alt+Shift+F' : null));
    add('dice', panel.t.shuffle, L(by('theme').label), () => panel.shuffle());
    PRESETS.forEach((x) => add('palette', L(x.name), panel.t.presets, () => panel.preset(x)));
    THEMES.forEach((x) => add('drop', L(x.name), L(by('theme').label), () => store.set('theme', x.id)));
    if (store.state.profiles.length > 1) store.state.profiles.forEach((p) => add('layers', p.name, panel.t.profiles, () => store.activate(p.id)));
    // The site's own pages.
    const seen = new Set();
    document.querySelectorAll(`${SITE.nav} a[href]`).forEach((a) => { const n = [...a.childNodes].map((x) => (x.nodeType === 1 && x.matches(SITE.icons) ? '' : x.textContent)).join(' ').replace(/\s+/g, ' ').trim(); if (n && n.length < 60 && !seen.has(n) && a.checkVisibility()) { seen.add(n); add('more', store.prefs.lang === 'he' ? translate(n) || n : n, 'AI Studio', () => a.click()); } });
    CATEGORIES.forEach(([id, n, ic]) => add(ic, L(n), t.settings, () => panel.open(id)));
    SETTINGS.filter((d) => !d.when).forEach((d) => add('sliders', L(d.label), L(CATEGORIES.find((x) => x[0] === d.cat)[1]), () => panel.open(d.cat)));
    return c;
  }
  palette() {
    if (!this.on) return;
    if (this.root.querySelector('.pal')) return this.close();
    this.close();
    this.back = document.activeElement;
    this.engine.loadFonts(['heebo', 'inter']);
    const { t } = this, all = this.commands();
    let list = [], at = 0;
    const ls = h('div', { class: 'ls', role: 'listbox', id: 'pl', 'aria-label': t.palette });
    const go = (x) => { this.close(); x.run(); };
    const pick = (i) => { at = i; [...ls.children].forEach((b, k) => { b.toggleAttribute('data-on', k === i); b.setAttribute('aria-selected', String(k === i)); }); ls.children[i]?.scrollIntoView({ block: 'nearest' }); input.setAttribute('aria-activedescendant', `pl-${i}`); };
    const draw = () => {
      const words = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      const score = (x) => { const l = x.label.toLowerCase(), full = `${l} ${(x.hint || '').toLowerCase()}`; return words.every((w) => full.includes(w)) ? (words[0] ? (l.startsWith(words[0]) ? 0 : l.includes(words[0]) ? 1 : 2) : 0) : -1; };
      list = all.map((x) => [score(x), x]).filter(([n]) => n >= 0).sort((a, b) => a[0] - b[0]).slice(0, 60).map((x) => x[1]);
      ls.replaceChildren(...(list.length ? list.map((x, i) => h('button', { class: 'it', role: 'option', id: `pl-${i}`, tabindex: -1, onclick: () => go(x), onpointermove: () => { if (at !== i) pick(i); } }, icon(x.ic, { size: 18, flip: x.ic === 'more' || x.ic === 'list' }), h('span', { dir: 'auto' }, x.label), x.kb ? h('kbd', {}, x.kb) : h('small', {}, x.hint))) : [h('p', { class: 'note', style: { padding: '10px' } }, t.noCommand)]));
      if (list.length) pick(0);
    };
    const input = h('input', { class: 'input', role: 'combobox', 'aria-expanded': 'true', 'aria-controls': 'pl', placeholder: t.paletteHint, 'aria-label': t.paletteHint, 'data-k': 'pal', oninput: draw, onkeydown: (e) => {
      const d = { ArrowDown: 1, ArrowUp: -1 }[e.key];
      if (d && list.length) { e.preventDefault(); pick((at + d + list.length) % list.length); } else if (e.key === 'Enter' && list[at]) { e.preventDefault(); go(list[at]); } else if (e.key === 'Tab') e.preventDefault();
    } });
    const pal = h('div', { class: 'pal', role: 'dialog', 'aria-modal': 'true', 'aria-label': t.palette, onpointerdown: (e) => { if (e.target === pal) { e.preventDefault(); this.close(); } } }, h('div', { class: 'box' }, h('div', { class: 'q' }, input), ls));
    this.root.append(pal);
    draw();
    input.focus();
  }
}
