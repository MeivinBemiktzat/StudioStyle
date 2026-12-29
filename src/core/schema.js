import { FONTS } from './fonts.js';
import { THEMES, SYNTAX, COLOR_KEYS } from './themes.js';
import { HIDEABLE } from './site.js';
import { normalizeHex } from './color.js';

// One definition drives defaults, validation, import/export and the settings UI.
// Labels are [Hebrew, English].
const SITE = ['site', ['ברירת מחדל', 'Default']];
const fontOpts = (f) => Object.entries(FONTS).filter(([, v]) => f(v)).map(([id, v]) => [id, [v.family, v.family]]);
const range = (id, cat, label, min, max, step, base, unit = 'px', help) => ({ id, cat, type: 'range', label, min, max, step, base, unit, help, def: null });
const choice = (id, cat, label, options, def = 'site', help, ui = 'segment') => ({ id, cat, type: 'choice', label, options, def, help, ui });
const text = (id, cat, label, max, help) => ({ id, cat, type: 'text', label, max, def: '', help });
const toggle = (id, cat, label, def = false, help) => ({ id, cat, type: 'toggle', label, def, help });

export const CATEGORIES = [
  ['themes', ['ערכות נושא', 'Themes'], 'palette'],
  ['colors', ['צבעים', 'Colors'], 'drop'],
  ['comfort', ['נוחות לעיניים', 'Eye comfort'], 'sun'],
  ['type', ['גופנים וטקסט', 'Typography'], 'type'],
  ['shape', ['צורה ומרווחים', 'Shape & spacing'], 'shape'],
  ['messages', ['הודעות', 'Messages'], 'chat'],
  ['composer', ['תיבת הכתיבה', 'Prompt box'], 'pen'],
  ['tools', ['כלי שיחה', 'Chat tools'], 'tools'],
  ['code', ['קוד', 'Code'], 'code'],
  ['layout', ['מבנה הממשק', 'Layout'], 'layout'],
  ['hide', ['הצגה והסתרה', 'Show & hide'], 'eye'],
  ['hebrew', ['עברית וכיווניות', 'Hebrew & RTL'], 'aleph'],
  ['background', ['רקע', 'Background'], 'image'],
  ['profiles', ['פרופילים', 'Profiles'], 'layers'],
  ['advanced', ['מתקדם', 'Advanced'], 'sliders'],
];

export const SETTINGS = [
  choice('mode', 'themes', ['תצוגה', 'Appearance'], [['site', ['כמו באתר', 'Follow site']], ['light', ['בהירה', 'Light']], ['dark', ['כהה', 'Dark']], ['system', ['כמו במחשב', 'Follow system']], ['time', ['לפי השעה', 'By time of day']]]),
  { id: 'theme', cat: 'themes', type: 'choice', ui: 'themes', label: ['ערכת נושא', 'Theme'], options: [['none', ['המראה המקורי', 'Original look']], ['own', ['הצבע שלי', 'My color']], ...THEMES.map((t) => [t.id, t.name])], def: 'studio' },

  { id: 'seed', cat: 'themes', type: 'color', label: ['הצבע שלי', 'My color'], def: '#5046e5', when: () => false },
  choice('seedTone', 'themes', ['עוצמת הצבע ברקעים', 'Color in the backgrounds'], [['calm', ['מרומזת', 'Hint']], ['soft', ['רכה', 'Soft']], ['vivid', ['עשירה', 'Rich']]], 'soft'),

  range('dayStart', 'comfort', ['תחילת התצוגה הבהירה', 'Light from'], 0, 23, 1, 7, 'h', ['השעות פעילות כשהתצוגה מוגדרת ״לפי השעה״.', 'Used when appearance is set to “By time of day”.']),
  range('dayEnd', 'comfort', ['תחילת התצוגה הכהה', 'Dark from'], 0, 23, 1, 19, 'h'),
  range('warmth', 'comfort', ['גוון חם', 'Warm tint'], 0, 100, 5, 0, '%', ['מפחית את האור הכחול ומקל על קריאה בשעות הערב.', 'Softens blue light for evening reading.']),
  range('dim', 'comfort', ['עמעום', 'Dimming'], 0, 60, 5, 0, '%', ['מכהה את הדף מעבר לבהירות המזערית של המסך.', 'Darkens the page beyond the screen’s lowest brightness.']),
  toggle('readFocus', 'comfort', ['ריכוז בפסקה אחת', 'One paragraph at a time'], false, ['כשהעכבר על פסקה, שאר התשובה מתעמעמת.', 'While the pointer is on a paragraph, the rest of the reply fades.']),

  { id: 'colors', cat: 'colors', type: 'colors', label: ['צבעים אישיים', 'Custom colors'], def: { light: {}, dark: {} } },

  choice('fontHe', 'type', ['גופן לעברית', 'Hebrew font'], [SITE, ...fontOpts((f) => f.he && f.kind !== 'mono')], 'heebo', ['לגופן המקורי של האתר אין אותיות עבריות, ולכן כדאי לבחור כאן גופן ייעודי.', 'The site’s own font has no Hebrew letters, so a dedicated one is recommended.'], 'fonts'),
  choice('fontLat', 'type', ['גופן לאנגלית', 'English font'], [SITE, ['match', ['זהה לגופן העברי', 'Same as Hebrew font']], ...fontOpts((f) => !f.he && f.kind !== 'mono')], 'site', null, 'select'),
  choice('fontHead', 'type', ['גופן לכותרות', 'Heading font'], [SITE, ...fontOpts((f) => f.he && f.kind !== 'mono')], 'site', ['חל על כותרות בתוך תשובות המודל.', 'Applies to headings inside model replies.'], 'select'),
  range('uiScale', 'type', ['גודל הממשק', 'Interface size'], 80, 130, 5, 100, '%'),
  range('msgSize', 'type', ['גודל הטקסט בהודעות', 'Message text size'], 12, 24, 0.5, 15),
  range('msgLine', 'type', ['גובה שורה בהודעות', 'Message line height'], 1.2, 2.2, 0.05, 1.55, '×'),
  range('paraGap', 'type', ['רווח בין פסקאות', 'Paragraph spacing'], 4, 36, 1, 18),

  range('radius', 'shape', ['עיגול פינות', 'Corner radius'], 0, 28, 1, 12, 'px', ['חל על כפתורים, כרטיסים, תפריטים וחלונות.', 'Applies to buttons, cards, menus and dialogs.']),
  range('borderWidth', 'shape', ['עובי מסגרות', 'Border width'], 0, 4, 0.5, 1),
  choice('shadow', 'shape', ['צללים', 'Shadows'], [SITE, ['none', ['ללא', 'None']], ['soft', ['עדינים', 'Soft']], ['medium', ['בינוניים', 'Medium']], ['strong', ['בולטים', 'Strong']]]),
  choice('density', 'shape', ['צפיפות', 'Density'], [SITE, ['compact', ['צפוף', 'Compact']], ['cozy', ['נוח', 'Cozy']], ['roomy', ['מרווח', 'Roomy']]]),
  choice('scrollbar', 'shape', ['פסי גלילה', 'Scrollbars'], [SITE, ['thin', ['דקים', 'Thin']], ['accent', ['צבעוניים', 'Accent']], ['hidden', ['מוסתרים', 'Hidden']]]),

  choice('msgStyle', 'messages', ['סגנון', 'Style'], [SITE, ['bubbles', ['בועות', 'Bubbles']], ['cards', ['כרטיסים', 'Cards']], ['lines', ['קווים', 'Lines']], ['plain', ['נקי', 'Plain']]]),
  choice('userAlign', 'messages', ['מיקום ההודעות שלי', 'My message position'], [SITE, ['right', ['בצד ימין', 'Right']], ['left', ['בצד שמאל', 'Left']], ['full', ['לכל הרוחב', 'Full width']]], 'site', ['כברירת מחדל ההודעות שלי בצד ימין, גם בממשק עברי וגם באנגלי.', 'By default my messages sit on the right, in both Hebrew and English layouts.']),
  range('chatWidth', 'messages', ['רוחב השיחה', 'Conversation width'], 560, 1800, 20, 936),
  range('msgGap', 'messages', ['רווח בין הודעות', 'Gap between messages'], 0, 64, 2, 8),
  range('msgPad', 'messages', ['ריווח פנימי', 'Inner padding'], 0, 40, 1, 12),
  range('msgRadius', 'messages', ['עיגול פינות ההודעה', 'Message corners'], 0, 32, 1, 18),

  range('userMax', 'messages', ['גובה מרבי להודעות שלי', 'Maximum height of my messages'], 120, 1200, 20, 1200, 'px', ['הודעה ארוכה יותר תיגלל בתוך עצמה, והתשובה תישאר קרובה.', 'Longer messages scroll inside themselves, so the reply stays close.']),
  choice('headStyle', 'messages', ['כותרות בתשובות', 'Headings in replies'], [SITE, ['accent', ['בצבע ההדגשה', 'Accent color']], ['line', ['עם קו תחתון', 'Underlined']]]),
  choice('tableStyle', 'messages', ['טבלאות', 'Tables'], [SITE, ['zebra', ['שורות מתחלפות', 'Striped']], ['grid', ['רשת מלאה', 'Full grid']]]),
  text('nameMe', 'messages', ['השם שמופיע מעל ההודעות שלי', 'Name shown above my messages'], 30),
  text('nameModel', 'messages', ['השם שמופיע מעל תשובות המודל', 'Name shown above model replies'], 30),

  toggle('rail', 'tools', ['סרגל כלים לצד השיחה', 'Tool rail beside the conversation'], true, ['ניווט, חיפוש, ייצוא והנחיות שמורות, בשוליים הריקים שליד ההודעות.', 'Navigation, search, export and saved prompts, in the empty margin next to the messages.']),
  toggle('counter', 'tools', ['מונה מילים ותווים בזמן הכתיבה', 'Word and character count while typing']),
  toggle('draft', 'tools', ['שחזור טיוטה', 'Draft recovery'], true, ['אם הדף נסגר או נטען מחדש לפני השליחה, אפשר להחזיר את הטקסט. הטיוטה נשמרת רק בלשונית הזאת.', 'If the page reloads before you send, the text can be brought back. Drafts stay in this tab only.']),
  choice('doneAlert', 'tools', ['הודעה כשהתשובה מוכנה', 'Tell me when a reply is ready'], [['off', ['ללא', 'Off']], ['title', ['סימון בלשונית', 'Mark the tab']], ['sound', ['סימון וצליל', 'Mark and sound']]], 'off', ['פועל רק כשנמצאים בלשונית אחרת או בחלון אחר.', 'Only while you are in another tab or window.']),

  range('cRadius', 'composer', ['עיגול פינות', 'Corner radius'], 0, 36, 1, 24),
  range('cPad', 'composer', ['ריווח פנימי', 'Inner padding'], 4, 32, 1, 10),
  range('cSize', 'composer', ['גודל הטקסט', 'Text size'], 12, 24, 0.5, 14),
  range('cMin', 'composer', ['גובה מזערי של שורת הכתיבה', 'Minimum writing height'], 21, 240, 3, 36),
  range('cWidth', 'composer', ['רוחב התיבה', 'Box width'], 480, 1800, 20, 936),
  choice('cFrame', 'composer', ['מסגרת', 'Frame'], [SITE, ['none', ['ללא', 'None']], ['line', ['קו', 'Line']], ['accent', ['צבע הדגשה', 'Accent']]]),

  choice('fontCode', 'code', ['גופן קוד', 'Code font'], [SITE, ...fontOpts((f) => f.kind === 'mono')], 'site', ['Cousine כולל גם אותיות עבריות ברוחב אחיד.', 'Cousine also includes fixed-width Hebrew letters.'], 'select'),
  choice('syntax', 'code', ['צביעת תחביר', 'Syntax colors'], [SITE, ...Object.entries(SYNTAX).map(([id, s]) => [id, s.name])], 'site', null, 'select'),
  range('codeSize', 'code', ['גודל הטקסט', 'Text size'], 10, 22, 0.5, 13),
  range('codeLine', 'code', ['גובה שורה', 'Line height'], 1.1, 2.2, 0.05, 1.5, '×'),
  range('codeRadius', 'code', ['עיגול פינות', 'Corner radius'], 0, 28, 1, 12),
  range('codeMax', 'code', ['גובה מרבי לפני גלילה', 'Maximum height before scrolling'], 160, 1200, 20, 1200),
  choice('codeWrap', 'code', ['שורות ארוכות', 'Long lines'], [SITE, ['wrap', ['שבירת שורות', 'Wrap']], ['scroll', ['גלילה לרוחב', 'Scroll']]]),

  choice('navSide', 'layout', ['מיקום סרגל הניווט', 'Navigation bar side'], [SITE, ['right', ['ימין', 'Right']], ['left', ['שמאל', 'Left']]]),
  range('navWidth', 'layout', ['רוחב סרגל הניווט', 'Navigation bar width'], 160, 420, 10, 220),
  range('navSize', 'layout', ['גודל הטקסט בסרגל הניווט', 'Navigation text size'], 11, 20, 0.5, 14),
  choice('runSide', 'layout', ['מיקום הגדרות ההרצה', 'Run settings side'], [SITE, ['right', ['ימין', 'Right']], ['left', ['שמאל', 'Left']]]),
  range('runWidth', 'layout', ['רוחב הגדרות ההרצה', 'Run settings width'], 240, 560, 10, 300),
  toggle('focus', 'layout', ['מצב מיקוד', 'Focus mode'], false, ['משאיר על המסך רק את השיחה ואת תיבת הכתיבה. קיצור: Alt+Shift+F.', 'Leaves only the conversation and the prompt box. Shortcut: Alt+Shift+F.']),

  { id: 'hide', cat: 'hide', type: 'set', values: HIDEABLE.map((h) => h[0]), label: ['רכיבים', 'Parts'], def: [] },
  { id: 'customHide', cat: 'hide', type: 'selectors', label: ['רכיבים שנבחרו מהדף', 'Parts picked from the page'], def: [] },

  choice('msgDir', 'hebrew', ['כיוון ההודעות', 'Message direction'], [['smart', ['חכם', 'Smart']], ['auto', ['לפי האות הראשונה', 'First letter']], ['rtl', ['ימין לשמאל', 'RTL']], ['ltr', ['שמאל לימין', 'LTR']], ['site', ['ללא שינוי', 'Unchanged']]], 'smart', ['״חכם״ קובע את הכיוון לכל פסקה לפי רוב הטקסט, גם כשהיא נפתחת במילה באנגלית.', '“Smart” sets each paragraph by its dominant language, even when it opens with an English word.']),
  choice('inputDir', 'hebrew', ['כיוון תיבת הכתיבה', 'Prompt box direction'], [['smart', ['חכם', 'Smart']], ['auto', ['לפי האות הראשונה', 'First letter']], ['rtl', ['ימין לשמאל', 'RTL']], ['ltr', ['שמאל לימין', 'LTR']], ['site', ['ללא שינוי', 'Unchanged']]], 'smart'),
  choice('siteDir', 'hebrew', ['כיוון הממשק של AI Studio', 'AI Studio interface direction'], [SITE, ['rtl', ['ימין לשמאל', 'RTL']]], 'site', ['מעביר את סרגלי הצד, התפריטים והחלונות לסדר עברי.', 'Mirrors sidebars, menus and dialogs into right-to-left order.']),
  choice('siteLang', 'hebrew', ['שפת הממשק של AI Studio', 'AI Studio interface language'], [['site', ['אנגלית', 'English']], ['he', ['עברית', 'Hebrew']]], 'site', ['מתרגם כפתורים, תפריטים ותוויות. תוכן השיחות אינו משתנה.', 'Translates buttons, menus and labels. Conversation content is never touched.']),

  choice('bgKind', 'background', ['סוג הרקע', 'Background type'], [['none', ['אחיד', 'Solid']], ['aurora', ['זוהר', 'Aurora']], ['dots', ['נקודות', 'Dots']], ['grid', ['רשת', 'Grid']], ['gradient', ['מעבר צבע', 'Gradient']], ['rings', ['אדוות', 'Ripples']], ['paper', ['דף מחברת', 'Notebook']], ['image', ['תמונה', 'Image']]], 'none'),
  { id: 'bgImage', cat: 'background', type: 'url', label: ['כתובת התמונה', 'Image address'], def: '', when: (s) => s.bgKind === 'image', help: ['כתובת מלאה שמתחילה ב-https.', 'A full address starting with https.'] },
  range('bgStrength', 'background', ['עוצמה', 'Strength'], 5, 100, 5, 40, '%'),
  toggle('glass', 'background', ['סרגלים שקופים למחצה', 'Translucent panels'], false, ['ניכר במיוחד יחד עם רקע זוהר או תמונה.', 'Most visible with an aurora or image background.']),

  toggle('calm', 'advanced', ['ביטול הנפשות', 'Turn off animations']),
  { id: 'customCss', cat: 'advanced', type: 'css', label: ['CSS אישי', 'Custom CSS'], def: '', help: ['נטען אחרון וגובר על כל שאר ההגדרות.', 'Loaded last, so it overrides every other setting.'] },
];

/** Which mode a settings object asks for right now; `system` is what the computer prefers. */
export function resolveMode(s, system, now = new Date()) {
  if (s.mode === 'light' || s.mode === 'dark') return s.mode;
  if (s.mode !== 'time') return system;
  const a = s.dayStart ?? 7, b = s.dayEnd ?? 19, h = now.getHours();
  return (a <= b ? h >= a && h < b : h >= a || h < b) ? 'light' : 'dark';
}

export const settingById = Object.fromEntries(SETTINGS.map((d) => [d.id, d]));
const clone = (v) => (v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v);
export const DEFAULTS = Object.freeze(Object.fromEntries(SETTINGS.map((d) => [d.id, d.def])));
export const withDefaults = (s = {}) => ({ ...clone(DEFAULTS), ...clone(s) });
export const isDefault = (id, v) => JSON.stringify(v) === JSON.stringify(DEFAULTS[id]);

const goodSelector = (v) => typeof v === 'string' && v.length < 400 && !/[{}@;<]|\/\*/.test(v) && v.trim() !== '';
export const goodUrl = (v) => {
  if (v === '') return true;
  if (typeof v !== 'string' || v.length > 2000 || /["'()\\\s<>]/.test(v)) return false;
  try { return new URL(v).protocol === 'https:'; } catch { return false; }
};

/** Returns a clean value or undefined when it cannot be accepted. */
export function sanitizeValue(id, v) {
  const d = settingById[id];
  if (!d || v === undefined) return undefined;
  switch (d.type) {
    case 'range': return v === null ? null : typeof v === 'number' && Number.isFinite(v) ? Math.min(d.max, Math.max(d.min, v)) : undefined;
    case 'choice': return d.options.some(([o]) => o === v) ? v : undefined;
    case 'text': return typeof v === 'string' ? v.replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, d.max) : undefined;
    case 'color': return normalizeHex(v) || undefined;
    case 'toggle': return typeof v === 'boolean' ? v : undefined;
    case 'set': return Array.isArray(v) ? d.values.filter((x) => v.includes(x)) : undefined;
    case 'selectors': return Array.isArray(v) ? [...new Set(v.filter(goodSelector))].slice(0, 200) : undefined;
    case 'url': return goodUrl(v) ? v : undefined;
    case 'css': return typeof v === 'string' && v.length <= 200000 ? v : undefined;
    case 'colors': {
      if (!v || typeof v !== 'object') return undefined;
      const out = { light: {}, dark: {} };
      for (const m of ['light', 'dark']) for (const [k] of COLOR_KEYS) { const c = normalizeHex(v[m]?.[k]); if (c) out[m][k] = c; }
      return out;
    }
    default: return undefined;
  }
}

/** Sparse, validated copy: unknown keys, bad values and defaults are dropped. */
export function sanitizeSettings(raw) {
  const out = {};
  if (raw && typeof raw === 'object') {
    // 1.x stored logical sides; they are physical now.
    if (raw.userAlign === 'start' || raw.userAlign === 'end') raw = { ...raw, userAlign: (raw.userAlign === 'start') === (raw.siteDir === 'rtl') ? 'right' : 'left' };
    for (const d of SETTINGS) {
      if (!Object.hasOwn(raw, d.id)) continue;
      const v = sanitizeValue(d.id, raw[d.id]);
      if (v !== undefined && !isDefault(d.id, v)) out[d.id] = v;
    }
  }
  return out;
}

// Complete looks: a theme plus matching type, shape and message settings.
export const PRESETS = [
  { id: 'hebrew', name: ['עברית מלאה', 'Full Hebrew'], note: ['ממשק עברי מימין לשמאל', 'Hebrew right-to-left interface'], s: { theme: 'kinneret', siteDir: 'rtl', siteLang: 'he', fontHe: 'heebo', msgStyle: 'bubbles', msgSize: 16, msgLine: 1.7 } },
  { id: 'reading', name: ['קריאה נינוחה', 'Comfortable reading'], note: ['אותיות גדולות על גוון קלף', 'Large serif text on parchment'], s: { theme: 'parchment', fontHe: 'frank', fontLat: 'lora', msgSize: 18, msgLine: 1.8, chatWidth: 760, msgStyle: 'plain', shadow: 'none', density: 'roomy' } },
  { id: 'dev', name: ['סביבת פיתוח', 'Developer'], note: ['צפוף, רחב, ממוקד קוד', 'Dense, wide, code first'], s: { theme: 'arctic', density: 'compact', radius: 6, msgStyle: 'lines', chatWidth: 1240, msgSize: 14, fontCode: 'jetbrains', syntax: 'one', codeSize: 13, codeRadius: 6 } },
  { id: 'glass', name: ['זכוכית', 'Glass'], note: ['זוהר רך ומשטחים שקופים', 'Soft glow, translucent panels'], s: { theme: 'lavender', bgKind: 'aurora', bgStrength: 60, glass: true, radius: 18, shadow: 'soft', msgStyle: 'bubbles', cRadius: 28 } },
  { id: 'minimal', name: ['מינימלי', 'Minimal'], note: ['פחות כפתורים, יותר שקט', 'Fewer buttons, more calm'], s: { theme: 'graphite', shadow: 'none', msgStyle: 'plain', hide: ['navPromo', 'navDisclaimer', 'banner', 'feedback', 'stats', 'disclaimer', 'callouts'] } },
  { id: 'evening', name: ['ערב רגוע', 'Calm evening'], note: ['כהה, חם ומעומעם', 'Dark, warm and dimmed'], s: { theme: 'ember', mode: 'dark', warmth: 35, dim: 10, msgSize: 17, msgLine: 1.75, msgStyle: 'plain', shadow: 'none' } },
  { id: 'notebook', name: ['מחברת', 'Notebook'], note: ['דף שורות וכותרות מסוגננות', 'Ruled page, styled headings'], s: { theme: 'jerusalem', bgKind: 'paper', bgStrength: 45, fontHe: 'frank', fontLat: 'lora', msgStyle: 'plain', headStyle: 'line', msgSize: 17, tableStyle: 'grid', shadow: 'none' } },
  { id: 'access', name: ['ראות מוגברת', 'High visibility'], note: ['ניגודיות וגודל מרביים', 'Maximum contrast and size'], s: { theme: 'contrast', msgSize: 19, msgLine: 1.75, cSize: 18, borderWidth: 2, msgStyle: 'cards', calm: true, uiScale: 110 } },
];
