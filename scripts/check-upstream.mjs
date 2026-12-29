// Does everything StudioStyle relies on still exist in AI Studio? Exits 1 when a selector or token has vanished.
import { loadUpstream } from './upstream.mjs';
import { SITE, HIDEABLE, CORE_TOKENS } from '../src/core/site.js';
import { HE } from '../src/core/hebrew-ui.js';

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
const stale = Object.keys(HE).filter((k) => ![`"${k}"`, `" ${k} "`, `"${k} "`, `" ${k}"`, `'${k}'`].some((q) => u.js.includes(q)) && !u.js.includes(k));
console.log(`${Object.keys(u.components).length} components read from the live bundle`);
console.log(stale.length ? `Translations no longer used (harmless): ${stale.join(' | ')}` : 'All translated labels still exist');
if (missing.length) { console.error('MISSING:\n  ' + missing.join('\n  ')); process.exit(1); }
console.log('All selectors and design tokens still exist');
