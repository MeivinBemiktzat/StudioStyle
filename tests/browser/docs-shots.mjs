// Regenerates the pictures used in the README: node tests/browser/docs-shots.mjs
import { shot } from './shots.mjs';
const he = { siteDir: 'rtl', siteLang: 'he' }, size = { w: 1360, h: 850, scale: 2 };
const to = (n) => ({ ...size, path: new URL(`../../docs/${n}.png`, import.meta.url).pathname });
await Promise.all([
  shot('hebrew-dark', { ...to('hebrew-dark'), theme: 'dark', s: { theme: 'kinneret', ...he, msgStyle: 'bubbles', msgSize: 16, msgLine: 1.7 } }),
  shot('settings-he', { ...to('settings-he'), s: { ...he }, open: 'themes' }),
]);
await Promise.all([
  shot('settings-en', { ...to('settings-en'), theme: 'dark', s: { theme: 'lavender' }, prefs: { lang: 'en' }, open: 'themes' }),
]);
