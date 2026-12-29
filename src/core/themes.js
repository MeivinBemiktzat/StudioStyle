import { mix, readable, onColor, normalizeHex } from './color.js';

// Seeds: [bg, sidebar, surface, text, accent, userBubble]; everything else is derived,
// and text contrast is enforced in derive().
const T = (id, he, en, light, dark, group = 'color') => ({ id, name: [he, en], light, dark, group });

export const THEMES = [
  T('studio', 'סטודיו', 'Studio', ['#fbfbfe', '#f3f3fa', '#ffffff', '#1d1d2b', '#5046e5', '#e9e8fd'], ['#14141c', '#101017', '#1c1c27', '#e7e7f0', '#8f88ff', '#2b2952'], 'base'),
  T('snow', 'שלג', 'Snow', ['#ffffff', '#f6f8fa', '#ffffff', '#1b1f24', '#0b6bcb', '#e8f1fb'], ['#15181c', '#101316', '#1c2025', '#e4e8ec', '#6cb2f5', '#22334a'], 'base'),
  T('graphite', 'גרפיט', 'Graphite', ['#f7f7f7', '#eeeeee', '#ffffff', '#202020', '#4b4b4b', '#e6e6e6'], ['#181818', '#121212', '#212121', '#e6e6e6', '#b9b9b9', '#303030'], 'base'),
  T('midnight', 'חצות', 'Midnight', ['#f6f8fc', '#edf1f8', '#ffffff', '#141a26', '#2f5fd0', '#e1eafb'], ['#000000', '#000000', '#0e1014', '#e8ebf0', '#7aa7ff', '#17233d'], 'base'),
  T('kinneret', 'כנרת', 'Kinneret', ['#f5fafc', '#e8f3f7', '#ffffff', '#12303b', '#0a7a98', '#d9eef4'], ['#0c1c23', '#08161c', '#12272f', '#dcebf0', '#4cc3e0', '#16414f']),
  T('olive', 'זית', 'Olive', ['#fafaf3', '#f0f1e3', '#fffffb', '#2b2f1b', '#66751d', '#e8ecd2'], ['#171911', '#12140d', '#1f2217', '#e7e9d9', '#b5c763', '#333a1e']),
  T('pomegranate', 'רימון', 'Pomegranate', ['#fdf8f8', '#f7ecee', '#ffffff', '#35171d', '#b0213f', '#f8dfe4'], ['#1c1114', '#160c0f', '#26181c', '#f2e2e5', '#f2788f', '#4a1f2a']),
  T('sand', 'חולות', 'Dunes', ['#fbf7f0', '#f3ebde', '#fffdf9', '#3a2e20', '#a25a14', '#f3e3cb'], ['#1d1812', '#17130e', '#27211a', '#eee4d6', '#e3a660', '#443320']),
  T('parchment', 'קלף', 'Parchment', ['#f7f0df', '#eee4cd', '#fcf7ea', '#3b3020', '#7f4f1d', '#ebdcbc'], ['#211b12', '#1a150e', '#2b2419', '#eadfc8', '#d6a868', '#43361f']),
  T('desert', 'שקיעה במדבר', 'Desert dusk', ['#fdf7f4', '#f8eae3', '#ffffff', '#3b2119', '#c2461d', '#fae0d5'], ['#1d1413', '#170f0e', '#291c1a', '#f3e3de', '#ff9670', '#4c2a20']),
  T('lavender', 'לבנדר', 'Lavender', ['#faf8fe', '#f1edfa', '#ffffff', '#291f3d', '#7443c0', '#ebe1fa'], ['#17131f', '#110e18', '#211b2d', '#e9e3f3', '#b897f5', '#38295a']),
  T('mint', 'נענע', 'Mint', ['#f5fbf8', '#e7f5ee', '#ffffff', '#133027', '#0c7a57', '#d5f0e4'], ['#0e1a16', '#0a1411', '#14251f', '#dcede6', '#55d3a5', '#173f32']),
  T('forest', 'יער', 'Forest', ['#f6f9f4', '#e9f0e5', '#ffffff', '#1b2d1b', '#30702f', '#dcebd8'], ['#101810', '#0c130c', '#182318', '#dfeadd', '#87cb7f', '#223c22']),
  T('rose', 'ורד', 'Rose', ['#fef8fa', '#faebf1', '#ffffff', '#3a1a28', '#b92d6c', '#fae0ea'], ['#1c1218', '#160d12', '#281a21', '#f3e2ea', '#f48bb8', '#4a2135']),
  T('coffee', 'קפה', 'Coffee', ['#f9f5f1', '#f0e8e0', '#fffdfb', '#33241a', '#7d4f2c', '#ecdccd'], ['#1a1512', '#14100d', '#241d19', '#ebe1d9', '#d3a480', '#3d2d22']),
  T('arctic', 'ארקטי', 'Arctic', ['#f4f6fa', '#e7ebf3', '#ffffff', '#2b3344', '#3d6a9e', '#dce6f2'], ['#262c38', '#20252f', '#2f3643', '#e6eaf2', '#8ac0d4', '#3a4b61']),
  T('solar', 'שמש', 'Solar', ['#fdf6e3', '#f3ebd3', '#fffbf0', '#37474d', '#1c70a8', '#ece4c9'], ['#01252f', '#011e26', '#06303b', '#d3dddc', '#52a9e2', '#0b4351']),
  T('neon', 'ניאון', 'Neon', ['#f8f8ff', '#eeeefc', '#ffffff', '#1a1838', '#6d28d9', '#e6e0ff'], ['#0d0b1c', '#090815', '#151230', '#e8e6fb', '#46e0d0', '#2a1d5e']),
  T('sky', 'תכלת', 'Tekhelet', ['#f6faff', '#e9f2fd', '#ffffff', '#12283f', '#1667c0', '#d9e9fb'], ['#0f1722', '#0b121b', '#17222f', '#dfe9f4', '#74b6ff', '#1e3a5c']),
  T('contrast', 'ניגודיות גבוהה', 'High contrast', ['#ffffff', '#ffffff', '#ffffff', '#000000', '#0000c8', '#e8e8ff'], ['#000000', '#000000', '#0a0a0a', '#ffffff', '#ffe14d', '#2a2a00'], 'base'),
];

export const themeById = (id) => THEMES.find((t) => t.id === id) || THEMES[0];

/** Colours the user can override, in display order. */
export const COLOR_KEYS = [
  ['bg', ['רקע ראשי', 'Main background']],
  ['sidebar', ['רקע סרגל הצד', 'Sidebar background']],
  ['surface', ['כרטיסים וחלונות', 'Cards and dialogs']],
  ['text', ['טקסט', 'Text']],
  ['muted', ['טקסט משני', 'Secondary text']],
  ['border', ['מסגרות', 'Borders']],
  ['accent', ['צבע הדגשה', 'Accent']],
  ['link', ['קישורים', 'Links']],
  ['userBg', ['רקע ההודעות שלי', 'My messages']],
  ['modelBg', ['רקע תשובות המודל', 'Model replies']],
  ['composerBg', ['תיבת הכתיבה', 'Prompt box']],
  ['codeBg', ['רקע הקוד', 'Code background']],
];

/** Full palette for one mode. Overrides win verbatim, except that a colour they depend on is re-derived. */
export function palette(themeId, mode, overrides = {}) {
  const o = {};
  for (const [k] of COLOR_KEYS) { const v = normalizeHex(overrides[k]); if (v) o[k] = v; }
  const [bg0, side0, surf0, text0, accent0, user0] = themeById(themeId)[mode];
  const hc = themeId === 'contrast';
  const bg = o.bg || bg0, sidebar = o.sidebar || side0, surface = o.surface || surf0;
  const text = o.text || readable(text0, [bg, surface, sidebar], 7);
  const accent = o.accent || accent0;
  const dark = mode === 'dark';
  const userBg = o.userBg || user0;
  const muted = o.muted || readable(mix(text, bg, hc ? 0.1 : 0.36), [bg, surface, sidebar, mix(surface, text, 0.06)], hc ? 7 : 4.6);
  return {
    mode, bg, sidebar, surface, text, muted, accent,
    onAccent: onColor(accent),
    border: o.border || mix(bg, text, hc ? 0.75 : dark ? 0.15 : 0.12),
    borderStrong: o.border ? mix(o.border, text, 0.25) : mix(bg, text, hc ? 1 : dark ? 0.27 : 0.24),
    raised: mix(surface, text, dark ? 0.05 : 0.035),
    raisedHigh: mix(surface, text, dark ? 0.1 : 0.07),
    hover: mix(bg, text, dark ? 0.09 : 0.06),
    active: mix(bg, accent, dark ? 0.26 : 0.14),
    accentSoft: mix(surface, accent, dark ? 0.28 : 0.14),
    accentHover: mix(accent, dark ? '#ffffff' : '#000000', 0.14),
    disabled: mix(text, bg, 0.52),
    link: o.link || readable(accent, [bg, surface, userBg], 4.5),
    userBg, userText: readable(text, userBg, 7),
    modelBg: o.modelBg || surface, modelText: readable(text, o.modelBg || surface, 7),
    composerBg: o.composerBg || surface, composerText: readable(text, o.composerBg || surface, 7),
    codeBg: o.codeBg || mix(surface, dark ? '#000000' : text, dark ? 0.22 : 0.04),
  };
}

// [keyword, function, string, number, comment, type]
export const SYNTAX = {
  github: { name: ['GitHub', 'GitHub'], light: ['#cf222e', '#8250df', '#0a3069', '#0550ae', '#6e7781', '#953800'], dark: ['#ff7b72', '#d2a8ff', '#a5d6ff', '#79c0ff', '#8b949e', '#ffa657'] },
  one: { name: ['One', 'One'], light: ['#a626a4', '#4078f2', '#50a14f', '#986801', '#8a8b92', '#c18401'], dark: ['#c678dd', '#61afef', '#98c379', '#d19a66', '#7f848e', '#e5c07b'] },
  dracula: { name: ['דרקולה', 'Dracula'], light: ['#b4237a', '#4a7a10', '#8a6d00', '#6d3fc0', '#6272a4', '#0b7285'], dark: ['#ff79c6', '#50fa7b', '#f1fa8c', '#bd93f9', '#7f8fc0', '#8be9fd'] },
  earth: { name: ['אדמה', 'Earth'], light: ['#9c3d10', '#5d6b12', '#2f6f4f', '#8a5a00', '#857a68', '#6b4a8a'], dark: ['#e8926a', '#c5cf72', '#8fcfa9', '#e6c06c', '#9c917e', '#c3a3e0'] },
  calm: { name: ['רגוע', 'Calm'], light: ['#3b5bdb', '#0b7285', '#2b7a4b', '#7048a8', '#7a828c', '#495057'], dark: ['#91a7ff', '#66d9e8', '#8ce99a', '#d0bfff', '#868e96', '#ced4da'] },
};
