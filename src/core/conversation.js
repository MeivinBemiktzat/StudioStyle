import { SITE } from './site.js';
import { detectDir } from './bidi.js';

// Reads the open conversation. AI Studio renders only the messages near the viewport,
// so text is remembered as it passes by, and a full read scrolls through the rest.
// AI Studio nests an <ms-cmark-node> inside every element (ul > ms-cmark-node > li), so children are looked up by ancestry.
export const SKIP = `${SITE.thoughts}, .author-label, .turn-footer, .actions-container, button:not(.image-lightbox-trigger), script, style, ${SITE.icons}`;
const clean = (s) => s.replace(/\u200b/g, '').replace(/[ \t\n\r]+/g, ' ');
export const isUser = (turn) => !!turn.querySelector(SITE.userTurn);

export const turnsOf = (doc = document) => [...doc.querySelectorAll(SITE.turn)];
export const blocksOf = (turn) => [...turn.querySelectorAll(SITE.markdown)].filter((b) => !b.parentElement.closest(SITE.markdown) && !b.closest(SITE.thoughts));
export const composerOf = (doc = document) => [...doc.querySelectorAll(`${SITE.composer} textarea`)].find((t) => t.checkVisibility?.() ?? true) || null;
export const isRunning = (doc = document) => !!doc.querySelector(SITE.running);
export const titleOf = (doc = document) => clean(doc.querySelector(`${SITE.toolbar} h1`)?.textContent || '').trim() || 'AI Studio';

// ---- DOM → Markdown -------------------------------------------------------
const BLOCK = 'p,h1,h2,h3,h4,h5,h6,ul,ol,table,blockquote,pre,hr,details,ms-code-block,.katex-display,div,section';
const tex = (el) => el.querySelector('annotation')?.textContent.trim() || el.textContent.trim();
export function codeOf(el) {
  const code = el.querySelector('pre code') || el.querySelector('pre') || el;
  const own = el.closest('ms-code-block')?.getAttribute('data-test-language');
  const cls = [...code.classList, ...(code.querySelector('[class*="language-"]')?.classList || [])].join(' ').match(/language-([\w+#-]+)/)?.[1];
  const head = el.localName === 'ms-code-block' ? el.querySelector('.title-text')?.textContent.trim() : '';
  return { lang: (own || cls || head || '').toLowerCase().replace(/\s.*$/, ''), text: code.textContent.replace(/\n+$/, '') };
}
function inline(node) {
  let out = '';
  for (const n of node.childNodes) {
    if (n.nodeType === 3) { out += clean(n.data); continue; }
    if (n.nodeType !== 1 || n.matches(SKIP)) continue;
    const wrap = (m) => { const t = inline(n), x = t.trim(); return x ? t.replace(x, () => `${m}${x}${m}`) : t; };
    const tag = n.localName;
    if (n.matches('.katex')) out += `$${tex(n)}$`;
    else if (tag === 'br') out += '\n';
    else if (tag === 'strong' || tag === 'b') out += wrap('**');
    else if (tag === 'em' || tag === 'i') out += wrap('*');
    else if (tag === 'del' || tag === 's') out += wrap('~~');
    else if (tag === 'code' || n.matches('.inline-code')) { const t = n.textContent; out += t.includes('`') ? `\`\` ${t} \`\`` : `\`${t}\``; }
    else if (tag === 'a') out += /^https?:/.test(n.href) ? `[${inline(n).trim()}](${n.href})` : inline(n);
    else if (tag === 'img') out += /^https?:/.test(n.src) ? `![${n.alt}](${n.src})` : '';
    else out += inline(n);
  }
  return out;
}
export function toMarkdown(el) {
  const parts = [];
  const list = (l, depth) => [...l.querySelectorAll('li')].filter((x) => x.parentElement.closest('ul,ol') === l).map((li, i) => {
    const mark = l.localName === 'ol' ? `${(l.start || 1) + i}. ` : '- ';
    const box = li.querySelector('mat-checkbox'), done = box && box.closest('li') === li ? (box.matches('.mat-mdc-checkbox-checked') || box.querySelector('input')?.checked ? '[x] ' : '[ ] ') : '';
    const body = done + block(li, depth + 1).join('\n\n').replace(/\n\n(?=\s*(?:- |\d+\. ))/g, '\n');
    return mark + body.replace(/\n(?=.)/g, `\n${' '.repeat(mark.length)}`);
  }).join('\n');
  function block(node, depth = 0) {
    const out = []; let run = '';
    const flush = () => { const t = run.replace(/ *\n */g, '\n').trim(); if (t) out.push(t); run = ''; };
    for (const n of node.childNodes) {
      if (n.nodeType === 3) { run += clean(n.data); continue; }
      if (n.nodeType !== 1 || n.matches(SKIP)) continue;
      const tag = n.localName;
      if (!n.matches(BLOCK) && !n.querySelector(BLOCK)) { run += inline({ childNodes: [n] }); continue; }
      flush();
      if (tag === 'ms-code-block' || tag === 'pre') { const c = codeOf(n), f = c.text.includes('```') ? '````' : '```'; out.push(`${f}${c.lang}\n${c.text}\n${f}`); }
      else if (n.matches('.katex-display')) out.push(`$$\n${tex(n)}\n$$`);
      else if (/^h[1-6]$/.test(tag)) out.push(`${'#'.repeat(+tag[1])} ${inline(n).trim()}`);
      else if (tag === 'p') { const t = inline(n).replace(/ *\n */g, '  \n').trim(); if (t) out.push(t); }
      else if (tag === 'ul' || tag === 'ol') out.push(list(n, depth));
      else if (tag === 'hr') out.push('---');
      else if (tag === 'blockquote') out.push(block(n).join('\n\n').replace(/^/gm, '> '));
      else if (tag === 'table') {
        const rows = [...n.querySelectorAll('tr')].map((r) => [...r.querySelectorAll('th,td')].map((c) => inline(c).trim().replace(/\|/g, '\\|').replace(/\n/g, '<br>')));
        if (rows.length) out.push([rows[0], rows[0].map(() => '---'), ...rows.slice(1)].map((r) => `| ${r.join(' | ')} |`).join('\n'));
      } else out.push(...block(n, depth));
    }
    flush();
    return out;
  }
  // A user's message is plain text with its own line breaks.
  if (el.matches('.user-chunk, .very-large-text-container') && !el.querySelector(SITE.cmark)) return el.textContent.trim();
  parts.push(...block(el));
  return parts.join('\n\n');
}

// ---- DOM → clean HTML -----------------------------------------------------
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const KEEP = new Set(['p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'blockquote', 'strong', 'b', 'em', 'i', 'del', 's', 'sup', 'sub', 'mark', 'kbd', 'u', 'br', 'hr', 'a']);
export function toHtml(el) {
  let out = '';
  for (const n of el.childNodes) {
    if (n.nodeType === 3) { out += esc(n.data); continue; }
    if (n.nodeType !== 1 || n.matches(SKIP)) continue;
    const tag = n.localName, dir = n.getAttribute('dir');
    if (tag === 'ms-code-block' || tag === 'pre') out += `<pre dir="ltr"><code>${esc(codeOf(n).text)}</code></pre>`;
    else if (n.matches('.katex')) out += `<code dir="ltr">${esc(tex(n))}</code>`;
    else if (tag === 'code' || n.matches('.inline-code')) out += `<code>${esc(n.textContent)}</code>`;
    else if (tag === 'br' || tag === 'hr') out += `<${tag}>`;
    else if (tag === 'td' && n.closest('.table-header')) out += `<th>${toHtml(n)}</th>`;
    else if (KEEP.has(tag)) out += `<${tag}${dir === 'rtl' || dir === 'ltr' ? ` dir="${dir}"` : ''}${tag === 'a' && /^https?:/.test(n.href) ? ` href="${esc(n.href)}"` : ''}>${toHtml(n)}</${tag}>`;
    else out += toHtml(n);
  }
  return out;
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
export function scrollerOf(el) {
  for (let p = el?.parentElement; p; p = p.parentElement) if (p.scrollHeight > p.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(p).overflowY)) return p;
  return document.scrollingElement;
}

export class Conversation {
  constructor(doc = document) { this.doc = doc; this.seen = new Map(); }
  /** Remember what is rendered now; returns every message in order, with text where known. */
  read() {
    const turns = turnsOf(this.doc), out = [], live = new Set();
    for (const el of turns) {
      const key = el.id || el;
      live.add(key);
      const boxes = blocksOf(el);
      let hit = this.seen.get(key);
      if (boxes.length) {
        const text = boxes.map((b) => b.textContent).join('\n');
        if (hit?.raw !== text) { hit = { raw: text, text: clean(this.plain(boxes)).trim(), heads: [...el.querySelectorAll('ms-cmark-node :is(h1,h2,h3)')].filter((x) => !x.closest(SITE.thoughts)).map((x) => clean(x.textContent).trim()).filter(Boolean) }; this.seen.set(key, hit); }
      }
      // A turn that holds only the model's thoughts is not a message of its own.
      out.push({ el, key, user: isUser(el), known: !!hit, text: hit?.text || '', heads: hit?.heads || [], rendered: boxes.length > 0 });
    }
    for (const k of this.seen.keys()) if (!live.has(k)) this.seen.delete(k);
    return out;
  }
  plain(boxes) {
    let out = '';
    for (const b of boxes) { const w = this.doc.createTreeWalker(b, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, (n) => (n.nodeType === 1 ? (n.matches(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) : NodeFilter.FILTER_ACCEPT)); for (let n; (n = w.nextNode());) out += n.nodeType === 3 ? n.data : n.matches(BLOCK) || n.localName === 'li' ? '\n' : ''; }
    return out;
  }
  /** Walk through the whole conversation, bringing unrendered messages into view, then return to where the reader was. */
  async collect(progress = () => {}, make = (el) => ({ md: blocksOf(el).map(toMarkdown).join('\n\n'), html: blocksOf(el).map((b) => (b.matches('.user-chunk') && !b.querySelector(SITE.cmark) ? `<p>${esc(b.textContent.trim()).replace(/\n/g, '<br>')}</p>` : toHtml(b))).join('') })) {
    const turns = turnsOf(this.doc), scroller = scrollerOf(turns[0]), at = scroller.scrollTop, out = [];
    let missing = 0;
    for (let i = 0; i < turns.length; i++) {
      const el = turns[i];
      progress(i + 1, turns.length);
      if (!blocksOf(el).length && !el.querySelector(SITE.thoughts)) {
        el.scrollIntoView({ block: 'start', behavior: 'instant' });
        for (let k = 0; k < 24 && !blocksOf(el).length; k++) await wait(50);
        if (!blocksOf(el).length && !el.querySelector('ms-thought-chunk, img, audio, video')) missing++;
      }
      const c = make(el);
      if (c.md || c.html) out.push({ user: isUser(el), ...c });
    }
    this.read();
    scroller.scrollTo({ top: at, behavior: 'instant' });
    return { messages: out, missing };
  }
}

// ---- files ----------------------------------------------------------------
export const asMarkdown = (title, messages, names) => `# ${title}\n\n${messages.map((m) => `## ${m.user ? names[0] : names[1]}\n\n${m.md}`).join('\n\n')}\n`;
export function asHtml(title, messages, names, lang) {
  const all = messages.map((m) => m.md).join('\n'), rtl = detectDir(all) === 'rtl';
  return `<!DOCTYPE html>
<html lang="${rtl ? 'he' : 'en'}" dir="${rtl ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><style>
:root{color-scheme:light dark}body{max-width:760px;margin:0 auto;padding:40px 20px 80px;font:17px/1.75 Heebo,"Segoe UI",Arial,sans-serif;color:light-dark(#22222b,#e6e6ee);background:light-dark(#fff,#16161d)}
h1{font-size:1.7em;line-height:1.3}article{margin:28px 0}article>b{display:block;font-size:.85em;color:light-dark(#66667a,#a5a5b8);margin-bottom:6px}.me{background:light-dark(#f0effc,#26253c);border-radius:16px;padding:14px 20px}.me>:last-child{margin-bottom:0}
pre{background:light-dark(#f5f5f8,#0f0f15);border:1px solid light-dark(#e2e2ea,#32323f);border-radius:12px;padding:14px 16px;overflow:auto;text-align:left;font-size:.85em;line-height:1.5}code{font-family:Consolas,Menlo,monospace;unicode-bidi:isolate}
table{border-collapse:collapse;width:100%}th,td{border:1px solid light-dark(#dcdce6,#3a3a48);padding:7px 11px;text-align:start}blockquote{margin-inline:0;padding-inline-start:16px;border-inline-start:3px solid light-dark(#c9c9d8,#4a4a5c)}a{color:light-dark(#4438ca,#a29bff)}
@media print{body{padding:0;max-width:none}pre{white-space:pre-wrap}article{break-inside:auto}}</style></head><body><h1 dir="auto">${esc(title)}</h1>
${messages.map((m) => `<article class="${m.user ? 'me' : 'model'}" dir="${detectDir(m.md) || (rtl ? 'rtl' : 'ltr')}"><b dir="${lang === 'he' ? 'rtl' : 'ltr'}">${esc(m.user ? names[0] : names[1])}</b>${m.html}</article>`).join('\n')}
</body></html>`;
}

/** Insert text at the caret of the prompt box, the way typing would, so the site and its undo notice. */
export function insertText(box, text) {
  box.focus();
  if (box.ownerDocument.execCommand?.('insertText', false, text)) return;
  box.setRangeText(text, box.selectionStart, box.selectionEnd, 'end');
  box.dispatchEvent(new Event('input', { bubbles: true }));
}
