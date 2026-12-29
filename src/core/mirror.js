/**
 * Mirrors AI Studio's own stylesheets for a right-to-left interface.
 *
 * `direction: rtl` turns text and flex rows around, but the site positions a great deal with physical properties
 * (`left`, `margin-right`, `translateX`…), which stay where they were. Patching those one by one would always miss some,
 * so every rule the site loads is rewritten to its mirror image, and restored exactly when RTL is switched off.
 */
const SIDES = [
  ['left', 'right'], ['margin-left', 'margin-right'], ['padding-left', 'padding-right'],
  ['border-left-width', 'border-right-width'], ['border-left-style', 'border-right-style'], ['border-left-color', 'border-right-color'],
  ['border-top-left-radius', 'border-top-right-radius'], ['border-bottom-left-radius', 'border-bottom-right-radius'],
  ['scroll-margin-left', 'scroll-margin-right'], ['scroll-padding-left', 'scroll-padding-right'],
];
const KEYWORDS = ['text-align', 'float', 'clear'];
// Shorthands that hold var() cannot be read side by side; those with four values are swapped as text.
const FOUR = ['margin', 'padding', 'inset', 'border-width', 'border-style', 'border-color'];
const SHORT = ['border-left', 'border-right'];
// Already direction-aware, left-to-right by nature, positioned by script, or ours.
const SKIP = /\[dir|:dir\(|studiostyle|data-ss-|studio-style|\.cdk-(?:overlay|global|visually|drag|virtual)|\.katex|\.hljs|monaco|\.cm-|CodeMirror|\.token\.|m[a-z]{2}-(?:mdc-)?(?:slider|switch|slide-toggle|linear-progress|circular-progress|progress|spinner|ripple)|waveform|(?:^|[\s,])(?:pre|code)\b/i;

/** Split a CSS value at top-level spaces or commas. */
function split(v, sep) {
  const out = []; let d = 0, cur = '';
  for (const c of v) {
    if (c === '(') d++; else if (c === ')') d--;
    if (!d && (sep === ' ' ? /\s/.test(c) : c === sep)) { if (cur.trim()) out.push(cur.trim()); cur = ''; } else cur += c;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
export const negate = (v) => {
  const t = v.trim();
  if (/^[+-]?0(?:[a-z%]*)$/i.test(t)) return t;
  if (/^-[\d.]/.test(t)) return t.slice(1);
  if (/^\+?[\d.]/.test(t)) return `-${t.replace(/^\+/, '')}`;
  return `calc(-1 * ${/^calc\(/.test(t) ? t.slice(4) : t})`;
};
// Rotations stay: on a mirrored arrow icon the original angle already gives the mirrored picture.
export const flipTransform = (v) => v.replace(/\b(translate(?:X|3d)?)\(((?:[^()]|\((?:[^()]|\([^()]*\))*\))*)\)/g, (all, fn, args) => {
  const a = split(args, ',');
  a[0] = negate(a[0]);
  return `${fn}(${a.join(', ')})`;
});
const swapFour = (v) => { const p = split(v, ' '); return p.length === 4 && p[1] !== p[3] ? [p[0], p[3], p[2], p[1]].join(' ') : null; };
const swapRadius = (v) => {
  const halves = split(v, '/').map((h) => { const p = split(h, ' '); return p.length === 4 ? [p[1], p[0], p[3], p[2]] : p.length === 3 ? [p[1], p[0], p[1], p[2]] : p.length === 2 ? [p[1], p[0]] : p; });
  const out = halves.map((h) => h.join(' ')).join(' / ');
  return out === v ? null : out;
};

/** Mirror one declaration block in place. Returns true when something changed. */
export function mirrorStyle(s) {
  const get = (p) => [s.getPropertyValue(p), s.getPropertyPriority(p)];
  const writes = [];
  const put = (p, [v, i]) => writes.push([p, v, i]);
  for (const [a, b] of SIDES) { const x = get(a), y = get(b); if (x[0] !== y[0] || x[1] !== y[1]) { put(a, y); put(b, x); } }
  for (const p of KEYWORDS) { const [v, i] = get(p); if (v === 'left' || v === 'right') put(p, [v === 'left' ? 'right' : 'left', i]); }
  for (const p of FOUR) { const [v, i] = get(p); if (v.includes('var(')) { const f = swapFour(v); if (f) put(p, [f, i]); } }
  { const x = get(SHORT[0]), y = get(SHORT[1]); if ((x[0].includes('var(') || y[0].includes('var(')) && x[0] !== y[0]) { put(SHORT[0], y); put(SHORT[1], x); } }
  { const [v, i] = get('border-radius'); if (v.includes('var(')) { const f = swapRadius(v); if (f) put('border-radius', [f, i]); } }
  { const [v, i] = get('transform'); if (v && v !== 'none') { const f = flipTransform(v); if (f !== v) put('transform', [f, i]); } }
  { const [v, i] = get('translate'); if (v && v !== 'none') { const p = split(v, ' '); p[0] = negate(p[0]); put('translate', [p.join(' '), i]); } }
  { const [v, i] = get('transform-origin'); if (/\b(left|right)\b/.test(v)) put('transform-origin', [v.replace(/\b(left|right)\b/g, (x) => (x === 'left' ? 'right' : 'left')), i]); }
  if (!writes.length) return false;
  // Removals first: clearing a side after writing its twin could undo a shared shorthand.
  for (const [p, v] of writes) if (!v) s.removeProperty(p);
  for (const [p, v, i] of writes) if (v) s.setProperty(p, v, i);
  return true;
}

export class Mirror {
  constructor(doc = document) { this.doc = doc; this.on = false; this.reset(); }
  reset() { this.done = new WeakSet(); this.undo = []; this.links = new Map(); this.waiting = new WeakSet(); }

  set(on) {
    if (on === this.on) return;
    this.on = on;
    if (on) return this.scan();
    for (const { rule, css } of this.undo) { try { rule.style.cssText = css; } catch { /* the sheet is gone */ } }
    for (const [link, copy] of this.links) { copy?.remove(); link.disabled = false; }
    this.reset();
  }

  /** Mirror every stylesheet not handled yet. Cheap when there is nothing new. */
  scan() {
    if (!this.on) return;
    // Sheets still on their way are handled as soon as they arrive.
    for (const l of this.doc.querySelectorAll('link[rel~="stylesheet"]')) if (!l.sheet && !this.waiting.has(l)) { this.waiting.add(l); l.addEventListener('load', () => this.scan(), { once: true }); }
    if (this.undo.length > 40000) this.undo = this.undo.filter(({ rule }) => rule.parentStyleSheet?.ownerNode?.isConnected ?? true);
    for (const sheet of [...this.doc.styleSheets, ...(this.doc.adoptedStyleSheets || [])]) {
      if (this.done.has(sheet)) continue;
      const own = sheet.ownerNode;
      if (own?.id === 'studiostyle-css' || own?.dataset?.ssFont || own?.dataset?.ssMirror) { this.done.add(sheet); continue; }
      let rules;
      try { rules = sheet.cssRules; } catch { this.done.add(sheet); if (own?.localName === 'link') this.copy(own); continue; }
      this.done.add(sheet);
      this.walk(rules);
    }
    for (const link of this.links.keys()) if (!link.isConnected) { this.links.get(link)?.remove(); this.links.delete(link); }
  }

  walk(rules, inherited = false) {
    for (const rule of rules) {
      const type = rule.constructor.name;
      if (type === 'CSSKeyframesRule') { if (!SKIP.test(rule.name)) for (const k of rule.cssRules) this.flip(k); continue; }
      const skip = inherited || (rule.selectorText != null && SKIP.test(rule.selectorText));
      if (rule.style && !skip && (type === 'CSSStyleRule' || type === 'CSSNestedDeclarations')) this.flip(rule);
      if (rule.cssRules?.length) this.walk(rule.cssRules, skip);
    }
  }
  flip(rule) {
    const css = rule.style.cssText;
    if (!/left|right|translate|margin|padding|inset|border|radius/.test(css)) return;
    if (mirrorStyle(rule.style)) this.undo.push({ rule, css });
  }

  /** The main stylesheet comes from another origin and cannot be edited, so a mirrored copy takes its place. */
  async copy(link) {
    if (this.links.has(link) || !/gstatic\.com\/_\/|aistudio\.google\.com/.test(link.href)) return; // fonts and the like have nothing to mirror
    this.links.set(link, null);
    try {
      const r = await fetch(link.href);
      if (!r.ok) throw new Error(String(r.status));
      const css = (await r.text()).replace(/url\((['"]?)(?!['"]?(?:data:|https?:|\/\/|#))([^'")]+)\1\)/g, (_, _q, u) => `url("${new URL(u, link.href)}")`);
      if (!this.on || !link.isConnected) return;
      const style = this.doc.createElement('style');
      style.dataset.ssMirror = '';
      style.textContent = css;
      link.after(style);
      this.walk(style.sheet.cssRules);
      link.disabled = true;
      this.links.set(link, style);
    } catch (e) { console.warn('[StudioStyle] main stylesheet left unmirrored', e); }
  }
}
