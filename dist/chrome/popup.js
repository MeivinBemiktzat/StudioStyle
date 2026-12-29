// src/core/fonts.js
var V = "wght@400;500;600;700";
var FONTS = {
  // Hebrew + Latin
  heebo: { family: "Heebo", css: V, he: true, kind: "sans" },
  assistant: { family: "Assistant", css: V, he: true, kind: "sans" },
  rubik: { family: "Rubik", css: V, he: true, kind: "sans" },
  plex: { family: "IBM Plex Sans Hebrew", css: V, he: true, kind: "sans" },
  notosans: { family: "Noto Sans Hebrew", css: V, he: true, kind: "sans" },
  opensans: { family: "Open Sans", css: V, he: true, kind: "sans" },
  varela: { family: "Varela Round", css: "", he: true, kind: "sans" },
  alef: { family: "Alef", css: "wght@400;700", he: true, kind: "sans" },
  miriam: { family: "Miriam Libre", css: "wght@400;700", he: true, kind: "sans" },
  frank: { family: "Frank Ruhl Libre", css: V, he: true, kind: "serif" },
  david: { family: "David Libre", css: "wght@400;500;700", he: true, kind: "serif" },
  notoserif: { family: "Noto Serif Hebrew", css: V, he: true, kind: "serif" },
  // Latin
  inter: { family: "Inter", css: V, kind: "sans" },
  roboto: { family: "Roboto", css: "wght@400;500;700", kind: "sans" },
  sourcesans: { family: "Source Sans 3", css: V, kind: "sans" },
  nunito: { family: "Nunito", css: V, kind: "sans" },
  lora: { family: "Lora", css: V, kind: "serif" },
  merriweather: { family: "Merriweather", css: "wght@400;700", kind: "serif" },
  // Code
  jetbrains: { family: "JetBrains Mono", css: "wght@400;500;700", kind: "mono" },
  firacode: { family: "Fira Code", css: "wght@400;500;700", kind: "mono" },
  sourcecode: { family: "Source Code Pro", css: "wght@400;500;700", kind: "mono" },
  plexmono: { family: "IBM Plex Mono", css: "wght@400;500;700", kind: "mono" },
  cousine: { family: "Cousine", css: "wght@400;700", kind: "mono", he: true }
};

// src/core/color.js
var HEX = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;
var isHex = (v) => typeof v === "string" && HEX.test(v);
function normalizeHex(v) {
  if (!isHex(v)) return null;
  const h2 = v.slice(1).toLowerCase();
  return "#" + (h2.length === 3 ? [...h2].map((c) => c + c).join("") : h2);
}
var rgb = (hex) => {
  const h2 = normalizeHex(hex).slice(1);
  return [0, 2, 4].map((i) => parseInt(h2.slice(i, i + 2), 16));
};
var toHex = (c) => "#" + c.map((x) => Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, "0")).join("");
function mix(a, b, t) {
  const A = rgb(a), B = rgb(b);
  return toHex(A.map((x, i) => x + (B[i] - x) * t));
}
function luminance(hex) {
  const [r, g, b] = rgb(hex).map((x) => {
    x /= 255;
    return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
function readable(fg, backgrounds, min = 4.5) {
  const bgs = [].concat(backgrounds);
  const worst = (c) => Math.min(...bgs.map((b) => contrast(c, b)));
  if (worst(fg) >= min) return normalizeHex(fg);
  const target = worst("#ffffff") > worst("#000000") ? "#ffffff" : "#000000";
  for (let t = 0.05; t < 1; t += 0.05) {
    const c = mix(fg, target, t);
    if (worst(c) >= min) return c;
  }
  return target;
}
var onColor = (bg) => contrast("#ffffff", bg) >= 4.5 || contrast("#ffffff", bg) >= contrast("#111111", bg) ? "#ffffff" : "#111111";

// src/core/themes.js
var T = (id, he, en, light, dark2, group = "color") => ({ id, name: [he, en], light, dark: dark2, group });
var THEMES = [
  T("studio", "סטודיו", "Studio", ["#fbfbfe", "#f3f3fa", "#ffffff", "#1d1d2b", "#5046e5", "#e9e8fd"], ["#14141c", "#101017", "#1c1c27", "#e7e7f0", "#8f88ff", "#2b2952"], "base"),
  T("snow", "שלג", "Snow", ["#ffffff", "#f6f8fa", "#ffffff", "#1b1f24", "#0b6bcb", "#e8f1fb"], ["#15181c", "#101316", "#1c2025", "#e4e8ec", "#6cb2f5", "#22334a"], "base"),
  T("graphite", "גרפיט", "Graphite", ["#f7f7f7", "#eeeeee", "#ffffff", "#202020", "#4b4b4b", "#e6e6e6"], ["#181818", "#121212", "#212121", "#e6e6e6", "#b9b9b9", "#303030"], "base"),
  T("midnight", "חצות", "Midnight", ["#f6f8fc", "#edf1f8", "#ffffff", "#141a26", "#2f5fd0", "#e1eafb"], ["#000000", "#000000", "#0e1014", "#e8ebf0", "#7aa7ff", "#17233d"], "base"),
  T("kinneret", "כנרת", "Kinneret", ["#f5fafc", "#e8f3f7", "#ffffff", "#12303b", "#0a7a98", "#d9eef4"], ["#0c1c23", "#08161c", "#12272f", "#dcebf0", "#4cc3e0", "#16414f"]),
  T("olive", "זית", "Olive", ["#fafaf3", "#f0f1e3", "#fffffb", "#2b2f1b", "#66751d", "#e8ecd2"], ["#171911", "#12140d", "#1f2217", "#e7e9d9", "#b5c763", "#333a1e"]),
  T("pomegranate", "רימון", "Pomegranate", ["#fdf8f8", "#f7ecee", "#ffffff", "#35171d", "#b0213f", "#f8dfe4"], ["#1c1114", "#160c0f", "#26181c", "#f2e2e5", "#f2788f", "#4a1f2a"]),
  T("sand", "חולות", "Dunes", ["#fbf7f0", "#f3ebde", "#fffdf9", "#3a2e20", "#a25a14", "#f3e3cb"], ["#1d1812", "#17130e", "#27211a", "#eee4d6", "#e3a660", "#443320"]),
  T("parchment", "קלף", "Parchment", ["#f7f0df", "#eee4cd", "#fcf7ea", "#3b3020", "#7f4f1d", "#ebdcbc"], ["#211b12", "#1a150e", "#2b2419", "#eadfc8", "#d6a868", "#43361f"]),
  T("desert", "שקיעה במדבר", "Desert dusk", ["#fdf7f4", "#f8eae3", "#ffffff", "#3b2119", "#c2461d", "#fae0d5"], ["#1d1413", "#170f0e", "#291c1a", "#f3e3de", "#ff9670", "#4c2a20"]),
  T("lavender", "לבנדר", "Lavender", ["#faf8fe", "#f1edfa", "#ffffff", "#291f3d", "#7443c0", "#ebe1fa"], ["#17131f", "#110e18", "#211b2d", "#e9e3f3", "#b897f5", "#38295a"]),
  T("mint", "נענע", "Mint", ["#f5fbf8", "#e7f5ee", "#ffffff", "#133027", "#0c7a57", "#d5f0e4"], ["#0e1a16", "#0a1411", "#14251f", "#dcede6", "#55d3a5", "#173f32"]),
  T("forest", "יער", "Forest", ["#f6f9f4", "#e9f0e5", "#ffffff", "#1b2d1b", "#30702f", "#dcebd8"], ["#101810", "#0c130c", "#182318", "#dfeadd", "#87cb7f", "#223c22"]),
  T("rose", "ורד", "Rose", ["#fef8fa", "#faebf1", "#ffffff", "#3a1a28", "#b92d6c", "#fae0ea"], ["#1c1218", "#160d12", "#281a21", "#f3e2ea", "#f48bb8", "#4a2135"]),
  T("coffee", "קפה", "Coffee", ["#f9f5f1", "#f0e8e0", "#fffdfb", "#33241a", "#7d4f2c", "#ecdccd"], ["#1a1512", "#14100d", "#241d19", "#ebe1d9", "#d3a480", "#3d2d22"]),
  T("arctic", "ארקטי", "Arctic", ["#f4f6fa", "#e7ebf3", "#ffffff", "#2b3344", "#3d6a9e", "#dce6f2"], ["#262c38", "#20252f", "#2f3643", "#e6eaf2", "#8ac0d4", "#3a4b61"]),
  T("solar", "שמש", "Solar", ["#fdf6e3", "#f3ebd3", "#fffbf0", "#37474d", "#1c70a8", "#ece4c9"], ["#01252f", "#011e26", "#06303b", "#d3dddc", "#52a9e2", "#0b4351"]),
  T("neon", "ניאון", "Neon", ["#f8f8ff", "#eeeefc", "#ffffff", "#1a1838", "#6d28d9", "#e6e0ff"], ["#0d0b1c", "#090815", "#151230", "#e8e6fb", "#46e0d0", "#2a1d5e"]),
  T("sky", "תכלת", "Tekhelet", ["#f6faff", "#e9f2fd", "#ffffff", "#12283f", "#1667c0", "#d9e9fb"], ["#0f1722", "#0b121b", "#17222f", "#dfe9f4", "#74b6ff", "#1e3a5c"]),
  T("jerusalem", "אבן ירושלמית", "Jerusalem stone", ["#faf6ef", "#f1eadd", "#fffdf8", "#35302a", "#8a5a2b", "#efe3cf"], ["#1b1916", "#151310", "#25221e", "#ebe5db", "#dcb27e", "#3e3427"]),
  T("wine", "בציר", "Vintage", ["#fcf8f9", "#f4e9ec", "#ffffff", "#311820", "#7d1d3f", "#f1dbe2"], ["#190f13", "#13090d", "#24171c", "#efe0e5", "#e58aa8", "#451f2e"]),
  T("turquoise", "אילת", "Eilat", ["#f3fcfb", "#e2f5f3", "#ffffff", "#0f3130", "#0b7772", "#cfeeeb"], ["#0b1b1b", "#071414", "#112626", "#d9edeb", "#43d1c6", "#134442"]),
  T("honey", "דבש", "Honey", ["#fffbf0", "#fbf1d6", "#fffefa", "#352a10", "#8d6200", "#f9e8b8"], ["#1b170d", "#141008", "#262014", "#f0e8d3", "#f0bf4c", "#463715"]),
  T("fog", "ערפל", "Fog", ["#f4f6f7", "#e9edef", "#fcfdfd", "#2a3338", "#4a6572", "#dde5e9"], ["#1a1e20", "#14171a", "#23282b", "#dde3e6", "#9fbccb", "#313d44"]),
  T("anemone", "כלנית", "Anemone", ["#fffafa", "#fdeeee", "#ffffff", "#341616", "#c22727", "#fce0e0"], ["#1b1010", "#140a0a", "#261717", "#f4e2e2", "#ff8b85", "#4d2020"]),
  T("iris", "אירוס", "Iris", ["#f8f8ff", "#ececfb", "#ffffff", "#1d1b3f", "#4b3fae", "#dfddf8"], ["#12111f", "#0d0c17", "#1b1a2c", "#e4e3f4", "#a39bf2", "#302c58"]),
  T("ember", "גחלים", "Embers", ["#fcf6f1", "#f5e9df", "#fffdfb", "#38251a", "#a9441a", "#f5dccb"], ["#17110d", "#110c09", "#211914", "#e9d9cb", "#e8925a", "#432a1c"]),
  T("ink", "דיו", "Ink", ["#f8f7f3", "#efeee8", "#fdfcf9", "#1c1c1a", "#2b2b29", "#e7e5dd"], ["#1a1a19", "#141413", "#222221", "#dedcd4", "#d8d4c6", "#33322f"], "base"),
  T("contrast", "ניגודיות גבוהה", "High contrast", ["#ffffff", "#ffffff", "#ffffff", "#000000", "#0000c8", "#e8e8ff"], ["#000000", "#000000", "#0a0a0a", "#ffffff", "#ffe14d", "#2a2a00"], "base")
];
var themeById = (id) => THEMES.find((t) => t.id === id) || THEMES[0];
var COLOR_KEYS = [
  ["bg", ["רקע ראשי", "Main background"]],
  ["sidebar", ["רקע סרגל הצד", "Sidebar background"]],
  ["surface", ["כרטיסים וחלונות", "Cards and dialogs"]],
  ["text", ["טקסט", "Text"]],
  ["muted", ["טקסט משני", "Secondary text"]],
  ["border", ["מסגרות", "Borders"]],
  ["accent", ["צבע הדגשה", "Accent"]],
  ["link", ["קישורים", "Links"]],
  ["userBg", ["רקע ההודעות שלי", "My messages"]],
  ["modelBg", ["רקע תשובות המודל", "Model replies"]],
  ["composerBg", ["תיבת הכתיבה", "Prompt box"]],
  ["codeBg", ["רקע הקוד", "Code background"]]
];
var toHsl = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255), max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min, l = (max + min) / 2;
  const h2 = !d ? 0 : max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h2 * 60, d ? d / (1 - Math.abs(2 * l - 1)) : 0, l];
};
var hsl = (h2, s, l) => {
  const a = s * Math.min(l, 1 - l), f = (n) => {
    const k = (n + h2 / 30) % 12;
    return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, "0");
  };
  return `#${f(0)}${f(8)}${f(4)}`;
};
function grow(color, tone = "soft") {
  const [h2, s0] = toHsl(normalizeHex(color) || "#5046e5"), s = Math.min(s0, 0.85), k = { calm: 0.12, soft: 0.4, vivid: 0.85 }[tone] ?? 0.4, q = s * k;
  const light = [hsl(h2, q, 0.982), hsl(h2, q, 0.95), hsl(h2, q, 0.997), hsl(h2, Math.min(s, 0.35), 0.13), normalizeHex(color) || "#5046e5", hsl(h2, Math.min(1, q * 1.5), 0.92)];
  const dark2 = [hsl(h2, q * 0.5, 0.09), hsl(h2, q * 0.5, 0.065), hsl(h2, q * 0.45, 0.125), hsl(h2, Math.min(s, 0.2), 0.91), hsl(h2, Math.max(s * 0.8, s0 ? 0.3 : 0), 0.72), hsl(h2, q * 0.75, 0.22)];
  light[4] = readable(light[4], [light[0], light[2]], 4.5);
  return { light, dark: dark2 };
}
var paletteFor = (s, mode) => palette(s.theme === "none" ? "studio" : s.theme, mode, s.colors?.[mode], s.theme === "own" ? grow(s.seed, s.seedTone) : null);
function palette(themeId, mode, overrides = {}, seeds = null) {
  const o = {};
  for (const [k] of COLOR_KEYS) {
    const v = normalizeHex(overrides[k]);
    if (v) o[k] = v;
  }
  const [bg0, side0, surf0, text0, accent0, user0] = (seeds || themeById(themeId))[mode];
  const hc = themeId === "contrast";
  const bg = o.bg || bg0, sidebar = o.sidebar || side0, surface = o.surface || surf0;
  const text2 = o.text || readable(text0, [bg, surface, sidebar], 7);
  const accent = o.accent || accent0;
  const dark2 = mode === "dark";
  const userBg = o.userBg || user0;
  const muted = o.muted || readable(mix(text2, bg, hc ? 0.1 : 0.36), [bg, surface, sidebar, mix(surface, text2, 0.06)], hc ? 7 : 4.6);
  return {
    mode,
    bg,
    sidebar,
    surface,
    text: text2,
    muted,
    accent,
    onAccent: onColor(accent),
    border: o.border || mix(bg, text2, hc ? 0.75 : dark2 ? 0.15 : 0.12),
    borderStrong: o.border ? mix(o.border, text2, 0.25) : mix(bg, text2, hc ? 1 : dark2 ? 0.27 : 0.24),
    raised: mix(surface, text2, dark2 ? 0.05 : 0.035),
    raisedHigh: mix(surface, text2, dark2 ? 0.1 : 0.07),
    hover: mix(bg, text2, dark2 ? 0.09 : 0.06),
    active: mix(bg, accent, dark2 ? 0.26 : 0.14),
    accentSoft: mix(surface, accent, dark2 ? 0.28 : 0.14),
    accentHover: mix(accent, dark2 ? "#ffffff" : "#000000", 0.14),
    disabled: mix(text2, bg, 0.52),
    link: o.link || readable(accent, [bg, surface, userBg], 4.5),
    userBg,
    userText: readable(text2, userBg, 7),
    modelBg: o.modelBg || surface,
    modelText: readable(text2, o.modelBg || surface, 7),
    composerBg: o.composerBg || surface,
    composerText: readable(text2, o.composerBg || surface, 7),
    codeBg: o.codeBg || mix(surface, dark2 ? "#000000" : text2, dark2 ? 0.22 : 0.04)
  };
}
var SYNTAX = {
  github: { name: ["GitHub", "GitHub"], light: ["#cf222e", "#8250df", "#0a3069", "#0550ae", "#6e7781", "#953800"], dark: ["#ff7b72", "#d2a8ff", "#a5d6ff", "#79c0ff", "#8b949e", "#ffa657"] },
  one: { name: ["One", "One"], light: ["#a626a4", "#4078f2", "#50a14f", "#986801", "#8a8b92", "#c18401"], dark: ["#c678dd", "#61afef", "#98c379", "#d19a66", "#7f848e", "#e5c07b"] },
  dracula: { name: ["דרקולה", "Dracula"], light: ["#b4237a", "#4a7a10", "#8a6d00", "#6d3fc0", "#6272a4", "#0b7285"], dark: ["#ff79c6", "#50fa7b", "#f1fa8c", "#bd93f9", "#7f8fc0", "#8be9fd"] },
  earth: { name: ["אדמה", "Earth"], light: ["#9c3d10", "#5d6b12", "#2f6f4f", "#8a5a00", "#857a68", "#6b4a8a"], dark: ["#e8926a", "#c5cf72", "#8fcfa9", "#e6c06c", "#9c917e", "#c3a3e0"] },
  calm: { name: ["רגוע", "Calm"], light: ["#3b5bdb", "#0b7285", "#2b7a4b", "#7048a8", "#7a828c", "#495057"], dark: ["#91a7ff", "#66d9e8", "#8ce99a", "#d0bfff", "#868e96", "#ced4da"] }
};

// src/core/site.js
var HIDEABLE = [
  ["nav", ["סרגל הניווט כולו", "Entire navigation bar"], "nav", "ms-navbar-v2"],
  ["navPromo", ["כרטיסי קידום ושדרוג", "Promo and upgrade cards"], "nav", "ms-navbar-promo-card"],
  ["navDisclaimer", ["הערות בתחתית הסרגל", "Sidebar notices"], "nav", "ms-navbar-disclaimer"],
  ["navIcons", ["שורת הסמלים בתחתית", "Bottom icon row"], "nav", "ms-navbar-footer .icon-button-row"],
  ["toolbar", ["סרגל הכלים העליון כולו", "Entire top toolbar"], "top", "ms-playground-toolbar"],
  ["banner", ["הודעות מערכת בראש הדף", "Site-wide banners"], "top", "ms-global-banner"],
  ["tokens", ["מונה האסימונים", "Token counter"], "top", "ms-playground-toolbar .token-container, ms-token-count"],
  ["compare", ["כפתור מצב השוואה", "Compare mode button"], "top", "[data-test-compare]"],
  ["incognito", ["שיחה זמנית", "Temporary chat"], "top", "[data-test-incognito-toggle]"],
  ["raw", ["תצוגת פלט גולמי", "Raw output toggle"], "top", "[data-test-raw-mode]"],
  ["labels", ["שם הכותב מעל ההודעה", "Author label"], "chat", "ms-chat-turn .author-label"],
  ["thoughts", ["מהלך החשיבה של המודל", "Model thoughts"], "chat", "ms-thought-chunk"],
  ["feedback", ["כפתורי משוב", "Feedback buttons"], "chat", "ms-chat-turn .response-feedback-button, ms-chat-turn .turn-action-strip-feedback"],
  ["stats", ["זמן ריצה ואסימונים להודעה", "Run time and tokens per message"], "chat", "ms-chat-turn .model-run-time-pill, ms-chat-turn .turn-footer-token-pill, ms-chat-turn .turn-footer-separator, ms-chat-turn .turn-action-strip-meta"],
  ["disclaimer", ["הערת ״ייתכנו טעויות״", "“May make mistakes” note"], "chat", "ms-hallucinations-disclaimer"],
  ["callouts", ["הצעות תשלום ושדרוג", "Billing and upgrade callouts"], "chat", "ms-upgrade-options-callout, ms-paid-api-key-callout, ms-drive-permission-nudge"],
  ["mic", ["כפתור הכתבה קולית", "Voice typing button"], "chat", "ms-prompt-box ms-stt-button"],
  ["run", ["לוח הגדרות ההרצה כולו", "Entire run settings panel"], "run", "ms-right-side-panel"],
  ["getCode", ["כפתור קבלת קוד", "Get code button"], "run", "ms-get-code-button, ms-get-code-pill-button"],
  ["sysCard", ["הנחיות מערכת בלוח", "System instructions card"], "run", "ms-run-settings ms-system-instructions-card"],
  ["temperature", ["מחוון הטמפרטורה", "Temperature slider"], "run", '[data-test-id="temperatureSliderContainer"]'],
  ["tools", ["כותרת קבוצת הכלים", "Tools group header"], "run", '[data-test-id="toolsGroupHeader"]']
];

// src/core/schema.js
var SITE = ["site", ["ברירת מחדל", "Default"]];
var fontOpts = (f) => Object.entries(FONTS).filter(([, v]) => f(v)).map(([id, v]) => [id, [v.family, v.family]]);
var range = (id, cat, label, min, max, step, base, unit = "px", help) => ({ id, cat, type: "range", label, min, max, step, base, unit, help, def: null });
var choice = (id, cat, label, options, def = "site", help, ui = "segment") => ({ id, cat, type: "choice", label, options, def, help, ui });
var text = (id, cat, label, max, help) => ({ id, cat, type: "text", label, max, def: "", help });
var toggle = (id, cat, label, def = false, help) => ({ id, cat, type: "toggle", label, def, help });
var SETTINGS = [
  choice("mode", "themes", ["תצוגה", "Appearance"], [["site", ["כמו באתר", "Follow site"]], ["light", ["בהירה", "Light"]], ["dark", ["כהה", "Dark"]], ["system", ["כמו במחשב", "Follow system"]], ["time", ["לפי השעה", "By time of day"]]]),
  { id: "theme", cat: "themes", type: "choice", ui: "themes", label: ["ערכת נושא", "Theme"], options: [["none", ["המראה המקורי", "Original look"]], ["own", ["הצבע שלי", "My color"]], ...THEMES.map((t) => [t.id, t.name])], def: "studio" },
  { id: "seed", cat: "themes", type: "color", label: ["הצבע שלי", "My color"], def: "#5046e5", when: () => false },
  choice("seedTone", "themes", ["עוצמת הצבע ברקעים", "Color in the backgrounds"], [["calm", ["מרומזת", "Hint"]], ["soft", ["רכה", "Soft"]], ["vivid", ["עשירה", "Rich"]]], "soft"),
  range("dayStart", "comfort", ["תחילת התצוגה הבהירה", "Light from"], 0, 23, 1, 7, "h", ["השעות פעילות כשהתצוגה מוגדרת ״לפי השעה״.", "Used when appearance is set to “By time of day”."]),
  range("dayEnd", "comfort", ["תחילת התצוגה הכהה", "Dark from"], 0, 23, 1, 19, "h"),
  range("warmth", "comfort", ["גוון חם", "Warm tint"], 0, 100, 5, 0, "%", ["מפחית את האור הכחול ומקל על קריאה בשעות הערב.", "Softens blue light for evening reading."]),
  range("dim", "comfort", ["עמעום", "Dimming"], 0, 60, 5, 0, "%", ["מכהה את הדף מעבר לבהירות המזערית של המסך.", "Darkens the page beyond the screen’s lowest brightness."]),
  toggle("readFocus", "comfort", ["ריכוז בפסקה אחת", "One paragraph at a time"], false, ["כשהעכבר על פסקה, שאר התשובה מתעמעמת.", "While the pointer is on a paragraph, the rest of the reply fades."]),
  { id: "colors", cat: "colors", type: "colors", label: ["צבעים אישיים", "Custom colors"], def: { light: {}, dark: {} } },
  choice("fontHe", "type", ["גופן לעברית", "Hebrew font"], [SITE, ...fontOpts((f) => f.he && f.kind !== "mono")], "heebo", ["לגופן המקורי של האתר אין אותיות עבריות, ולכן כדאי לבחור כאן גופן ייעודי.", "The site’s own font has no Hebrew letters, so a dedicated one is recommended."], "fonts"),
  choice("fontLat", "type", ["גופן לאנגלית", "English font"], [SITE, ["match", ["זהה לגופן העברי", "Same as Hebrew font"]], ...fontOpts((f) => !f.he && f.kind !== "mono")], "site", null, "select"),
  choice("fontHead", "type", ["גופן לכותרות", "Heading font"], [SITE, ...fontOpts((f) => f.he && f.kind !== "mono")], "site", ["חל על כותרות בתוך תשובות המודל.", "Applies to headings inside model replies."], "select"),
  range("uiScale", "type", ["גודל הממשק", "Interface size"], 80, 130, 5, 100, "%"),
  range("msgSize", "type", ["גודל הטקסט בהודעות", "Message text size"], 12, 24, 0.5, 15),
  range("msgLine", "type", ["גובה שורה בהודעות", "Message line height"], 1.2, 2.2, 0.05, 1.55, "×"),
  range("paraGap", "type", ["רווח בין פסקאות", "Paragraph spacing"], 4, 36, 1, 18),
  range("radius", "shape", ["עיגול פינות", "Corner radius"], 0, 28, 1, 12, "px", ["חל על כפתורים, כרטיסים, תפריטים וחלונות.", "Applies to buttons, cards, menus and dialogs."]),
  range("borderWidth", "shape", ["עובי מסגרות", "Border width"], 0, 4, 0.5, 1),
  choice("shadow", "shape", ["צללים", "Shadows"], [SITE, ["none", ["ללא", "None"]], ["soft", ["עדינים", "Soft"]], ["medium", ["בינוניים", "Medium"]], ["strong", ["בולטים", "Strong"]]]),
  choice("density", "shape", ["צפיפות", "Density"], [SITE, ["compact", ["צפוף", "Compact"]], ["cozy", ["נוח", "Cozy"]], ["roomy", ["מרווח", "Roomy"]]]),
  choice("scrollbar", "shape", ["פסי גלילה", "Scrollbars"], [SITE, ["thin", ["דקים", "Thin"]], ["accent", ["צבעוניים", "Accent"]], ["hidden", ["מוסתרים", "Hidden"]]]),
  choice("msgStyle", "messages", ["סגנון", "Style"], [SITE, ["bubbles", ["בועות", "Bubbles"]], ["cards", ["כרטיסים", "Cards"]], ["lines", ["קווים", "Lines"]], ["plain", ["נקי", "Plain"]]]),
  choice("userAlign", "messages", ["מיקום ההודעות שלי", "My message position"], [SITE, ["right", ["בצד ימין", "Right"]], ["left", ["בצד שמאל", "Left"]], ["full", ["לכל הרוחב", "Full width"]]], "site", ["כברירת מחדל ההודעות שלי בצד ימין, גם בממשק עברי וגם באנגלי.", "By default my messages sit on the right, in both Hebrew and English layouts."]),
  range("chatWidth", "messages", ["רוחב השיחה", "Conversation width"], 560, 1800, 20, 936),
  range("msgGap", "messages", ["רווח בין הודעות", "Gap between messages"], 0, 64, 2, 8),
  range("msgPad", "messages", ["ריווח פנימי", "Inner padding"], 0, 40, 1, 12),
  range("msgRadius", "messages", ["עיגול פינות ההודעה", "Message corners"], 0, 32, 1, 18),
  range("userMax", "messages", ["גובה מרבי להודעות שלי", "Maximum height of my messages"], 120, 1200, 20, 1200, "px", ["הודעה ארוכה יותר תיגלל בתוך עצמה, והתשובה תישאר קרובה.", "Longer messages scroll inside themselves, so the reply stays close."]),
  choice("headStyle", "messages", ["כותרות בתשובות", "Headings in replies"], [SITE, ["accent", ["בצבע ההדגשה", "Accent color"]], ["line", ["עם קו תחתון", "Underlined"]]]),
  choice("tableStyle", "messages", ["טבלאות", "Tables"], [SITE, ["zebra", ["שורות מתחלפות", "Striped"]], ["grid", ["רשת מלאה", "Full grid"]]]),
  text("nameMe", "messages", ["השם שמופיע מעל ההודעות שלי", "Name shown above my messages"], 30),
  text("nameModel", "messages", ["השם שמופיע מעל תשובות המודל", "Name shown above model replies"], 30),
  toggle("rail", "tools", ["סרגל כלים לצד השיחה", "Tool rail beside the conversation"], true, ["ניווט, חיפוש, ייצוא והנחיות שמורות, בשוליים הריקים שליד ההודעות.", "Navigation, search, export and saved prompts, in the empty margin next to the messages."]),
  toggle("counter", "tools", ["מונה מילים ותווים בזמן הכתיבה", "Word and character count while typing"]),
  toggle("draft", "tools", ["שחזור טיוטה", "Draft recovery"], true, ["אם הדף נסגר או נטען מחדש לפני השליחה, אפשר להחזיר את הטקסט. הטיוטה נשמרת רק בלשונית הזאת.", "If the page reloads before you send, the text can be brought back. Drafts stay in this tab only."]),
  choice("doneAlert", "tools", ["הודעה כשהתשובה מוכנה", "Tell me when a reply is ready"], [["off", ["ללא", "Off"]], ["title", ["סימון בלשונית", "Mark the tab"]], ["sound", ["סימון וצליל", "Mark and sound"]]], "off", ["פועל רק כשנמצאים בלשונית אחרת או בחלון אחר.", "Only while you are in another tab or window."]),
  range("cRadius", "composer", ["עיגול פינות", "Corner radius"], 0, 36, 1, 24),
  range("cPad", "composer", ["ריווח פנימי", "Inner padding"], 4, 32, 1, 10),
  range("cSize", "composer", ["גודל הטקסט", "Text size"], 12, 24, 0.5, 14),
  range("cMin", "composer", ["גובה מזערי של שורת הכתיבה", "Minimum writing height"], 21, 240, 3, 36),
  range("cWidth", "composer", ["רוחב התיבה", "Box width"], 480, 1800, 20, 936),
  choice("cFrame", "composer", ["מסגרת", "Frame"], [SITE, ["none", ["ללא", "None"]], ["line", ["קו", "Line"]], ["accent", ["צבע הדגשה", "Accent"]]]),
  choice("fontCode", "code", ["גופן קוד", "Code font"], [SITE, ...fontOpts((f) => f.kind === "mono")], "site", ["Cousine כולל גם אותיות עבריות ברוחב אחיד.", "Cousine also includes fixed-width Hebrew letters."], "select"),
  choice("syntax", "code", ["צביעת תחביר", "Syntax colors"], [SITE, ...Object.entries(SYNTAX).map(([id, s]) => [id, s.name])], "site", null, "select"),
  range("codeSize", "code", ["גודל הטקסט", "Text size"], 10, 22, 0.5, 13),
  range("codeLine", "code", ["גובה שורה", "Line height"], 1.1, 2.2, 0.05, 1.5, "×"),
  range("codeRadius", "code", ["עיגול פינות", "Corner radius"], 0, 28, 1, 12),
  range("codeMax", "code", ["גובה מרבי לפני גלילה", "Maximum height before scrolling"], 160, 1200, 20, 1200),
  choice("codeWrap", "code", ["שורות ארוכות", "Long lines"], [SITE, ["wrap", ["שבירת שורות", "Wrap"]], ["scroll", ["גלילה לרוחב", "Scroll"]]]),
  choice("navSide", "layout", ["מיקום סרגל הניווט", "Navigation bar side"], [SITE, ["right", ["ימין", "Right"]], ["left", ["שמאל", "Left"]]]),
  range("navWidth", "layout", ["רוחב סרגל הניווט", "Navigation bar width"], 160, 420, 10, 220),
  range("navSize", "layout", ["גודל הטקסט בסרגל הניווט", "Navigation text size"], 11, 20, 0.5, 14),
  choice("runSide", "layout", ["מיקום הגדרות ההרצה", "Run settings side"], [SITE, ["right", ["ימין", "Right"]], ["left", ["שמאל", "Left"]]]),
  range("runWidth", "layout", ["רוחב הגדרות ההרצה", "Run settings width"], 240, 560, 10, 300),
  toggle("focus", "layout", ["מצב מיקוד", "Focus mode"], false, ["משאיר על המסך רק את השיחה ואת תיבת הכתיבה. קיצור: Alt+Shift+F.", "Leaves only the conversation and the prompt box. Shortcut: Alt+Shift+F."]),
  { id: "hide", cat: "hide", type: "set", values: HIDEABLE.map((h2) => h2[0]), label: ["רכיבים", "Parts"], def: [] },
  { id: "customHide", cat: "hide", type: "selectors", label: ["רכיבים שנבחרו מהדף", "Parts picked from the page"], def: [] },
  choice("msgDir", "hebrew", ["כיוון ההודעות", "Message direction"], [["smart", ["חכם", "Smart"]], ["auto", ["לפי האות הראשונה", "First letter"]], ["rtl", ["ימין לשמאל", "RTL"]], ["ltr", ["שמאל לימין", "LTR"]], ["site", ["ללא שינוי", "Unchanged"]]], "smart", ["״חכם״ קובע את הכיוון לכל פסקה לפי רוב הטקסט, גם כשהיא נפתחת במילה באנגלית.", "“Smart” sets each paragraph by its dominant language, even when it opens with an English word."]),
  choice("inputDir", "hebrew", ["כיוון תיבת הכתיבה", "Prompt box direction"], [["smart", ["חכם", "Smart"]], ["auto", ["לפי האות הראשונה", "First letter"]], ["rtl", ["ימין לשמאל", "RTL"]], ["ltr", ["שמאל לימין", "LTR"]], ["site", ["ללא שינוי", "Unchanged"]]], "smart"),
  choice("siteDir", "hebrew", ["כיוון הממשק של AI Studio", "AI Studio interface direction"], [SITE, ["rtl", ["ימין לשמאל", "RTL"]]], "site", ["מעביר את סרגלי הצד, התפריטים והחלונות לסדר עברי.", "Mirrors sidebars, menus and dialogs into right-to-left order."]),
  choice("siteLang", "hebrew", ["שפת הממשק של AI Studio", "AI Studio interface language"], [["site", ["אנגלית", "English"]], ["he", ["עברית", "Hebrew"]]], "site", ["מתרגם כפתורים, תפריטים ותוויות. תוכן השיחות אינו משתנה.", "Translates buttons, menus and labels. Conversation content is never touched."]),
  choice("bgKind", "background", ["סוג הרקע", "Background type"], [["none", ["אחיד", "Solid"]], ["aurora", ["זוהר", "Aurora"]], ["dots", ["נקודות", "Dots"]], ["grid", ["רשת", "Grid"]], ["gradient", ["מעבר צבע", "Gradient"]], ["rings", ["אדוות", "Ripples"]], ["paper", ["דף מחברת", "Notebook"]], ["image", ["תמונה", "Image"]]], "none"),
  { id: "bgImage", cat: "background", type: "url", label: ["כתובת התמונה", "Image address"], def: "", when: (s) => s.bgKind === "image", help: ["כתובת מלאה שמתחילה ב-https.", "A full address starting with https."] },
  range("bgStrength", "background", ["עוצמה", "Strength"], 5, 100, 5, 40, "%"),
  toggle("glass", "background", ["סרגלים שקופים למחצה", "Translucent panels"], false, ["ניכר במיוחד יחד עם רקע זוהר או תמונה.", "Most visible with an aurora or image background."]),
  toggle("calm", "advanced", ["ביטול הנפשות", "Turn off animations"]),
  { id: "customCss", cat: "advanced", type: "css", label: ["CSS אישי", "Custom CSS"], def: "", help: ["נטען אחרון וגובר על כל שאר ההגדרות.", "Loaded last, so it overrides every other setting."] }
];
function resolveMode(s, system, now = /* @__PURE__ */ new Date()) {
  if (s.mode === "light" || s.mode === "dark") return s.mode;
  if (s.mode !== "time") return system;
  const a = s.dayStart ?? 7, b = s.dayEnd ?? 19, h2 = now.getHours();
  return (a <= b ? h2 >= a && h2 < b : h2 >= a || h2 < b) ? "light" : "dark";
}
var settingById = Object.fromEntries(SETTINGS.map((d) => [d.id, d]));
var clone = (v) => v && typeof v === "object" ? JSON.parse(JSON.stringify(v)) : v;
var DEFAULTS = Object.freeze(Object.fromEntries(SETTINGS.map((d) => [d.id, d.def])));
var withDefaults = (s = {}) => ({ ...clone(DEFAULTS), ...clone(s) });
var isDefault = (id, v) => JSON.stringify(v) === JSON.stringify(DEFAULTS[id]);
var goodSelector = (v) => typeof v === "string" && v.length < 400 && !/[{}@;<]|\/\*/.test(v) && v.trim() !== "";
var goodUrl = (v) => {
  if (v === "") return true;
  if (typeof v !== "string" || v.length > 2e3 || /["'()\\\s<>]/.test(v)) return false;
  try {
    return new URL(v).protocol === "https:";
  } catch {
    return false;
  }
};
function sanitizeValue(id, v) {
  const d = settingById[id];
  if (!d || v === void 0) return void 0;
  switch (d.type) {
    case "range":
      return v === null ? null : typeof v === "number" && Number.isFinite(v) ? Math.min(d.max, Math.max(d.min, v)) : void 0;
    case "choice":
      return d.options.some(([o]) => o === v) ? v : void 0;
    case "text":
      return typeof v === "string" ? v.replace(/[\u0000-\u001f]/g, " ").trim().slice(0, d.max) : void 0;
    case "color":
      return normalizeHex(v) || void 0;
    case "toggle":
      return typeof v === "boolean" ? v : void 0;
    case "set":
      return Array.isArray(v) ? d.values.filter((x) => v.includes(x)) : void 0;
    case "selectors":
      return Array.isArray(v) ? [...new Set(v.filter(goodSelector))].slice(0, 200) : void 0;
    case "url":
      return goodUrl(v) ? v : void 0;
    case "css":
      return typeof v === "string" && v.length <= 2e5 ? v : void 0;
    case "colors": {
      if (!v || typeof v !== "object") return void 0;
      const out = { light: {}, dark: {} };
      for (const m of ["light", "dark"]) for (const [k] of COLOR_KEYS) {
        const c = normalizeHex(v[m]?.[k]);
        if (c) out[m][k] = c;
      }
      return out;
    }
    default:
      return void 0;
  }
}
function sanitizeSettings(raw) {
  const out = {};
  if (raw && typeof raw === "object") {
    if (raw.userAlign === "start" || raw.userAlign === "end") raw = { ...raw, userAlign: raw.userAlign === "start" === (raw.siteDir === "rtl") ? "right" : "left" };
    for (const d of SETTINGS) {
      if (!Object.hasOwn(raw, d.id)) continue;
      const v = sanitizeValue(d.id, raw[d.id]);
      if (v !== void 0 && !isDefault(d.id, v)) out[d.id] = v;
    }
  }
  return out;
}

// src/core/store.js
var STORAGE_KEY = "studiostyle";
var VERSION = 1;
var PREFS = {
  lang: ["he", "en"],
  enabled: [true, false],
  panelSide: ["auto", "left", "right"],
  launcher: [true, false],
  shortcuts: [true, false],
  updates: [true, false],
  welcomed: [false, true]
};
var defPrefs = () => ({ ...Object.fromEntries(Object.entries(PREFS).map(([k, v]) => [k, v[0]])), launcherY: 62 });
var uid = () => Math.random().toString(36).slice(2, 10);
var cleanName = (n, fallback) => typeof n === "string" && n.trim() ? n.trim().slice(0, 60) : fallback;
function normalizeState(raw) {
  const prefs = defPrefs();
  for (const k in PREFS) if (PREFS[k].includes(raw?.prefs?.[k])) prefs[k] = raw.prefs[k];
  const y = raw?.prefs?.launcherY;
  if (typeof y === "number" && y >= 5 && y <= 95) prefs.launcherY = y;
  const seen = /* @__PURE__ */ new Set();
  let profiles = (Array.isArray(raw?.profiles) ? raw.profiles : []).filter((p) => p && typeof p === "object").map((p) => {
    let id = typeof p.id === "string" && /^[\w-]{1,40}$/.test(p.id) ? p.id : uid();
    if (seen.has(id)) id = uid();
    seen.add(id);
    return { id, name: cleanName(p.name, "StudioStyle"), s: sanitizeSettings(p.s) };
  });
  if (!profiles.length) profiles = [{ id: "main", name: prefs.lang === "en" ? "My design" : "העיצוב שלי", s: {} }];
  const active = profiles.some((p) => p.id === raw?.active) ? raw.active : profiles[0].id;
  return { v: VERSION, rev: raw?.rev || 0, prefs, active, profiles, snippets: cleanSnippets(raw?.snippets) };
}
var cleanSnippets = (list) => (Array.isArray(list) ? list : []).filter((x) => x && typeof x.text === "string" && x.text.trim()).slice(0, 300).map((x) => ({ id: typeof x.id === "string" && /^[\w-]{1,40}$/.test(x.id) ? x.id : uid(), name: cleanName(x.name, x.text.trim().split("\n")[0].slice(0, 40)), text: x.text.slice(0, 2e4) }));
var Store = class {
  constructor(backend) {
    this.backend = backend;
    this.listeners = /* @__PURE__ */ new Set();
    this.undoStack = [];
    this.state = normalizeState(null);
    this.timer = null;
  }
  async load() {
    let raw = null;
    try {
      raw = await this.backend.get();
    } catch (e) {
      console.warn("[StudioStyle] cannot read settings", e);
    }
    this.state = normalizeState(raw);
    this.backend.onChange?.((v) => {
      if (!v || v.rev === this.state.rev) return;
      clearTimeout(this.timer);
      this.timer = null;
      this.state = normalizeState(v);
      this.undoStack = [];
      this.emit("external");
    });
    return this;
  }
  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }
  emit(why) {
    for (const f of [...this.listeners]) f(this.state, why);
  }
  get prefs() {
    return this.state.prefs;
  }
  get profile() {
    return this.state.profiles.find((p) => p.id === this.state.active);
  }
  get settings() {
    return withDefaults(this.profile.s);
  }
  touch(why) {
    this.state.rev = Date.now() + Math.random();
    this.emit(why);
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.flush(), 200);
  }
  async flush() {
    if (!this.timer) return;
    clearTimeout(this.timer);
    this.timer = null;
    try {
      await this.backend.set(JSON.parse(JSON.stringify(this.state)));
      this.emit("saved");
    } catch (e) {
      console.warn("[StudioStyle] cannot save settings", e);
      this.emit("save-failed");
    }
  }
  remember(tag) {
    const last = this.undoStack.at(-1);
    if (tag && last?.tag === tag && Date.now() - last.at < 1200) {
      last.at = Date.now();
      return;
    }
    this.undoStack.push({ tag, at: Date.now(), profiles: JSON.stringify(this.state.profiles), active: this.state.active });
    if (this.undoStack.length > 60) this.undoStack.shift();
  }
  get canUndo() {
    return this.undoStack.length > 0;
  }
  undo() {
    const u = this.undoStack.pop();
    if (!u) return false;
    this.state.profiles = JSON.parse(u.profiles);
    this.state.active = u.active;
    this.touch("undo");
    return true;
  }
  get snippets() {
    return this.state.snippets;
  }
  setSnippets(list) {
    this.state.snippets = cleanSnippets(list);
    this.touch("snippets");
  }
  setPref(k, v) {
    this.state.prefs[k] = v;
    this.touch("pref");
  }
  set(id, value) {
    const v = sanitizeValue(id, value);
    if (v === void 0) return false;
    this.remember(id);
    if (isDefault(id, v)) delete this.profile.s[id];
    else this.profile.s[id] = v;
    this.touch("set");
    return true;
  }
  patch(values) {
    this.remember();
    Object.assign(this.profile.s, sanitizeSettings(values));
    this.touch("set");
  }
  replace(values) {
    this.remember();
    this.profile.s = sanitizeSettings(values);
    this.touch("set");
  }
  reset(ids) {
    this.remember();
    for (const id of ids) delete this.profile.s[id];
    this.touch("set");
  }
  activate(id) {
    if (this.state.profiles.some((p) => p.id === id)) {
      this.state.active = id;
      this.touch("profile");
    }
  }
  cycle() {
    const l = this.state.profiles;
    this.activate(l[(l.findIndex((p) => p.id === this.state.active) + 1) % l.length].id);
    return this.profile;
  }
  add(name, s = {}) {
    this.remember();
    const p = { id: uid(), name: cleanName(name, "StudioStyle"), s: sanitizeSettings(s) };
    this.state.profiles.push(p);
    this.state.active = p.id;
    this.touch("profile");
    return p;
  }
  rename(id, name) {
    const p = this.state.profiles.find((x) => x.id === id);
    if (p) {
      this.remember();
      p.name = cleanName(name, p.name);
      this.touch("profile");
    }
  }
  remove(id) {
    if (this.state.profiles.length < 2) return false;
    this.remember();
    this.state.profiles = this.state.profiles.filter((p) => p.id !== id);
    if (this.state.active === id) this.state.active = this.state.profiles[0].id;
    this.touch("profile");
    return true;
  }
};

// src/entry/chrome-backend.js
var chromeBackend = {
  get: async () => (await chrome.storage.local.get(STORAGE_KEY))[STORAGE_KEY],
  set: (v) => chrome.storage.local.set({ [STORAGE_KEY]: v }),
  onChange: (cb) => chrome.storage.onChanged.addListener((c, area) => {
    if (area === "local" && c[STORAGE_KEY]) cb(c[STORAGE_KEY].newValue);
  })
};

// src/ui/dom.js
var SVG = "http://www.w3.org/2000/svg";
function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else if (k === "class") el.className = v;
    else if (k === "style") for (const [p, x] of Object.entries(v)) p.startsWith("--") ? el.style.setProperty(p, x) : el.style[p] = x;
    else if (k === "value" || k === "checked" || k === "disabled") el[k] = v;
    else el.setAttribute(k, v === true ? "" : v);
  }
  el.append(...kids.flat(Infinity).filter((x) => x != null && x !== false));
  return el;
}
var P = {
  tools: "M4 6h10M4 12h16M4 18h7M18 4v4M14 16v4",
  file: "M14 3H6v18h12V7l-4-4ZM14 3v4h4M12 11v6M9.500 14.500 12 17l2.500-2.500",
  list: "M9 6h11M9 12h11M9 18h11M4.500 6h.01M4.500 12h.01M4.500 18h.01",
  bookmark: "M7 4h10v16l-5-4-5 4V4Z",
  top: "M5 4h14M12 20V8M7 13l5-5 5 5",
  bottom: "M5 20h14M12 4v12M7 11l5 5 5-5",
  prev: "M7 14l5-5 5 5",
  next: "M7 10l5 5 5-5",
  command: "M5 7l5 5-5 5M12 18h7",
  dice: "M5 5h14v14H5zM9 9h.01M15 15h.01M15 9h.01M9 15h.01",
  share: "M9 12h7a4 4 0 0 0 0-8h-1M15 12H8a4 4 0 0 0 0 8h1",
  palette: "M12 3a9 9 0 1 0 0 18c1.4 0 2-1 2-2 0-1.700-1-1.500-1-3 0-1 .8-1.500 2-1.500h2.500A3.500 3.500 0 0 0 21 11c0-4.500-4-8-9-8ZM7.500 11.500h.01M10 7.500h.01M15 7.500h.01",
  drop: "M12 3s6.500 6.500 6.500 11.200A6.500 6.500 0 0 1 12 21a6.500 6.500 0 0 1-6.500-6.800C5.500 9.500 12 3 12 3Z",
  type: "M5 7V5h14v2M12 5v14M9 19h6",
  shape: "M4 10V8a4 4 0 0 1 4-4h2M14 4h2a4 4 0 0 1 4 4v2M20 14v2a4 4 0 0 1-4 4h-2M10 20H8a4 4 0 0 1-4-4v-2",
  chat: "M20 12a7.500 7.500 0 0 1-11 6.600L4 20l1.400-4.500A7.500 7.500 0 1 1 20 12Z",
  pen: "M4 20h16M6 16l1-4 9-9 3 3-9 9-4 1Z",
  code: "m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16",
  layout: "M4 5h16v14H4zM15 5v14",
  eye: "M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  image: "M4 5h16v14H4zM4 16l5-5 5 5 2-2 4 4M15.500 9h.01",
  layers: "m12 3 9 5-9 5-9-5 9-5ZM3 13l9 5 9-5",
  sliders: "M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4",
  close: "M6 6l12 12M18 6 6 18",
  undo: "M4 9h10a6 6 0 0 1 0 12h-3M4 9l4-4M4 9l4 4",
  reset: "M4 12a8 8 0 1 0 2.500-5.800M4 4v4h4",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-4-4",
  plus: "M12 5v14M5 12h14",
  copy: "M9 9h11v11H9zM5 15H4V4h11v1",
  trash: "M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13",
  edit: "M5 19l1-4 9-9 3 3-9 9-4 1Z",
  down: "M12 4v11M7 11l5 5 5-5M5 20h14",
  up: "M12 16V5M7 9l5-5 5 5M5 20h14",
  target: "M12 19a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM12 2v5M12 17v5M2 12h5M17 12h5",
  check: "m5 12.500 4.500 4.500L19 7.500",
  side: "M4 5h16v14H4zM9 5v14",
  sun: "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M5.600 18.400 7 17M17 7l1.400-1.400",
  moon: "M19.500 14A8 8 0 0 1 10 4.500 8 8 0 1 0 19.500 14Z",
  more: "M9 6l6 6-6 6"
};
function icon(name, { size = 20, flip = false } = {}) {
  const s = document.createElementNS(SVG, "svg");
  for (const [k, v] of Object.entries({ viewBox: "0 0 24 24", width: size, height: size, fill: "none", stroke: "currentColor", "stroke-width": 1.7, "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" })) s.setAttribute(k, v);
  if (flip) s.setAttribute("class", "flip");
  const p = document.createElementNS(SVG, name === "aleph" ? "text" : "path");
  if (name === "aleph") {
    for (const [k, v] of Object.entries({ x: 12, y: 19, "text-anchor": "middle", "font-size": 21, "font-weight": 500, fill: "currentColor", stroke: "none" })) p.setAttribute(k, v);
    p.textContent = "א";
  } else p.setAttribute("d", P[name]);
  s.append(p);
  return s;
}
function logo(size = 28) {
  const s = document.createElementNS(SVG, "svg");
  s.setAttribute("viewBox", "0 0 32 32");
  s.setAttribute("width", size);
  s.setAttribute("height", size);
  s.setAttribute("aria-hidden", "true");
  for (const [d, fill, op] of [["M9 2h14a7 7 0 0 1 7 7v14a7 7 0 0 1-7 7H9a7 7 0 0 1-7-7V9a7 7 0 0 1 7-7Z", "var(--accent)", 1], ["M9 8.500h14a1.800 1.800 0 0 1 0 3.600H9a1.800 1.800 0 0 1 0-3.600Z", "var(--on-accent)", 1], ["M15 14.200h8a1.800 1.800 0 0 1 0 3.600h-8a1.800 1.800 0 0 1 0-3.600Z", "var(--on-accent)", 0.75], ["M19.500 19.900H23a1.800 1.800 0 0 1 0 3.600h-3.500a1.800 1.800 0 0 1 0-3.600Z", "var(--on-accent)", 0.5]]) {
    const p = document.createElementNS(SVG, "path");
    p.setAttribute("d", d);
    p.setAttribute("style", `fill:${fill};opacity:${op}`);
    s.append(p);
  }
  return s;
}

// src/ui/strings.js
var STR = {
  he: {
    title: "StudioStyle",
    tagline: "עיצוב אישי ל-AI Studio",
    open: "פתיחת StudioStyle",
    close: "סגירה",
    search: "חיפוש הגדרה",
    noResults: "לא נמצאה הגדרה מתאימה",
    results: "תוצאות החיפוש",
    undo: "ביטול הפעולה האחרונה",
    undone: "הפעולה בוטלה",
    reset: "חזרה לברירת המחדל",
    resetCat: "איפוס הקטגוריה",
    changed: "שונה",
    def: "ברירת מחדל",
    saved: "השינויים נשמרים אוטומטית",
    saveFailed: "השמירה נכשלה. השינויים יאבדו ברענון הדף",
    lang: "שפה",
    side: "העברת החלון לצד השני",
    on: "פעיל",
    off: "כבוי",
    enable: "הפעלת StudioStyle",
    disabledNote: "StudioStyle כבוי, והאתר מוצג בעיצוב המקורי.",
    presets: "מראות מוכנים",
    presetsNote: "מחליפים בלחיצה אחת את הצבעים, הגופנים, הצורה וההודעות.",
    applied: (n) => `המראה ״${n}״ הוחל`,
    allThemes: "כל ערכות הנושא",
    grow: "ערכה מצבע אחד",
    growNote: "בוחרים צבע אהוב, וממנו נבנית ערכה שלמה ונוחה לקריאה, לתצוגה הבהירה ולתצוגה הכהה.",
    shuffle: "הפתעה",
    arrows: "מעבר בין ההודעות שלי:",
    share: "קוד עיצוב",
    shareNote: "שורת טקסט אחת שמכילה את העיצוב, להעברה למחשב אחר או לחבר. CSS אישי אינו נכלל.",
    codeCopy: "העתקת הקוד",
    codePaste: "הדבקת קוד",
    codeCopied: "קוד העיצוב הועתק",
    copyFailed: "ההעתקה נכשלה",
    badCode: "זה אינו קוד עיצוב תקין של StudioStyle.",
    editing: "צבעים לתצוגה",
    light: "בהירה",
    dark: "כהה",
    colorsNote: "כל צבע שלא נבחר נקבע לפי ערכת הנושא. לכל תצוגה צבעים משלה.",
    otherMode: (m) => `הדף מוצג כרגע בתצוגה ${m}, ולכן השינויים כאן ייראו רק לאחר מעבר.`,
    switchTo: (m) => `מעבר לתצוגה ${m}`,
    lowContrast: "הניגודיות נמוכה, והטקסט עלול להיות קשה לקריאה.",
    hex: "קוד צבע",
    pick: "בחירת רכיב מהדף",
    pickNote: "אפשר להסתיר כל רכיב בדף: לוחצים על הכפתור ואז על הרכיב הרצוי.",
    picking: "לחיצה על רכיב תסתיר אותו. ליציאה: Esc",
    hidden: "הרכיב הוסתר",
    showAgain: "הצגה מחדש",
    hideNote: "רכיב כבוי אינו מוצג. התפקוד של האתר אינו משתנה.",
    profiles: "הפרופילים שלי",
    newProfile: "פרופיל חדש",
    duplicate: "שכפול",
    rename: "שינוי שם",
    remove: "מחיקה",
    copyOf: (n) => `עותק של ${n}`,
    profileName: "שם הפרופיל",
    removed: (n) => `הפרופיל ״${n}״ נמחק`,
    active: "בשימוש",
    exportOne: "ייצוא הפרופיל",
    exportAll: "ייצוא הכול",
    import: "ייבוא מקובץ",
    io: "ייבוא וייצוא",
    ioNote: "הקבצים מתאימים גם לתוסף וגם לסקריפט. ייצוא כל הפרופילים כולל גם את ההנחיות השמורות.",
    switched: (n) => `פרופיל ״${n}״`,
    resetProfile: "איפוס הפרופיל כולו",
    imported: (n) => n === 1 ? "פרופיל אחד יובא" : n === 2 ? "שני פרופילים יובאו" : `${n} פרופילים יובאו`,
    badFile: "הקובץ אינו קובץ עיצוב תקין של StudioStyle.",
    newerFile: "הקובץ נוצר בגרסה חדשה יותר. יש לעדכן את StudioStyle ולנסות שוב.",
    cssAsk: "הקובץ כולל CSS אישי, שיכול לשנות כל דבר במראה הדף. כדאי לאשר רק אם מקור הקובץ מוכר.",
    withCss: "ייבוא כולל ה-CSS",
    noCss: "ייבוא בלי ה-CSS",
    cancel: "ביטול",
    save: "שמירה",
    launcher: "לשונית קבועה בשולי הדף",
    launcherNote: "גם כשהלשונית מוסתרת אפשר לפתוח את החלון בקיצור Alt+Shift+S.",
    shortcuts: "קיצורי מקלדת",
    scOpen: "פתיחה וסגירה של החלון",
    scProfile: "מעבר לפרופיל הבא",
    scFocus: "מצב מיקוד",
    general: "כללי",
    updates: "בדיקת עדכונים יומית",
    updatesNote: "הבדיקה פונה ל-GitHub בלבד ואינה שולחת מידע אישי.",
    version: "גרסה",
    newVersion: (v) => `גרסה ${v} זמינה`,
    getUpdate: "הורדת העדכון",
    checkNow: "בדיקה עכשיו",
    upToDate: "זו הגרסה העדכנית ביותר",
    checkFailed: "לא הצלחנו לבדוק. כדאי לנסות שוב מאוחר יותר",
    health: "התאמה לאתר",
    healthNote: "מה זוהה בדף הנוכחי. אם רכיב שמופיע על המסך מסומן כאן כחסר, ייתכן שהאתר השתנה.",
    found: "זוהה",
    missing: "לא בדף זה",
    parts: { app: "היישום", nav: "סרגל הניווט", toolbar: "סרגל הכלים", chat: "השיחה", composer: "תיבת הכתיבה", run: "הגדרות ההרצה", tokens: "משתני העיצוב" },
    preview: "תצוגה מקדימה",
    pvUser: "איך כותבים פונקציה ב-Python שמחברת שני מספרים?",
    pvModel: "כך מגדירים פונקציה בשם add ב-Python:",
    pvModel2: "React היא ספרייה פופולרית לבניית ממשקים.",
    pvInput: "אפשר להתחיל לכתוב כאן",
    pvComment: "חיבור",
    pvNav: ["שיחה", "היסטוריה", "בנייה"],
    welcome: "ברוכים הבאים ל-StudioStyle",
    welcomeText: "כאן מעצבים את AI Studio לפי הטעם האישי. כל שינוי מופיע בדף מיד ונשמר לבד.",
    welcomeHe: "AI Studio בעברית מלאה",
    welcomeHeNote: "ממשק מתורגם, מימין לשמאל",
    welcomeGo: "המשך עם הממשק באנגלית",
    welcomeGoNote: "הודעות בעברית יוצגו נכון גם כך",
    project: "דף הפרויקט"
  },
  en: {
    title: "StudioStyle",
    tagline: "Make AI Studio yours",
    open: "Open StudioStyle",
    close: "Close",
    search: "Search settings",
    noResults: "No matching setting",
    results: "Search results",
    undo: "Undo last change",
    undone: "Change undone",
    reset: "Back to default",
    resetCat: "Reset category",
    changed: "Changed",
    def: "Default",
    saved: "Changes are saved automatically",
    saveFailed: "Saving failed. Changes will be lost on reload",
    lang: "Language",
    side: "Move panel to the other side",
    on: "On",
    off: "Off",
    enable: "Turn on StudioStyle",
    disabledNote: "StudioStyle is off and the site shows its original design.",
    presets: "Ready-made looks",
    presetsNote: "Change colors, fonts, shape and messages in one click.",
    applied: (n) => `“${n}” applied`,
    allThemes: "All themes",
    grow: "Theme from one color",
    growNote: "Pick a color you like and get a complete, readable theme for light and dark.",
    shuffle: "Surprise me",
    arrows: "Move between my messages:",
    share: "Design code",
    shareNote: "One line of text that holds the design, for another computer or a friend. Custom CSS is not included.",
    codeCopy: "Copy code",
    codePaste: "Paste code",
    codeCopied: "Design code copied",
    copyFailed: "Copying failed",
    badCode: "This is not a valid StudioStyle design code.",
    editing: "Colors for",
    light: "light",
    dark: "dark",
    colorsNote: "Any color you don’t pick comes from the theme. Light and dark keep separate colors.",
    otherMode: (m) => `The page is currently ${m}, so changes here show only after switching.`,
    switchTo: (m) => `Switch to ${m}`,
    lowContrast: "Low contrast: this text may be hard to read.",
    hex: "Color code",
    pick: "Pick a part of the page",
    pickNote: "You can hide anything on the page: press the button, then click the part.",
    picking: "Click a part to hide it. Esc to cancel",
    hidden: "Part hidden",
    showAgain: "Show again",
    hideNote: "Parts switched off are not shown. How the site works does not change.",
    profiles: "My profiles",
    newProfile: "New profile",
    duplicate: "Duplicate",
    rename: "Rename",
    remove: "Delete",
    copyOf: (n) => `Copy of ${n}`,
    profileName: "Profile name",
    removed: (n) => `“${n}” deleted`,
    active: "In use",
    exportOne: "Export profile",
    exportAll: "Export everything",
    import: "Import from file",
    io: "Import and export",
    ioNote: "Files work in both the extension and the userscript. Exporting all profiles includes saved prompts.",
    switched: (n) => `Profile “${n}”`,
    resetProfile: "Reset entire profile",
    imported: (n) => n === 1 ? "1 profile imported" : `${n} profiles imported`,
    badFile: "This is not a valid StudioStyle file.",
    newerFile: "This file comes from a newer version. Update StudioStyle and try again.",
    cssAsk: "This file contains custom CSS, which can change anything about how the page looks. Accept it only from a source you know.",
    withCss: "Import with CSS",
    noCss: "Import without CSS",
    cancel: "Cancel",
    save: "Save",
    launcher: "Tab at the edge of the page",
    launcherNote: "With the tab hidden, Alt+Shift+S still opens this panel.",
    shortcuts: "Keyboard shortcuts",
    scOpen: "Open or close this panel",
    scProfile: "Next profile",
    scFocus: "Focus mode",
    general: "General",
    updates: "Check for updates daily",
    updatesNote: "Contacts GitHub only and sends no personal data.",
    version: "Version",
    newVersion: (v) => `Version ${v} is available`,
    getUpdate: "Get the update",
    checkNow: "Check now",
    upToDate: "You have the latest version",
    checkFailed: "Could not check. Try again later",
    health: "Site compatibility",
    healthNote: "What was recognized on this page. If something visible is marked missing, the site may have changed.",
    found: "Found",
    missing: "Not on this page",
    parts: { app: "App", nav: "Navigation bar", toolbar: "Toolbar", chat: "Conversation", composer: "Prompt box", run: "Run settings", tokens: "Design tokens" },
    preview: "Preview",
    pvUser: "How do I write a Python function that adds two numbers?",
    pvModel: "Define a function named add in Python:",
    pvModel2: "שלום means “hello” in Hebrew.",
    pvInput: "Start typing here",
    pvComment: "add",
    pvNav: ["Chat", "History", "Build"],
    welcome: "Welcome to StudioStyle",
    welcomeText: "Shape AI Studio to your taste. Every change shows on the page right away and saves itself.",
    welcomeHe: "AI Studio fully in Hebrew",
    welcomeHeNote: "Translated, right to left",
    welcomeGo: "Keep the English interface",
    welcomeGoNote: "Hebrew messages still display correctly",
    project: "Project page"
  }
};

// src/ui/styles.js
var CSS_TEXT = `
:host{all:initial}
*{box-sizing:border-box;margin:0}
[hidden]{display:none!important}
.root{--r:12px;position:fixed;inset:0;pointer-events:none;z-index:2147483600;font:400 15px/1.6 Heebo,"Segoe UI",Arial,sans-serif;color:var(--text);-webkit-font-smoothing:antialiased}
.root[dir=ltr]{font-family:Inter,"Segoe UI",Arial,sans-serif;font-size:14px;line-height:1.5}
.root>*{pointer-events:auto}
button,input,select,textarea{font:inherit;color:inherit}
button{cursor:pointer;background:none;border:0;padding:0}
button:disabled{opacity:.4;cursor:default}
:focus-visible{outline:2px solid var(--accent);outline-offset:2px}main:focus-visible{outline:none}
[dir=rtl] .flip{transform:scaleX(-1)}
.ltr{direction:ltr;unicode-bidi:isolate}

.tab{position:fixed;width:30px;height:54px;display:grid;place-items:center;background:var(--surface);border:1px solid var(--border);box-shadow:0 4px 18px rgba(0,0,0,.16);touch-action:none;transition:width .15s}
.tab:hover{width:38px}
.tab[data-side=right]{right:0;border-right:0;border-radius:14px 0 0 14px}
.tab[data-side=left]{left:0;border-left:0;border-radius:0 14px 14px 0}

.panel{position:fixed;top:12px;bottom:12px;width:min(500px,calc(100vw - 24px));display:grid;grid-template:auto auto 1fr auto/104px 1fr;background:var(--bg);border:1px solid var(--border);border-radius:20px;box-shadow:0 24px 70px rgba(0,0,0,.28);overflow:hidden}
.panel[data-side=right]{right:12px}.panel[data-side=left]{left:12px}
header{grid-column:1/-1;display:flex;align-items:center;gap:10px;padding:14px 16px 12px}
header h2{font-size:18px;font-weight:700;line-height:1.25}
header p{font-size:13px;color:var(--muted);line-height:1.35}
header .who{flex:1;min-width:0}
.ib{width:36px;height:36px;display:inline-grid;place-items:center;border-radius:10px;color:var(--muted);flex:none}
.ib:hover:not(:disabled){background:var(--hover);color:var(--text)}
.bar{grid-column:1/-1;display:flex;gap:8px;padding:0 16px 12px;border-bottom:1px solid var(--border)}
.field{position:relative;flex:1;min-width:0}
.field svg{position:absolute;inset-inline-start:10px;top:9px;color:var(--muted);pointer-events:none}
.input,select{width:100%;height:38px;background:var(--surface);border:1px solid var(--border-strong);border-radius:10px;padding-inline:12px}
.field .input{padding-inline-start:36px}
.input::placeholder{color:var(--muted);opacity:1}
select{appearance:none;padding-inline-end:32px;background-image:linear-gradient(45deg,transparent 50%,var(--muted) 50%),linear-gradient(-45deg,transparent 50%,var(--muted) 50%);background-size:6px 6px;background-repeat:no-repeat;background-position:right 17px center,right 12px center;text-overflow:ellipsis}
[dir=rtl] select{background-position:left 12px center,left 17px center}
option{background:var(--surface);color:var(--text)}
nav{overflow-y:auto;padding:8px;background:var(--sidebar);border-inline-end:1px solid var(--border);scrollbar-width:thin}
nav button{width:100%;display:grid;justify-items:center;gap:3px;padding:9px 4px 8px;border-radius:12px;font-size:13px;line-height:1.25;color:var(--muted);text-align:center}
nav button:hover{background:var(--hover);color:var(--text)}
nav button[aria-selected=true]{background:var(--active);color:var(--text);font-weight:600}
nav button[aria-selected=true] svg{color:var(--link)}
main{overflow-y:auto;padding:16px;scrollbar-width:thin;scrollbar-color:var(--border-strong) transparent;outline:none}
footer{grid-column:1/-1;display:flex;align-items:center;gap:12px;padding:9px 16px;border-top:1px solid var(--border);font-size:13px;color:var(--muted)}
footer span{flex:1}
.lang{display:flex;border:1px solid var(--border-strong);border-radius:9px;overflow:hidden}
.lang button{padding:3px 11px;font-size:13px;color:var(--muted)}
.lang button[aria-pressed=true]{background:var(--accent);color:var(--on-accent)}

.head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px;min-height:34px}
h3{font-size:19px;font-weight:700;line-height:1.3}
h4{font-size:15px;font-weight:600;margin:24px 0 4px}
h4:first-child{margin-top:0}
.note{font-size:13.5px;color:var(--muted);line-height:1.5;max-width:46ch}
h4+.note{margin-bottom:10px}
.link{color:var(--link);font-size:13.5px;padding:4px 0;text-decoration:none}
.link:hover{text-decoration:underline}
.row{padding:13px 0;border-bottom:1px solid var(--border)}
.row:last-child{border-bottom:0}
.top{display:flex;align-items:center;gap:8px;min-height:28px}
.top label,.top .lbl{font-weight:500;flex:1}
.top output{color:var(--muted);font-size:13.5px;font-variant-numeric:tabular-nums}
.row .note{margin-top:4px}
.clr{width:28px;height:28px;border-radius:8px}
.row>.seg,.row>select,.row>.slide{margin-top:8px}
.seg{display:flex;flex-wrap:wrap;gap:6px}
.chip{min-height:34px;padding:5px 13px;border:1px solid var(--border-strong);border-radius:10px;background:var(--surface);line-height:1.4;font-size:14px}
.chip:hover{background:var(--hover)}
.chip[aria-checked=true],.chip[aria-pressed=true]{background:var(--accent);border-color:var(--accent);color:var(--on-accent);font-weight:500}
.slide{display:flex;align-items:center;gap:12px}
.slide input[type=range]{flex:1;min-width:0;height:24px;accent-color:var(--accent);cursor:pointer}
.num{width:74px;height:34px;text-align:center;direction:ltr;background:var(--surface);border:1px solid var(--border-strong);border-radius:9px;font-variant-numeric:tabular-nums}
.sw{position:relative;width:44px;height:26px;flex:none;border-radius:99px;background:var(--border-strong);transition:background .15s}
.sw::after{content:"";position:absolute;top:3px;inset-inline-start:3px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.35);transition:inset-inline-start .15s}
.sw[aria-checked=true]{background:var(--accent)}
.sw[aria-checked=true]::after{inset-inline-start:21px}
.line{display:flex;align-items:center;gap:12px;padding:8px 0;min-height:44px}
.line .lbl{flex:1;min-width:0}
.line+.line{border-top:1px solid var(--border)}

.presets{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.preset{display:grid;grid-template-columns:auto 1fr;gap:2px 10px;align-items:center;text-align:start;padding:11px 12px;border:1px solid var(--border);border-radius:12px;background:var(--surface)}
.preset:hover{border-color:var(--accent)}
.preset b{font-weight:600}.preset small{grid-column:2;font-size:13px;color:var(--muted);line-height:1.35}
.preset i{grid-row:1/3;width:26px;height:38px;border-radius:7px;border:1px solid var(--border)}
.themes{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.theme{text-align:start;border-radius:12px}
.theme .art{height:66px;border-radius:11px;border:1px solid var(--border);display:grid;grid-template-columns:22% 1fr;overflow:hidden;position:relative}
.theme .art>i{display:block}
.theme .art div{padding:9px 8px;display:grid;gap:6px;align-content:start}
.theme .art div i{height:9px;border-radius:5px}
.theme span{display:block;padding:5px 2px 0;font-size:14px;line-height:1.3}
.theme[aria-checked=true] .art{outline:2.5px solid var(--accent);outline-offset:2px}
.theme[aria-checked=true] span{font-weight:600}
.grow{display:flex;flex-wrap:wrap;align-items:center;gap:8px}.grow input[type=color]{width:46px;height:38px;padding:0;border:1px solid var(--border-strong);border-radius:11px;background:none;cursor:pointer}.grow input::-webkit-color-swatch-wrapper{padding:4px}.grow input::-webkit-color-swatch{border:0;border-radius:7px}
.sd{width:28px;height:28px;border-radius:50%;border:2px solid var(--surface);box-shadow:0 0 0 1px var(--border-strong)}.sd[aria-pressed=true]{box-shadow:0 0 0 2px var(--accent)}.grow .btn{margin-inline-start:auto}
.stack{display:grid;gap:8px;margin-bottom:10px}.stack .btn{justify-content:flex-start}
.fonts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}
.font{padding:9px 12px;border:1px solid var(--border-strong);border-radius:11px;background:var(--surface);text-align:start;line-height:1.35}
.font b{display:block;font-weight:400;font-size:18px}
.font small{color:var(--muted);font:400 12.5px/1.4 Inter,"Segoe UI",Arial,sans-serif;display:block}
.font[aria-checked=true]{border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent)}

.color{display:flex;align-items:center;gap:10px;padding:8px 0;min-height:50px}
.color+.color{border-top:1px solid var(--border)}
.color .lbl{flex:1}
.color input[type=color]{width:38px;height:34px;padding:0;border:1px solid var(--border-strong);border-radius:9px;background:none;cursor:pointer}
.color input[type=color]::-webkit-color-swatch-wrapper{padding:3px}
.color input[type=color]::-webkit-color-swatch{border:0;border-radius:6px}
.color .num{width:92px;font-family:ui-monospace,Consolas,monospace;font-size:13px}
.warn{background:color-mix(in srgb,#e0a100 16%,var(--surface));border:1px solid color-mix(in srgb,#e0a100 45%,var(--surface));border-radius:11px;padding:10px 13px;font-size:14px;margin-bottom:12px}
.warn .link{display:block}
textarea.css{width:100%;min-height:150px;margin-top:8px;padding:11px;direction:ltr;text-align:left;font:13px/1.55 "JetBrains Mono",Consolas,monospace;background:var(--surface);border:1px solid var(--border-strong);border-radius:11px;resize:vertical}

.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:38px;padding:6px 14px;border:1px solid var(--border-strong);border-radius:11px;background:var(--surface);font-weight:500}
.btn:hover{background:var(--hover)}
.btn.main{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}
.btns{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.prof{display:flex;align-items:center;gap:4px;padding:6px;padding-inline-start:12px;border:1px solid var(--border);border-radius:12px;background:var(--surface);margin-bottom:8px}
.prof[data-on]{border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent)}
.prof .nm{flex:1;min-width:0;text-align:start;padding:6px 0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;unicode-bidi:plaintext;font-weight:500}
[dir=rtl] .prof .nm{text-align:right}[dir=ltr] .prof .nm{text-align:left}
.prof small{font-size:12.5px;color:var(--link);font-weight:500;padding-inline:6px}
kbd{font:500 12.5px/1 Inter,"Segoe UI",Arial,sans-serif;direction:ltr;unicode-bidi:isolate;padding:6px 9px;border:1px solid var(--border-strong);border-bottom-width:2px;border-radius:7px;background:var(--surface)}
code{direction:ltr;unicode-bidi:isolate;font:12.5px/1.5 Consolas,monospace;overflow-wrap:anywhere}
.st{font-size:13.5px;color:var(--muted)}.st.ok{color:var(--link)}

.pv{border:1px solid var(--border);border-radius:14px;overflow:hidden;margin-bottom:18px;display:grid;grid-template-columns:88px 1fr;font-size:13px;max-height:250px}
.pv[data-nav=right] .pv-nav{order:2}
.pv-nav{padding:12px 8px;display:grid;gap:4px;align-content:start}
.pv-nav span{padding:3px 8px;border-radius:7px}
.pv-main{padding:12px;display:flex;flex-direction:column;overflow:hidden;min-width:0;position:relative}
.pv-main p{unicode-bidi:plaintext;text-align:start}
.pv pre{direction:ltr;text-align:left;overflow:hidden;white-space:pre;margin-top:6px}
.pv-in{margin-top:auto}

.modal{position:absolute;inset:0;background:color-mix(in srgb,var(--bg) 70%,transparent);backdrop-filter:blur(3px);display:grid;place-items:center;padding:24px;z-index:5}
.card{background:var(--surface);border:1px solid var(--border-strong);border-radius:18px;box-shadow:0 20px 60px rgba(0,0,0,.3);padding:22px;width:100%;max-width:380px}
.card h3{margin-bottom:8px}.card .input{margin-top:10px}
.choice{display:block;width:100%;text-align:start;padding:13px 15px;border:1px solid var(--border-strong);border-radius:13px;margin-top:10px}
.choice:hover{border-color:var(--accent);background:var(--hover)}
.choice b{display:block;font-weight:600}.choice small{font-size:13.5px;color:var(--muted)}
.choice.main{border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent)}
.toast{position:fixed;bottom:28px;left:50%;transform:translateX(-50%);background:#22222e;color:#fff;border-radius:12px;padding:10px 18px;box-shadow:0 10px 34px rgba(0,0,0,.35);display:flex;gap:14px;align-items:center;max-width:92vw}
.toast button{color:#b9b4ff;font-weight:600}
@media(max-width:620px){
  .panel{inset:auto 0 0 0!important;top:12vh!important;width:100%;border-radius:20px 20px 0 0;grid-template:auto auto auto 1fr auto/1fr}
  nav{display:flex;gap:4px;overflow-x:auto;border-inline-end:0;border-bottom:1px solid var(--border);padding:6px 10px}
  nav button{width:auto;min-width:76px;flex:none}
  .bar{border-bottom:0}.pv{grid-template-columns:70px 1fr}
}
@media(max-width:400px){.themes{grid-template-columns:1fr 1fr}.presets{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
`;
var themeVars = (p) => ({ "--bg": p.bg, "--sidebar": p.sidebar, "--surface": p.surface, "--text": p.text, "--muted": p.muted, "--border": p.border, "--border-strong": p.borderStrong, "--accent": p.accent, "--on-accent": p.onAccent, "--hover": p.hover, "--active": p.active, "--link": p.link });

// src/entry/popup.js
var EXTRA = `body{margin:0;width:340px}.root{position:static;pointer-events:auto;background:var(--bg);padding:16px}.root header{padding:0 0 14px}
.sws{display:grid;grid-template-columns:repeat(8,1fr);gap:8px;margin:8px 0 4px}.dot{height:30px;border-radius:10px;border:1px solid var(--border-strong)}.dot[aria-checked=true]{outline:2.5px solid var(--accent);outline-offset:2px}
.btn.main{width:100%;margin-top:14px}.row{padding:11px 0}`;
document.head.append(h("style", {}, CSS_TEXT + EXTRA));
var store = await new Store(chromeBackend).load();
var dark = matchMedia("(prefers-color-scheme: dark)");
async function openPanel() {
  await store.flush();
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  try {
    if ((await chrome.tabs.sendMessage(tab.id, { type: "studiostyle-open" }))?.ok) return window.close();
  } catch {
  }
  await chrome.tabs.create({ url: "https://aistudio.google.com/prompts/new_chat" });
  window.close();
}
function render() {
  const s = store.settings, li = store.prefs.lang === "he" ? 0 : 1, t = STR[store.prefs.lang];
  const mode = resolveMode(s, dark.matches ? "dark" : "light");
  const p = paletteFor(s, mode);
  document.documentElement.lang = store.prefs.lang;
  document.title = t.title;
  const focus = document.activeElement?.dataset?.k;
  document.body.replaceChildren(h(
    "div",
    { class: "root", dir: li ? "ltr" : "rtl", style: { ...themeVars(p), colorScheme: mode } },
    h(
      "header",
      {},
      logo(34),
      h("div", { class: "who" }, h("h2", {}, t.title), h("p", {}, store.prefs.enabled ? t.on : t.off)),
      h("button", { class: "sw", role: "switch", "aria-checked": String(store.prefs.enabled), "aria-label": t.enable, "data-k": "on", onclick: () => store.setPref("enabled", !store.prefs.enabled) })
    ),
    h("div", { class: "row" }, h("label", { for: "pr" }, t.profiles), h("select", { id: "pr", style: { marginTop: "6px" }, "data-k": "pr", onchange: (e) => store.activate(e.target.value) }, store.state.profiles.map((x) => h("option", { value: x.id, selected: x.id === store.state.active }, x.name)))),
    h("div", { class: "row" }, h("span", { class: "lbl" }, settingById.mode.label[li]), h("div", { class: "seg", role: "radiogroup" }, settingById.mode.options.map(([id, n]) => h("button", { class: "chip", role: "radio", "aria-checked": String(s.mode === id), "data-k": `m-${id}`, onclick: () => store.set("mode", id) }, n[li])))),
    h("div", { class: "row" }, h("span", { class: "lbl" }, settingById.theme.label[li]), h("div", { class: "sws", role: "radiogroup" }, THEMES.map((x) => {
      const q = palette(x.id, mode);
      return h("button", { class: "dot", role: "radio", "aria-checked": String(s.theme === x.id), "aria-label": x.name[li], title: x.name[li], "data-k": `t-${x.id}`, style: { background: `linear-gradient(135deg,${q.bg} 50%,${q.accent} 50%)` }, onclick: () => store.set("theme", x.id) });
    }))),
    h("button", { class: "btn main", onclick: openPanel }, icon("sliders", { size: 19 }), t.open)
  ));
  if (focus) document.querySelector(`[data-k="${focus}"]`)?.focus();
}
store.subscribe((_, why) => {
  if (why !== "saved") render();
});
addEventListener("pagehide", () => store.flush());
render();
