import { sanitizeSettings, withDefaults, isDefault, sanitizeValue } from './schema.js';

export const STORAGE_KEY = 'studiostyle';
export const FORMAT = 'studiostyle';
export const VERSION = 1;

export const PREFS = {
  lang: ['he', 'en'], enabled: [true, false], panelSide: ['auto', 'left', 'right'], launcher: [true, false],
  shortcuts: [true, false], updates: [true, false], welcomed: [false, true],
};
const defPrefs = () => ({ ...Object.fromEntries(Object.entries(PREFS).map(([k, v]) => [k, v[0]])), launcherY: 62 });
const uid = () => Math.random().toString(36).slice(2, 10);
const cleanName = (n, fallback) => (typeof n === 'string' && n.trim() ? n.trim().slice(0, 60) : fallback);

export function normalizeState(raw) {
  const prefs = defPrefs();
  for (const k in PREFS) if (PREFS[k].includes(raw?.prefs?.[k])) prefs[k] = raw.prefs[k];
  const y = raw?.prefs?.launcherY;
  if (typeof y === 'number' && y >= 5 && y <= 95) prefs.launcherY = y;
  const seen = new Set();
  let profiles = (Array.isArray(raw?.profiles) ? raw.profiles : []).filter((p) => p && typeof p === 'object').map((p) => {
    let id = typeof p.id === 'string' && /^[\w-]{1,40}$/.test(p.id) ? p.id : uid();
    if (seen.has(id)) id = uid();
    seen.add(id);
    return { id, name: cleanName(p.name, 'StudioStyle'), s: sanitizeSettings(p.s) };
  });
  if (!profiles.length) profiles = [{ id: 'main', name: prefs.lang === 'en' ? 'My design' : 'העיצוב שלי', s: {} }];
  const active = profiles.some((p) => p.id === raw?.active) ? raw.active : profiles[0].id;
  return { v: VERSION, rev: raw?.rev || 0, prefs, active, profiles, snippets: cleanSnippets(raw?.snippets) };
}

/** Saved prompts belong to the user, not to a design, so all profiles share them. */
export const cleanSnippets = (list) => (Array.isArray(list) ? list : []).filter((x) => x && typeof x.text === 'string' && x.text.trim()).slice(0, 300)
  .map((x) => ({ id: typeof x.id === 'string' && /^[\w-]{1,40}$/.test(x.id) ? x.id : uid(), name: cleanName(x.name, x.text.trim().split('\n')[0].slice(0, 40)), text: x.text.slice(0, 20000) }));

const CODE = 'SS1-';
/** A design as one line of text, for pasting in a chat or on another computer. Custom CSS is never included. */
export function toCode({ name, s }) {
  const { customCss, ...rest } = s;
  return CODE + btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify([name, rest])))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
export function fromCode(text) {
  try {
    const c = text.trim();
    if (!c.startsWith(CODE)) throw 0;
    const [name, s] = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(c.slice(CODE.length).replace(/-/g, '+').replace(/_/g, '/')), (x) => x.charCodeAt(0))));
    const clean = sanitizeSettings(s); delete clean.customCss;
    return { name: cleanName(name, 'StudioStyle'), s: clean };
  } catch { throw new Error('format'); }
}

/** Parse an exported file. Throws Error('format') or Error('newer'). */
export function parseImport(text) {
  let d;
  try { d = JSON.parse(text); } catch { throw new Error('format'); }
  if (!d || d.format !== FORMAT || !Array.isArray(d.profiles) || !d.profiles.length) throw new Error('format');
  if (d.version > VERSION) throw new Error('newer');
  const profiles = d.profiles.filter((p) => p && typeof p === 'object').slice(0, 100).map((p) => ({ name: cleanName(p.name, 'StudioStyle'), s: sanitizeSettings(p.s) }));
  if (!profiles.length) throw new Error('format');
  return { profiles, snippets: cleanSnippets(d.snippets), hasCss: profiles.some((p) => p.s.customCss) };
}

export const serialize = (profiles, snippets = []) => JSON.stringify({ format: FORMAT, version: VERSION, profiles: profiles.map(({ name, s }) => ({ name, s })), ...(snippets.length ? { snippets: snippets.map(({ name, text }) => ({ name, text })) } : {}) }, null, 2);

/**
 * backend: { get(): Promise<any>, set(value): Promise<void>, onChange(cb): void }
 * The same store runs in the content script, the userscript and the extension popup.
 */
export class Store {
  constructor(backend) {
    this.backend = backend;
    this.listeners = new Set();
    this.undoStack = [];
    this.state = normalizeState(null);
    this.timer = null;
  }

  async load() {
    let raw = null;
    try { raw = await this.backend.get(); } catch (e) { console.warn('[StudioStyle] cannot read settings', e); }
    this.state = normalizeState(raw);
    this.backend.onChange?.((v) => {
      if (!v || v.rev === this.state.rev) return;
      clearTimeout(this.timer); // another tab wrote later; its version wins
      this.timer = null;
      this.state = normalizeState(v);
      this.undoStack = [];
      this.emit('external');
    });
    return this;
  }

  subscribe(fn) { this.listeners.add(fn); return () => this.listeners.delete(fn); }
  emit(why) { for (const f of [...this.listeners]) f(this.state, why); }

  get prefs() { return this.state.prefs; }
  get profile() { return this.state.profiles.find((p) => p.id === this.state.active); }
  get settings() { return withDefaults(this.profile.s); }

  touch(why) {
    this.state.rev = Date.now() + Math.random();
    this.emit(why);
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.flush(), 200);
  }
  async flush() {
    if (!this.timer) return;
    clearTimeout(this.timer);
    this.timer = null;
    try { await this.backend.set(JSON.parse(JSON.stringify(this.state))); this.emit('saved'); } catch (e) { console.warn('[StudioStyle] cannot save settings', e); this.emit('save-failed'); }
  }

  remember(tag) {
    const last = this.undoStack.at(-1);
    // Dragging a slider is one step, not a hundred.
    if (tag && last?.tag === tag && Date.now() - last.at < 1200) { last.at = Date.now(); return; }
    this.undoStack.push({ tag, at: Date.now(), profiles: JSON.stringify(this.state.profiles), active: this.state.active });
    if (this.undoStack.length > 60) this.undoStack.shift();
  }
  get canUndo() { return this.undoStack.length > 0; }
  undo() {
    const u = this.undoStack.pop();
    if (!u) return false;
    this.state.profiles = JSON.parse(u.profiles);
    this.state.active = u.active;
    this.touch('undo');
    return true;
  }

  get snippets() { return this.state.snippets; }
  setSnippets(list) { this.state.snippets = cleanSnippets(list); this.touch('snippets'); }

  setPref(k, v) { this.state.prefs[k] = v; this.touch('pref'); }

  set(id, value) {
    const v = sanitizeValue(id, value);
    if (v === undefined) return false;
    this.remember(id);
    if (isDefault(id, v)) delete this.profile.s[id]; else this.profile.s[id] = v;
    this.touch('set');
    return true;
  }
  patch(values) { this.remember(); Object.assign(this.profile.s, sanitizeSettings(values)); this.touch('set'); }
  replace(values) { this.remember(); this.profile.s = sanitizeSettings(values); this.touch('set'); }
  reset(ids) { this.remember(); for (const id of ids) delete this.profile.s[id]; this.touch('set'); }

  activate(id) { if (this.state.profiles.some((p) => p.id === id)) { this.state.active = id; this.touch('profile'); } }
  cycle() { const l = this.state.profiles; this.activate(l[(l.findIndex((p) => p.id === this.state.active) + 1) % l.length].id); return this.profile; }
  add(name, s = {}) { this.remember(); const p = { id: uid(), name: cleanName(name, 'StudioStyle'), s: sanitizeSettings(s) }; this.state.profiles.push(p); this.state.active = p.id; this.touch('profile'); return p; }
  rename(id, name) { const p = this.state.profiles.find((x) => x.id === id); if (p) { this.remember(); p.name = cleanName(name, p.name); this.touch('profile'); } }
  remove(id) {
    if (this.state.profiles.length < 2) return false;
    this.remember();
    this.state.profiles = this.state.profiles.filter((p) => p.id !== id);
    if (this.state.active === id) this.state.active = this.state.profiles[0].id;
    this.touch('profile');
    return true;
  }
}
