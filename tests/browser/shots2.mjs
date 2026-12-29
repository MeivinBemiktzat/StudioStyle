import { shot } from './shots.mjs';
const he = { siteDir: 'rtl', siteLang: 'he' };
const list = { a: () => shot('a-preset-hebrew-dark', { theme: 'dark', s: { theme: 'kinneret', ...he, msgStyle: 'bubbles', msgSize: 16, msgLine: 1.7 } }),
 b: () => shot('b-reading', { s: { theme: 'parchment', fontHe: 'frank', fontLat: 'lora', msgSize: 18, msgLine: 1.8, chatWidth: 760, msgStyle: 'plain', shadow: 'none', density: 'roomy' } }),
 c: () => shot('c-glass', { theme: 'dark', s: { theme: 'lavender', bgKind: 'aurora', bgStrength: 60, glass: true, radius: 18, shadow: 'soft', msgStyle: 'bubbles', cRadius: 28 } }),
 d: () => shot('d-dev', { theme: 'dark', s: { theme: 'arctic', density: 'compact', radius: 6, msgStyle: 'lines', msgSize: 14, fontCode: 'jetbrains', syntax: 'one', codeSize: 13, codeRadius: 6, navSide: 'right', runSide: 'left' } }),
 e: () => shot('e-colors', { open: 'colors', s: he }), f: () => shot('f-hide', { open: 'hide', s: { ...he, customHide: ['ms-prompt-box ms-stt-button'], hide: ['navPromo'] } }),
 g: () => shot('g-profiles', { open: 'profiles', theme: 'dark', s: he }), h: () => shot('h-hebrew', { open: 'hebrew', s: he }), i: () => shot('i-mobile', { open: 'messages', s: he, w: 390, h: 844 }), j: () => shot('j-messages', { open: 'messages', s: { ...he, msgStyle: 'cards', theme: 'olive' } }), k: () => shot('k-adv', { open: 'advanced', s: { theme: 'none' }, act: (p) => p.evaluate(() => { document.querySelector('studio-style').shadowRoot.querySelector('main').scrollTop = 900; }) }), l: () => shot('l-tablet', { s: he, w: 820, h: 1100 }) };
const want = process.argv[2] ? [...process.argv[2]] : Object.keys(list);
for (let i = 0; i < want.length; i += 4) await Promise.all(want.slice(i, i + 4).map((k) => list[k]()));
