import { HE, HE_PATTERNS } from './he-dict.js';
export { HE, HE_PATTERNS };

/** Directional Material Symbols, mirrored when the interface runs right to left. */
export const FLIP_ICONS = new Set(['arrow_back', 'arrow_forward', 'arrow_left_alt', 'arrow_right_alt', 'chevron_left', 'chevron_right', 'chevron_forward', 'chevron_backward', 'arrow_right', 'arrow_left', 'keyboard_arrow_right', 'keyboard_arrow_left', 'keyboard_double_arrow_left', 'keyboard_double_arrow_right', 'left_panel_close', 'left_panel_open', 'right_panel_close', 'right_panel_open', 'dock_to_left', 'dock_to_right', 'menu_open', 'send', 'undo', 'redo', 'reply', 'format_list_bulleted', 'format_align_left', 'notes', 'subject', 'short_text', 'segment', 'arrow_back_ios', 'arrow_forward_ios', 'navigate_next', 'navigate_before', 'first_page', 'last_page', 'logout', 'login', 'open_in_new', 'arrow_outward', 'north_east', 'call_made', 'subdirectory_arrow_right', 'trending_flat', 'prompt_suggestion', 'text_snippet_forward', 'start', 'input', 'output', 'exit_to_app']);

/** Lookup key: one space, lower case, plain quotes and dots. */
export const normal = (t) => t.replace(/\s+/g, ' ').trim().toLowerCase().replaceAll('’', "'").replaceAll('…', '...');

const MONTHS = ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'];
const DATE = '(?:(?:mon|tue|wed|thu|fri|sat|sun)[a-z]*,? )?(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\\.? \\d{1,2}(?:, \\d{4})?(?:,? (?:at )?\\d{1,2}:\\d{2}(?::\\d{2})?(?: ?[ap]m)?)?';
const ONLY_DATE = new RegExp(`^${DATE}$`);
const ONLY_TIME = /^(\d{1,2}):(\d{2})(?::\d{2})? ?([ap])m$/;
const clock = (h, m, ap) => `${ap ? (+h % 12) + (ap === 'p' ? 12 : 0) : +h}:${m}`;
export function hebrewDate(d) {
  const m = normal(d).match(/(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.? (\d{1,2})(?:, (\d{4}))?(?:,? (?:at )?(\d{1,2}):(\d{2})(?::\d{2})?(?: ?([ap])m)?)?/);
  if (!m) return d;
  const month = MONTHS['janfebmaraprmayjunjulaugsepoctnovdec'.indexOf(m[1]) / 3];
  return `${m[2]} ב${month}${m[3] ? ` ${m[3]}` : ''}${m[4] ? `, ${clock(m[4], m[5], m[6])}` : ''}`;
}

let patterns;
const compile = () => HE_PATTERNS.map(([en, he]) => {
  const kinds = [];
  const src = normal(en).replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\{(n|d|\\\*)\}/g, (_, k) => { kinds.push(k === 'n' || k === 'd' ? k : '*'); return k === 'n' ? '([\\d.,]+[kmb]?)' : k === 'd' ? `(${DATE})` : '(.+?)'; });
  return { re: new RegExp(`^${src}$`, 'i'), he, kinds, weight: en.replace(/\{.\}/g, '').length - 0.1 * en.split('{*}').length };
}).sort((a, b) => b.weight - a.weight); // the most specific pattern first

// The same label is written with and without a colon, a full stop, dots or a required-field star.
const TAILS = [[/\s*\*$/, ' *'], [/\s*\.\.\.$/, '…'], [/\s*:$/, ':'], [/\s*\.$/, '.'], [/\s*\($/, ' (']];

function find(text) {
  const key = normal(text);
  const exact = (k) => (Object.hasOwn(HE, k) ? HE[k] : null);
  let he = exact(key);
  if (he) return he;
  for (const [re, tail] of TAILS) if (re.test(key)) { he = exact(key.replace(re, '')); if (he) return he.replace(/[.:…]$/, '') + tail; }
  for (const t of ['.', '...', ':']) { he = exact(key + t); if (he) return he.replace(/[.:…]+$/, ''); }
  if (ONLY_DATE.test(key)) return hebrewDate(key);
  const time = key.match(ONLY_TIME); if (time) return clock(time[1], time[2], time[3]);
  patterns ||= compile();
  const flat = text.replace(/\s+/g, ' ').trim().replaceAll('’', "'").replaceAll('…', '...');
  for (const p of patterns) {
    const m = flat.match(p.re);
    // A short pattern such as "By {*}" must not swallow a whole sentence.
    if (m && p.weight < 14 && p.kinds.some((k, i) => k === '*' && (m[i + 1].length > 34 || /[,.!?] /.test(m[i + 1])))) continue;
    if (m) return p.he.replace(/\{(\d)\}/g, (_, i) => (p.kinds[i] === 'd' ? hebrewDate(m[+i + 1]) : p.kinds[i] === 'n' ? m[+i + 1] : exact(normal(m[+i + 1])) || m[+i + 1]));
  }
  return null;
}

const cache = new Map();
/** Hebrew for one interface text, keeping its outer white space; null when unknown. */
export function translate(text) {
  if (!text || text.length > 900 || !/[A-Za-z]{2}|\d ?[AP]M/.test(text)) return null;
  if (cache.has(text)) return cache.get(text);
  let he = find(text);
  if (he != null) {
    const [, lead, tail] = text.match(/^(\s*)[\s\S]*?(\s*)$/);
    // "…agrees to the " + a linked word: a Hebrew prefix letter attaches to the word that follows it.
    const joins = /(?:^|\s)[בכלמשהו]$|\S-$/.test(he);
    he = lead + he + (joins ? '' : tail);
    if (he === text) he = null;
  }
  if (cache.size > 4000) cache.clear();
  cache.set(text, he);
  return he;
}

// Places that mix the user's own names with a few fixed labels: only these labels are translated there.
const FIXED = new Set(['playground', 'untitled prompt', 'untitled app', 'untitled', 'untitled chat', 'stream', 'stream realtime', 'build', 'new chat', 'temporary chat', 'chat', 'home', 'live', 'gallery', 'dashboard', 'api keys', 'projects', 'usage', 'billing', 'logs', 'spend', 'rate limit', 'changelog', 'documentation', 'generate media', 'my apps', 'history', 'library', 'prompt', 'chat prompt', 'image prompt', 'video prompt', 'audio prompt', 'type', 'name', 'updated', 'description', 'just now', 'today', 'yesterday']);
export function translateFixed(text) {
  const k = normal(text || '');
  return FIXED.has(k) || ONLY_DATE.test(k) || /^(?:an?|\d+) \w+ ago$/.test(k) ? translate(text) : null;
}
