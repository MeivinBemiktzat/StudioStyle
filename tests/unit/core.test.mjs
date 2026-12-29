import test from 'node:test';
import assert from 'node:assert/strict';
import { contrast } from '../../src/core/color.js';
import { THEMES, SYNTAX, palette, paletteFor, grow, hsl } from '../../src/core/themes.js';
import { detectDir } from '../../src/core/bidi.js';
import { SETTINGS, CATEGORIES, DEFAULTS, PRESETS, sanitizeSettings, sanitizeValue, withDefaults, resolveMode } from '../../src/core/schema.js';
import { HIDEABLE } from '../../src/core/site.js';
import { buildCSS } from '../../src/core/css.js';
import { Store, normalizeState, parseImport, serialize, toCode, fromCode } from '../../src/core/store.js';
import { mirrorStyle, flipTransform } from '../../src/core/mirror.js';
import { TSTR } from '../../src/ui/tool-strings.js';
import { translate, translateFixed, HE, HE_PATTERNS } from '../../src/core/hebrew-ui.js';
import { STR } from '../../src/ui/strings.js';
import { isNewer } from '../../src/core/update.js';

test('every theme is readable in light and dark', () => {
  for (const t of THEMES) for (const m of ['light', 'dark']) {
    const p = palette(t.id, m), at = `${t.id}/${m}`;
    for (const bg of [p.bg, p.surface, p.sidebar]) {
      assert.ok(contrast(p.text, bg) >= 7, `${at} text`);
      assert.ok(contrast(p.muted, bg) >= 4.5, `${at} muted ${contrast(p.muted, bg)}`);
    }
    assert.ok(contrast(p.userText, p.userBg) >= 7, `${at} user`);
    assert.ok(contrast(p.modelText, p.modelBg) >= 7, `${at} model`);
    assert.ok(contrast(p.link, p.bg) >= 4.5 && contrast(p.link, p.userBg) >= 4.5, `${at} link`);
    assert.ok(contrast(p.onAccent, p.accent) >= 4.5, `${at} accent ${contrast(p.onAccent, p.accent)}`);
    assert.ok(contrast(p.text, p.codeBg) >= 7, `${at} code`);
  }
});

test('direction follows the dominant language, not the first letter', () => {
  const cases = [
    ['שלום עולם', 'rtl'], ['Hello world', 'ltr'],
    ['React היא ספרייה לבניית ממשקים', 'rtl'], ['Python היא שפה קלה', 'rtl'],
    ['The Hebrew word שלום means peace and is used as a greeting', 'ltr'],
    ['ראו https://example.com/a/very/long/address/that/is/latin/only', 'rtl'],
    ['הפקודה `npm install --save-dev something-long`', 'rtl'],
    ['123 + 456', null], ['', null],
  ];
  for (const [t, d] of cases) assert.equal(detectDir(t), d, t);
  assert.equal(detectDir('React היא', 'auto'), 'ltr');
  assert.equal(detectDir('hello', 'rtl'), 'rtl');
});

test('schema is complete in both languages', () => {
  const cats = new Set(CATEGORIES.map((c) => c[0]));
  const both = (l, at) => { assert.equal(l?.length, 2, at); assert.ok(l[0].trim() && l[1].trim(), at); };
  for (const d of SETTINGS) {
    assert.ok(cats.has(d.cat), d.id); both(d.label, d.id); if (d.help) both(d.help, d.id);
    for (const [o, l] of d.options || []) both(l, `${d.id}.${o}`);
    assert.deepEqual(sanitizeValue(d.id, d.def), d.def, `default of ${d.id}`);
  }
  for (const h of HIDEABLE) both(h[1], h[0]);
  const keys = (o) => Object.keys(o).sort();
  assert.deepEqual(keys(STR.he), keys(STR.en));
  for (const k in STR.he) assert.equal(typeof STR.he[k], typeof STR.en[k], k);
});

test('presets survive validation unchanged', () => { for (const p of PRESETS) for (const k in p.s) assert.deepEqual(sanitizeSettings(p.s)[k] ?? DEFAULTS[k], p.s[k], `${p.id}.${k}`); });

test('hostile or broken settings are rejected', () => {
  const s = sanitizeSettings({ theme: 'nope', radius: 9999, msgSize: 'big', colors: { light: { bg: 'red;}body{x', text: '#ABC' } }, customHide: ['a{}', '.ok', '.x;y', 5], bgImage: 'javascript:alert(1)', junk: 1, __proto__: { theme: 'olive' } });
  assert.deepEqual(s, { radius: 28, colors: { light: { text: '#aabbcc' }, dark: {} }, customHide: ['.ok'] });
  assert.equal(sanitizeValue('bgImage', 'https://a.b/x.png")}body{'), undefined);
});

test('stylesheets are balanced for every option', () => {
  const ok = (s, at) => { const c = buildCSS(withDefaults(s)); assert.equal(c.split('{').length, c.split('}').length, at); assert.ok(!/undefined|NaN|\[object|null/.test(c), at + ': ' + c.match(/.{40}(undefined|NaN|\[object|null).{40}/)?.[0]); return c; };
  ok({}, 'defaults');
  for (const d of SETTINGS) {
    if (d.type === 'choice') for (const [o] of d.options) ok({ [d.id]: o }, `${d.id}=${o}`);
    if (d.type === 'range') for (const v of [d.min, d.max]) ok({ [d.id]: v }, `${d.id}=${v}`);
    if (d.type === 'toggle') ok({ [d.id]: true }, d.id);
  }
  for (const p of PRESETS) ok(p.s, p.id);
  ok({ hide: HIDEABLE.map((h) => h[0]), customHide: ['[data-x="a,b"]'] }, 'hide');
  for (const id in SYNTAX) ok({ syntax: id }, id);
});

test('the original look adds no colours', () => {
  const c = buildCSS(withDefaults({ theme: 'none', fontHe: 'site', msgDir: 'site', inputDir: 'site' }));
  assert.ok(!c.includes('--v4-bg-stage') && !c.includes('font-family'));
});

const memory = (v = null) => { let cb; return { v, writes: 0, async get() { return this.v; }, async set(x) { this.v = x; this.writes++; }, onChange(f) { cb = f; }, push(x) { cb(x); } }; };

test('profiles: edit, undo, switch, persist, reload', async () => {
  const b = memory(), s = await new Store(b).load();
  s.set('theme', 'olive'); s.set('radius', 4); s.set('radius', 5); s.set('radius', 6);
  assert.equal(s.undoStack.length, 2, 'dragging is a single undo step');
  s.undo(); assert.equal(s.settings.radius, null); assert.equal(s.settings.theme, 'olive');
  const p = s.add('שני', { theme: 'mint' }); assert.equal(s.settings.theme, 'mint');
  s.cycle(); assert.equal(s.settings.theme, 'olive');
  assert.ok(s.remove(p.id)); assert.equal(s.remove(s.profile.id), false, 'the last profile stays');
  await s.flush();
  const again = await new Store(memory(b.v)).load();
  assert.equal(again.settings.theme, 'olive');
});

test('changes from another tab are adopted and not echoed back', async () => {
  const b = memory(), s = await new Store(b).load();
  s.set('theme', 'rose');
  b.push({ ...s.state, rev: 1, profiles: [{ id: 'main', name: 'x', s: { theme: 'sky' } }] });
  await new Promise((r) => setTimeout(r, 260));
  assert.equal(s.settings.theme, 'sky'); assert.equal(b.writes, 0);
});

test('export and import round-trip; bad files fail cleanly', () => {
  const out = serialize([{ name: 'עיצוב', s: { theme: 'mint', customCss: 'a{}' } }]);
  const r = parseImport(out);
  assert.deepEqual(r.profiles, [{ name: 'עיצוב', s: { theme: 'mint', customCss: 'a{}' } }]); assert.ok(r.hasCss);
  for (const bad of ['', '{}', '[]', 'null', '{"format":"studiostyle","version":1,"profiles":[]}', '{"format":"studiostyle","version":1,"profiles":[null]}']) assert.throws(() => parseImport(bad), /format/);
  assert.throws(() => parseImport('{"format":"studiostyle","version":99,"profiles":[{}]}'), /newer/);
});

test('corrupt storage falls back to a working state', () => {
  for (const x of [null, 5, 'x', { profiles: 'x' }, { profiles: [null, { id: '"><', s: 3 }], active: 'gone' }]) { const n = normalizeState(x); assert.ok(n.profiles.length); assert.ok(n.profiles.some((p) => p.id === n.active)); }
});

test('interface translation is exact-match only', () => {
  assert.equal(translate(' Run settings '), ' הגדרות הרצה '); assert.equal(translate('Run settings please'), null); assert.equal(translate('constructor'), null);
  for (const [k, v] of Object.entries(HE)) assert.ok(v.trim(), k);
});

test('interface translation: tails, counts, dates, clean output', () => {
  for (const [en, he] of [['Settings:', 'הגדרות:'], ['1,204 tokens', '1,204 אסימונים'], ['1 token', 'אסימון אחד'], ['2 days ago', 'לפני יומיים'], ['Updated Jan 3, 2026', 'עודכן ב-3 בינואר 2026']]) assert.equal(translate(en), he, en);
  assert.equal(translate('Things I bought By the river, and more. Then'), null);
  assert.equal(translateFixed('Settings'), null); assert.equal(translateFixed('Untitled prompt'), 'הנחיה ללא שם');
  for (const [en, he] of HE_PATTERNS) { const n = (en.match(/\{[nd*]\}/g) || []).length; for (const [, i] of he.matchAll(/\{(\d)\}/g)) assert.ok(+i < n, en); }
  for (const he of Object.values(HE)) assert.equal(translate(he) === null || /[A-Za-z]{2}/.test(he), true, he);
});

test('mirroring swaps sides and is its own inverse', () => {
  const style = (o) => ({ m: new Map(Object.entries(o)), getPropertyValue(p) { return this.m.get(p) || ''; }, getPropertyPriority() { return ''; }, setProperty(p, v) { this.m.set(p, v); }, removeProperty(p) { this.m.delete(p); } });
  const src = { left: '12px', 'margin-right': '4px', 'text-align': 'left', padding: '1px var(--a) 2px var(--b)', transform: 'translateX(calc(50% - 2px)) rotate(90deg)', 'border-radius': 'var(--r) 0 0 var(--r)' };
  const s = style(src);
  assert.ok(mirrorStyle(s));
  assert.deepEqual(Object.fromEntries(s.m), { right: '12px', 'margin-left': '4px', 'text-align': 'right', padding: '1px var(--b) 2px var(--a)', transform: 'translateX(calc(-1 * (50% - 2px))) rotate(90deg)', 'border-radius': '0 var(--r) var(--r) 0' });
  assert.equal(flipTransform('translate(-50%, 10px)'), 'translate(50%, 10px)');
  assert.equal(mirrorStyle(style({ left: '0px', right: '0px', color: 'red' })), false);
});

test('a theme grown from any color is readable', () => {
  for (let h = 0; h < 360; h += 15) for (const [s, l] of [[1, 0.5], [0.5, 0.3], [0.9, 0.85], [0, 0.5], [0.6, 0.08]]) for (const tone of ['calm', 'soft', 'vivid']) for (const m of ['light', 'dark']) {
    const seed = hsl(h, s, l), p = paletteFor({ theme: 'own', seed, seedTone: tone, colors: {} }, m), at = `${seed} ${tone} ${m}`;
    for (const bg of [p.bg, p.surface, p.sidebar]) { assert.ok(contrast(p.text, bg) >= 7, `${at} text`); assert.ok(contrast(p.muted, bg) >= 4.5, `${at} muted`); assert.ok(contrast(p.link, bg) >= 4.4, `${at} link`); }
    assert.ok(contrast(p.userText, p.userBg) >= 7, `${at} mine`); assert.ok(contrast(p.onAccent, p.accent) >= 4.4, `${at} button`);
  }
  assert.equal(grow('nonsense').light.length, 6);
});

test('light and dark by time of day, across midnight too', () => {
  const at = (h, a, b) => resolveMode({ mode: 'time', dayStart: a, dayEnd: b }, 'x', new Date(2026, 0, 1, h));
  assert.deepEqual([6, 7, 18, 19].map((h) => at(h, null, null)), ['dark', 'light', 'light', 'dark']);
  assert.deepEqual([21, 22, 2, 5].map((h) => at(h, 22, 5)), ['dark', 'light', 'light', 'dark']);
  assert.equal(resolveMode({ mode: 'system' }, 'dark'), 'dark');
});

test('design codes travel without CSS and reject rubbish', () => {
  const code = toCode({ name: 'הכחול שלי', s: { theme: 'own', seed: '#123456', customCss: 'body{}' } });
  assert.deepEqual(fromCode(` ${code}\n`), { name: 'הכחול שלי', s: { theme: 'own', seed: '#123456' } });
  for (const bad of ['', 'SS1-', 'SS1-!!!', 'hello', code.slice(0, 20)]) assert.throws(() => fromCode(bad), /format/);
});

test('saved prompts are validated, exported and imported', () => {
  const st = normalizeState({ snippets: [{ name: 'א', text: 'שלום' }, { text: ' ' }, 5, { text: 'שורה\nשנייה' }] });
  assert.deepEqual(st.snippets.map((x) => x.name), ['א', 'שורה']);
  assert.deepEqual(parseImport(serialize([{ name: 'p', s: {} }], st.snippets)).snippets.map((x) => x.text), ['שלום', 'שורה\nשנייה']);
  const keys = (o) => Object.keys(o).sort(); assert.deepEqual(keys(TSTR.he), keys(TSTR.en));
});

test('settings from version 1 keep my messages on the side they were', () => {
  assert.equal(sanitizeSettings({ userAlign: 'start', siteDir: 'rtl' }).userAlign, 'right'); assert.equal(sanitizeSettings({ userAlign: 'start' }).userAlign, 'left'); assert.equal(sanitizeSettings({ userAlign: 'end' }).userAlign, 'right');
});

test('version comparison', () => { assert.ok(isNewer('1.10.0', '1.9.9')); assert.ok(!isNewer('1.0.0', '1.0.0')); assert.ok(!isNewer('1.0.0', '1.0.1')); });
