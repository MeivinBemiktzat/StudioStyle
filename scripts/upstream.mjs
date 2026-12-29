// Reads AI Studio's public production bundle (no sign-in) and extracts component names, CSS and strings.
import { mkdirSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
const CACHE = new URL('../tests/.cache/', import.meta.url);

const get = async (url) => { const r = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 Chrome/140 Safari/537.36' } }); if (!r.ok) throw new Error(`${r.status} ${url.slice(0, 120)}`); return r.text(); };

export async function loadUpstream({ fresh = false } = {}) {
  const file = new URL('upstream.json', CACHE);
  if (!fresh && existsSync(file)) return JSON.parse(readFileSync(file, 'utf8'));
  const html = await get('https://aistudio.google.com/welcome');
  const urls = [...html.matchAll(/https:\/\/www\.gstatic\.com\/_\/mss\/boq-makersuite\/[^"'\\\s<]+/g)].map((m) => m[0].replaceAll('&amp;', '&'));
  const base = urls.find((u) => u.includes('/_/js/') && /\/m=_b$/.test(u));
  const cssUrl = urls.find((u) => u.includes('/_/ss/'));
  if (!base || !cssUrl) throw new Error('bundle address not found on the welcome page');
  const main = await get(base);
  const ids = [...new Set([...main.matchAll(/\("([A-Za-z0-9]{5,7})"\)\.then\(/g)].map((m) => m[1]))];
  const modBase = base.replace('/dg=0', '').replace('/d=1/excm=_b', '/d=1/exm=_b/excm=_b').replace(/\/m=_b$/, '');
  const mods = await Promise.all(ids.map((id) => get(`${modBase}/m=${id}`).catch(() => '')));
  const js = [main, ...mods].join('\n').replaceAll('%NS%', '');
  const components = {};
  const marks = [...js.matchAll(/\[\["((?:ms-)[a-z0-9-]+)"/g)];
  marks.forEach((m, i) => {
    const seg = js.slice(m.index, Math.min(marks[i + 1]?.index ?? Infinity, m.index + 400000));
    const s = seg.match(/styles:\[(['"])((?:\\.|(?!\1)[\s\S])*)\1/);
    if (!components[m[1]] || (s && !components[m[1]].length)) components[m[1]] = s ? s[2].replace(/\\n\s*/g, ' ').replace(/\\(.)/g, '$1') : '';
  });
  const data = { fetched: new Date().toISOString(), css: await get(cssUrl), components, js };
  mkdirSync(CACHE, { recursive: true });
  writeFileSync(file, JSON.stringify(data));
  return data;
}

if (process.argv[1] === new URL(import.meta.url).pathname) { const u = await loadUpstream({ fresh: true }); console.log(Object.keys(u.components).length, 'components,', u.js.length, 'characters of script'); }
