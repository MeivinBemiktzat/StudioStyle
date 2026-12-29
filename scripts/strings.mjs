// Collects every interface text in AI Studio's public bundle, so translation coverage can be measured.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { loadUpstream } from './upstream.mjs';

const REV = 2; // raise when the extraction below changes

const lit = (s) => { try { return JSON.parse(`"${s.replace(/\\x([0-9a-f]{2})/gi, '\\u00$1').replace(/\\'/g, "'").replace(/\n/g, '')}"`); } catch { return null; } };
const norm = (s) => s.replace(/[\s\u00a0]+/g, ' ').trim();
const ATTR = new Set(['title', 'aria-label', 'ariaLabel', 'placeholder', 'matTooltip', 'label', 'description', 'disabledTooltip', 'tooltip', 'alt', 'heading', 'subtitle', 'text', 'message', 'xapInlineDialog', 'header', 'buttonText', 'tooltipText', 'hint', 'emptyMessage', 'searchPlaceholder', 'menuLabel', 'dialogLabel', 'confirmText', 'cancelText', 'name']);
const PROP = /(?:label|title|text|tooltip|message|description|subtitle|placeholder|header|heading|body|content|displayName|caption|hint|name|summary|detail|details|error|status|cta|button)$/i;

/** The same, remembered next to the downloaded bundle: scanning 57 MB takes most of a minute. */
export function strings(u) {
  const file = new URL('../tests/.cache/strings.json', import.meta.url);
  if (existsSync(file)) { const c = JSON.parse(readFileSync(file, 'utf8')); if (c.size === u.js.length && c.rev === REV) return c.list; }
  const list = [...collect(u.js)].map(([t, e]) => [t, e.kind, [...e.where]]);
  writeFileSync(file, JSON.stringify({ size: u.js.length, rev: REV, list }));
  return list;
}

/** @returns {Map<string, {where:Set<string>, kind:string}>} text → where it is used. Interpolated values appear as {0}, {1}… */
export function collect(js) {
  const out = new Map();
  const add = (raw, where, kind) => {
    if (raw == null) return;
    // Attribute lists are sometimes packed into one string: "tabindex;0;matTooltip;The ratio of…"
    const parts = raw.split(raw.includes(';') ? ';' : ' ');
    if (parts.length > 2 && kind === 'text' && (/;/.test(raw) ? parts : parts.filter((_, i) => i % 2 === 0)).some((x) => /^(?:viewBox|xmlns|href|id|variant|offset|width|cx|x1?|d|fill|min|class|role|tabindex|appearance|ms-button|ms-input|type|svgIcon|formControlName|aria-hidden|matTooltipPosition|routerLink|stop-color|data-test[\w-]*)$/.test(x))) {
      if (raw.includes(';')) for (let k = 0; k < parts.length - 1; k++) if (ATTR.has(parts[k]) && !ATTR.has(parts[k + 1])) add(parts[k + 1], where, 'attr');
      return;
    }
    // Angular marks nested tags inside one message; the browser sees separate text nodes.
    for (const part of raw.split(/\ufffd[/#*][^\ufffd]*\ufffd|\[\ufffd[^\]]*\]/)) {
      let i = 0; const t = norm(part.replace(/\ufffd(\d+)(?::\d+)?\ufffd/g, () => `{${i++}}`));
      if (!/[A-Za-z]{2}/.test(t) || t.length > 600) continue;
      const e = out.get(t) || { where: new Set(), kind }; e.where.add(where); out.set(t, e);
    }
  };
  // 1. Component templates: text entries and attribute lists.
  const marks = [...js.matchAll(/(?:sa|selectors):\[\["([a-z][\w-]*)"/g)];
  const near = (i) => { let lo = 0, hi = marks.length - 1; while (lo < hi) { const m = (lo + hi) >> 1; marks[m].index < i ? (lo = m + 1) : (hi = m); } return marks[lo]?.[1] || '?'; };
  const S = /"((?:[^"\\]|\\.)*)"/y;
  for (const m of js.matchAll(/xa:(?:\(\)=>)?\[/g)) {
    let i = m.index + m[0].length, d = 1, arr = null; const where = [...marks].length ? before(marks, m.index) : '?';
    while (d > 0 && i < js.length) {
      const c = js[i];
      if (c === '"') { S.lastIndex = i; const q = S.exec(js); if (!q) break; const v = lit(q[1]); if (d === 1) add(v, where, 'text'); else if (arr) arr.push(v); i = S.lastIndex; continue; }
      if (c === '[') { d++; if (d === 2) arr = []; } else if (c === ']') { d--; if (d === 1 && arr) { for (let k = 0; k < arr.length - 1; k++) if (ATTR.has(arr[k]) && arr[k + 1] && !ATTR.has(arr[k + 1])) add(arr[k + 1], where, 'attr'); arr = null; } }
      else if (c === '(') { // a message with plurals or arguments
        let e = i, n = 0; do { if (js[e] === '"') { S.lastIndex = e; const q = S.exec(js); if (!q) break; if (d === 1) plural(lit(q[1])).forEach((x) => add(x, where, 'text')); e = S.lastIndex; continue; } if (js[e] === '(') n++; if (js[e] === ')') n--; e++; } while (n > 0); i = e; continue;
      } else if (c === '`') { const e = js.indexOf('`', i + 1); if (e < 0) break; if (d === 1) add(js.slice(i + 1, e), where, 'text'); i = e; }
      i++;
    }
  }
  // 2. Sentences and labels in component code: snackbars, dialogs, menus, tooltips.
  for (const m of js.matchAll(/([\w$]+)?(:|=|\(|,|\?|\[|return)\s*"((?:[^"\\\n]|\\.|\\\n){2,600})"/g)) {
    const v = lit(m[3]); if (v == null) continue; const t = norm(v);
    const sentence = /^[A-Z(“][\w’'",.\-:;()/&%$!?+“”…@#* ]*$/.test(t) && / /.test(t);
    const word = m[2] === ':' && m[1] && PROP.test(m[1]) && /^[A-Z][a-z]+$/.test(t);
    const quick = /^[A-Z][a-z]{2,}$/.test(t) && /^[?:=]$/.test(m[2]);
    if (sentence || word || quick) add(v, near(m.index), sentence ? 'code' : 'word');
  }
  // 3. Template strings and Angular interpolation.
  for (const m of js.matchAll(/`((?:[^`\\]|\\.){3,400})`/g)) {
    if (!/\$\{/.test(m[1]) || /[<>{}=]\s*$|https?:|px|;\s|^\W*\$\{[^}]*\}[\w-]*$/.test(m[1])) continue;
    let i = 0, s = '', t = m[1];
    for (let k = 0; k < t.length; k++) { if (t[k] === '$' && t[k + 1] === '{') { let n = 0; do { if (t[k] === '{') n++; if (t[k] === '}') n--; k++; } while (n > 0 && k < t.length); k--; s += `{${i++}}`; } else s += t[k]; }
    if (/^[A-Z{][^\n<>=_]*$/.test(s) && / [a-z]{2}|[a-z]{2} /.test(s)) add(s, near(m.index), 'pattern');
  }
  for (const m of js.matchAll(/_\.[\w$]{1,3}\(((?:"(?:[^"\\]|\\.)*"|[^"`;{}])*)\)/g)) {
    const p = [...m[1].matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((x) => lit(x[1]) ?? ''); if (p.length < 2 || !m[1].startsWith('"')) continue;
    if (!p.some((x) => /[A-Za-z]{2}/.test(x)) || p.some((x) => /^[a-z][\w-]*$/.test(x))) continue;
    add(p.map((x, i) => x + (i < p.length - 1 ? `{${i}}` : '')).join(''), near(m.index), 'pattern');
  }
  return out;
}
const before = (marks, i) => { let lo = 0, hi = marks.length - 1, r = '?'; while (lo <= hi) { const m = (lo + hi) >> 1; if (marks[m].index <= i) { r = marks[m][1]; lo = m + 1; } else hi = m - 1; } return r; };
const plural = (s) => { if (!s) return []; const m = s.match(/^\{VAR_\w+, (?:plural|select), (.*)\}$/s); if (!m) return [s]; return [...m[1].matchAll(/(?:=\d+|\w+) \{((?:[^{}]|\{[^{}]*\}+)*)\}/g)].map((x) => x[1].replace(/\{+(\w+)\}+/g, '\ufffd0\ufffd')); };
