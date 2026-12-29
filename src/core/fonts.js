// `css` is the Google Fonts css2 family spec; only weights that really exist, since one bad weight fails the request.
const V = 'wght@400;500;600;700';
export const FONTS = {
  // Hebrew + Latin
  heebo: { family: 'Heebo', css: V, he: true, kind: 'sans' },
  assistant: { family: 'Assistant', css: V, he: true, kind: 'sans' },
  rubik: { family: 'Rubik', css: V, he: true, kind: 'sans' },
  plex: { family: 'IBM Plex Sans Hebrew', css: V, he: true, kind: 'sans' },
  notosans: { family: 'Noto Sans Hebrew', css: V, he: true, kind: 'sans' },
  opensans: { family: 'Open Sans', css: V, he: true, kind: 'sans' },
  varela: { family: 'Varela Round', css: '', he: true, kind: 'sans' },
  alef: { family: 'Alef', css: 'wght@400;700', he: true, kind: 'sans' },
  miriam: { family: 'Miriam Libre', css: 'wght@400;700', he: true, kind: 'sans' },
  frank: { family: 'Frank Ruhl Libre', css: V, he: true, kind: 'serif' },
  david: { family: 'David Libre', css: 'wght@400;500;700', he: true, kind: 'serif' },
  notoserif: { family: 'Noto Serif Hebrew', css: V, he: true, kind: 'serif' },
  // Latin
  inter: { family: 'Inter', css: V, kind: 'sans' },
  roboto: { family: 'Roboto', css: 'wght@400;500;700', kind: 'sans' },
  sourcesans: { family: 'Source Sans 3', css: V, kind: 'sans' },
  nunito: { family: 'Nunito', css: V, kind: 'sans' },
  lora: { family: 'Lora', css: V, kind: 'serif' },
  merriweather: { family: 'Merriweather', css: 'wght@400;700', kind: 'serif' },
  // Code
  jetbrains: { family: 'JetBrains Mono', css: 'wght@400;500;700', kind: 'mono' },
  firacode: { family: 'Fira Code', css: 'wght@400;500;700', kind: 'mono' },
  sourcecode: { family: 'Source Code Pro', css: 'wght@400;500;700', kind: 'mono' },
  plexmono: { family: 'IBM Plex Mono', css: 'wght@400;500;700', kind: 'mono' },
  cousine: { family: 'Cousine', css: 'wght@400;700', kind: 'mono', he: true },
};

export const fontUrl = (id) => {
  const f = FONTS[id];
  return f && `https://fonts.googleapis.com/css2?family=${f.family.replace(/ /g, '+')}${f.css ? ':' + f.css : ''}&display=swap`;
};

const q = (id) => `"${FONTS[id].family}"`;

/** Latin first, Hebrew second: Latin-only fonts have no Hebrew glyphs, so each script gets its own face. */
export function textStack(he, lat) {
  if (he === 'site' && lat === 'site') return null;
  const kind = FONTS[he]?.kind || FONTS[lat]?.kind || 'sans';
  const parts = [];
  if (lat === 'site') parts.push('Inter'); else if (FONTS[lat]) parts.push(q(lat));
  if (FONTS[he]) parts.push(q(he));
  parts.push(...(kind === 'serif' ? ['"Times New Roman"', 'serif'] : ['"Segoe UI"', 'Arial', 'sans-serif']));
  return parts.join(', ');
}

export const codeStack = (id) => (FONTS[id] ? `${q(id)}, "DM Mono", Consolas, Cousine, monospace` : null);

export const fontsInUse = (s) => [s.fontHe, s.fontLat, s.fontHead, s.fontCode].filter((id) => FONTS[id]);
