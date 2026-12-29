// Does everything StudioStyle relies on still exist in AI Studio? Exits 1 when a selector or token has vanished.
import { loadUpstream } from './upstream.mjs';
import { SITE, HIDEABLE, CORE_TOKENS } from '../src/core/site.js';
import { strings } from './strings.mjs';
import { coverage } from './coverage.mjs';

const u = await loadUpstream({ fresh: true });
const all = u.js + u.css;
const GENERIC = new Set(['.material-icons', '.google-symbols', '.material-symbols-rounded', 'mat-icon']);
const missing = [];
const check = (where, sel) => {
  for (const x of sel.match(/ms-[a-z0-9-]+|\.[a-z][\w-]+|\[data-[\w-]+(?:="[^"]+")?\]/g) || []) {
    if (GENERIC.has(x)) continue;
    const ok = x.startsWith('ms-') ? x in u.components : x.startsWith('.') ? new RegExp(`["'. ]${x.slice(1)}["'. \\[{:,]`).test(all) : x.slice(1, -1).replaceAll('"', '').split('=').every((p) => all.includes(`"${p}"`));
    if (!ok) missing.push(`${where}: ${x}`);
  }
};
for (const [k, v] of Object.entries(SITE)) check(`site.${k}`, v);
for (const [id, , , sel] of HIDEABLE) check(`hide.${id}`, sel);
for (const t of CORE_TOKENS) if (!all.includes(`${t}:`) && !all.includes(`var(${t}`)) missing.push(`token: ${t}`);
const { total, done, missing: untranslated } = coverage(strings(u));
console.log(`${Object.keys(u.components).length} components read from the live bundle`);
console.log(`Hebrew: ${done} of ${total} interface labels`);
// New labels stay in English until translated, which is worth knowing but breaks nothing.
if (untranslated.length) console.log(`Not translated:\n  ${untranslated.slice(0, 60).join('\n  ')}`);
if (missing.length) { console.error('MISSING:\n  ' + missing.join('\n  ')); process.exit(1); }
console.log('All selectors and design tokens still exist');
