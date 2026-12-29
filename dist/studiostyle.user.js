// ==UserScript==
// @name         StudioStyle – custom design for Google AI Studio
// @name:he      StudioStyle – עיצוב אישי ל-Google AI Studio
// @namespace    https://github.com/MeivinBemiktzat/StudioStyle
// @version      1.0.0
// @description  Themes, layout control and first-class Hebrew and right-to-left support for Google AI Studio.
// @description:he  ערכות נושא, שליטה במבנה ותמיכה מלאה בעברית ובכתיבה מימין לשמאל עבור Google AI Studio.
// @author       MeivinBemiktzat
// @license      MIT
// @match        https://aistudio.google.com/*
// @noframes
// @run-at       document-start
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_addValueChangeListener
// @grant        GM_registerMenuCommand
// @homepageURL  https://github.com/MeivinBemiktzat/StudioStyle
// @supportURL   https://github.com/MeivinBemiktzat/StudioStyle/issues
// @updateURL    https://raw.githubusercontent.com/MeivinBemiktzat/StudioStyle/HEAD/dist/studiostyle.user.js
// @downloadURL  https://raw.githubusercontent.com/MeivinBemiktzat/StudioStyle/HEAD/dist/studiostyle.user.js
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAEmklEQVR4AexYXWgcVRT+7uzmbzft1lZjdzcF/wtVlIKUqqjBpJsGSbNFUvogRmPr35NVBF988kUQkgcRW6ltCj7Z2ma3SOJuqvFFDaIUUUFRFNxMaNrQbJvd5md3bu9ZOmFnNjO900w2U+gwJ3fn3u+c8333Tu7Zuwpu8uuWgNVeQKkViLdPbOuKZQ4IOxaPZc7GY+N8ZYxiqwPxNvXNXW3jW2Umx1ZAvOXiunhMHQDXxhhYn7AXAPYIVuyi2LwHCu9nDD93xcY/Jg526SwF7GpVd/Ka3O8A77ELsFJjQoC48QZxIC5WeZYUEN+hxhQfH2KMRawcq9VPHIiLlYgKAaUlY9pAtQjK5mGK9llnpxow4ysE8Nr8QYCF4bGrtBKzWp+ZlkFAe/v/6xnQbQZ55VmI2L+7NbOhnI9BQAP3PSUGDX3i2Uu3wn3Kk+WEjGS51lI+6MXPnPPt5bwMAjhgGCwH6p/r6hg2b6nFQw+7axSTYut5rFoGCwEdHbxOONkWqWe7gvj8yzA+6L8d73/orlFMit3RGRQ0bO9tLS28XkcsrsDQEJsT/ySLAzpAb4ONDL2vheCv0Xvcbyn2y6+HYLsSjDWMjrJZPfuiAL3Dqm1q8kORRltFuX6/zwdEov7rA68hpClNThagade8VrApFgF1vCCdQVpAbobjyMEsCgvSsR0DKfbhT7KYmxPbiaS3tACK91Uih+efm8C7By7gvXfcNYpJsYdP5yiVtDkSQFFpdv78Yx6//equUUyKTTmcmGMBToJXA+tAgBwd2m7b2gPo2bcWva+GpI3w5NcQEN/G5FKVUK4KoG32xf0hPN0awH0P1OLue2ukjfDk99IrITAHGlwVsDakYGNYfg8vTaHpTzjiR2idPC15pCmRVx5dFXApq2FqSlSiZaibUAvITstXTFcFUKU+9NE0vjuTx99/zePffxakjfDkd/TTLLh8HYOrAmjir+Q5Rr7O49jhSzhyKCtthCc/8qc4sua6ANnEbuGqLoC+Kjfd6YPZNtzhg/8GNrCqCtj+RD1272nEM7FAhe3YGRBja3D/5hpHi1M1AdFNftx1jz05OgtsfbTe0UpUTUAwyKRmlqp54xp5WvJIqfTWoFxObm+krXjm8irVAWv64pSVKZRqgh2GTmO//DSLgvyBzFgHxG8uY3YJljNGxWns+1mc+mIG36TyFZYezouxy6IA2h/5zBzNr9DZ5ZCU8aVDy+S5Isw2db4oO/MGjgYB4i01DMoQqjbGzNEogMP7AkwcDQJOj0THzO8YPHRx8G+JYzklgwCAcebz7RXAi/Daxfm0Av9eCI4ou0wCgMHh8H9cU/aVYTzxUQPrOZXaOGkmUyGAAMmRyEmtyDrE66TSs2Nz0YE4EJdkOppcKuySAgiYPBMZruWBLeJ1OkHPq2GidhxlC8EHiYtVfksB5HB8ZH02kWruVub5Jg6lG5z1if4fhKg50bp6U0wx2z+Ktl/jfA/lTKSjvYOjt03bJVLsBvWxk6PNmUQqfGIwHXl7MBV9XIiqFy1z0yhmIt38mGjfSqabj1NOPb9dKyXALsBqj930Aq4CAAD//0Czu5AAAAAGSURBVAMAJJ2afyftdpkAAAAASUVORK5CYII=
// ==/UserScript==

(() => {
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
  var fontUrl = (id) => {
    const f = FONTS[id];
    return f && `https://fonts.googleapis.com/css2?family=${f.family.replace(/ /g, "+")}${f.css ? ":" + f.css : ""}&display=swap`;
  };
  var q = (id) => `"${FONTS[id].family}"`;
  function textStack(he, lat) {
    if (he === "site" && lat === "site") return null;
    const kind = FONTS[he]?.kind || FONTS[lat]?.kind || "sans";
    const parts = [];
    if (lat === "site") parts.push("Inter");
    else if (FONTS[lat]) parts.push(q(lat));
    if (FONTS[he]) parts.push(q(he));
    parts.push(...kind === "serif" ? ['"Times New Roman"', "serif"] : ['"Segoe UI"', "Arial", "sans-serif"]);
    return parts.join(", ");
  }
  var codeStack = (id) => FONTS[id] ? `${q(id)}, "DM Mono", Consolas, Cousine, monospace` : null;
  var fontsInUse = (s) => [s.fontHe, s.fontLat, s.fontCode].filter((id) => FONTS[id]);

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
  function alpha(hex, a) {
    const [r, g, b] = rgb(hex);
    return `rgba(${r},${g},${b},${+a.toFixed(3)})`;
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
  var T = (id, he, en, light, dark, group = "color") => ({ id, name: [he, en], light, dark, group });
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
  function palette(themeId, mode, overrides = {}) {
    const o = {};
    for (const [k] of COLOR_KEYS) {
      const v = normalizeHex(overrides[k]);
      if (v) o[k] = v;
    }
    const [bg0, side0, surf0, text0, accent0, user0] = themeById(themeId)[mode];
    const hc = themeId === "contrast";
    const bg = o.bg || bg0, sidebar = o.sidebar || side0, surface = o.surface || surf0;
    const text = o.text || readable(text0, [bg, surface, sidebar], 7);
    const accent = o.accent || accent0;
    const dark = mode === "dark";
    const userBg = o.userBg || user0;
    const muted = o.muted || readable(mix(text, bg, hc ? 0.1 : 0.36), [bg, surface, sidebar, mix(surface, text, 0.06)], hc ? 7 : 4.6);
    return {
      mode,
      bg,
      sidebar,
      surface,
      text,
      muted,
      accent,
      onAccent: onColor(accent),
      border: o.border || mix(bg, text, hc ? 0.75 : dark ? 0.15 : 0.12),
      borderStrong: o.border ? mix(o.border, text, 0.25) : mix(bg, text, hc ? 1 : dark ? 0.27 : 0.24),
      raised: mix(surface, text, dark ? 0.05 : 0.035),
      raisedHigh: mix(surface, text, dark ? 0.1 : 0.07),
      hover: mix(bg, text, dark ? 0.09 : 0.06),
      active: mix(bg, accent, dark ? 0.26 : 0.14),
      accentSoft: mix(surface, accent, dark ? 0.28 : 0.14),
      accentHover: mix(accent, dark ? "#ffffff" : "#000000", 0.14),
      disabled: mix(text, bg, 0.52),
      link: o.link || readable(accent, [bg, surface, userBg], 4.5),
      userBg,
      userText: readable(text, userBg, 7),
      modelBg: o.modelBg || surface,
      modelText: readable(text, o.modelBg || surface, 7),
      composerBg: o.composerBg || surface,
      composerText: readable(text, o.composerBg || surface, 7),
      codeBg: o.codeBg || mix(surface, dark ? "#000000" : text, dark ? 0.22 : 0.04)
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
  var SITE = {
    app: "ms-app",
    frame: ".banner-and-app-container",
    layout: ".makersuite-layout",
    content: ".layout-wrapper",
    nav: "ms-navbar-v2",
    navContent: ".nav-content",
    navItems: "ms-nav-items-v2, ms-nav-items-main-v2, ms-nav-items-playground-v2, ms-nav-items-build-v2, ms-nav-items-dashboard-v2",
    navToggle: ".floating-toggle-button",
    toolbar: "ms-playground-toolbar",
    header: "ms-header",
    editor: "ms-chunk-editor",
    main: ".chunk-editor-main",
    chat: "ms-chat-session",
    chatContent: ".chat-session-content",
    turn: "ms-chat-turn",
    anyTurn: ":is(ms-chat-turn, ms-bidi-turn, ms-console-turn)",
    turnBox: ".chat-turn-container",
    turnContent: ".turn-content",
    markdown: ".markdown-wrapper, .cmark-node, .very-large-text-container, .user-chunk",
    cmark: "ms-cmark-node",
    code: "ms-code-block",
    composer: "ms-prompt-box",
    composerBox: ".prompt-box-container",
    runPanel: "ms-right-side-panel",
    runSettings: "ms-run-settings",
    icons: ".material-symbols-outlined, .material-symbols-rounded, .material-icons, .google-symbols, mat-icon, .ms-button-icon-symbol"
  };
  var TOKEN_HOSTS = ["body", "ms-prompt-box", "ms-chat-session", ".v4-chat"];
  var HIDEABLE = [
    ["nav", ["סרגל הניווט כולו", "Entire navigation bar"], "nav", "ms-navbar-v2"],
    ["navPromo", ["כרטיסי קידום ושדרוג", "Promo and upgrade cards"], "nav", "ms-navbar-promo-card"],
    ["navDisclaimer", ["הערות בתחתית הסרגל", "Sidebar notices"], "nav", "ms-navbar-disclaimer"],
    ["navIcons", ["שורת הסמלים בתחתית", "Bottom icon row"], "nav", "ms-navbar-footer .icon-button-row"],
    ["toolbar", ["סרגל הכלים העליון כולו", "Entire top toolbar"], "top", "ms-playground-toolbar"],
    ["banner", ["הודעות מערכת בראש הדף", "Site-wide banners"], "top", "ms-global-banner"],
    ["tokens", ["מונה האסימונים", "Token counter"], "top", "ms-playground-toolbar .token-container, ms-token-count"],
    ["compare", ["כפתור מצב השוואה", "Compare mode button"], "top", "[data-test-compare]"],
    ["incognito", ["צ׳אט זמני", "Temporary chat"], "top", "[data-test-incognito-toggle]"],
    ["raw", ["תצוגת פלט גולמי", "Raw output toggle"], "top", "[data-test-raw-mode]"],
    ["labels", ["שם הכותב מעל ההודעה", "Author label"], "chat", "ms-chat-turn .author-label"],
    ["thoughts", ["מהלך החשיבה של המודל", "Model thoughts"], "chat", "ms-thought-chunk"],
    ["feedback", ["כפתורי משוב", "Feedback buttons"], "chat", "ms-chat-turn .response-feedback-button, ms-chat-turn .turn-action-strip-feedback"],
    ["stats", ["זמן ריצה ואסימונים להודעה", "Run time and tokens per message"], "chat", "ms-chat-turn .model-run-time-pill, ms-chat-turn .turn-footer-token-pill, ms-chat-turn .turn-footer-separator, ms-chat-turn .turn-action-strip-meta"],
    ["disclaimer", ["הערת ״ייתכנו טעויות״", "“May make mistakes” note"], "chat", "ms-hallucinations-disclaimer"],
    ["callouts", ["הצעות תשלום ושדרוג", "Billing and upgrade callouts"], "chat", "ms-upgrade-options-callout, ms-paid-api-key-callout, ms-drive-permission-nudge"],
    ["mic", ["כפתור הכתבה קולית", "Voice typing button"], "chat", "ms-prompt-box ms-stt-button"],
    ["run", ["לוח הגדרות ההרצה כולו", "Entire run settings panel"], "run", "ms-right-side-panel"],
    ["getCode", ["כפתור Get code", "Get code button"], "run", "ms-get-code-button, ms-get-code-pill-button"],
    ["sysCard", ["הנחיות מערכת בלוח", "System instructions card"], "run", "ms-run-settings ms-system-instructions-card"],
    ["temperature", ["מחוון הטמפרטורה", "Temperature slider"], "run", '[data-test-id="temperatureSliderContainer"]'],
    ["tools", ["כותרת קבוצת הכלים", "Tools group header"], "run", '[data-test-id="toolsGroupHeader"]']
  ];
  var HIDE_GROUPS = [
    ["nav", ["סרגל הניווט", "Navigation bar"]],
    ["top", ["אזור עליון", "Top area"]],
    ["chat", ["שיחה", "Conversation"]],
    ["run", ["הגדרות הרצה", "Run settings"]]
  ];

  // src/core/schema.js
  var SITE2 = ["site", ["ברירת מחדל", "Default"]];
  var fontOpts = (f) => Object.entries(FONTS).filter(([, v]) => f(v)).map(([id, v]) => [id, [v.family, v.family]]);
  var range = (id, cat, label, min, max, step, base, unit = "px", help) => ({ id, cat, type: "range", label, min, max, step, base, unit, help, def: null });
  var choice = (id, cat, label, options, def = "site", help, ui = "segment") => ({ id, cat, type: "choice", label, options, def, help, ui });
  var toggle = (id, cat, label, def = false, help) => ({ id, cat, type: "toggle", label, def, help });
  var CATEGORIES = [
    ["themes", ["ערכות נושא", "Themes"], "palette"],
    ["colors", ["צבעים", "Colors"], "drop"],
    ["type", ["גופנים וטקסט", "Typography"], "type"],
    ["shape", ["צורה ומרווחים", "Shape & spacing"], "shape"],
    ["messages", ["הודעות", "Messages"], "chat"],
    ["composer", ["תיבת הכתיבה", "Prompt box"], "pen"],
    ["code", ["קוד", "Code"], "code"],
    ["layout", ["מבנה הממשק", "Layout"], "layout"],
    ["hide", ["הצגה והסתרה", "Show & hide"], "eye"],
    ["hebrew", ["עברית וכיווניות", "Hebrew & RTL"], "aleph"],
    ["background", ["רקע", "Background"], "image"],
    ["profiles", ["פרופילים", "Profiles"], "layers"],
    ["advanced", ["מתקדם", "Advanced"], "sliders"]
  ];
  var SETTINGS = [
    choice("mode", "themes", ["תצוגה", "Appearance"], [["site", ["כמו באתר", "Follow site"]], ["light", ["בהירה", "Light"]], ["dark", ["כהה", "Dark"]], ["system", ["כמו במחשב", "Follow system"]]]),
    { id: "theme", cat: "themes", type: "choice", ui: "themes", label: ["ערכת נושא", "Theme"], options: [["none", ["המראה המקורי", "Original look"]], ...THEMES.map((t) => [t.id, t.name])], def: "studio" },
    { id: "colors", cat: "colors", type: "colors", label: ["צבעים אישיים", "Custom colors"], def: { light: {}, dark: {} } },
    choice("fontHe", "type", ["גופן לעברית", "Hebrew font"], [SITE2, ...fontOpts((f) => f.he && f.kind !== "mono")], "heebo", ["לגופן המקורי של האתר אין אותיות עבריות, ולכן כדאי לבחור כאן גופן ייעודי.", "The site’s own font has no Hebrew letters, so a dedicated one is recommended."], "fonts"),
    choice("fontLat", "type", ["גופן לאנגלית", "English font"], [SITE2, ["match", ["זהה לגופן העברי", "Same as Hebrew font"]], ...fontOpts((f) => !f.he && f.kind !== "mono")], "site", null, "select"),
    range("uiScale", "type", ["גודל הממשק", "Interface size"], 80, 130, 5, 100, "%"),
    range("msgSize", "type", ["גודל הטקסט בהודעות", "Message text size"], 12, 24, 0.5, 15),
    range("msgLine", "type", ["גובה שורה בהודעות", "Message line height"], 1.2, 2.2, 0.05, 1.55, "×"),
    range("paraGap", "type", ["רווח בין פסקאות", "Paragraph spacing"], 4, 36, 1, 18),
    range("radius", "shape", ["עיגול פינות", "Corner radius"], 0, 28, 1, 12, "px", ["חל על כפתורים, כרטיסים, תפריטים וחלונות.", "Applies to buttons, cards, menus and dialogs."]),
    range("borderWidth", "shape", ["עובי מסגרות", "Border width"], 0, 4, 0.5, 1),
    choice("shadow", "shape", ["צללים", "Shadows"], [SITE2, ["none", ["ללא", "None"]], ["soft", ["עדינים", "Soft"]], ["medium", ["בינוניים", "Medium"]], ["strong", ["בולטים", "Strong"]]]),
    choice("density", "shape", ["צפיפות", "Density"], [SITE2, ["compact", ["צפוף", "Compact"]], ["cozy", ["נוח", "Cozy"]], ["roomy", ["מרווח", "Roomy"]]]),
    choice("scrollbar", "shape", ["פסי גלילה", "Scrollbars"], [SITE2, ["thin", ["דקים", "Thin"]], ["accent", ["צבעוניים", "Accent"]], ["hidden", ["מוסתרים", "Hidden"]]]),
    choice("msgStyle", "messages", ["סגנון", "Style"], [SITE2, ["bubbles", ["בועות", "Bubbles"]], ["cards", ["כרטיסים", "Cards"]], ["lines", ["קווים", "Lines"]], ["plain", ["נקי", "Plain"]]]),
    choice("userAlign", "messages", ["מיקום ההודעות שלי", "My message position"], [SITE2, ["start", ["בצד ההתחלה", "Start side"]], ["end", ["בצד הסיום", "End side"]], ["full", ["לכל הרוחב", "Full width"]]]),
    range("chatWidth", "messages", ["רוחב השיחה", "Conversation width"], 560, 1800, 20, 936),
    range("msgGap", "messages", ["רווח בין הודעות", "Gap between messages"], 0, 64, 2, 8),
    range("msgPad", "messages", ["ריווח פנימי", "Inner padding"], 0, 40, 1, 12),
    range("msgRadius", "messages", ["עיגול פינות ההודעה", "Message corners"], 0, 32, 1, 18),
    range("cRadius", "composer", ["עיגול פינות", "Corner radius"], 0, 36, 1, 24),
    range("cPad", "composer", ["ריווח פנימי", "Inner padding"], 4, 32, 1, 10),
    range("cSize", "composer", ["גודל הטקסט", "Text size"], 12, 24, 0.5, 14),
    range("cMin", "composer", ["גובה מזערי של שורת הכתיבה", "Minimum writing height"], 21, 240, 3, 36),
    range("cWidth", "composer", ["רוחב התיבה", "Box width"], 480, 1800, 20, 936),
    choice("cFrame", "composer", ["מסגרת", "Frame"], [SITE2, ["none", ["ללא", "None"]], ["line", ["קו", "Line"]], ["accent", ["צבע הדגשה", "Accent"]]]),
    choice("fontCode", "code", ["גופן קוד", "Code font"], [SITE2, ...fontOpts((f) => f.kind === "mono")], "site", ["Cousine כולל גם אותיות עבריות ברוחב אחיד.", "Cousine also includes fixed-width Hebrew letters."], "select"),
    choice("syntax", "code", ["צביעת תחביר", "Syntax colors"], [SITE2, ...Object.entries(SYNTAX).map(([id, s]) => [id, s.name])], "site", null, "select"),
    range("codeSize", "code", ["גודל הטקסט", "Text size"], 10, 22, 0.5, 13),
    range("codeLine", "code", ["גובה שורה", "Line height"], 1.1, 2.2, 0.05, 1.5, "×"),
    range("codeRadius", "code", ["עיגול פינות", "Corner radius"], 0, 28, 1, 12),
    range("codeMax", "code", ["גובה מרבי לפני גלילה", "Maximum height before scrolling"], 160, 1200, 20, 1200),
    choice("codeWrap", "code", ["שורות ארוכות", "Long lines"], [SITE2, ["wrap", ["שבירת שורות", "Wrap"]], ["scroll", ["גלילה לרוחב", "Scroll"]]]),
    choice("navSide", "layout", ["מיקום סרגל הניווט", "Navigation bar side"], [SITE2, ["right", ["ימין", "Right"]], ["left", ["שמאל", "Left"]]]),
    range("navWidth", "layout", ["רוחב סרגל הניווט", "Navigation bar width"], 160, 420, 10, 220),
    range("navSize", "layout", ["גודל הטקסט בסרגל הניווט", "Navigation text size"], 11, 20, 0.5, 14),
    choice("runSide", "layout", ["מיקום הגדרות ההרצה", "Run settings side"], [SITE2, ["right", ["ימין", "Right"]], ["left", ["שמאל", "Left"]]]),
    range("runWidth", "layout", ["רוחב הגדרות ההרצה", "Run settings width"], 240, 560, 10, 300),
    toggle("focus", "layout", ["מצב מיקוד", "Focus mode"], false, ["משאיר על המסך רק את השיחה ואת תיבת הכתיבה. קיצור: Alt+Shift+F.", "Leaves only the conversation and the prompt box. Shortcut: Alt+Shift+F."]),
    { id: "hide", cat: "hide", type: "set", values: HIDEABLE.map((h2) => h2[0]), label: ["רכיבים", "Parts"], def: [] },
    { id: "customHide", cat: "hide", type: "selectors", label: ["רכיבים שנבחרו מהדף", "Parts picked from the page"], def: [] },
    choice("msgDir", "hebrew", ["כיוון ההודעות", "Message direction"], [["smart", ["חכם", "Smart"]], ["auto", ["לפי האות הראשונה", "First letter"]], ["rtl", ["ימין לשמאל", "RTL"]], ["ltr", ["שמאל לימין", "LTR"]], ["site", ["ללא שינוי", "Unchanged"]]], "smart", ["״חכם״ קובע את הכיוון לכל פסקה לפי רוב הטקסט, גם כשהיא נפתחת במילה באנגלית.", "“Smart” sets each paragraph by its dominant language, even when it opens with an English word."]),
    choice("inputDir", "hebrew", ["כיוון תיבת הכתיבה", "Prompt box direction"], [["smart", ["חכם", "Smart"]], ["auto", ["לפי האות הראשונה", "First letter"]], ["rtl", ["ימין לשמאל", "RTL"]], ["ltr", ["שמאל לימין", "LTR"]], ["site", ["ללא שינוי", "Unchanged"]]], "smart"),
    choice("siteDir", "hebrew", ["כיוון הממשק של AI Studio", "AI Studio interface direction"], [SITE2, ["rtl", ["ימין לשמאל", "RTL"]]], "site", ["מעביר את סרגלי הצד, התפריטים והחלונות לסדר עברי.", "Mirrors sidebars, menus and dialogs into right-to-left order."]),
    choice("siteLang", "hebrew", ["שפת הממשק של AI Studio", "AI Studio interface language"], [["site", ["אנגלית", "English"]], ["he", ["עברית", "Hebrew"]]], "site", ["מתרגם כפתורים, תפריטים ותוויות. תוכן השיחות אינו משתנה.", "Translates buttons, menus and labels. Conversation content is never touched."]),
    choice("bgKind", "background", ["סוג הרקע", "Background type"], [["none", ["אחיד", "Solid"]], ["aurora", ["זוהר", "Aurora"]], ["dots", ["נקודות", "Dots"]], ["grid", ["רשת", "Grid"]], ["image", ["תמונה", "Image"]]], "none"),
    { id: "bgImage", cat: "background", type: "url", label: ["כתובת התמונה", "Image address"], def: "", when: (s) => s.bgKind === "image", help: ["כתובת מלאה שמתחילה ב-https.", "A full address starting with https."] },
    range("bgStrength", "background", ["עוצמה", "Strength"], 5, 100, 5, 40, "%"),
    toggle("glass", "background", ["סרגלים שקופים למחצה", "Translucent panels"], false, ["ניכר במיוחד יחד עם רקע זוהר או תמונה.", "Most visible with an aurora or image background."]),
    toggle("calm", "advanced", ["ביטול הנפשות", "Turn off animations"]),
    { id: "customCss", cat: "advanced", type: "css", label: ["CSS אישי", "Custom CSS"], def: "", help: ["נטען אחרון וגובר על כל שאר ההגדרות.", "Loaded last, so it overrides every other setting."] }
  ];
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
      for (const d of SETTINGS) {
        if (!Object.hasOwn(raw, d.id)) continue;
        const v = sanitizeValue(d.id, raw[d.id]);
        if (v !== void 0 && !isDefault(d.id, v)) out[d.id] = v;
      }
    }
    return out;
  }
  var PRESETS = [
    { id: "hebrew", name: ["עברית מלאה", "Full Hebrew"], note: ["ממשק עברי מימין לשמאל", "Hebrew right-to-left interface"], s: { theme: "kinneret", siteDir: "rtl", siteLang: "he", fontHe: "heebo", msgStyle: "bubbles", msgSize: 16, msgLine: 1.7 } },
    { id: "reading", name: ["קריאה נינוחה", "Comfortable reading"], note: ["אותיות גדולות על גוון קלף", "Large serif text on parchment"], s: { theme: "parchment", fontHe: "frank", fontLat: "lora", msgSize: 18, msgLine: 1.8, chatWidth: 760, msgStyle: "plain", shadow: "none", density: "roomy" } },
    { id: "dev", name: ["סביבת פיתוח", "Developer"], note: ["צפוף, רחב, ממוקד קוד", "Dense, wide, code first"], s: { theme: "arctic", density: "compact", radius: 6, msgStyle: "lines", chatWidth: 1240, msgSize: 14, fontCode: "jetbrains", syntax: "one", codeSize: 13, codeRadius: 6 } },
    { id: "glass", name: ["זכוכית", "Glass"], note: ["זוהר רך ומשטחים שקופים", "Soft glow, translucent panels"], s: { theme: "lavender", bgKind: "aurora", bgStrength: 60, glass: true, radius: 18, shadow: "soft", msgStyle: "bubbles", cRadius: 28 } },
    { id: "minimal", name: ["מינימלי", "Minimal"], note: ["פחות כפתורים, יותר שקט", "Fewer buttons, more calm"], s: { theme: "graphite", shadow: "none", msgStyle: "plain", hide: ["navPromo", "navDisclaimer", "banner", "feedback", "stats", "disclaimer", "callouts"] } },
    { id: "access", name: ["ראות מוגברת", "High visibility"], note: ["ניגודיות וגודל מרביים", "Maximum contrast and size"], s: { theme: "contrast", msgSize: 19, msgLine: 1.75, cSize: 18, borderWidth: 2, msgStyle: "cards", calm: true, uiScale: 110 } }
  ];

  // src/core/store.js
  var STORAGE_KEY = "studiostyle";
  var FORMAT = "studiostyle";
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
    return { v: VERSION, rev: raw?.rev || 0, prefs, active, profiles };
  }
  function parseImport(text) {
    let d;
    try {
      d = JSON.parse(text);
    } catch {
      throw new Error("format");
    }
    if (!d || d.format !== FORMAT || !Array.isArray(d.profiles) || !d.profiles.length) throw new Error("format");
    if (d.version > VERSION) throw new Error("newer");
    const profiles = d.profiles.filter((p) => p && typeof p === "object").slice(0, 100).map((p) => ({ name: cleanName(p.name, "StudioStyle"), s: sanitizeSettings(p.s) }));
    if (!profiles.length) throw new Error("format");
    return { profiles, hasCss: profiles.some((p) => p.s.customCss) };
  }
  var serialize = (profiles) => JSON.stringify({ format: FORMAT, version: VERSION, profiles: profiles.map(({ name, s }) => ({ name, s })) }, null, 2);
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

  // src/core/css.js
  var ROOT = ":root[data-studiostyle]";
  var imp = (o) => Object.entries(o).filter(([, v]) => v != null).map(([k, v]) => `${k}:${v}!important`).join(";");
  var rule = (sel, o) => {
    const b = typeof o === "string" ? o : imp(o);
    return b ? `${sel}{${b}}
` : "";
  };
  var under = (list, prefix = ROOT) => list.split(",").map((s) => `${prefix} ${s.trim()}`).join(",");
  var SHADOWS = {
    none: ["none", "none", "none"],
    soft: ["0 1px 2px rgba(0,0,0,.05)", "0 2px 10px rgba(0,0,0,.07)", "0 10px 30px rgba(0,0,0,.12)"],
    medium: ["0 1px 3px rgba(0,0,0,.12)", "0 4px 16px rgba(0,0,0,.13)", "0 14px 40px rgba(0,0,0,.2)"],
    strong: ["0 2px 5px rgba(0,0,0,.2)", "0 8px 26px rgba(0,0,0,.24)", "0 20px 56px rgba(0,0,0,.34)"]
  };
  var DENSITY = { compact: [28, 4, 0.6], cozy: [34, 8, 1.1], roomy: [40, 12, 1.6] };
  function tokens(p) {
    return {
      "--v4-bg-stage": p.bg,
      "--v4-bg-elevated": p.surface,
      "--v4-bg-subtle": p.raised,
      "--v4-bg-subtle-strong": p.raisedHigh,
      "--v4-bg-control": p.raised,
      "--v4-bg-hover": p.hover,
      "--v4-bg-active": p.active,
      "--v4-bg-sidebar": p.sidebar,
      "--v4-button-container-cta": p.accent,
      "--v4-button-container-cta-hover": p.accentHover,
      "--v4-text-primary": p.text,
      "--v4-text-secondary": p.muted,
      "--v4-text-disabled": p.disabled,
      "--v4-text-link": p.link,
      "--v4-icon-primary": p.text,
      "--v4-icon-secondary": p.muted,
      "--v4-border-subtle": p.border,
      "--v4-border-strong": p.borderStrong,
      "--v4-border-active": p.accent,
      "--v4-border-card": p.border,
      "--v4-inline-code-bg": p.codeBg,
      "--v4-nav-surface-container": p.surface,
      "--v4-nav-surface-high": p.raised,
      "--v4-nav-surface-highest": p.raisedHigh,
      "--v4-nav-control-bg": p.surface,
      "--v4-nav-control-border": p.border,
      "--v4-composer-bg-primary": p.composerBg,
      "--v4-composer-text-secondary": readable(p.muted, p.composerBg, 4.5),
      "--v4-composer-panel-add-bg": mix(p.composerBg, p.text, 0.07),
      "--v4-composer-panel-add-hover": mix(p.composerBg, p.text, 0.13),
      "--v4-composer-send-bg": p.accent,
      "--v4-composer-send-bg-hover": p.accentHover,
      "--v4-composer-send-bg-active": p.accentHover,
      "--v4-composer-send-fg": p.onAccent,
      "--v4-composer-send-disabled-bg": mix(p.composerBg, p.text, 0.09),
      "--v4-composer-send-disabled-fg": p.disabled,
      "--v4-composer-focus-ring": p.accent,
      "--color-v3-surface": p.bg,
      "--color-v3-surface-left-nav": p.sidebar,
      "--color-v3-surface-left-nav-border": p.border,
      "--color-v3-overlay-background": alpha(p.bg, 0.72),
      "--color-v3-surface-container": p.surface,
      "--color-v3-surface-container-high": p.raised,
      "--color-v3-surface-container-highest": p.raisedHigh,
      "--color-v3-dialog-surface": p.surface,
      "--color-v3-button-container": p.surface,
      "--color-v3-button-container-high": p.raisedHigh,
      "--color-v3-button-container-highest": mix(p.surface, p.text, 0.18),
      "--color-v3-button-container-accent": p.accentSoft,
      "--color-v3-button-container-accent-hover": mix(p.surface, p.accent, 0.34),
      "--color-v3-text": p.text,
      "--color-v3-text-var": p.muted,
      "--color-v3-text-disable": p.disabled,
      "--color-v3-text-on-button": p.text,
      "--color-v3-text-link": p.link,
      "--color-v3-outline": p.borderStrong,
      "--color-v3-outline-var": p.border,
      "--color-v3-outline-active": p.accent,
      "--color-v3-outline-accent": p.accent,
      "--color-v3-hover": p.hover,
      "--color-nav-item-hover": p.hover,
      "--color-nav-item-active": p.active,
      "--color-v3-orchestrator-bubble": p.userBg,
      "--color-loading-background": p.raised,
      "--color-loading-background-contrast": p.raisedHigh,
      "--color-logo-lockup": p.text,
      "--mat-sys-primary": p.accent,
      "--mat-sys-on-primary": p.onAccent,
      "--mat-sys-background": p.bg,
      "--mat-sys-on-background": p.text,
      "--mat-sys-surface": p.surface,
      "--mat-sys-on-surface": p.text,
      "--mat-sys-on-surface-variant": p.muted,
      "--mat-sys-surface-container": p.surface,
      "--mat-sys-surface-container-high": p.raised,
      "--mat-sys-surface-container-highest": p.raisedHigh,
      "--mat-sys-outline": p.borderStrong,
      "--mat-sys-outline-variant": p.border,
      "--mat-app-background-color": p.bg,
      "--mat-app-text-color": p.text,
      "--mat-option-label-text-color": p.text,
      "--mat-menu-container-color": p.surface,
      "--mat-menu-item-label-text-color": p.text,
      "--mat-menu-item-icon-color": p.muted
    };
  }
  function syntax(root, id, p) {
    const [kw, fn, str, num, com, type] = SYNTAX[id][p.mode].map((c, i) => readable(c, p.codeBg, i === 4 ? 4 : 4.5));
    const h2 = (names, c) => rule(names.map((n) => `${root} .hljs-${n}`).join(","), { color: c });
    return rule(`${root} .hljs`, { color: readable(p.text, p.codeBg, 7) }) + h2(["keyword", "doctag", "template-tag", "selector-tag", "deletion"], kw) + h2(["title", "section", "name"], fn) + h2(["string", "regexp", "addition"], str) + h2(["number", "literal", "attr", "attribute", "meta", "variable", "operator", "selector-attr", "selector-class", "selector-id"], num) + h2(["comment", "quote", "code", "formula"], com) + h2(["built_in", "symbol", "type", "bullet"], type);
  }
  function buildCSS(s) {
    let css = "";
    const themed = s.theme !== "none" || Object.keys(s.colors.light).length || Object.keys(s.colors.dark).length;
    const T2 = SITE.turn, B = SITE.turnBox;
    for (const mode of ["light", "dark"]) {
      const R = `${ROOT}[data-ss-mode="${mode}"]`;
      const p = palette(s.theme === "none" ? "studio" : s.theme, mode, s.colors[mode]);
      if (themed) {
        css += rule(TOKEN_HOSTS.map((h2) => `${R} ${h2}`).join(","), tokens(p));
        css += rule(`${R},${R} body`, { "background-color": p.bg });
        css += rule(`${R} ${SITE.app}`, { background: p.bg });
        const flat = ["cards", "lines", "plain"].includes(s.msgStyle);
        css += rule(`${R} ${T2}`, { "--ms-chat-user-bubble-bg": flat ? "transparent" : p.userBg, "--ms-chat-user-link-color": p.link });
        css += rule(`${R} ${T2} ${B}.user ms-prompt-chunk.text-chunk`, { color: flat && s.msgStyle !== "cards" ? p.text : p.userText });
        css += rule(`${R} ${SITE.composer} textarea`, { color: p.composerText, "caret-color": p.accent });
        css += rule(`${R} ${SITE.composer}`, { "--ms-composer-bg": p.composerBg });
        css += rule(`${R} ${SITE.code}`, { "--code-block-bg": p.codeBg });
        css += rule(`${R} ${SITE.code} :is(pre,code,.hljs)`, { "background-color": "transparent" });
        css += rule(`${R} ::selection`, { "background-color": alpha(p.accent, 0.3) });
        css += rule(`${R} body`, { "accent-color": p.accent });
      }
      if (s.syntax !== "site") css += syntax(R, s.syntax, p);
      if (s.msgStyle === "bubbles") css += rule(`${R} ${T2} ${B}.model:not(.agent-environment) ${SITE.turnContent}`, { "background-color": p.modelBg, color: p.modelText, border: `var(--ss-bw,1px) solid ${p.border}` });
      if (s.msgStyle === "cards") css += rule(`${R} ${T2} ${B}:not(.agent-environment)`, { "background-color": p.modelBg, color: p.modelText, border: `var(--ss-bw,1px) solid ${p.border}` }) + rule(`${R} ${T2} ${B}.user`, { "background-color": p.userBg, color: p.userText });
      if (s.msgStyle === "lines") css += rule(`${R} ${T2} ${B}:not(.agent-environment)`, { "border-inline-start": `3px solid ${p.border}` }) + rule(`${R} ${T2} ${B}.user`, { "border-inline-start-color": p.accent });
      if (s.cFrame !== "site") css += rule(`${R} ${SITE.composer} ${SITE.composerBox}`, { border: s.cFrame === "none" ? "none" : `${s.borderWidth ?? (s.cFrame === "accent" ? 1.5 : 1)}px solid ${s.cFrame === "accent" ? p.accent : p.borderStrong}`, ...s.cFrame === "none" ? { "box-shadow": "none" } : {} }) + rule(`${R} ${SITE.composer} ${SITE.composerBox}::after`, { display: "none" });
      css += backdrop(R, s, p);
      if (s.scrollbar === "accent") css += rule(`${R} *`, { "scrollbar-width": "thin", "scrollbar-color": `${mix(p.bg, p.accent, 0.6)} transparent` });
      if (s.glass) {
        const g = (c) => ({ "background-color": alpha(c, 0.62), "backdrop-filter": "blur(18px) saturate(1.3)" });
        css += rule(`${R} ${SITE.nav} ${SITE.navContent}`, g(p.sidebar)) + rule(`${R} ${SITE.runSettings}`, { "--ms-run-settings-surface": alpha(p.bg, 0.55), ...g(p.bg) }) + rule(`${R} ${SITE.composer} ${SITE.composerBox}`, g(p.composerBg)) + rule(`${R} ${SITE.runPanel} .panel-drawer,${R} ${SITE.nav}`, { background: "transparent" });
      }
    }
    css += typography(s) + shape(s) + messages(s) + composer(s) + code(s) + layout(s) + direction(s);
    if (s.scrollbar === "thin") css += rule(`${ROOT} *`, { "scrollbar-width": "thin" });
    if (s.scrollbar === "hidden") css += rule(`${ROOT} *`, { "scrollbar-width": "none" });
    if (s.calm) css += rule(`${ROOT} *,${ROOT} *::before,${ROOT} *::after`, { "animation-duration": ".01ms", "animation-iteration-count": "1", "transition-duration": ".01ms", "scroll-behavior": "auto" });
    const hidden = HIDEABLE.filter(([id]) => s.hide.includes(id)).map((h2) => h2[3]);
    for (const sel of hidden) css += rule(under(sel), { display: "none" });
    for (const sel of s.customHide) css += rule(`${ROOT} :is(${sel})`, { display: "none" });
    if (s.focus) css += rule(under(`${SITE.nav}, ${SITE.runPanel}, ${SITE.toolbar}, ms-global-banner, ms-hallucinations-disclaimer, ${SITE.main} ms-paid-api-key-callout`), { display: "none" }) + rule(`${ROOT} ${SITE.chat}`, { "padding-top": "16px" });
    if (s.customCss) css += `
/* custom */
${s.customCss}
`;
    return css;
  }
  function backdrop(R, s, p) {
    if (s.bgKind === "none" || s.bgKind === "image" && !(s.bgImage && goodUrl(s.bgImage))) return "";
    const k = (s.bgStrength ?? 40) / 100;
    const ink = (n) => alpha(p.accent, n * k);
    const bg = {
      aurora: { "background-image": `radial-gradient(60vw 60vh at 12% 8%,${ink(0.5)},transparent 70%),radial-gradient(50vw 55vh at 92% 22%,${alpha(mix(p.accent, "#ff5fa2", 0.6), 0.4 * k)},transparent 70%),radial-gradient(60vw 50vh at 60% 105%,${alpha(mix(p.accent, "#19c9b0", 0.65), 0.4 * k)},transparent 70%)` },
      dots: { "background-image": `radial-gradient(${ink(0.75)} 1.2px,transparent 1.3px)`, "background-size": "22px 22px" },
      grid: { "background-image": `linear-gradient(${ink(0.35)} 1px,transparent 1px),linear-gradient(90deg,${ink(0.35)} 1px,transparent 1px)`, "background-size": "32px 32px" },
      image: { "background-image": `linear-gradient(${alpha(p.bg, 1 - k * 0.85)},${alpha(p.bg, 1 - k * 0.85)}),url("${s.bgImage}")`, "background-size": "cover", "background-position": "center" }
    }[s.bgKind];
    return rule(`${R} ${SITE.frame}`, { "background-color": p.bg, ...bg }) + rule(under(`${SITE.layout}, ${SITE.content}, .layout-main, ${SITE.main}`, R), { "background-color": "transparent" }) + rule(under(`${SITE.header}::after, ${SITE.code} mat-expansion-panel-header.sticky::after`, R), { display: "none" });
  }
  function typography(s) {
    let c = "";
    const lat = s.fontLat === "match" ? "none" : s.fontLat;
    const stack = s.fontLat === "match" && s.fontHe === "site" ? null : textStack(s.fontHe, lat);
    const code2 = "pre, pre *, code, code *, kbd, samp, .inline-code, .hljs, .hljs *, .monaco-editor *, .katex, .katex *";
    if (stack) c += rule(`${ROOT} body,${ROOT} body *:not(:is(${SITE.icons}, [class*="material-symbols"], ${code2}))`, { "font-family": stack });
    if (s.uiScale) c += rule(`${ROOT} ${SITE.app},${ROOT} .cdk-overlay-container`, { zoom: s.uiScale / 100 });
    const md = under(SITE.markdown, `${ROOT} ${SITE.anyTurn}`);
    c += rule(md, { "font-size": s.msgSize && `${s.msgSize}px`, "line-height": s.msgLine ?? (s.msgSize ? 1.55 : null) });
    if (s.paraGap != null) c += rule(`${ROOT} ${SITE.turn} ${SITE.cmark} :is(p,ul,ol,blockquote,table):not(:last-child)`, { "margin-bottom": `${s.paraGap}px` });
    return c;
  }
  function shape(s) {
    let c = "";
    if (s.radius != null) {
      const r = s.radius, px = (n) => `${Math.round(n)}px`;
      c += rule(`${ROOT} body`, { "--mat-dialog-container-shape": px(r * 1.5), "--mat-menu-container-shape": px(r), "--mat-select-container-shape": px(r), "--mat-autocomplete-container-shape": px(r), "--docs-card-radius": px(r) });
      c += rule(`${ROOT} [ms-button]:not(.ms-button-borderless.ms-button-icon):not(.ms-button-as)`, { "border-radius": px(r) });
      c += rule(`${ROOT} :is(.mat-mdc-menu-panel,.mat-mdc-select-panel,.cdk-overlay-pane .mat-mdc-dialog-surface,.system-instructions-card)`, { "border-radius": px(r * 1.2) });
      if (s.codeRadius == null) c += codeRadius(r);
      if (s.cRadius == null) c += rule(`${ROOT} ${SITE.composer}`, { "--ms-composer-radius": px(r * 1.6), "--ms-composer-control-radius": px(r), "--ms-composer-send-radius": px(r) }) + rule(`${ROOT} ${SITE.composerBox}`, { "border-radius": px(r * 1.6) });
    }
    if (s.borderWidth != null) {
      const w = `${s.borderWidth}px`;
      c += rule(`${ROOT}`, { "--ss-bw": w });
      c += rule(under(`${SITE.code} .container, [ms-button].ms-button-primary, [ms-button].ms-button-secondary:not(.ms-button-icon), .system-instructions-card, .mat-mdc-menu-panel`), { "border-width": w, "border-style": "solid" });
    }
    if (s.shadow !== "site") {
      const [a, b, d] = SHADOWS[s.shadow];
      c += rule(TOKEN_HOSTS.map((h2) => `${ROOT} ${h2}`).join(","), { "--v4-shadow-control": a, "--v4-shadow-card": b, "--v3-shadow-card": b, "--v3-shadow-card-hover": b, "--v3-shadow-xs": a, "--v3-shadow-sm": a, "--v3-shadow-md": b, "--v3-shadow-lg": d, "--v3-shadow-xl": d, "--v3-shadow-dropdown": d, "--v3-shadow-popover": d, "--v3-shadow-dialog": d, "--v4-composer-shadow-panel": b, "--v4-composer-shadow-panel-hover": b, "--ms-composer-shadow": b, "--ms-composer-shadow-hover": b });
    }
    if (s.density !== "site") {
      const [h2, pad, k] = DENSITY[s.density];
      c += rule(under(`${SITE.nav} [ms-button], ${SITE.runSettings} [ms-button]:not(.ms-button-small)`), { "--ms-button-height-override": `${h2}px`, "min-height": `${h2}px` });
      c += rule(under(`${SITE.runSettings} .settings-item`), { "margin-block": `${pad}px` });
      c += rule(under(".mat-mdc-menu-item, mat-option"), { "min-height": `${h2 + 4}px` });
    }
    return c;
  }
  var codeRadius = (r) => rule(under(`${SITE.code} .container, ${SITE.code} mat-expansion-panel, ${SITE.code} mat-expansion-panel-header`), { "border-radius": `${r}px` });
  var gap = (n) => rule(`${ROOT} ${SITE.chat}`, { "--ms-chat-exchange-gap": `${n}px`, "--ms-chat-reply-gap": `${n}px`, "--ms-chat-block-gap": `${n}px` });
  function messages(s) {
    const T2 = `${ROOT} ${SITE.turn}`, B = SITE.turnBox;
    let c = "";
    const r = s.msgRadius ?? s.radius, pad = s.msgPad;
    if (s.chatWidth) c += rule(under(`${SITE.editor}, ${SITE.chat}, ${SITE.composer}`), { "--ms-chat-column-max-width": `${s.chatWidth}px`, "--ms-chat-session-content-max-width": `${s.chatWidth}px` });
    const boxed = ["bubbles", "cards"].includes(s.msgStyle), k = DENSITY[s.density]?.[2];
    if (s.msgGap != null || boxed || k) c += gap(s.msgGap ?? Math.round((boxed ? 16 : 10) * (k ?? 1)));
    if (s.msgStyle === "bubbles") {
      c += rule(T2, { "--ms-chat-user-bubble-align": "flex-end", "--ms-chat-user-bubble-width": "fit-content", "--ms-chat-user-bubble-max-width": "85%", "--ms-chat-user-text-min-width": "0px", "--ms-chat-user-bubble-inset": "0px", "--ms-chat-user-bubble-radius": `${r ?? 18}px`, "--ms-chat-user-bubble-padding": `${pad ?? 10}px ${(pad ?? 10) + 6}px` });
      c += rule(`${T2} ${B}.model:not(.agent-environment) ${SITE.turnContent}`, { "border-radius": `${r ?? 18}px`, padding: `${pad ?? 14}px ${(pad ?? 14) + 4}px`, "box-sizing": "border-box" });
    } else if (s.msgStyle === "cards") {
      c += rule(`${T2} ${B}:not(.agent-environment)`, { "border-radius": `${r ?? 14}px`, padding: `${pad ?? 16}px ${(pad ?? 16) + 4}px` });
      c += rule(T2, { "--ms-chat-user-bubble-bg": "transparent", "--ms-chat-user-bubble-padding": "0", "--ms-chat-user-bubble-width": "100%", "--ms-chat-user-bubble-max-width": "100%", "--ms-chat-user-bubble-inset": "0px", "--ms-chat-user-bubble-align": "stretch" });
    } else if (s.msgStyle === "lines" || s.msgStyle === "plain") {
      c += rule(T2, { "--ms-chat-user-bubble-bg": "transparent", "--ms-chat-user-bubble-padding": "0", "--ms-chat-user-bubble-width": "100%", "--ms-chat-user-bubble-max-width": "100%", "--ms-chat-user-bubble-inset": "0px", "--ms-chat-user-bubble-align": "stretch" });
      if (s.msgStyle === "lines") c += rule(`${T2} ${B}:not(.agent-environment)`, { "border-radius": "0", "padding-inline": `${pad ?? 16}px` });
      else if (pad != null) c += rule(`${T2} ${B}:not(.agent-environment)`, { "padding-inline": `${pad}px` });
    } else {
      c += rule(T2, { "--ms-chat-user-bubble-radius": s.msgRadius != null ? `${r}px` : null, "--ms-chat-user-bubble-padding": pad != null ? `${pad}px ${pad + 6}px` : null });
    }
    if (s.userAlign !== "site") {
      const full = s.userAlign === "full";
      c += rule(T2, { "--ms-chat-user-bubble-align": full ? "stretch" : `flex-${s.userAlign}`, "--ms-chat-user-bubble-inset": "0px", "--ms-chat-user-bubble-width": full ? "100%" : "fit-content", "--ms-chat-user-bubble-max-width": full ? "100%" : "85%", "--ms-chat-user-text-min-width": "0px" });
    }
    return c;
  }
  function composer(s) {
    const C = `${ROOT} ${SITE.composer}`;
    const w = s.cWidth ?? s.chatWidth;
    let c = rule(C, {
      "--ms-composer-radius": s.cRadius != null ? `${s.cRadius}px` : null,
      "--ms-composer-padding": s.cPad != null ? `${s.cPad}px` : null,
      "--ms-composer-input-font-size": s.cSize ? `${s.cSize}px` : null,
      "--ms-composer-input-line-height": s.cSize ? `${Math.round(s.cSize * 1.5)}px` : null,
      "max-width": w ? `${w}px` : null,
      "--ms-chat-column-max-width": w ? `${w}px` : null
    });
    c += rule(`${C} ${SITE.composerBox}`, { "border-radius": s.cRadius != null ? `${s.cRadius}px` : null, padding: s.cPad != null ? `${s.cPad}px` : null });
    c += rule(`${C} textarea`, { "font-size": s.cSize ? `${s.cSize}px` : null, "line-height": s.cSize ? "1.5" : null });
    c += rule(`${C} .text-wrapper`, { "min-height": s.cMin ? `${s.cMin}px` : null });
    return c;
  }
  function code(s) {
    const C = `${ROOT} ${SITE.code}`;
    let c = "";
    const stack = codeStack(s.fontCode);
    if (stack) c += rule(`${ROOT} :is(pre,code,kbd,samp,.inline-code,.hljs),${ROOT} :is(pre,code,.hljs) *:not(${SITE.icons})`, { "font-family": stack });
    c += rule(`${C} :is(pre,code)`, { "font-size": s.codeSize ? `${s.codeSize}px` : null, "line-height": s.codeLine ?? null });
    if (s.codeRadius != null) c += codeRadius(s.codeRadius);
    if (s.codeMax) c += rule(`${C} pre`, { "max-height": `${s.codeMax}px`, "overflow-y": "auto" });
    if (s.codeWrap === "wrap") c += rule(`${C} :is(pre,code)`, { "white-space": "pre-wrap", "overflow-wrap": "anywhere" });
    if (s.codeWrap === "scroll") c += rule(`${C} :is(pre,code)`, { "white-space": "pre" }) + rule(`${C} pre`, { "overflow-x": "auto" });
    return c;
  }
  function layout(s) {
    const rtl = s.siteDir === "rtl";
    let wide = "";
    const order = (side, natural, moved) => side === "site" || side === natural ? null : moved;
    const nav = order(s.navSide, rtl ? "right" : "left", 9);
    const run = order(s.runSide, rtl ? "left" : "right", -1);
    if (nav != null) wide += rule(`${ROOT} ${SITE.nav}`, { order: nav });
    if (run != null) wide += rule(`${ROOT} ${SITE.runPanel}`, { order: run });
    const navRight = s.navSide === "right" || s.navSide === "site" && rtl;
    const runLeft = s.runSide === "left" || s.runSide === "site" && rtl;
    if (navRight) wide += rule(`${ROOT} ${SITE.nav} ${SITE.navContent}`, { "border-right": "none", "border-left": "1px solid var(--color-v3-outline-var)" }) + rule(`${ROOT} ${SITE.nav} ${SITE.navToggle}`, { left: "auto", right: "20px" }) + rule(`${ROOT} ${SITE.layout}:has(${SITE.navContent}.collapsed) ${SITE.header}`, { "padding-left": "20px" });
    if (runLeft) wide += rule(`${ROOT} ${SITE.runSettings}`, { "border-left": "none", "border-right": "1px solid var(--color-v3-outline-var)" });
    if (s.navWidth) wide += rule(`${ROOT} ${SITE.nav} ${SITE.navContent}.expanded`, { width: `${s.navWidth}px` });
    if (s.runWidth) wide += rule(`${ROOT} ${SITE.runPanel}:not(:has(.is-model-selection)) .content-container`, { width: `${s.runWidth}px` }) + rule(`${ROOT} ${SITE.runSettings}:not(.is-model-selection)`, { width: "100%" }) + rule(`${ROOT} ${SITE.runSettings}:not(.is-model-selection) .settings-items-wrapper`, { width: "100%" });
    let c = wide ? `@media (min-width:961px){${wide}}
` : "";
    if (s.navSize) c += rule(`${ROOT} ${SITE.nav} [ms-button],${ROOT} ${SITE.nav} [ms-button] span:not(${SITE.icons})`, { "font-size": `${s.navSize}px` });
    return c;
  }
  function direction(s) {
    let c = "";
    c += rule(under("pre, code, kbd, samp, .katex, .inline-code, ms-code-block"), { direction: "ltr", "unicode-bidi": "isolate" }) + rule(under("pre, ms-code-block"), { "text-align": "left" });
    if (s.msgDir !== "site") {
      const M = `${ROOT} ${SITE.anyTurn}`;
      c += rule(`${M} [dir]`, { "text-align": "start" });
      c += rule(`${M} [dir="rtl"]`, { direction: "rtl", "letter-spacing": "0" }) + rule(`${M} [dir="ltr"]`, { direction: "ltr" });
      c += rule(`${M} ${SITE.cmark} :is(ul,ol)`, { "padding-left": "0", "padding-right": "0", "padding-inline-start": "26px" });
      c += rule(`${M} ${SITE.cmark} :is(td,th)`, { "text-align": "start" });
      c += rule(`${M} blockquote[dir="rtl"]`, { "border-left": "none", "border-right": "3px solid var(--color-v3-outline)", "padding-left": "0", "padding-right": "16px" });
      c += rule(`${M} a`, { "unicode-bidi": "isolate" });
    }
    if (s.inputDir !== "site") c += rule(`${ROOT} textarea[data-ss-dir="rtl"]`, { direction: "rtl", "text-align": "right" }) + rule(`${ROOT} textarea[data-ss-dir="ltr"]`, { direction: "ltr", "text-align": "left" });
    if (s.siteDir === "rtl") {
      c += rule(under(`${SITE.layout}, .cdk-overlay-pane > *`), { direction: "rtl" });
      c += rule(under(".token-container, .token-count-value, .v3-token-count-value, .turn-footer-token-pill, .model-run-time-pill"), { direction: "ltr", "unicode-bidi": "isolate" });
      c += rule(under('mat-slider, .mat-mdc-slider, ms-slider input[type="range"], .mat-mdc-slide-toggle button, .mdc-switch, input[type="number"], .monaco-editor'), { direction: "ltr" });
      c += rule(under(".nav-item-main-text, .mat-mdc-menu-item, .mdc-list-item__primary-text, .settings-item, .flyout-section-label"), { "text-align": "start" });
      c += rule(`${ROOT} ${SITE.nav} .navbar-toggle-button`, { "margin-left": "0", "margin-inline-start": "auto" });
      c += rule(`${ROOT} :is(${SITE.nav},.cdk-overlay-pane) .mat-mdc-menu-item .mat-icon-no-color`, { "margin-right": "0", "margin-inline-end": "12px" });
      c += rule(`${ROOT} ${SITE.turn} .actions-container .actions`, { right: "auto", left: "0" });
      c += `@media (max-width:960px){${rule(`${ROOT} ${SITE.nav} ${SITE.navContent}`, { left: "auto", right: "0" })}${rule(`${ROOT} ${SITE.nav} ${SITE.navContent}.collapsed`, { transform: "translate(100%)" })}${rule(`${ROOT} ${SITE.runPanel}`, { right: "auto", left: "0" })}}
`;
      c += rule(under("[data-ss-flip]"), { transform: "scaleX(-1)" });
    }
    return c;
  }

  // src/core/bidi.js
  var RTL = /[\u0590-\u05ff\u0600-\u06ff\ufb1d-\ufdff\ufe70-\ufefc]/g;
  var LTR = /[A-Za-z\u00c0-\u024f\u0370-\u03ff\u0400-\u04ff]/g;
  var NOISE = /https?:\/\/\S+|\S+@\S+|`[^`]*`|\$[^$]*\$/g;
  var SHARE = 0.3;
  function detectDir(text, mode = "smart") {
    if (mode === "rtl" || mode === "ltr") return mode;
    const t = String(text || "").slice(0, 4e3);
    if (mode === "auto") {
      const m = t.match(/[A-Za-z\u00c0-\u024f\u0370-\u04ff\u0590-\u06ff\ufb1d-\ufdff\ufe70-\ufefc]/);
      return m ? m[0].search(RTL) >= 0 ? "rtl" : "ltr" : null;
    }
    const clean = t.replace(NOISE, " ");
    const r = (clean.match(RTL) || []).length;
    const l = (clean.match(LTR) || []).length;
    if (!r && !l) return /[A-Za-z]/.test(t) ? "ltr" : null;
    return r / (r + l) >= SHARE ? "rtl" : "ltr";
  }

  // src/core/hebrew-ui.js
  var HE = {
    // Navigation
    "Playground": "סביבת ניסוי",
    "Home": "בית",
    "Build": "בנייה",
    "Dashboard": "לוח בקרה",
    "Documentation": "תיעוד",
    "Learn": "לימוד",
    "API reference": "מדריך ה-API",
    "History": "היסטוריה",
    "Recent": "אחרונים",
    "Gallery": "גלריה",
    "My apps": "היישומים שלי",
    "New app": "יישום חדש",
    "Create an app": "יצירת יישום",
    "Pinned": "מוצמדים",
    "Pin": "הצמדה",
    "Unpin": "ביטול הצמדה",
    "Pin app": "הצמדת היישום",
    "Unpin app": "ביטול הצמדת היישום",
    "Browse Gallery": "עיון בגלריה",
    "API Keys": "מפתחות API",
    "Get API key": "קבלת מפתח API",
    "Projects": "פרויקטים",
    "Usage": "שימוש",
    "Rate Limit": "מגבלות קצב",
    "Billing": "חיוב",
    "Spend": "הוצאות",
    "Logs": "יומנים",
    "Changelog": "יומן שינויים",
    "Chat": "שיחה",
    "Stream": "שידור חי",
    "Search": "חיפוש",
    "Filter": "סינון",
    "Clear search": "ניקוי החיפוש",
    "No prompts yet": "אין עדיין הנחיות",
    "No apps yet": "אין עדיין יישומים",
    "Couldn't load recent prompts": "טעינת ההנחיות האחרונות נכשלה",
    "Something went wrong while loading your history.": "אירעה תקלה בטעינת ההיסטוריה.",
    "Allow Drive access to see your recent prompts.": "כדי לראות את ההנחיות האחרונות יש לאשר גישה ל-Drive.",
    "Retry": "ניסיון נוסף",
    "Loading more...": "טוען עוד…",
    "Load more": "טעינת פריטים נוספים",
    // Settings menu
    "Theme": "ערכת צבעים",
    "Light": "בהירה",
    "Dark": "כהה",
    "System": "לפי המערכת",
    "User settings": "הגדרות משתמש",
    "Submit prompt key": "מקש השליחה",
    "Autocomplete": "השלמה אוטומטית",
    "Build notifications": "התראות בנייה",
    "Enabled": "פעיל",
    "Disabled": "כבוי",
    "Send feedback": "שליחת משוב",
    "Privacy policy": "מדיניות פרטיות",
    "Terms of service": "תנאי שימוש",
    "Billing Support": "תמיכה בחיוב",
    "Other products": "מוצרים נוספים",
    "Products and apps": "מוצרים ויישומים",
    "View AI Studio and Gemini status": "מצב השירותים AI Studio ו-Gemini",
    // Toolbar
    "New chat": "שיחה חדשה",
    "Temporary chat": "שיחה זמנית",
    "Compare mode": "מצב השוואה",
    "Copy as Markdown": "העתקה כ-Markdown",
    "Copy prompt to clipboard": "העתקת ההנחיה ללוח",
    "Make a copy": "יצירת עותק",
    "Delete": "מחיקה",
    "Raw mode": "פלט גולמי",
    "Raw Mode": "פלט גולמי",
    "Save prompt": "שמירת ההנחיה",
    "Saving prompt...": "ההנחיה נשמרת…",
    "Share prompt": "שיתוף ההנחיה",
    "Share": "שיתוף",
    "Get code": "קבלת קוד",
    "Open in Vertex AI": "פתיחה ב-Vertex AI",
    "Open in Kaggle": "פתיחה ב-Kaggle",
    "Untitled prompt": "הנחיה ללא שם",
    "Edit title and description": "עריכת השם והתיאור",
    "Total tokens": "סך האסימונים",
    "Saved to Drive": "נשמר ב-Drive",
    "Saving to Drive": "נשמר ב-Drive…",
    // Run settings
    "Run settings": "הגדרות הרצה",
    "Reset default settings": "איפוס לברירת המחדל",
    "Reset all changes": "ביטול כל השינויים",
    "Back": "חזרה",
    "Close": "סגירה",
    "Model": "מודל",
    "Model selection": "בחירת מודל",
    "Select model": "בחירת מודל",
    "New": "חדש",
    "Paid": "בתשלום",
    "System instructions": "הנחיות מערכת",
    "Optional tone and style instructions for the model": "הנחיות סגנון וטון למודל (לא חובה)",
    "Create new instruction": "יצירת הנחיה חדשה",
    "Untitled instruction": "הנחיה ללא שם",
    "Instructions are saved in local storage.": "ההנחיות נשמרות בדפדפן זה בלבד.",
    "Title": "כותרת",
    "Saved": "נשמר",
    "Temperature": "טמפרטורה",
    "Media resolution": "רזולוציית מדיה",
    "Thinking": "חשיבה",
    "Thinking level": "רמת חשיבה",
    "Thinking Level": "רמת חשיבה",
    "Thinking mode": "מצב חשיבה",
    "Set thinking budget": "הגבלת היקף החשיבה",
    "High": "גבוהה",
    "High (recommended)": "גבוהה (מומלצת)",
    "Medium": "בינונית",
    "Low": "נמוכה",
    "Minimal": "מזערית",
    "Auto": "אוטומטי",
    "Tools": "כלים",
    "Structured outputs": "פלט מובנה",
    "Code execution": "הרצת קוד",
    "Function calling": "קריאה לפונקציות",
    "Grounding with Google Search": "ביסוס על חיפוש Google",
    "Grounding with Google Maps": "ביסוס על מפות Google",
    "Grounding with Google Lens": "ביסוס על Google Lens",
    "Image search": "חיפוש תמונות",
    "URL context": "תוכן מכתובות אינטרנט",
    "Browse the url context": "עיון בתוכן הכתובות",
    "Advanced settings": "הגדרות מתקדמות",
    "Advanced": "מתקדם",
    "Safety settings": "הגדרות בטיחות",
    "Edit safety settings": "עריכת הגדרות הבטיחות",
    "Add stop sequence": "הוספת רצף עצירה",
    "Output length": "אורך הפלט",
    "Maximum output tokens": "מספר אסימונים מרבי בפלט",
    "Top P": "Top P",
    "Output format": "תבנית הפלט",
    "Aspect ratio": "יחס רוחב-גובה",
    "Resolution": "רזולוציה",
    "Background": "רקע",
    "Frame rate": "קצב פריימים",
    "Video duration": "משך הסרטון",
    "Edit": "עריכה",
    "Language": "שפה",
    "Voice": "קול",
    // Conversation
    "User": "אני",
    "Copy": "העתקה",
    "Copy as text": "העתקה כטקסט",
    "Copy as markdown": "העתקה כ-Markdown",
    "Branch from here": "פיצול השיחה מכאן",
    "Make this an app": "הפיכה ליישום",
    "More options": "אפשרויות נוספות",
    "Move up": "הזזה למעלה",
    "Move down": "הזזה למטה",
    "Good response": "תשובה טובה",
    "Bad response": "תשובה לא טובה",
    "See original conversation": "מעבר לשיחה המקורית",
    "See branched conversations": "מעבר לשיחות שפוצלו",
    "Model run stats": "נתוני ההרצה",
    "Start typing a prompt": "אפשר להתחיל לכתוב כאן",
    "Start typing a prompt to see what our models can do": "אפשר להתחיל לכתוב כדי לראות מה המודלים יודעים לעשות",
    "Enter a prompt": "כתיבת הנחיה",
    "Drop files here": "אפשר לשחרר כאן קבצים",
    "Google AI models may make mistakes, so double-check outputs.": "מודלי הבינה של Google עלולים לטעות, ולכן כדאי לבדוק את התשובות.",
    "Run": "הרצה",
    "Stop": "עצירה",
    "Cancel": "ביטול",
    "Save": "שמירה",
    "Rename": "שינוי שם",
    "Description": "תיאור",
    "Optional": "לא חובה",
    "Prompt name": "שם ההנחיה",
    "Download": "הורדה",
    "Preview": "תצוגה מקדימה",
    "Copy to clipboard": "העתקה ללוח",
    "Upload Files": "העלאת קבצים",
    "Add from Drive": "הוספה מ-Drive",
    "Drive": "Drive",
    "Camera": "מצלמה",
    "Use Camera": "צילום במצלמה",
    "Insert media": "הוספת מדיה",
    "Import from GitHub": "ייבוא מ-GitHub",
    "Import from Figma": "ייבוא מ-Figma",
    // Library and account
    "Name": "שם",
    "Updated": "עודכן",
    "All": "הכול",
    "Created by you": "נוצרו על ידי",
    "Open in Drive": "פתיחה ב-Drive",
    "Move prompt to trash": "העברת ההנחיה לאשפה",
    "You don't have any prompts yet.": "אין עדיין הנחיות.",
    "No prompts match your search": "לא נמצאו הנחיות מתאימות",
    "What's new": "מה חדש",
    "Updates": "עדכונים",
    "No updates": "אין עדכונים",
    "Account": "חשבון",
    "Sign in": "כניסה",
    "Sign out": "יציאה",
    "Switch account": "החלפת חשבון"
  };
  var FLIP_ICONS = /* @__PURE__ */ new Set(["arrow_back", "arrow_forward", "chevron_left", "chevron_right", "arrow_right", "arrow_left", "keyboard_arrow_right", "keyboard_arrow_left", "left_panel_close", "left_panel_open", "right_panel_close", "right_panel_open", "dock_to_left", "dock_to_right", "menu_open", "send", "undo", "redo", "format_list_bulleted", "notes", "arrow_back_ios", "arrow_forward_ios", "navigate_next", "navigate_before", "first_page", "last_page", "logout", "login", "open_in_new"]);
  function translate(text) {
    const t = text.trim();
    if (!t || t.length > 120 || !Object.hasOwn(HE, t)) return null;
    const he = HE[t];
    return he === t ? null : text.replace(t, () => he);
  }

  // src/core/engine.js
  var BLOCKS = "p,h1,h2,h3,h4,h5,h6,ul,ol,table,blockquote,details,summary";
  var PRIVATE = `${SITE.markdown}, ms-cmark-node, ms-text-chunk, ms-prompt-renderer, ms-prompt-chunk, pre, code, textarea, input, [contenteditable], .monaco-editor, ms-library-table tbody, .flyout-item-link, .page-title, .mode-title, script, style, studio-style, ${SITE.icons}`;
  var Engine = class {
    constructor(store, doc = document) {
      this.store = store;
      this.doc = doc;
      this.root = doc.documentElement;
      this.css = null;
      this.dirty = /* @__PURE__ */ new Set();
      this.translated = /* @__PURE__ */ new Map();
      this.siteMode = null;
      this.media = matchMedia("(prefers-color-scheme: dark)");
    }
    start() {
      this.style = this.doc.createElement("style");
      this.style.id = "studiostyle-css";
      this.apply();
      this.unsubscribe = this.store.subscribe((_, why) => {
        if (why !== "saved") this.apply();
      });
      this.media.addEventListener("change", () => this.apply());
      this.observer = new MutationObserver((list) => this.onMutations(list));
      this.observer.observe(this.root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["class", "data-studiostyle"] });
      this.doc.addEventListener("input", (e) => {
        if (e.target?.localName === "textarea") this.inputDir(e.target);
      }, true);
    }
    // ---- light / dark -------------------------------------------------------
    classMode() {
      const has = (c) => this.doc.body?.classList.contains(c) || this.root.classList.contains(c);
      return has("dark-theme") ? "dark" : has("light-theme") ? "light" : null;
    }
    systemMode() {
      return this.media.matches ? "dark" : "light";
    }
    get mode() {
      const m = this.settings.mode;
      if (m === "site") return this.classMode() || this.systemMode();
      return m === "system" ? this.systemMode() : m;
    }
    syncMode() {
      const want = this.on && this.settings.mode !== "site" ? this.mode : null;
      const now = this.classMode();
      if (want && now && now !== want) {
        this.siteMode = now;
        this.swapMode(now, want);
      } else if (!want && this.siteMode) {
        if (now && now !== this.siteMode) this.swapMode(now, this.siteMode);
        this.siteMode = null;
      }
      const m = this.mode;
      if (this.on && this.root.dataset.ssMode !== m) {
        this.root.dataset.ssMode = m;
        this.onMode?.(m);
      }
    }
    swapMode(from, to) {
      for (const el of [this.root, this.doc.body]) if (el?.classList.contains(`${from}-theme`)) el.classList.replace(`${from}-theme`, `${to}-theme`);
    }
    // ---- stylesheet ---------------------------------------------------------
    apply() {
      this.on = this.store.prefs.enabled;
      const prev = this.settings;
      this.settings = this.store.settings;
      if (this.on) {
        if (this.root.dataset.studiostyle !== "on") this.root.dataset.studiostyle = "on";
        const css = buildCSS(this.settings);
        if (css !== this.css) {
          this.css = css;
          this.style.textContent = css;
        }
        this.attach();
        this.loadFonts(fontsInUse(this.settings));
      } else {
        delete this.root.dataset.studiostyle;
        delete this.root.dataset.ssMode;
        this.style.remove();
      }
      this.syncMode();
      const s = this.settings;
      const key = JSON.stringify([this.on, s.msgDir, s.inputDir, s.siteLang, s.siteDir]);
      if (key !== this.textKey) {
        this.textKey = key;
        if (prev) this.resetText();
        this.scanAll();
      }
    }
    attach() {
      const head = this.doc.head || this.root;
      if (this.style.parentNode !== head) head.append(this.style);
    }
    loadFonts(ids) {
      for (const id of ids) {
        if (this.doc.querySelector(`link[data-ss-font="${id}"]`)) continue;
        const l = this.doc.createElement("link");
        l.rel = "stylesheet";
        l.href = fontUrl(id);
        l.dataset.ssFont = id;
        (this.doc.head || this.root).append(l);
      }
    }
    // ---- watching the app ---------------------------------------------------
    onMutations(list) {
      let modeChanged = false;
      for (const m of list) {
        if (m.type === "attributes") {
          if (m.target === this.root || m.target === this.doc.body) modeChanged = true;
          continue;
        }
        if (m.type === "characterData") {
          this.dirty.add(m.target);
          continue;
        }
        for (const n of m.addedNodes) if (n !== this.style && n.localName !== "studio-style") this.dirty.add(n);
        if (m.addedNodes.length === 0 && m.removedNodes.length) this.dirty.add(m.target);
        if (m.target === this.root) modeChanged = true;
      }
      if (this.on && (!this.style.isConnected || this.root.dataset.studiostyle !== "on")) {
        this.root.dataset.studiostyle = "on";
        this.attach();
      }
      if (modeChanged) this.syncMode();
      if (this.dirty.size && !this.pending) this.pending = setTimeout(() => this.flush(), 80);
    }
    flush() {
      this.pending = null;
      const nodes = [...this.dirty];
      this.dirty.clear();
      if (!this.on) return;
      const boxes = /* @__PURE__ */ new Set();
      for (const n of nodes) {
        if (!n.isConnected) continue;
        const el = n.nodeType === 1 ? n : n.parentElement;
        if (!el) continue;
        const box = this.outerBox(el);
        if (box) boxes.add(box);
        else if (n.nodeType === 1) this.boxesIn(el).forEach((b) => boxes.add(b));
        if (!box) this.translateTree(n);
        if (n.nodeType === 1) this.textareas(el);
      }
      boxes.forEach((b) => this.messageDir(b));
      if (this.translated.size > 500) {
        for (const n of this.translated.keys()) if (!(n.element || n).isConnected) this.translated.delete(n);
      }
    }
    scanAll() {
      if (!this.on || !this.doc.body) return;
      this.boxesIn(this.doc.body).forEach((b) => this.messageDir(b));
      this.textareas(this.doc.body);
      this.translateTree(this.doc.body);
    }
    // ---- direction ----------------------------------------------------------
    outerBox(el) {
      let box = el.closest(SITE.markdown);
      for (let p = box; p = p?.parentElement?.closest(SITE.markdown); ) box = p;
      return box?.closest(SITE.anyTurn) ? box : null;
    }
    boxesIn(el) {
      return [...el.querySelectorAll(SITE.markdown)].filter((b) => b.closest(SITE.anyTurn) && !b.parentElement.closest(SITE.markdown));
    }
    textOf(el) {
      let out = "";
      const w = this.doc.createTreeWalker(el, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, (n) => n.nodeType === 1 && n.matches(`pre,code,.inline-code,.katex,ms-code-block,${SITE.icons}`) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT);
      for (let n; out.length < 4e3 && (n = w.nextNode()); ) if (n.nodeType === 3) out += n.data + " ";
      return out;
    }
    setDir(el, dir) {
      if (dir) {
        if (el.getAttribute("dir") !== dir) el.setAttribute("dir", dir);
        el.dataset.ssDir = dir;
      } else if (el.dataset.ssDir) {
        el.removeAttribute("dir");
        delete el.dataset.ssDir;
      }
    }
    messageDir(box) {
      const mode = this.settings.msgDir;
      if (mode === "site") return;
      const own = detectDir(this.textOf(box), mode);
      this.setDir(box, own);
      for (const b of box.querySelectorAll(BLOCKS)) {
        if (b.closest("ms-code-block, pre, .katex")) continue;
        this.setDir(b, detectDir(this.textOf(b), mode) || own);
      }
    }
    textareas(el) {
      if (el.localName === "textarea") this.inputDir(el);
      el.querySelectorAll?.("textarea").forEach((t) => this.inputDir(t));
    }
    inputDir(t) {
      if (!this.on || !t.closest(SITE.app) && !t.closest(".cdk-overlay-container")) return;
      if (t.closest(".monaco-editor")) return;
      const mode = this.settings.inputDir;
      const d = mode === "site" ? null : detectDir(t.value || t.placeholder, mode);
      if (d) {
        if (t.dataset.ssDir !== d) t.dataset.ssDir = d;
      } else delete t.dataset.ssDir;
    }
    // ---- interface language -------------------------------------------------
    translateTree(node) {
      const he = this.settings.siteLang === "he", flip = this.settings.siteDir === "rtl";
      if (!he && !flip) return;
      if (node.nodeType === 3) {
        if (he && node.parentElement && !node.parentElement.closest(PRIVATE)) this.translateText(node);
        return;
      }
      if (node.nodeType !== 1 || node.localName === "studio-style") return;
      if (flip) for (const i of node.matches(SITE.icons) ? [node] : node.querySelectorAll(SITE.icons)) i.toggleAttribute("data-ss-flip", FLIP_ICONS.has(i.textContent.trim()) && !i.querySelector("span"));
      if (!he) return;
      const inputs = node.matches("textarea,input") ? [node] : node.querySelectorAll("textarea[placeholder],input[placeholder]");
      for (const el of inputs) {
        if (el.closest("studio-style")) continue;
        const v = translate(el.placeholder);
        if (v) {
          this.translated.set({ element: el }, { from: el.placeholder, to: v });
          el.placeholder = v;
          if (el.localName === "textarea") this.inputDir(el);
        }
      }
      if (node.closest(PRIVATE)) return;
      const w = this.doc.createTreeWalker(node, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, (n) => n.nodeType === 1 ? n.matches(PRIVATE) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP : NodeFilter.FILTER_ACCEPT);
      const texts = [];
      for (let n; n = w.nextNode(); ) texts.push(n);
      texts.forEach((n) => this.translateText(n));
    }
    translateText(n) {
      const v = translate(n.data);
      if (v) {
        this.translated.set(n, { from: n.data, to: v });
        n.data = v;
      }
    }
    resetText() {
      for (const el of this.doc.querySelectorAll("[data-ss-dir]")) {
        if (el.localName !== "textarea") el.removeAttribute("dir");
        delete el.dataset.ssDir;
      }
      this.doc.querySelectorAll("[data-ss-flip]").forEach((i) => i.removeAttribute("data-ss-flip"));
      for (const [n, { from, to }] of this.translated) {
        if (n.element) {
          if (n.element.placeholder === to) n.element.placeholder = from;
        } else if (n.data === to) n.data = from;
      }
      this.translated.clear();
    }
  };
  function diagnose(doc = document) {
    const found = (sel) => {
      try {
        return !!doc.querySelector(sel);
      } catch {
        return false;
      }
    };
    const tokens2 = getComputedStyle(doc.body);
    return {
      app: found(SITE.app),
      nav: found(SITE.nav),
      toolbar: found(SITE.toolbar),
      chat: found(SITE.chat),
      composer: found(SITE.composer),
      run: found(SITE.runPanel),
      tokens: !!tokens2.getPropertyValue("--color-v3-surface") && !!tokens2.getPropertyValue("--color-v3-text")
    };
  }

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
      exportAll: "ייצוא כל הפרופילים",
      import: "ייבוא מקובץ",
      io: "ייבוא וייצוא",
      ioNote: "הקבצים מתאימים גם לתוסף וגם לסקריפט.",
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
      exportAll: "Export all profiles",
      import: "Import from file",
      io: "Import and export",
      ioNote: "Files work in both the extension and the userscript.",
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

  // src/ui/preview.js
  function preview(panel) {
    const s = panel.store.settings, t = panel.t;
    const p = panel.pal(panel.cat === "colors" && panel.editMode ? panel.editMode : panel.engine.mode);
    const px = (n) => `${n}px`, k = 0.87;
    const font = textStack(s.fontHe, s.fontLat === "match" ? "none" : s.fontLat) || "Inter, Arial, sans-serif";
    const mono = codeStack(s.fontCode) || "Consolas, monospace";
    const syn = (SYNTAX[s.syntax] || SYNTAX.github)[p.mode].map((c2) => readable(c2, p.codeBg, 4.5));
    const size = px((s.msgSize ?? 15) * k), line = s.msgLine ?? 1.55;
    const bw = px(s.borderWidth ?? 1), pad = s.msgPad ?? 10, r = s.msgRadius ?? s.radius ?? 16;
    const style = s.msgStyle;
    const boxed = style === "bubbles" || style === "cards";
    const user = { padding: `${pad * 0.7}px ${pad}px`, borderRadius: px(r), background: p.userBg, color: p.userText, maxWidth: "88%", alignSelf: s.userAlign === "start" ? "flex-start" : s.userAlign === "full" || style === "cards" ? "stretch" : "flex-end" };
    const model = boxed ? { padding: `${pad * 0.8}px ${pad}px`, borderRadius: px(r), background: p.modelBg, color: p.modelText, border: `${bw} solid ${p.border}` } : {};
    if (style === "lines") {
      Object.assign(user, { background: "none", borderRadius: 0, borderInlineStart: `3px solid ${p.accent}`, alignSelf: "stretch", color: p.text });
      Object.assign(model, { paddingInlineStart: px(pad), borderInlineStart: `3px solid ${p.border}` });
    }
    if (style === "plain") Object.assign(user, { background: "none", padding: 0, alignSelf: "stretch", color: p.text, fontWeight: 600 });
    const shadow = { none: "none", soft: "0 2px 10px rgba(0,0,0,.07)", medium: "0 4px 16px rgba(0,0,0,.15)", strong: "0 8px 26px rgba(0,0,0,.26)" }[s.shadow] || "0 1px 4px rgba(0,0,0,.06)";
    const dirOf = (m) => m === "rtl" || m === "ltr" ? m : panel.rtl ? "rtl" : "ltr";
    const c = (i, x) => h("span", { style: { color: syn[i] } }, x);
    const bg = { dots: `radial-gradient(${alpha(p.accent, 0.4)} 1px,transparent 1.2px) 0 0/14px 14px`, grid: `linear-gradient(${alpha(p.accent, 0.16)} 1px,transparent 1px) 0 0/18px 18px,linear-gradient(90deg,${alpha(p.accent, 0.16)} 1px,transparent 1px) 0 0/18px 18px`, aurora: `radial-gradient(circle at 10% 0,${alpha(p.accent, 0.4)},transparent 60%),radial-gradient(circle at 100% 100%,${alpha("#ff5fa2", 0.25)},transparent 55%)` }[s.bgKind];
    const rtlSite = s.siteDir === "rtl";
    const navRight = s.navSide === "right" || s.navSide === "site" && rtlSite;
    const lineStyle = { fontSize: size, lineHeight: line };
    return h(
      "div",
      { class: "pv", "data-nav": navRight === panel.rtl ? "start" : "right", role: "img", "aria-label": t.preview, style: { background: p.bg, color: p.text, fontFamily: font } },
      h("div", { class: "pv-nav", style: { background: p.sidebar, fontSize: px((s.navSize ?? 14) * k), color: p.muted } }, t.pvNav.map((n, i) => h("span", { style: i ? {} : { background: p.active, color: p.text, borderRadius: px(s.radius ?? 8) } }, n))),
      h(
        "div",
        { class: "pv-main", style: { background: bg ? `${bg},${p.bg}` : p.bg, gap: px(Math.max(6, (s.msgGap ?? 8) * 0.8)) } },
        h("p", { dir: dirOf(s.msgDir), style: { ...user, ...lineStyle } }, t.pvUser),
        h(
          "div",
          { dir: dirOf(s.msgDir), style: model },
          h("p", { style: { ...lineStyle, unicodeBidi: "isolate" } }, t.pvModel),
          h("pre", { style: { background: p.codeBg, border: `${bw} solid ${p.border}`, borderRadius: px(s.codeRadius ?? s.radius ?? 10), padding: "7px 10px", font: `${(s.codeSize ?? 13) * k}px/${s.codeLine ?? 1.5} ${mono}` } }, c(0, "def "), c(1, "add"), "(a, b):\n    ", c(0, "return "), "a + b  ", c(4, `# ${t.pvComment}`))
        ),
        h("div", { class: "pv-in", style: { background: p.composerBg, color: p.muted, borderRadius: px((s.cRadius ?? 20) * 0.75), padding: `${(s.cPad ?? 10) * 0.8}px 12px`, fontSize: px((s.cSize ?? 14) * k), boxShadow: shadow, border: `${bw} solid ${s.cFrame === "accent" ? p.accent : p.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" } }, t.pvInput, h("i", { style: { width: "20px", height: "20px", borderRadius: "50%", background: p.accent } }))
      )
    );
  }

  // src/core/picker.js
  var esc = (v) => globalThis.CSS?.escape ? CSS.escape(v) : v;
  var JUNK = /^(ng-|_ng|cdk-|mat-mdc-|mdc-|ss-|is-|active|expanded|collapsed|animating|disabled|hover|focus)/;
  function part(el) {
    for (const a of el.getAttributeNames()) {
      if (/^data-test/.test(a) || a === "id") {
        const v = el.getAttribute(a);
        if (a === "id" && /\d/.test(v)) continue;
        return a === "id" ? `#${esc(v)}` : v ? `[${a}="${v.replace(/["\\]/g, "")}"]` : `[${a}]`;
      }
    }
    const cls = [...el.classList].filter((c) => !JUNK.test(c) && !/\d{3,}/.test(c)).slice(0, 2);
    return el.localName + cls.map((c) => "." + esc(c)).join("");
  }
  function selectorFor(el, doc = document) {
    const parts = [part(el)];
    const strong = (p) => /^[#[]/.test(p) || /^ms-/.test(p);
    let cur = el;
    while (!strong(parts[0]) && (cur = cur.parentElement) && cur !== doc.body) {
      const p = part(cur);
      if (strong(p)) {
        parts.unshift(p);
        break;
      }
    }
    let sel = parts.join(" ");
    if (!strong(parts.at(-1)) && doc.querySelectorAll(sel).length > 1) {
      const same = [...el.parentElement.children].filter((c) => c.localName === el.localName);
      if (same.length > 1 && !el.classList.length) sel += `:nth-of-type(${same.indexOf(el) + 1})`;
    }
    return sel;
  }
  function pick({ doc = document, message, onPick, onEnd }) {
    const box = doc.createElement("studio-style");
    const shade = doc.createElement("div"), tip = doc.createElement("div");
    box.style.cssText = "all:initial;position:fixed;inset:0;z-index:2147483646;pointer-events:none";
    shade.style.cssText = "position:fixed;border:2px solid #e5484d;background:rgba(229,72,77,.18);border-radius:6px;box-sizing:border-box;display:none";
    tip.style.cssText = 'position:fixed;top:16px;left:50%;transform:translateX(-50%);background:#1d1d2b;color:#fff;font:500 15px/1.5 Heebo,"Segoe UI",Arial,sans-serif;padding:10px 18px;border-radius:12px;box-shadow:0 8px 30px rgba(0,0,0,.35);max-width:90vw';
    tip.dir = "auto";
    tip.textContent = message;
    box.append(shade, tip);
    doc.body.append(box);
    let target = null;
    const ok = (el) => el && el !== doc.body && el !== doc.documentElement && !el.closest("studio-style") && !/^(ms-app|router-outlet)$/.test(el.localName) && !el.matches(".banner-and-app-container,.makersuite-layout,.layout-wrapper,.layout-main,.router-outlet-wrapper");
    const move = (e) => {
      const el = e.target.closest?.("button,a,[data-test-id]") || e.target;
      target = ok(el) ? el : null;
      if (!target) {
        shade.style.display = "none";
        return;
      }
      const r = target.getBoundingClientRect();
      Object.assign(shade.style, { display: "block", left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" });
    };
    const stop = (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
    };
    const click = (e) => {
      stop(e);
      const t = target;
      end();
      if (t) onPick(selectorFor(t, doc));
    };
    const key = (e) => {
      if (e.key === "Escape") {
        stop(e);
        end();
      }
    };
    const swallow = ["pointerdown", "pointerup", "mousedown", "mouseup"];
    function end() {
      doc.removeEventListener("mousemove", move, true);
      doc.removeEventListener("click", click, true);
      doc.removeEventListener("keydown", key, true);
      swallow.forEach((t) => doc.removeEventListener(t, stop, true));
      box.remove();
      onEnd?.();
    }
    doc.addEventListener("mousemove", move, true);
    doc.addEventListener("click", click, true);
    doc.addEventListener("keydown", key, true);
    swallow.forEach((t) => doc.addEventListener(t, stop, true));
    return end;
  }

  // src/ui/panel.js
  var Panel = class {
    constructor(store, engine, env) {
      Object.assign(this, { store, engine, env });
      this.cat = "themes";
      this.query = "";
      this.host = document.createElement("studio-style");
      this.host.style.cssText = "all:initial";
      this.shadow = this.host.attachShadow({ mode: "open" });
      this.root = h("div", { class: "root" });
      this.shadow.append(h("style", {}, CSS_TEXT), this.root);
      for (const t of ["keydown", "keyup", "keypress"]) this.root.addEventListener(t, (e) => {
        if (!(e.altKey && e.shiftKey)) e.stopPropagation();
      });
      this.root.addEventListener("keydown", (e) => {
        if (e.key === "Escape") this.modal ? this.closeModal() : this.close();
      });
    }
    mount() {
      const attach = () => {
        if (document.body && this.host.parentNode !== document.body) document.body.append(this.host);
      };
      attach();
      new MutationObserver(attach).observe(document.documentElement, { childList: true });
      if (document.body) new MutationObserver(attach).observe(document.body, { childList: true });
      this.store.subscribe((_, why) => this.onStore(why));
      this.engine.onMode = () => {
        this.paint();
        if (this.isOpen) this.renderMain();
      };
      document.addEventListener("keydown", (e) => this.hotkey(e), true);
      this.render();
      if (!this.store.prefs.welcomed) this.open();
    }
    get t() {
      return STR[this.store.prefs.lang];
    }
    get li() {
      return this.store.prefs.lang === "he" ? 0 : 1;
    }
    get rtl() {
      return this.li === 0;
    }
    l(pair) {
      return pair?.[this.li];
    }
    get side() {
      const s = this.store.prefs.panelSide;
      return s === "auto" ? this.rtl ? "left" : "right" : s;
    }
    hotkey(e) {
      if (!this.store.prefs.shortcuts || !e.altKey || !e.shiftKey || e.ctrlKey || e.metaKey) return;
      const act = { KeyS: () => this.toggle(), KeyP: () => this.nextProfile(), KeyF: () => this.store.set("focus", !this.store.settings.focus) }[e.code];
      if (act) {
        e.preventDefault();
        e.stopPropagation();
        act();
      }
    }
    nextProfile() {
      this.toast(this.t.switched(this.store.cycle().name));
    }
    onStore(why) {
      if (why === "saved") return;
      if (why === "save-failed") return this.toast(this.t.saveFailed);
      this.paint();
      if (!this.isOpen) return this.renderTab();
      if (this.live && why === "set") return this.refreshLight();
      this.render();
    }
    // ---- shell --------------------------------------------------------------
    pal(mode = this.engine.mode) {
      const s = this.store.settings;
      return palette(s.theme === "none" ? "studio" : s.theme, mode, s.colors[mode]);
    }
    paint() {
      const p = this.pal();
      for (const [k, v] of Object.entries(themeVars(p))) this.root.style.setProperty(k, v);
      this.root.style.colorScheme = p.mode;
    }
    toggle() {
      this.isOpen ? this.close() : this.open();
    }
    open(cat) {
      this.engine.loadFonts(["heebo", "inter"]);
      if (cat) this.cat = cat;
      this.back = document.activeElement;
      this.isOpen = true;
      this.render();
      this.shadow.querySelector("main")?.focus({ preventScroll: true });
      if (!this.store.prefs.welcomed) this.welcome();
    }
    close() {
      this.isOpen = false;
      this.live = false;
      this.modal = null;
      this.render();
      this.back?.focus?.({ preventScroll: true });
    }
    render() {
      this.paint();
      const scroll = this.shadow.querySelector("main")?.scrollTop || 0;
      const focus = this.focusKey();
      this.root.dir = this.rtl ? "rtl" : "ltr";
      this.root.lang = this.store.prefs.lang;
      const toast = this.root.querySelector(".toast");
      this.root.replaceChildren();
      this.renderTab();
      if (this.isOpen) {
        this.root.append(this.window());
        this.renderMain();
        this.shadow.querySelector("main").scrollTop = scroll;
        this.restoreFocus(focus);
        if (this.modal) this.panel.append(this.modal);
      }
      if (toast) this.root.append(toast);
    }
    // Rebuilding the DOM must not drop keyboard focus.
    focusKey() {
      return this.shadow.activeElement?.closest("[data-k]")?.dataset.k;
    }
    restoreFocus(k) {
      if (k) this.shadow.querySelector(`[data-k="${k}"]`)?.focus({ preventScroll: true });
    }
    renderTab() {
      this.root.querySelector(".tab")?.remove();
      const { launcher, launcherY } = this.store.prefs;
      if (!launcher || this.isOpen) return;
      const tab = h("button", { class: "tab", "data-side": this.side, "aria-label": this.t.open, title: this.t.open, style: { top: `calc(${launcherY}% - 27px)` } }, logo(22));
      let y = null, moved = false;
      tab.addEventListener("pointerdown", (e) => {
        y = e.clientY;
        moved = false;
        tab.setPointerCapture(e.pointerId);
      });
      tab.addEventListener("pointermove", (e) => {
        if (y == null || !moved && Math.abs(e.clientY - y) < 5) return;
        moved = true;
        tab.style.top = `${Math.min(innerHeight - 60, Math.max(8, e.clientY - 27))}px`;
      });
      tab.addEventListener("pointerup", (e) => {
        if (moved) this.store.setPref("launcherY", Math.min(95, Math.max(5, Math.round(e.clientY / innerHeight * 100))));
        y = null;
      });
      tab.addEventListener("click", () => {
        if (!moved) this.open();
      });
      this.root.prepend(tab);
    }
    ib(name, label, on, extra = {}, flip) {
      return h("button", { class: "ib", "aria-label": label, title: label, onclick: on, ...extra }, icon(name, { flip }));
    }
    window() {
      const { t, store } = this;
      const search = h("input", { class: "input", type: "search", placeholder: t.search, "aria-label": t.search, value: this.query, "data-k": "search", oninput: (e) => {
        this.query = e.target.value;
        this.renderMain();
      } });
      this.panel = h(
        "section",
        { class: "panel", role: "dialog", "aria-label": t.title, "data-side": this.side },
        h(
          "header",
          {},
          logo(34),
          h("div", { class: "who" }, h("h2", {}, t.title), h("p", {}, t.tagline)),
          this.ib("undo", t.undo, () => {
            if (store.undo()) this.toast(t.undone);
          }, { disabled: !store.canUndo, "data-k": "undo" }, !this.rtl ? false : true),
          this.ib("side", t.side, () => store.setPref("panelSide", this.side === "left" ? "right" : "left")),
          this.ib("close", t.close, () => this.close())
        ),
        h(
          "div",
          { class: "bar" },
          h("div", { class: "field" }, icon("search", { size: 19 }), search),
          h("select", { "aria-label": t.profiles, style: { width: "150px" }, "data-k": "profile", onchange: (e) => store.activate(e.target.value) }, store.state.profiles.map((p) => h("option", { value: p.id, selected: p.id === store.state.active }, p.name)))
        ),
        h("nav", { role: "tablist", "aria-orientation": "vertical", onkeydown: (e) => this.navKeys(e) }, CATEGORIES.map(([id, name, ic]) => h("button", { role: "tab", "aria-selected": String(!this.query && this.cat === id), tabindex: this.cat === id ? 0 : -1, "data-k": `cat-${id}`, onclick: () => this.go(id) }, icon(ic, { size: 21 }), this.l(name)))),
        h("main", { tabindex: -1 }),
        h(
          "footer",
          {},
          h("span", {}, store.prefs.enabled ? t.saved : t.disabledNote),
          h("div", { class: "lang", role: "group", "aria-label": t.lang }, [["he", "עברית"], ["en", "English"]].map(([id, n]) => h("button", { lang: id, "aria-pressed": String(store.prefs.lang === id), "data-k": `lang-${id}`, onclick: () => store.setPref("lang", id) }, n)))
        )
      );
      return this.panel;
    }
    go(id) {
      this.cat = id;
      this.query = "";
      const had = this.focusKey();
      this.shadow.querySelector(".bar input").value = "";
      this.shadow.querySelectorAll("nav button").forEach((b) => {
        const on = b.dataset.k === `cat-${id}`;
        b.setAttribute("aria-selected", on);
        b.tabIndex = on ? 0 : -1;
      });
      this.renderMain();
      this.shadow.querySelector("main").scrollTop = 0;
      if (had?.startsWith("cat-")) this.restoreFocus(`cat-${id}`);
    }
    navKeys(e) {
      const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      const ids = CATEGORIES.map((c) => c[0]);
      this.go(ids[(ids.indexOf(this.cat) + step + ids.length) % ids.length]);
    }
    renderMain() {
      const main = this.shadow.querySelector("main");
      if (!main) return;
      this.live = false;
      const q2 = this.query.trim().toLowerCase();
      if (q2) {
        const hits = SETTINGS.filter((d) => [...d.label, ...d.help || [], ...CATEGORIES.find((c) => c[0] === d.cat)[1], ...(d.options || []).flatMap((o) => o[1])].join(" ").toLowerCase().includes(q2));
        const cats = CATEGORIES.filter((c) => c[1].join(" ").toLowerCase().includes(q2));
        main.replaceChildren(
          h("div", { class: "head" }, h("h3", {}, this.t.results)),
          h("div", { class: "btns", style: { marginBottom: "8px" } }, cats.map((c) => h("button", { class: "btn", onclick: () => this.go(c[0]) }, icon(c[2], { size: 18 }), this.l(c[1])))),
          ...hits.length ? hits.map((d) => this.control(d, true)) : cats.length ? [] : [h("p", { class: "note" }, this.t.noResults)]
        );
        return;
      }
      const [id, name] = CATEGORIES.find((c) => c[0] === this.cat);
      const ids = SETTINGS.filter((d) => d.cat === id).map((d) => d.id);
      const custom = { themes: () => this.themes(), colors: () => this.colors(), hide: () => this.hide(), profiles: () => this.profiles(), advanced: () => this.advanced() }[id];
      const changed = ids.some((i) => i in this.store.profile.s);
      const showPv = !["hide", "profiles", "advanced"].includes(id);
      main.replaceChildren(...[
        h("div", { class: "head" }, h("h3", {}, this.l(name)), changed && h("button", { class: "link", "data-k": "reset-cat", onclick: () => this.store.reset(ids) }, this.t.resetCat)),
        showPv && preview(this),
        ...custom ? custom() : SETTINGS.filter((d) => d.cat === id && (!d.when || d.when(this.store.settings))).map((d) => this.control(d))
      ].flat().filter(Boolean));
    }
    /** Update only what depends on the value being edited. */
    refreshLight() {
      const old = this.shadow.querySelector(".pv");
      if (old) old.replaceWith(preview(this));
      this.shadow.querySelectorAll(".row[data-id]").forEach((r) => {
        r.querySelector(".clr")?.toggleAttribute("hidden", !(r.dataset.id in this.store.profile.s));
      });
      const u = this.shadow.querySelector("[data-k=undo]");
      if (u) u.disabled = !this.store.canUndo;
    }
    // ---- controls -----------------------------------------------------------
    setLive(id, v) {
      this.live = true;
      const ok = this.store.set(id, v);
      this.live = false;
      return ok;
    }
    control(d, search) {
      const v = this.store.settings[d.id];
      if (search && !["range", "choice", "toggle"].includes(d.type) || search && d.ui === "themes") {
        return h("div", { class: "row" }, h("div", { class: "top" }, h("span", { class: "lbl" }, this.l(d.label)), h("button", { class: "btn", onclick: () => this.go(d.cat) }, this.l(CATEGORIES.find((c) => c[0] === d.cat)[1]))));
      }
      const id = `c-${d.id}`;
      const clear = h("button", { class: "ib clr", "aria-label": `${this.t.reset}: ${this.l(d.label)}`, title: this.t.reset, hidden: !(d.id in this.store.profile.s), onclick: () => this.store.reset([d.id]) }, icon("reset", { size: 16, flip: true }));
      const note = d.help && h("p", { class: "note", id: `${id}-n` }, this.l(d.help));
      const row = (top, ...body) => h("div", { class: "row", "data-id": d.id }, h("div", { class: "top" }, top, clear), ...body, note);
      const label = h("span", { class: "lbl", id: `${id}-l` }, this.l(d.label));
      if (d.type === "toggle") return h("div", { class: "row", "data-id": d.id }, h("div", { class: "top" }, label, this.switch(v, `${id}-l`, (x) => this.store.set(d.id, x), d.id)), note);
      if (d.type === "range") return this.range(d, v, label, id, clear, note);
      if (d.ui === "select") return row(label, h("select", { "aria-labelledby": `${id}-l`, "data-k": d.id, onchange: (e) => this.store.set(d.id, e.target.value) }, d.options.map(([o, n]) => h("option", { value: o, selected: o === v }, this.l(n)))));
      if (d.ui === "fonts") return row(label, this.fonts(d, v, id));
      if (d.type === "choice") return row(label, this.radios(`${id}-l`, d.options, v, d.id));
      if (d.type === "url") return row(label, h("input", { class: "input ltr", type: "url", style: { marginTop: "8px" }, "aria-labelledby": `${id}-l`, placeholder: "https://", value: v, "data-k": d.id, oninput: (e) => {
        const ok = this.setLive(d.id, e.target.value.trim());
        e.target.setAttribute("aria-invalid", String(!ok));
        e.target.style.borderColor = ok ? "" : "#e5484d";
      } }));
      if (d.type === "css") {
        let timer;
        return row(label, h("textarea", { class: "css", spellcheck: "false", "aria-labelledby": `${id}-l`, placeholder: "ms-chat-turn {\n  \n}", value: v, "data-k": d.id, oninput: (e) => {
          clearTimeout(timer);
          const x = e.target.value;
          timer = setTimeout(() => this.setLive(d.id, x), 350);
        } }));
      }
      return null;
    }
    switch(on, labelledby, change, key) {
      return h("button", { class: "sw", role: "switch", "aria-checked": String(!!on), "aria-labelledby": labelledby, "data-k": key, onclick: () => change(!on) });
    }
    radios(labelledby, options, value, key, cls = "chip", wrap = "seg", render) {
      const pickAt = (i) => this.store.set(key, options[i][0]);
      return h("div", { class: wrap, role: "radiogroup", "aria-labelledby": labelledby, onkeydown: (e) => {
        const fwd = this.rtl ? "ArrowLeft" : "ArrowRight", bwd = this.rtl ? "ArrowRight" : "ArrowLeft";
        const step = { [fwd]: 1, ArrowDown: 1, [bwd]: -1, ArrowUp: -1 }[e.key];
        if (!step) return;
        e.preventDefault();
        const i = Math.max(0, options.findIndex(([o]) => o === this.store.settings[key]));
        const n = (i + step + options.length) % options.length;
        pickAt(n);
        this.restoreFocus(`${key}-${options[n][0]}`);
      } }, options.map(([o, n], i) => h("button", { class: cls, role: "radio", "aria-checked": String(o === value), tabindex: o === value ? 0 : -1, "data-k": `${key}-${o}`, onclick: () => pickAt(i) }, render ? render(o, n) : this.l(n))));
    }
    range(d, v, label, id, clear, note) {
      const cur = v ?? d.base;
      const fmt = (x) => d.unit === "%" ? `${x}%` : d.unit === "×" ? `${x}` : `${x}px`;
      const out = h("output", { class: v == null ? "" : "ltr" }, v == null ? this.t.def : fmt(v));
      const slider = h("input", { type: "range", min: d.min, max: d.max, step: d.step, "aria-labelledby": `${id}-l`, "aria-valuetext": fmt(cur), "data-k": d.id });
      slider.value = cur;
      const num = h("input", { class: "num", type: "number", min: d.min, max: d.max, step: d.step, "aria-labelledby": `${id}-l`, "data-k": `${d.id}-n` });
      num.value = cur;
      const write = (x, from) => {
        if (!Number.isFinite(x)) return;
        const y = Math.min(d.max, Math.max(d.min, x));
        this.setLive(d.id, y);
        if (from !== slider) slider.value = y;
        if (from !== num) num.value = y;
        slider.setAttribute("aria-valuetext", fmt(y));
        out.textContent = fmt(y);
        out.className = "ltr";
      };
      slider.addEventListener("input", () => write(slider.valueAsNumber, slider));
      num.addEventListener("input", () => {
        const x = num.valueAsNumber;
        if (x >= d.min && x <= d.max) write(x, num);
      });
      num.addEventListener("change", () => write(num.valueAsNumber));
      return h("div", { class: "row", "data-id": d.id }, h("div", { class: "top" }, label, out, clear), h("div", { class: "slide" }, slider, num), note);
    }
    fonts(d, v, id) {
      this.engine.loadFonts(d.options.map((o) => o[0]).filter((o) => FONTS[o]));
      return this.radios(`${id}-l`, d.options, v, d.id, "font", "fonts", (o, n) => {
        const b = h("b", { lang: "he", dir: "rtl", style: { textAlign: this.rtl ? "right" : "left" } }, "שלום לכולם");
        if (FONTS[o]) b.style.fontFamily = `"${FONTS[o].family}"`;
        return [b, h("small", { class: o === "site" ? "" : "ltr" }, this.l(n))];
      });
    }
    // ---- pages --------------------------------------------------------------
    themes() {
      const { t, store } = this, mode = this.engine.mode, s = store.settings;
      const byId = (id) => SETTINGS.find((d) => d.id === id);
      const art = (id) => {
        if (id === "none") return h("div", { class: "art", style: { background: mode === "dark" ? "#191919" : "#fcfcfc" } }, h("i", { style: { background: mode === "dark" ? "#262626" : "#f0f0f0" } }), h("div", {}, h("i", { style: { background: mode === "dark" ? "#d4d4d4" : "#1c1c1c", width: "70%" } }), h("i", { style: { background: "#1a73e8", width: "40%" } })));
        const p = palette(id, mode);
        return h("div", { class: "art", style: { background: p.bg } }, h("i", { style: { background: p.sidebar, borderInlineEnd: `1px solid ${p.border}` } }), h("div", {}, h("i", { style: { background: p.userBg, width: "62%", justifySelf: "end", height: "13px" } }), h("i", { style: { background: p.text, width: "78%", height: "5px", opacity: ".75" } }), h("i", { style: { background: p.accent, width: "34%" } })));
      };
      return [
        this.control(byId("mode")),
        h("h4", {}, t.presets),
        h("p", { class: "note" }, t.presetsNote),
        h("div", { class: "presets" }, PRESETS.map((x) => {
          const p = palette(x.s.theme, mode);
          return h("button", { class: "preset", "data-k": `preset-${x.id}`, onclick: () => this.preset(x) }, h("i", { style: { background: `linear-gradient(${p.accent} 0 34%,${p.userBg} 34% 60%,${p.bg} 60%)` } }), h("b", {}, this.l(x.name)), h("small", {}, this.l(x.note)));
        })),
        h("h4", { id: "c-theme-l", style: { marginBottom: "10px" } }, t.allThemes),
        this.radios("c-theme-l", byId("theme").options, s.theme, "theme", "theme", "themes", (o, n) => [art(o), h("span", {}, this.l(n))])
      ];
    }
    preset(x) {
      const keep = {};
      for (const k of ["mode", "siteDir", "siteLang", "msgDir", "inputDir", "customCss", "customHide", "navSide", "runSide"]) if (k in this.store.profile.s) keep[k] = this.store.profile.s[k];
      this.store.replace({ ...keep, ...x.s });
      this.toast(this.t.applied(this.l(x.name)), this.t.undo, () => this.store.undo());
    }
    colors() {
      const { t, store } = this, page = this.engine.mode;
      const mode = this.editMode || page, own = store.settings.colors, p = this.pal(mode);
      const name = (m) => t[m];
      const save = (k, v) => {
        const c = store.settings.colors;
        if (v) c[mode][k] = v;
        else delete c[mode][k];
        return c;
      };
      const syncs = [], sync = () => syncs.forEach((f) => f(this.pal(mode)));
      const bgFor = { text: ["bg", "surface"], muted: ["bg"], link: ["bg"] };
      return [
        h("p", { class: "note" }, t.colorsNote),
        h("div", { class: "row" }, h("div", { class: "top" }, h("span", { class: "lbl" }, t.editing), h("div", { class: "seg" }, ["light", "dark"].map((m) => h("button", { class: "chip", "aria-pressed": String(m === mode), "data-k": `em-${m}`, onclick: () => {
          this.editMode = m;
          this.renderMain();
          this.restoreFocus(`em-${m}`);
        } }, name(m)))))),
        mode !== page && h("div", { class: "warn" }, t.otherMode(name(page)), h("button", { class: "link", onclick: () => store.set("mode", mode) }, t.switchTo(name(mode)))),
        ...COLOR_KEYS.map(([k, label]) => {
          const warn = h("p", { class: "note", hidden: true }, t.lowContrast);
          const check = () => {
            const q2 = this.pal(mode);
            warn.hidden = !(bgFor[k] || []).some((b) => contrast(q2[k], q2[b]) < 4.5);
          };
          const swatch = h("input", { type: "color", "aria-label": this.l(label), "data-k": `col-${k}` });
          swatch.value = p[k];
          const hex = h("input", { class: "num", "aria-label": `${t.hex}: ${this.l(label)}`, maxlength: 7, spellcheck: "false", value: p[k], "data-k": `hex-${k}` });
          const clr = h("button", { class: "ib clr", title: t.reset, "aria-label": `${t.reset}: ${this.l(label)}`, hidden: !(k in own[mode]), onclick: () => store.set("colors", save(k, null)) }, icon("reset", { size: 16, flip: true }));
          const write = (v) => {
            this.setLive("colors", save(k, v));
            clr.hidden = false;
            check();
          };
          swatch.addEventListener("input", () => {
            hex.value = swatch.value;
            write(swatch.value);
          });
          swatch.addEventListener("change", sync);
          hex.addEventListener("input", () => {
            const v = normalizeHex(hex.value.startsWith("#") ? hex.value : `#${hex.value}`);
            if (v) {
              swatch.value = v;
              write(v);
            }
          });
          hex.addEventListener("change", sync);
          syncs.push((q2) => {
            swatch.value = hex.value = q2[k];
            check();
          });
          check();
          return h("div", { class: "color" }, swatch, h("div", { class: "lbl" }, this.l(label), warn), clr, hex);
        })
      ].filter(Boolean);
    }
    hide() {
      const { t, store } = this, s = store.settings;
      return [
        h("p", { class: "note" }, t.hideNote),
        ...HIDE_GROUPS.flatMap(([g, name]) => [h("h4", {}, this.l(name)), h("div", {}, HIDEABLE.filter((x) => x[2] === g).map(([id, label]) => {
          const shown = !s.hide.includes(id);
          return h("div", { class: "line" }, h("span", { class: "lbl", id: `h-${id}` }, this.l(label)), this.switch(shown, `h-${id}`, () => store.set("hide", shown ? [...s.hide, id] : s.hide.filter((x) => x !== id)), `hide-${id}`));
        }))]),
        h("h4", {}, this.l(SETTINGS.find((d) => d.id === "customHide").label)),
        h("p", { class: "note" }, t.pickNote),
        h("div", { class: "btns" }, h("button", { class: "btn main", onclick: () => this.pick() }, icon("target", { size: 18 }), t.pick)),
        h("div", {}, s.customHide.map((sel) => h("div", { class: "line" }, h("code", { class: "lbl" }, sel), h("button", { class: "btn", onclick: () => store.set("customHide", s.customHide.filter((x) => x !== sel)) }, t.showAgain))))
      ];
    }
    pick() {
      this.close();
      pick({ message: this.t.picking, onEnd: () => this.open("hide"), onPick: (sel) => {
        this.store.set("customHide", [...this.store.settings.customHide, sel]);
        this.toast(this.t.hidden, this.t.undo, () => this.store.undo());
      } });
    }
    profiles() {
      const { t, store } = this, { profiles, active } = store.state;
      const file = h("input", { type: "file", accept: ".json,application/json", hidden: true, onchange: (e) => {
        const f = e.target.files[0];
        e.target.value = "";
        f?.text().then((x) => this.import(x));
      } });
      return [
        ...profiles.map((p) => h(
          "div",
          { class: "prof", "data-on": p.id === active },
          h("button", { class: "nm", "aria-current": p.id === active ? "true" : null, "data-k": `p-${p.id}`, onclick: () => store.activate(p.id) }, p.name),
          p.id === active && h("small", {}, t.active),
          this.ib("edit", `${t.rename}: ${p.name}`, () => this.ask(t.rename, p.name, (n) => store.rename(p.id, n))),
          this.ib("copy", `${t.duplicate}: ${p.name}`, () => store.add(t.copyOf(p.name), p.s)),
          this.ib("trash", `${t.remove}: ${p.name}`, () => {
            if (store.remove(p.id)) this.toast(t.removed(p.name), t.undo, () => store.undo());
          }, { disabled: profiles.length < 2 })
        )),
        h("div", { class: "btns" }, h("button", { class: "btn main", onclick: () => this.ask(t.newProfile, "", (n) => store.add(n)) }, icon("plus", { size: 18 }), t.newProfile), h("button", { class: "btn", onclick: () => store.replace({}) }, t.resetProfile)),
        h("h4", {}, t.io),
        h("p", { class: "note" }, t.ioNote),
        file,
        h(
          "div",
          { class: "btns" },
          h("button", { class: "btn", onclick: () => file.click() }, icon("up", { size: 18 }), t.import),
          h("button", { class: "btn", onclick: () => this.download([store.profile], store.profile.name) }, icon("down", { size: 18 }), t.exportOne),
          profiles.length > 1 && h("button", { class: "btn", onclick: () => this.download(profiles, "studiostyle-profiles") }, icon("down", { size: 18 }), t.exportAll)
        )
      ];
    }
    download(profiles, name) {
      const url = URL.createObjectURL(new Blob([serialize(profiles)], { type: "application/json" }));
      const a = h("a", { href: url, download: `${name.replace(/[\\/:*?"<>|]+/g, "-")}.studiostyle.json` });
      this.root.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1e4);
    }
    import(text) {
      const { t, store } = this;
      let r;
      try {
        r = parseImport(text);
      } catch (e) {
        return this.toast(e.message === "newer" ? t.newerFile : t.badFile);
      }
      const go = (css) => {
        this.closeModal();
        for (const p of r.profiles) {
          const s = { ...p.s };
          if (!css) delete s.customCss;
          store.add(p.name, s);
        }
        this.toast(t.imported(r.profiles.length));
      };
      if (!r.hasCss) return go(false);
      this.showModal(h("h3", {}, t.import), h("p", { class: "note" }, t.cssAsk), h("div", { class: "btns" }, h("button", { class: "btn main", onclick: () => go(false) }, t.noCss), h("button", { class: "btn", onclick: () => go(true) }, t.withCss), h("button", { class: "btn", onclick: () => this.closeModal() }, t.cancel)));
    }
    advanced() {
      const { t, store, env } = this, p = store.prefs;
      const line = (key, label, note) => h("div", { class: "row" }, h("div", { class: "top" }, h("span", { class: "lbl", id: `p-${key}` }, label), this.switch(p[key], `p-${key}`, (x) => store.setPref(key, x), `pref-${key}`)), note && h("p", { class: "note" }, note));
      const status = h("p", { class: "note", role: "status" });
      const d = diagnose();
      return [
        line("enabled", t.enable),
        ...SETTINGS.filter((x) => x.cat === "advanced").map((x) => this.control(x)),
        h("h4", {}, t.general),
        line("launcher", t.launcher, t.launcherNote),
        line("shortcuts", t.shortcuts),
        h("div", {}, [["Alt+Shift+S", t.scOpen], ["Alt+Shift+P", t.scProfile], ["Alt+Shift+F", t.scFocus]].map(([k, n]) => h("div", { class: "line" }, h("span", { class: "lbl" }, n), h("kbd", {}, k)))),
        h("h4", {}, t.version, " ", h("span", { class: "ltr" }, env.version)),
        line("updates", t.updates, t.updatesNote),
        status,
        h("div", { class: "btns" }, h("button", { class: "btn", onclick: async () => {
          status.textContent = "…";
          try {
            const v = await env.checkUpdate();
            status.replaceChildren(v ? this.updateLink(v) : t.upToDate);
          } catch {
            status.textContent = t.checkFailed;
          }
        } }, t.checkNow), h("a", { class: "btn", href: env.projectUrl, target: "_blank", rel: "noopener", style: { textDecoration: "none", color: "inherit" } }, t.project)),
        h("h4", {}, t.health),
        h("p", { class: "note" }, t.healthNote),
        h("div", {}, Object.entries(d).map(([k, ok]) => h("div", { class: "line" }, h("span", { class: "lbl" }, t.parts[k]), h("span", { class: ok ? "st ok" : "st" }, ok ? t.found : t.missing))))
      ];
    }
    updateLink(v) {
      return h("a", { class: "link", href: this.env.updateUrl, target: "_blank", rel: "noopener" }, `${this.t.newVersion(v)} – ${this.t.getUpdate}`);
    }
    announceUpdate(v) {
      this.toast(this.t.newVersion(v), this.t.getUpdate, () => window.open(this.env.updateUrl, "_blank", "noopener"), 12e3);
    }
    // ---- dialogs ------------------------------------------------------------
    showModal(...body) {
      this.closeModal();
      this.modal = h("div", { class: "modal", role: "dialog", "aria-modal": "true" }, h("div", { class: "card" }, ...body));
      this.panel.append(this.modal);
      this.modal.querySelector("input,button")?.focus();
      this.modal.addEventListener("keydown", (e) => {
        if (e.key !== "Tab") return;
        const all = [...this.modal.querySelectorAll("input,button")], i = all.indexOf(this.shadow.activeElement);
        const n = i + (e.shiftKey ? -1 : 1);
        if (n < 0 || n >= all.length) {
          e.preventDefault();
          all[(n + all.length) % all.length].focus();
        }
      });
    }
    closeModal() {
      this.modal?.remove();
      this.modal = null;
    }
    ask(title, value, done) {
      const input = h("input", { class: "input", maxlength: 60, value, dir: "auto", "aria-label": this.t.profileName, placeholder: this.t.profileName });
      const ok = () => {
        const v = input.value.trim();
        if (!v) return input.focus();
        this.closeModal();
        done(v);
      };
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") ok();
      });
      this.showModal(h("h3", {}, title), input, h("div", { class: "btns" }, h("button", { class: "btn main", onclick: ok }, this.t.save), h("button", { class: "btn", onclick: () => this.closeModal() }, this.t.cancel)));
      input.select();
    }
    welcome() {
      const { t, store } = this;
      const done = (s) => {
        this.closeModal();
        if (s) store.patch(s);
        store.setPref("welcomed", true);
      };
      const he = h("button", { class: `choice${this.rtl ? " main" : ""}`, onclick: () => done(sanitizeSettings({ siteDir: "rtl", siteLang: "he" })) }, h("b", {}, t.welcomeHe), h("small", {}, t.welcomeHeNote));
      const en = h("button", { class: `choice${this.rtl ? "" : " main"}`, onclick: () => done() }, h("b", {}, t.welcomeGo), h("small", {}, t.welcomeGoNote));
      this.showModal(logo(40), h("h3", { style: { marginTop: "10px" } }, t.welcome), h("p", { class: "note" }, t.welcomeText), ...this.rtl ? [he, en] : [en, he]);
    }
    toast(text, action, run, ms = 5e3) {
      this.root.querySelector(".toast")?.remove();
      const el = h("div", { class: "toast", role: "status" }, h("span", { dir: "auto" }, text), action && h("button", { onclick: () => {
        el.remove();
        run();
      } }, action));
      this.root.append(el);
      setTimeout(() => el.remove(), ms);
    }
  };

  // src/core/update.js
  var REPO = "MeivinBemiktzat/StudioStyle";
  var RAW = `https://raw.githubusercontent.com/${REPO}/HEAD`;
  var URLS = {
    project: `https://github.com/${REPO}`,
    version: `${RAW}/dist/version.json`,
    userscript: `${RAW}/dist/studiostyle.user.js`,
    zip: `${RAW}/dist/studiostyle-chrome.zip`
  };
  function isNewer(a, b) {
    const [x, y] = [a, b].map((v) => String(v).split(".").map(Number));
    for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0);
    return false;
  }
  async function checkUpdate(current) {
    const r = await fetch(`${URLS.version}?t=${Math.floor(Date.now() / 36e5)}`, { credentials: "omit", referrerPolicy: "no-referrer" });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const { version } = await r.json();
    return /^\d+\.\d+\.\d+$/.test(version) && isNewer(version, current) ? version : null;
  }

  // src/entry/boot.js
  var VERSION2 = "1.0.0";
  var DAY = 864e5;
  async function boot({ backend, updateUrl, lastCheck, selfUpdating }) {
    if (window.top !== window || document.documentElement.dataset.ssHost) return null;
    document.documentElement.dataset.ssHost = VERSION2;
    const store = await new Store(backend).load();
    const engine = new Engine(store);
    engine.start();
    const panel = new Panel(store, engine, { version: VERSION2, updateUrl, projectUrl: URLS.project, checkUpdate: () => checkUpdate(VERSION2) });
    const ready = () => {
      engine.syncMode();
      engine.scanAll();
      panel.mount();
      if (!selfUpdating && store.prefs.updates) {
        setTimeout(async () => {
          try {
            if (Date.now() - (await lastCheck.get() || 0) < DAY) return;
            await lastCheck.set(Date.now());
            const v = await checkUpdate(VERSION2);
            if (v) panel.announceUpdate(v);
          } catch {
          }
        }, 8e3);
      }
    };
    document.body ? ready() : document.addEventListener("DOMContentLoaded", ready, { once: true });
    addEventListener("pagehide", () => store.flush());
    return { store, engine, panel };
  }

  // src/entry/userscript.js
  boot({
    selfUpdating: true,
    updateUrl: URLS.userscript,
    lastCheck: null,
    backend: {
      get: async () => GM_getValue(STORAGE_KEY, null),
      set: async (v) => GM_setValue(STORAGE_KEY, v),
      onChange: (cb) => {
        if (typeof GM_addValueChangeListener === "function") GM_addValueChangeListener(STORAGE_KEY, (_n, _o, v, remote) => {
          if (remote) cb(v);
        });
      }
    }
  }).then((app) => {
    if (!app || typeof GM_registerMenuCommand !== "function") return;
    const he = app.store.prefs.lang === "he";
    GM_registerMenuCommand(he ? "פתיחת StudioStyle" : "Open StudioStyle", () => app.panel.open());
    GM_registerMenuCommand(he ? "מעבר לפרופיל הבא" : "Next profile", () => app.panel.nextProfile());
    GM_registerMenuCommand(he ? "הפעלה או כיבוי" : "Turn on or off", () => app.store.setPref("enabled", !app.store.prefs.enabled));
  });
})();
