// ==UserScript==
// @name         StudioStyle – custom design for Google AI Studio
// @name:he      StudioStyle – עיצוב אישי ל-Google AI Studio
// @namespace    https://github.com/MeivinBemiktzat/StudioStyle
// @version      2.0.0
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
  var fontsInUse = (s) => [s.fontHe, s.fontLat, s.fontHead, s.fontCode].filter((id) => FONTS[id]);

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
    const [h2, s0] = toHsl(normalizeHex(color) || "#5046e5"), s = Math.min(s0, 0.85), k = { calm: 0.12, soft: 0.4, vivid: 0.85 }[tone] ?? 0.4, q2 = s * k;
    const light = [hsl(h2, q2, 0.982), hsl(h2, q2, 0.95), hsl(h2, q2, 0.997), hsl(h2, Math.min(s, 0.35), 0.13), normalizeHex(color) || "#5046e5", hsl(h2, Math.min(1, q2 * 1.5), 0.92)];
    const dark = [hsl(h2, q2 * 0.5, 0.09), hsl(h2, q2 * 0.5, 0.065), hsl(h2, q2 * 0.45, 0.125), hsl(h2, Math.min(s, 0.2), 0.91), hsl(h2, Math.max(s * 0.8, s0 ? 0.3 : 0), 0.72), hsl(h2, q2 * 0.75, 0.22)];
    light[4] = readable(light[4], [light[0], light[2]], 4.5);
    return { light, dark };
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
    const dark = mode === "dark";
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
      border: o.border || mix(bg, text2, hc ? 0.75 : dark ? 0.15 : 0.12),
      borderStrong: o.border ? mix(o.border, text2, 0.25) : mix(bg, text2, hc ? 1 : dark ? 0.27 : 0.24),
      raised: mix(surface, text2, dark ? 0.05 : 0.035),
      raisedHigh: mix(surface, text2, dark ? 0.1 : 0.07),
      hover: mix(bg, text2, dark ? 0.09 : 0.06),
      active: mix(bg, accent, dark ? 0.26 : 0.14),
      accentSoft: mix(surface, accent, dark ? 0.28 : 0.14),
      accentHover: mix(accent, dark ? "#ffffff" : "#000000", 0.14),
      disabled: mix(text2, bg, 0.52),
      link: o.link || readable(accent, [bg, surface, userBg], 4.5),
      userBg,
      userText: readable(text2, userBg, 7),
      modelBg: o.modelBg || surface,
      modelText: readable(text2, o.modelBg || surface, 7),
      composerBg: o.composerBg || surface,
      composerText: readable(text2, o.composerBg || surface, 7),
      codeBg: o.codeBg || mix(surface, dark ? "#000000" : text2, dark ? 0.22 : 0.04)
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
    thoughts: "ms-thought-chunk",
    userTurn: '.chat-turn-container.user, [data-turn-role="User"]',
    running: "ms-run-button .spin",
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
  var text = (id, cat, label, max, help) => ({ id, cat, type: "text", label, max, def: "", help });
  var toggle = (id, cat, label, def = false, help) => ({ id, cat, type: "toggle", label, def, help });
  var CATEGORIES = [
    ["themes", ["ערכות נושא", "Themes"], "palette"],
    ["colors", ["צבעים", "Colors"], "drop"],
    ["comfort", ["נוחות לעיניים", "Eye comfort"], "sun"],
    ["type", ["גופנים וטקסט", "Typography"], "type"],
    ["shape", ["צורה ומרווחים", "Shape & spacing"], "shape"],
    ["messages", ["הודעות", "Messages"], "chat"],
    ["composer", ["תיבת הכתיבה", "Prompt box"], "pen"],
    ["tools", ["כלי שיחה", "Chat tools"], "tools"],
    ["code", ["קוד", "Code"], "code"],
    ["layout", ["מבנה הממשק", "Layout"], "layout"],
    ["hide", ["הצגה והסתרה", "Show & hide"], "eye"],
    ["hebrew", ["עברית וכיווניות", "Hebrew & RTL"], "aleph"],
    ["background", ["רקע", "Background"], "image"],
    ["profiles", ["פרופילים", "Profiles"], "layers"],
    ["advanced", ["מתקדם", "Advanced"], "sliders"]
  ];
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
    choice("fontHe", "type", ["גופן לעברית", "Hebrew font"], [SITE2, ...fontOpts((f) => f.he && f.kind !== "mono")], "heebo", ["לגופן המקורי של האתר אין אותיות עבריות, ולכן כדאי לבחור כאן גופן ייעודי.", "The site’s own font has no Hebrew letters, so a dedicated one is recommended."], "fonts"),
    choice("fontLat", "type", ["גופן לאנגלית", "English font"], [SITE2, ["match", ["זהה לגופן העברי", "Same as Hebrew font"]], ...fontOpts((f) => !f.he && f.kind !== "mono")], "site", null, "select"),
    choice("fontHead", "type", ["גופן לכותרות", "Heading font"], [SITE2, ...fontOpts((f) => f.he && f.kind !== "mono")], "site", ["חל על כותרות בתוך תשובות המודל.", "Applies to headings inside model replies."], "select"),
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
    choice("userAlign", "messages", ["מיקום ההודעות שלי", "My message position"], [SITE2, ["right", ["בצד ימין", "Right"]], ["left", ["בצד שמאל", "Left"]], ["full", ["לכל הרוחב", "Full width"]]], "site", ["כברירת מחדל ההודעות שלי בצד ימין, גם בממשק עברי וגם באנגלי.", "By default my messages sit on the right, in both Hebrew and English layouts."]),
    range("chatWidth", "messages", ["רוחב השיחה", "Conversation width"], 560, 1800, 20, 936),
    range("msgGap", "messages", ["רווח בין הודעות", "Gap between messages"], 0, 64, 2, 8),
    range("msgPad", "messages", ["ריווח פנימי", "Inner padding"], 0, 40, 1, 12),
    range("msgRadius", "messages", ["עיגול פינות ההודעה", "Message corners"], 0, 32, 1, 18),
    range("userMax", "messages", ["גובה מרבי להודעות שלי", "Maximum height of my messages"], 120, 1200, 20, 1200, "px", ["הודעה ארוכה יותר תיגלל בתוך עצמה, והתשובה תישאר קרובה.", "Longer messages scroll inside themselves, so the reply stays close."]),
    choice("headStyle", "messages", ["כותרות בתשובות", "Headings in replies"], [SITE2, ["accent", ["בצבע ההדגשה", "Accent color"]], ["line", ["עם קו תחתון", "Underlined"]]]),
    choice("tableStyle", "messages", ["טבלאות", "Tables"], [SITE2, ["zebra", ["שורות מתחלפות", "Striped"]], ["grid", ["רשת מלאה", "Full grid"]]]),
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
  var PRESETS = [
    { id: "hebrew", name: ["עברית מלאה", "Full Hebrew"], note: ["ממשק עברי מימין לשמאל", "Hebrew right-to-left interface"], s: { theme: "kinneret", siteDir: "rtl", siteLang: "he", fontHe: "heebo", msgStyle: "bubbles", msgSize: 16, msgLine: 1.7 } },
    { id: "reading", name: ["קריאה נינוחה", "Comfortable reading"], note: ["אותיות גדולות על גוון קלף", "Large serif text on parchment"], s: { theme: "parchment", fontHe: "frank", fontLat: "lora", msgSize: 18, msgLine: 1.8, chatWidth: 760, msgStyle: "plain", shadow: "none", density: "roomy" } },
    { id: "dev", name: ["סביבת פיתוח", "Developer"], note: ["צפוף, רחב, ממוקד קוד", "Dense, wide, code first"], s: { theme: "arctic", density: "compact", radius: 6, msgStyle: "lines", chatWidth: 1240, msgSize: 14, fontCode: "jetbrains", syntax: "one", codeSize: 13, codeRadius: 6 } },
    { id: "glass", name: ["זכוכית", "Glass"], note: ["זוהר רך ומשטחים שקופים", "Soft glow, translucent panels"], s: { theme: "lavender", bgKind: "aurora", bgStrength: 60, glass: true, radius: 18, shadow: "soft", msgStyle: "bubbles", cRadius: 28 } },
    { id: "minimal", name: ["מינימלי", "Minimal"], note: ["פחות כפתורים, יותר שקט", "Fewer buttons, more calm"], s: { theme: "graphite", shadow: "none", msgStyle: "plain", hide: ["navPromo", "navDisclaimer", "banner", "feedback", "stats", "disclaimer", "callouts"] } },
    { id: "evening", name: ["ערב רגוע", "Calm evening"], note: ["כהה, חם ומעומעם", "Dark, warm and dimmed"], s: { theme: "ember", mode: "dark", warmth: 35, dim: 10, msgSize: 17, msgLine: 1.75, msgStyle: "plain", shadow: "none" } },
    { id: "notebook", name: ["מחברת", "Notebook"], note: ["דף שורות וכותרות מסוגננות", "Ruled page, styled headings"], s: { theme: "jerusalem", bgKind: "paper", bgStrength: 45, fontHe: "frank", fontLat: "lora", msgStyle: "plain", headStyle: "line", msgSize: 17, tableStyle: "grid", shadow: "none" } },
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
    return { v: VERSION, rev: raw?.rev || 0, prefs, active, profiles, snippets: cleanSnippets(raw?.snippets) };
  }
  var cleanSnippets = (list) => (Array.isArray(list) ? list : []).filter((x) => x && typeof x.text === "string" && x.text.trim()).slice(0, 300).map((x) => ({ id: typeof x.id === "string" && /^[\w-]{1,40}$/.test(x.id) ? x.id : uid(), name: cleanName(x.name, x.text.trim().split("\n")[0].slice(0, 40)), text: x.text.slice(0, 2e4) }));
  var CODE = "SS1-";
  function toCode({ name, s }) {
    const { customCss, ...rest } = s;
    return CODE + btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify([name, rest])))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function fromCode(text2) {
    try {
      const c = text2.trim();
      if (!c.startsWith(CODE)) throw 0;
      const [name, s] = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(c.slice(CODE.length).replace(/-/g, "+").replace(/_/g, "/")), (x) => x.charCodeAt(0))));
      const clean2 = sanitizeSettings(s);
      delete clean2.customCss;
      return { name: cleanName(name, "StudioStyle"), s: clean2 };
    } catch {
      throw new Error("format");
    }
  }
  function parseImport(text2) {
    let d;
    try {
      d = JSON.parse(text2);
    } catch {
      throw new Error("format");
    }
    if (!d || d.format !== FORMAT || !Array.isArray(d.profiles) || !d.profiles.length) throw new Error("format");
    if (d.version > VERSION) throw new Error("newer");
    const profiles = d.profiles.filter((p) => p && typeof p === "object").slice(0, 100).map((p) => ({ name: cleanName(p.name, "StudioStyle"), s: sanitizeSettings(p.s) }));
    if (!profiles.length) throw new Error("format");
    return { profiles, snippets: cleanSnippets(d.snippets), hasCss: profiles.some((p) => p.s.customCss) };
  }
  var serialize = (profiles, snippets = []) => JSON.stringify({ format: FORMAT, version: VERSION, profiles: profiles.map(({ name, s }) => ({ name, s })), ...snippets.length ? { snippets: snippets.map(({ name, text: text2 }) => ({ name, text: text2 })) } : {} }, null, 2);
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

  // src/core/css.js
  var READ = `${SITE.cmark} :is(p,h1,h2,h3,h4,h5,h6,li,blockquote,table,${SITE.code}):not(:is(li,blockquote,table,${SITE.code}) *)`;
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
      const p = paletteFor(s, mode);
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
      if (s.headStyle !== "site") css += rule(`${R} ${T2} ${SITE.cmark} :is(h1,h2,h3)`, s.headStyle === "accent" ? { color: p.link } : { "border-bottom": `1px solid ${p.borderStrong}`, "padding-bottom": ".25em" });
      if (s.tableStyle !== "site") css += rule(`${R} ${T2} ${SITE.cmark} table`, { "border-collapse": "collapse" }) + (s.tableStyle === "zebra" ? rule(`${R} ${T2} ${SITE.cmark} tr:nth-child(odd):not(.table-header):not(:first-child)`, { "background-color": alpha(p.text, 0.055) }) : rule(`${R} ${T2} ${SITE.cmark} :is(th,td)`, { border: `1px solid ${p.borderStrong}` }));
      css += backdrop(R, s, p);
      if (s.scrollbar === "accent") css += rule(`${R} *`, { "scrollbar-width": "thin", "scrollbar-color": `${mix(p.bg, p.accent, 0.6)} transparent` });
      if (s.glass) {
        const g = (c) => ({ "background-color": alpha(c, 0.62), "backdrop-filter": "blur(18px) saturate(1.3)" });
        css += rule(`${R} ${SITE.nav} ${SITE.navContent}`, g(p.sidebar)) + rule(`${R} ${SITE.runSettings}`, { "--ms-run-settings-surface": alpha(p.bg, 0.55), ...g(p.bg) }) + rule(`${R} ${SITE.composer} ${SITE.composerBox}`, g(p.composerBg)) + rule(`${R} ${SITE.runPanel} .panel-drawer,${R} ${SITE.nav}`, { background: "transparent" });
      }
    }
    css += typography(s) + shape(s) + messages(s) + composer(s) + code(s) + layout(s) + direction(s);
    css += "::highlight(ss-find){background-color:Mark;color:MarkText}\n::highlight(ss-found){background-color:Highlight;color:HighlightText}\n";
    if (s.warmth || s.dim) {
      const w = (s.warmth || 0) / 100, d = 1 - (s.dim || 0) / 100;
      const ch = [1, 1 - 0.22 * w, 1 - 0.58 * w].map((x) => Math.round(255 * x * d));
      css += rule(`${ROOT}::after`, { content: '""', position: "fixed", inset: "0", "z-index": "2147483646", "pointer-events": "none", background: `rgb(${ch})`, "mix-blend-mode": "multiply" });
    }
    if (s.readFocus) css += `@media (hover:hover){${rule(`${ROOT} ${T2} ${B}.model:has(${READ}:hover) ${READ}:not(:hover)`, { opacity: ".4" })}${rule(`${ROOT} ${T2} ${B}.model ${READ}`, { transition: "opacity .18s" })}}
`;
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
      gradient: { "background-image": `linear-gradient(160deg,${ink(0.42)},transparent 45%,${alpha(mix(p.accent, p.mode === "dark" ? "#19c9b0" : "#ffb35c", 0.6), 0.34 * k)})` },
      rings: { "background-image": `repeating-radial-gradient(circle at 50% 120%,${ink(0.3)} 0 1.5px,transparent 1.5px 34px)` },
      paper: { "background-image": `linear-gradient(transparent calc(100% - 1px),${ink(0.45)} 0)`, "background-size": "100% 32px" },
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
    if (s.fontHead !== "site") c += rule(`${ROOT} ${SITE.anyTurn} ${SITE.cmark} :is(h1,h2,h3,h4,h5,h6)${""},${ROOT} ${SITE.anyTurn} ${SITE.cmark} :is(h1,h2,h3,h4,h5,h6) *:not(:is(${code2}))`, { "font-family": textStack(s.fontHead, "none") });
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
  var flexSide = (s, side) => side === "right" === (s.siteDir === "rtl") ? "flex-start" : "flex-end";
  var cssString = (v) => `"${v.replace(/["\\<>\n\r\f]/g, (x) => `\\${x.codePointAt(0).toString(16)} `)}"`;
  function messages(s) {
    const T2 = `${ROOT} ${SITE.turn}`, B = SITE.turnBox;
    let c = "";
    const r = s.msgRadius ?? s.radius, pad = s.msgPad;
    if (s.chatWidth) c += rule(under(`${SITE.editor}, ${SITE.chat}, ${SITE.composer}`), { "--ms-chat-column-max-width": `${s.chatWidth}px`, "--ms-chat-session-content-max-width": `${s.chatWidth}px` });
    const boxed = ["bubbles", "cards"].includes(s.msgStyle), k = DENSITY[s.density]?.[2];
    if (s.msgGap != null || boxed || k) c += gap(s.msgGap ?? Math.round((boxed ? 16 : 10) * (k ?? 1)));
    if (s.msgStyle === "bubbles") {
      c += rule(T2, { "--ms-chat-user-bubble-align": flexSide(s, "right"), "--ms-chat-user-bubble-width": "fit-content", "--ms-chat-user-bubble-max-width": "85%", "--ms-chat-user-text-min-width": "0px", "--ms-chat-user-bubble-inset": "0px", "--ms-chat-user-bubble-radius": `${r ?? 18}px`, "--ms-chat-user-bubble-padding": `${pad ?? 10}px ${(pad ?? 10) + 6}px` });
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
      c += rule(T2, { "--ms-chat-user-bubble-align": full ? "stretch" : flexSide(s, s.userAlign), "--ms-chat-user-bubble-inset": "0px", "--ms-chat-user-bubble-width": full ? "100%" : "fit-content", "--ms-chat-user-bubble-max-width": full ? "100%" : "85%", "--ms-chat-user-text-min-width": "0px" });
    } else if (s.siteDir === "rtl" && s.msgStyle === "site") {
      c += rule(T2, { "--ms-chat-user-bubble-align": "flex-start", "--ms-chat-user-bubble-inset": "0px", "--ms-chat-user-bubble-max-width": "85%" });
    }
    if (s.userMax != null) c += rule(`${T2} ${B}.user ms-prompt-chunk.text-chunk`, { "max-height": `${s.userMax}px`, "overflow-y": "auto", "scrollbar-width": "thin" });
    for (const [who, name] of [["user", s.nameMe], ["model", s.nameModel]]) if (name) {
      const L = `${T2} ${B}.${who} .author-label`;
      c += rule(L, { "font-size": "0", opacity: "1" }) + rule(`${L} > .timestamp`, { "font-size": "11px" }) + rule(`${L}::before`, { content: cssString(name), "font-size": "12px", "font-weight": "600", "unicode-bidi": "isolate" });
    }
    if (s.userAlign !== "site" || s.siteDir === "rtl") {
      const full = s.userAlign === "full", right = s.userAlign !== "left", side = full ? "stretch" : flexSide(s, right ? "right" : "left");
      c += rule(`${ROOT} ms-bidi-turn .turn.user`, { "justify-content": full ? "stretch" : side }) + rule(`${ROOT} ms-bidi-turn .turn.user .content`, { "align-items": side, ...full ? { "max-width": "100%", width: "100%" } : {} });
      c += rule(`${ROOT} ms-console-turn .bubble.user`, { "align-self": side, "margin-left": right && !full ? "auto" : "0", "margin-right": right || full ? "0" : "auto", ...full ? { "max-width": "100%", width: "100%" } : {} });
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
    const line = "1px solid var(--color-v3-outline-var)";
    const edge = (right) => ({ "border-right": right ? "none" : line, "border-left": right ? line : "none" });
    if (nav != null) {
      const right = s.navSide === "right";
      wide += rule(`${ROOT} ${SITE.nav} ${SITE.navContent}`, edge(right)) + rule(`${ROOT} ${SITE.nav} ${SITE.navToggle}`, right ? { left: "auto", right: "20px" } : { left: "20px", right: "auto" }) + rule(`${ROOT} ${SITE.layout}:has(${SITE.navContent}.collapsed) ${SITE.header}`, { "padding-left": "20px", "padding-right": "20px" });
    }
    if (run != null) wide += rule(`${ROOT} ${SITE.runSettings}`, edge(s.runSide === "right"));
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
      c += rule(under(`app-root, .glue-cookie-notification-bar, ${SITE.app}, ${SITE.layout}, .cdk-overlay-pane > *`), { direction: "rtl" });
      c += rule(under("ms-code-block"), { direction: "rtl" }) + rule(under("[data-ss-ltr], pre, code, kbd, samp, .inline-code, .katex"), { direction: "ltr" });
      c += rule(under("ms-docs-ast-node"), { direction: "ltr", "text-align": "left" });
      c += rule(under(".token-container, .token-count-value, .v3-token-count-value, .turn-footer-token-pill, .model-run-time-pill"), { "unicode-bidi": "plaintext" });
      c += rule(under('mat-slider, .mat-mdc-slider, ms-slider input[type="range"], .mat-mdc-slide-toggle button, .mdc-switch, input[type="number"], input[type="url"], input[type="email"], .monaco-editor, audio, video'), { direction: "ltr" });
      c += rule(under("[data-ss-flip]"), { scale: "-1 1" });
    }
    return c;
  }

  // src/core/bidi.js
  var RTL = /[\u0590-\u05ff\u0600-\u06ff\ufb1d-\ufdff\ufe70-\ufefc]/g;
  var LTR = /[A-Za-z\u00c0-\u024f\u0370-\u03ff\u0400-\u04ff]/g;
  var NOISE = /https?:\/\/\S+|\S+@\S+|`[^`]*`|\$[^$]*\$/g;
  var SHARE = 0.3;
  function detectDir(text2, mode = "smart") {
    if (mode === "rtl" || mode === "ltr") return mode;
    const t = String(text2 || "").slice(0, 4e3);
    if (mode === "auto") {
      const m = t.match(/[A-Za-z\u00c0-\u024f\u0370-\u04ff\u0590-\u06ff\ufb1d-\ufdff\ufe70-\ufefc]/);
      return m ? m[0].search(RTL) >= 0 ? "rtl" : "ltr" : null;
    }
    const clean2 = t.replace(NOISE, " ");
    const r = (clean2.match(RTL) || []).length;
    const l = (clean2.match(LTR) || []).length;
    if (!r && !l) return /[A-Za-z]/.test(t) ? "ltr" : null;
    return r / (r + l) >= SHARE ? "rtl" : "ltr";
  }

  // src/core/he-dict.js
  var HE = {
    "(auto-paused due to failures)": "(הושהה אוטומטית בשל כשלים)",
    "(current)": "(נוכחי)",
    "(opens in a new tab)": "(נפתח בכרטיסייה חדשה)",
    "(optional)": "(לא חובה)",
    "(px)": "(פיקסלים)",
    "(recommended) maximizes reasoning depth": "(מומלץ) עומק חשיבה מרבי",
    "(schedule paused)": "(התזמון מושהה)",
    "* grants access to all domains on the internet and may be unsafe.": "התו * מעניק גישה לכל הדומיינים באינטרנט, וייתכן שאינו בטוח.",
    "*: this is an estimated cost if you make the same request via api. please see the usage and billing": "*: זו העלות המשוערת של אותה בקשה דרך ה-API. למעקב אחר העלויות ראו שימוש וחיוב",
    "*: this is an estimated cost if you make the same request via api. usage on ai studio is free when no api key is selected.": "*: זו העלות המשוערת של אותה בקשה דרך ה-API. השימוש ב-AI Studio הוא ללא תשלום כשלא נבחר מפתח API.",
    "+ create trigger": "+ יצירת טריגר",
    "+ expression": "+ הבעה",
    ", and may be used to improve our services subject to our": ", וייתכן שתשמש לשיפור השירותים שלנו בכפוף ל",
    ", including environment, address, and more": ", ובהן סביבה, כתובות ועוד",
    ", including maps and places. 100 calls per feature per day.": ", ובהן מפות ומקומות. 100 קריאות ליום לכל יכולת.",
    ", including maps, places, routes, and weather": ", ובהן מפות, מקומות, מסלולים ומזג אוויר",
    ". do not submit personal, sensitive, or confidential information.": ". אין לשלוח מידע אישי, רגיש או סודי.",
    ". manage saved variables anytime in settings.": ". אפשר לנהל את המשתנים השמורים בכל עת בהגדרות.",
    ". selecting try for free also applies the": ". בחירה בהתנסות בחינם מחילה גם את",
    ". to override this, set": ". כדי לעקוף זאת, אפשר להגדיר",
    ". unlimited with billing set up.": ". ללא הגבלה, כשהחיוב מוגדר.",
    "1 active": "אחד פעיל",
    "1 app found": "נמצא יישום אחד",
    "1 consecutive": "אחד ברצף",
    "1 credential": "פריט פרטי גישה אחד",
    "1 day ago": "לפני יום",
    "1 day": "יום אחד",
    "1 hour ago": "לפני שעה",
    "1 interaction": "אינטראקציה אחת",
    "1 log selected": "נבחר יומן אחד",
    "1 log": "יומן אחד",
    "1 minute ago": "לפני דקה",
    "1 more dataset": "מערך נתונים נוסף אחד",
    "1 project selected": "נבחר פרויקט אחד",
    "1 secret will be included": "סוד אחד ייכלל",
    "1 skill proposed": "הוצעה מיומנות אחת",
    "1 status update": "עדכון מצב אחד",
    "1 token": "אסימון אחד",
    "1 turn": "תור אחד",
    "1 voice": "קול אחד",
    "100 calls per feature per day": "100 קריאות ליום לכל יכולת",
    "2 days ago": "לפני יומיים",
    "2 hours ago": "לפני שעתיים",
    "2 minutes ago": "לפני שתי דקות",
    "2 months ago": "לפני חודשיים",
    "2 weeks ago": "לפני שבועיים",
    "2 years ago": "לפני שנתיים",
    "24 fps": "‏24 פריימים לשנייה",
    "<empty>": "<ריק>",
    "? this cannot be undone.": "? אי אפשר לבטל את הפעולה.",
    "a balanced choice for general purpose use and solid quality": "בחירה מאוזנת לשימוש כללי ולאיכות טובה",
    "a broadsheet-style news site with a feed, articles and reading list.": "אתר בסגנון עיתון, עם עדכונים, כתבות ורשימת קריאה.",
    "a calm page that saves every signup": "דף נקי ששומר כל הרשמה",
    "a cloud project upgrade is still processing. try upgrading your database again once it finishes.": "שדרוג של פרויקט הענן עדיין מתבצע. אפשר לנסות שוב לשדרג את מסד הנתונים כשיסתיים.",
    "a coastal hotel site with rooms, an estate map, booking and itinerary.": "אתר למלון על החוף, עם חדרים, מפה, הזמנות ומסלול שהייה.",
    "a conference site with a schedule, speakers and passes.": "אתר כנס עם לוח זמנים, מרצים וכרטיסים.",
    "a conversational language learning app": "יישום ללימוד שפה בשיחה",
    "a customer success app with health scores, renewals and playbooks.": "יישום להצלחת לקוחות, עם ציוני מצב, חידושים ותוכניות פעולה.",
    "a day ago": "לפני יום",
    "a delivery runs the trigger only when every rule matches.": "משלוח מפעיל את הטריגר רק כשכל הכללים מתקיימים.",
    "a delivery runs the trigger when any rule matches.": "משלוח מפעיל את הטריגר כשאחד הכללים מתקיים.",
    "a few seconds ago": "לפני כמה שניות",
    "a graphic design portfolio with a project carousel and five case studies.": "תיק עבודות עם קרוסלת פרויקטים וחמישה תיאורי עבודות.",
    "a lead enrichment workspace with prospect filters, sequences and inbox.": "סביבת עבודה להעשרת לידים, עם מסננים, רצפי פנייה ותיבת דואר.",
    "a minute ago": "לפני דקה",
    "a month ago": "לפני חודש",
    "a multi-tenant admin console with roles, billing and audit logs.": "מסוף ניהול לכמה ארגונים, עם תפקידים, חיובים ויומני ביקורת.",
    "a new github repository will be created": "ייווצר מאגר GitHub חדש",
    "a photo-led studio site with a project index and case studies.": "אתר מבוסס תמונות, עם אינדקס פרויקטים ותיאורי עבודות.",
    "a restaurant point of sale with a kitchen display and bookings.": "קופה למסעדה, עם צג למטבח והזמנת מקומות.",
    "a restaurant site with a seasonal menu, order bag and reservations.": "אתר מסעדה עם תפריט עונתי, סל הזמנות והזמנת מקומות.",
    "a saas analytics app with retention heatmaps, funnels and custom reports.": "יישום ניתוח עם מפות חום לשימור לקוחות, משפכים ודוחות מותאמים.",
    "a saas billing app with revenue charts, invoices, plans and dunning.": "יישום חיובים עם תרשימי הכנסות, חשבוניות, מסלולים וגבייה.",
    "a saas sales pipeline with kanban stages, forecasts and deal records.": "ניהול תהליך המכירה, עם שלבי קנבן, תחזיות ורישומי עסקאות.",
    "a saved filter set with this label already exists": "כבר קיימת קבוצת מסננים שמורה בשם הזה",
    "a scrolling data story with live charts, filters and tables.": "סיפור נתונים בגלילה, עם תרשימים חיים, מסננים וטבלאות.",
    "a studio portfolio with a process timeline and seven case studies.": "תיק עבודות של סטודיו, עם ציר זמן של התהליך ושבעה פרויקטים.",
    "a studio site with a class timetable, bookings and memberships.": "אתר עם מערכת שיעורים, הזמנות ומנויים.",
    "a swiss-grid portfolio with an exhibition index, case studies and bio.": "תיק עבודות ברשת שווייצרית, עם אינדקס תערוכות, תיאורי עבודות וקורות חיים.",
    "a wedding invitation with a gallery, travel guide and rsvp.": "הזמנה לחתונה עם גלריה, הוראות הגעה ואישור השתתפות.",
    "a week ago": "לפני שבוע",
    "a writer's site with articles, talks, books and a press kit.": "אתר לסופר עם מאמרים, הרצאות, ספרים וערכת עיתונות.",
    "a year ago": "לפני שנה",
    "about how your feedback is used to improve google services.": "על השימוש במשוב לשיפור שירותי Google.",
    "abuse monitoring": "ניטור שימוש לרעה",
    "accent": "מבטא",
    "accept risk": "קבלת הסיכון",
    "accept terms of service": "אישור תנאי השימוש",
    "accept the terms to continue. we'll set up a free gemini api key for you.": "כדי להמשיך יש לאשר את התנאים. מפתח Gemini API חינמי ייווצר עבורך.",
    "accepted": "אושר",
    "access drive files and folders": "גישה לקבצים ולתיקיות ב-Drive",
    "access higher limits, our latest models, and more": "מגבלות גבוהות יותר, המודלים החדשים ועוד.",
    "access method cannot be changed during an active session": "אי אפשר לשנות את שיטת הגישה בזמן שיחה פעילה",
    "access request": "בקשת גישה",
    "access restricted": "הגישה מוגבלת",
    "access to higher quota, api credits and more": "מכסה גבוהה יותר, קרדיטים ל-API ועוד",
    "access to higher quota, our latest models, and more.": "מכסה גבוהה יותר, המודלים החדשים ביותר ועוד.",
    "access to": "גישה ל",
    "access?": "את הגישה?",
    "account inactive": "החשבון אינו פעיל",
    "account verification required to restore access. please verify your account and try again.": "נדרש אימות חשבון כדי להחזיר את הגישה. יש לאמת את החשבון ולנסות שוב.",
    "account": "חשבון",
    "acknowledge": "אישור",
    "action needed": "נדרשת פעולה",
    "action required": "נדרשת פעולה",
    "actions": "פעולות",
    "activate billing": "הפעלת החיוב",
    "active": "פעיל",
    "actively streaming": "התשובה זורמת",
    "add a comment": "הוספת הערה",
    "add a dark theme": "הוספת תצוגה כהה",
    "add a dialog to generate speech": "יש להוסיף דו-שיח כדי ליצור דיבור",
    "add a filter": "הוספת מסנן",
    "add a negative prompt to define what should not be generated": "הנחיה שלילית מגדירה מה לא ייווצר",
    "add a section to start structuring your song.": "כדי לבנות את מבנה השיר יש להוסיף חלק.",
    "add a sponsors section": "הוספת אזור לנותני חסות",
    "add a starting image": "הוספת תמונת פתיחה",
    "add a tool": "הוספת כלי",
    "add ai features": "הוספת יכולות בינה מלאכותית",
    "add an ai brief assistant": "הוספת עוזר לתיאור הפרויקט",
    "add an ai menu advisor": "הוספת יועץ תפריט",
    "add an ai metrics assistant": "הוספת עוזר לניתוח מדדים",
    "add an ai schedule planner": "הוספת מתכנן לוח זמנים",
    "add an ai shopping helper": "הוספת עוזר קניות",
    "add an inline file, a cloud storage bucket or a repository.": "אפשר להוסיף קובץ מוטמע, קטגוריית Cloud Storage או מאגר.",
    "add arrow": "הוספת חץ",
    "add attachment": "הוספת קובץ מצורף",
    "add billing for paid-tier models": "הוספת חיוב למודלים בתשלום",
    "add binding": "הוספת קיצור",
    "add comment": "הוספת הערה",
    "add credential": "הוספת פרטי גישה",
    "add credentials to authenticate your managed agents with external tools and services.": "אפשר להוסיף פרטי גישה כדי לאמת את הסוכנים המנוהלים מול כלים ושירותים חיצוניים.",
    "add custom domain": "הוספת דומיין משלך",
    "add custom function": "הוספת פונקציה מותאמת אישית",
    "add custom instructions for your project to control style, models used, add specific knowledge, and more.": "הנחיות משלך לפרויקט קובעות את הסגנון ואת המודלים שבשימוש, מוסיפות ידע ייעודי ועוד.",
    "add enum value": "הוספת ערך enum",
    "add file": "הוספת קובץ",
    "add files from google drive": "הוספת קבצים מ-Google Drive",
    "add files": "הוספת קבצים",
    "add from drive": "הוספה מ-Drive",
    "add function declaration": "הוספת הצהרת פונקציה",
    "add function": "הוספת הפונקציה",
    "add http header": "הוספת כותרת HTTP",
    "add items to file explorer": "הוספת פריטים לסייר הקבצים",
    "add maps, routes, real-world places, and more": "הוספת מפות, מסלולים, מקומות אמיתיים ועוד",
    "add nested property": "הוספת מאפיין מקונן",
    "add new features or easily modify this app with a prompt or the suggestions below": "הוספת יכולות או שינוי היישום בעזרת הנחיה או ההצעות שלמטה",
    "add new features or easily modify this app with a prompt": "הוספת יכולות או שינוי היישום בעזרת הנחיה",
    "add new logs to a dataset shared with google": "הוספת יומנים חדשים למערך נתונים שמשותף עם Google",
    "add new skill": "הוספת מיומנות חדשה",
    "add new source": "הוספת מקור חדש",
    "add online gift cards": "הוספת שוברי מתנה",
    "add paid api key": "הוספת מפתח API בתשלום",
    "add parameters": "הוספת פרמטרים",
    "add people who can sign in to your app": "הוספת אנשים שיוכלו להיכנס ליישום",
    "add people": "הוספת אנשים",
    "add property": "הוספת מאפיין",
    "add rectangle": "הוספת מלבן",
    "add restriction": "הוספת הגבלה",
    "add rule": "הוספת כלל",
    "add secret": "הוספת סוד",
    "add section": "הוספת חלק",
    "add skill": "הוספת מיומנות",
    "add skills to agent": "הוספת המיומנויות לסוכן",
    "add song descriptions to generate music": "יש להוסיף תיאור כדי ליצור מוזיקה",
    "add source": "הוספת מקור",
    "add speech block": "הוספת קטע דיבור",
    "add stop sequence": "הוספת רצף עצירה",
    "add stop": "הוספת רצף עצירה…",
    "add suggested tool:": "הוספת כלי מוצע:",
    "add text or remove empty speech blocks to run": "להרצה יש להוסיף טקסט או להסיר קטעי דיבור ריקים",
    "add text to preview": "יש להוסיף טקסט כדי להשמיע",
    "add text": "הוספת טקסט",
    "add tips and split bills": "הוספת טיפ וחלוקת חשבון",
    "add to allowlist": "הוספה לרשימת ההיתר",
    "add to chat": "הוספה לשיחה",
    "add to existing dataset": "הוספה למערך נתונים קיים",
    "add to favorites": "הוספה למועדפים",
    "add to prompt": "הוספה להנחיה",
    "add token": "הוספת אסימון",
    "add tool": "הוספת כלי",
    "add trigger": "הוספת טריגר",
    "add unit tests for a python function": "הוספת בדיקות יחידה לפונקציה ב-Python",
    "add vocabulary...": "הוספת מילים…",
    "add words or phrases to improve recognition of specific terms, names, or jargon.": "הוספת מילים וביטויים שמשפרים את הזיהוי של מונחים, שמות ושפה מקצועית.",
    "add": "הוספה",
    "added to notes": "נוסף להערות",
    "added": "נוסף",
    "adding * grants access to all domains on the internet and may be unsafe.": "הוספת * מעניקה גישה לכל הדומיינים באינטרנט, וייתכן שאינה בטוחה.",
    "additional feedback": "משוב נוסף",
    "adjust content filtering thresholds": "התאמת ספי סינון התוכן",
    "adjust harmful response settings": "התאמת הגדרות לתשובות מזיקות",
    "adjust how likely you are to see responses that could be harmful. content is blocked based on the probability that it is harmful. this only applies to text outputs.": "קביעת הסיכוי לראות תשובות שעלולות להזיק. התוכן נחסם לפי ההסתברות שהוא מזיק. ההגדרה חלה על פלט טקסט בלבד.",
    "adjust spend cap": "שינוי תקרת ההוצאה",
    "adjust writing tone": "התאמת הטון של הכתיבה",
    "adsense account settings (opens in a new tab)": "הגדרות חשבון AdSense (נפתח בכרטיסייה חדשה)",
    "adsense account settings": "הגדרות חשבון AdSense",
    "advanced settings are not available for this model": "ההגדרות המתקדמות אינן זמינות במודל הזה",
    "advanced settings": "הגדרות מתקדמות",
    "advanced share permissions": "הרשאות שיתוף מתקדמות",
    "advanced": "מתקדם",
    "advanced: use custom oauth 2.0 client id": "מתקדם: שימוש במזהה לקוח OAuth 2.0 משלך",
    "affective dialog": "שיחה רגשית",
    "agent configuration saved": "הגדרות הסוכן נשמרו",
    "agent details": "פרטי הסוכן",
    "agent gallery": "גלריית הסוכנים",
    "agent id": "מזהה הסוכן",
    "agent model": "מודל הסוכן",
    "agent not found": "הסוכן לא נמצא",
    "agent prompt": "הנחיה לסוכן",
    "agent sections": "חלקי הסוכן",
    "agent task interrupted by server restart.": "משימת הסוכן נקטעה עקב הפעלה מחדש של השרת.",
    "agent": "סוכן",
    "agentic video understanding": "ניתוח סרטונים עצמאי",
    "agentic": "סוכנים",
    "agents documentation": "תיעוד הסוכנים",
    "agents in ai studio": "סוכנים ב-AI Studio",
    "agents": "סוכנים",
    "agree to the copyright acknowledgement": "אישור הצהרת זכויות היוצרים",
    "ai app and website templates, ready to remix": "תבניות ליישומים ולאתרים, מוכנות לרמיקס",
    "ai ecommerce website templates": "תבניות לחנויות מקוונות",
    "ai features": "יכולות בינה מלאכותית",
    "ai landing page templates": "תבניות לדפי נחיתה",
    "ai portfolio website templates": "תבניות לתיקי עבודות",
    "ai small business website templates": "תבניות אתרים לעסקים קטנים",
    "ai studio and your own apps": "ב-AI Studio וביישומים שלך",
    "ai studio applets are not currently supported in your region.": "יישומי AI Studio אינם נתמכים כרגע באזור שלך.",
    "ai studio only · api support coming soon": "ב-AI Studio בלבד · תמיכה ב-API בקרוב",
    "ai studio quickstart": "תחילת עבודה ב-AI Studio",
    "ai website templates": "תבניות אתרים",
    "align": "יישור",
    "all accents": "כל המבטאים",
    "all api keys restricted successfully!": "כל מפתחות ה-API הוגבלו בהצלחה!",
    "all api keys": "כל מפתחות ה-API",
    "all apps": "כל היישומים",
    "all artifacts": "כל התוצרים",
    "all datasets": "כל מערכי הנתונים",
    "all features": "כל היכולות",
    "all genders": "כל המגדרים",
    "all interactions api requests are stored by default in order to enable stateful features. view a history of your gemini interactions api calls, which includes multi-turn conversations, agent, and stateful interactions. all logged data remains private to your project.": "כל הבקשות ל-Interactions API נשמרות כברירת מחדל, כדי לאפשר יכולות שתלויות במצב. אפשר לראות את היסטוריית הקריאות, ובהן שיחות מרובות תורות, סוכנים ואינטראקציות עם מצב. כל הנתונים ביומן נשארים פרטיים לפרויקט.",
    "all languages": "כל השפות",
    "all models": "כל המודלים",
    "all offers redeemed": "כל ההטבות מומשו",
    "all pitches": "כל הגבהים",
    "all project files will be exported": "כל קובצי הפרויקט ייוצאו",
    "all projects": "כל הפרויקטים",
    "all sheets": "כל הגיליונות",
    "all styles": "כל הסגנונות",
    "all systems operational": "כל המערכות פועלות",
    "all tiers": "כל הרמות",
    "all time": "כל הזמנים",
    "all use cases": "כל השימושים",
    "all": "הכול",
    "allow access to google drive to delete this prompt": "כדי למחוק את ההנחיה יש לאשר גישה ל-Google Drive.",
    "allow access to google drive to load prompts": "כדי לטעון הנחיות יש לאשר גישה ל-Google Drive.",
    "allow access to google drive to load this prompt": "כדי לטעון את ההנחיה יש לאשר גישה ל-Google Drive.",
    "allow access to google drive to save this prompt": "כדי לשמור את ההנחיה יש לאשר גישה ל-Google Drive.",
    "allow access to google drive to share this prompt": "כדי לשתף את ההנחיה יש לאשר גישה ל-Google Drive.",
    "allow access": "אישור גישה",
    "allow drive access to see your recent apps.": "כדי לראות את היישומים האחרונים יש לאשר גישה ל-Drive.",
    "allow drive access to see your recent prompts.": "כדי לראות את ההנחיות האחרונות יש לאשר גישה ל-Drive.",
    "allow drive access": "אישור גישה ל-Drive",
    "allow gemini live to continue responding during function execution": "מאפשר ל-Gemini Live להמשיך להגיב בזמן הרצת פונקציה",
    "allow google ai studio access to drive to view saved apps": "כדי לראות יישומים שמורים יש לאשר ל-Google AI Studio גישה ל-Drive",
    "allow google ai studio to access drive to view shared prompts": "כדי לראות הנחיות ששותפו יש לאשר ל-Google AI Studio גישה ל-Drive",
    "already in a new chat": "זו כבר שיחה חדשה",
    "already in sync with github": "מסונכרן עם GitHub",
    "already using": "כבר בשימוש",
    "american": "אמריקאי",
    "an agency client portal for milestones, approvals, files and invoices.": "פורטל ללקוחות הסוכנות: אבני דרך, אישורים, קבצים וחשבוניות.",
    "an agent coordination error occurred. please retry your prompt.": "אירעה שגיאה בתיאום בין הסוכנים. אפשר לשלוח שוב את ההנחיה.",
    "an api key is required to access this model.": "נדרש מפתח API לשימוש במודל הזה.",
    "an api key is required. select or create one, then try again.": "נדרש מפתח API. יש לבחור או ליצור מפתח ולנסות שוב.",
    "an api key or upgraded plan is required to access this model.": "לשימוש במודל הזה נדרשים מפתח API או תוכנית משודרגת.",
    "an api key was reported as leaked. rotate or delete it.": "מפתח API דווח כדלף. יש להחליף או למחוק אותו.",
    "an app to remove backgrounds": "יישום להסרת רקע מתמונות",
    "an apparel store with 24 products, a lookbook, search and checkout.": "חנות בגדים עם 24 מוצרים, קטלוג, חיפוש ותשלום.",
    "an editorial agency site with a filterable portfolio, journal and contact.": "אתר לסוכנות, עם תיק עבודות לסינון, יומן ויצירת קשר.",
    "an electric vehicle showcase with a 16-angle turntable and configurator.": "תצוגת רכב חשמלי מ-16 זוויות, עם התאמה אישית.",
    "an hour ago": "לפני שעה",
    "an immersive product page with webgl, scroll scenes and a configurator.": "דף מוצר סוחף עם WebGL, סצנות בגלילה והתאמה אישית.",
    "an online store with a product gallery, cart and four-step checkout.": "חנות עם גלריית מוצרים, עגלת קניות ותשלום בארבעה שלבים.",
    "an unexpected error occurred": "אירעה שגיאה לא צפויה",
    "an update to your application is available. republish this application to update to the latest version of the application environment.": "יש עדכון ליישום. פרסום מחדש יעדכן אותו לגרסה האחרונה של סביבת היישומים.",
    "analytics": "ניתוח נתונים",
    "analyze a research paper": "ניתוח מאמר מחקר",
    "analyze tables or model data": "ניתוח טבלאות או מידול נתונים",
    "analyze the sentiment of texts": "ניתוח הטון של טקסטים",
    "analyze videos interactively": "ניתוח סרטונים באופן אינטראקטיבי",
    "analyzes the video by requesting frames and audio on demand": "ניתוח הסרטון על ידי בקשת פריימים ושמע לפי הצורך",
    "and android apps, and will convert other apps automatically. imported code won't stay synced with github.": "וביישומי Android, וממיר יישומים אחרים אוטומטית. הקוד המיובא לא יישאר מסונכרן עם GitHub.",
    "and its children? this cannot be undone.": "ואת כל תוכנה? אי אפשר לבטל את הפעולה.",
    "and may be reviewed and used for product improvement, including to improve google ai. do not include personal, sensitive, or confidential information.": "וייתכן שייבדק וישמש לשיפור המוצרים, לרבות שיפור הבינה המלאכותית של Google. אין לכלול מידע אישי, רגיש או סודי.",
    "and not a starter tier offering. by clicking enable,": "ואינם חלק מהרמה ההתחלתית עצמה. לחיצה על הפעלה מהווה",
    "animal": "בעלי חיים",
    "annotate": "הוספת הערות",
    "annotations": "הערות",
    "another payment profile has an issue.": "יש בעיה בפרופיל תשלום אחר.",
    "answer out loud and get pacing notes": "תשובות בקול ומשוב על הקצב",
    "answer took too long": "התשובה התעכבה מדי",
    "answered": "נענתה",
    "antigravity agent": "סוכן Antigravity",
    "any logs not saved to a dataset will be permanently deleted from this project. data retained separately for counter-abuse purposes remain unaffected.": "יומנים שלא נשמרו במערך נתונים יימחקו לצמיתות מהפרויקט. נתונים שנשמרים בנפרד למניעת שימוש לרעה לא יושפעו.",
    "anyone can remix your app": "כל אחד יכול ליצור רמיקס של היישום",
    "anything else to share?": "יש עוד מה להוסיף?",
    "api / bot token": "אסימון API או בוט",
    "api call": "קריאת API",
    "api docs": "תיעוד ה-API",
    "api documentation": "תיעוד ה-API",
    "api errors": "שגיאות API",
    "api event log": "יומן אירועי ה-API",
    "api key copied": "מפתח ה-API הועתק",
    "api key details": "פרטי מפתח ה-API",
    "api key documentation": "תיעוד מפתחות ה-API",
    "api key generated successfully": "מפתח ה-API נוצר בהצלחה",
    "api key generation failed": "יצירת מפתח ה-API נכשלה",
    "api key information": "מידע על מפתח ה-API",
    "api key linked": "מפתח API מקושר:",
    "api key renamed successfully!": "שם מפתח ה-API שונה!",
    "api key restricted successfully!": "מפתח ה-API הוגבל בהצלחה!",
    "api key selected": "נבחר מפתח API",
    "api key selection is disabled": "בחירת מפתח API כבויה",
    "api key": "מפתח API",
    "api keys": "מפתחות API",
    "api pricing per 1m tokens": "מחירי ה-API למיליון אסימונים.",
    "api pricing per request": "מחירי ה-API לבקשה.",
    "api quickstart documentation": "תיעוד: התחלה מהירה עם ה-API",
    "api quickstart": "התחלה מהירה עם ה-API",
    "api reference version": "גרסת מדריך ה-API",
    "api reference": "מדריך ה-API",
    "api request storage enables observability (logs) and server-side state management.": "אחסון בקשות ה-API מאפשר מעקב (יומנים) וניהול מצב בצד השרת.",
    "api troubleshooting": "פתרון בעיות ב-API",
    "api type": "סוג ה-API",
    "api usage pauses once your cap is reached. you can always come back to increase the token limit.": "השימוש ב-API מושהה כשמגיעים לתקרה. תמיד אפשר לחזור ולהגדיל אותה.",
    "app actions": "פעולות היישום",
    "app broken or errors": "היישום לא עובד או מציג שגיאות",
    "app gallery": "גלריית יישומים",
    "app has been paused": "היישום הושהה",
    "app icon": "סמל היישום",
    "app is loading": "היישום בטעינה",
    "app is published": "היישום פורסם",
    "app name": "שם היישום",
    "app pages": "עמודי היישומים",
    "app settings": "הגדרות היישום",
    "app support email is read-only": "כתובת התמיכה היא לקריאה בלבד",
    "app support email": "דוא״ל לתמיכה ביישום",
    "app suspended for abuse": "היישום הושעה בשל שימוש לרעה",
    "app unpublished successfully": "פרסום היישום בוטל בהצלחה",
    "app url requirements": "דרישות לכתובת היישום",
    "app url": "כתובת היישום",
    "app urls": "כתובות היישום",
    "app versions": "גרסאות היישום",
    "app": "יישום",
    "append": "הוספה בסוף",
    "applied filters": "מסננים פעילים",
    "applied": "הוחל",
    "apply changes": "החלת השינויים",
    "apply design changes": "החלת שינויי העיצוב",
    "apply design": "החלת העיצוב",
    "apply filters": "החלת המסננים",
    "apply instructions": "החלת ההנחיות",
    "apply skill updates": "החלת עדכוני המיומנות",
    "apply": "החלה",
    "applying file changes": "השינויים בקבצים מוחלים",
    "applying your changes": "השינויים מוחלים",
    "approachable": "נגיש",
    "apps or services using this key will stop working. this action cannot be undone.": "יישומים או שירותים שמשתמשים במפתח הזה יפסיקו לפעול. אי אפשר לבטל את הפעולה.",
    "apps to build": "יישומים לבנייה",
    "apps": "יישומים",
    "architecture studio website": "אתר למשרד אדריכלים",
    "architecture": "אדריכלות",
    "are these templates free of charge to use?": "השימוש בתבניות חינם?",
    "are you sure you want to delete this app?": "למחוק את היישום הזה?",
    "are you sure you want to delete": "למחוק את",
    "are you sure you want to discard all changes?": "לבטל את כל השינויים?",
    "are you sure you want to disconnect the github repository? this will not delete the repository on github.": "לנתק את מאגר GitHub? המאגר עצמו לא יימחק.",
    "are you sure you want to unpublish this app? this will delete the cloud run service and the app will no longer be accessible.": "לבטל את פרסום היישום? שירות Cloud Run יימחק והיישום לא יהיה נגיש עוד.",
    "are you sure? your prompt will be permanently deleted after 30 days.": "למחוק? ההנחיה תימחק לצמיתות לאחר 30 יום.",
    "arguments": "ארגומנטים",
    "art director portfolio": "תיק עבודות לניהול אומנותי",
    "articulate": "רהוט",
    "artifact": "תוצר",
    "artifacts grid": "רשת התוצרים",
    "artifacts": "תוצרים",
    "as a reminder, recordings of your interactions with robotics models and content you share with it are processed according to the": "לתשומת לבך: הקלטות של אינטראקציות עם מודלים לרובוטיקה ותוכן שמשותף איתם מעובדים לפי",
    "as a reminder, recordings of your interactions with the live api and content you share with it are processed per the": "לתשומת לבך: הקלטות של אינטראקציות עם Live API ותוכן שמשותף איתו מעובדים לפי",
    "ask assistant": "שאלה לעוזר",
    "ask for next steps out loud while cooking": "בקשת השלב הבא בקול בזמן הבישול",
    "ask questions about key details in a video": "שאלות על פרטים חשובים בסרטון",
    "ask, brainstorm and create together": "לשאול, להעלות רעיונות וליצור יחד",
    "ask, reason, and build. start with a prompt or remix an app from the gallery.": "לשאול, לחשוב ולבנות. מתחילים בהנחיה או ברמיקס של יישום מהגלריה.",
    "asking a question": "שאלה",
    "asking question": "שאלה למשתמש",
    "aspect ratio of the generated output": "יחס הרוחב-גובה של הפלט",
    "aspect ratio of the videos": "יחס הרוחב-גובה של הסרטונים",
    "aspect ratio": "יחס רוחב-גובה",
    "attach a repository": "צירוף מאגר",
    "attach a youtube url": "צירוף קישור YouTube",
    "attach local files": "צירוף קבצים מהמחשב",
    "attach": "צירוף",
    "attached file": "קובץ מצורף",
    "attachment limit of": "מגבלת הקבצים המצורפים:",
    "attachment": "קובץ מצורף",
    "audio & text": "שמע וטקסט",
    "audio attachment": "קובץ שמע מצורף",
    "audio clip": "קטע שמע",
    "audio file saved to your google drive": "קובץ השמע נשמר ב-Google Drive.",
    "audio file": "קובץ שמע",
    "audio files only": "קובצי שמע בלבד",
    "audio generation stopped unexpectedly": "יצירת השמע נעצרה במפתיע",
    "audio message": "הודעה קולית",
    "audio profile": "פרופיל הקול",
    "audio recording will be added to your prompt": "ההקלטה תתווסף להנחיה",
    "audio voice assistant": "עוזר קולי",
    "audio": "שמע",
    "australian": "אוסטרלי",
    "austrian german": "גרמנית אוסטרית",
    "authentication failed. please sign in again or check your credentials and retry.": "האימות נכשל. יש להיכנס שוב או לבדוק את פרטי הגישה ולנסות שוב.",
    "authentication": "אימות",
    "author portfolio": "אתר לסופר",
    "authoritative": "סמכותי",
    "authorization": "הרשאה",
    "authorize with google": "אישור באמצעות Google",
    "authorize your account via oauth 2.0. your token will be securely stored in secret manager and attached to the agent's network allowlist.": "יש לאשר את החשבון באמצעות OAuth 2.0. האסימון יישמר באופן מאובטח ב-Secret Manager ויצורף לרשימת ההיתר של הסוכן.",
    "auto apply future offers": "החלה אוטומטית של הטבות עתידיות",
    "auto": "אוטומטי",
    "auto-apply future google developer program credits to this billing account.": "החלה אוטומטית של קרדיטים עתידיים מ-Google Developer Program על חשבון החיוב הזה.",
    "autocomplete": "השלמה אוטומטית",
    "automate tasks for this agent on a recurring cron schedule or in response to incoming webhooks.": "אוטומציה של משימות הסוכן לפי לוח זמנים קבוע או בתגובה ל-Webhook נכנס.",
    "automatic caching": "שמירה אוטומטית במטמון",
    "automatic function response": "תשובת פונקציה אוטומטית",
    "automatic snapshot": "שמירה אוטומטית",
    "automatically configures signature headers and verification for known providers.": "מגדיר אוטומטית כותרות חתימה ואימות לספקים מוכרים.",
    "automatically ends the session in ai studio after this duration": "הפעילות ב-AI Studio תסתיים אוטומטית אחרי הזמן הזה",
    "automatically picks the best mode based on video length": "בחירה אוטומטית של המצב המתאים לפי אורך הסרטון",
    "automatically slide context window for long live streams": "הזזה אוטומטית של חלון ההקשר בשידורים חיים ארוכים",
    "available built-in tools": "כלים מובנים זמינים",
    "available integrations": "שילובים זמינים",
    "available languages": "השפות הזמינות",
    "available now in ai studio": "זמין עכשיו ב-AI Studio",
    "available now with your api key.": "זמין עכשיו עם מפתח ה-API שלך.",
    "available on paid google ai pro & ultra": "זמין ב-Google AI Pro ו-Ultra בתשלום",
    "available on paid google ai ultra": "זמין ב-Google AI Ultra בתשלום",
    "available regions": "אזורים זמינים",
    "available voices": "קולות זמינים",
    "avatar": "תמונת משתמש",
    "back to agent manager": "חזרה לניהול הסוכנים",
    "back to agents": "חזרה לסוכנים",
    "back to ai studio": "חזרה ל-AI Studio",
    "back to all agents": "חזרה לכל הסוכנים",
    "back to build": "חזרה לבנייה",
    "back to categories": "חזרה לקטגוריות",
    "back to interactions": "חזרה לאינטראקציות",
    "back to library": "חזרה לספרייה",
    "back to logs page": "חזרה לדף היומנים",
    "back to model selection": "חזרה לבחירת מודל",
    "back to start": "חזרה להתחלה",
    "back to triggers list": "חזרה לרשימת הטריגרים",
    "back to triggers": "חזרה לטריגרים",
    "back": "חזרה",
    "background color": "צבע הרקע",
    "background execution": "הרצה ברקע",
    "background transparency mode for generated images": "שקיפות הרקע בתמונות שנוצרות",
    "background": "רקע",
    "bad response": "תשובה לא טובה",
    "bad": "לא טוב",
    "bake to json": "מתכון ל-JSON",
    "balance is for both gemini api service and cloud services.": "היתרה משמשת גם את Gemini API וגם את שירותי Cloud.",
    "balance updates may be delayed. visit the google developer program page in order to manage your benefits": "ייתכן עיכוב בעדכון היתרה. ניהול ההטבות נמצא בדף Google Developer Program",
    "balance": "יתרה",
    "base agent": "סוכן בסיס",
    "batch api peak usage trends": "מגמות שיא השימוש ב-Batch API",
    "batch api": "Batch API (עיבוד באצווה)",
    "batch enqueued tokens": "אסימונים בתור האצווה",
    "before you start building": "לפני שמתחילים לבנות",
    "below limit": "מתחת למגבלה",
    "best practices": "המלצות עבודה",
    "better design & aesthetics": "עיצוב טוב יותר",
    "better functionality": "תפקוד טוב יותר",
    "better instruction following": "דיוק רב יותר במילוי ההנחיות",
    "billed / paid tier (critical)": "רמה בתשלום (CRITICAL)",
    "billing account restricted. api access may be disabled.": "חשבון החיוב מוגבל. ייתכן שהגישה ל-API תיחסם.",
    "billing account": "חשבון החיוב",
    "billing and tiers documentation": "תיעוד החיוב והרמות",
    "billing depends on the model used.": "החיוב תלוי במודל שבשימוש.",
    "billing for the gemini api is based on your payment history.": "החיוב על Gemini API מבוסס על היסטוריית התשלומים שלך.",
    "billing info": "פרטי חיוב",
    "billing issue": "בעיה בחיוב",
    "billing permission error dialog": "שגיאה בהרשאות החיוב",
    "billing permissions": "הרשאות חיוב",
    "billing setup complete. once the paid tier is active on this project, it won't require verification.": "הגדרת החיוב הושלמה. כשהרמה בתשלום תיכנס לתוקף בפרויקט, לא יידרש אימות.",
    "billing setup completed": "הגדרת החיוב הושלמה",
    "billing status has changed.": "מצב החיוב השתנה.",
    "billing support": "תמיכה בחיוב",
    "billing tier": "רמת חיוב",
    "billing total reflects only gemini api usage and does not include usage of other google cloud products or google ai studio.": "סכום החיוב כולל רק שימוש ב-Gemini API, ואינו כולל מוצרי Google Cloud אחרים או את Google AI Studio.",
    "billing": "חיוב",
    "bind keys or mouse clicks to prompts you can inject while live": "קישור מקשים או לחיצות עכבר להנחיות שאפשר לשלוח תוך כדי שידור",
    "birthday card": "כרטיס יום הולדת",
    "blend moods into one live audio stream": "שילוב סגנונות לזרם שמע אחד",
    "block all outbound network traffic from the sandbox environment.": "חסימת כל התעבורה היוצאת מסביבת ארגז החול.",
    "block few": "חסימה מעטה",
    "block most": "חסימה מרבית",
    "block none": "ללא חסימה",
    "block some": "חסימה חלקית",
    "blocked api key tooltip": "הסבר על מפתח API חסום",
    "blocked": "חסום",
    "blog writer": "כתיבת מאמר",
    "blue channel": "ערוץ כחול",
    "bluetooth devices": "התקני Bluetooth",
    "bold": "מודגש",
    "booking & appointment page": "דף להזמנת תורים",
    "border color": "צבע המסגרת",
    "border radius": "עיגול הפינות",
    "border style": "סגנון המסגרת",
    "border": "מסגרת",
    "bottom margin": "שוליים מלמטה",
    "bottom padding": "ריווח פנימי מלמטה",
    "boutique hotel website": "אתר למלון בוטיק",
    "branch from here": "פיצול השיחה מכאן",
    "branch of": "פיצול של",
    "brand studio website": "אתר לסטודיו למיתוג",
    "brand swag ideas": "רעיונות למוצרי מותג",
    "breadcrumb": "נתיב ניווט",
    "bridge": "מעבר",
    "briefly describe your dataset.": "תיאור קצר של מערך הנתונים.",
    "bring maps, routes, real-world places, and more to your app": "מפות, מסלולים, מקומות אמיתיים ועוד בתוך היישום",
    "bring your ideas to life": "להפוך רעיונות למציאות",
    "bring your speech ideas to life": "רעיונות הדיבור שלך מתעוררים לחיים",
    "british": "בריטי",
    "broke existing feature": "פגע ביכולת קיימת",
    "browse all templates": "לכל התבניות",
    "browse all": "לכל היישומים",
    "browse gallery": "עיון בגלריה",
    "browse the url context": "עיון בתוכן הכתובות",
    "browse working websites and apps built in ai studio, and try any of them live.": "עוברים על אתרים ויישומים עובדים שנבנו ב-AI Studio, ומנסים כל אחד מהם במקום.",
    "browse": "עיון",
    "browser blocked the sign-in pop-up. allow pop-ups to send.": "הדפדפן חסם את חלון הכניסה. יש לאפשר חלונות קופצים כדי לשלוח.",
    "build a new app": "בניית יישום חדש",
    "build a playable 3d game": "בניית משחק תלת-ממדי",
    "build a website with vibe coding": "בניית אתר בשיחה",
    "build an interactive web app": "בניית יישום אינטרנט אינטראקטיבי",
    "build app": "בניית יישום",
    "build apps with gemini": "בניית יישומים עם Gemini",
    "build apps": "בניית יישומים",
    "build apps, review, or fix bugs": "בניית יישומים, בדיקה או תיקון באגים",
    "build chatbots, agents, and code with gemini 3": "בניית צ׳אטבוטים, סוכנים וקוד עם Gemini 3.",
    "build notifications": "התראות בנייה",
    "build one, or start from a template.": "אפשר לבנות סוכן, או להתחיל מתבנית.",
    "build stateful, multi-turn agents with managed tool execution and history": "בניית סוכנים ששומרים את מצב השיחה, עם הרצת כלים והיסטוריה מנוהלות",
    "build with agents": "בנייה בעזרת סוכנים",
    "build with gemini anywhere": "בנייה עם Gemini מכל מקום",
    "build with the gemini api": "בנייה עם Gemini API",
    "build with": "בנייה עם",
    "build your first app or explore the gallery for inspiration.": "אפשר לבנות את היישום הראשון, או לחפש השראה בגלריה.",
    "build your first app": "בניית היישום הראשון",
    "build": "בנייה",
    "builder pass doesn't cover this model. link a paid api key to continue.": "Builder Pass אינו כולל את המודל הזה. להמשך יש לקשר מפתח API בתשלום.",
    "building app": "היישום בבנייה…",
    "building managed agents": "בניית סוכנים מנוהלים",
    "building your app": "היישום בבנייה…",
    "building your first ai app or website takes no coding background. open any template here to try it live in your browser, or copy a prompt to build your own. when one fits your idea, sign in with google, select remix in ai studio, and tell gemini what to change.": "כדי לבנות יישום או אתר ראשון אין צורך בידע בתכנות. פותחים כל תבנית ומנסים אותה בדפדפן, או מעתיקים הנחיה ובונים מאפס. כשמוצאים תבנית מתאימה, נכנסים עם חשבון Google, בוחרים ברמיקס ב-AI Studio ואומרים ל-Gemini מה לשנות.",
    "building your world...": "העולם נבנה…",
    "built for production": "מותאם לסביבת ייצור",
    "built in": "מובנה",
    "built with": "נבנה באמצעות",
    "built-in database, ready to use": "מסד נתונים מובנה, מוכן לשימוש",
    "built-in tools": "כלים מובנים",
    "buy credits to continue": "כדי להמשיך יש לרכוש קרדיטים.",
    "buy credits": "רכישת קרדיטים",
    "by clicking enable,": "לחיצה על הפעלה מהווה",
    "by clicking finish,": "לחיצה על סיום מהווה",
    "by continuing, you agree to the": "המשך מהווה הסכמה ל",
    "by continuing, you agree to": "המשך מהווה הסכמה ל",
    "by others": "בידי אחרים",
    "by publishing, you agree to": "הפרסום מהווה הסכמה ל",
    "by you": "בידי",
    "cache read": "קריאה מהמטמון",
    "cached tokens:": "אסימונים מהמטמון:",
    "calculate and explain a probability problem": "חישוב והסבר של בעיה בהסתברות",
    "calendar invites": "הזמנות ביומן",
    "calendar": "יומן",
    "call center": "מוקד שירות",
    "calls": "קריאות",
    "calm": "רגוע",
    "camera controls": "פקדי המצלמה",
    "camera image": "תמונה מהמצלמה",
    "camera session": "פעילות עם מצלמה",
    "camera": "מצלמה",
    "campfire story": "סיפור ליד המדורה",
    "can i add ai features to a template?": "אפשר להוסיף יכולות AI לתבנית?",
    "can i edit or export the code later?": "אפשר לערוך או לייצא את הקוד בהמשך?",
    "can i publish my website to a .ai.studio link?": "אפשר לפרסם את האתר בקישור ai.studio?",
    "can't find your api keys here?": "מפתחות ה-API לא מופיעים כאן?",
    "can't find your projects here?": "הפרויקטים לא מופיעים כאן?",
    "cancel and use temporary chat": "ביטול ומעבר לשיחה זמנית",
    "cancel generation": "ביטול היצירה",
    "cancel interaction": "ביטול האינטראקציה",
    "cancel microphone request": "ביטול בקשת המיקרופון",
    "cancel publish": "ביטול הפרסום",
    "cancel task": "ביטול המשימה",
    "cancel": "ביטול",
    "canceled": "בוטל",
    "cancelled": "בוטל",
    "cancelling interaction...": "האינטראקציה מתבטלת…",
    "cancelling...": "בביטול…",
    "cannot be empty or contain only spaces.": "השדה אינו יכול להיות ריק או להכיל רווחים בלבד.",
    "cannot be more than 100 characters.": "עד 100 תווים.",
    "cannot be more than 1000 characters.": "עד 1,000 תווים.",
    "cannot overlap with a domain that uses http headers.": "אסורה חפיפה עם דומיין שמשתמש בכותרות HTTP.",
    "cap hit": "התקרה נוצלה",
    "cap spend before going to prod": "הגבלת ההוצאה לפני המעבר לייצור",
    "capabilities": "יכולות",
    "captions view": "תצוגת כתוביות",
    "captions": "כתוביות",
    "capture a photo or video": "צילום תמונה או סרטון",
    "card pagination": "מעבר בין כרטיסים",
    "carousel navigation": "ניווט בקרוסלה",
    "case studies": "סיפורי מפתחים",
    "case study image": "תמונה מסיפור הלקוח",
    "casual": "יומיומי",
    "category": "קטגוריה",
    "cell range": "טווח תאים",
    "center": "מרכז",
    "change access method": "החלפת שיטת הגישה",
    "change app icon": "החלפת סמל היישום",
    "change app url?": "לשנות את כתובת היישום?",
    "change camera": "החלפת מצלמה",
    "change favicon": "החלפת סמל הלשונית",
    "change settings": "שינוי ההגדרות",
    "change url": "שינוי הכתובת",
    "change your api key": "החלפת מפתח ה-API",
    "change": "שינוי",
    "changelog": "יומן שינויים",
    "changes from google ai studio will be synced to github, and vice versa": "השינויים יסונכרנו בין Google AI Studio ל-GitHub בשני הכיוונים",
    "changes in github are ready to be pulled": "השינויים ב-GitHub מוכנים למשיכה",
    "changes in google ai studio are ready to be pushed": "השינויים ב-Google AI Studio מוכנים לדחיפה",
    "changes to the safety settings below apply to text inputs and outputs.": "שינויים בהגדרות שלמטה חלים על קלט ופלט של טקסט.",
    "chart decoder": "פענוח תרשים",
    "charts": "תרשימים",
    "chat history & code will stay private": "היסטוריית השיחה והקוד יישארו פרטיים",
    "chat history": "היסטוריית השיחות",
    "chat prompt": "הנחיית שיחה",
    "chat settings": "הגדרות השיחה",
    "chat with gemini": "שיחה עם Gemini",
    "chat with": "שיחה עם",
    "chat": "שיחה",
    "check sync status": "בדיקת מצב הסנכרון",
    "check that the link has a valid google cloud project number, or select a project from your projects page.": "יש לוודא שהקישור כולל מספר פרויקט Google Cloud תקין, או לבחור פרויקט מדף הפרויקטים.",
    "check that the url was entered correctly and try again": "יש לבדוק שהכתובת נכונה ולנסות שוב",
    "checked command status": "מצב הפקודה נבדק",
    "checked": "מסומן",
    "checking app integrations": "שילובי היישום בבדיקה",
    "checking code quality": "בדיקת איכות הקוד",
    "checking command status": "בדיקת מצב הפקודה",
    "checking eligibility...": "בדיקת זכאות…",
    "checking for issues": "חיפוש בעיות",
    "checking google ai status": "מצב Google AI בבדיקה…",
    "checking image safety": "בטיחות התמונה בבדיקה",
    "checking publish status": "מצב הפרסום בבדיקה",
    "checking sync status...": "מצב הסנכרון בבדיקה…",
    "checking the preview": "בדיקת התצוגה המקדימה",
    "checkpoint created": "נוצרה נקודת שחזור",
    "chinese": "סינית",
    "choose a billing account": "בחירת חשבון חיוב",
    "choose a design theme for your app": "בחירת ערכת עיצוב ליישום",
    "choose a framework to use for the applet": "בחירת סביבת פיתוח ליישום",
    "choose a google ai plan": "בחירת תוכנית Google AI",
    "choose a google doc...": "בחירת מסמך Google Docs…",
    "choose a google presentation...": "בחירת מצגת Google Slides…",
    "choose a google sheet...": "בחירת גיליון Google Sheets…",
    "choose a project to see its agents": "כדי לראות סוכנים יש לבחור פרויקט.",
    "choose a repository": "בחירת מאגר",
    "choose a system instructions configuration to use with the applet": "בחירת הגדרת הנחיות מערכת ליישום",
    "choose an api key": "בחירת מפתח API",
    "choose an imported project": "בחירת פרויקט מיובא",
    "choose columns to show or hide.": "בחירת עמודות להצגה או להסתרה.",
    "choose how you want to sync": "בחירת אופן הסנכרון",
    "choose project and api key": "בחירת פרויקט ומפתח API",
    "choose visible columns": "בחירת העמודות שיוצגו",
    "choosing a model": "בחירת מודל",
    "chorus": "פזמון",
    "city scavenger": "חיפוש מטמון בעיר",
    "claim credits": "קבלת קרדיטים",
    "claim google cloud credits": "מימוש קרדיטים של Google Cloud",
    "claim monthly api credits": "קבלת הקרדיטים החודשיים ל-API",
    "claim monthly credits": "קבלת הקרדיטים החודשיים",
    "clean code": "קוד נקי",
    "clear all filters": "ניקוי כל המסננים",
    "clear all": "ניקוי הכול",
    "clear comparison": "ניקוי ההשוואה",
    "clear dependencies": "ניקוי הספריות",
    "clear filter": "ניקוי הסינון",
    "clear filters": "ניקוי המסננים",
    "clear search query": "ניקוי החיפוש",
    "clear search term": "ניקוי החיפוש",
    "clear search": "ניקוי החיפוש",
    "clear selected voice": "ניקוי הקול שנבחר",
    "clear the chat to start a new stream": "כדי להתחיל שידור חדש יש לנקות את השיחה",
    "clear transcript search": "ניקוי החיפוש בתמליל",
    "clear voice": "ניקוי הקול",
    "clear": "ניקוי",
    "click edit to add function declarations for this session": "להוספת הצהרות פונקציה לפעילות הזו יש ללחוץ על עריכה",
    "click or drop file here": "לחיצה או שחרור קובץ כאן",
    "click the video or move to it with tab, then use w a s d to move through the scene, the arrow keys or mouse drag to look around, space to jump, your key bindings to inject their prompts, and hold v to talk. the keys move the camera, not a character.": "יש ללחוץ על הסרטון או להגיע אליו במקש Tab. המקשים W A S D מזיזים בתוך הסצנה, החיצים או גרירת העכבר משנים את כיוון המבט, רווח לקפיצה, מקשי הקיצור שלך מוסיפים את ההנחיות שלהם, והחזקת V לדיבור. המקשים מזיזים את המצלמה ולא דמות.",
    "click to clear search query": "לחיצה מנקה את החיפוש",
    "click to enable": "לחיצה תפעיל",
    "click": "לחיצה",
    "client id": "מזהה לקוח",
    "client portal workspace": "פורטל ללקוחות",
    "client secret": "סוד לקוח",
    "clip range": "טווח הקטע",
    "clipboard api not available": "הגישה ללוח אינה זמינה.",
    "close agent config": "סגירת הגדרות הסוכן",
    "close app debug panel": "סגירת לוח ניפוי הבאגים",
    "close chat": "סגירת השיחה",
    "close dialog": "סגירת החלון",
    "close file": "סגירת הקובץ",
    "close guided tour": "סגירת הסיור המודרך",
    "close internal debug": "סגירת ניפוי הבאגים הפנימי",
    "close menu": "סגירת התפריט",
    "close modal": "סגירת החלון",
    "close model selection": "סגירת בחירת המודל",
    "close panel": "סגירת הלוח",
    "close preview": "סגירת התצוגה המקדימה",
    "close properties panel": "סגירת לוח המאפיינים",
    "close run safety settings": "סגירת הגדרות הבטיחות",
    "close run settings panel": "סגירת לוח הגדרות ההרצה",
    "close search": "סגירת החיפוש",
    "close sidebar": "סגירת הסרגל",
    "close suggestions": "סגירת ההצעות",
    "close to limit": "קרוב למגבלה",
    "close": "סגירה",
    "close?": "לסגור?",
    "closed": "סגור",
    "closing the chat will lose the data. do you want to continue?": "סגירת השיחה תמחק את הנתונים. להמשיך?",
    "cloud project creation page": "דף יצירת פרויקט ב-Cloud",
    "cloud sql & auth": "‏Cloud SQL והרשאות",
    "cloud sql settings": "הגדרות Cloud SQL",
    "cloud storage uri": "כתובת Cloud Storage",
    "code and chat": "קוד ושיחה",
    "code copied": "הקוד הועתק",
    "code editor": "עורך קוד",
    "code execution output": "פלט הרצת הקוד",
    "code execution result": "תוצאת הרצת הקוד",
    "code execution": "הרצת קוד",
    "code in github & google ai studio are the same": "הקוד ב-GitHub וב-Google AI Studio זהה",
    "code is visible to others": "הקוד גלוי לאחרים",
    "code language": "שפת הקוד",
    "code optimizer": "ייעול קוד",
    "code search": "חיפוש קוד",
    "code": "קוד",
    "coding agent setup": "הגדרת סוכן תכנות",
    "collaborate with the agent on an initial research plan": "גיבוש תוכנית מחקר ראשונית יחד עם הסוכן",
    "collaborative planning": "תכנון משותף",
    "collapse all folders": "כיווץ כל התיקיות",
    "collapse code snippet": "כיווץ קטע הקוד",
    "collapse identity section": "כיווץ אזור הזהות",
    "collapse interactions list": "כיווץ רשימת האינטראקציות",
    "collapse navigation menu": "כיווץ תפריט הניווט",
    "collapse network section": "כיווץ אזור הרשת",
    "collapse session pricing disclaimer": "כיווץ ההבהרה על המחיר",
    "collapse to hide model thoughts": "כיווץ מהלך החשיבה",
    "collapse to preview pane": "כיווץ לחלונית תצוגה",
    "collapse tools section": "כיווץ אזור הכלים",
    "collapse triggers list": "כיווץ רשימת הטריגרים",
    "collapse unchanged lines": "כיווץ שורות ללא שינוי",
    "collapse": "כיווץ",
    "column": "עמודה",
    "combine images of flowers": "שילוב תמונות של פרחים",
    "combine structured visual prompting with built-in ui controls to ship distinctive web interfaces.": "שילוב של הנחיות עיצוב מובנות ופקדים מוכנים ליצירת ממשקים ייחודיים.",
    "combine tools and function calling": "שילוב כלים וקריאה לפונקציות",
    "coming soon": "בקרוב",
    "comma": "פסיק",
    "command palette": "לוח הפקודות",
    "command status": "מצב הפקודה",
    "command": "פקודה",
    "comment on the plan or add how you want to revise below": "אפשר להעיר על התוכנית, או לכתוב למטה מה לשנות",
    "commercial voiceover": "קריינות מסחרית",
    "commit and push your latest changes, or manage github settings": "שמירה ודחיפה של השינויים האחרונים, או ניהול הגדרות GitHub",
    "commit message": "הודעת ה-Commit",
    "compare mode": "מצב השוואה",
    "compare tiers": "השוואת רמות",
    "compile": "הידור",
    "complete": "הושלם",
    "completed": "הושלם",
    "component": "רכיב",
    "composer": "הלחנה",
    "composing your song...": "השיר בהלחנה…",
    "compromised api key tooltip": "הסבר על מפתח API שנחשף",
    "computer use": "שימוש במחשב",
    "computing differences": "חישוב ההבדלים",
    "concierge": "קונסיירז׳",
    "concurrent batch requests": "בקשות אצווה במקביל",
    "confident": "בטוח",
    "confidential": "סודי",
    "config": "הגדרות",
    "configuration": "הגדרות",
    "configure app access": "הגדרת הגישה ליישום",
    "configure built-in capabilities and custom function calling tools for the agent.": "הגדרת יכולות מובנות וכלי פונקציה מותאמים אישית לסוכן.",
    "configure github app": "הגדרת יישום GitHub",
    "configure google ai studio github app": "הגדרת יישום GitHub של Google AI Studio",
    "configure your code by storing environment variables, file paths, or keys.": "הגדרת הקוד באמצעות משתני סביבה, נתיבי קבצים או מפתחות.",
    "configured as": "מוגדר בתור",
    "confirm firebase": "אישור Firebase",
    "confirm project and billing": "אישור הפרויקט והחיוב",
    "confirm text": "אישור הטקסט",
    "confirm": "אישור",
    "confirmation": "אישור",
    "conflict": "התנגשות",
    "confusion matrix": "מטריצת בלבול",
    "connect to figma": "התחברות ל-Figma",
    "connect your project to a github repository to push and pull commits alongside your team.": "מחברים את הפרויקט למאגר ב-GitHub ועובדים עליו יחד עם הצוות.",
    "connect": "התחברות",
    "connected as your google account.": "מחובר בחשבון Google שלך.",
    "connected to": "מחובר אל",
    "connected": "מחובר",
    "connecting to server": "מתחבר לשרת…",
    "connecting your domain...": "הדומיין מתחבר…",
    "connection failed": "החיבור נכשל",
    "connection interrupted. keep this app open while waiting for a response, then try again": "החיבור נקטע. יש להשאיר את הדף פתוח בזמן ההמתנה ולנסות שוב.",
    "connector filters": "סינון מחברים",
    "connectors": "מחברים",
    "consecutive failures": "כשלים רצופים",
    "contact your billing account administrator to gain permission": "יש לפנות למנהל חשבון החיוב כדי לקבל הרשאה.",
    "contact your billing administrator to switch now and purchase credits to prevent service disruption.": "כדי למנוע הפסקת שירות, יש לבקש ממנהל החיוב לעבור לתשלום מראש ולרכוש קרדיטים.",
    "container script": "סקריפט מכולה",
    "content blocked": "התוכן נחסם",
    "content from previous turns is not referenced in new requests": "תוכן מהודעות קודמות אינו משמש בבקשות חדשות",
    "content layers": "שכבות תוכן",
    "content of your current prompt will be deleted, this action cannot be undone.": "תוכן ההנחיה הנוכחית יימחק. אי אפשר לבטל את הפעולה.",
    "content": "תוכן",
    "contents of your screen": "תוכן המסך",
    "context caching": "שמירת הקשר במטמון",
    "context window usage": "ניצול חלון ההקשר",
    "context window": "חלון ההקשר",
    "continue to ai studio": "המשך ל-AI Studio",
    "continue to drive app": "המשך ליישום ב-Drive",
    "continue to the app": "המשך ליישום",
    "continue to upgrade": "המשך לשדרוג",
    "continue with google": "המשך עם Google",
    "continue without annotations": "המשך ללא ההערות",
    "continue without changes": "המשך ללא השינויים",
    "continue without design selection": "המשך בלי בחירת העיצוב",
    "continue without image changes": "המשך בלי שינויי התמונות",
    "continue without saving": "המשך בלי לשמור",
    "continue without style changes": "המשך בלי שינויי הסגנון",
    "continue world": "המשך העולם",
    "continue": "המשך",
    "continuing your world...": "העולם ממשיך…",
    "control gemini api usage": "שליטה בשימוש ב-Gemini API",
    "control which external domains the agent can access. only listed domains can be reached from the environment.": "קביעת הדומיינים החיצוניים שהסוכן רשאי לגשת אליהם. מהסביבה אפשר להגיע רק לדומיינים שברשימה.",
    "controllable text-to-speech generation": "המרת טקסט לדיבור בשליטה מלאה",
    "controls randomness in responses": "קובע את מידת האקראיות בתשובות",
    "conversation history will carry over": "היסטוריית השיחה תעבור גם היא",
    "conversation turn navigation": "ניווט בין הודעות השיחה",
    "conversation turns": "הודעות השיחה",
    "conversation": "שיחה",
    "conversations": "שיחות",
    "convert text to speech with lifelike realism using gemini tts": "הפיכת טקסט לדיבור מציאותי עם Gemini TTS.",
    "convert unorganized text into structured tables": "הפיכת טקסט לא מסודר לטבלאות",
    "converting": "בהמרה",
    "cookbook": "ספר מתכונים",
    "copied conversation as markdown": "השיחה הועתקה כ-Markdown",
    "copied install command": "פקודת ההתקנה הועתקה",
    "copied link to clipboard": "הקישור הועתק ללוח",
    "copied to clipboard": "הועתק ללוח",
    "copied": "הועתק",
    "copy a link to a frame from figma and paste it here or your chat within ai studio build.": "יש להעתיק קישור למסגרת מ-Figma ולהדביק אותו כאן, או בשיחה בתוך AI Studio Build.",
    "copy agent id to clipboard": "העתקת מזהה הסוכן ללוח",
    "copy agent id": "העתקת מזהה הסוכן",
    "copy agent prompt": "העתקת ההנחיה לסוכן",
    "copy api key": "העתקת מפתח ה-API",
    "copy app url": "העתקת כתובת היישום",
    "copy as markdown": "העתקה כ-Markdown",
    "copy as text": "העתקה כטקסט",
    "copy billing account id": "העתקת מזהה חשבון החיוב",
    "copy code to clipboard": "העתקת הקוד ללוח",
    "copy code": "העתקת הקוד",
    "copy command": "העתקת הפקודה",
    "copy conversation id": "העתקת מזהה השיחה",
    "copy credential id": "העתקת מזהה פרטי הגישה",
    "copy curl quickstart": "העתקת פקודת cURL לדוגמה",
    "copy current voice id": "העתקת מזהה הקול הנוכחי",
    "copy details": "העתקת הפרטים",
    "copy display name to clipboard": "העתקת השם לתצוגה ללוח",
    "copy endpoint url": "העתקת כתובת הקצה",
    "copy env id": "העתקת מזהה הסביבה",
    "copy environment id": "העתקת מזהה הסביבה",
    "copy failed": "ההעתקה נכשלה",
    "copy file list": "העתקת רשימת הקבצים",
    "copy id": "העתקת המזהה",
    "copy install command": "העתקת פקודת ההתקנה",
    "copy interaction id": "העתקת מזהה האינטראקציה",
    "copy key to clipboard": "העתקת המפתח ללוח",
    "copy key": "העתקת המפתח",
    "copy link to app": "העתקת הקישור ליישום",
    "copy link to this section": "העתקת קישור לחלק הזה",
    "copy link to": "העתקת קישור אל",
    "copy link": "העתקת הקישור",
    "copy log link": "העתקת הקישור ליומן",
    "copy model id": "העתקת מזהה המודל",
    "copy name": "העתקת השם",
    "copy of": "עותק של",
    "copy page as markdown": "העתקת הדף כ-Markdown",
    "copy page": "העתקת הדף",
    "copy path": "העתקת הנתיב",
    "copy project display name to clipboard": "העתקת שם הפרויקט לתצוגה ללוח",
    "copy project id to clipboard": "העתקת מזהה הפרויקט ללוח",
    "copy project id": "העתקת מזהה הפרויקט",
    "copy project name to clipboard": "העתקת שם הפרויקט ללוח",
    "copy project number to clipboard": "העתקת מספר הפרויקט ללוח",
    "copy prompt to clipboard": "העתקת ההנחיה ללוח",
    "copy prompt": "העתקת ההנחיה",
    "copy reference id (": "העתקת מזהה הפנייה (",
    "copy reference ids (": "העתקת מזהי הפנייה (",
    "copy secret value": "העתקת ערך הסוד",
    "copy setup commands": "העתקת פקודות ההתקנה",
    "copy skill install command": "העתקת פקודת התקנת המיומנות",
    "copy snippet": "העתקת הקטע",
    "copy the id to the clipboard": "העתקת המזהה ללוח",
    "copy the model name to the clipboard": "העתקת שם המודל ללוח",
    "copy to clipboard": "העתקה ללוח",
    "copy to inline": "העתקה לקובץ מוטמע",
    "copy voice id for": "העתקת מזהה הקול של",
    "copy voice id": "העתקת מזהה הקול",
    "copy your free api key": "העתקת מפתח ה-API החינמי",
    "copy": "העתקה",
    "copying prompt": "ההנחיה בהעתקה…",
    "copying": "מתבצעת העתקה",
    "copyright acknowledgement dialog image": "איור בחלון זכויות היוצרים",
    "core capabilities": "יכולות ליבה",
    "core feature": "יכולת מרכזית",
    "cost estimation": "הערכת עלות",
    "costs take a few hours to show up, and might take longer than 24 hours.": "העלויות מופיעות לאחר כמה שעות, ולעיתים לאחר יותר מ-24 שעות.",
    "could not load agent": "טעינת הסוכן נכשלה",
    "could not load agents": "טעינת הסוכנים נכשלה",
    "could not load credentials": "טעינת פרטי הגישה נכשלה",
    "could not load more agents": "טעינת סוכנים נוספים נכשלה",
    "could not load system instructions configurations. please try again later.": "טעינת ההגדרות של הנחיות המערכת נכשלה. אפשר לנסות שוב מאוחר יותר.",
    "could not save agent configuration": "שמירת הגדרות הסוכן נכשלה",
    "could not save changes": "שמירת השינויים נכשלה",
    "could not start audio recorder": "הפעלת ההקלטה נכשלה.",
    "could not transcribe audio. please try again": "תמלול השמע נכשל. אפשר לנסות שוב.",
    "couldn't export": "הייצוא נכשל",
    "couldn't load categories.": "טעינת הקטגוריות נכשלה.",
    "couldn't load more prompts.": "טעינת הנחיות נוספות נכשלה.",
    "couldn't load recent prompts": "טעינת ההנחיות האחרונות נכשלה",
    "couldn't load your prompts.": "טעינת ההנחיות נכשלה.",
    "couldn't open settings. please try again.": "פתיחת ההגדרות נכשלה. אפשר לנסות שוב.",
    "couldn't sign out of github. try again.": "היציאה מ-GitHub נכשלה. אפשר לנסות שוב.",
    "couldn't upgrade your firestore database. try again.": "שדרוג מסד הנתונים Firestore נכשל. אפשר לנסות שוב.",
    "couldn't verify billing status. try again.": "בדיקת מצב החיוב נכשלה. אפשר לנסות שוב.",
    "couldn't verify project billing status. please try again.": "בדיקת מצב החיוב של הפרויקט נכשלה. אפשר לנסות שוב.",
    "cover this": "לכלול את זה",
    "coverage": "היקף",
    "cozy snow-plowing town with upgrades": "עיירה מושלגת, מפלסת שלג ושדרוגים",
    "craft a blog post with an image": "כתיבת מאמר לפי תמונה",
    "create a custom birthday card": "יצירת כרטיס יום הולדת אישי",
    "create a dataset": "יצירת מערך נתונים",
    "create a new api key to get started with this project in google ai studio": "כדי להתחיל עם הפרויקט ב-Google AI Studio יש ליצור מפתח API חדש.",
    "create a new app": "יצירת יישום חדש",
    "create a new chat": "יצירת שיחה חדשה",
    "create a new key": "יצירת מפתח חדש",
    "create a new one": "יצירת פרויקט חדש",
    "create a new plan": "יצירת תוכנית חדשה",
    "create a new project in gcp": "יצירת פרויקט חדש ב-GCP",
    "create a new project": "יצירת פרויקט חדש",
    "create a project and key": "יצירת פרויקט ומפתח",
    "create a python calculator app": "יצירת יישום מחשבון ב-Python",
    "create a scavenger hunt.": "יצירת חפש את המטמון.",
    "create agent": "יצירת סוכן",
    "create an api key to call the gemini api from your code.": "יצירת מפתח API לשימוש ב-Gemini API מתוך הקוד שלך.",
    "create an api key": "יצירת מפתח API",
    "create an app": "יצירת יישום",
    "create and edit images with nano banana and imagen": "יצירה ועריכה של תמונות עם Nano Banana ו-Imagen.",
    "create api key": "יצירת מפתח API",
    "create conversational apps in ai studio": "יצירת יישומי שיחה ב-AI Studio",
    "create custom product images": "יצירת תמונות מוצר מותאמות",
    "create dataset": "יצירת מערך הנתונים",
    "create file": "יצירת קובץ",
    "create github repository": "יצירת מאגר ב-GitHub",
    "create key and link": "יצירת מפתח וקישורו",
    "create key": "יצירת מפתח",
    "create new agent": "יצירת סוכן חדש",
    "create new app name": "יצירת שם חדש ליישום",
    "create new app": "יצירת יישום חדש",
    "create new credential": "יצירת פרטי גישה חדשים",
    "create new dialog": "יצירת דו-שיח חדש",
    "create new file": "יצירת קובץ חדש",
    "create new folder": "יצירת תיקייה חדשה",
    "create new instruction": "יצירת הנחיה חדשה",
    "create new key": "יצירת מפתח חדש",
    "create new repository": "יצירת מאגר חדש",
    "create new voice": "יצירת קול חדש",
    "create project": "יצירת הפרויקט",
    "create regex from text input": "יצירת ביטוי רגולרי מטקסט",
    "create trigger": "יצירת הטריגר",
    "created by others": "נוצרו בידי אחרים",
    "created by you": "נוצרו על ידי",
    "created on": "נוצר בתאריך",
    "created": "נוצר",
    "creating agent": "הסוכן ביצירה…",
    "creating project": "הפרויקט ביצירה…",
    "creating your free gemini api key...": "מפתח Gemini API חינמי נוצר עבורך…",
    "creating...": "ביצירה…",
    "creativity allowed in the responses": "מידת היצירתיות המותרת בתשובות",
    "credential created successfully": "פרטי הגישה נוצרו בהצלחה",
    "credential id is required": "נדרש מזהה לפרטי הגישה",
    "credential id:": "מזהה פרטי הגישה:",
    "credential type": "סוג פרטי הגישה",
    "credential updated successfully": "פרטי הגישה עודכנו בהצלחה",
    "credentials referenced in outbound network rules and environment files.": "פרטי גישה שמוזכרים בכללי הרשת היוצאת ובקובצי הסביבה.",
    "credentials table": "טבלת פרטי הגישה",
    "credentials": "פרטי גישה",
    "credits added": "הקרדיטים נוספו",
    "crisp": "חד",
    "cron expression": "ביטוי Cron",
    "current changes": "השינויים הנוכחיים",
    "current checkpoint": "נקודת השמירה הנוכחית",
    "current image": "התמונה הנוכחית",
    "current screen size": "גודל המסך הנוכחי",
    "current trial ends when you switch to a paid plan": "תקופת הניסיון מסתיימת במעבר לתוכנית בתשלום",
    "current turn": "ההודעה הנוכחית",
    "current voice": "הקול הנוכחי",
    "current": "נוכחי",
    "currently linked": "מקושר כרגע",
    "currently no one except for yourself can sign into this app. add up to 99 people to allow them to sign in.": "כרגע רק לך יש אפשרות להיכנס ליישום. אפשר להוסיף עד 99 אנשים.",
    "currently you can only publish 1 app for free. upgrade or unpublish an app to continue.": "כרגע אפשר לפרסם ללא תשלום יישום אחד בלבד. כדי להמשיך יש לשדרג או לבטל פרסום של יישום.",
    "currently, this link only works for you. make it internal to allow googlers to view the app, or invite specific viewers.": "כרגע הקישור פועל רק אצלך. אפשר להפוך אותו לפנימי לצפייה של עובדי Google, או להזמין צופים מסוימים.",
    "currently, this link only works for you. make it public to allow anyone to view the app, or invite specific viewers.": "כרגע הקישור פועל רק אצלך. אפשר להפוך אותו לציבורי, או להזמין צופים מסוימים.",
    "custom cron": "‏Cron מותאם אישית",
    "custom function tools": "כלי פונקציה מותאמים אישית",
    "custom headers": "כותרות מותאמות אישית",
    "custom instructions": "הנחיות מותאמות אישית",
    "custom platform instructions": "הנחיות פלטפורמה מותאמות אישית",
    "custom skills: folders containing a skill.md file and optional supporting files": "מיומנויות מותאמות אישית: תיקיות עם קובץ SKILL.md וקבצים נלווים לבחירתך",
    "custom style": "סגנון מותאם אישית",
    "custom system instructions or skills will be used for this request.": "בבקשה הזו ייעשה שימוש בהנחיות מערכת או במיומנויות מותאמות.",
    "custom tools": "כלים מותאמים",
    "custom vocabulary": "אוצר מילים מותאם",
    "custom": "מותאם אישית",
    "customer success dashboard": "לוח הצלחת לקוחות",
    "customize google sign-in screen below:": "התאמת מסך הכניסה עם Google:",
    "daily at 9:00 am": "כל יום בשעה 9:00",
    "daily at midnight": "כל יום בחצות",
    "daily at": "כל יום בשעה",
    "dangerous content": "תוכן מסוכן",
    "dangerous": "תוכן מסוכן",
    "dark": "כהה",
    "dashboard": "לוח בקרה",
    "dashed": "מקווקו",
    "data use policy": "מדיניות השימוש בנתונים",
    "data": "נתונים",
    "database": "מסד נתונים",
    "dataset description": "תיאור מערך הנתונים",
    "dataset": "מערך נתונים",
    "datasets": "מערכי נתונים",
    "date range": "טווח תאריכים",
    "day of month": "היום בחודש",
    "deadpan": "ללא הבעה",
    "debug options (internal only)": "אפשרויות ניפוי באגים (פנימי בלבד)",
    "debug options": "אפשרויות ניפוי באגים",
    "decisions": "החלטות",
    "deep pitch": "גובה צליל עמוק",
    "deep reasoning for complex builds": "חשיבה מעמיקה לבניות מורכבות",
    "deep reasoning that moves fast": "חשיבה מעמיקה ומהירה",
    "deep reasoning, math analysis, and multi-step coding.": "חשיבה מעמיקה, ניתוח מתמטי ותכנות רב-שלבי.",
    "deep research agent": "סוכן מחקר מעמיק",
    "default (from base agent)": "ברירת מחדל (מסוכן הבסיס)",
    "default project": "פרויקט ברירת המחדל",
    "default to fullscreen": "פתיחה במסך מלא כברירת מחדל",
    "default": "ברירת מחדל",
    "defaults to 1 fps": "ברירת המחדל: פריים אחד לשנייה",
    "defaults to the end user's free tier. if a specific paid capability is required, the app will prompt the end user for their own api key.": "ברירת המחדל היא הרמה החינמית של משתמש הקצה. אם נדרשת יכולת בתשלום, היישום יבקש ממנו מפתח API משלו.",
    "define what you don't want to see": "מה לא לכלול",
    "delete agent": "מחיקת הסוכן",
    "delete api key?": "למחוק את מפתח ה-API?",
    "delete app": "מחיקת היישום",
    "delete credential": "מחיקת פרטי הגישה",
    "delete dataset": "מחיקת מערך הנתונים",
    "delete drive file": "מחיקת הקובץ מ-Drive",
    "delete enum value": "מחיקת ערך ה-enum",
    "delete file": "מחיקת הקובץ",
    "delete folder": "מחיקת התיקייה",
    "delete function declaration": "מחיקת הצהרת הפונקציה",
    "delete function": "מחיקת הפונקציה",
    "delete http header": "מחיקת כותרת ה-HTTP",
    "delete key": "מחיקת המפתח",
    "delete project logs": "מחיקת יומני הפרויקט",
    "delete property": "מחיקת המאפיין",
    "delete rule": "מחיקת הכלל",
    "delete saved filter": "מחיקת המסנן השמור",
    "delete saved system instruction": "מחיקת הנחיית המערכת השמורה",
    "delete secret": "מחיקת הסוד",
    "delete skill": "מחיקת המיומנות",
    "delete speech block": "מחיקת קטע הדיבור",
    "delete system instruction?": "למחוק את הנחיית המערכת?",
    "delete this original app file from my google drive": "מחיקת קובץ היישום המקורי מ-Google Drive שלי",
    "delete trigger": "מחיקת הטריגר",
    "delete voice": "מחיקת הקול",
    "delete": "מחיקה",
    "deleted apps cannot be restored.": "אי אפשר לשחזר יישומים שנמחקו.",
    "deleted keys": "מפתחות שנמחקו",
    "deleted": "נמחק",
    "deleting agent": "הסוכן במחיקה…",
    "deleting api key": "מפתח ה-API במחיקה…",
    "deleting interactions api logs may break statefulness for existing applications.": "מחיקת יומני Interactions API עלולה לפגוע ברציפות המצב ביישומים קיימים.",
    "deleting prompt": "ההנחיה במחיקה…",
    "deleting": "במחיקה",
    "dependencies cleared": "הספריות הנדרשות נוקו",
    "dependencies installed": "הספריות הנדרשות הותקנו",
    "dependency installation timed out. please check your package.json.": "התקנת הספריות נמשכה זמן רב מדי. כדאי לבדוק את package.json.",
    "dependency package installation failed. please check your dependencies.": "התקנת הספריות נכשלה. כדאי לבדוק אותן.",
    "deploy an agent from the playground or create one in the workbench.": "אפשר לפרוס סוכן מסביבת הניסוי, או ליצור סוכן בסדנת העבודה.",
    "deployment failed": "הפריסה נכשלה",
    "deployment failed:": "הפריסה נכשלה:",
    "deprecations": "תכונות שהופסקו",
    "describe a design or just hit generate": "אפשר לתאר עיצוב, או פשוט ללחוץ על ״יצירה״",
    "describe a world and its sounds": "תיאור של עולם ושל הצלילים בו",
    "describe an app and build writes, runs and deploys it for you.": "מתארים יישום, והמערכת כותבת, מריצה ומפרסמת אותו.",
    "describe an app and let gemini do the rest": "תיאור של יישום, ו-Gemini יעשה את השאר",
    "describe an app and run it live": "תיאור יישום והפעלה מיידית",
    "describe an app to build with gemini": "תיאור יישום לבנייה עם Gemini",
    "describe changes you want to make (optional)...": "תיאור השינויים הרצויים (לא חובה)…",
    "describe edits to your song (e.g., add flutes to the intro, make it acoustic)...": "תיאור השינויים בשיר (לדוגמה: הוספת חלילים לפתיחה)…",
    "describe how you want to remix this app": "איך כדאי לשנות את היישום?",
    "describe the job...": "תיאור המשימה…",
    "describe the music you want to generate": "תיאור המנגינה הרצויה",
    "describe the voice style": "תיאור סגנון הקול",
    "describe the voice style. e.g. tone, mood, pace...": "תיאור סגנון הקול: טון, אווירה, קצב…",
    "describe what happens next": "תיאור של מה שקורה עכשיו",
    "describe what the function does": "מה הפונקציה עושה?",
    "describe what went wrong or what you expected instead...": "מה השתבש, או מה היה צפוי במקום…",
    "describe what worked well, what failed, or what the agent should have done instead...": "מה עבד היטב, מה נכשל, או מה הסוכן היה צריך לעשות במקום…",
    "describe what you want to build": "מה כדאי לבנות?",
    "describe your app": "תיאור היישום",
    "describe your changes": "מתארים את השינויים",
    "describe your icon (optional)": "תיאור הסמל (לא חובה)",
    "describe your idea in a sentence or two": "תיאור הרעיון במשפט או שניים",
    "describe your music...": "תיאור המנגינה…",
    "description of the function": "תיאור הפונקציה",
    "description": "תיאור",
    "deselect variation": "ביטול בחירת הגרסה",
    "deselect": "ביטול הבחירה",
    "design a social media platform api": "תכנון API לרשת חברתית",
    "design a structured table": "תכנון טבלה מסודרת",
    "design ui with google ai studio": "עיצוב ממשק ב-Google AI Studio",
    "design": "עיצוב",
    "designs": "עיצובים",
    "desktop": "מחשב",
    "detail level for images and video": "רמת הפירוט בתמונות ובווידאו",
    "details": "פרטים",
    "detected a loop": "זוהתה לולאה",
    "detected": "זוהתה",
    "determine conflict files": "איתור קבצים מתנגשים",
    "dev server restarted": "שרת הפיתוח הופעל מחדש",
    "developer docs": "תיעוד למפתחים",
    "developer forum": "פורום המפתחים",
    "developer guide docs": "מדריך למפתחים",
    "developer instructions": "הנחיות מפתח",
    "developer mode": "מצב מפתח",
    "developer quickstart": "התחלה מהירה למפתחים",
    "developer stories": "סיפורי מפתחים",
    "device": "מכשיר",
    "dice probability": "הסתברות בקוביות",
    "did not save changes": "השינויים לא נשמרו",
    "digital assistant": "עוזר דיגיטלי",
    "direct": "ישיר",
    "director's note": "הערת הבמאי",
    "disable autocomplete suggestions": "כיבוי הצעות ההשלמה",
    "disable automatic caching": "כיבוי השמירה האוטומטית במטמון",
    "disable build notifications": "כיבוי התראות בנייה",
    "disable network access": "ביטול הגישה לרשת",
    "disable storage?": "לכבות את האחסון?",
    "disabled": "כבוי",
    "disables thinking for fastest response": "ללא חשיבה, לתשובה המהירה ביותר",
    "disallow": "דחייה",
    "discard and continue": "ביטול השינויים והמשך",
    "discard style changes": "ביטול שינויי העיצוב",
    "discard": "ביטול השינויים",
    "discarding changes": "השינויים מתבטלים…",
    "disconnect account": "ניתוק החשבון",
    "disconnect github repository": "ניתוק המאגר ב-GitHub",
    "disconnect": "ניתוק",
    "discover and remix app ideas": "רעיונות ליישומים לרמיקס",
    "dismiss agent disclaimer": "סגירת ההבהרה על הסוכן",
    "dismiss all": "סגירת הכול",
    "dismiss command palette error": "סגירת הודעת השגיאה של לוח הפקודות",
    "dismiss error": "סגירת הודעת השגיאה",
    "dismiss figma link tip": "סגירת העצה על קישורי Figma",
    "dismiss info": "סגירת המידע",
    "dismiss suggestion": "סגירת ההצעה",
    "dismiss": "סגירה",
    "dismissed without answering": "נסגר ללא מענה",
    "dismissed": "נסגרה",
    "display name": "שם לתצוגה",
    "do i need to know how to code?": "צריך לדעת לתכנת?",
    "do more in ai studio": "עוד אפשרויות ב-AI Studio",
    "do not include personal, sensitive, or confidential information. do not share a dataset with google if your api client is available to end users in eea, switzerland, or the uk": "אין לכלול מידע אישי, רגיש או סודי. אין לשתף מערך נתונים עם Google אם לקוח ה-API שלך זמין למשתמשי קצה באזור הכלכלי האירופי, בשווייץ או בבריטניה",
    "do not include personal, sensitive, or confidential information.": "אין לכלול מידע אישי, רגיש או סודי.",
    "do not show again": "לא להציג שוב",
    "doc": "מסמך",
    "docker setup": "הגדרת Docker",
    "docs": "תיעוד",
    "documentation filter": "סינון התיעוד",
    "documentation for gemini api billing": "תיעוד החיוב ב-Gemini API",
    "documentation for gemini api logs": "תיעוד יומני Gemini API",
    "documentation policy": "מדיניות התיעוד",
    "documentation sections": "פרקי התיעוד",
    "documentation": "תיעוד",
    "documents": "מסמכים",
    "domain & url": "דומיין וכתובת",
    "domain (e.g. github.com, *.googleapis.com)": "דומיין (לדוגמה github.com,‏ ‎*.googleapis.com)",
    "domain and url": "דומיין וכתובת",
    "domain": "דומיין",
    "don't see your repository?": "המאגר שלך לא מופיע?",
    "don't show this again": "לא להציג שוב",
    "donate interaction trace and feedback to managed agents eval logs": "תרומת מהלך האינטראקציה והמשוב ליומני ההערכה של הסוכנים המנוהלים",
    "done": "סיום",
    "dotted": "מנוקד",
    "double": "כפול",
    "downgraded": "הרמה הונמכה",
    "download artifact": "הורדת התוצר",
    "download as .zip file": "הורדה כקובץ ‎.zip",
    "download as zip": "הורדה כ-ZIP",
    "download build artifacts": "הורדת תוצרי הבנייה",
    "download code": "הורדת הקוד",
    "download complete": "ההורדה הושלמה.",
    "download failed": "ההורדה נכשלה.",
    "download file": "הורדת הקובץ",
    "download recording": "הורדת ההקלטה",
    "download version": "הורדת הגרסה",
    "download video": "הורדת הסרטון",
    "download": "הורדה",
    "downloading file": "הקובץ בהורדה",
    "downloading not supported on this browser": "הדפדפן אינו תומך בהורדה",
    "draft a completely different plan": "טיוטה לתוכנית אחרת לגמרי",
    "draft a technical spec": "טיוטה של מפרט טכני",
    "draft speaker notes": "טיוטת הערות לדובר",
    "drag cards and invite friends by link": "גרירת כרטיסים והזמנת חברים בקישור",
    "drive file": "קובץ Drive",
    "drive permission is required to save your conversations": "כדי לשמור שיחות נדרשת הרשאה ל-Drive.",
    "drive redirect removed": "ההפניה מ-Drive הוסרה",
    "drop files here": "אפשר לשחרר כאן קבצים",
    "dropdown to allow users to switch between different interactions and generatecontent api documentation": "מעבר בין התיעוד של Interactions API לתיעוד של generateContent API",
    "duplicate": "שכפול",
    "duration is not customizable for video editing": "בעריכת סרטון אי אפשר לקבוע את המשך",
    "duration of the generated video in seconds": "משך הסרטון שנוצר, בשניות",
    "duration of the videos": "משך הסרטונים",
    "duration": "משך",
    "e.g. .agents/triggers/handler.py --ci": "לדוגמה: ‎.agents/triggers/handler.py --ci",
    "e.g. 0 9 * * *": "לדוגמה: 0 9 * * *",
    "e.g. 123456-abc.apps.googleusercontent.com": "לדוגמה: 123456-abc.apps.googleusercontent.com",
    "e.g. a bustling street at night...": "לדוגמה: רחוב סואן בשעת לילה…",
    "e.g. acme-goods.myshopify.com": "לדוגמה: acme-goods.myshopify.com",
    "e.g. action": "לדוגמה: action",
    "e.g. answers questions about company policies and helps file requests": "לדוגמה: עונה על שאלות בנוגע לנהלי החברה ועוזר בהגשת בקשות",
    "e.g. credentials/github-webhook-secret": "לדוגמה: credentials/github-webhook-secret",
    "e.g. daily report assistant or github pr reviewer": "לדוגמה: עוזר לדוחות יומיים, או בודק בקשות מיזוג ב-GitHub",
    "e.g. daily report summary or github pr webhook": "לדוגמה: סיכום דוח יומי, או Webhook של GitHub",
    "e.g. github-pat": "לדוגמה: github-pat",
    "e.g. gocspx-...": "לדוגמה: GOCSPX-...",
    "e.g. my-support-agent": "לדוגמה: my-support-agent",
    "e.g. open the door in front of me": "לדוגמה: לפתוח את הדלת שלפניי",
    "e.g. opened": "לדוגמה: opened",
    "e.g. previous speaker just finished a long story...": "לדוגמה: הדובר הקודם סיים זה עתה סיפור ארוך…",
    "e.g. python3 or bash": "לדוגמה: python3 או bash",
    "e.g. summarize yesterday's top issues and create tickets for any critical bugs.": "לדוגמה: סיכום התקלות העיקריות מאתמול ופתיחת כרטיסים לבאגים קריטיים.",
    "echo audio when the target language is spoken": "השמעה חוזרת כשהדיבור הוא כבר בשפת היעד",
    "echo target language": "השמעת שפת היעד",
    "ecommerce storefront template": "תבנית: חנות מקוונת",
    "ecommerce storefront": "חנות מקוונת",
    "ecommerce": "מסחר מקוון",
    "edit an image": "עריכת תמונה",
    "edit app name and description": "עריכת השם והתיאור של היישום",
    "edit credential": "עריכת פרטי הגישה",
    "edit custom system instructions and skills": "עריכת הנחיות מערכת ומיומנויות מותאמות אישית",
    "edit file content": "עריכת תוכן הקובץ",
    "edit file options": "עריכת אפשרויות הקובץ",
    "edit file": "עריכת קובץ",
    "edit function declaration": "עריכת הצהרת הפונקציה",
    "edit function declarations": "עריכת הצהרות הפונקציה",
    "edit function": "עריכת הפונקציה",
    "edit json schema": "עריכת סכמת ה-JSON",
    "edit page": "עריכת הדף",
    "edit prompt and retry.": "יש לערוך את ההנחיה ולנסות שוב.",
    "edit prompt title and description": "עריכת השם והתיאור של ההנחיה",
    "edit raw cron": "עריכת Cron ידנית",
    "edit safety settings": "עריכת הגדרות הבטיחות",
    "edit selected image": "עריכת התמונה שנבחרה",
    "edit settings for function calling": "עריכת ההגדרות של קריאה לפונקציות",
    "edit settings for function declarations": "עריכת ההגדרות של הצהרות הפונקציה",
    "edit settings for json schema": "עריכת ההגדרות של סכמת ה-JSON",
    "edit settings": "עריכת ההגדרות",
    "edit song": "עריכת השיר",
    "edit spend cap": "עריכת תקרת ההוצאה",
    "edit task": "עריכת המשימה",
    "edit title and description": "עריכת השם והתיאור",
    "edit token cap": "עריכת תקרת האסימונים",
    "edit trigger": "עריכת הטריגר",
    "edit video options": "עריכת אפשרויות הסרטון",
    "edit your token cap": "לערוך את תקרת האסימונים",
    "edit": "עריכה",
    "editable": "ניתן לעריכה",
    "edited 1 file": "נערך קובץ אחד",
    "edited a file in the sandbox": "נערך קובץ בארגז החול",
    "edited file": "הקובץ נערך",
    "editing file": "הקובץ בעריכה",
    "editor settings": "הגדרות העורך",
    "editor": "עריכה",
    "editorial fashion store": "חנות בגדים מעוצבת",
    "electric car showcase": "תצוגת רכב חשמלי",
    "email address": "כתובת דוא״ל",
    "email": "דוא״ל",
    "embeddings": "הטמעות (Embeddings)",
    "empathetic": "אמפתי",
    "empty": "ריק",
    "emulator is no longer available": "האמולטור אינו זמין עוד",
    "enable a sliding context window to automatically shorten chat history by removing the oldest turns.": "הפעלת חלון הקשר נע, שמקצר אוטומטית את היסטוריית השיחה בהסרת התורות הישנים ביותר.",
    "enable access": "אישור גישה",
    "enable an environment to view workspace files.": "יש להפעיל סביבה כדי לראות את הקבצים.",
    "enable api logging to view your project's gemini api calls in the": "כדי לראות את קריאות Gemini API של הפרויקט יש להפעיל רישום ב",
    "enable applets": "הפעלת יישומונים",
    "enable autocomplete suggestions while typing": "הפעלת הצעות השלמה בזמן ההקלדה",
    "enable automatic caching": "הפעלת השמירה האוטומטית במטמון",
    "enable billing for higher quotas": "הפעלת חיוב למכסות גבוהות יותר",
    "enable build notifications": "הפעלת התראות בנייה",
    "enable database to save data across devices": "מסד נתונים ששומר את המידע בין מכשירים",
    "enable database": "הפעלת מסד נתונים",
    "enable developer mode": "הפעלת מצב מפתח",
    "enable drive to exit temporary chat": "כדי לצאת משיחה זמנית יש להפעיל את Drive",
    "enable firebase": "הפעלת Firebase",
    "enable folding to collapse code blocks.": "מאפשר לקפל קטעי קוד.",
    "enable function calling to get automatically generated responses for your function calls.": "הפעלת קריאה לפונקציות מאפשרת לקבל תשובות אוטומטיות לקריאות.",
    "enable gemini api": "הפעלת Gemini API",
    "enable google drive access to automatically save your world recordings.": "אישור גישה ל-Google Drive ישמור את הקלטות העולם אוטומטית.",
    "enable google drive": "הפעלת Google Drive",
    "enable logging": "הפעלת הרישום ביומן",
    "enable or disable thinking for responses": "הפעלה או כיבוי של החשיבה בתשובות",
    "enable sticky scroll to show the nested code blocks.": "קטעי הקוד המקיפים נשארים בראש העורך בזמן הגלילה.",
    "enable the model to interactively analyze uploaded videos": "המודל ינתח סרטונים שהועלו באופן אינטראקטיבי",
    "enable thinking summaries in the response": "הצגת תקצירי החשיבה בתשובה",
    "enable url context": "הפעלת קריאת תוכן מכתובות",
    "enable": "הפעלה",
    "enabled by default for this project. per-request": "פעיל כברירת מחדל בפרויקט הזה. הגדרה ברמת הבקשה",
    "enabled for some apis": "פעיל בחלק מהממשקים",
    "enabled integration": "שילוב פעיל",
    "enabled integrations": "שילובים פעילים",
    "enabled": "פעיל",
    "enables the model to choose whether to respond to continuous video. turn on webcam to use this feature.": "המודל יחליט אם להגיב לווידאו רציף. לשימוש בתכונה יש להפעיל את המצלמה.",
    "enabling": "בהפעלה",
    "end page": "עמוד אחרון",
    "end time (e.g., 2m30s)": "זמן סיום (לדוגמה 2m30s)",
    "end time must be after start time.": "זמן הסיום צריך להיות אחרי זמן ההתחלה.",
    "end time": "זמן סיום",
    "end tokens": "אסימוני סיום",
    "end": "סוף",
    "endpoint url": "כתובת נקודת הקצה",
    "energetic": "נמרץ",
    "enforce a json schema on responses": "חיוב התשובות לפי סכמת JSON",
    "english (us)": "אנגלית (ארה״ב)",
    "english": "אנגלית",
    "enhancement": "שיפור",
    "enter a function response": "הזנת תשובת הפונקציה",
    "enter a json schema": "הזנת סכמת JSON",
    "enter a list of function declarations for the model to call upon. see the": "כאן מזינים רשימה של הצהרות פונקציה שהמודל יוכל לקרוא להן. דוגמאות אפשר למצוא ב",
    "enter a name for your api key...": "שם למפתח ה-API…",
    "enter a new secret to rotate it, or update configuration fields below. leave any field blank to keep its existing value.": "הזנת סוד חדש תחליף את הקיים. אפשר גם לעדכן את השדות שלמטה; שדה ריק נשאר כפי שהוא.",
    "enter a prompt to generate a video": "כתיבת הנחיה ליצירת סרטון",
    "enter a prompt to generate music": "כתיבת הנחיה ליצירת מוזיקה",
    "enter a prompt": "כתיבת הנחיה",
    "enter a valid github url (e.g. https://github.com/owner/repo).": "יש להזין כתובת GitHub תקינה (לדוגמה: https://github.com/owner/repo).",
    "enter agent description": "תיאור הסוכן",
    "enter agent name": "שם הסוכן",
    "enter an": "יש להזין",
    "enter app name": "שם היישום",
    "enter client id...": "הזנת מזהה לקוח…",
    "enter client secret...": "הזנת סוד לקוח…",
    "enter function declaration json...": "הזנת JSON של הצהרת הפונקציה…",
    "enter function response": "הזנת תשובת הפונקציה",
    "enter name": "הזנת שם",
    "enter system instruction": "כתיבת הנחיית מערכת",
    "enter the oauth 2.0 client id that this client secret belongs to.": "יש להזין את מזהה הלקוח של OAuth 2.0 שהסוד הזה שייך לו.",
    "enter valid timestamps (e.g. 0:30 or 1:15).": "יש להזין זמנים תקינים (לדוגמה: 0:30 או 1:15).",
    "enter your environment variable to continue": "כדי להמשיך יש להזין את משתנה הסביבה",
    "enter your google adsense publisher id to enable auto ads in your app. you can find your publisher id in your": "כדי להפעיל מודעות אוטומטיות ביישום יש להזין את מזהה בעל התוכן ב-Google AdSense. המזהה מופיע ב",
    "enum value": "ערך enum",
    "environment file (read-only)": "קובץ סביבה (לקריאה בלבד)",
    "environment from interaction": "הסביבה מהאינטראקציה",
    "environment id": "מזהה הסביבה",
    "environment is read-only": "הסביבה לקריאה בלבד",
    "environment variable": "משתנה סביבה",
    "environment": "סביבה",
    "environments": "סביבות",
    "error copying to clipboard": "שגיאה בהעתקה ללוח",
    "error loading apps": "שגיאה בטעינת היישומים",
    "error loading data": "שגיאה בטעינת הנתונים",
    "error processing file": "שגיאה בעיבוד הקובץ.",
    "error": "שגיאה",
    "errors running the code": "שגיאות בהרצת הקוד",
    "est. cost": "עלות משוערת",
    "even more reasoning depth for complex tasks": "עומק חשיבה רב יותר למשימות מורכבות",
    "even": "אחיד",
    "event filter": "סינון אירועים",
    "event landing page template": "תבנית: דף נחיתה לאירוע",
    "event landing page": "דף נחיתה לאירוע",
    "event source": "מקור האירוע",
    "every 1 minute": "בכל דקה",
    "every day": "כל יום",
    "every hour": "כל שעה",
    "every minute": "כל דקה",
    "every model & agent": "כל המודלים והסוכנים",
    "every month": "כל חודש",
    "every n minutes": "כל N דקות",
    "every week": "כל שבוע",
    "every weekday": "כל יום חול",
    "every weekend": "כל סוף שבוע",
    "every year": "כל שנה",
    "example agents": "סוכנים לדוגמה",
    "exception": "חריגה",
    "executable code": "קוד להרצה",
    "execute code, bash commands, and scripts.": "הרצת קוד, פקודות וסקריפטים.",
    "execute scheduled instructions": "ביצוע הנחיות מתוזמנות",
    "execute sql": "הרצת SQL",
    "executed shell command": "פקודה הורצה",
    "execution action": "פעולת הביצוע",
    "execution details": "פרטי הביצוע",
    "execution mode": "אופן הביצוע",
    "execution settings": "הגדרות הביצוע",
    "execution timeout (seconds, 1–600)": "זמן קצוב לביצוע (בשניות, 1–600)",
    "execution timeout": "זמן קצוב לביצוע",
    "executive analytics dashboard": "לוח ניתוח להנהלה",
    "existing app": "יישום קיים",
    "existing": "קיים",
    "exit design preview": "יציאה מתצוגת העיצוב",
    "exit full screen": "יציאה ממסך מלא",
    "exit fullscreen": "יציאה ממסך מלא",
    "exit variant preview": "יציאה מתצוגת הגרסה החלופית",
    "exit": "יציאה",
    "expand all folders": "הרחבת כל התיקיות",
    "expand annotations section": "הרחבת אזור ההערות",
    "expand code snippet": "הרחבת קטע הקוד",
    "expand datasets section": "הרחבת אזור מערכי הנתונים",
    "expand feedback section": "הרחבת אזור המשוב",
    "expand interactions list": "הרחבת רשימת האינטראקציות",
    "expand navigation menu": "הרחבת תפריט הניווט",
    "expand or collapse advanced settings": "הרחבה או כיווץ של ההגדרות המתקדמות",
    "expand or collapse session context": "הרחבה או כיווץ של הקשר השיחה",
    "expand or collapse tools": "הרחבה או כיווץ של הכלים",
    "expand properties section": "הרחבת אזור המאפיינים",
    "expand sharing section": "הרחבת אזור השיתוף",
    "expand to full page": "הרחבה לעמוד מלא",
    "expand to view model thoughts": "הצגת מהלך החשיבה",
    "expand tokens section": "הרחבת אזור האסימונים",
    "expand tools section": "הרחבת אזור הכלים",
    "expand tools settings": "הרחבת הגדרות הכלים",
    "expand triggers list": "הרחבת רשימת הטריגרים",
    "expand": "הרחבה",
    "experimental": "ניסיוני",
    "expired · read-only": "התוקף פג · לקריאה בלבד",
    "expires at": "התוקף פג ב",
    "expires in 1 day": "התוקף פג בעוד יום",
    "expires in": "התוקף פג בעוד",
    "expires on": "התוקף פג ב",
    "expires:": "תפוגה:",
    "explain how a neural network learns, in three short steps a 12 year old would get.": "הסבר איך רשת נוירונים לומדת, בשלושה שלבים קצרים שגם ילד בן 12 יבין.",
    "explain how ai works in a few words": "הסבר קצר על אופן הפעולה של בינה מלאכותית",
    "explain what was good, what was bad, or what was missing.": "מה היה טוב, מה לא היה טוב, או מה היה חסר.",
    "explore ai studio": "היכרות עם AI Studio",
    "explore and remix apps in ai studio": "היכרות עם יישומים ורמיקס ב-AI Studio",
    "explore gallery": "עיון בגלריה",
    "explore google models": "היכרות עם המודלים של Google",
    "explore models": "היכרות עם המודלים",
    "explore other models in the playground": "היכרות עם מודלים נוספים בסביבת הניסוי",
    "explore our text to speech and music generation models": "היכרות עם המודלים לדיבור וליצירת מוזיקה.",
    "explore showcase": "לכל הסיפורים",
    "explore text to speech": "היכרות עם המרת טקסט לדיבור",
    "explore the gallery": "עיון בגלריה",
    "explore the latest models from google deepmind": "היכרות עם המודלים החדשים של Google DeepMind",
    "explore the latest models in the playground": "היכרות עם המודלים החדשים בסביבת הניסוי",
    "explore": "עיון",
    "explored codebase": "הקוד נסרק",
    "export options": "אפשרויות ייצוא",
    "export successful": "הייצוא הושלם",
    "export this video to google drive": "ייצוא הסרטון ל-Google Drive",
    "export to antigravity": "ייצוא ל-Antigravity",
    "export to drive": "ייצוא ל-Drive",
    "export": "ייצוא",
    "expression tags": "תגי הבעה",
    "extensible function calling and native tool support, including search and maps grounding": "קריאה לפונקציות ותמיכה מובנית בכלים, כולל ביסוס על חיפוש Google ועל מפות Google",
    "external service connectors available to your agent": "מחברים לשירותים חיצוניים שזמינים לסוכן",
    "extra high": "גבוהה במיוחד",
    "extract price from a string and format it as json": "חילוץ מחיר מטקסט ועיצובו כ-JSON",
    "extracting": "בחילוץ",
    "fail": "נכשל",
    "failed to add files from google drive": "הוספת הקבצים מ-Google Drive נכשלה.",
    "failed to apply custom url. default url has been applied": "החלת הכתובת המותאמת אישית נכשלה. הוחלה כתובת ברירת המחדל",
    "failed to connect to google drive": "החיבור ל-Google Drive נכשל.",
    "failed to connect": "החיבור נכשל",
    "failed to copy conversation": "העתקת השיחה נכשלה",
    "failed to copy link to clipboard": "העתקת הקישור ללוח נכשלה",
    "failed to copy prompt": "העתקת ההנחיה נכשלה.",
    "failed to copy to clipboard": "ההעתקה ללוח נכשלה",
    "failed to copy": "ההעתקה נכשלה",
    "failed to count": "הספירה נכשלה",
    "failed to delete agent. please retry": "מחיקת הסוכן נכשלה. אפשר לנסות שוב.",
    "failed to delete api key. please retry": "מחיקת מפתח ה-API נכשלה. אפשר לנסות שוב.",
    "failed to delete prompt. please retry": "מחיקת ההנחיה נכשלה. אפשר לנסות שוב.",
    "failed to delete. please retry": "המחיקה נכשלה. אפשר לנסות שוב.",
    "failed to download file": "הורדת הקובץ נכשלה",
    "failed to download": "ההורדה נכשלה",
    "failed to generate audio": "יצירת השמע נכשלה",
    "failed to generate code.": "יצירת הקוד נכשלה.",
    "failed to generate video": "יצירת הסרטון נכשלה.",
    "failed to load agents": "טעינת הסוכנים נכשלה",
    "failed to load app": "טעינת היישום נכשלה",
    "failed to load conversation": "טעינת השיחה נכשלה",
    "failed to load credits. please try again later.": "טעינת הקרדיטים נכשלה. אפשר לנסות שוב מאוחר יותר.",
    "failed to load earlier interactions": "טעינת אינטראקציות קודמות נכשלה",
    "failed to load file content": "טעינת תוכן הקובץ נכשלה.",
    "failed to load file": "טעינת הקובץ נכשלה.",
    "failed to load incidents": "טעינת התקלות נכשלה",
    "failed to load interactions": "טעינת האינטראקציות נכשלה",
    "failed to load prompt": "טעינת ההנחיה נכשלה.",
    "failed to load raw json": "טעינת ה-JSON הגולמי נכשלה",
    "failed to load secrets": "טעינת הסודות נכשלה",
    "failed to load test users.": "טעינת משתמשי הבדיקה נכשלה.",
    "failed to load trigger": "טעינת הטריגר נכשלה",
    "failed to open the camera. check permissions in the browser and try again": "פתיחת המצלמה נכשלה. יש לבדוק את ההרשאות בדפדפן ולנסות שוב.",
    "failed to open the microphone. check permissions in the browser and try again": "פתיחת המיקרופון נכשלה. יש לבדוק את ההרשאות בדפדפן ולנסות שוב.",
    "failed to process camera video": "עיבוד הסרטון מהמצלמה נכשל.",
    "failed to publish": "הפרסום נכשל.",
    "failed to rename api key": "שינוי שם מפתח ה-API נכשל.",
    "failed to save changes": "שמירת השינויים נכשלה",
    "failed to save file": "שמירת הקובץ נכשלה",
    "failed to save secrets": "שמירת הסודות נכשלה",
    "failed to send feedback": "שליחת המשוב נכשלה.",
    "failed to unpublish": "ביטול הפרסום נכשל.",
    "failed to upload file to drive": "העלאת הקובץ ל-Drive נכשלה.",
    "failed to upload file": "העלאת הקובץ נכשלה",
    "failed": "נכשל",
    "faithful — reproduces the image exactly; only resolution and fine detail increase. your prompt box is left untouched.": "נאמן למקור — התמונה נשארת זהה, ורק הרזולוציה והפרטים העדינים משתפרים. תיבת ההנחיה אינה משתנה.",
    "fast & responsive": "מהיר ומגיב",
    "favorite": "מועדף",
    "favorites": "מועדפים",
    "feature": "תכונה",
    "featured": "מומלצים",
    "features": "יכולות",
    "feedback categories": "קטגוריות המשוב",
    "feedback comment text area": "שדה להערות המשוב",
    "feedback for evals and prompt optimization": "משוב לצורך הערכה ושיפור ההנחיות",
    "feedback information": "מידע על משוב",
    "feedback rating": "דירוג המשוב",
    "feedback": "משוב",
    "feminine": "נשי",
    "fetch and parse web page contents from urls.": "קריאת תוכן של דפי אינטרנט מכתובות.",
    "fetched a url": "נטענה כתובת",
    "fetched page": "הדף נטען",
    "fetched": "נטען",
    "fetching page": "הדף בטעינה",
    "fetching prompt details. please wait...": "פרטי ההנחיה בטעינה, כמה רגעים…",
    "fetching quota...": "המכסה בבדיקה…",
    "fetching remote files": "הקבצים מהמאגר מתקבלים",
    "fetching": "בטעינה",
    "figma account": "חשבון Figma",
    "file content": "תוכן הקובץ",
    "file explorer": "סייר הקבצים",
    "file input": "קלט מקבצים",
    "file list copied to clipboard": "רשימת הקבצים הועתקה ללוח",
    "file location": "מיקום הקובץ",
    "file name": "שם הקובץ",
    "file path": "נתיב הקובץ",
    "file saved": "הקובץ נשמר",
    "file search": "חיפוש קבצים",
    "file thumbnail": "תמונה ממוזערת של הקובץ",
    "file type not supported. only": "סוג הקובץ אינו נתמך. נתמכים רק",
    "file types are not supported": "סוגי הקבצים אינם נתמכים.",
    "file uploaded successfully": "הקובץ הועלה בהצלחה",
    "file": "קובץ",
    "files & environment": "קבצים וסביבה",
    "files in this app will be pushed to the new repository.": "קובצי היישום יידחפו למאגר החדש.",
    "files": "קבצים",
    "filesystem tools are always enabled for this agent": "כלי הקבצים פעילים תמיד בסוכן הזה",
    "filesystem tools": "כלי קבצים",
    "filetype": "סוג הקובץ",
    "filter apps": "סינון יישומים",
    "filter artifacts by type": "סינון התוצרים לפי סוג",
    "filter by api key": "סינון לפי מפתח API",
    "filter by custom tools": "סינון לפי כלים מותאמים",
    "filter by dataset": "סינון לפי מערך נתונים",
    "filter by id or name": "סינון לפי מזהה או שם",
    "filter by id, type, or status...": "סינון לפי מזהה, סוג או מצב…",
    "filter by model": "סינון לפי מודל",
    "filter by traits": "סינון לפי תכונות",
    "filter by": "סינון לפי",
    "filter credentials by status": "סינון פרטי הגישה לפי מצב",
    "filter credentials by type": "סינון פרטי הגישה לפי סוג",
    "filter credits": "סינון קרדיטים",
    "filter documentation": "סינון התיעוד",
    "filter expected value": "הערך הצפוי בסינון",
    "filter json path": "נתיב JSON לסינון",
    "filter label": "שם המסנן",
    "filter status by priority tier": "סינון המצב לפי רמת העדיפות",
    "filter status by traffic tier. free-tier requests use sheddable capacity, while billed-tier requests are protected by critical priority.": "סינון המצב לפי רמת התעבורה. בקשות של הרמה החינמית מנוצלות לפי פניות, ובקשות של רמה בתשלום מוגנות בעדיפות קריטית.",
    "filter the list of my apps": "סינון רשימת היישומים שלי",
    "filter transcript": "סינון התמליל",
    "filter voices by traits": "סינון הקולות לפי תכונות",
    "filter your apps": "סינון היישומים שלך",
    "filter": "סינון",
    "filtered": "סונן",
    "final touches": "נגיעות אחרונות",
    "finalizing commit": "השלמת השמירה במאגר",
    "finalizing export...": "השלמת הייצוא…",
    "find and update time complexity": "זיהוי ושיפור של סיבוכיות הזמן",
    "find chat content": "חיפוש בתוכן השיחה",
    "find file": "איתור קובץ",
    "find in transcript...": "חיפוש בתמליל…",
    "find root-cause bugs": "איתור מקור הבאגים",
    "find the next shape in a sequence": "מציאת הצורה הבאה בסדרה",
    "find trends & outliers": "איתור מגמות וחריגים",
    "finding your project...": "חיפוש הפרויקט…",
    "finish editing previous turns to rerun": "כדי להריץ שוב יש לסיים את עריכת ההודעות הקודמות.",
    "finish the current turn to start a comparison": "יש לסיים את התור הנוכחי כדי להתחיל השוואה",
    "finish": "סיום",
    "firebase firestore & auth": "‏Firebase Firestore ו-Auth",
    "firestore database usage has been optimized": "השימוש במסד הנתונים Firestore יועל",
    "firm": "תקיף",
    "first opened": "נפתח לראשונה",
    "first page": "העמוד הראשון",
    "first-party project has higher quota allocations": "לפרויקט של Google יש הקצאות מכסה גבוהות יותר",
    "fit it to my product": "התאמה למוצר שלי",
    "fix it": "תיקון",
    "fix the errors in the app": "תיקון השגיאות ביישום",
    "fix": "תיקון",
    "fixing errors...": "השגיאות בתיקון…",
    "flex inference": "הרצה גמישה (Flex)",
    "flower bouquet": "זר פרחים",
    "flower": "פרחים",
    "focus input": "מעבר לשדה הכתיבה",
    "focus the main input field": "מעבר לשדה הכתיבה הראשי",
    "focus": "מיקוד",
    "folding": "קיפול",
    "followed instructions": "פעל לפי ההנחיות",
    "font family": "משפחת הגופן",
    "font ligatures": "ליגטורות",
    "font size": "גודל הגופן",
    "food": "אוכל",
    "for builders": "לבונים",
    "for custom tiers with higher limits, please submit a request. learn more in": "לרמות מותאמות עם מגבלות גבוהות יותר יש להגיש בקשה. מידע נוסף ב",
    "for details on using auth keys with gemini api, see our": "לפרטים על שימוש במפתחות הרשאה עם Gemini API, ראו",
    "for developers": "למפתחים",
    "for examples.": ".",
    "for gemini 3, best results at default 1.0. lower values may impact reasoning": "ב-Gemini 3 מומלץ להשאיר את ברירת המחדל 1.0. ערכים נמוכים עלולים לפגוע בחשיבה.",
    "for learners": "ללומדים",
    "for tinkerers": "לחובבי ניסויים",
    "for unlimited or custom tiers with higher limits, submit a request. learn more in": "לרמות מותאמות או ללא הגבלה יש להגיש בקשה. מידע נוסף ב",
    "for your billing account.": "עבור חשבון החיוב שלך.",
    "for “": "של ״",
    "force push to": "דחיפה בכוח אל",
    "formulas": "נוסחאות",
    "found": "נמצא",
    "fps (frames per second)": "פריימים לשנייה (FPS)",
    "fps must be a positive number with max value 24.": "הערך צריך להיות מספר חיובי, עד 24.",
    "frame interpolation only supports 8s duration": "השלמת פריימים נתמכת רק במשך של 8 שניות",
    "frame rate of the generated video is currently limited to 24fps on": "קצב הפריימים מוגבל כרגע ל-24 לשנייה במודל",
    "frame rate of the generated video": "קצב הפריימים של הסרטון שנוצר",
    "frame rate of the videos": "קצב הפריימים של הסרטונים",
    "frame rate": "קצב פריימים",
    "framework": "תשתית",
    "frameworks": "מסגרות פיתוח",
    "free api key and quickstart code": "מפתח API בחינם וקוד להתחלה מהירה",
    "free option": "אפשרות חינמית",
    "free requests": "בקשות ללא תשלום",
    "free session ended (time limit reached).": "הפעילות החינמית הסתיימה (הזמן נגמר).",
    "free session time limit reached. add a paid api key for longer sessions": "הסתיימה מגבלת הזמן ללא תשלום. לשיחות ארוכות יותר יש להוסיף מפתח API בתשלום.",
    "free tier (sheddable)": "רמה חינמית (SHEDDABLE)",
    "free tier unavailable": "הרמה החינמית אינה זמינה",
    "free tier": "הרמה החינמית",
    "free trial": "תקופת ניסיון",
    "free": "ללא תשלום",
    "freeform prompt": "הנחיה חופשית",
    "french": "צרפתית",
    "frequency": "תדירות",
    "fri": "ו׳",
    "friday": "יום שישי",
    "friendly": "ידידותי",
    "from (start page)": "מעמוד",
    "from (start time)": "מזמן",
    "from a prompt to a live app": "מהנחיה ליישום פעיל",
    "from": "החל מ",
    "frontier models are available on a paid google ai plan, or with a gemini api key.": "המודלים המתקדמים זמינים בתוכנית Google AI בתשלום או עם מפתח Gemini API.",
    "frontier models in ai studio": "המודלים המתקדמים ב-AI Studio",
    "full access": "גישה מלאה",
    "full outage": "תקלה מלאה",
    "full screen": "מסך מלא",
    "full-duplex (gemini live duplex 1)": "שיחה דו־כיוונית (Gemini Live Duplex 1)",
    "fullscreen": "מסך מלא",
    "function call has been cancelled": "קריאת הפונקציה בוטלה",
    "function call": "קריאה לפונקציה",
    "function calling": "קריאה לפונקציות",
    "function declaration editor mode": "מצב עורך הצהרות הפונקציה",
    "function declaration json": "JSON של הצהרת הפונקציה",
    "function declarations": "הצהרות פונקציה",
    "function description": "תיאור הפונקציה",
    "function name is required": "נדרש שם לפונקציה",
    "function name must start with a letter or underscore and contain only letters, numbers, underscores, or hyphens.": "שם הפונקציה חייב להתחיל באות לועזית או בקו תחתון, ולכלול רק אותיות לועזיות, ספרות, קווים תחתונים ומקפים.",
    "function name": "שם הפונקציה",
    "function response": "תשובת הפונקציה",
    "further resources": "מקורות נוספים",
    "gallery categories": "קטגוריות הגלריה",
    "gallery": "גלריה",
    "gcp credits error": "שגיאה בקרדיטים של GCP",
    "gcs bucket — mounting path": "קטגוריית GCS — נתיב הטעינה",
    "gcs bucket": "קטגוריית GCS",
    "gemini api (default)": "Gemini API (ברירת מחדל)",
    "gemini api additional terms of service": "תנאי השימוש הנוספים של Gemini API",
    "gemini api additional terms": "התנאים הנוספים של Gemini API",
    "gemini api cli (opens in a new tab)": "‏Gemini API CLI (נפתח בכרטיסייה חדשה)",
    "gemini api key is not shared; others must provide their own": "מפתח Gemini API אינו משותף; אחרים צריכים להביא מפתח משלהם",
    "gemini api key · pay as you go": "מפתח Gemini API · תשלום לפי שימוש",
    "gemini api key:": "מפתח Gemini API:",
    "gemini api log settings": "הגדרות יומן Gemini API",
    "gemini api logs will appear here": "היומנים של Gemini API יופיעו כאן",
    "gemini api logs": "יומני Gemini API",
    "gemini api only": "Gemini API בלבד",
    "gemini api usage only": "שימוש ב-Gemini API בלבד",
    "gemini api usage": "שימוש ב-Gemini API",
    "gemini app": "יישום Gemini",
    "gemini automatically generates a response for each function call.": "Gemini יוצר אוטומטית תשובה לכל קריאה לפונקציה.",
    "gemini live and antigravity agent": "‏Gemini Live וסוכן Antigravity",
    "gemini rewrote a few parts of the codebase to ensure compatibility with google ai studio. you can sync back to the same github repo, or to a new one.": "Gemini כתב מחדש כמה חלקים בקוד כדי להתאימו ל-Google AI Studio. אפשר לסנכרן חזרה לאותו מאגר GitHub או למאגר חדש.",
    "gemini rewrote significant parts of the codebase to ensure compatibility with google ai studio.": "Gemini כתב מחדש חלקים ניכרים מהקוד כדי להתאימו ל-Google AI Studio.",
    "gemini speech generation": "יצירת דיבור עם Gemini",
    "gemma models": "מודלי Gemma",
    "genai sdks": "ערכות פיתוח GenAI",
    "general access": "גישה כללית",
    "general information": "מידע כללי",
    "generate a confusion matrix in python": "יצירת מטריצת בלבול ב-Python",
    "generate a story with images": "יצירת סיפור עם תמונות",
    "generate app content using gemini": "יצירת תוכן ביישום בעזרת Gemini",
    "generate content and develop new design ideas powered by advanced image generation and editing capabilities.": "יצירת תוכן ופיתוח רעיונות עיצוב בעזרת יכולות מתקדמות ליצירה ולעריכה של תמונות.",
    "generate full-length songs with": "יצירת שירים באורך מלא עם",
    "generate image": "יצירת תמונה",
    "generate images with": "יצירת תמונות עם",
    "generate logo and swag ideas for a brand": "רעיונות ללוגו ולמוצרי קידום של מותג",
    "generate new image": "יצירת תמונה חדשה",
    "generate structured outputs": "יצירת פלט מובנה",
    "generate two apps from your prompt and pick the one you prefer.": "יצירת שני יישומים מההנחיה ובחירת המועדף.",
    "generate two responses to your next prompt and pick the one you prefer.": "יצירת שתי תשובות להנחיה הבאה ובחירת המועדפת.",
    "generate videos with veo models, our state of the art video generation models": "יצירת סרטונים עם Veo, המודלים המתקדמים שלנו ליצירת וידאו.",
    "generate": "יצירה",
    "generated by gemini.": "נוצר על ידי Gemini.",
    "generated code": "הקוד שנוצר",
    "generated deployment code": "קוד הפריסה שנוצר",
    "generated image": "נוצרה תמונה",
    "generated music": "נוצרה מנגינה",
    "generated song -": "שיר שנוצר -",
    "generated speech": "נוצר דיבור",
    "generated video": "נוצר סרטון",
    "generated": "נוצר",
    "generates a final transcript by removing disfluencies, fixing grammar, and applying self-corrections to your raw speech.": "תמלול סופי ונקי: בלי גמגומים, עם תיקוני דקדוק ותיקונים עצמיים של הדובר.",
    "generating app": "היישום ביצירה",
    "generating code...": "הקוד ביצירה…",
    "generating image": "התמונה ביצירה",
    "generating music": "המנגינה ביצירה",
    "generating response": "התשובה ביצירה…",
    "generating speech": "הדיבור ביצירה",
    "generating suggestions": "ההצעות נוצרות",
    "generating video": "הסרטון ביצירה",
    "generating...": "ביצירה…",
    "generation cancelled": "היצירה בוטלה",
    "generation mode": "מצב היצירה",
    "generation stopped: continuation token missing from model response.": "היצירה נעצרה: תשובת המודל לא כללה אסימון המשך.",
    "geographic location": "מיקום גאוגרפי",
    "german": "גרמנית",
    "get a free api key and make your first call in minutes.": "מפתח API בחינם וקריאה ראשונה בתוך דקות.",
    "get a google ai plan": "הצטרפות לתוכנית Google AI",
    "get an api key": "קבלת מפתח API",
    "get api key": "קבלת מפתח API",
    "get code": "קבלת קוד",
    "get full access": "גישה מלאה",
    "get google ai ultra": "הצטרפות ל-Google AI Ultra",
    "get it with google ai pro or a paid api key.": "זמין עם Google AI Pro או עם מפתח API בתשלום.",
    "get it with google ai ultra or a paid api key.": "זמין עם Google AI Ultra או עם מפתח API בתשלום.",
    "get monthly free tier": "קבלת הרמה החינמית החודשית",
    "get recipe ideas based on an image of ingredients": "רעיונות למתכונים לפי תמונה של מצרכים",
    "get sdk code to chat with gemini": "קבלת קוד SDK לשיחה עם Gemini",
    "get sdk code to generate a video": "קבלת קוד ליצירת סרטון",
    "get sdk code to generate an image": "קבלת קוד ליצירת תמונה",
    "get sdk code to generate music": "קבלת קוד ליצירת מוזיקה",
    "get sdk code to generate speech": "קבלת קוד ליצירת דיבור",
    "get sdk code to interact with gemini live": "קבלת קוד לשימוש ב-Gemini Live",
    "get sdk code to invoke the agent": "קבלת קוד SDK להפעלת הסוכן",
    "get sdk code": "קבלת קוד SDK",
    "get started with the gemini api": "צעדים ראשונים עם Gemini API",
    "get started": "להתחיל",
    "get support": "קבלת תמיכה",
    "get word-level timestamp output during generation": "קבלת חותמות זמן לכל מילה",
    "github & google ai studio are currently in sync": "GitHub ו-Google AI Studio מסונכרנים",
    "github account": "חשבון GitHub",
    "github sync": "סנכרון עם GitHub",
    "give it a minimal look": "מראה מינימלי",
    "give thumbs down for output": "דירוג שלילי לפלט",
    "give thumbs down for row": "דירוג שלילי לשורה",
    "give thumbs up for output": "דירוג חיובי לפלט",
    "give thumbs up for row": "דירוג חיובי לשורה",
    "give your agent persona, instructions, and guardrails (e.g. you are a helpful assistant...)": "כאן מגדירים לסוכן אופי, הנחיות וגבולות (לדוגמה: עליך לשמש עוזר מועיל…)",
    "give your coding agent gemini api skills": "הוספת מיומנויות Gemini API לסוכן הקוד שלך",
    "gives the model a contextual starting point, so the voice enters the scene naturally.": "נותן למודל נקודת פתיחה, כך שהקול ישתלב בסצנה בטבעיות.",
    "glowing physical orange neon glass sign reading gemini 4 neon": "שלט ניאון כתום זוהר עם הכיתוב Gemini 4 Neon",
    "go back": "חזרה",
    "go further with ai studio": "עוד אפשרויות עם AI Studio",
    "go to ai studio": "מעבר ל-AI Studio",
    "go to billing": "מעבר לחיוב",
    "go to cloud console": "מעבר ל-Cloud Console",
    "go to library": "מעבר לספרייה",
    "go to next media": "מעבר לפריט הבא",
    "go to next video": "מעבר לסרטון הבא",
    "go to previous media": "מעבר לפריט הקודם",
    "go to previous video": "מעבר לסרטון הקודם",
    "go to project in google cloud console": "מעבר לפרויקט ב-Google Cloud Console",
    "go to projects": "מעבר לפרויקטים",
    "go to slide": "מעבר לשקופית",
    "go to trash": "מעבר לאשפה",
    "go to workbench": "מעבר לסדנת העבודה",
    "going forward your apps will only be accessible in ai studio, rather than also in google drive. you can delete and download your apps from ai studio at any time.": "מעתה היישומים יהיו נגישים רק ב-AI Studio, ולא גם ב-Google Drive. אפשר למחוק ולהוריד אותם מ-AI Studio בכל עת.",
    "good response": "תשובה טובה",
    "good": "טוב",
    "google account": "חשבון Google",
    "google ai models may make mistakes, so double-check outputs.": "מודלי הבינה של Google עלולים לטעות, ולכן כדאי לבדוק את התשובות.",
    "google ai plan benefits in ai studio depend on your subscription's billing country and account eligibility.": "הטבות תוכנית Google AI ב-AI Studio תלויות במדינת החיוב של המינוי ובזכאות החשבון.",
    "google ai plan": "תוכנית Google AI",
    "google ai studio and the gemini api enable developers to build with the latest google ai models like gemini, veo, lyria, and more.": "‏Google AI Studio ו-Gemini API מאפשרים למפתחים לבנות עם מודלי הבינה החדשים של Google, כגון Gemini,‏ Veo,‏ Lyria ועוד.",
    "google ai studio and the gemini api status": "מצב השירותים Google AI Studio ו-Gemini API",
    "google ai studio app has no difference with the original repository. you can link the repository without pushing changes.": "אין הבדל בין היישום ב-Google AI Studio למאגר המקורי. אפשר לקשר את המאגר בלי לדחוף שינויים.",
    "google ai studio does not show all your cloud projects. to import them, search by name or project id.": "‏Google AI Studio אינו מציג את כל פרויקטי Cloud שלך. כדי לייבא פרויקט יש לחפש לפי שם או מזהה.",
    "google ai studio github app": "יישום GitHub של Google AI Studio",
    "google ai studio is where you explore every google deepmind model, turn a prompt into a working app, and get the key and code to put it in production.": "ב-Google AI Studio אפשר להכיר את כל המודלים של Google DeepMind, להפוך הנחיה ליישום עובד, ולקבל את המפתח ואת הקוד שדרושים להשקה.",
    "google ai studio large logo": "הלוגו של Google AI Studio",
    "google ai studio logo": "הלוגו של Google AI Studio",
    "google ai studio supports": "‏Google AI Studio תומך ביישומי",
    "google ai studio uses cookies from google to deliver and enhance the quality of its services and to analyze traffic.": "Google AI Studio משתמש בקובצי Cookie של Google כדי לספק את השירותים, לשפר את איכותם ולנתח את התנועה באתר.",
    "google calendar": "יומן Google",
    "google cloud project": "פרויקט Google Cloud",
    "google cloud terms of service": "תנאי השימוש של Google Cloud",
    "google developer program terms of service": "תנאי השימוש של Google Developer Program",
    "google doc": "מסמך Google Docs",
    "google internal only": "פנימי ל-Google בלבד",
    "google maps platform services are a supported connected service of": "שירותי Google Maps Platform הם שירות מקושר נתמך של",
    "google maps": "מפות Google",
    "google search suggestions": "הצעות חיפוש של Google",
    "google search": "חיפוש Google",
    "google sheet": "גיליון Google Sheets",
    "google support replied on case #": "התמיכה של Google השיבה בפנייה מס׳",
    "google support shared an update on case #": "התמיכה של Google עדכנה בפנייה מס׳",
    "google tools": "כלים של Google",
    "googler tools": "כלים לעובדי Google",
    "googler-only internal debug": "ניפוי באגים פנימי של Google",
    "got it": "הבנתי",
    "graphic designer portfolio": "תיק עבודות לעיצוב גרפי",
    "gravelly": "מחוספס",
    "great ui & design": "ממשק ועיצוב מצוינים",
    "green channel": "ערוץ ירוק",
    "groove": "חריץ",
    "ground answers in live google search": "ביסוס התשובות על חיפוש Google בזמן אמת",
    "ground answers with image results": "ביסוס התשובות על תוצאות תמונה",
    "ground answers with visual search": "ביסוס התשובות על חיפוש חזותי",
    "ground responses with google search": "ביסוס התשובות על חיפוש Google.",
    "ground responses with live google search results.": "ביסוס התשובות על תוצאות חיפוש עדכניות של Google.",
    "grounding sources": "מקורות הביסוס",
    "grounding with google lens": "ביסוס על Google Lens",
    "grounding with google maps": "ביסוס על מפות Google",
    "grounding with google search": "ביסוס על חיפוש Google",
    "grounding": "ביסוס",
    "group by": "קיבוץ לפי",
    "guide": "מדריך",
    "guided tour": "סיור מודרך",
    "guides": "מדריכים",
    "harassment": "הטרדה",
    "harmful or offensive": "מזיק או פוגעני",
    "has an active builder pass. to set up billing, select or create a separate project.": "כולל Builder Pass פעיל. כדי להגדיר חיוב יש לבחור או ליצור פרויקט נפרד.",
    "has system instruction": "כולל הנחיית מערכת",
    "hate speech": "דברי שנאה",
    "hate": "שנאה",
    "header name": "שם הכותרת",
    "header-name": "שם-הכותרת",
    "hebrew": "עברית",
    "height": "גובה",
    "help improve gemini": "לעזור לשפר את Gemini",
    "help me design my dream garden": "עזרה בתכנון גינת החלומות שלי",
    "help us improve gemini in ai studio build.": "עזרה בשיפור Gemini ב-AI Studio Build.",
    "help us improve": "לעזור לנו להשתפר",
    "helpful?": "האם זה עזר?",
    "here are some ideas to try": "כמה רעיונות להתנסות",
    "here's a plan to build your app": "זו התוכנית לבניית היישום שלך",
    "hex color value": "ערך צבע Hex",
    "hex": "קוד צבע",
    "hey there! i'm here as your ai partner for research, knowledge tasks, and workflow automation.": "שלום! אפשר להיעזר בי במחקר, במשימות ידע ובאוטומציה של עבודה.",
    "hidden fields (": "שדות מוסתרים (",
    "hide advanced": "הסתרת ההגדרות המתקדמות",
    "hide api key(s)": "הסתרת מפתחות ה-API",
    "hide code": "הסתרת הקוד",
    "hide file explorer": "הסתרת סייר הקבצים",
    "hide files": "הסתרת הקבצים",
    "hide game": "הסתרת המשחק",
    "hide initial prompt": "הסתרת ההנחיה הראשונית",
    "hide on-screen keys": "הסתרת המקשים שעל המסך",
    "hide preview from main stage": "הסתרת התצוגה מהאזור הראשי",
    "hide prior conversation": "הסתרת השיחה הקודמת",
    "hide the value": "הסתרת הערך",
    "hide threshold line": "הסתרת קו הסף",
    "hide": "הסתרה",
    "high (recommended)": "גבוהה (מומלצת)",
    "high pitch": "גובה צליל גבוה",
    "high quality image generation": "יצירת תמונות באיכות גבוהה",
    "high": "גבוהה",
    "high-fidelity video generation": "יצירת סרטונים באיכות גבוהה",
    "high-quality image generation": "יצירת תמונות באיכות גבוהה",
    "higher pitch": "גובה צליל גבוה יותר",
    "higher plan limits": "מגבלות גבוהות יותר בתוכנית",
    "higher rate limits": "מגבלות קצב גבוהות יותר",
    "higher resolutions may provide better understanding but use more tokens": "רזולוציה גבוהה עשויה לשפר את ההבנה, אך צורכת יותר אסימונים.",
    "highest plan limits": "המגבלות הגבוהות ביותר בתוכנית",
    "highlight any text to leave a comment": "כדי להשאיר הערה יש לסמן טקסט",
    "hindi": "הינדית",
    "history toggle": "הכללת ההיסטוריה",
    "history": "היסטוריה",
    "hold to talk (v)": "החזקה לדיבור (V)",
    "hold to talk": "לחיצה ממושכת כדי לדבר",
    "hold v to talk": "החזקת V לדיבור",
    "home": "בית",
    "hooks": "נקודות חיבור (Hooks)",
    "how api keys are handled when sharing.": "איך מטפלים במפתחות API בעת שיתוף.",
    "how are secrets handled when sharing?": "איך מטפלים בסודות בעת שיתוף?",
    "how developers build with gemini api": "איך מפתחים בונים עם Gemini API",
    "how it works": "איך זה עובד",
    "how neural networks learn": "איך רשתות נוירונים לומדות",
    "how should we update this plan?": "איך לעדכן את התוכנית?",
    "how to build a website from a template": "איך בונים אתר מתבנית",
    "how to build an ai app or website from a starter template": "איך בונים יישום או אתר מתבנית",
    "how to enable oauth manually": "איך מפעילים OAuth ידנית",
    "how to resolve": "איך פותרים",
    "http headers are not allowed on overlapping domains": "אי אפשר להשתמש בכותרות HTTP בדומיינים חופפים",
    "http headers aren't saved with your prompt. to stay authenticated across sessions, use a project credential instead.": "כותרות HTTP אינן נשמרות עם ההנחיה. כדי להישאר מאומתים בין שיחות, עדיף להשתמש בפרטי גישה של הפרויקט.",
    "http headers aren't saved with your prompt. you'll need to add them again after you reopen it.": "כותרות HTTP אינן נשמרות עם ההנחיה. אחרי פתיחה מחדש יהיה צורך להוסיף אותן שוב.",
    "human eval": "הערכה אנושית",
    "i accept, continue": "אישור והמשך",
    "i have added the proposed skills.": "המיומנויות המוצעות נוספו.",
    "i have applied the proposed system instructions.": "הנחיות המערכת המוצעות הוחלו.",
    "i have applied the skill updates.": "עדכוני המיומנויות הוחלו.",
    "i have created the scheduled trigger.": "הטריגר המתוזמן נוצר.",
    "i understand this disables storage for future requests": "ברור לי שהאחסון יכבה בבקשות הבאות",
    "i understand this may break existing services using this key.": "ברור לי שהפעולה עלולה לשבש שירותים קיימים שמשתמשים במפתח.",
    "i'd like to receive emails for model updates, offers, useful tips, invitations to participate in research studies, and news about google ai.": "ברצוני לקבל בדואר אלקטרוני עדכונים על מודלים, הטבות, טיפים, הזמנות למחקרים וחדשות על Google AI.",
    "i'm feeling lucky": "הפתעה",
    "icon": "סמל",
    "id must contain only letters, numbers, hyphens, and underscores": "המזהה יכול לכלול רק אותיות לועזיות, ספרות, מקפים וקווים תחתונים",
    "id:": "מזהה:",
    "identified": "אותרה",
    "identify and care for your plants": "זיהוי צמחים וטיפול בהם",
    "identify elements in a hurricane chart": "זיהוי פרטים במפת סופה",
    "identify speaker labels for audio segments during generation": "סימון הדובר בכל קטע שמע",
    "identity & model": "זהות ומודל",
    "identity": "זהות",
    "if omitted, the agent defaults to the base agent's default model.": "אם לא נבחר מודל, הסוכן ישתמש במודל ברירת המחדל של סוכן הבסיס.",
    "if provided, this instruction is sent as the user message when the trigger fires. if empty, the agent runs using only its system instruction.": "אם נכתבה הנחיה, היא נשלחת כהודעת המשתמש כשהטריגר פועל. אם השדה ריק, הסוכן פועל לפי הנחיית המערכת בלבד.",
    "if shared with google, your feedback is subject to the": "אם המשוב משותף עם Google, הוא כפוף ל",
    "if subsequent columns are omitted, activating a column header will reveal all subsequent columns up to the next revealed column.": "אם העמודות הבאות מוסתרות, הפעלת כותרת העמודה תציג את כל העמודות עד לעמודה הגלויה הבאה.",
    "if subsequent rows are omitted, activating a row header will reveal all subsequent rows up to the next revealed row.": "אם השורות הבאות מוסתרות, הפעלת כותרת השורה תציג את כל השורות עד לשורה הגלויה הבאה.",
    "if you continue, your remaining credits will be refunded. this action cannot be undone.": "אם ממשיכים, יתרת הקרדיטים תוחזר לך. אי אפשר לבטל את הפעולה.",
    "if you're using oauth other than google sign-in, you'll need to add all app urls below to your provider's allowlist to enable secure redirects.": "אם OAuth אינו מבוסס על כניסה עם Google, יש להוסיף את כל כתובות היישום שלמטה לרשימת ההיתר של הספק, כדי לאפשר הפניות מאובטחות.",
    "image attachment": "תמונה מצורפת",
    "image combination": "שילוב תמונות",
    "image does not exist or you do not have permission to access it.": "התמונה אינה קיימת או שאין הרשאה לגשת אליה.",
    "image editing": "עריכת תמונה",
    "image failed to load": "טעינת התמונה נכשלה",
    "image file": "קובץ תמונה",
    "image generation in progress. please wait.": "התמונה נוצרת. נא להמתין.",
    "image generation prompt": "הנחיה ליצירת תמונה",
    "image generation": "יצירת תמונות",
    "image safety check failed": "בדיקת הבטיחות של התמונה נכשלה",
    "image safety check failed. please try again": "בדיקת הבטיחות של התמונה נכשלה. אפשר לנסות שוב.",
    "image search": "חיפוש תמונות",
    "image to a json structured recipe": "מתמונה למתכון במבנה JSON",
    "image": "תמונה",
    "imagen prompt": "הנחיית Imagen",
    "images & text": "תמונות וטקסט",
    "images cannot exceed 20mb in total": "סך התמונות אינו יכול לחרוג מ-20MB.",
    "images only": "תמונות בלבד",
    "images saved to your google drive": "התמונות נשמרו ב-Google Drive.",
    "images": "תמונות",
    "immediate access": "גישה מיידית",
    "immediately revoke": "תבטל מיידית",
    "implementation plan": "תוכנית ביצוע",
    "import a figma design": "ייבוא עיצוב מ-Figma",
    "import a github repository as an app": "ייבוא מאגר GitHub כיישום",
    "import a github repository": "ייבוא מאגר GitHub",
    "import code from github": "ייבוא קוד מ-GitHub",
    "import design": "ייבוא עיצוב",
    "import designs from figma": "ייבוא עיצובים מ-Figma",
    "import from a url": "ייבוא מכתובת URL",
    "import from figma": "ייבוא מ-Figma",
    "import from github": "ייבוא מ-GitHub",
    "import project": "ייבוא פרויקט",
    "import projects": "ייבוא פרויקטים",
    "import": "ייבוא",
    "imported": "יובא",
    "importing app...": "היישום מיובא…",
    "in ai studio": "ב-AI Studio",
    "in gemini, flow, and gemini notebook": "ב-Gemini, ב-Flow וב-Gemini Notebook",
    "in progress": "בביצוע",
    "in the api to opt-in per request.": "ב-API ולהפעיל שמירה בבקשה מסוימת.",
    "in the api to opt-out per request.": "ב-API ולבטל את השמירה בבקשה מסוימת.",
    "inappropriate or harmful content": "תוכן לא הולם או מזיק",
    "include active api key": "כולל מפתח ה-API הפעיל",
    "include chat history": "כולל היסטוריית השיחה",
    "include history": "כולל ההיסטוריה",
    "include prompt history in generated code": "הכללת היסטוריית ההנחיות בקוד שנוצר",
    "include your gemini chat history": "כולל היסטוריית השיחה עם Gemini",
    "included with your google ai plan.": "כלול בתוכנית Google AI שלך.",
    "incompatible code base": "בסיס קוד לא תואם",
    "incomplete changes": "שינויים חלקיים",
    "incomplete": "לא הושלם",
    "incorrect function": "פונקציה שגויה",
    "indian": "הודי",
    "individual customer availability may vary depending on billing status and surface used: free tier, billed tier, as well as the chosen model and api features in use.": "הזמינות עשויה להשתנות בין לקוחות לפי מצב החיוב והמוצר שבשימוש: רמה חינמית או בתשלום, המודל שנבחר ויכולות ה-API שבשימוש.",
    "info on publishing": "מידע על פרסום",
    "info on sharing": "מידע על שיתוף",
    "information": "מידע",
    "informative": "מסביר",
    "initial prompt": "הנחיה ראשונית",
    "initialization timed out. please try again.": "זמן ההפעלה פג. אפשר לנסות שוב.",
    "inject prompt": "הוספת ההנחיה",
    "inject": "הוספה",
    "inline file deleted": "הקובץ נמחק",
    "inline file moved to environment": "הקובץ הועבר לסביבה",
    "inline file — mounting path": "קובץ מוטמע — נתיב הטעינה",
    "inline file": "קובץ מוטמע",
    "inline files saved": "הקבצים נשמרו",
    "inline files": "קבצים מוטמעים",
    "inline key": "הטמעת המפתח בקוד",
    "inline media": "מדיה מוטמעת",
    "inline": "מוטמע",
    "input token cost:": "עלות אסימוני הקלט:",
    "input tokens per model": "אסימוני קלט לפי מודל",
    "input tokens:": "אסימוני קלט:",
    "input transcript": "תמלול הקלט",
    "input": "קלט",
    "input: $": "קלט: $",
    "insert assets such as images, folders, files, or audio": "הוספת תמונות, תיקיות, קבצים או שמע",
    "insert audio file only": "אפשר להוסיף קובץ שמע בלבד",
    "insert example": "הוספת דוגמה",
    "insert files (text, images, audio, video) into your prompt.": "הוספת קבצים (טקסט, תמונות, שמע, וידאו) להנחיה.",
    "insert images or files": "הוספת תמונות או קבצים",
    "insert media": "הוספת מדיה",
    "insert": "הוספה",
    "insertion strategy": "אופן ההוספה",
    "inset": "שקוע",
    "inspect your database": "עיון במסד הנתונים",
    "inspected file": "הקובץ נבדק",
    "inspecting file": "הקובץ בבדיקה",
    "install command copied": "פקודת ההתקנה הועתקה",
    "install command": "פקודת התקנה",
    "install dependencies": "התקנת תלויות",
    "install github app": "התקנת יישום GitHub",
    "install package": "התקנת חבילה",
    "install the desktop app": "התקנת היישום למחשב",
    "install this app to your device or try again in a few moments": "אפשר להתקין את היישום במכשיר, או לנסות שוב בעוד כמה רגעים",
    "install to your device": "התקנה במכשיר",
    "install": "התקנה",
    "installed dependencies": "הספריות הותקנו",
    "installing": "בהתקנה",
    "instructional": "הדרכה",
    "instructions are saved in local storage.": "ההנחיות נשמרות בדפדפן זה בלבד.",
    "instructions": "הנחיות",
    "integration failed": "החיבור נכשל",
    "integrations": "שילובים",
    "intensity": "עוצמה",
    "interaction cancelled": "האינטראקציה בוטלה",
    "interaction failed": "האינטראקציה נכשלה",
    "interaction id": "מזהה האינטראקציה",
    "interaction not found": "האינטראקציה לא נמצאה",
    "interaction transcript": "תמליל האינטראקציה",
    "interaction": "אינטראקציה",
    "interactions api (recommended)": "Interactions API (מומלץ)",
    "interactions api logs are stored by default (store=true) to enable state management features and background execution. disabling storage here will override this behavior for all future requests.": "יומני Interactions API נשמרים כברירת מחדל (store=true) כדי לאפשר ניהול מצב והרצה ברקע. כיבוי האחסון כאן ישנה זאת בכל הבקשות הבאות.",
    "interactions api logs are stored by default (store=true) to enable state management features and background execution.": "יומני Interactions API נשמרים כברירת מחדל (store=true) כדי לאפשר ניהול מצב והרצה ברקע.",
    "interactions will appear here when this agent processes requests via the api.": "כשהסוכן יטפל בבקשות דרך ה-API, האינטראקציות יופיעו כאן.",
    "interactions": "אינטראקציות",
    "interactive card stack preview": "תצוגה מקדימה של ערימת כרטיסים אינטראקטיבית",
    "interactive data dashboard": "לוח נתונים אינטראקטיבי",
    "interactive mood dj": "תקליטן אינטראקטיבי",
    "interactive video": "סרטון אינטראקטיבי",
    "interior architect portfolio template": "תבנית: תיק עבודות לאדריכלות פנים",
    "interior architect portfolio": "תיק עבודות לאדריכלות פנים",
    "internal error": "שגיאה פנימית",
    "internal search": "חיפוש פנימי",
    "internal": "פנימי",
    "internal: googlers with the link can view": "פנימי: צפייה לעובדי Google שיש להם קישור",
    "interval": "מרווח",
    "interview practice coach": "מאמן לראיונות עבודה",
    "intimate": "קרוב",
    "intro": "פתיחה",
    "investigate error": "בירור השגיאה",
    "invite people to your app": "הזמנת אנשים ליישום",
    "invite people": "הזמנת אנשים",
    "is installed and configured to grant access to it.": "מותקן ומוגדר כך שתהיה לו גישה למאגר.",
    "issue report feedback": "משוב לדיווח על בעיה",
    "issue report": "דיווח על בעיה",
    "it's live in a default google cloud project we set up for you": "הוא פעיל בפרויקט Google Cloud שהוגדר עבורך כברירת מחדל",
    "it's live in your google cloud project": "הוא פעיל בפרויקט Google Cloud שלך",
    "italian": "איטלקית",
    "italic": "נטוי",
    "items per page selection": "בחירת מספר הפריטים בעמוד",
    "items per page:": "פריטים בעמוד:",
    "japanese": "יפנית",
    "json structure for prices": "מבנה JSON למחירים",
    "jump (space)": "קפיצה (רווח)",
    "jump to latest interaction": "מעבר לאינטראקציה האחרונה",
    "jump to latest turn": "מעבר להודעה האחרונה",
    "jump to latest": "מעבר לאחרון",
    "jump to": "מעבר אל:",
    "just now": "ממש עכשיו",
    "justify": "יישור לשני הצדדים",
    "keep all google ai pro benefits": "כל ההטבות של Google AI Pro נשמרות",
    "keep all google ai ultra benefits": "כל ההטבות של Google AI Ultra נשמרות",
    "keep monthly usage predictable": "שמירה על הוצאה חודשית צפויה",
    "key binding": "קיצור מקש",
    "key bindings": "מקשי קיצור",
    "key successfully updated": "המפתח עודכן בהצלחה",
    "key": "מפתח",
    "keyboard shortcuts": "קיצורי מקלדת",
    "keys": "מפתחות",
    "knowledge cutoff:": "הידע מעודכן עד:",
    "korean": "קוריאנית",
    "landing pages": "דפי נחיתה",
    "language": "שפה",
    "large view": "תצוגה גדולה",
    "last 28 days": "28 הימים האחרונים",
    "last 30 days": "שלושים הימים האחרונים",
    "last 7 days": "שבעת הימים האחרונים",
    "last 90 days": "90 הימים האחרונים",
    "last hour": "השעה האחרונה",
    "last page": "העמוד האחרון",
    "last run": "ההרצה האחרונה",
    "last synced with github": "סנכרון אחרון עם GitHub",
    "last turn token usage": "שימוש באסימונים בהודעה האחרונה",
    "latest snapshot loaded": "הגיבוי האחרון נטען",
    "latest turn input": "הקלט בהודעה האחרונה:",
    "launch page with waitlist": "דף השקה עם רשימת המתנה",
    "launch!": "הפעלה!",
    "launch": "הפעלה",
    "learn as you build": "ללמוד תוך כדי בנייה",
    "learn more about account verification": "מידע נוסף על אימות חשבונות",
    "learn more about automatic caching (opens in new tab)": "מידע נוסף על שמירה אוטומטית במטמון (נפתח בכרטיסייה חדשה)",
    "learn more about google search suggestions": "מידע נוסף על הצעות החיפוש של Google",
    "learn more about how google uses cookies. opens in a new tab.": "מידע נוסף על השימוש של Google בקובצי Cookie. נפתח בלשונית חדשה.",
    "learn more about model selection (opens in new tab)": "מידע נוסף על בחירת מודל (נפתח בלשונית חדשה)",
    "learn more about project verification": "מידע נוסף על אימות פרויקטים",
    "learn more about the logs policy": "מידע נוסף על מדיניות היומנים",
    "learn more about troubleshooting device verification": "מידע על פתרון בעיות באימות המכשיר",
    "learn more at": "מידע נוסף בכתובת",
    "learn more here": "מידע נוסף כאן",
    "learn more in documentation": "מידע נוסף בתיעוד",
    "learn more": "מידע נוסף",
    "learn": "לימוד",
    "leave blank to keep existing client id": "שדה ריק ישאיר את מזהה הלקוח הקיים",
    "leave blank to keep existing domains": "שדה ריק ישאיר את הדומיינים הקיימים",
    "leave blank to keep existing scopes": "שדה ריק ישאיר את ההרשאות הקיימות",
    "leave blank to keep existing secret": "שדה ריק ישאיר את הסוד הקיים",
    "leave blank to keep existing token url": "שדה ריק ישאיר את הכתובת הקיימת",
    "leave fullscreen": "יציאה ממסך מלא",
    "leave": "יציאה",
    "left margin": "שוליים משמאל",
    "left mouse click": "לחיצה שמאלית בעכבר",
    "left padding": "ריווח פנימי משמאל",
    "left": "שמאל",
    "legacy": "מהדור הקודם",
    "legend columns": "עמודות המקרא",
    "length": "אורך",
    "less": "פחות",
    "let gemini adapt its response style to the input expression and tone": "מאפשר ל-Gemini להתאים את סגנון התשובה להבעה ולטון של הדובר",
    "let gemini generate images to enhance your report": "Gemini יוכל ליצור תמונות לשיפור הדוח",
    "let the model call your custom tools": "מאפשר למודל להפעיל כלים מותאמים אישית",
    "let the model decide how many thinking tokens to use or choose your own value": "המודל יקבע בכמה אסימוני חשיבה להשתמש, או שאפשר לבחור ערך",
    "let the model write and run python": "מאפשר למודל לכתוב ולהריץ Python",
    "let's do it": "קדימה",
    "let's go": "להתחיל",
    "lets gemini create and render interactive web applets for you": "מאפשר ל-Gemini ליצור ולהציג עבורך יישומוני אינטרנט אינטראקטיביים",
    "lets gemini create and render interactive web applets": "Gemini יוכל ליצור ולהציג יישומונים אינטראקטיביים",
    "lets gemini send audio and video when speech is not detected": "שליחת שמע ווידאו ל-Gemini גם כשלא מזוהה דיבור",
    "lets gemini use code to solve complex tasks": "מאפשר ל-Gemini להשתמש בקוד לפתרון משימות מורכבות",
    "lets you define functions that gemini can call": "מאפשר להגדיר פונקציות ש-Gemini יכול לקרוא להן",
    "libraries": "ספריות",
    "light": "בהירה",
    "like nano banana and omni": "כגון Nano Banana ו-Omni",
    "like nano banana pro and omni": "כגון Nano Banana Pro ו-Omni",
    "like nano banana pro, omni, and gemini neon": "כגון Nano Banana Pro,‏ Omni ו-Gemini Neon",
    "line height": "גובה השורה",
    "line numbers": "מספרי שורות",
    "line": "שורה",
    "link a gemini api key to pay as you go for higher rate limits and paid models.": "קישור מפתח Gemini API ותשלום לפי שימוש, למגבלות גבוהות יותר ולמודלים בתשלום.",
    "link a paid api key here.": "כאן מקשרים מפתח API בתשלום.",
    "link a paid api key to access": "לגישה יש לקשר מפתח API בתשלום",
    "link a paid api key": "קישור מפתח API בתשלום",
    "link a paid key": "קישור מפתח בתשלום",
    "link an api key to continue your flow": "כדי להמשיך יש לקשר מפתח API",
    "link an api key to continue": "כדי להמשיך יש לקשר מפתח API",
    "link an api key to go further": "קישור מפתח API לעוד אפשרויות",
    "link an api key to unlock higher limits.": "קישור מפתח API יגדיל את המגבלות.",
    "link an api key to unlock": "קישור מפתח API לפתיחת הגישה",
    "link an api key": "קישור מפתח API",
    "link api key and options": "קישור מפתח API ואפשרויות",
    "link api key": "קישור מפתח API",
    "link copied to clipboard": "הקישור הועתק ללוח",
    "link repository": "קישור מאגר",
    "link to app": "קישור ליישום",
    "link to figma frame": "קישור למסגרת ב-Figma",
    "link to infographic": "מקישור לאינפוגרפיקה",
    "link your api key": "קישור מפתח ה-API",
    "linking repository and pushing changes": "קישור המאגר ודחיפת השינויים",
    "linking repository": "קישור המאגר",
    "list directory": "הצגת תיקייה",
    "list files": "הצגת קבצים",
    "listening (ignoring noise)": "בהאזנה (מתעלם מרעש)",
    "listening (waiting for input)": "בהאזנה (ממתין לקלט)",
    "listening": "בהאזנה",
    "live transcription": "תמלול חי",
    "live translation": "תרגום חי",
    "live voice": "קול חי",
    "live": "שידור חי",
    "load earlier interactions": "טעינת אינטראקציות קודמות",
    "load latest snapshot": "טעינת הגיבוי האחרון",
    "load more voices": "טעינת קולות נוספים",
    "load more": "טעינת פריטים נוספים",
    "loading app preview": "התצוגה המקדימה של היישום בטעינה",
    "loading apps": "היישומים בטעינה",
    "loading billing setup": "הגדרת החיוב בטעינה",
    "loading chat messages": "הודעות השיחה בטעינה",
    "loading code...": "הקוד בטעינה…",
    "loading conversation...": "השיחה בטעינה…",
    "loading conversations": "השיחות בטעינה…",
    "loading credentials...": "פרטי הגישה בטעינה…",
    "loading editor...": "העורך בטעינה…",
    "loading file content...": "תוכן הקובץ בטעינה…",
    "loading file contents": "תוכן הקובץ בטעינה…",
    "loading file differences": "טעינת ההבדלים בקבצים",
    "loading file": "הקובץ בטעינה…",
    "loading fonts": "הגופנים בטעינה",
    "loading gallery apps": "יישומי הגלריה בטעינה",
    "loading google maps": "מפות Google בטעינה",
    "loading instruction details...": "פרטי ההנחיה בטעינה…",
    "loading interactions...": "האינטראקציות בטעינה…",
    "loading live preview": "טעינת התצוגה החיה",
    "loading more...": "טוען עוד…",
    "loading options": "האפשרויות בטעינה",
    "loading preview": "טעינת התצוגה המקדימה",
    "loading prior conversation...": "השיחה הקודמת בטעינה…",
    "loading publication state": "מצב הפרסום בטעינה",
    "loading publication state...": "מצב הפרסום בטעינה…",
    "loading repositories": "המאגרים בטעינה",
    "loading secrets": "הסודות בטעינה",
    "loading showcase apps": "יישומים לדוגמה בטעינה",
    "loading spinner": "בטעינה",
    "loading versions": "הגרסאות בטעינה",
    "loading your app": "היישום בטעינה",
    "loading your apps.": "היישומים שלך בטעינה.",
    "loading your conversations.": "השיחות שלך בטעינה.",
    "loading your gemini api key...": "מפתח Gemini API שלך בטעינה…",
    "loading your google cloud projects...": "פרויקטי Google Cloud שלך בטעינה…",
    "loading...": "בטעינה…",
    "location results from google maps": "תוצאות מיקום ממפות Google",
    "location": "מיקום",
    "locked": "נעול",
    "log shared with google. thanks for helping improve gemini.": "היומן שותף עם Google. תודה על העזרה בשיפור Gemini.",
    "log": "יומן",
    "logo": "לוגו",
    "logs are automatically deleted after 55 days (default) or when the storage limit is reached, whichever comes first. you can now change the default retention timeframe in your log settings.": "היומנים נמחקים אוטומטית לאחר 55 ימים (ברירת המחדל) או כשמגיעים למגבלת האחסון, לפי המוקדם. אפשר לשנות את משך השמירה בהגדרות היומן.",
    "logs will be available for up to 55 days before they expire. to keep logs for longer, you can create a custom dataset that will be retained until you delete it.": "היומנים נשמרים עד 55 ימים. לשמירה ארוכה יותר אפשר ליצור מערך נתונים, שיישמר עד למחיקתו.",
    "logs": "יומנים",
    "long context": "הקשר ארוך",
    "long decode": "פלט ארוך",
    "look around": "מבט סביב",
    "look back at everything you built, shipped, and explored in google ai studio in 2026. sign in to open your interactive 3d builder passport.": "מבט לאחור על כל מה שבנית, פרסמת וגילית ב-Google AI Studio בשנת 2026. כדי לפתוח את דרכון הבנייה התלת-ממדי יש להיכנס לחשבון.",
    "look down (down arrow)": "מבט למטה (חץ למטה)",
    "look left (left arrow)": "מבט שמאלה (חץ שמאלה)",
    "look right (right arrow)": "מבט ימינה (חץ ימינה)",
    "look up (up arrow)": "מבט למעלה (חץ למעלה)",
    "looked through project": "הפרויקט נסקר",
    "looking through project": "הפרויקט נסקר",
    "low (66 tokens / image)": "נמוכה (66 אסימונים לתמונה)",
    "low pitch": "גובה נמוך",
    "low": "נמוכה",
    "lower middle pitch": "גובה בינוני-נמוך",
    "lower pitch": "גובה צליל נמוך",
    "lowercase letters, numbers, and hyphens only": "רק אותיות לועזיות קטנות, ספרות ומקפים",
    "main prompt": "ההנחיה הראשית",
    "main": "ראשי",
    "make a copy": "יצירת עותק",
    "make changes with nano banana": "עריכה באמצעות Nano Banana",
    "make changes, add new features, ask for anything": "שינויים, יכולות חדשות, או כל בקשה אחרת",
    "make internal": "הפיכה לפנימי",
    "make it a coffee shop": "להפוך לבית קפה",
    "make it for a photographer": "התאמה לצילום",
    "make it my event": "האירוע שלי",
    "make it my restaurant": "המסעדה שלי",
    "make property a single value": "הפיכת המאפיין לערך יחיד",
    "make property an array": "הפיכת המאפיין למערך",
    "make public": "הפיכה לציבורי",
    "make sure you have the necessary rights to any images you upload, including images of minors. don't generate content that infringes on others' rights, including content that deceives, harasses, or harms. when using gemini, you must comply with google's": "יש לוודא שיש לך זכויות בתמונות שמועלות, ובכלל זה תמונות של קטינים. אין ליצור תוכן שפוגע בזכויות אחרים, לרבות תוכן מטעה, מטריד או מזיק. השימוש ב-Gemini כפוף ל",
    "make this an app": "הפיכה ליישום",
    "make your first api call": "הקריאה הראשונה ל-API",
    "make your first gemini api request in about a minute": "בקשה ראשונה ל-Gemini API בתוך כדקה",
    "manage api key and options": "ניהול מפתח ה-API והאפשרויות",
    "manage api key": "ניהול מפתח ה-API",
    "manage api keys and monitor resource usage in one place": "ניהול מפתחות API ומעקב אחר השימוש במקום אחד",
    "manage billing": "ניהול החיוב",
    "manage calendars": "ניהול יומנים",
    "manage contacts": "ניהול אנשי קשר",
    "manage credentials": "ניהול פרטי הגישה",
    "manage drafts and send emails.": "ניהול טיוטות ושליחת דואר.",
    "manage drafts": "ניהול טיוטות",
    "manage membership": "ניהול המינוי",
    "manage published apps": "ניהול היישומים שפורסמו",
    "manage settings": "ניהול ההגדרות",
    "manage task": "ניהול משימה",
    "manage testers": "ניהול הבודקים",
    "manage your google calendar events": "ניהול האירועים ביומן Google",
    "manage": "ניהול",
    "managed agents in gemini api": "סוכנים מנוהלים ב-Gemini API",
    "managed agents": "סוכנים מנוהלים",
    "manual edit": "עריכה ידנית",
    "manual": "ידני",
    "map grounding": "ביסוס על מפות",
    "maps & travel": "מפות וטיולים",
    "maps demo project terms of service": "תנאי השימוש בפרויקט ההדגמה של מפות Google",
    "maps terms of service": "תנאי השימוש של מפות Google",
    "mark property as optional": "סימון המאפיין כרשות",
    "mark property as required": "סימון המאפיין כחובה",
    "masculine": "גברי",
    "match-day arcade game": "משחק ארקייד ליום המשחק",
    "math tutor": "מורה למתמטיקה",
    "max consecutive failures (1–20)": "מספר כשלים רצופים מרבי (1–20)",
    "max consecutive failures": "מספר כשלים רצופים מרבי",
    "max context size": "גודל הקשר מרבי",
    "max failures": "מספר כשלים מרבי",
    "max tokens generated per response": "מספר האסימונים המרבי לתשובה",
    "max wall-clock duration per run": "משך זמן מרבי להרצה",
    "max": "מרבי",
    "maximum number of tokens in response": "מספר האסימונים המרבי בתשובה",
    "maximum output tokens": "מספר אסימונים מרבי בפלט",
    "maximum reasoning depth for the most complex tasks": "עומק חשיבה מרבי למשימות המורכבות ביותר",
    "may make mistakes, so double-check outputs.": "עלולים לטעות, ולכן כדאי לבדוק את התשובות.",
    "mcp servers": "שרתי MCP",
    "mcp tool": "כלי MCP",
    "media & music": "מדיה ומוזיקה",
    "media is processing": "המדיה בעיבוד…",
    "media resolution": "רזולוציית מדיה",
    "media": "מדיה",
    "medium (258 tokens / image)": "בינונית (258 אסימונים לתמונה)",
    "medium pitch": "גובה צליל בינוני",
    "medium": "בינונית",
    "medium-high pitch": "גובה בינוני-גבוה",
    "medium-low pitch": "גובה בינוני-נמוך",
    "messages": "הודעות",
    "mexican spanish": "ספרדית מקסיקנית",
    "microphone access was denied or unavailable": "הגישה למיקרופון נדחתה או אינה זמינה.",
    "microphone access was denied": "הגישה למיקרופון נדחתה.",
    "microphone input is not supported in this browser": "הדפדפן אינו תומך בקלט ממיקרופון.",
    "microphone was disconnected": "המיקרופון נותק.",
    "microphone": "מיקרופון",
    "mid-conversation system instructions": "הנחיות מערכת באמצע שיחה",
    "middle pitch": "גובה בינוני",
    "migrate app": "העברת היישום",
    "migrate your app to the new ai studio build": "העברת היישום ל-AI Studio Build החדש",
    "migrating your app": "היישום מועבר",
    "migration": "מעבר גרסה",
    "minimal": "מזערית",
    "minimap": "מפה מוקטנת",
    "minute past the hour": "הדקה בתוך השעה",
    "missed instructions": "התעלם מהנחיות",
    "mitigated": "צומצמה",
    "mixed usage": "שימוש מעורב",
    "mobile": "טלפון",
    "mode": "מצב",
    "model cannot be changed for managed agents": "אי אפשר להחליף מודל בסוכנים מנוהלים",
    "model cannot be configured while session is in progress": "אי אפשר לשנות את הגדרות המודל בזמן שיחה פעילה",
    "model capabilities": "יכולות המודל",
    "model carousel": "גלריית המודלים",
    "model category list": "רשימת קטגוריות המודלים",
    "model changed": "המודל הוחלף",
    "model is required": "חובה לבחור מודל",
    "model run stats": "נתוני ההרצה",
    "model selection": "בחירת מודל",
    "model specifications and highlights": "מפרט המודל ועיקרי היכולות",
    "model used to generate response": "המודל שיוצר את התשובה",
    "model": "מודל",
    "model, thinking effort, and framework settings": "הגדרות מודל, מאמץ חשיבה וסביבת פיתוח",
    "models to try": "מודלים להתנסות",
    "models": "מודלים",
    "modify emails": "שינוי הודעות דואר",
    "modify filters": "שינוי המסננים",
    "mon": "ב׳",
    "monday": "יום שני",
    "monthly on the 1st at midnight": "באחד בכל חודש בחצות",
    "monthly spend cap and service has been paused.": "והשירות הושהה.",
    "monthly spend cap": "תקרת הוצאה חודשית",
    "monthly spend": "הוצאה חודשית",
    "monthly subscription": "מינוי חודשי",
    "more actions": "פעולות נוספות",
    "more from google": "עוד מבית Google",
    "more information": "מידע נוסף",
    "more options": "אפשרויות נוספות",
    "more templates like this": "תבניות דומות",
    "more": "עוד",
    "most popular features": "יכולות הפופולריות ביותר",
    "most recent execution start time": "זמן תחילת ההרצה האחרונה",
    "mounting path": "נתיב הטעינה",
    "move back (s)": "אחורה (S)",
    "move block down": "הזזת הקטע למטה",
    "move block up": "הזזת הקטע למעלה",
    "move camera": "הזזת המצלמה",
    "move down": "הזזה למטה",
    "move file": "העברת הקובץ",
    "move folder": "העברת התיקייה",
    "move forward (w)": "קדימה (W)",
    "move from free tier to pay-as-you-go": "מעבר מהרמה החינמית לתשלום לפי שימוש",
    "move left (a)": "שמאלה (A)",
    "move prompt to trash": "העברת ההנחיה לאשפה",
    "move right (d)": "ימינה (D)",
    "move to environment": "העברה לסביבה",
    "move up": "הזזה למעלה",
    "move": "העברה",
    "moves to google drive trash (permanently deleted after 30 days)": "מועבר לאשפה של Google Drive (ונמחק לצמיתות לאחר 30 יום)",
    "movie scene script": "תסריט לסצנה",
    "moving to environment...": "מועבר לסביבה…",
    "multi-modal generative models": "מודלים יוצרים מרובי אמצעים",
    "multiple api keys were reported as leaked. rotate or delete them.": "כמה מפתחות API דווחו כדלפו. יש להחליף או למחוק אותם.",
    "multiple projects require your attention": "כמה פרויקטים דורשים טיפול",
    "music generation feedback": "משוב על יצירת המוזיקה",
    "music player": "נגן מוזיקה",
    "music quality is low": "איכות המוזיקה נמוכה",
    "music": "מוזיקה",
    "mute audio": "השתקה",
    "mute model audio": "השתקת קול המודל",
    "mute": "השתקה",
    "my apps": "היישומים שלי",
    "my billing account": "חשבון החיוב שלי",
    "my drive": "האחסון שלי",
    "my files": "הקבצים שלי",
    "name (optional)": "שם (לא חובה)",
    "name cannot be empty": "חובה להזין שם",
    "name cannot contain spaces": "השם אינו יכול לכלול רווחים",
    "name of the function": "שם הפונקציה",
    "name your dataset": "שם מערך הנתונים",
    "name your key": "שם המפתח",
    "name your project": "שם הפרויקט",
    "name": "שם",
    "narration": "קריינות",
    "natural": "טבעי",
    "nature": "טבע",
    "needs input": "ממתין לקלט",
    "needs your ok": "ממתין לאישורך",
    "negative prompt": "הנחיה שלילית",
    "negligible": "זניח",
    "neighborhood cafe guide": "מדריך לבתי הקפה בשכונה",
    "network & credentials": "רשת ופרטי גישה",
    "network access disabled": "הגישה לרשת כבויה",
    "network and credentials overview": "סקירת הרשת ופרטי הגישה",
    "network": "רשת",
    "neutral": "ניטרלי",
    "new app logo": "לוגו חדש ליישום",
    "new app": "יישום חדש",
    "new chat prompt": "שיחה חדשה",
    "new chat": "שיחה חדשה",
    "new conversation": "שיחה חדשה",
    "new credential": "פרטי גישה חדשים",
    "new feature": "יכולת חדשה",
    "new file in folder": "קובץ חדש בתיקייה",
    "new folder": "תיקייה חדשה",
    "new logo has not been published yet": "הלוגו החדש עדיין לא פורסם",
    "new path for the file": "הנתיב החדש של הקובץ",
    "new path": "נתיב חדש",
    "new project created!": "נוצר פרויקט חדש!",
    "new prompts create a new song. switch back to a model that can edit songs to keep editing.": "הנחיה חדשה יוצרת שיר חדש. כדי להמשיך לערוך יש לחזור למודל שתומך בעריכת שירים.",
    "new repository description": "תיאור המאגר החדש",
    "new repository name": "שם המאגר החדש",
    "new session": "פעילות חדשה",
    "new sessions available. click to refresh.": "יש פעילויות חדשות. לחיצה תרענן.",
    "new to vibe coding? read the guide": "פעם ראשונה בתכנות בשיחה? למדריך",
    "new voice": "קול חדש",
    "new world": "עולם חדש",
    "new! automatic deletion of logs": "חדש! מחיקה אוטומטית של יומנים",
    "new! gemini interactions api": "חדש! Gemini Interactions API",
    "new": "חדש",
    "newscaster": "קריין חדשות",
    "next app": "היישום הבא",
    "next apps": "היישומים הבאים",
    "next chapter in google ai studio": "הפרק הבא ב-Google AI Studio",
    "next examples": "הדוגמאות הבאות",
    "next file": "הקובץ הבא",
    "next media": "המדיה הבאה",
    "next page": "העמוד הבא",
    "next post": "הפוסט הבא",
    "next run": "ההרצה הבאה",
    "next scheduled execution": "ההרצה המתוזמנת הבאה",
    "next scheduled run": "ההרצה המתוזמנת הבאה",
    "next slide": "השקופית הבאה",
    "next suggestion": "ההצעה הבאה",
    "next tip": "העצה הבאה",
    "next": "הבא",
    "next-generation video editing and creation": "הדור הבא של עריכת סרטונים ויצירתם",
    "no access to drive": "אין גישה ל-Drive",
    "no active credit offers were found for your account.": "לא נמצאו הצעות קרדיט פעילות לחשבון שלך.",
    "no active credits": "אין קרדיטים פעילים",
    "no active google cloud credit offers available for your account.": "אין בחשבון הטבות פעילות של קרדיטים ל-Google Cloud.",
    "no agents yet": "אין עדיין סוכנים",
    "no api events yet.": "אין עדיין אירועי API.",
    "no api key is currently linked": "לא מקושר כרגע מפתח API",
    "no api key selected": "לא נבחר מפתח API",
    "no api key": "אין מפתח API",
    "no api keys in this project": "אין מפתחות API בפרויקט הזה",
    "no app found": "לא נמצא יישום",
    "no apps found": "לא נמצאו יישומים",
    "no apps match the filter": "אין יישומים שמתאימים לסינון",
    "no apps yet": "אין עדיין יישומים",
    "no apps yet. as you build and view apps, they'll appear here.": "אין עדיין יישומים. יישומים שייבנו או ייפתחו יופיעו כאן.",
    "no artifacts to show": "אין תוצרים להצגה",
    "no billing account": "אין חשבון חיוב",
    "no billing accounts found": "לא נמצאו חשבונות חיוב",
    "no billing setup": "לא הוגדר חיוב",
    "no built-in tools enabled.": "לא הופעלו כלים מובנים.",
    "no changes to clear": "אין שינויים לניקוי",
    "no changes to commit": "אין שינויים לשמירה",
    "no changes to save": "אין שינויים לשמירה",
    "no changes to submit": "אין שינויים לשליחה",
    "no changes to undo": "אין שינויים לביטול",
    "no changes": "אין שינויים",
    "no charts configured.": "לא הוגדרו תרשימים.",
    "no cloud projects available": "אין פרויקטי ענן זמינים",
    "no consecutive hyphens": "בלי מקפים רצופים",
    "no conversations found for this agent.": "לא נמצאו שיחות לסוכן הזה.",
    "no credential": "ללא פרטי גישה",
    "no credentials configured": "לא הוגדרו פרטי גישה",
    "no credentials found": "לא נמצאו פרטי גישה",
    "no credentials match the current filter criteria. try adjusting your search or filters.": "אין פרטי גישה שמתאימים לסינון הנוכחי. אפשר לשנות את החיפוש או את המסננים.",
    "no credit offers available": "אין הצעות קרדיט",
    "no credits": "אין קרדיטים",
    "no custom function declarations configured.": "לא הוגדרו הצהרות פונקציה מותאמות אישית.",
    "no custom skills uploaded yet.": "לא הועלו עדיין מיומנויות מותאמות אישית.",
    "no customization": "ללא התאמה",
    "no data available": "אין נתונים",
    "no data.": "אין נתונים.",
    "no deployed agents found": "לא נמצאו סוכנים שנפרסו",
    "no description": "אין תיאור",
    "no eligible gcp credits for the gemini api on this account. promotional credits will automatically appear here once applied.": "אין בחשבון הזה קרדיטים של GCP שאפשר לנצל ל-Gemini API. קרדיטים של מבצעים יופיעו כאן אוטומטית כשיוחלו.",
    "no emails added yet.": "לא נוספו עדיין כתובות דוא״ל.",
    "no environment files": "אין קובצי סביבה",
    "no excluded skus.": "אין מק״טים שהוחרגו.",
    "no execution history found for this trigger.": "אין היסטוריית הרצות לטריגר הזה.",
    "no files found in folder.": "לא נמצאו קבצים בתיקייה.",
    "no files yet": "אין עדיין קבצים",
    "no files": "אין קבצים",
    "no fonts found": "לא נמצאו גופנים",
    "no gemini api usage": "אין שימוש ב-Gemini API",
    "no image generated": "לא נוצרה תמונה",
    "no included skus.": "אין מק״טים כלולים.",
    "no inline files": "אין קבצים מוטמעים",
    "no instructions configured": "לא הוגדרו הנחיות",
    "no integration matches your search.": "אין שילוב שמתאים לחיפוש.",
    "no interaction turns found in this conversation.": "לא נמצאו תורות בשיחה הזו.",
    "no interactions found": "לא נמצאו אינטראקציות",
    "no interactions found.": "לא נמצאו אינטראקציות.",
    "no interactions match the selected filters.": "אין אינטראקציות שמתאימות למסננים.",
    "no issues recorded on this day": "לא נרשמו תקלות ביום זה",
    "no key selected": "לא נבחר מפתח",
    "no keys": "אין מפתחות",
    "no logs found": "לא נמצאו יומנים",
    "no matching credentials": "אין פרטי גישה מתאימים",
    "no matching documentation": "לא נמצא תיעוד מתאים",
    "no matching files": "אין קבצים מתאימים",
    "no matching interactions.": "אין אינטראקציות מתאימות.",
    "no matching projects found": "לא נמצאו פרויקטים מתאימים",
    "no matching repositories found": "לא נמצאו מאגרים מתאימים",
    "no matching results": "לא נמצאו תוצאות מתאימות",
    "no matching triggers.": "אין טריגרים מתאימים.",
    "no model matches your search in this category.": "אין בקטגוריה הזו מודל שמתאים לחיפוש.",
    "no model matches your search.": "אין מודל שמתאים לחיפוש.",
    "no model or agent matches your search in this category.": "אין בקטגוריה הזו מודל או סוכן שמתאים לחיפוש.",
    "no model or agent matches your search.": "אין מודל או סוכן שמתאים לחיפוש.",
    "no network rules": "אין כללי רשת",
    "no new activity for": "ללא פעילות חדשה במשך",
    "no options available": "אין אפשרויות זמינות",
    "no parameters defined": "לא הוגדרו פרמטרים",
    "no prior conversation turns available.": "אין הודעות קודמות בשיחה.",
    "no project and api key detected. create or import a paid tier project.": "לא נמצאו פרויקט ומפתח API. יש ליצור או לייבא פרויקט בתשלום.",
    "no projects found.": "לא נמצאו פרויקטים.",
    "no projects selected": "לא נבחרו פרויקטים",
    "no prompts match your search": "לא נמצאו הנחיות מתאימות",
    "no prompts yet": "אין עדיין הנחיות",
    "no recent activity": "אין פעילות מהזמן האחרון",
    "no recording devices available": "לא נמצאו התקני הקלטה.",
    "no repositories found": "לא נמצאו מאגרים",
    "no reserved or prohibited terms": "בלי מונחים שמורים או אסורים",
    "no results found": "לא נמצאו תוצאות.",
    "no sandbox environment": "אין סביבת ארגז חול",
    "no secrets to save": "אין סודות לשמירה",
    "no skills": "אין מיומנויות",
    "no source added yet": "לא נוסף עדיין מקור",
    "no speech detected. please try again": "לא זוהה דיבור. אפשר לנסות שוב.",
    "no system instruction configured.": "לא הוגדרה הנחיית מערכת.",
    "no tools enabled": "לא הופעלו כלים",
    "no tools found": "לא נמצאו כלים",
    "no triggers found for this agent.": "לא נמצאו טריגרים לסוכן הזה.",
    "no triggers match the selected filters.": "אין טריגרים שמתאימים למסננים.",
    "no triggers yet.": "אין עדיין טריגרים.",
    "no updates": "אין עדכונים",
    "no usage data available": "אין נתוני שימוש",
    "no usage detected": "לא זוהה שימוש",
    "no verification needed. this project doesn't need to be verified right now.": "אין צורך באימות. הפרויקט אינו דורש אימות כרגע.",
    "no version selected": "לא נבחרה גרסה",
    "no voices match your search.": "אין קולות שמתאימים לחיפוש.",
    "no": "לא",
    "no, not made to parity with mock": "לא, התוצאה אינה תואמת לעיצוב",
    "no. start from a working template, describe what you want in plain english, and gemini updates the site for you. every code file is still there to view, edit, or export whenever you want.": "לא. מתחילים מתבנית עובדת, מתארים במילים פשוטות מה רוצים, ו-Gemini מעדכן את האתר. כל קובצי הקוד זמינים תמיד לצפייה, לעריכה ולייצוא.",
    "none (this is an invalid argument)": "ללא (ארגומנט לא תקין)",
    "none (unassigned)": "ללא (לא משויך)",
    "none / custom": "ללא / מותאם אישית",
    "none": "ללא",
    "not added": "לא נוסף",
    "not all files are supported by the current model": "המודל הנוכחי אינו תומך בכל הקבצים.",
    "not applicable to gemini api": "לא חל על Gemini API",
    "not deployed": "לא נפרס",
    "not factually correct": "לא מדויק עובדתית",
    "not following instructions": "לא מילא את ההנחיות",
    "not helpful": "לא מועיל",
    "not now": "לא עכשיו",
    "not scheduled": "לא מתוזמן",
    "not sent": "לא נשלח",
    "not started": "לא התחיל",
    "not supported for this model": "לא נתמך במודל הזה",
    "not useful documentation": "תיעוד לא מועיל",
    "note": "הערה",
    "nothing here yet": "אין כאן עדיין דבר",
    "nothing to clear yet": "אין עדיין מה לנקות",
    "nothing to connect. runs in the browser.": "אין צורך בחיבורים. פועל בדפדפן.",
    "notified user": "נשלחה הודעה",
    "notifying user": "שליחת הודעה",
    "now available in google ai pro": "זמין עכשיו ב-Google AI Pro",
    "now available in google ai ultra": "זמין עכשיו ב-Google AI Ultra",
    "now using": "בשימוש עכשיו",
    "number of images to be returned": "מספר התמונות שייווצרו",
    "number of results": "מספר התוצאות",
    "number of tokens accumulated before sliding the context window": "מספר האסימונים שנצברים לפני הזזת חלון ההקשר",
    "number of tokens kept in context after sliding the context window": "מספר האסימונים שנשמרים בהקשר אחרי הזזת החלון",
    "number of top-scored tokens to consider during generation": "מספר האסימונים בעלי הציון הגבוה שיובאו בחשבון בזמן היצירה",
    "number of top-scored tokens to consider": "מספר האסימונים בעלי הציון הגבוה שיובאו בחשבון",
    "number of videos to be returned": "מספר הסרטונים שייווצרו",
    "oauth 2.0 client id (optional)": "מזהה לקוח OAuth 2.0 (לא חובה)",
    "oauth 2.0 client secret (optional)": "סוד לקוח OAuth 2.0 (לא חובה)",
    "objects": "חפצים",
    "off": "כבוי",
    "official sdks for python, javascript, go, java, and c++": "ערכות פיתוח רשמיות ל-Python‏, JavaScript‏, Go‏, Java ו-C++",
    "ok": "אישור",
    "ok, got it": "הבנתי",
    "older": "קודמים",
    "on chart": "על התרשים",
    "on days": "בימים",
    "on this page": "בעמוד זה",
    "on webhook": "בקבלת Webhook",
    "onboarding intent selection options": "בחירת מטרת השימוש",
    "one monthly price": "מחיר חודשי אחד",
    "one photo in, a 6-second clip out": "תמונה אחת הופכת לסרטון של 6 שניות",
    "only github.com repositories are supported.": "נתמכים רק מאגרים מ-github.com.",
    "only imported projects appear here. if you don't see your projects, you can import projects from google cloud on this page.": "מופיעים כאן רק פרויקטים שיובאו. פרויקט שחסר אפשר לייבא מ-Google Cloud בדף הזה.",
    "only one option is supported": "נתמכת אפשרות אחת בלבד",
    "only projects you import from google cloud will appear on this page.": "בדף הזה מופיעים רק פרויקטים שיובאו מ-Google Cloud.",
    "only uses lowercase letters, numbers or hyphens": "רק אותיות לועזיות קטנות, ספרות או מקפים",
    "only you can access this repo on github.com": "רק לך תהיה גישה למאגר ב-GitHub.com",
    "opaque": "אטום",
    "open app debug panel": "פתיחת לוח ניפוי הבאגים",
    "open artifacts": "פתיחת התוצרים",
    "open command palette": "פתיחת לוח הפקודות",
    "open file": "פתיחת הקובץ",
    "open github repository (opens in a new tab)": "פתיחת המאגר ב-GitHub (בכרטיסייה חדשה)",
    "open github repository": "פתיחת המאגר ב-GitHub",
    "open google cloud project": "פתיחת פרויקט Google Cloud",
    "open in agent workbench": "פתיחה בסדנת הסוכנים",
    "open in antigravity": "פתיחה ב-Antigravity",
    "open in app gallery": "פתיחה בגלריית היישומים",
    "open in cloud console": "פתיחה ב-Cloud Console",
    "open in colab": "פתיחה ב-Colab",
    "open in drive": "פתיחה ב-Drive",
    "open in figma": "פתיחה ב-Figma",
    "open in github": "פתיחה ב-GitHub",
    "open in google drive": "פתיחה ב-Google Drive",
    "open in kaggle": "פתיחה ב-Kaggle",
    "open in new tab": "פתיחה בכרטיסייה חדשה",
    "open in vertex ai": "פתיחה ב-Vertex AI",
    "open link to download app": "פתיחת הקישור להורדת היישום",
    "open menu": "פתיחת התפריט",
    "open navigation menu": "פתיחת תפריט הניווט",
    "open options": "פתיחת האפשרויות",
    "open plan": "פתיחת התוכנית",
    "open properties panel": "פתיחת לוח המאפיינים",
    "open published app (opens in a new tab)": "פתיחת היישום שפורסם (בכרטיסייה חדשה)",
    "open sharing settings": "פתיחת הגדרות השיתוף",
    "open the previous interaction in new window": "פתיחת האינטראקציה הקודמת בחלון חדש",
    "open tools menu": "פתיחת תפריט הכלים",
    "open tools menu, 1 tool active": "פתיחת תפריט הכלים, כלי אחד פעיל",
    "open usage policy": "פתיחת מדיניות השימוש",
    "open": "פתיחה",
    "openai compatibility": "תאימות ל-OpenAI",
    "openapi schema object": "אובייקט סכמה של OpenAPI",
    "opening ai studio": "AI Studio נפתח",
    "opening shared builder passport": "דרכון הבנייה המשותף נפתח",
    "opening your builder passport": "דרכון הבנייה שלך נפתח",
    "operator": "אופרטור",
    "opt in to receive news, offers, promotions, and updates about google ai.": "הצטרפות לקבלת חדשות, הטבות, מבצעים ועדכונים על Google AI.",
    "opt out": "ביטול ההשתתפות",
    "optimization": "ייעול",
    "optimize my app's firestore usage": "ייעול השימוש ב-Firestore ביישום",
    "optimize": "ייעול",
    "optimized for fastest response and lowest cost": "מותאם לתשובה מהירה ולעלות נמוכה",
    "optimizes for latency": "מותאם למהירות תגובה",
    "optional feedback comment": "הערה למשוב (לא חובה)",
    "optional tone and style instructions for the model": "הנחיות סגנון וטון למודל (לא חובה)",
    "optional": "לא חובה",
    "or reply directly": "או מענה ישיר",
    "or start from a prompt": "או התחלה מהנחיה",
    "or type a custom answer...": "או תשובה חופשית…",
    "org policy requires this app to be private. only users in your domain will be able to access it.": "מדיניות הארגון מחייבת שהיישום יהיה פרטי. רק משתמשים מהדומיין שלך יוכלו לגשת אליו.",
    "original": "מקור",
    "other apps": "יישומים אחרים",
    "other block reason": "נחסם מסיבה אחרת",
    "other models": "מודלים אחרים",
    "other products": "מוצרים נוספים",
    "other service usage": "שימוש בשירותים אחרים",
    "other": "אחר",
    "our agent for long-running context gathering & synthesis tasks, optimized for speed and efficiency.": "סוכן לאיסוף ולסיכום מידע לאורך זמן, מהיר ויעיל.",
    "our agentic development platform": "פלטפורמת הפיתוח מבוססת הסוכנים שלנו",
    "our latest image model. try it now": "מודל התמונות החדש שלנו. להתנסות עכשיו.",
    "our latest model. try it now": "המודל החדש שלנו. להתנסות עכשיו.",
    "our most capable reasoning model": "מודל החשיבה החזק ביותר שלנו",
    "our policies": "כללי המדיניות שלנו",
    "our sota agent for long-running context gathering & synthesis tasks, optimized for maximum search exhaustiveness and report comprehensiveness.": "הסוכן המתקדם ביותר לאיסוף ולסיכום מידע לאורך זמן, עם חיפוש ממצה ודוחות מקיפים.",
    "outbound internet access is disabled for this sandbox environment.": "הגישה לאינטרנט כבויה בארגז החול הזה.",
    "outbound internet access is disabled": "הגישה לאינטרנט כבויה",
    "outbound internet access is enabled for this sandbox environment.": "הגישה לאינטרנט פעילה בארגז החול הזה.",
    "outbound internet access is enabled": "הגישה לאינטרנט פעילה",
    "outbound network access is disabled. the sandbox cannot make any external requests.": "הגישה היוצאת לרשת מבוטלת. ארגז החול אינו יכול לשלוח בקשות החוצה.",
    "outbound network rules table": "טבלת כללי הרשת היוצאת",
    "outbound network rules": "כללי רשת יוצאת",
    "outbound network": "רשת יוצאת",
    "outbound sales and lead enrichment": "מכירות יזומות והעשרת לידים",
    "outline a slide deck": "תכנון מצגת",
    "output format that the model should generate": "תבנית הפלט שהמודל ייצור",
    "output format": "תבנית הפלט",
    "output length": "אורך הפלט",
    "output resolution": "רזולוציית הפלט",
    "output token cost:": "עלות אסימוני הפלט:",
    "output tokens per model": "אסימוני פלט לפי מודל",
    "output tokens:": "אסימוני פלט:",
    "output transcript": "תמלול הפלט",
    "output": "פלט",
    "output: $": "פלט: $",
    "outro": "סיום",
    "outset": "בולט",
    "overrides this setting.": "גוברת על ההגדרה הזו.",
    "overview": "סקירה",
    "owner": "בעלים",
    "pace": "קצב",
    "packaging secrets...": "אריזת הסודות…",
    "padding and margin": "ריווח פנימי וחיצוני",
    "page image resolution": "רזולוציית תמונות העמודים",
    "page images": "תמונות העמודים",
    "page not found": "הדף לא נמצא",
    "page range": "טווח עמודים",
    "page size": "גודל העמוד",
    "page text": "טקסט העמודים",
    "pages": "דפים",
    "paid 1": "בתשלום 1",
    "paid 2": "בתשלום 2",
    "paid 3": "בתשלום 3",
    "paid 4": "בתשלום 4",
    "paid 5": "בתשלום 5",
    "paid api key added. subsequent sessions will be longer.": "נוסף מפתח API בתשלום. הפעילויות הבאות יהיו ארוכות יותר.",
    "paid api key will be loaded by default for future sessions.": "מפתח ה-API בתשלום ייטען כברירת מחדל בפעילויות הבאות.",
    "paid api key will not be loaded by default for future sessions.": "מפתח ה-API בתשלום לא ייטען כברירת מחדל בפעילויות הבאות.",
    "paid api key": "מפתח API בתשלום",
    "paid google ai plan": "תוכנית Google AI בתשלום",
    "paid": "בתשלום",
    "paint a tiny 3d island": "אי זעיר בתלת-ממד",
    "parameters schema": "סכמת הפרמטרים",
    "parameters": "פרמטרים",
    "parisian french": "צרפתית פריזאית",
    "partial outage": "תקלה חלקית",
    "partner and library integrations": "שילוב עם שותפים וספריות",
    "parts of the demo": "חלקי ההדגמה",
    "pass": "עבר",
    "past incidents": "תקלות קודמות",
    "paste api key here": "הדבקת מפתח ה-API כאן",
    "paste api token (e.g. xoxb-...)...": "הדבקת אסימון API (לדוגמה xoxb-…)",
    "paste it into build to make your own version from scratch.": "אפשר להדביק אותה ב-Build ולבנות גרסה משלך מאפס.",
    "paste secret token (e.g. ghp_...)": "הדבקת אסימון סודי (לדוגמה: ghp_...)",
    "pasted text": "טקסט שהודבק",
    "path already in use": "הנתיב כבר בשימוש",
    "pause audio for better speech to text detection": "השהיית השמע לשיפור זיהוי הדיבור",
    "pause carousel": "השהיית הקרוסלה",
    "pause future scheduled executions": "השהיית ההרצות המתוזמנות הבאות",
    "pause or resume trigger": "השהיה או המשך של הטריגר",
    "pause trigger": "השהיית הטריגר",
    "pause video": "השהיית הסרטון",
    "pause": "השהיה",
    "paused": "מושהה",
    "pausing": "בהשהיה",
    "pay as you go": "תשלום לפי שימוש",
    "pay per request": "תשלום לפי בקשה",
    "payload filter rules": "כללי סינון תוכן",
    "payload filter": "סינון תוכן",
    "payment required": "נדרש תשלום",
    "pdf document": "מסמך PDF",
    "pdf file size cannot exceed 50mb": "גודל קובץ PDF אינו יכול לחרוג מ-50MB.",
    "peak concurrent batch requests": "שיא בקשות אצווה במקביל",
    "peak input tokens per minute (tpm)": "שיא אסימוני קלט לדקה (TPM)",
    "peak input tokens per minute": "שיא אסימוני הקלט בדקה",
    "peak requests per day (rpd)": "שיא הבקשות ביום (RPD)",
    "peak requests per day": "שיא הבקשות ביום",
    "peak requests per minute (rpm)": "שיא בקשות לדקה (RPM)",
    "peak requests per minute": "שיא הבקשות בדקה",
    "peak usage trends": "מגמות שיא השימוש",
    "people and groups with access": "אנשים וקבוצות עם גישה",
    "people who can sign in to your app": "מי שיכולים להיכנס ליישום שלך",
    "per page": "בעמוד:",
    "permission denied": "אין הרשאה",
    "permission denied. please contact your project administrator for assistance.": "אין הרשאה. יש לפנות למנהל הפרויקט.",
    "permission to show notifications is denied.": "ההרשאה להצגת התראות נדחתה.",
    "personal copy created.": "נוצר עותק אישי.",
    "photo will be added to your prompt": "התמונה תתווסף להנחיה",
    "photo": "תמונה",
    "pick a model to see it run": "בוחרים מודל ורואים אותו פועל",
    "pick a result to continue": "להמשך יש לבחור תוצאה",
    "pick a service, day, and time slot": "בחירת שירות, יום ושעה",
    "pick a template": "בוחרים תבנית",
    "pick a working website or app, customize it with gemini, and publish it live to a .ai.studio link.": "בוחרים אתר או יישום עובד, מתאימים אותו בעזרת Gemini ומפרסמים בקישור ai.studio.",
    "pick an option to preview": "בחירת אפשרות לתצוגה מקדימה",
    "pick files from google drive": "בחירת קבצים מ-Google Drive",
    "pick from google drive": "בחירה מ-Google Drive",
    "pin agent": "הצמדת הסוכן",
    "pin app": "הצמדת היישום",
    "pin": "הצמדה",
    "pinned": "מוצמדים",
    "pioneering the next wave of filmmaking with the gemini api": "הגל הבא של יצירת סרטונים בעזרת Gemini API",
    "plain text": "טקסט פשוט",
    "plan": "תוכנית",
    "plans and access": "מסלולים וגישה",
    "plant care": "טיפול בצמחים",
    "platform building": "בניית פלטפורמה",
    "platform instructions (system)": "הנחיות פלטפורמה (SYSTEM)",
    "platform instructions": "הנחיות פלטפורמה",
    "play a game while you wait": "משחק קצר בזמן ההמתנה",
    "play audio sample": "האזנה לדוגמה",
    "play current voice sample": "השמעת דוגמה של הקול",
    "play video": "הפעלת הסרטון",
    "play voice sample": "האזנה לדוגמת הקול",
    "play": "הפעלה",
    "playground quickstart": "תחילת עבודה בסביבת הניסוי",
    "playground": "סביבת ניסוי",
    "please contact the app owner": "יש לפנות לבעלי היישום",
    "please enter a valid url": "יש להזין כתובת תקינה",
    "please note that uploads, including those from google workspace, may be used to develop and improve google products and services in accordance with our": "לתשומת לבך: ייתכן שקבצים שמועלים, לרבות מ-Google Workspace, ישמשו לפיתוח ולשיפור של מוצרי Google ושירותיה, בהתאם ל",
    "please paste a repository url, not a file link.": "יש להדביק כתובת של מאגר ולא קישור לקובץ.",
    "please paste an https url (e.g. https://github.com/owner/repo).": "יש להדביק כתובת HTTPS (לדוגמה: https://github.com/owner/repo).",
    "please provide repository name and description.": "יש להזין שם ותיאור למאגר.",
    "please select good or bad when providing feedback text.": "כדי לצרף משוב כתוב יש לבחור ״טוב״ או ״לא טוב״.",
    "please start a new chat to resume prompting": "כדי להמשיך יש להתחיל שיחה חדשה.",
    "please tell us more about the reason for your feedback (optional)": "אפשר לפרט את הסיבה למשוב (לא חובה)",
    "please wait for saving to complete.": "נא להמתין לסיום השמירה.",
    "please wait for the content to finish loading": "יש להמתין לסיום טעינת התוכן",
    "please wait while we save the applet.": "היישום נשמר, כמה רגעים…",
    "plot a trigonometric graph": "שרטוט גרף טריגונומטרי",
    "plot trigonometric graph": "גרף טריגונומטרי",
    "podcast transcript": "תמליל של פודקאסט",
    "podcast": "פודקאסט",
    "point and speak editor": "עורך בהצבעה ובדיבור",
    "policies": "מדיניות",
    "portfolios": "תיקי עבודות",
    "portuguese": "פורטוגזית",
    "premium models": "מודלים מתקדמים",
    "preparing bundle...": "הכנת החבילה…",
    "preparing file download": "ההורדה בהכנה",
    "preparing files for commit": "הכנת הקבצים לשמירה במאגר",
    "prepay and postpay": "מראש וגם בחיוב בדיעבד",
    "prepay billing is required for this account": "החשבון הזה מחויב בתשלום מראש",
    "prepay required": "נדרש תשלום מראש",
    "presentations": "מצגות",
    "press / to filter": "מקש / לסינון",
    "press tab to use an example": "מקש Tab מוסיף דוגמה:",
    "press tab to use the suggested prompt": "מקש Tab מוסיף את ההנחיה המוצעת",
    "press the key on the live video to inject its prompt": "לחיצה על המקש בזמן הסרטון החי מוסיפה את ההנחיה שלו",
    "press": "לחיצה",
    "prevent showing this dialog again": "מניעת הצגת החלון הזה בעתיד",
    "preview dialog audio": "האזנה לשמע הדו-שיח",
    "preview of generated svg": "תצוגה מקדימה של ה-SVG שנוצר",
    "preview on main stage": "תצוגה באזור הראשי",
    "preview size": "גודל התצוגה המקדימה",
    "preview system instructions": "הצגת הנחיות המערכת",
    "preview this block": "השמעת הקטע",
    "preview unavailable": "אין תצוגה מקדימה",
    "preview url path": "נתיב הכתובת בתצוגה המקדימה",
    "preview": "תצוגה מקדימה",
    "previewing generated html could leak the contents of this chat via outbound network requests. do not do this if this chat is sensitive.": "תצוגה מקדימה של HTML שנוצר עלולה להדליף את תוכן השיחה דרך בקשות רשת יוצאות. אין לעשות זאת אם השיחה רגישה.",
    "previewing": "בתצוגה מקדימה",
    "previous 30 days": "שלושים הימים האחרונים",
    "previous 7 days": "שבעת הימים האחרונים",
    "previous app": "היישום הקודם",
    "previous apps": "היישומים הקודמים",
    "previous examples": "הדוגמאות הקודמות",
    "previous id": "מזהה קודם",
    "previous media": "המדיה הקודמת",
    "previous page": "העמוד הקודם",
    "previous post": "הפוסט הקודם",
    "previous prompts": "הנחיות קודמות",
    "previous slide": "השקופית הקודמת",
    "previous suggestion": "ההצעה הקודמת",
    "previous tip": "העצה הקודמת",
    "pricing & limits (opens in a new tab)": "מחירים ומגבלות (נפתח בכרטיסייה חדשה)",
    "pricing & limits": "מחירים ומגבלות",
    "pricing is based on the configured model": "המחיר נקבע לפי המודל שהוגדר.",
    "pricing page": "דף המחירים",
    "pricing": "תמחור",
    "primary language": "שפה עיקרית",
    "print and hero assets": "להדפסה ולתמונות ראשיות",
    "priority / tier visibility": "תצוגה לפי עדיפות / רמה",
    "priority inference": "הרצה בעדיפות (Priority)",
    "privacy policy": "מדיניות פרטיות",
    "privacy": "פרטיות",
    "private": "פרטי",
    "proactive audio": "שמע יזום",
    "proactive video": "וידאו יזום",
    "probability threshold for top-p sampling": "סף ההסתברות לדגימת top-p",
    "proceed with plan": "אישור התוכנית",
    "proceed": "להמשיך",
    "process": "עיבוד",
    "processing": "בעיבוד",
    "product landing page": "דף נחיתה למוצר",
    "product photo to short reel": "מתמונת מוצר לסרטון קצר",
    "product": "מוצר",
    "products and apps": "מוצרים ויישומים",
    "professional": "מקצועי",
    "professional-grade music generation": "יצירת מוזיקה ברמה מקצועית",
    "profile photo": "תמונת פרופיל",
    "program": "תוכנית",
    "prohibited content": "תוכן אסור",
    "prohibited use policy": "מדיניות השימוש האסור",
    "project credential": "פרטי גישה של הפרויקט",
    "project credentials available to your workspace": "פרטי הגישה של הפרויקט הזמינים בסביבת העבודה",
    "project details": "פרטי הפרויקט",
    "project id": "מזהה הפרויקט",
    "project name": "שם הפרויקט",
    "project not found": "הפרויקט לא נמצא",
    "project number": "מספר הפרויקט",
    "project verified. you can now use builder pass with this project.": "הפרויקט אומת. אפשר להשתמש בו עם Builder Pass.",
    "project verified. you can now use the gemini api free tier with this project.": "הפרויקט אומת. אפשר להשתמש בו ברמה החינמית של Gemini API.",
    "project": "פרויקט",
    "project-level credentials backed by secret manager for authenticating managed agents.": "פרטי גישה ברמת הפרויקט, שנשמרים ב-Secret Manager ומשמשים לאימות סוכנים מנוהלים.",
    "projects ready to remix": "פרויקטים שמוכנים לרמיקס",
    "projects you may want to import": "פרויקטים שכדאי לייבא",
    "projects": "פרויקטים",
    "prompt actions": "פעולות ההנחיה",
    "prompt copied": "ההנחיה הועתקה",
    "prompt description text field": "שדה תיאור ההנחיה",
    "prompt engineering": "הנדסת הנחיות",
    "prompt failed to save": "שמירת ההנחיה נכשלה.",
    "prompt image": "תמונה בהנחיה",
    "prompt improperly blocked": "ההנחיה נחסמה ללא הצדקה",
    "prompt input": "שדה ההנחיה",
    "prompt is being processed for saving. please wait...": "ההנחיה בהכנה לשמירה, כמה רגעים…",
    "prompt media": "מדיה בהנחיה",
    "prompt name is empty": "שם ההנחיה ריק",
    "prompt name text field": "שדה שם ההנחיה",
    "prompt name": "שם ההנחיה",
    "prompt not found": "ההנחיה לא נמצאה",
    "prompt or music output is blocked": "ההנחיה או המוזיקה נחסמו",
    "prompt or speech output is blocked": "ההנחיה או הדיבור נחסמו",
    "prompt or video output is blocked": "ההנחיה או הסרטון נחסמו",
    "prompt our fastest deep-reasoning model": "התנסות במודל החשיבה המהיר ביותר",
    "prompt running...": "ההנחיה רצה…",
    "prompt to music alignment": "התאמת המוזיקה להנחיה",
    "prompt to speech alignment": "התאמת הדיבור להנחיה",
    "prompt to video alignment": "התאמת הסרטון להנחיה",
    "prompt": "הנחיה",
    "prompting strategies": "אסטרטגיות לכתיבת הנחיות",
    "prompts gallery": "גלריית ההנחיות",
    "prompts to try": "הנחיות שכדאי לנסות",
    "properties": "מאפיינים",
    "property name": "שם המאפיין",
    "property type": "סוג המאפיין",
    "property": "מאפיין",
    "proposed scheduled trigger": "טריגר מתוזמן מוצע",
    "proposed skill update": "הצעה לעדכון מיומנות",
    "proposed skills": "מיומנויות מוצעות",
    "proposed system instructions": "הנחיות מערכת מוצעות",
    "protect your key and control costs": "שמירה על המפתח ושליטה בעלויות",
    "proto name": "שם ה-Proto",
    "provide hints about languages present in the audio. auto-detect is the default.": "רמז לגבי השפות שבהקלטה. ברירת המחדל היא זיהוי אוטומטי.",
    "public": "ציבורי",
    "public: anyone with the link can view": "ציבורי: צפייה לכל מי שיש לו קישור",
    "publish /": "פרסום /",
    "publish to a .ai.studio link": "מפרסמים בקישור ai.studio",
    "publish your app and purchase a custom domain here in ai studio": "פרסום היישום ורכישת דומיין אישי כאן ב-AI Studio",
    "publish your app as a cloud run service": "פרסום היישום כשירות Cloud Run",
    "publish your app": "פרסום היישום",
    "publish your website or ai-enabled app to a .ai.studio link, or export the code.": "מפרסמים את האתר או את היישום בקישור ai.studio, או מייצאים את הקוד.",
    "publish": "פרסום",
    "publish, share, and access more settings from the header.": "פרסום, שיתוף והגדרות נוספות בכותרת.",
    "published app actions": "פעולות היישום שפורסם",
    "published url": "כתובת הפרסום",
    "published": "פורסם",
    "publisher id": "מזהה בעל התוכן",
    "pull changes to google ai studio": "משיכת השינויים ל-Google AI Studio",
    "pulling changes to google ai studio": "משיכת השינויים ל-Google AI Studio",
    "purchase domain": "רכישת דומיין",
    "purpose": "מטרה",
    "push changes to github": "דחיפת השינויים ל-GitHub",
    "push latest changes to github": "דחיפת השינויים האחרונים ל-GitHub",
    "push to github": "דחיפה ל-GitHub",
    "pushing changes to github": "דחיפת השינויים ל-GitHub",
    "python calculator": "מחשבון ב-Python",
    "qr code for android download link": "קוד QR לקישור ההורדה ל-Android",
    "quality of life": "שיפור הנוחות",
    "quantum computing guide": "מדריך למחשוב קוונטי",
    "query": "שאילתה",
    "questions and answers": "שאלות ותשובות",
    "queued": "בתור",
    "quickstart programming language": "שפת התכנות בדוגמה",
    "quickstart templates": "תבניות להתחלה מהירה",
    "quickstart": "התחלה מהירה",
    "quota exceeded": "המכסה נוצלה",
    "quota exceeded. please try again later": "המכסה נוצלה. אפשר לנסות שוב מאוחר יותר.",
    "quota limit reached, change access method to continue": "המכסה נוצלה. כדי להמשיך יש להחליף שיטת גישה",
    "quota limits exceeded": "חריגה מהמכסה",
    "quota limits exceeded. please view the rate limits page for details.": "חריגה מהמכסה. הפרטים בדף מגבלות הקצב.",
    "quota tier": "רמת מכסה",
    "radius": "רדיוס",
    "ran command": "פקודה הורצה",
    "ran for": "רץ במשך",
    "ran quality control": "בוצעה בקרת איכות",
    "rate limit exceeded. please wait a few minutes and try again": "חריגה ממגבלת הקצב. יש להמתין כמה דקות ולנסות שוב.",
    "rate limit": "מגבלות קצב",
    "rate limits documentation": "תיעוד מגבלות הקצב",
    "rate limits": "מגבלות קצב",
    "rating": "דירוג",
    "raw mode": "פלט גולמי",
    "raw": "גולמי",
    "re-authorize or replace credential": "אישור מחדש או החלפה של פרטי הגישה",
    "re-take photo": "צילום מחדש",
    "re-take screenshot": "צילום מסך חוזר",
    "reached limit": "הגיע למגבלה",
    "react, next.js and angular": "‏React,‏ Next.js ו-Angular",
    "read 1 file": "נקרא קובץ אחד",
    "read and modify your mail": "קריאה ושינוי של הדואר",
    "read case study": "לסיפור המלא",
    "read case": "לסיפור המלא",
    "read content from urls in your prompt": "קריאת תוכן מכתובות שמופיעות בהנחיה",
    "read file": "קריאת קובץ",
    "read the docs": "לתיעוד המלא",
    "read url": "קריאת כתובת",
    "read your google calendar events": "קריאת האירועים ביומן Google",
    "read your mail": "קריאת הדואר",
    "read": "לקריאה",
    "read, compose, and send emails from your gmail account.": "קריאה, כתיבה ושליחה של דואר מחשבון Gmail.",
    "read-only": "לקריאה בלבד",
    "reading file": "קריאת קובץ",
    "reading link": "קריאת הקישור",
    "reading url": "קריאת כתובת",
    "reads gemini_api_key from your environment": "קורא את GEMINI_API_KEY מהסביבה שלך",
    "ready in your default project": "מוכן בפרויקט ברירת המחדל",
    "ready": "מוכן",
    "real places, walking times, friend votes": "מקומות אמיתיים, זמני הליכה והצבעות של חברים",
    "real-time voice and video with live api": "קול ווידאו בזמן אמת עם Live API.",
    "reason:": "סיבה:",
    "reasoning": "חשיבה",
    "recent": "אחרונים",
    "recents": "אחרונים",
    "recipe finder": "חיפוש מתכון",
    "recitation block": "נחסם בשל ציטוט ממקור קיים",
    "record an audio clip": "הקלטת קטע שמע",
    "record audio": "הקלטת שמע",
    "record new audio": "הקלטה חדשה",
    "record or provide audio to transcribe speech into high quality text, with speaker labels, timestamps, and more...": "הקלטה או העלאת שמע לתמלול איכותי, עם זיהוי דוברים, חותמות זמן ועוד…",
    "record video": "הקלטת סרטון",
    "recorded audio": "שמע מוקלט",
    "recorded video": "סרטון מוקלט",
    "recurring trigger": "טריגר חוזר",
    "red channel": "ערוץ אדום",
    "redeem all": "מימוש הכול",
    "redeem and continue": "מימוש והמשך",
    "redeem google cloud credits": "מימוש קרדיטים של Google Cloud",
    "redeem your credits to start building in ai studio with the gemini api. credits can also be used for other google cloud services.": "מימוש הקרדיטים מאפשר להתחיל לבנות ב-AI Studio עם Gemini API. אפשר להשתמש בהם גם בשירותי Google Cloud אחרים.",
    "redeem your credits": "מימוש הקרדיטים",
    "redeem": "מימוש",
    "redesigned navigation": "ניווט בעיצוב חדש",
    "redo": "ביצוע חוזר",
    "referenced credentials were not found or have been deleted.": "פרטי הגישה שאליהם יש הפניה לא נמצאו או נמחקו.",
    "refresh credentials": "רענון פרטי הגישה",
    "refresh execution history": "רענון היסטוריית ההרצות",
    "refresh files": "רענון הקבצים",
    "refresh token": "אסימון רענון",
    "refresh": "רענון",
    "regex wizard": "אשף ביטויים רגולריים",
    "register json schema function declarations for client-side tool execution.": "רישום הצהרות פונקציה בסכמת JSON להרצת כלים בצד הלקוח.",
    "reject risk": "דחיית הסיכון",
    "reject the plan": "דחיית התוכנית",
    "reject": "דחייה",
    "rejected": "נדחה",
    "related": "קשורים",
    "release notes": "הערות לגרסה",
    "reload preview": "רענון התצוגה המקדימה",
    "reload the app to start a new emulator": "כדי להפעיל אמולטור חדש יש לטעון את היישום מחדש",
    "reload the app": "טעינה מחדש של היישום",
    "remix app": "רמיקס ליישום",
    "remix idea": "רעיון לרמיקס",
    "remix ideas": "רעיונות לרמיקס",
    "remix in ai studio": "רמיקס ב-AI Studio",
    "remix this app in the new ai studio build experience": "רמיקס ליישום בחוויית AI Studio Build החדשה",
    "remix this app to make changes": "כדי לשנות את היישום יש ליצור רמיקס",
    "remix this app": "רמיקס ליישום הזה",
    "remix this idea": "רמיקס לרעיון הזה",
    "remix this template": "רמיקס לתבנית הזו",
    "remix this voice": "רמיקס לקול הזה",
    "remix to create a copy of your app": "רמיקס יוצר עותק של היישום",
    "remix to make this app your own": "אפשר ליצור רמיקס ולהפוך את היישום לשלך",
    "remix to use your own credentials": "רמיקס מאפשר להשתמש בפרטי הגישה שלך",
    "remix your app": "רמיקס ליישום",
    "remix": "רמיקס",
    "remixing app...": "מתבצע רמיקס של היישום…",
    "remixing...": "הרמיקס ביצירה…",
    "remove access": "הסרת הגישה",
    "remove audio": "הסרת השמע",
    "remove block": "הסרת הקטע",
    "remove code selection": "הסרת קטע הקוד שנבחר",
    "remove drive redirect": "הסרת ההפניה מ-Drive",
    "remove file": "הסרת הקובץ",
    "remove filter rule": "הסרת כלל הסינון",
    "remove filter": "הסרת המסנן",
    "remove from dataset": "הסרה ממערך הנתונים",
    "remove from favorites": "הסרה מהמועדפים",
    "remove image": "הסרת התמונה",
    "remove key binding": "הסרת הקיצור",
    "remove media": "הסרת המדיה",
    "remove metadata": "הסרת המטא-נתונים",
    "remove parameters": "הסרת הפרמטרים",
    "remove project": "הסרת הפרויקט",
    "remove selected image": "הסרת התמונה שנבחרה",
    "remove spend cap": "הסרת תקרת ההוצאה",
    "remove video": "הסרת הסרטון",
    "remove": "הסרה",
    "removing access": "הגישה בהסרה",
    "removing project": "הפרויקט בהסרה…",
    "rename api key": "שינוי שם מפתח ה-API",
    "rename app": "שינוי שם היישום",
    "rename key": "שינוי שם המפתח",
    "rename project": "שינוי שם הפרויקט",
    "rename": "שינוי שם",
    "render indentation guides for each line of code.": "הצגת קווי הזחה בכל שורת קוד.",
    "render indentation guides": "קווי הזחה",
    "render the line numbers for each line of code.": "הצגת מספר לצד כל שורת קוד.",
    "render the minimap with the file overview.": "הצגת מפה מוקטנת של הקובץ.",
    "render the text with font ligatures.": "הצגת הטקסט עם ליגטורות של הגופן.",
    "rendered": "מעובד",
    "repeat": "חזרה",
    "replace": "החלפה",
    "replay": "הפעלה חוזרת",
    "reply now": "מענה עכשיו",
    "repo uri": "כתובת המאגר",
    "report a bug": "דיווח על באג",
    "report an issue with this app": "דיווח על בעיה ביישום",
    "report error": "דיווח על שגיאה",
    "report legal issue": "דיווח על בעיה משפטית",
    "repository linked successfully": "המאגר קושר בהצלחה",
    "repository — mounting path": "מאגר — נתיב הטעינה",
    "repository": "מאגר",
    "republish to deploy your latest changes or open the live app": "פרסום מחדש של השינויים האחרונים, או פתיחת היישום הפעיל",
    "republish": "פרסום מחדש",
    "request a limit increase": "אפשר לבקש הגדלה",
    "request aborted.": "הבקשה בוטלה.",
    "request increase": "בקשה להגדלה",
    "request is too large. please try smaller requests": "הבקשה גדולה מדי. כדאי לנסות בקשה קטנה יותר.",
    "request more domains": "בקשת דומיינים נוספים",
    "request": "בקשה",
    "requested permissions from app users": "ההרשאות שיתבקשו ממשתמשי היישום",
    "requests per model": "בקשות לפי מודל",
    "requests": "בקשות",
    "required to access the gemini api and ai studio": "נדרש לגישה ל-Gemini API ול-AI Studio",
    "required to continue": "נדרש כדי להמשיך",
    "required": "שדה חובה",
    "requires action": "נדרשת פעולה",
    "rerun this turn": "הרצה חוזרת של ההודעה",
    "rerun": "הרצה חוזרת",
    "research assistant": "עוזר מחקר",
    "reset all changes": "ביטול כל השינויים",
    "reset chart": "איפוס התרשים",
    "reset default settings": "איפוס לברירת המחדל",
    "reset defaults": "איפוס לברירת המחדל",
    "reset settings": "איפוס ההגדרות",
    "reset": "איפוס",
    "resize agent list": "שינוי רוחב רשימת הסוכנים",
    "resolution is not customizable for video editing": "בעריכת סרטון אי אפשר לקבוע את הרזולוציה",
    "resolution of generated videos is currently limited to": "הרזולוציה של סרטונים שנוצרים מוגבלת כרגע ל-",
    "resolution of the generated images": "רזולוציית התמונות שנוצרות",
    "resolution of the generated video": "רזולוציית הסרטון שנוצר",
    "resolution of the videos": "רזולוציית הסרטונים",
    "resolution": "רזולוציה",
    "resolve conflicts": "פתרון ההתנגשויות",
    "resolved": "נפתרה",
    "resonant": "מהדהד",
    "resource limits exceeded. please try again.": "חריגה ממגבלות המשאבים. אפשר לנסות שוב.",
    "resources": "משאבים",
    "respect others' privacy and ask permission before recording or including them in a live chat.": "יש לכבד את פרטיותם של אחרים ולבקש רשות לפני שמקליטים אותם או משתפים אותם בשיחה חיה.",
    "respect others' privacy and ask permission before recording or including them in sessions with the robotics models.": "יש לכבד את פרטיותם של אחרים ולבקש רשות לפני שמקליטים אותם או משתפים אותם בשיחות עם מודלים לרובוטיקה.",
    "responding (generating)": "משיב (ביצירה)",
    "response actions": "פעולות התשובה",
    "response already sent": "התשובה כבר נשלחה",
    "response ready": "התשובה מוכנה.",
    "response": "תשובה",
    "restart dev server": "הפעלה מחדש של שרת הפיתוח",
    "restart server": "הפעלת השרת מחדש",
    "restart stream": "הפעלת השידור מחדש",
    "restart tour": "הפעלת הסיור מחדש",
    "restart world": "הפעלת העולם מחדש",
    "restarted dev server": "שרת הפיתוח הופעל מחדש",
    "restarting preview": "הפעלה מחדש של התצוגה המקדימה",
    "restaurant pos and kitchen display template": "תבנית: קופה וצג מטבח למסעדה",
    "restaurant pos and kitchen display": "קופה וצג מטבח למסעדה",
    "restaurant website template": "תבנית: אתר מסעדה",
    "restaurant website": "אתר מסעדה",
    "restore to this version": "שחזור לגרסה הזו",
    "restore version": "שחזור הגרסה",
    "restored checkpoint": "נקודת השמירה שוחזרה",
    "restored from checkpoint": "שוחזר מנקודת שחזור",
    "restored from previous checkpoint": "שוחזר מנקודת שמירה קודמת",
    "restored from": "שוחזר מתוך",
    "restoring from previous checkpoint": "שחזור מנקודת שמירה קודמת",
    "restoring from": "שחזור מתוך",
    "restrict key": "הגבלת המפתח",
    "restrict keys to gemini api": "הגבלת המפתחות ל-Gemini API",
    "restrict to gemini api only": "הגבלה ל-Gemini API בלבד",
    "restrict to gemini api only?": "להגביל ל-Gemini API בלבד?",
    "restrict to other services": "הגבלה לשירותים אחרים",
    "restricted": "מוגבל",
    "restricted: only people you specify can access": "מוגבל: גישה רק לאנשים שנבחרו",
    "restricting to gemini api only will": "הגבלה ל-Gemini API בלבד",
    "restrictions apply": "חלות הגבלות",
    "result": "תוצאה",
    "results": "תוצאות",
    "resume future scheduled executions": "חידוש ההרצות המתוזמנות",
    "resume stream": "המשך השידור",
    "resume trigger": "חידוש הטריגר",
    "resume": "המשך",
    "resuming": "בחידוש",
    "retention": "משך השמירה",
    "retry building this option": "ניסיון נוסף לבנות את האפשרות הזו",
    "retry request": "שליחה חוזרת של הבקשה",
    "retry": "ניסיון נוסף",
    "return to main agent": "חזרה לסוכן הראשי",
    "return to previous page": "חזרה לעמוד הקודם",
    "return to the main agent to send a prompt": "לשליחת הנחיה יש לחזור לסוכן הראשי",
    "review before sending": "בדיקה לפני השליחה",
    "review settings": "בדיקת ההגדרות",
    "review slides or outline decks": "בדיקת שקופיות או תכנון מצגת",
    "revise...": "תיקון…",
    "revoked": "בוטל",
    "ridge": "רכס",
    "right margin": "שוליים מימין",
    "right mouse click": "לחיצה ימנית בעכבר",
    "right padding": "ריווח פנימי מימין",
    "right": "ימין",
    "robotics": "רובוטיקה",
    "role": "תפקיד",
    "rooms reimagines 3d spaces with interactive avatars using gemini 2.0 flash": "Rooms מעצבת מחדש חללים תלת־ממדיים עם דמויות אינטראקטיביות בעזרת Gemini 2.0 Flash",
    "rotate device": "סיבוב המכשיר",
    "rotate": "סיבוב",
    "rules are applied to the sandbox when its environment is created, so they can't be changed afterwards. to use different rules, create a new environment.": "הכללים חלים על ארגז החול בעת יצירת הסביבה, ולכן אי אפשר לשנות אותם אחר כך. כדי להשתמש בכללים אחרים יש ליצור סביבה חדשה.",
    "rules that match a list of values or use another comparison can't be edited here. remove the rule to replace it.": "אי אפשר לערוך כאן כללים שמתאימים לרשימת ערכים או משתמשים בהשוואה אחרת. כדי להחליף את הכלל יש להסיר אותו.",
    "run command": "הרצת פקודה",
    "run now": "הרצה עכשיו",
    "run prompt": "הרצת ההנחיה",
    "run prompts and test from cli": "הרצת הנחיות ובדיקות משורת הפקודה",
    "run safety settings": "הגדרות בטיחות להרצה",
    "run settings sections": "חלקי הגדרות ההרצה",
    "run settings": "הגדרות הרצה",
    "run the prompt": "הרצת ההנחיה",
    "run this agent on a schedule or when a webhook event arrives.": "הרצת הסוכן לפי לוח זמנים, או כשמגיע אירוע Webhook.",
    "run trigger now": "הרצת הטריגר עכשיו",
    "run": "הרצה",
    "running command": "פקודה רצה",
    "running for": "רץ כבר",
    "running subagent": "סוכן משנה בהרצה",
    "running": "בהרצה",
    "runs": "הרצות",
    "saas admin dashboard template": "תבנית: לוח ניהול לשירות SaaS",
    "saas admin dashboard": "לוח ניהול לשירות SaaS",
    "saas and dashboard templates": "תבניות SaaS ולוחות נתונים",
    "saas and dashboards": "SaaS ולוחות נתונים",
    "safety block": "נחסם מטעמי בטיחות",
    "safety ratings details": "פרטי דירוגי הבטיחות",
    "safety ratings": "דירוגי בטיחות",
    "safety settings": "הגדרות בטיחות",
    "safety": "בטיחות",
    "sales pipeline crm": "ניהול מכירות (CRM)",
    "same key, everywhere": "אותו מפתח בכל מקום",
    "sample context": "הקשר לדוגמה",
    "sample images": "תמונות לדוגמה",
    "sample media": "מדיה לדוגמה",
    "samples frames at a fixed fps within an optional time range": "דגימת פריימים בקצב קבוע, בטווח זמן לבחירה",
    "sat": "ש׳",
    "saturday": "שבת",
    "save & update session": "שמירה ועדכון השיחה",
    "save api key": "שמירת מפתח ה-API",
    "save applet": "שמירת היישום",
    "save changes": "שמירת השינויים",
    "save credential": "שמירת פרטי הגישה",
    "save file": "שמירת הקובץ",
    "save filter": "שמירת המסנן",
    "save paid api key for all future sessions on this device.": "שמירת מפתח ה-API בתשלום לפעילויות הבאות במכשיר הזה.",
    "save paid api key": "שמירת מפתח API בתשלום",
    "save prompt": "שמירת ההנחיה",
    "save the api key for all future sessions on this device. all future prompts on supported models will use this key until you toggle this off.": "שמירת מפתח ה-API לפעילויות הבאות במכשיר הזה. כל ההנחיות במודלים הנתמכים ישתמשו במפתח הזה עד לכיבוי האפשרות.",
    "save the paid api key for all future sessions on this device. all future prompts on supported models will be charged to this key until you toggle this off.": "שמירת מפתח ה-API בתשלום לפעילויות הבאות במכשיר הזה. כל ההנחיות במודלים הנתמכים יחויבו במפתח הזה עד לכיבוי האפשרות.",
    "save the prompt before sharing it": "לפני השיתוף יש לשמור את ההנחיה",
    "save title and description": "שמירת השם והתיאור",
    "save to drive": "שמירה ב-Drive",
    "save world recordings to google drive?": "לשמור את הקלטות העולם ב-Google Drive?",
    "save your conversations in google drive (recommended)": "שמירת השיחות ב-Google Drive (מומלץ)",
    "save": "שמירה",
    "saved conversations can't be switched to temporary chat": "אי אפשר להפוך שיחה שמורה לשיחה זמנית",
    "saved filters": "מסננים שמורים",
    "saved image from previous generation": "תמונה שנשמרה מיצירה קודמת",
    "saved in drive": "נשמר ב-Drive",
    "saved system instructions": "הנחיות מערכת שמורות",
    "saved title for your instructions": "השם שיישמר להנחיות",
    "saved to drive": "נשמר ב-Drive",
    "saved to google drive.": "נשמר ב-Google Drive.",
    "saved": "נשמר",
    "saving changes": "השינויים נשמרים…",
    "saving in drive makes it easy to keep your work safe in one place, and easily find past conversations": "שמירה ב-Drive מרכזת את העבודה במקום בטוח אחד, ומקלה למצוא שיחות קודמות.",
    "saving in progress. dialog will close automatically when completed.": "מתבצעת שמירה. החלון ייסגר אוטומטית בסיומה.",
    "saving prompt...": "ההנחיה נשמרת…",
    "saving to drive": "נשמר ב-Drive…",
    "saving video to google drive...": "הסרטון נשמר ב-Google Drive…",
    "saving": "בשמירה",
    "scene": "סצנה",
    "schedule (cron)": "תזמון (Cron)",
    "schedule recurring runs for this agent to automate tasks on a cron schedule.": "תזמון הרצות קבועות של הסוכן, לביצוע משימות אוטומטי לפי לוח זמנים.",
    "schedule": "תזמון",
    "scheduled (cron)": "מתוזמן (Cron)",
    "scheduled triggers": "טריגרים מתוזמנים",
    "scheduled": "מתוזמן",
    "schema": "סכמה",
    "scopes": "היקפי הרשאה",
    "screen share": "שיתוף מסך",
    "screen": "מסך",
    "screencast": "הקלטת מסך",
    "screenshot will be added to your prompt": "צילום המסך יתווסף להנחיה",
    "screenshot": "צילום מסך",
    "script timeout (seconds, 1–300)": "זמן קצוב לסקריפט (בשניות, 1–300)",
    "script timeout": "זמן קצוב לסקריפט",
    "scroll for more": "גלילה לעוד",
    "scroll left": "גלילה שמאלה",
    "scroll right": "גלילה ימינה",
    "sdk code is not yet available for this model": "קוד SDK עדיין אינו זמין למודל הזה",
    "search (ctrl /)": "חיפוש (Ctrl /)",
    "search 2,000+ voices": "חיפוש בין יותר מ-2,000 קולות",
    "search across hundreds of apps created using gemini models on ai studio...": "חיפוש במאות יישומים שנבנו עם מודלי Gemini ב-AI Studio…",
    "search agents": "חיפוש סוכנים",
    "search apps": "חיפוש יישומים",
    "search chat": "חיפוש בשיחה",
    "search credentials": "חיפוש פרטי גישה",
    "search datasets": "חיפוש מערכי נתונים",
    "search docs": "חיפוש בתיעוד",
    "search failed": "החיפוש נכשל",
    "search for a domain": "חיפוש דומיין",
    "search for a model or agent": "חיפוש מודל או סוכן",
    "search for a model": "חיפוש מודל",
    "search for a project": "חיפוש פרויקט",
    "search for a shortcut": "חיפוש קיצור",
    "search for an app": "חיפוש יישום",
    "search for your prompt": "חיפוש הנחיה",
    "search gallery": "חיפוש בגלריה",
    "search google fonts": "חיפוש גופנים של Google",
    "search grounding (web & image)": "ביסוס על חיפוש (אתרים ותמונות)",
    "search grounding": "ביסוס על חיפוש",
    "search in chat": "חיפוש בשיחה",
    "search in files": "חיפוש בקבצים",
    "search integrations": "חיפוש שילובים",
    "search options": "אפשרויות חיפוש",
    "search restrictions": "חיפוש הגבלות",
    "search the gemini api docs": "חיפוש בתיעוד Gemini API",
    "search the gemini api documentation": "חיפוש בתיעוד Gemini API",
    "search voices": "חיפוש קולות",
    "search within this chat session": "חיפוש בתוך השיחה",
    "search your projects": "חיפוש בפרויקטים שלך",
    "search": "חיפוש",
    "searched files": "בוצע חיפוש בקבצים",
    "searched project": "בוצע חיפוש בפרויקט",
    "searched the web": "בוצע חיפוש באינטרנט",
    "searching files": "חיפוש בקבצים",
    "searching project": "חיפוש בפרויקט",
    "searching...": "בחיפוש…",
    "secret name": "שם הסוד",
    "secret value": "ערך הסוד",
    "secrets saved": "הסודות נשמרו",
    "secrets stay hidden but remain functional for others. usage may incur cost.": "הסודות נשארים מוסתרים אך פועלים גם אצל אחרים. ייתכן חיוב על השימוש.",
    "secrets": "סודות",
    "secure generative ai features": "יכולות בינה יוצרת מאובטחות",
    "secure keys": "אבטחת המפתחות",
    "secure your api keys": "אבטחת מפתחות ה-API",
    "securely add ai features that use the gemini api": "הוספה מאובטחת של יכולות בינה מלאכותית דרך Gemini API",
    "see all available models": "כל המודלים הזמינים",
    "see and download all your google drive files.": "הצגה והורדה של כל הקבצים ב-Google Drive.",
    "see api usage cost on our": "עלויות השימוש ב-API מופיעות ב",
    "see available regions": "הצגת האזורים הזמינים",
    "see branched conversations": "מעבר לשיחות שפוצלו",
    "see details on our": "פרטים נוספים ב",
    "see less": "הצגת פחות",
    "see model card": "כרטיס המודל",
    "see more": "הצגת עוד",
    "see next tip": "לטיפ הבא",
    "see original conversation": "מעבר לשיחה המקורית",
    "see the list of": "ראו את רשימת",
    "see the quickstart guide to create your first agent with custom instructions, skills, and a sandboxed environment.": "במדריך ההתחלה המהירה מוסבר איך יוצרים סוכן ראשון עם הנחיות, מיומנויות וסביבה מבודדת.",
    "see visits, errors, and usage trends for your shared or published app.": "ביקורים, שגיאות ומגמות שימוש של יישום ששותף או פורסם.",
    "seek audio position": "מעבר למיקום בשמע",
    "select a cloud project": "בחירת פרויקט ענן",
    "select a component you want to edit": "יש לבחור רכיב לעריכה",
    "select a file to preview": "יש לבחור קובץ לתצוגה מקדימה",
    "select a font": "בחירת גופן",
    "select a google cloud project to proceed": "כדי להמשיך יש לבחור פרויקט Google Cloud",
    "select a google cloud project": "בחירת פרויקט Google Cloud",
    "select a key": "בחירת מפתח",
    "select a model": "בחירת מודל",
    "select a point on a chart": "בחירת נקודה בתרשים",
    "select a project and key below to use with google ai studio": "בחירת פרויקט ומפתח לשימוש ב-Google AI Studio",
    "select a project to set up billing": "בחירת פרויקט להגדרת חיוב",
    "select a project": "בחירת פרויקט",
    "select a system instruction": "בחירת הנחיית מערכת",
    "select a thinking level": "בחירת רמת חשיבה",
    "select a version": "בחירת גרסה",
    "select a video to add to the prompt": "בחירת סרטון להוספה להנחיה",
    "select a visual layout generated by the model to style your project:": "בחירת עיצוב חזותי שהמודל יצר עבור הפרויקט:",
    "select all": "בחירת הכול",
    "select an api key": "בחירת מפתח API",
    "select an image or upload a file": "בחירת תמונה או העלאת קובץ",
    "select an image or video to add to the prompt": "בחירת תמונה או סרטון להוספה להנחיה",
    "select an image to add to the prompt": "בחירת תמונה להוספה להנחיה",
    "select an operator": "בחירת אופרטור",
    "select an option below": "יש לבחור אפשרות",
    "select an option or enter a comment to continue": "להמשך יש לבחור אפשרות או לכתוב הערה",
    "select antigravity agent harness model": "בחירת מודל לתשתית הסוכן של Antigravity",
    "select api key": "בחירת מפתח API",
    "select app": "בחירת יישום",
    "select at least one content layer.": "יש לבחור לפחות שכבת תוכן אחת.",
    "select at least one day of the week.": "יש לבחור לפחות יום אחד בשבוע.",
    "select billing account": "בחירת חשבון חיוב",
    "select camera source": "בחירת מצלמה",
    "select color": "בחירת צבע",
    "select credential": "בחירת פרטי גישה",
    "select custom key": "בחירת מפתח מותאם אישית",
    "select device preview": "בחירת מכשיר לתצוגה המקדימה",
    "select font style": "בחירת סגנון גופן",
    "select if your app should be broadly shared or private": "בחירה אם היישום יהיה משותף לכולם או פרטי",
    "select image from": "בחירת תמונה מתוך",
    "select key": "בחירת מפתח",
    "select library view": "בחירת תצוגת הספרייה",
    "select media resolution": "בחירת רזולוציית המדיה",
    "select mode": "בחירת מצב",
    "select model to use in chat": "בחירת המודל לשיחה",
    "select model": "בחירת מודל",
    "select or upload a file on google drive to send to the model": "בחירה או העלאה של קובץ ב-Google Drive לשליחה למודל",
    "select or upload a file": "בחירה או העלאה של קובץ",
    "select page of managed agents": "בחירת עמוד ברשימת הסוכנים המנוהלים",
    "select page of recent apps": "בחירת עמוד ברשימת היישומים האחרונים",
    "select page of trigger executions": "בחירת עמוד בהרצות הטריגר",
    "select page of triggers": "בחירת עמוד ברשימת הטריגרים",
    "select post": "בחירת פוסט",
    "select primary model": "בחירת המודל הראשי",
    "select project": "בחירת פרויקט",
    "select repo visibility": "בחירת נראות המאגר",
    "select resources to view details.": "יש לבחור משאבים כדי לראות פרטים.",
    "select saved instruction": "בחירת הנחיה שמורה",
    "select source or config files": "בחירת קובצי מקור או הגדרות",
    "select the model for chat": "בחירת המודל לשיחה",
    "select the model language": "בחירת שפת המודל",
    "select the model voice": "בחירת קול המודל",
    "select video": "בחירת סרטון",
    "select voice": "בחירת קול",
    "select": "בחירה",
    "selected agent": "הסוכן שנבחר",
    "selected api key is already linked": "מפתח ה-API שנבחר כבר מקושר",
    "selected files": "הקבצים שנבחרו",
    "selected image": "התמונה שנבחרה",
    "selected model": "המודל שנבחר",
    "selected thumbnail": "התמונה הממוזערת שנבחרה",
    "sell my own products": "המוצרים שלי",
    "send a file to the model": "שליחת קובץ למודל",
    "send email on your behalf.": "שליחת דואר בשמך.",
    "send email": "שליחת דואר",
    "send feedback": "שליחת משוב",
    "send input": "שליחת קלט",
    "send mail on your behalf": "שליחת דואר בשמך",
    "send prompt": "שליחת ההנחיה",
    "send response": "שליחת התשובה",
    "send to build agent": "שליחה לסוכן הבנייה",
    "send": "שליחה",
    "sentiment check": "בדיקת טון",
    "serial devices": "התקנים טוריים",
    "series": "סדרה",
    "service accounts": "חשבונות שירות",
    "service is busy right now. try again in a moment.": "השירות עמוס כרגע. אפשר לנסות שוב בעוד רגע.",
    "session context": "הקשר השיחה",
    "session duration (seconds)": "משך השיחה (בשניות)",
    "session ended (10-minute limit reached).": "הפעילות הסתיימה (מגבלה של 10 דקות).",
    "session ended (60-minute limit reached).": "הפעילות הסתיימה (מגבלה של 60 דקות).",
    "session ended": "השיחה הסתיימה.",
    "session ended. sessions last about a minute.": "הפעילות הסתיימה. כל פעילות נמשכת כדקה.",
    "session limit reached": "הגעת למגבלת השיחה.",
    "session management": "ניהול פעילות",
    "session page navigation": "ניווט בין עמודים",
    "session paused because you left the tab.": "הפעילות הושהתה כי יצאת מהלשונית.",
    "session started with translation": "הפעילות התחילה עם תרגום",
    "session started": "הפעילות התחילה",
    "session system instructions updated": "הנחיות המערכת של הפעילות עודכנו",
    "session tools updated": "הכלים של הפעילות עודכנו",
    "set a monthly spend cap": "הגדרת תקרת הוצאה חודשית",
    "set a token cap": "להגדיר תקרת אסימונים",
    "set or edit spend cap": "הגדרה או עריכה של תקרת ההוצאה",
    "set spend cap": "הגדרת תקרת הוצאה",
    "set the thinking level": "קביעת רמת החשיבה",
    "set thinking budget": "הגבלת היקף החשיבה",
    "set token limit for this session": "הגדרת מגבלת אסימונים לשיחה",
    "set up and link an active billing account": "הגדרה וקישור של חשבון חיוב פעיל",
    "set up api billing": "הגדרת חיוב ל-API",
    "set up billing and make prepayment to access higher rate limits, advanced features, exclusive models, and more.": "הגדרת חיוב ותשלום מראש פותחים מגבלות גבוהות יותר, יכולות מתקדמות, מודלים בלעדיים ועוד.",
    "set up billing to enable gemini api logging": "להפעלת יומני Gemini API יש להגדיר חיוב",
    "set up billing": "הגדרת חיוב",
    "set up cloud sql": "הגדרת Cloud SQL",
    "set up firebase": "הגדרת Firebase",
    "set up oauth": "הגדרת OAuth",
    "set up prepay": "הגדרת תשלום מראש",
    "set up your environment and make your first api request in minutes": "הגדרת הסביבה ושליחת הבקשה הראשונה ל-API בתוך דקות",
    "sets the stage. describes both the physical environment and the mood or atmosphere of the scene.": "מגדיר את הרקע: הסביבה הפיזית והאווירה של הסצנה.",
    "setting up custom domains for your project. this can take a minute.": "הגדרת דומיינים אישיים לפרויקט. זה עשוי להימשך דקה.",
    "setting up firebase": "הגדרת Firebase מתבצעת",
    "setting up packages": "הגדרת חבילות",
    "settings (partial service outage)": "הגדרות (תקלה חלקית בשירות)",
    "settings (service outage)": "הגדרות (תקלה בשירות)",
    "settings": "הגדרות",
    "setup commands copied": "פקודות ההתקנה הועתקו",
    "setup instructions": "הוראות התקנה",
    "setup": "הגדרה",
    "sexually explicit": "תוכן בוטה",
    "shape sequencer": "סדרת צורות",
    "share app": "שיתוף היישום",
    "share audio from a browser tab for real-time transcription.": "שיתוף שמע מלשונית בדפדפן לתמלול בזמן אמת.",
    "share audio from a browser tab for real-time translation.": "שיתוף שמע מלשונית בדפדפן לתרגום בזמן אמת.",
    "share audio from tab": "שיתוף שמע מכרטיסייה",
    "share dataset with google": "שיתוף מערך הנתונים עם Google",
    "share log with google": "שיתוף היומן עם Google",
    "share log": "שיתוף היומן",
    "share my screen": "שיתוף המסך שלי",
    "share prompt": "שיתוף ההנחיה",
    "share screen": "שיתוף מסך",
    "share the app": "שיתוף היישום",
    "share what stood out or what you loved about this response...": "מה בלט לטובה בתשובה הזו…",
    "share with google": "שיתוף עם Google",
    "share your app inside of ai studio": "שיתוף היישום בתוך AI Studio",
    "share your app inside of ai studio. people you share it with will be able to see your code & remix your app.": "שיתוף היישום בתוך AI Studio. מי שהיישום ישותף איתם יוכלו לראות את הקוד וליצור רמיקס.",
    "share your app": "שיתוף היישום שלך",
    "share your screen to show gemini what you're working on": "שיתוף המסך מראה ל-Gemini על מה עובדים.",
    "share": "שיתוף",
    "shared builder passport": "דרכון בנייה משותף",
    "shared logs are processed in accordance with our terms for “": "יומנים שמשותפים מעובדים בהתאם לתנאים של ״",
    "shared tracker or board": "לוח מעקב משותף",
    "shared url": "כתובת השיתוף",
    "shared with google": "שותף עם Google",
    "shared with": "משותף עם",
    "shared": "משותף",
    "sharing prompt": "ההנחיה בשיתוף…",
    "sharing": "שיתוף",
    "sharper for web and slides": "חד יותר לאתרים ולמצגות",
    "sheet & cells": "גיליון ותאים",
    "sheet index": "מספר הגיליון",
    "ship with the gemini api": "פיתוח עם Gemini API",
    "show advanced": "הצגת ההגדרות המתקדמות",
    "show agent disclaimer": "הצגת ההבהרה על הסוכן",
    "show api key(s)": "הצגת מפתחות ה-API",
    "show code editor on mobile": "הצגת עורך הקוד בנייד",
    "show code": "הצגת הקוד",
    "show columns": "הצגת עמודות",
    "show conversation with markdown formatting": "הצגת השיחה בעיצוב Markdown",
    "show conversation without markdown formatting": "הצגת השיחה ללא עיצוב Markdown",
    "show details": "הצגת הפרטים",
    "show diff": "הצגת ההבדלים",
    "show file explorer": "הצגת סייר הקבצים",
    "show files": "הצגת הקבצים",
    "show full file": "הצגת הקובץ המלא",
    "show full prompt": "הצגת ההנחיה המלאה",
    "show in editor": "הצגה בעורך",
    "show less": "הצגת פחות",
    "show me how": "איך עושים את זה",
    "show me the value": "הצגת הערך",
    "show model and thinking mode on start page": "הצגת המודל ומצב החשיבה בדף הפתיחה",
    "show more info about app secrets": "מידע נוסף על סודות ביישום",
    "show more": "הצגת עוד",
    "show my own projects": "הפרויקטים שלי",
    "show on-screen keys": "הצגת מקשים על המסך",
    "show only diffs": "הצגת ההבדלים בלבד",
    "show preview": "הצגת תצוגה מקדימה",
    "show prior conversation": "הצגת השיחה הקודמת",
    "show prompt details": "הצגת פרטי ההנחיה",
    "show raw text": "הצגת הטקסט הגולמי",
    "show run settings": "הצגת הגדרות ההרצה",
    "show session pricing disclaimer": "הצגת ההבהרה על המחיר",
    "show status bar on applet": "הצגת שורת מצב ביישום",
    "show suggestions": "הצגת הצעות",
    "show threshold line": "הצגת קו הסף",
    "show unchanged lines": "הצגת שורות ללא שינוי",
    "show": "הצגה",
    "show/hide raw markdown output": "הצגה או הסתרה של פלט ה-Markdown הגולמי",
    "show/hide the run settings panel": "הצגה או הסתרה של לוח הגדרות ההרצה",
    "showing read-only environment from interaction": "מוצגת סביבה לקריאה בלבד מתוך האינטראקציה",
    "si": "הנחיית מערכת",
    "side-by-side comparison is on. your next build generates two apps to compare.": "ההשוואה פעילה. הבנייה הבאה תיצור שני יישומים להשוואה.",
    "side-by-side comparison is on. your next prompt generates two responses to compare.": "ההשוואה פעילה. ההנחיה הבאה תיצור שתי תשובות להשוואה.",
    "sign in to github in settings to push changes": "כדי לדחוף שינויים יש להיכנס ל-GitHub בהגדרות",
    "sign in to github to continue": "כדי להמשיך יש להיכנס ל-GitHub",
    "sign in to github": "כניסה ל-GitHub",
    "sign in to make your own copy. tell gemini what to change or what ai features to add.": "נכנסים לחשבון כדי ליצור עותק אישי, ואומרים ל-Gemini מה לשנות או אילו יכולות AI להוסיף.",
    "sign in to view your passport": "כניסה להצגת הדרכון",
    "sign in with google": "כניסה באמצעות Google",
    "sign in with your google account to start.": "כדי להתחיל, יש להיכנס עם חשבון Google.",
    "sign in": "כניסה",
    "sign out of github?": "לצאת מ-GitHub?",
    "sign out": "יציאה",
    "sign up and get started": "הרשמה והתחלה",
    "sign-in screen preview": "תצוגה מקדימה של מסך הכניסה",
    "sign-in screen preview, for illustration purpose only": "תצוגה מקדימה של מסך הכניסה, לצורך המחשה בלבד",
    "signed in with a different github account": "הכניסה היא בחשבון GitHub אחר",
    "signing in to github gives you organized code storage, seamless collaboration with peers, and a powerful way to track every change.": "כניסה ל-GitHub מאפשרת אחסון קוד מסודר, עבודה משותפת חלקה ומעקב אחר כל שינוי.",
    "signing out": "מתבצעת יציאה",
    "signing secret credential id": "מזהה פרטי הגישה של סוד החתימה",
    "signing secret": "סוד חתימה",
    "simple and predictable": "פשוט וצפוי",
    "simple and predictable, cancel anytime": "פשוט וצפוי, אפשר לבטל בכל עת",
    "size": "גודל",
    "skill description": "תיאור המיומנות",
    "skill name": "שם המיומנות",
    "skills": "מיומנויות",
    "skip this": "לדלג על זה",
    "skip to main content": "דילוג לתוכן הראשי",
    "skip": "דילוג",
    "skipped clarifying questions": "שאלות ההבהרה דולגו",
    "skipped": "דולג",
    "small business": "עסקים קטנים",
    "smart transcription": "תמלול חכם",
    "smooth": "חלק",
    "soft": "רך",
    "solid": "רציף",
    "solve different quadratic equations.": "פתרון משוואות ריבועיות שונות.",
    "solve geometry problems with an image": "פתרון בעיות גאומטריה מתוך תמונה",
    "solve geometry": "פתרון בגאומטריה",
    "some api keys failed to restrict.": "הגבלת חלק ממפתחות ה-API נכשלה.",
    "some file types are not supported": "חלק מסוגי הקבצים אינם נתמכים.",
    "some files are too large. only files under 2gb are supported": "חלק מהקבצים גדולים מדי. נתמכים קבצים עד 2GB.",
    "some filetypes are not supported by the selected model": "המודל שנבחר אינו תומך בחלק מסוגי הקבצים.",
    "some keys failed to restrict": "הגבלת חלק מהמפתחות נכשלה",
    "some of your projects have billing or quota tier status issues that affect api access. view your projects to check status details and take action.": "בחלק מהפרויקטים יש בעיות חיוב או מכסה שמשפיעות על הגישה ל-API. הפרטים והטיפול בדף הפרויקטים.",
    "something went wrong on our end. please check your connection and try again.": "אירעה תקלה אצלנו. יש לבדוק את החיבור ולנסות שוב.",
    "something went wrong resolving the comparison. please try again.": "אירעה תקלה בסיום ההשוואה. אפשר לנסות שוב.",
    "something went wrong while loading the agents of this project.": "אירעה תקלה בטעינת הסוכנים של הפרויקט.",
    "something went wrong while loading the environment for this agent.": "אירעה תקלה בטעינת הסביבה של הסוכן.",
    "something went wrong while loading the files for this environment.": "אירעה תקלה בטעינת הקבצים של הסביבה.",
    "something went wrong while loading your history.": "אירעה תקלה בטעינת ההיסטוריה.",
    "something went wrong while verifying your device. check your connection or browser extensions (such as ad blockers) and try again. you can also set up billing to use the paid tier without verification.": "אירעה תקלה באימות המכשיר. יש לבדוק את החיבור או תוספים בדפדפן (כגון חוסמי פרסומות) ולנסות שוב. אפשר גם להגדיר חיוב ולהשתמש ברמה בתשלום בלי אימות.",
    "something went wrong while verifying your device. check your connection or browser extensions (such as ad blockers) and try again.": "אירעה תקלה באימות המכשיר. יש לבדוק את החיבור או תוספים בדפדפן (כגון חוסמי פרסומות) ולנסות שוב.",
    "something went wrong": "אירעה תקלה",
    "something went wrong, please refresh and try again in a few minutes": "אירעה תקלה. יש לרענן ולנסות שוב בעוד כמה דקות",
    "something went wrong, please try logging in again": "אירעה תקלה, יש לנסות להיכנס שוב",
    "something went wrong. please try again later": "אירעה תקלה. אפשר לנסות שוב מאוחר יותר.",
    "something went wrong. please try again": "אירעה תקלה. אפשר לנסות שוב.",
    "something went wrong. please try again.": "אירעה תקלה. אפשר לנסות שוב.",
    "something went wrong. try again": "אירעה תקלה. אפשר לנסות שוב.",
    "song structure": "מבנה השיר",
    "song title": "שם השיר",
    "soothing": "מרגיע",
    "sort": "מיון",
    "sounds great, continue": "נשמע טוב, להמשיך",
    "source / trigger": "מקור / טריגר",
    "source url": "כתובת URL של המקור",
    "source:": "מקור:",
    "sources are provided when a significant portion of the model response comes from a particular source": "מקורות מוצגים כשחלק ניכר מהתשובה מבוסס על מקור מסוים.",
    "sources:": "מקורות:",
    "space": "חלל",
    "spanish": "ספרדית",
    "speaker 1": "דובר 1",
    "speaker 2": "דובר 2",
    "speaker labels": "זיהוי דוברים",
    "speaker settings": "הגדרות הדובר",
    "speaking language partner": "שותף לתרגול שפה",
    "speech and audio": "דיבור ושמע",
    "speech and music": "דיבור ומוזיקה",
    "speech block text": "הטקסט בקטע הדיבור",
    "speech block": "קטע דיבור",
    "speech quality is low": "איכות הדיבור נמוכה",
    "speech to text": "הכתבה קולית",
    "speech": "דיבור",
    "spend cap updated": "תקרת ההוצאה עודכנה",
    "spend": "הוצאות",
    "spinning up remote environment": "הסביבה המרוחקת בהפעלה",
    "split": "פיצול",
    "spreadsheets": "גיליונות אלקטרוניים",
    "standard italian": "איטלקית תקנית",
    "standard project archive": "ארכיון פרויקט רגיל",
    "standard secrets:": "סודות רגילים:",
    "star model": "סימון המודל בכוכב",
    "starred": "מסומן בכוכב",
    "start a chat or vibe code an app": "התחלת שיחה או בניית יישום",
    "start a chat with a model": "התחלת שיחה עם מודל",
    "start a chat with": "שיחה עם",
    "start a new app": "התחלת יישום חדש",
    "start a new chat to insert audio files": "כדי להוסיף קובצי שמע יש להתחיל שיחה חדשה",
    "start a new chat to run": "כדי להריץ יש להתחיל שיחה חדשה",
    "start a new session?": "להתחיל פעילות חדשה?",
    "start a one-time run immediately without changing the schedule": "הרצה חד-פעמית מיידית בלי לשנות את התזמון",
    "start a real-time conversation by typing a prompt": "התחלת שיחה בזמן אמת בכתיבת הנחיה.",
    "start a real-time conversation using your microphone": "התחלת שיחה בזמן אמת באמצעות המיקרופון.",
    "start building in ai studio": "להתחיל לבנות ב-AI Studio",
    "start building": "להתחיל לבנות",
    "start camera sharing": "התחלת שיתוף המצלמה",
    "start creating with media in google ai studio": "יצירה עם מדיה ב-Google AI Studio",
    "start exploring and building with google latest models.": "מתחילים לגלות ולבנות עם המודלים החדשים של Google.",
    "start exploring and building with google's latest models.": "מתחילים לגלות ולבנות עם המודלים החדשים של Google.",
    "start new chat": "התחלת שיחה חדשה",
    "start new stream": "התחלת שידור חדש",
    "start page": "עמוד ראשון",
    "start recording": "התחלת הקלטה",
    "start screen sharing": "התחלת שיתוף המסך",
    "start sketching": "להתחיל לשרטט",
    "start talking live": "התחלת שיחה קולית",
    "start time (e.g., 1m10s)": "זמן התחלה (לדוגמה 1m10s)",
    "start time": "זמן התחלה",
    "start tour": "התחלת הסיור",
    "start typing a prompt to see what our agents can do": "אפשר להתחיל לכתוב כדי לראות מה הסוכנים יודעים לעשות",
    "start typing a prompt to see what our models can do": "אפשר להתחיל לכתוב כדי לראות מה המודלים יודעים לעשות",
    "start typing a prompt": "אפשר להתחיל לכתוב כאן",
    "start typing email addresses here": "כאן כותבים כתובות דוא״ל",
    "start using live api in google ai studio": "שימוש ב-Live API ב-Google AI Studio",
    "start with a template": "להתחיל מתבנית",
    "start": "התחלה",
    "started": "התחיל",
    "starter prompts": "הנחיות פתיחה",
    "starter tier": "הרמה ההתחלתית",
    "starting preview": "הפעלת התצוגה המקדימה",
    "starting": "מתחיל",
    "starts a new billed session": "מתחיל שיחה חדשה בתשלום",
    "starts and ends with a letter or number": "מתחיל ומסתיים באות או בספרה",
    "stateful features": "יכולות תלויות מצב",
    "static": "קבוע",
    "status": "מצב",
    "stay in control of monthly costs": "שליטה בעלויות החודשיות",
    "stay in temporary chat": "להישאר בשיחה זמנית",
    "step": "שלב",
    "sticky scroll": "כותרות נדבקות",
    "still generating": "היצירה נמשכת",
    "still running": "עדיין בהרצה",
    "still waiting for response. you can keep waiting, or stop and retry": "עדיין ממתין לתשובה. אפשר להמשיך להמתין, או לעצור ולנסות שוב.",
    "stop camera sharing": "הפסקת שיתוף המצלמה",
    "stop composing": "עצירת ההלחנה",
    "stop editing": "סיום העריכה",
    "stop generating": "עצירת היצירה",
    "stop generation before creating a new chat": "לפני יצירת שיחה חדשה יש לעצור את היצירה",
    "stop preview": "סגירת התצוגה המקדימה",
    "stop recording": "עצירת ההקלטה",
    "stop screen sharing": "הפסקת שיתוף המסך",
    "stop sequences": "רצפי עצירה",
    "stop sharing with google": "הפסקת השיתוף עם Google",
    "stop transcribing": "עצירת התמלול",
    "stop voice input": "עצירת הקלט הקולי",
    "stop": "עצירה",
    "stopped": "נעצר",
    "storage is enabled for both generatecontent api (standard gemini api) and interactions api.": "האחסון פעיל גם ב-GenerateContent API (הממשק הרגיל) וגם ב-Interactions API.",
    "storage": "אחסון",
    "store data in a relational database": "שמירת נתונים במסד נתונים טבלאי",
    "store subdomain": "תת-הדומיין של החנות",
    "storyteller": "מספר סיפורים",
    "stream ended": "השידור הסתיים.",
    "stream is live": "השידור פעיל",
    "stream my webcam": "שידור מהמצלמה",
    "stream video file": "הזרמת קובץ וידאו",
    "stream webcam": "שידור מהמצלמה",
    "stream": "שידור חי",
    "strikethrough": "קו חוצה",
    "stroke width": "עובי הקו",
    "structured outputs": "פלט מובנה",
    "studio classics": "הקולות הקלאסיים",
    "style": "סגנון",
    "styled map with open hours and filters": "מפה מעוצבת עם שעות פתיחה ומסננים",
    "submit answer": "שליחת התשובה",
    "submit bug": "שליחת דיווח",
    "submit design selection": "שליחת בחירת העיצוב",
    "submit design selection, image changes": "שליחת בחירת העיצוב ושינויי התמונות",
    "submit design variation": "שליחת גרסת העיצוב",
    "submit feedback": "שליחת המשוב",
    "submit image changes": "שליחת שינויי התמונות",
    "submit prompt key": "מקש השליחה",
    "submit request": "שליחת בקשה",
    "submit style changes": "שליחת שינויי הסגנון",
    "submit style changes, design selection": "שליחת שינויי הסגנון ובחירת העיצוב",
    "submit style changes, design selection, image changes": "שליחת שינויי הסגנון, בחירת העיצוב ושינויי התמונות",
    "submit style changes, image changes": "שליחת שינויי הסגנון והתמונות",
    "submit vote": "שליחת הבחירה",
    "submit": "שליחה",
    "submit: cmd + enter newline: enter": "שליחה: Cmd + Enter, שורה חדשה: Enter",
    "submit: ctrl + enter newline: enter": "שליחה: Ctrl + Enter, שורה חדשה: Enter",
    "submit: enter newline: shift + enter": "שליחה: Enter, שורה חדשה: Shift + Enter",
    "submitting changes": "השינויים בשליחה…",
    "submitting this feedback report will send the following information to google:": "שליחת הדיווח תעביר ל-Google את המידע הבא:",
    "subscription billing dashboard": "לוח חיובים למנויים",
    "succeeded": "הצליח",
    "success rate": "שיעור ההצלחה",
    "success": "הצלחה",
    "successfully imported": "הייבוא הושלם",
    "successfully pulled": "השינויים נמשכו בהצלחה",
    "successfully pushed & merged": "השינויים נדחפו ומוזגו בהצלחה",
    "successfully pushed to github": "הדחיפה ל-GitHub הושלמה.",
    "successfully restricted": "הוגבלו בהצלחה",
    "successfully saved changes": "השינויים נשמרו",
    "successfully upgraded database tier. here are your next steps.": "רמת מסד הנתונים שודרגה בהצלחה. אלה השלבים הבאים.",
    "suggest an app": "הצעה ליישום",
    "suggested changes": "שינויים מוצעים",
    "suggesting edits": "הצעות לעריכה",
    "suggestions": "הצעות",
    "summarize & extract action items": "סיכום וחילוץ משימות",
    "summarize, review, or draft": "סיכום, בדיקה או טיוטה",
    "sun": "א׳",
    "sunday": "יום ראשון",
    "support case #": "פניית תמיכה מס׳",
    "support": "תמיכה",
    "surprise me": "הפתעה",
    "suspicious activity was detected on your project. secure your credentials.": "זוהתה פעילות חשודה בפרויקט. יש לאבטח את פרטי הגישה.",
    "switch account": "החלפת חשבון",
    "switch anytime": "אפשר להחליף בכל עת",
    "switch api version": "החלפת גרסת ה-API",
    "switch between chat, preview, artifacts, and more from the new bottom bar.": "מעבר בין השיחה, התצוגה המקדימה, התוצרים ועוד מהסרגל התחתון החדש.",
    "switch camera": "החלפת מצלמה",
    "switch conversation view": "החלפת תצוגת השיחה",
    "switch github account": "החלפת חשבון GitHub",
    "switch interaction view": "החלפת תצוגת האינטראקציה",
    "switch model?": "להחליף מודל?",
    "switch project": "החלפת פרויקט",
    "switch to a paid google ai plan": "מעבר לתוכנית Google AI בתשלום",
    "switch to a paid google ai pro or ultra plan to unlock frontier models.": "כדי להשתמש במודלים המתקדמים יש לעבור לתוכנית Google AI Pro או Ultra בתשלום.",
    "switch to a paid plan": "מעבר לתוכנית בתשלום",
    "switch to agent default": "מעבר לברירת המחדל של הסוכן",
    "switch to an account": "לעבור לחשבון",
    "switch to bar chart": "מעבר לתרשים עמודות",
    "switch to line chart": "מעבר לתרשים קווי",
    "switch to pay as you go": "מעבר לתשלום לפי שימוש",
    "switch to postpay": "מעבר לחיוב בדיעבד",
    "switch to prepay": "מעבר לתשלום מראש",
    "switch to production": "מעבר לסביבת הייצור",
    "switch to your google ai plan": "מעבר לתוכנית Google AI שלך",
    "switch to your subscription": "מעבר למינוי שלך",
    "switching to this agent will cancel the active interaction": "מעבר לסוכן הזה יבטל את האינטראקציה הפעילה.",
    "switching to this model will cancel the active interaction and remove unsupported content (": "מעבר למודל הזה יבטל את הפעולה הנוכחית ויסיר תוכן שאינו נתמך (",
    "switching to this model will cancel the active interaction": "מעבר למודל הזה יבטל את האינטראקציה הפעילה.",
    "switching to this model will remove unsupported content (": "מעבר למודל הזה יסיר תוכן שאינו נתמך (",
    "switching to this model will start a new chat": "מעבר למודל הזה יתחיל שיחה חדשה.",
    "switching to this model will start a new chat. content in current chat will be lost": "מעבר למודל הזה יתחיל שיחה חדשה. תוכן השיחה הנוכחית יימחק.",
    "sync changes to your app to a repository on github": "סנכרון השינויים ביישום למאגר ב-GitHub",
    "sync status": "מצב הסנכרון",
    "sync system instructions on both sides": "סנכרון הנחיות המערכת בשני הצדדים",
    "sync system instructions": "סנכרון הנחיות המערכת",
    "sync to a new repository": "סנכרון למאגר חדש",
    "sync to a repository": "סנכרון למאגר",
    "sync to github": "סנכרון ל-GitHub",
    "sync your ai studio apps with github": "סנכרון יישומי AI Studio עם GitHub",
    "sync": "סנכרון",
    "system font": "גופן המערכת",
    "system instruction deleted": "הנחיית המערכת נמחקה",
    "system instruction": "הנחיית מערכת",
    "system instructions are not supported for this model": "המודל אינו תומך בהנחיות מערכת",
    "system instructions cannot be updated while a stream is active": "אי אפשר לעדכן הנחיות מערכת בזמן שידור פעיל",
    "system instructions cannot exceed 100000 characters": "הנחיות המערכת מוגבלות ל-100,000 תווים",
    "system instructions preview": "תצוגה מקדימה של הנחיות המערכת",
    "system instructions template": "תבנית הנחיות מערכת",
    "system instructions": "הנחיות מערכת",
    "system prompt": "הנחיית מערכת",
    "system": "לפי המערכת",
    "table of contents": "תוכן העניינים",
    "tablet": "טאבלט",
    "take a picture and insert it into your prompt.": "צילום תמונה והוספתה להנחיה.",
    "take a quick tour of ai studio": "סיור קצר ב-AI Studio",
    "take a quick tour": "סיור קצר",
    "take action": "טיפול",
    "take photo": "צילום",
    "take screenshot": "צילום מסך",
    "taking screenshot": "המסך בצילום…",
    "taking shape": "מתגבש",
    "talk in real time over voice, camera, or screen share. show what you're working on and interrupt anytime": "שיחה בזמן אמת בקול, במצלמה או בשיתוף מסך. אפשר להראות על מה עובדים ולהתערב בכל עת.",
    "talk": "דיבור",
    "tap": "הקשה",
    "target context size": "גודל הקשר רצוי",
    "target language": "שפת היעד",
    "task / prompt": "משימה / הנחיה",
    "task for video generation": "משימה ליצירת סרטון",
    "task type for generation": "סוג משימת היצירה",
    "task": "משימה",
    "tech news website": "אתר חדשות טכנולוגיה",
    "tech support": "תמיכה טכנית",
    "tell us more about what happened": "פרטים נוספים על מה שקרה",
    "tell us what went wrong so we can improve.": "כאן אפשר לספר מה השתבש, כדי שנשתפר.",
    "tell us what went wrong": "מה השתבש?",
    "temperature is set at the most performant value for this model": "הטמפרטורה קבועה בערך המיטבי למודל הזה",
    "temperature": "טמפרטורה",
    "template categories": "קטגוריות התבניות",
    "template preview": "תצוגת התבנית",
    "templates": "תבניות",
    "temporary chat is not available for omni": "שיחה זמנית אינה זמינה ב-Omni",
    "temporary chat is not available for veo": "שיחה זמנית אינה זמינה ב-Veo",
    "temporary chat is not supported": "שיחה זמנית אינה נתמכת",
    "temporary chat": "שיחה זמנית",
    "terms of service": "תנאי שימוש",
    "terms": "תנאים",
    "test if ai knows which number is bigger": "בדיקה אם המודל יודע איזה מספר גדול יותר",
    "test our flagship reasoning model": "התנסות במודל החשיבה המוביל",
    "test out our most advanced and newest models": "התנסות במודלים החדשים והמתקדמים ביותר שלנו.",
    "testing the app": "בדיקת היישום",
    "text color": "צבע הטקסט",
    "text from this file will be added to the prompt": "הטקסט מהקובץ יתווסף להנחיה.",
    "text only": "טקסט בלבד",
    "text safety settings": "הגדרות בטיחות לטקסט",
    "text that stops model generation": "טקסט שעוצר את היצירה",
    "text to speech": "טקסט לדיבור",
    "text wrapping": "גלישת שורות",
    "text": "טקסט",
    "text-out models": "מודלים עם פלט טקסט",
    "text-to-speech": "המרת טקסט לדיבור",
    "thanks for your feedback!": "תודה על המשוב!",
    "that can access it.": "שיש לו גישה אליו.",
    "that can edit it.": "שיכול לערוך אותו.",
    "that scale with your api usage tier": "שגדלות עם רמת השימוש שלך ב-API",
    "the api key referenced by this session is no longer available.": "מפתח ה-API של הפעילות הזו אינו זמין עוד.",
    "the app failed to package, please try again": "אריזת היישום נכשלה. אפשר לנסות שוב",
    "the app may not work properly without these permissions.": "ייתכן שהיישום לא יפעל כראוי בלי ההרשאות האלה.",
    "the app requests access to the following permissions:": "היישום מבקש את ההרשאות הבאות:",
    "the billing account type is inactive or unsupported.": "סוג חשבון החיוב אינו פעיל או אינו נתמך.",
    "the build agent timed out while working on your task.": "סוכן הבנייה חרג מהזמן שהוקצב למשימה.",
    "the build failed. please check your files.": "הבנייה נכשלה. כדאי לבדוק את הקבצים.",
    "the build timed out. please verify your files.": "הבנייה נמשכה זמן רב מדי. כדאי לבדוק את הקבצים.",
    "the cloud environment failed to provision. please restart the applet.": "הקמת סביבת הענן נכשלה. יש להפעיל מחדש את היישום.",
    "the current model doesn't support files of this type": "המודל הנוכחי אינו תומך בקבצים מהסוג הזה.",
    "the current model doesn't support images": "המודל הנוכחי אינו תומך בתמונות.",
    "the dev server didn't start, please fix it": "שרת הפיתוח לא עלה, יש לתקן זאת",
    "the dev server didn't start.": "שרת הפיתוח לא עלה.",
    "the development container ran out of memory.": "נגמר הזיכרון בסביבת הפיתוח.",
    "the execution failed.": "ההרצה נכשלה.",
    "the execution timed out.": "ההרצה נמשכה זמן רב מדי.",
    "the fastest way to build with gemini.": "הדרך המהירה ביותר לבנות עם Gemini.",
    "the following keys have not used the gemini api service in the last 90 days.": "המפתחות האלה לא שימשו ל-Gemini API ב-90 הימים האחרונים.",
    "the following keys have used only the gemini api service in the past 90 days.": "המפתחות האלה שימשו רק ל-Gemini API ב-90 הימים האחרונים.",
    "the following keys have used the gemini api and other services in the past 90 days.": "המפתחות האלה שימשו ל-Gemini API ולשירותים אחרים ב-90 הימים האחרונים.",
    "the following settings are available for your code editor.": "אלה ההגדרות הזמינות לעורך הקוד.",
    "the google ai studio github app is not installed on this github account yet.": "יישום GitHub של Google AI Studio עדיין לא מותקן בחשבון הזה.",
    "the graph shows gemini api spend across both": "התרשים מציג את ההוצאה על Gemini API גם בחיוב",
    "the id of your app": "מזהה היישום שלך",
    "the ids of tasks you executed in this session": "מזהי המשימות שהורצו בשיחה הזו",
    "the input image conflicts with our safety policies. please try again with a different image": "התמונה אינה עומדת במדיניות הבטיחות. אפשר לנסות תמונה אחרת.",
    "the model made too many consecutive tool calls. narrow your prompt or use system instructions to limit tool use.": "המודל ביצע קריאות רבות מדי לכלים ברצף. כדאי לצמצם את ההנחיה, או להגביל את השימוש בכלים בהנחיות המערכת.",
    "the number of items must not exceed": "מספר הפריטים המרבי הוא",
    "the number of results can not be changed": "אי אפשר לשנות את מספר התוצאות",
    "the oldest logs are automatically deleted on a rolling basis according to the selected retention timeframe below, or sooner if the storage limit is reached.": "היומנים הישנים ביותר נמחקים אוטומטית באופן שוטף, לפי משך השמירה שנבחר למטה, או מוקדם יותר אם מגיעים למגבלת האחסון.",
    "the output resolution of the generated media": "רזולוציית הפלט של המדיה שנוצרת",
    "the project will be removed from google ai studio, but will remain in google cloud. you can add it back by importing it into google ai studio.": "הפרויקט יוסר מ-Google AI Studio אך יישאר ב-Google Cloud. אפשר להחזיר אותו באמצעות ייבוא.",
    "the prompt": "ההנחיה",
    "the published cloud run service connected to this app will also be deleted.": "גם שירות Cloud Run שמחובר ליישום הזה יימחק.",
    "the ratio of width to height of the generated image": "היחס בין הרוחב לגובה של התמונה שנוצרת",
    "the request timed out. please try again.": "זמן הבקשה פג. אפשר לנסות שוב.",
    "the selected model can't use this prompt's attachments": "המודל שנבחר אינו יכול להשתמש בקבצים שצורפו להנחיה",
    "the selected model does not support agentic video understanding. please choose another mode or switch to a supported model.": "המודל שנבחר אינו תומך בניתוח סרטונים עצמאי. יש לבחור מצב אחר או מודל נתמך.",
    "the selected model does not support agentic video understanding. please disable the toggle or switch to a supported model.": "המודל שנבחר אינו תומך בניתוח סרטונים עצמאי. יש לכבות את האפשרות או לבחור מודל נתמך.",
    "the selected model does not support automatic video processing. please choose another mode or switch to a supported model.": "המודל שנבחר אינו תומך בעיבוד סרטונים אוטומטי. יש לבחור מצב אחר או מודל נתמך.",
    "the selected model does not support static video processing. please choose another mode or switch to a supported model.": "המודל שנבחר אינו תומך בעיבוד סרטונים קבוע. יש לבחור מצב אחר או מודל נתמך.",
    "the session ended before its task started.": "הפעילות הסתיימה לפני שהמשימה התחילה.",
    "the specified model was not recognized. the default model will be used": "המודל לא זוהה. ייעשה שימוש במודל ברירת המחדל.",
    "the text that the model will speak out. for best results, the transcript topic and writing style should match your directions.": "הטקסט שהמודל יקריא. לתוצאות מיטביות, הנושא וסגנון הכתיבה צריכים להתאים להכוונה.",
    "the text wraps around the edges of the editor.": "הטקסט גולש לשורה הבאה בקצה העורך.",
    "the upgrade process took too long.": "השדרוג נמשך זמן רב מדי.",
    "the webrtc connection failed.": "חיבור WebRTC נכשל.",
    "theme": "ערכת צבעים",
    "there are changes in both google ai studio and github": "יש שינויים גם ב-Google AI Studio וגם ב-GitHub",
    "there are errors with your file uploads.": "אירעו שגיאות בהעלאת הקבצים.",
    "there is a chance the import might fail. if there are errors, ask gemini for help.": "ייתכן שהייבוא ייכשל. אם יופיעו שגיאות, אפשר לבקש עזרה מ-Gemini.",
    "there is no billing currently set up for this project": "לא הוגדר חיוב לפרויקט הזה",
    "there was an issue while sharing your applet.": "אירעה תקלה בשיתוף היישום.",
    "there's no change on github. you can push changes to github and merge": "אין שינוי ב-GitHub. אפשר לדחוף אליו את השינויים ולמזג",
    "these are the existing files in the app:": "אלה הקבצים הקיימים ביישום:",
    "these details are visible to users on an app's oauth consent screen.": "הפרטים האלה מוצגים למשתמשים במסך ההסכמה של OAuth.",
    "thinking and search activity": "פעילות חשיבה וחיפוש",
    "thinking budget": "היקף החשיבה",
    "thinking level set to": "רמת החשיבה נקבעה ל",
    "thinking level": "רמת חשיבה",
    "thinking mode": "מצב חשיבה",
    "thinking summaries": "תקצירי חשיבה",
    "thinking": "חשיבה",
    "this account has been switched to prepay": "החשבון הועבר לתשלום מראש",
    "this account is required to use prepay billing": "החשבון הזה מחויב בתשלום מראש",
    "this account is required to use prepay billing. switch now and purchase credits to prevent service disruption.": "החשבון הזה מחויב בתשלום מראש. כדי למנוע הפסקת שירות יש לעבור כעת ולרכוש קרדיטים.",
    "this action cannot be undone.": "אי אפשר לבטל את הפעולה.",
    "this action will cancel the integration setup and discard your configurations. it cannot be undone.": "הפעולה תבטל את הגדרת השילוב ותמחק את ההגדרות. אי אפשר לשחזר אותן.",
    "this agent runs code, takes real actions, and can use high tokens. you can stop a run at any time or": "הסוכן מריץ קוד, מבצע פעולות אמיתיות ועשוי לצרוך אסימונים רבים. אפשר לעצור הרצה בכל עת, או",
    "this agent runs code, takes real actions, and can use high tokens. you can stop a run at any time.": "הסוכן מריץ קוד, מבצע פעולות ממשיות ועשוי לצרוך אסימונים רבים. אפשר לעצור את ההרצה בכל רגע.",
    "this app has been suspended for violation of our policies.": "היישום הושעה בשל הפרת כללי המדיניות שלנו.",
    "this app is from another developer": "היישום הזה הוא של מפתח אחר",
    "this app is no longer published": "היישום אינו מפורסם עוד",
    "this app requests access to": "היישום מבקש גישה אל",
    "this app uses a gemini api key. share only with trusted users to prevent key exposure and unexpected usage charges.": "היישום משתמש במפתח Gemini API. כדי למנוע חשיפה של המפתח וחיובים לא צפויים, יש לשתף רק עם משתמשים מהימנים.",
    "this app uses a legacy gemini api configuration. click update so ai studio can automatically update your app's code.": "היישום משתמש בהגדרה ישנה של Gemini API. לחיצה על ״עדכון״ תאפשר ל-AI Studio לעדכן את הקוד אוטומטית.",
    "this app uses legacy google drive storage": "היישום משתמש באחסון הישן ב-Google Drive",
    "this app was developed by another user. be cautious and only continue with apps you trust. don't share personal or sensitive information, such as passwords or payment details. anyone with this public link can access and edit shared data.": "היישום פותח בידי משתמש אחר. יש לנקוט זהירות ולהמשיך רק ביישומים מהימנים. אין לשתף מידע אישי או רגיש, כגון סיסמאות או פרטי תשלום. כל מי שיש לו קישור ציבורי זה יכול לגשת לנתונים המשותפים ולערוך אותם.",
    "this app was developed by another user. it may be inaccurate or unsafe.": "היישום פותח בידי משתמש אחר. ייתכן שאינו מדויק או אינו בטוח.",
    "this app was suspended for violations of": "היישום הושעה בשל הפרה של",
    "this aspect ratio is not supported with the selected resolution": "יחס הרוחב-גובה אינו נתמך ברזולוציה שנבחרה",
    "this binary file cannot be previewed inline.": "אי אפשר להציג כאן תצוגה מקדימה של קובץ בינארי.",
    "this conversation has ended. please start a new chat to continue": "השיחה הסתיימה. כדי להמשיך יש להתחיל שיחה חדשה.",
    "this dataset is shared with google and may be used for product development and improvement.": "מערך הנתונים משותף עם Google וייתכן שישמש לפיתוח ולשיפור מוצרים.",
    "this domain is used in another rule.": "הדומיין הזה כבר מופיע בכלל אחר.",
    "this environment could not be found and may have been deleted after 7 days of inactivity.": "הסביבה לא נמצאה. ייתכן שנמחקה אחרי 7 ימים ללא פעילות.",
    "this environment could not be found.": "הסביבה לא נמצאה.",
    "this environment does not reference any credentials.": "הסביבה הזו אינה מפנה לפרטי גישה.",
    "this environment has been inactive for over 7 days and may be deleted soon.": "הסביבה לא פעילה יותר מ-7 ימים ועשויה להימחק בקרוב.",
    "this environment has expired, so files can't be added or changed.": "תוקף הסביבה פג, ולכן אי אפשר להוסיף או לשנות קבצים.",
    "this feature enables the model to choose to not respond to audio that's not relevant to the ongoing conversation": "מאפשר למודל לבחור שלא להגיב לקול שאינו קשור לשיחה",
    "this file cannot be previewed inline.": "אי אפשר להציג כאן תצוגה מקדימה של הקובץ הזה.",
    "this file exceeds the 2 mb preview limit.": "הקובץ חורג ממגבלת 2MB לתצוגה מקדימה.",
    "this integration requires firebase ai logic.": "השילוב הזה דורש Firebase AI Logic.",
    "this integration requires firebase authentication. by clicking enable,": "השילוב הזה דורש אימות Firebase. לחיצה על הפעלה מהווה",
    "this integration requires firebase authentication. by enabling,": "השילוב הזה דורש אימות Firebase. הפעלה מהווה",
    "this interaction does not exist for this agent or was deleted.": "האינטראקציה אינה קיימת אצל הסוכן הזה, או שנמחקה.",
    "this is taking a while": "זה נמשך זמן מה",
    "this key has been blocked from using gemini api for security purposes. please create a new api key.": "המפתח נחסם לשימוש ב-Gemini API מטעמי אבטחה. יש ליצור מפתח API חדש.",
    "this key has been blocked from using gemini api for security purposes.": "המפתח נחסם לשימוש ב-Gemini API מטעמי אבטחה.",
    "this key is already linked, please choose another key to continue.": "המפתח כבר מקושר. להמשך יש לבחור מפתח אחר.",
    "this key is required for the current session and must stay linked.": "המפתח נדרש לפעילות הנוכחית וחייב להישאר מקושר.",
    "this key's access to any other google cloud services. ensure no production apps rely on this key for other services.": "את הגישה של המפתח לכל שאר שירותי Google Cloud. יש לוודא שאין יישומים פעילים שמסתמכים על המפתח לשירותים אחרים.",
    "this list is shared across all apps in this project.": "הרשימה משותפת לכל היישומים בפרויקט.",
    "this list only shows api keys for projects imported into google ai studio. import other projects to manage their associated api keys. you can also create a new api key above.": "מוצגים כאן רק מפתחות של פרויקטים שיובאו ל-Google AI Studio. כדי לנהל מפתחות של פרויקטים אחרים יש לייבא אותם. אפשר גם ליצור מפתח API חדש למעלה.",
    "this model doesn't support developer instructions": "המודל אינו תומך בהנחיות מפתח",
    "this model doesn't support system instructions": "המודל אינו תומך בהנחיות מערכת",
    "this model generates one image at a time": "המודל הזה יוצר תמונה אחת בכל פעם",
    "this model is no longer available. refresh to update available models.": "המודל הזה אינו זמין עוד. רענון הדף יעדכן את רשימת המודלים.",
    "this model is not stable and may not be suitable for production use.": "המודל אינו יציב וייתכן שאינו מתאים לשימוש בסביבת ייצור.",
    "this model is not supported by gemini api": "המודל הזה אינו נתמך ב-Gemini API",
    "this model requires a paid api key to use. please select an api key": "המודל דורש מפתח API בתשלום. יש לבחור מפתח API.",
    "this model requires a paid google ai plan or a paid api key": "המודל דורש תוכנית Google AI בתשלום או מפתח API בתשלום.",
    "this model requires a paid google ai plan": "המודל דורש תוכנית Google AI בתשלום.",
    "this model requires a paid google ai ultra plan or a paid api key": "המודל דורש תוכנית Google AI Ultra או מפתח API בתשלום.",
    "this model requires a paid google ai ultra plan": "המודל דורש תוכנית Google AI Ultra בתשלום.",
    "this model will be used for chat.": "המודל הזה ישמש לשיחה.",
    "this month": "החודש",
    "this notification is blocking.": "ההודעה הזו עוצרת את ההמשך.",
    "this option failed to generate": "יצירת האפשרות הזו נכשלה",
    "this option only works with 720p resolution": "האפשרות פועלת רק ברזולוציה של 720p",
    "this option only works with 8s duration": "האפשרות פועלת רק במשך של 8 שניות",
    "this plan is under review": "התוכנית בבדיקה",
    "this project has an active builder pass and is linked to this app. remix this app to use a separate project with paid billing.": "לפרויקט יש Builder Pass פעיל והוא מקושר ליישום הזה. כדי להשתמש בפרויקט נפרד עם חיוב, יש ליצור רמיקס של היישום.",
    "this project has an active builder pass. select or create a separate project to set up billing and publish your app.": "לפרויקט יש Builder Pass פעיל. כדי להגדיר חיוב ולפרסם את היישום יש לבחור או ליצור פרויקט נפרד.",
    "this project is already imported.": "הפרויקט הזה כבר יובא.",
    "this repo will be discoverable by everyone on github.com": "כל אחד יוכל למצוא את המאגר ב-GitHub.com",
    "this resolution is not supported with the selected aspect ratio": "הרזולוציה אינה נתמכת ביחס הרוחב-גובה שנבחר",
    "this response was blocked by safety filters. try rephrasing your prompt.": "התשובה נחסמה על ידי מסנני הבטיחות. אפשר לנסות לנסח את ההנחיה אחרת.",
    "this secret will be visible to others.": "הסוד הזה יהיה גלוי לאחרים.",
    "this shared app uses legacy google drive storage, which is being deprecated.": "היישום המשותף משתמש באחסון הישן ב-Google Drive, שהתמיכה בו תופסק.",
    "this shared app uses legacy google drive storage. create a personal copy in ai studio's new storage system to edit, remix, and unlock new full-stack features.": "היישום המשותף משתמש באחסון הישן ב-Google Drive. כדי לערוך אותו, ליצור רמיקס ולהשתמש ביכולות Full-stack חדשות, יש ליצור עותק אישי באחסון החדש של AI Studio.",
    "this tool is not compatible with the current active tools": "הכלי אינו תואם לכלים הפעילים כרגע.",
    "this will clear your current session, including any generated audio and prompt changes.": "הפעילות הנוכחית תנוקה, כולל השמע שנוצר והשינויים בהנחיה.",
    "thought for": "חשיבה במשך",
    "thought preview": "תצוגה מקדימה של החשיבה",
    "thought tokens:": "אסימוני חשיבה:",
    "thought": "מחשבה",
    "thoughts": "מהלך החשיבה",
    "thu": "ה׳",
    "thumbnail": "תמונה ממוזערת",
    "thumbs down feedback": "משוב שלילי",
    "thumbs up feedback": "משוב חיובי",
    "thursday": "יום חמישי",
    "tier 1": "רמה 1",
    "tier 2": "רמה 2",
    "tier 3": "רמה 3",
    "tier 4": "רמה 4",
    "tier 5": "רמה 5",
    "tighten & edit prose": "הידוק ועריכה של טקסט",
    "tighten narrative flow": "הידוק רצף הסיפור",
    "time range": "טווח זמן",
    "time to first token:": "זמן עד האסימון הראשון:",
    "time zone": "אזור זמן",
    "time": "שעה",
    "timed out": "תם הזמן הקצוב",
    "timeout": "זמן קצוב",
    "timestamps": "חותמות זמן",
    "timezone": "אזור זמן",
    "tip illustration": "איור לטיפ",
    "title updated": "הכותרת עודכנה",
    "title": "כותרת",
    "to (end page)": "עד עמוד",
    "to (end time)": "עד זמן",
    "to access without search grounding, please use the api directly.": "כדי לעבוד בלי ביסוס על החיפוש, יש להשתמש ישירות ב-API.",
    "to change api keys, clear the chat and start a new stream first": "להחלפת מפתח API יש קודם לנקות את השיחה ולהתחיל שידור חדש",
    "to change this setting, disconnect the stream first": "כדי לשנות את ההגדרה יש לנתק תחילה את השידור.",
    "to change tools, clear the chat and start a new stream first": "להחלפת כלים יש קודם לנקות את השיחה ולהתחיל שידור חדש",
    "to constrain the model output. see the": "כדי להגביל את פלט המודל. מידע נוסף ב",
    "to explore more voices.": "כדי לגלות קולות נוספים.",
    "to get started at no cost.": "ולהתחיל ללא עלות.",
    "to get started, connect to your figma account. then copy a link to a frame from figma and paste it in your chat within ai studio build.": "כדי להתחיל, יש להתחבר לחשבון Figma, להעתיק קישור למסגרת ולהדביק אותו בשיחה בתוך AI Studio Build.",
    "to get started, connect your github account, then select a repository to import. you can also open the github panel in the app editor to push changes from google ai studio to the selected branch of your repository.": "כדי להתחיל, יש לחבר את חשבון GitHub ולבחור מאגר לייבוא. אפשר גם לפתוח את לוח GitHub בעורך היישומים ולדחוף שינויים מ-Google AI Studio לענף הנבחר במאגר.",
    "to give you better performance and unlock new full-stack features, we're upgrading how apps are stored.": "כדי לשפר את הביצועים ולאפשר יכולות Full-stack חדשות, אנחנו משדרגים את אופן האחסון של היישומים.",
    "to learn more about the limits associated with each tier.": ".",
    "to monitor costs.": ".",
    "to open your application.": "כדי לפתוח את היישום.",
    "to pin card.": "תצמיד את הכרטיס.",
    "to publish your app, click below to migrate your app to ai studio's new storage system.": "כדי לפרסם את היישום, יש להעביר אותו לאחסון החדש של AI Studio בלחיצה למטה.",
    "to purchase credits, go to the billing page and select buy credits.": "לרכישת קרדיטים יש לעבור לדף החיוב ולבחור ברכישת קרדיטים.",
    "to remove the 100 test user limit, verify your brand in the": "כדי להסיר את המגבלה של 100 משתמשי בדיקה, יש לאמת את המותג ב",
    "to use builder pass with this project, verify using a mobile device (you may be asked to scan a qr code with your phone).": "כדי להשתמש ב-Builder Pass בפרויקט הזה יש לבצע אימות במכשיר נייד (ייתכן שתידרש סריקת קוד QR בטלפון).",
    "to use the gemini api free tier with this project, verify using a mobile device (you may be asked to scan a qr code with your phone), or set up billing to use the paid tier.": "כדי להשתמש ברמה החינמית של Gemini API בפרויקט הזה יש לבצע אימות במכשיר נייד (ייתכן שתידרש סריקת קוד QR בטלפון), או להגדיר חיוב ולהשתמש ברמה בתשלום.",
    "to view apps stored in drive.": "כדי לראות יישומים ששמורים ב-Drive.",
    "to work properly. do you want to allow": "כדי לפעול כראוי. לאשר",
    "to": "עד",
    "today": "היום",
    "toggle advanced execution settings": "הצגה או הסתרה של הגדרות ביצוע מתקדמות",
    "toggle api key visibility": "הצגה או הסתרה של מפתח ה-API",
    "toggle array": "הפעלה או כיבוי של מערך",
    "toggle audio playback": "הפעלה או עצירה של השמע",
    "toggle popover": "פתיחה או סגירה של החלונית",
    "toggle raw mode": "הצגה או הסתרה של הפלט הגולמי",
    "toggle required": "הפעלה או כיבוי של שדה חובה",
    "toggle run settings panel": "הצגה או הסתרה של לוח הגדרות ההרצה",
    "toggle run settings": "הצגה או הסתרה של הגדרות ההרצה",
    "toggle secret visibility": "הצגה או הסתרה של הסוד",
    "toggle thinking budget between auto and manual": "מעבר בין היקף חשיבה אוטומטי לידני",
    "toggle thinking mode": "הפעלה או כיבוי של מצב החשיבה",
    "toggle trigger status": "הפעלה או השהיה של הטריגר",
    "toggle video sound": "הפעלה או השתקה של הסרטון",
    "toggle viewing raw output": "הצגה או הסתרה של הפלט הגולמי",
    "toggle visibility": "הצגה או הסתרה",
    "token budget": "תקציב אסימונים",
    "token cap": "תקרת אסימונים",
    "token count failed": "ספירת האסימונים נכשלה",
    "token count tooltip": "הסבר על ספירת האסימונים",
    "token counting": "ספירת אסימונים",
    "token limit per session": "מגבלת אסימונים לשיחה",
    "token prefix": "קידומת האסימון",
    "token url is required": "נדרשת כתובת לקבלת אסימון",
    "token url must use http or https": "הכתובת חייבת להתחיל ב-http או ב-https",
    "token url": "כתובת URL לקבלת אסימון",
    "token usage of the last turn": "שימוש באסימונים בהודעה האחרונה",
    "token usage:": "שימוש באסימונים:",
    "tokens in / out": "אסימונים: קלט / פלט",
    "tokens per second:": "אסימונים לשנייה:",
    "tokens": "אסימונים",
    "tone changer": "שינוי סגנון",
    "too many sessions right now. try again in a minute.": "יש כרגע יותר מדי פעילויות. אפשר לנסות שוב בעוד דקה.",
    "too slow": "איטי מדי",
    "tool activity": "פעילות הכלים",
    "tool billing information": "מידע על חיוב הכלים",
    "tool limit reached": "הגעת למגבלת הכלים",
    "tool retrieval": "אחזור כלים",
    "tool use tokens:": "אסימוני שימוש בכלים:",
    "tool use": "שימוש בכלים",
    "tool": "כלי",
    "tools are not available for this model": "הכלים אינם זמינים במודל הזה",
    "tools are not supported for this model": "המודל אינו תומך בכלים",
    "tools menu": "תפריט הכלים",
    "tools not available for this model": "הכלים אינם זמינים במודל הזה",
    "tools": "כלים",
    "tools, 1 tool active": "כלים, כלי אחד פעיל",
    "top k value": "ערך Top K",
    "top margin": "שוליים מלמעלה",
    "top padding": "ריווח פנימי מלמעלה",
    "total api errors": "סך שגיאות ה-API",
    "total api requests": "סך הבקשות ל-API",
    "total cost:": "עלות כוללת:",
    "total input tokens": "סך אסימוני הקלט",
    "total output tokens": "סך אסימוני הפלט",
    "total requests": "סך הבקשות",
    "total tokens": "סך האסימונים",
    "total": "סך הכול",
    "tour in progress": "הסיור פעיל",
    "tpm limit is temporarily unavailable while we update reporting, though your api traffic is unaffected. if you're hitting rate limits,": "נתוני TPM אינם זמינים זמנית בשל עדכון הדיווח, אך התעבורה ל-API אינה מושפעת. אם הגעת למגבלות הקצב,",
    "trace rating": "דירוג מהלך ההרצה",
    "track app analytics": "מעקב אחר נתוני היישום",
    "track": "מעקב",
    "transcribe": "תמלול",
    "transcribing audio": "השמע בתמלול…",
    "transcribing...": "בתמלול…",
    "transcription truncated: maximum audio length / output token limit reached.": "התמלול נקטע: הושג אורך השמע המרבי או מגבלת אסימוני הפלט.",
    "transcription": "תמלול",
    "transferring": "בהעברה",
    "transparent": "שקוף",
    "transportation": "תחבורה",
    "trial plan details": "פרטי תוכנית הניסיון",
    "trigger deleted successfully.": "הטריגר נמחק בהצלחה.",
    "trigger id": "מזהה הטריגר",
    "trigger pauses automatically after this many consecutive run failures.": "הטריגר מושהה אוטומטית אחרי מספר כזה של כשלים רצופים.",
    "trigger started successfully.": "הטריגר הופעל בהצלחה.",
    "trigger type & identity": "סוג הטריגר וזהותו",
    "trigger type": "סוג הטריגר",
    "triggered manually via run now": "הופעל ידנית",
    "triggers": "טריגרים",
    "trip ideas": "רעיונות לטיול",
    "troubleshoot ai studio": "פתרון בעיות ב-AI Studio",
    "truncate response including and after string": "קטיעת התשובה החל מהמחרוזת הזו",
    "trusted domains": "דומיינים מהימנים",
    "try a different device": "ניסיון במכשיר אחר",
    "try a working ai app or website free of charge in your browser. remix it with gemini, add ai features, and publish to a shareable .ai.studio link.": "מנסים יישום או אתר עובד בדפדפן ללא תשלום, משנים אותו בעזרת Gemini, מוסיפים יכולות AI ומפרסמים בקישור ai.studio לשיתוף.",
    "try again": "ניסיון נוסף",
    "try agent": "התנסות בסוכן",
    "try for free": "התנסות בחינם",
    "try in ai studio": "לנסות ב-AI Studio",
    "try it live": "התנסות חיה",
    "try it": "להתנסות",
    "try now": "להתנסות עכשיו",
    "try prompt": "התנסות בהנחיה",
    "try prompts, compare models and get the code in google ai studio": "ניסוי הנחיות, השוואת מודלים וקבלת הקוד ב-Google AI Studio",
    "try sample prompts": "התנסות בהנחיות לדוגמה",
    "try the latest gemini and google deepmind models in the playground.": "התנסות במודלים החדשים של Gemini ושל Google DeepMind בסביבת הניסוי.",
    "try the live api": "התנסות ב-Live API",
    "try this app": "התנסות ביישום",
    "try, build and ship with google's latest ai models": "לנסות, לבנות ולהשיק עם המודלים החדשים של Google",
    "tue": "ג׳",
    "tuesday": "יום שלישי",
    "tune agent builder skills and system instructions": "כוונון המיומנויות והנחיות המערכת של בונה הסוכנים",
    "turn a mood board into a responsive live website in minutes by describing your visual direction.": "מתארים את הכיוון העיצובי, ולוח השראה הופך בתוך דקות לאתר חי ומותאם לכל מסך.",
    "turn any prompt into a live app": "הפיכת כל הנחיה ליישום פעיל",
    "turn by model": "הודעה של המודל",
    "turn by user": "הודעה של המשתמש",
    "turn coverage": "היקף התור",
    "turn drive on for future conversations": "הפעלת Drive לשיחות הבאות",
    "turn drive on to save this conversation": "הפעלת Drive לשמירת השיחה הזו",
    "turn ideas into apps": "מרעיון ליישום",
    "turn off side-by-side comparison": "כיבוי ההשוואה זה לצד זה",
    "turn on side-by-side comparison": "הפעלת השוואה זה לצד זה",
    "turn speech to transcriptions": "תמלול דיבור",
    "turn text into natural-sounding speech": "הפיכת טקסט לדיבור טבעי",
    "turn": "הודעה",
    "tutor": "מורה פרטי",
    "tutorial": "מדריך מעשי",
    "two squads, a scoreboard, one-tap timing": "שתי קבוצות, לוח תוצאות ותזמון בלחיצה",
    "two ways to upgrade. pick the one that fits how you work": "שתי דרכים לשדרג. כדאי לבחור את המתאימה לך.",
    "type here": "כאן כותבים",
    "type of the property": "סוג המאפיין",
    "type to reshape terrain and weather": "כתיבה שמשנה את הנוף ואת מזג האוויר",
    "type to search the gemini api docs": "כאן מחפשים בתיעוד Gemini API",
    "type to search within this chat": "כאן מחפשים בתוך השיחה",
    "type to search your projects": "כאן מחפשים בפרויקטים",
    "type what you want the model to say": "מה המודל צריך לומר…",
    "type your prompt": "כאן כותבים את ההנחיה…",
    "type": "סוג",
    "type:": "סוג:",
    "types:": "סוגים:",
    "ui/ux improvement": "שיפור הממשק",
    "ultra high": "גבוהה ביותר",
    "unable to create api key": "יצירת מפתח ה-API נכשלה",
    "unable to create app": "יצירת היישום נכשלה",
    "unable to disable thinking mode for this model": "אי אפשר לכבות את החשיבה במודל הזה.",
    "unable to fetch your tier. try again later.": "אי אפשר לקבל את הרמה שלך. אפשר לנסות שוב מאוחר יותר.",
    "unable to load command palette. reload the page to try again.": "טעינת לוח הפקודות נכשלה. יש לרענן את הדף ולנסות שוב.",
    "unable to load pdf preview.": "טעינת התצוגה המקדימה של ה-PDF נכשלה.",
    "unable to load subagent details.": "טעינת פרטי סוכן המשנה נכשלה.",
    "unable to read figma links.": "אי אפשר לקרוא קישורי Figma.",
    "unable to show preview": "אי אפשר להציג תצוגה מקדימה",
    "unauthorized": "אין הרשאה",
    "unchecked": "לא מסומן",
    "underline": "קו תחתון",
    "understanding projects documentation": "תיעוד: הכרת הפרויקטים",
    "understanding projects": "הכרת הפרויקטים",
    "undo": "ביטול הפעולה",
    "unit testing": "בדיקות יחידה",
    "unknown date": "תאריך לא ידוע",
    "unknown file type": "סוג קובץ לא ידוע",
    "unknown file": "קובץ לא ידוע",
    "unknown tool": "כלי לא ידוע",
    "unknown usage": "שימוש לא ידוע",
    "unknown": "לא ידוע",
    "unlimited with billing set up": "ללא הגבלה, כשהחיוב מוגדר",
    "unlimited": "ללא הגבלה",
    "unlink or switch api key here.": "כאן מנתקים או מחליפים את מפתח ה-API.",
    "unlink": "ביטול הקישור",
    "unlock frontier models": "גישה למודלים המתקדמים",
    "unlock higher limits": "מגבלות גבוהות יותר",
    "unlock": "פתיחת הנעילה",
    "unmute audio": "ביטול ההשתקה",
    "unmute model audio": "ביטול ההשתקה של המודל",
    "unmute": "ביטול ההשתקה",
    "unpaid services": "שירותים ללא תשלום",
    "unpin agent": "ביטול הצמדת הסוכן",
    "unpin app": "ביטול הצמדת היישום",
    "unpin": "ביטול הצמדה",
    "unpinning the x axis cursor allows the cursor to follow the mouse while hovering over the chart. the x axis cursor will always be pinned while using keyboard navigation to indicate that the values reflected in the tooltip or the legend are associated with the position of the x axis cursor.": "ביטול ההצמדה של סמן ציר ה-X מאפשר לו לעקוב אחר העכבר מעל התרשים. בניווט במקלדת הסמן נשאר מוצמד תמיד, כדי להראות שהערכים שבתיאור או במקרא שייכים למיקומו.",
    "unpublish app": "ביטול פרסום היישום",
    "unpublish": "ביטול הפרסום",
    "unrestricted api key tooltip": "הסבר על מפתח API ללא הגבלות",
    "unrestricted api keys stopped working on june 19, 2026. add restrictions to your keys now to restore access.": "מפתחות API ללא הגבלות הפסיקו לפעול ב-19 ביוני 2026. כדי להשיב את הגישה יש להוסיף הגבלות למפתחות.",
    "unrestricted api keys stopped working on june 19, 2026.": "מפתחות API ללא הגבלות הפסיקו לפעול ב-19 ביוני 2026.",
    "unrestricted": "ללא הגבלה",
    "unsaved changes": "שינויים שלא נשמרו",
    "unsaved": "לא נשמר",
    "unselect all": "ביטול הבחירה",
    "unspecified": "לא צוין",
    "unstar model": "ביטול סימון המודל בכוכב",
    "unstarred": "ללא כוכב",
    "unsubmitted annotations": "הערות שלא נשלחו",
    "unsubmitted changes": "שינויים שלא נשלחו",
    "unsubmitted image changes": "שינויי תמונה שלא נשלחו",
    "unsubmitted style changes": "שינויי עיצוב שלא נשלחו",
    "unsupported data type encountered.": "סוג נתונים שאינו נתמך.",
    "untitled agent": "סוכן ללא שם",
    "untitled chat": "שיחה ללא שם",
    "untitled document": "מסמך ללא שם",
    "untitled instruction": "הנחיה ללא שם",
    "untitled music": "מנגינה ללא שם",
    "untitled prompt": "הנחיה ללא שם",
    "untitled": "ללא שם",
    "unused": "לא בשימוש",
    "unusual activity was detected on your account. account verification is required to restore access to ai studio. verify using a mobile device (you may be asked to scan a qr code with your phone).": "זוהתה פעילות חריגה בחשבון. כדי להשיב את הגישה ל-AI Studio נדרש אימות במכשיר נייד (ייתכן שתידרש סריקת קוד QR בטלפון).",
    "up next": "הבא בתור",
    "up to 100 users will be able to sign into your app.": "עד 100 משתמשים יוכלו להיכנס ליישום.",
    "upbeat": "עליז",
    "update app": "עדכון היישום",
    "update dataset": "עדכון מערך הנתונים",
    "update function": "עדכון הפונקציה",
    "update image": "עדכון התמונה",
    "update logo": "עדכון הלוגו",
    "update schema": "עדכון הסכמה",
    "update session": "עדכון השיחה",
    "update the name, colors, products, or copy in plain language, or ask gemini to add ai features like smart search, recommendations, or a helpful chat assistant. when it looks right, publish live to a shareable .ai.studio link. every source file is also there to edit, download, or sync to github.": "מעדכנים את השם, הצבעים, המוצרים או הטקסטים בשפה פשוטה, או מבקשים מ-Gemini להוסיף יכולות כמו חיפוש חכם, המלצות או עוזר בשיחה. כשהתוצאה מוצאת חן, מפרסמים בקישור ai.studio לשיתוף. כל קובצי המקור זמינים לעריכה, להורדה ולסנכרון עם GitHub.",
    "update your app": "עדכון היישום",
    "update": "עדכון",
    "updated": "עודכן",
    "updates": "עדכונים",
    "updating files": "עדכון קבצים",
    "updating firebase rules": "עדכון כללי Firebase",
    "upgrade or unpublish an app to continue": "להמשך יש לשדרג או לבטל פרסום של יישום",
    "upgrade to a paid api key": "מעבר למפתח API בתשלום",
    "upgrade to a paid google ai plan": "שדרוג לתוכנית Google AI בתשלום",
    "upgrade to continue your flow": "כדי להמשיך יש לשדרג",
    "upgrade to go further with gemini": "שדרוג לעוד אפשרויות עם Gemini",
    "upgrade to google ai ultra or use your own paid api key to continue.": "כדי להמשיך יש לשדרג ל-Google AI Ultra או להשתמש במפתח API משלך בתשלום.",
    "upgrade to google ai": "שדרוג ל-Google AI",
    "upgrade to ultra": "שדרוג ל-Ultra",
    "upgrade to unlock higher limits.": "שדרוג יגדיל את המגבלות.",
    "upgrade to unlock more": "שדרוג לעוד אפשרויות",
    "upgrade your app to the new ai studio build experience": "שדרוג היישום לחוויית AI Studio Build החדשה",
    "upgrade": "שדרוג",
    "upgrading": "בשדרוג",
    "upload a skill folder containing a skill.md file": "העלאת תיקיית מיומנות שמכילה קובץ SKILL.md",
    "upload audio files": "העלאת קובצי שמע",
    "upload code files...": "העלאת קובצי קוד…",
    "upload file": "העלאת קובץ",
    "upload files here": "העלאת קבצים לכאן",
    "upload files to the environment, or add an inline file to this agent.": "אפשר להעלות קבצים לסביבה, או להוסיף לסוכן קובץ מוטמע.",
    "upload files": "העלאת קבצים",
    "upload image": "העלאת תמונה",
    "upload progress": "התקדמות ההעלאה",
    "upload skill folder": "העלאת תיקיית מיומנות",
    "upload skills": "העלאת מיומנויות",
    "upload zip file": "העלאת קובץ Zip",
    "upload": "העלאה",
    "uploaded image": "תמונה שהועלתה",
    "uploading audio": "השמע בהעלאה",
    "uploading changes": "השינויים בהעלאה",
    "uploading files": "הקבצים בהעלאה…",
    "uploading icon": "הסמל מועלה",
    "uploading image": "התמונה בהעלאה",
    "uploading video": "הסרטון בהעלאה",
    "uploads with vocals are not allowed. only instrumental audio is supported.": "אי אפשר להעלות שמע עם שירה. נתמכת נגינה בלבד.",
    "upscale": "הגדלת הרזולוציה",
    "url context": "תוכן מכתובות אינטרנט",
    "url copied to clipboard": "הכתובת הועתקה ללוח",
    "usage & billing": "שימוש וחיוב",
    "usage data may take up to 15 minutes to update. usage information displayed is for the api and does not reflect ai studio usage, which is offered free of charge (when no api key is selected). for latency/traffic data & method filtering please visit the": "עדכון נתוני השימוש עשוי להימשך עד 15 דקות. הנתונים מתייחסים ל-API ואינם כוללים את השימוש ב-AI Studio, שניתן ללא תשלום (כשלא נבחר מפתח API). נתוני השהיה, תעבורה וסינון לפי שיטה נמצאים ב-",
    "usage data may take up to 15 minutes to update.": "עדכון נתוני השימוש עשוי להימשך עד 15 דקות.",
    "usage in ai studio ui is free of charge when no api key is selected": "השימוש ב-AI Studio הוא ללא תשלום כשלא נבחר מפתח API",
    "usage in the last 90 days could not be checked for the following keys.": "לא ניתן לבדוק את השימוש ב-90 הימים האחרונים במפתחות האלה.",
    "usage is reflective of all request types to the gemini api.": "הנתונים כוללים את כל סוגי הבקשות ל-Gemini API.",
    "usage per model": "שימוש לפי מודל",
    "usage tiers documentation": "תיעוד רמות השימוש",
    "usage unknown": "השימוש אינו ידוע",
    "usage": "שימוש",
    "usb devices": "התקני USB",
    "use a1 notation (e.g. a1:d10).": "יש להשתמש בסימון תאים (לדוגמה: A1:D10).",
    "use active api key": "שימוש במפתח ה-API הפעיל",
    "use ai-generated settings with care.": "יש להשתמש בזהירות בהגדרות שנוצרו בבינה מלאכותית.",
    "use arrow up and arrow down to select a turn, enter to jump to it, and escape to return to the chat.": "חיצים למעלה ולמטה בוחרים הודעה, Enter עובר אליה, ו-Escape חוזר לשיחה.",
    "use arrow up, arrow down, home, and end to move between turns, enter to jump to one, and escape to return to the chat.": "חיצים למעלה ולמטה, Home ו-End עוברים בין ההודעות, Enter קופץ להודעה, ו-Escape חוזר לשיחה.",
    "use camera": "צילום במצלמה",
    "use case": "שימוש",
    "use cases to try": "שימושים שכדאי לנסות",
    "use free api key": "שימוש במפתח API חינמי",
    "use gemini in your terminal": "Gemini בטרמינל",
    "use gemini to greet you": "ברכת שלום מ-Gemini",
    "use gemini to read a disclaimer, really fast": "הקראת הבהרה משפטית במהירות",
    "use google lens": "שימוש ב-Google Lens",
    "use google search": "שימוש בחיפוש Google",
    "use image search": "שימוש בחיפוש תמונות",
    "use in build": "שימוש ב-Build",
    "use my menu": "התפריט שלי",
    "use paid api key": "שימוש במפתח API בתשלום",
    "use policy": "מדיניות השימוש",
    "use preset": "שימוש בתבנית מוכנה",
    "use search to find options": "אפשר למצוא אפשרויות בחיפוש.",
    "use suggested prompt": "שימוש בהנחיה המוצעת",
    "use this project": "שימוש בפרויקט הזה",
    "use via api": "שימוש דרך ה-API",
    "use your api key and the snippet below to start building with the gemini api.": "אפשר להתחיל לבנות עם Gemini API בעזרת המפתח וקטע הקוד שלמטה.",
    "use your webcam to share what you're looking at and get real-time feedback": "אפשר להראות במצלמה את מה שרואים ולקבל תגובה בזמן אמת.",
    "used browser": "נעשה שימוש בדפדפן",
    "useful documentation": "תיעוד מועיל",
    "user settings": "הגדרות משתמש",
    "user": "אני",
    "users can use this email to contact you for support": "דרך כתובת הדוא״ל הזו יוכלו המשתמשים לפנות אליך לתמיכה",
    "using browser": "בשימוש בדפדפן",
    "using key": "המפתח בשימוש",
    "value cannot be empty": "חובה להזין ערך",
    "value": "ערך",
    "variant": "גרסה",
    "variation preview": "תצוגה מקדימה של גרסה חלופית",
    "variation": "גרסה חלופית",
    "veo prompt": "הנחיית Veo",
    "verification needed": "נדרש אימות",
    "verification preset": "תבנית אימות",
    "verify a device to use builder pass with this project.": "יש לאמת מכשיר כדי להשתמש ב-Builder Pass בפרויקט הזה.",
    "verify a device to use the gemini api free tier with this project, or set up billing to use the paid tier.": "יש לאמת מכשיר כדי להשתמש ברמה החינמית של Gemini API בפרויקט הזה, או להגדיר חיוב כדי לעבור לרמה בתשלום.",
    "verify device": "אימות המכשיר",
    "verify project": "אימות הפרויקט",
    "verify your account": "אימות החשבון",
    "verify": "אימות",
    "verifying billing": "החיוב באימות",
    "verifying billing...": "החיוב באימות…",
    "verse": "בית",
    "versions": "גרסאות",
    "very high pitch": "גובה גבוה מאוד",
    "vibe code an app": "בניית יישום בשיחה",
    "vibe coding means building a website or app by describing what you want in everyday language while ai writes and updates the code. starting from a template gives you a working site to shape right away.": "בתכנות בשיחה (vibe coding) מתארים בשפה יומיומית מה רוצים, וה-AI כותב את הקוד ומעדכן אותו. כשמתחילים מתבנית, יש מיד אתר עובד לעצב.",
    "vibe coding": "תכנות בשיחה",
    "video attachment": "סרטון מצורף",
    "video duration can only be configured on the first turn of a conversation.": "את משך הסרטון אפשר לקבוע רק בתור הראשון של השיחה.",
    "video duration in seconds": "משך הסרטון בשניות",
    "video duration": "משך הסרטון",
    "video features are only available when saving conversations to google drive. enable google drive to continue.": "תכונות הווידאו זמינות רק כשהשיחות נשמרות ב-Google Drive. להמשך יש להפעיל את Google Drive.",
    "video file size cannot exceed 400mb.": "גודל קובץ הווידאו מוגבל ל-400MB.",
    "video file": "קובץ וידאו",
    "video frame rate": "קצב הפריימים של הסרטון",
    "video generation feedback": "משוב על יצירת הסרטון",
    "video generation": "יצירת סרטונים",
    "video is processing": "הסרטון בעיבוד…",
    "video processing": "עיבוד סרטונים",
    "video q&a": "שאלות על סרטון",
    "video quality is low": "איכות הסרטון נמוכה",
    "video resolution": "רזולוציית הסרטון",
    "video settings": "הגדרות הסרטון",
    "video task is only supported on the first turn of a conversation.": "משימת וידאו נתמכת רק בתור הראשון של השיחה.",
    "video task": "משימת וידאו",
    "video will be added to your prompt": "הסרטון יתווסף להנחיה",
    "video": "סרטון",
    "videos": "סרטונים",
    "view a list of keyboard shortcuts": "הצגת רשימת קיצורי המקלדת",
    "view agent dashboard": "מעבר ללוח הבקרה של הסוכן",
    "view agent default": "הצגת ברירת המחדל של הסוכן",
    "view ai studio and gemini status page (partial service outage)": "מצב השירותים AI Studio ו-Gemini (תקלה חלקית)",
    "view ai studio and gemini status page (service outage)": "מצב השירותים AI Studio ו-Gemini (תקלה בשירות)",
    "view ai studio and gemini status page": "דף מצב השירותים של AI Studio ו-Gemini",
    "view ai studio and gemini status": "מצב השירותים AI Studio ו-Gemini",
    "view all api keys": "הצגת כל מפתחות ה-API",
    "view all libraries": "כל הספריות",
    "view all models in this group": "הצגת כל המודלים בקבוצה",
    "view all": "הצגת הכול",
    "view and edit events": "הצגה ועריכה של אירועים",
    "view and manage settings": "הצגה וניהול של ההגדרות",
    "view and manage your app's data directly here.": "צפייה בנתוני היישום וניהולם כאן.",
    "view api keys": "הצגת מפתחות ה-API",
    "view billing": "הצגת החיוב",
    "view calendars": "הצגת יומנים",
    "view changes": "הצגת השינויים",
    "view code": "הצגת הקוד",
    "view contacts": "הצגת אנשי קשר",
    "view data": "הצגת הנתונים",
    "view details": "הצגת הפרטים",
    "view differences": "הצגת ההבדלים",
    "view errors": "הצגת השגיאות",
    "view file": "הצגת קובץ",
    "view full image": "הצגת התמונה המלאה",
    "view full results": "הצגת התוצאות המלאות",
    "view image in full size": "הצגת התמונה בגודל מלא",
    "view in charts": "הצגה בתרשימים",
    "view in cloud console": "הצגה ב-Cloud Console",
    "view in drive": "הצגה ב-Drive",
    "view in workbench": "הצגה בסדנת העבודה",
    "view initial prompt": "הצגת ההנחיה הראשונית",
    "view keyboard shortcuts": "הצגת קיצורי המקלדת",
    "view less": "הצגת פחות",
    "view logs": "הצגת היומנים",
    "view main prompt": "הצגת ההנחיה הראשית",
    "view markdown": "הצגה כ-Markdown",
    "view mode toggle": "החלפת תצוגה",
    "view mode": "מצב תצוגה",
    "view more actions": "פעולות נוספות",
    "view more external actions": "פעולות חיצוניות נוספות",
    "view more": "הצגת עוד",
    "view on github": "הצגה ב-GitHub",
    "view only": "לצפייה בלבד",
    "view or modify system instructions": "הצגה או שינוי של הנחיות המערכת",
    "view preview": "הצגת תצוגה מקדימה",
    "view projects": "הצגת הפרויקטים",
    "view quickstart": "מעבר למדריך לתחילת העבודה",
    "view rate limits documentation": "תיעוד מגבלות הקצב",
    "view restrictions": "הצגת ההגבלות",
    "view settings": "הצגת ההגדרות",
    "view shared apps": "הצגת היישומים המשותפים",
    "view site analytics": "הצגת נתוני האתר",
    "view source": "הצגת המקור",
    "view spend": "הצגת ההוצאות",
    "view status": "הצגת המצב",
    "view update": "הצגת העדכון",
    "view usage": "הצגת השימוש",
    "view your 2026 builder passport": "דרכון הבנייה שלך לשנת 2026",
    "view your email messages and settings.": "הצגת הדואר וההגדרות שלו.",
    "view yours": "הצגת הדרכון שלי",
    "viewer": "צפייה",
    "views": "תצוגות",
    "visibility": "נראות",
    "visit cloud console to diagnose": "בירור הבעיה ב-Cloud Console",
    "visit cloud console": "מעבר ל-Cloud Console",
    "visit our": "מידע על המגבלות של כל רמה נמצא ב",
    "visit": "מעבר ליישום",
    "visual editor": "עורך חזותי",
    "visual or layout issue": "בעיה במראה או בפריסה",
    "visual story": "סיפור בתמונות",
    "visual": "חזותי",
    "visualization": "המחשה",
    "voice conversation": "שיחה קולית",
    "voice direction": "הכוונת הקול",
    "voice input": "קלט קולי",
    "voice library": "ספריית הקולות",
    "voice": "קול",
    "voice-guided kitchen timer": "טיימר מטבח קולי",
    "volley crafts immersive voice-ai dungeon adventures with gemini 2.5 and veo 2": "Volley יוצרת הרפתקאות קוליות סוחפות בעזרת Gemini 2.5 ו-Veo 2",
    "wait for generation to finish": "יש להמתין לסיום היצירה",
    "waiting for confirmation": "בהמתנה לאישור",
    "waiting for content": "בהמתנה לתוכן",
    "waiting for input": "ממתין לקלט",
    "waiting for response": "ממתין לתשובה",
    "want to share this app?": "לשתף את היישום?",
    "wants access to your google account": "מבקש גישה לחשבון Google שלך",
    "warm": "חם",
    "warning": "אזהרה",
    "was not found. showing the agent's default environment.": "לא נמצאה. מוצגת סביבת ברירת המחדל של הסוכן.",
    "was this made to parity with your mock?": "האם התוצאה תואמת לעיצוב שלך?",
    "we are working to resolve the issues as quickly as possible": "אנחנו פועלים לפתור את התקלות במהירות האפשרית",
    "we could not load billing information. please try again later": "טעינת פרטי החיוב נכשלה. אפשר לנסות שוב מאוחר יותר.",
    "we couldn't check this key's recent usage. restricting it to the gemini api may break other services that use it.": "לא הצלחנו לבדוק את השימוש האחרון במפתח. הגבלתו ל-Gemini API עלולה לשבש שירותים אחרים שמשתמשים בו.",
    "we couldn't verify this project with your device. this usually happens if your device has already been used for verification recently, or doesn't meet device security requirements. to continue, set up billing to use the paid tier without verification, or try a different mobile device.": "אימות הפרויקט במכשיר הזה נכשל. בדרך כלל הסיבה היא שהמכשיר שימש לאחרונה לאימות, או שאינו עומד בדרישות האבטחה. אפשר להגדיר חיוב ולהשתמש ברמה בתשלום בלי אימות, או לנסות מכשיר נייד אחר.",
    "we couldn't verify this project with your device. this usually happens if your device has already been used for verification recently, or doesn't meet device security requirements. try a different mobile device.": "אימות הפרויקט במכשיר הזה נכשל. בדרך כלל הסיבה היא שהמכשיר שימש לאחרונה לאימות, או שאינו עומד בדרישות האבטחה. אפשר לנסות מכשיר נייד אחר.",
    "we couldn't verify your account with this device. this usually happens if your device has already been used for verification recently, or doesn't meet device security requirements. try a different mobile device.": "אימות החשבון במכשיר הזה נכשל. בדרך כלל הסיבה היא שהמכשיר שימש לאחרונה לאימות, או שאינו עומד בדרישות האבטחה. אפשר לנסות מכשיר נייד אחר.",
    "we detected a publicly exposed api key.": "זיהינו מפתח API שנחשף בפומבי.",
    "we recommend a generic app name that can be reusable for multiple prototypes.": "מומלץ לבחור שם כללי שיתאים לכמה אבות טיפוס.",
    "we were unable to create an api key and google cloud project for you. please create a project in the": "לא הצלחנו ליצור עבורך מפתח API ופרויקט Google Cloud. יש ליצור פרויקט ב-",
    "we were unable to create an api key for your account. please create one": "לא הצלחנו ליצור מפתח API לחשבון שלך. אפשר ליצור מפתח",
    "we're creating your repository": "המאגר נוצר",
    "web apps & websites": "יישומי אינטרנט ואתרים",
    "web search": "חיפוש באינטרנט",
    "webcam": "מצלמת רשת",
    "webhook preset": "תבנית Webhook",
    "websites": "אתרים",
    "wed": "ד׳",
    "wedding invitation website": "אתר הזמנה לחתונה",
    "wednesday": "יום רביעי",
    "weekdays (mon–fri)": "ימי חול (ב׳–ו׳)",
    "weekdays at 9:00 am": "בימי חול בשעה 9:00",
    "weekdays at": "בימי חול בשעה",
    "weekdays hourly,": "בימי חול, בכל שעה,",
    "weekend trip planner map": "מפה לתכנון טיול",
    "weekly on friday at": "כל יום שישי בשעה",
    "weekly on monday at": "כל יום שני בשעה",
    "weekly on saturday at": "כל שבת בשעה",
    "weekly on sunday at midnight": "כל יום ראשון בחצות",
    "weekly on sunday at": "כל יום ראשון בשעה",
    "weekly on thursday at": "כל יום חמישי בשעה",
    "weekly on tuesday at": "כל יום שלישי בשעה",
    "weekly on wednesday at": "כל יום רביעי בשעה",
    "welcome to ai studio": "ברוכים הבאים ל-AI Studio",
    "welcome to google ai studio": "ברוכים הבאים ל-Google AI Studio",
    "wellness and fitness studio website": "אתר לסטודיו לכושר",
    "what brings you to google ai studio?": "מה מביא אותך ל-Google AI Studio?",
    "what could be better?": "מה אפשר לשפר?",
    "what did you like about the response?": "מה היה טוב בתשובה?",
    "what do you want to build today?": "מה בונים היום?",
    "what does publishing look like?": "איך מפרסמים?",
    "what each model is good at and when to reach for it": "במה כל מודל טוב ומתי כדאי לבחור בו",
    "what is vibe coding?": "מהו תכנות בשיחה?",
    "what made it better?": "מה היה טוב יותר?",
    "what should your agent do?": "מה הסוכן צריך לעשות?",
    "what will you build next?": "מה הדבר הבא שייבנה?",
    "what worked well?": "מה עבד היטב?",
    "what's included": "מה כלול",
    "what's new": "מה חדש",
    "what's wrong? how can the response be improved?": "מה לא היה בסדר? איך אפשר לשפר את התשובה?",
    "when gemini makes an implementation plan, it will show up here. try asking for a plan in your next prompt.": "כש-Gemini יכין תוכנית ביצוע, היא תופיע כאן. אפשר לבקש תוכנית בהנחיה הבאה.",
    "when you share a dataset with google, your logs in that dataset, including requests and responses, will be processed in accordance with our": "כשמערך נתונים משותף עם Google, היומנים שבו, לרבות בקשות ותשובות, מעובדים בהתאם ל",
    "when you share an app with another user, they will be able to see all of its source code. ensure that your code does not contain any sensitive information, such as api keys.": "מי שהיישום ישותף איתו יוכל לראות את כל קוד המקור. יש לוודא שהקוד אינו מכיל מידע רגיש, כגון מפתחות API.",
    "which is bigger": "מה גדול יותר",
    "whisper": "לחישה",
    "who google ai studio is for": "למי מיועד Google AI Studio",
    "why you can't edit your app url": "למה אי אפשר לשנות את כתובת היישום",
    "width": "רוחב",
    "will continue": "ימשיך",
    "with paid-tier service terms": "עם תנאי שירות של הרמה בתשלום",
    "with this disabled, generatecontent api (standard gemini api) requests are not stored. to override this, set": "כשההגדרה כבויה, בקשות ל-GenerateContent API (ה-Gemini API הרגיל) אינן נשמרות. כדי לעקוף זאת, אפשר להגדיר",
    "with this disabled, interactions api requests are not stored, disabling": "כשההגדרה כבויה, בקשות ל-Interactions API אינן נשמרות, ולכן אינן זמינות",
    "with this enabled, generatecontent api (standard gemini api) requests are stored to help with debugging. to override this, set": "כשההגדרה פעילה, בקשות ל-GenerateContent API (ה-Gemini API הרגיל) נשמרות כדי לסייע באיתור תקלות. כדי לעקוף זאת, אפשר להגדיר",
    "with this enabled, interactions api requests are stored to enable": "כשההגדרה פעילה, בקשות ל-Interactions API נשמרות כדי לאפשר",
    "witty": "שנון",
    "word timestamps": "חותמות זמן למילים",
    "workbench": "סדנת עבודה",
    "worked first try": "עבד בפעם הראשונה",
    "worked for": "עבד במשך",
    "worked": "הסתיים",
    "workflow": "תהליך עבודה",
    "working on 1 step": "עובד על שלב אחד",
    "working through steps": "עובד לפי שלבים",
    "working with subagents": "עבודה עם סוכני משנה",
    "working": "בעבודה",
    "works with antigravity, gemini cli, claude code, cursor and more.": "פועל עם Antigravity,‏ Gemini CLI,‏ Claude Code,‏ Cursor ועוד.",
    "works with": "פועל עם",
    "world description": "תיאור העולם",
    "worlds to try": "עולמות להתנסות",
    "write a docker set up script": "כתיבת סקריפט הגדרה ל-Docker",
    "write a quantum computing guide for students": "כתיבת מדריך למחשוב קוונטי לתלמידים",
    "write file": "כתיבת קובץ",
    "write formulas": "כתיבת נוסחאות",
    "write prompts that get clearer, more reliable answers": "כתיבת הנחיות שמביאות לתשובות ברורות ומהימנות יותר",
    "write unit tests": "כתיבת בדיקות יחידה",
    "writing document": "המסמך בכתיבה",
    "writing file": "הקובץ בכתיבה",
    "written by": "נכתב על ידי",
    "written with": "נכתב בעזרת",
    "wrote a file in the sandbox": "נכתב קובץ בארגז החול",
    "wrote file": "הקובץ נכתב",
    "yes": "כן",
    "yes, discard changes": "כן, לבטל את השינויים",
    "yes, made to parity with mock": "כן, התוצאה תואמת לעיצוב",
    "yes. any template can become an ai-enabled web app. after you remix it, ask gemini to add features like an ai shopping assistant, menu recommender, content summarizer, or interactive advisor.": "כן. כל תבנית יכולה להפוך ליישום עם יכולות AI. אחרי הרמיקס מבקשים מ-Gemini להוסיף עוזר קניות, המלצות מהתפריט, סיכום תוכן או יועץ אינטראקטיבי.",
    "yes. you can publish your website or app straight from ai studio to a shareable .ai.studio link, or connect a custom domain through a google cloud project.": "כן. אפשר לפרסם אתר או יישום ישירות מ-AI Studio בקישור ai.studio לשיתוף, או לחבר דומיין אישי דרך פרויקט ב-Google Cloud.",
    "yes. you can try, remix, and build with any template free of charge in google ai studio using a browser and a google account. optional paid usage or custom domains apply only if you connect a billed google cloud project.": "כן. אפשר לנסות כל תבנית, לעשות לה רמיקס ולבנות ממנה ללא תשלום, בעזרת דפדפן וחשבון Google. תשלום על שימוש או על דומיין אישי חל רק כשמחברים פרויקט Google Cloud עם חיוב פעיל.",
    "yes. your remix includes every html, css, javascript, or react source file. you can edit the code directly in ai studio, download the project, or sync it with a github repository.": "כן. הרמיקס כולל את כל קובצי המקור של HTML‏, CSS‏, JavaScript או React. אפשר לערוך את הקוד ב-AI Studio, להוריד את הפרויקט או לסנכרן אותו עם מאגר ב-GitHub.",
    "yesterday": "אתמול",
    "you agree to the": "הסכמה ל",
    "you are already using your own gemini api key. to connect this app to your other accounts or provide your own private keys (secrets), you'll need to remix it first.": "כבר נעשה שימוש במפתח Gemini API שלך. כדי לחבר את היישום לחשבונות אחרים או להוסיף מפתחות פרטיים (סודות), יש ליצור תחילה רמיקס.",
    "you are currently offline": "אין כרגע חיבור לאינטרנט",
    "you are out of free generations today": "היצירות החינמיות להיום נוצלו",
    "you are out of free generations.": "נגמרו היצירות ללא תשלום.",
    "you are out of generations for this project. please choose a different project.": "היצירות בפרויקט הזה נוצלו. יש לבחור פרויקט אחר.",
    "you are responsible for ensuring that safety settings for your intended use case comply with the": "באחריותך לוודא שהגדרות הבטיחות עבור השימוש המיועד תואמות ל",
    "you can change the key you'd like to use in settings.": "אפשר להחליף את המפתח בהגדרות.",
    "you can continue by using your own paid api key.": "אפשר להמשיך בעזרת מפתח API משלך בתשלום.",
    "you can manage the deleted file in google drive trash for 30 days": "הקובץ יישאר באשפה של Google Drive במשך 30 יום.",
    "you can now import code from github!": "אפשר לייבא קוד מ-GitHub!",
    "you can now import designs from figma to ai studio!": "אפשר לייבא עיצובים מ-Figma אל AI Studio!",
    "you can only save up to 20 custom instructions.": "אפשר לשמור עד 20 הנחיות מותאמות.",
    "you can pull changes from github to your google ai studio app. there's no change in google ai studio": "אפשר למשוך שינויים מ-GitHub ליישום ב-Google AI Studio. אין שינוי ב-Google AI Studio",
    "you can still continue working on your app with gemini by using your own api key": "אפשר להמשיך לעבוד על היישום עם Gemini בעזרת מפתח API משלך",
    "you can then view your gemini api history and create datasets.": "לאחר מכן אפשר לראות את ההיסטוריה של Gemini API וליצור מערכי נתונים.",
    "you can try a different project to continue working on your app": "אפשר להמשיך לעבוד על היישום בפרויקט אחר",
    "you do not have permission to create a key in this project.": "אין לך הרשאה ליצור מפתח בפרויקט הזה.",
    "you do not have permission to delete the selected key.": "אין לך הרשאה למחוק את המפתח שנבחר.",
    "you do not have permission to rename the selected key.": "אין לך הרשאה לשנות את שם המפתח שנבחר.",
    "you do not have permission to rename the selected project.": "אין לך הרשאה לשנות את שם הפרויקט שנבחר.",
    "you do not have permission to update this billing account.": "אין לך הרשאה לעדכן את חשבון החיוב הזה.",
    "you do not have permission to view billing accounts": "אין לך הרשאה לראות חשבונות חיוב",
    "you do not have permission to view this page": "אין לך הרשאה לצפות בדף הזה.",
    "you don't have access to this model yet.": "אין לך עדיין גישה למודל הזה.",
    "you don't have any prompts yet.": "אין עדיין הנחיות.",
    "you don't have permission to edit the spend cap.": "אין לך הרשאה לערוך את תקרת ההוצאה.",
    "you don't have sufficient read permissions for this billing account. learn more about": "אין לך הרשאות קריאה מספיקות לחשבון החיוב הזה. מידע נוסף על",
    "you have a paid api key selected. you may incur costs when sharing or publishing your app.": "נבחר מפתח API בתשלום. שיתוף או פרסום של היישום עלולים לגרום לחיוב.",
    "you have almost reached your storage limit. please delete some apps to make room.": "כמעט הגעת למגבלת האחסון. כדי לפנות מקום יש למחוק כמה יישומים.",
    "you have an unsubmitted design selection. would you like to submit it?": "יש בחירת עיצוב שלא נשלחה. לשלוח אותה?",
    "you have exceeded the limit of 10 projects that can be created.": "חרגת מהמגבלה של 10 פרויקטים שאפשר ליצור.",
    "you have exceeded the limit of 50 projects that can be imported.": "חרגת מהמגבלה של 50 פרויקטים שאפשר לייבא.",
    "you have reached a rate limit. set up billing to increase your limits and unblock your work.": "הגעת למגבלת קצב. הגדרת חיוב תגדיל את המגבלות ותאפשר להמשיך לעבוד.",
    "you have reached the limit of 100 test users.": "הגעת למגבלה של 100 משתמשי בדיקה.",
    "you have reached the limit of published apps": "הגעת למספר המרבי של יישומים שפורסמו",
    "you have reached the public sharing limit": "הגעת למגבלת השיתוף הציבורי",
    "you have unsaved changes in your app. leaving now will discard your changes.": "יש ביישום שינויים שלא נשמרו. יציאה עכשיו תמחק אותם.",
    "you have unsaved changes. do you want to save first?": "יש שינויים שלא נשמרו. לשמור קודם?",
    "you have unsaved changes. if you leave now, they will be lost.": "יש שינויים שלא נשמרו. יציאה כעת תמחק אותם.",
    "you have unsaved changes. if you leave without saving, your changes will be lost.": "יש שינויים שלא נשמרו. יציאה בלי שמירה תגרום לאובדן שלהם.",
    "you have unsaved changes. please save your applet before pushing to github.": "יש שינויים שלא נשמרו. לפני הדחיפה ל-GitHub יש לשמור את היישום.",
    "you have unsubmitted annotations. would you like to submit them?": "יש הערות שלא נשלחו. לשלוח אותן?",
    "you have unsubmitted changes. would you like to submit them?": "יש שינויים שלא נשלחו. לשלוח אותם?",
    "you have unsubmitted image changes. would you like to submit them?": "יש שינויי תמונות שלא נשלחו. לשלוח אותם?",
    "you have unsubmitted style and image changes. would you like to submit them?": "יש שינויי סגנון ותמונות שלא נשלחו. לשלוח אותם?",
    "you have unsubmitted style changes. would you like to submit them?": "יש שינויי סגנון שלא נשלחו. לשלוח אותם?",
    "you have upgraded successfully": "השדרוג הושלם בהצלחה",
    "you must accept the terms of service to publish": "לפרסום יש לאשר את תנאי השימוש",
    "you must enter a valid url": "יש להזין כתובת תקינה",
    "you must enter a value": "חובה להזין ערך",
    "you must enter an app name": "יש להזין שם ליישום",
    "you must set a spend cap before publishing": "יש לקבוע תקרת הוצאה לפני הפרסום",
    "you need an active billing account to enable logging.": "להפעלת היומנים נדרש חשבון חיוב פעיל.",
    "you need to create and run a prompt in order to share it": "כדי לשתף יש ליצור הנחיה ולהריץ אותה",
    "you provided url(s), but the url context tool is required to access their content. please enable the url context tool and try your request again.": "צורפו כתובות URL, אבל כדי לגשת לתוכן שלהן נדרש הכלי URL context. יש להפעיל אותו ולשלוח שוב את הבקשה.",
    "you still have quota remaining. we'll notify you once it runs out.": "נותרה עדיין מכסה. תישלח הודעה כשהיא תיגמר.",
    "you": "אני",
    "you'll need to pull changes from github to google ai studio before pushing to github": "יש למשוך את השינויים מ-GitHub ל-Google AI Studio לפני הדחיפה ל-GitHub",
    "you're already on the highest tier": "זו כבר הרמה הגבוהה ביותר.",
    "you're currently using free tier requests.": "השימוש הנוכחי הוא בבקשות של הרמה החינמית.",
    "you're currently using your api key.": "השימוש הנוכחי הוא במפתח ה-API שלך.",
    "you're currently using your google ai subscription for requests in chat. trial plans may not include access to all models.": "הבקשות בשיחה משתמשות כרגע במינוי Google AI שלך. ייתכן שתוכניות ניסיון אינן כוללות את כל המודלים.",
    "you're currently using your google ai subscription for requests in chat.": "הבקשות בשיחה משתמשות כרגע במינוי Google AI שלך.",
    "you're nearing a rate limit. set up billing to increase your limits and support project growth.": "הקצב מתקרב למגבלה. הגדרת חיוב תגדיל את המגבלות ותתמוך בצמיחת הפרויקט.",
    "you're viewing a shared builder passport": "זהו דרכון בנייה ששותף איתך",
    "you've exceeded your firestore quota for today": "חרגת ממכסת Firestore להיום",
    "you've exceeded your quota": "חריגה מהמכסה",
    "you've reached the billing account monthly spend cap and service has been paused.": "חשבון החיוב הגיע לתקרת ההוצאה החודשית והשירות הושהה.",
    "you've reached the billing account tier cap and service has been paused.": "חשבון החיוב הגיע לתקרת הרמה שלו והשירות הושהה.",
    "you've reached the project spend cap and service has been paused.": "הפרויקט הגיע לתקרת ההוצאה והשירות הושהה.",
    "you've reached the": "הגעת לתקרת ההוצאה החודשית של",
    "you've reached your daily limit for this model (resets in less than a minute). you can switch to another model, wait for it to reset, or link an api key to continue and unlock higher limits.": "הגעת למגבלה היומית במודל הזה (מתאפסת בעוד פחות מדקה). אפשר לעבור למודל אחר, להמתין לאיפוס, לשדרג או לקשר מפתח API.",
    "you've reached your daily limit for this model (resets in less than a minute). you can switch to another model, wait for it to reset, or upgrade to continue and unlock higher limits.": "הגעת למגבלה היומית במודל הזה (מתאפסת בעוד פחות מדקה). אפשר לעבור למודל אחר, להמתין לאיפוס, לשדרג או לקשר מפתח API.",
    "you've reached your daily limit for this model (resets in": "הגעת למגבלה היומית במודל הזה (מתאפסת בעוד",
    "you've reached your google ai pro daily limit for this model (resets in less than a minute). you can switch to another model, wait for it to reset, upgrade to google ai ultra, or link an api key to continue.": "הגעת למגבלה היומית של Google AI Pro במודל הזה (מתאפסת בעוד פחות מדקה). אפשר לעבור למודל אחר, להמתין לאיפוס, לשדרג ל-Google AI Ultra או לקשר מפתח API.",
    "you've reached your google ai pro daily limit for this model (resets in": "הגעת למגבלה היומית של Google AI Pro במודל הזה (מתאפסת בעוד",
    "you've reached your google ai pro limit for the day (resets in less than a minute). you can wait for it to reset, upgrade to google ai ultra, or link an api key to continue.": "הגעת למגבלה היומית של Google AI Pro (מתאפסת בעוד פחות מדקה). אפשר להמתין לאיפוס, לשדרג ל-Google AI Ultra או לקשר מפתח API כדי להמשיך.",
    "you've reached your google ai pro limit for the day (resets in": "הגעת למגבלה היומית של Google AI Pro (מתאפסת בעוד",
    "you've reached your google ai pro limit for the day. you can wait for it to reset, upgrade to google ai ultra, or link an api key to continue.": "הגעת למגבלה היומית של Google AI Pro. אפשר להמתין לאיפוס, לשדרג ל-Google AI Ultra או לקשר מפתח API כדי להמשיך.",
    "you've reached your google ai pro limit.": "הגעת למגבלת Google AI Pro.",
    "you've reached your google ai ultra daily limit for this model (resets in less than a minute). you can switch to another model, wait for it to reset, or link an api key to continue.": "הגעת למגבלה היומית של Google AI Ultra במודל הזה (מתאפסת בעוד פחות מדקה). אפשר לעבור למודל אחר, להמתין לאיפוס או לקשר מפתח API.",
    "you've reached your google ai ultra daily limit for this model (resets in": "הגעת למגבלה היומית של Google AI Ultra במודל הזה (מתאפסת בעוד",
    "you've reached your google ai ultra limit for the day (resets in less than a minute). you can wait for it to reset or link an api key to continue.": "הגעת למגבלה היומית של Google AI Ultra (מתאפסת בעוד פחות מדקה). אפשר להמתין לאיפוס או לקשר מפתח API כדי להמשיך.",
    "you've reached your google ai ultra limit for the day (resets in": "הגעת למגבלה היומית של Google AI Ultra (מתאפסת בעוד",
    "you've reached your google ai ultra limit for the day. you can wait for it to reset or link an api key to continue.": "הגעת למגבלה היומית של Google AI Ultra. אפשר להמתין לאיפוס או לקשר מפתח API כדי להמשיך.",
    "you've reached your google ai ultra limit.": "הגעת למגבלת Google AI Ultra.",
    "you've reached your limit for the day, you can wait for it to reset or upgrade to continue and unlock even more.": "הגעת למגבלה היומית. אפשר להמתין לאיפוס, או לשדרג כדי להמשיך ולקבל עוד.",
    "you've reached your quota for the day, you can wait for it to reset, upgrade or link an api key to continue and unlock even higher limits.": "הגעת למכסה היומית. אפשר להמתין לאיפוס, לשדרג או לקשר מפתח API כדי להמשיך ולקבל מגבלות גבוהות יותר.",
    "you've reached your quota for the day. you can wait for it to reset or link an api key to continue and unlock higher limits.": "הגעת למכסה היומית. אפשר להמתין לאיפוס או לקשר מפתח API כדי להמשיך ולקבל מגבלות גבוהות יותר.",
    "you've reached your rate limit. please try again later": "הגעת למגבלת הקצב. אפשר לנסות שוב מאוחר יותר.",
    "you've reached your token limit for this interaction.": "הגעת למגבלת האסימונים באינטראקציה הזו.",
    "you've successfully switched to your subscription": "עברת למינוי שלך בהצלחה",
    "you've used up your free publishing limit": "מכסת הפרסום החינמית נוצלה",
    "your account tos: paid services": "תנאי השימוש בחשבון: שירותים בתשלום",
    "your account tos: unpaid services": "תנאי השימוש בחשבון: שירותים ללא תשלום",
    "your account was verified. you can now continue using ai studio with this account.": "החשבון אומת. אפשר להמשיך להשתמש בו ב-AI Studio.",
    "your added secrets allow others to use your app without seeing your key. usage may incur costs, depending on the secret.": "הסודות שנוספו מאפשרים לאחרים להשתמש ביישום בלי לראות את המפתח שלך. בהתאם לסוד, ייתכן חיוב על השימוש.",
    "your api key": "מפתח ה-API שלך",
    "your app environment is busy with another operation. please wait a moment and try again.": "סביבת היישום עסוקה בפעולה אחרת. אפשר לנסות שוב בעוד רגע.",
    "your app is using a pay-per-request gemini api key. you may incur costs from users you share your app with.": "היישום משתמש במפתח Gemini API בתשלום לפי בקשה. שימוש של מי שהיישום משותף איתם עשוי לעלות לך כסף.",
    "your app will be accessible via a public url": "היישום יהיה נגיש דרך כתובת ציבורית",
    "your app will be accessible via a public url. chat history & code will stay private.": "היישום יהיה נגיש דרך כתובת ציבורית. היסטוריית השיחה והקוד יישארו פרטיים.",
    "your app's data will be stored in a sql database": "נתוני היישום יישמרו במסד נתונים SQL",
    "your billing account has a payment or verification issue. check your billing details to restore service.": "יש בעיית תשלום או אימות בחשבון החיוב. יש לבדוק את פרטי החיוב כדי להחזיר את השירות.",
    "your billing account has a payment or verification issue. visit cloud console to check your billing details.": "יש בעיית תשלום או אימות בחשבון החיוב. יש לבדוק את פרטי החיוב כדי להחזיר את השירות.",
    "your billing account has been suspended for a policy violation.": "חשבון החיוב הושעה עקב הפרת מדיניות.",
    "your changes are being saved. if you leave now, your changes will be lost.": "השינויים נשמרים כעת. יציאה תגרום לאובדן שלהם.",
    "your changes are now saved.": "השינויים נשמרו.",
    "your conversation won't be saved automatically": "השיחה לא תישמר אוטומטית",
    "your conversations won't be saved. however, any files you upload will be saved to your google drive. logging policy still applies even in temporary chat. see": "השיחות לא יישמרו. עם זאת, קבצים שמועלים יישמרו ב-Google Drive, ומדיניות הרישום ביומן חלה גם בשיחה זמנית. ראו",
    "your current project has an active builder pass. select or create a separate project to set up billing so your builder pass stays active.": "לפרויקט הנוכחי יש Builder Pass פעיל. כדי שיישאר פעיל, יש להגדיר חיוב בפרויקט נפרד.",
    "your feedback data, including prompts and responses, may be reviewed and used for product improvement, including to improve google ai, so don't submit sensitive or personal information.": "נתוני המשוב, ובהם ההנחיות והתשובות, עשויים להיבדק ולשמש לשיפור המוצרים, לרבות לשיפור הבינה המלאכותית של Google, ולכן אין לשלוח מידע רגיש או אישי.",
    "your free gemini api key is ready": "מפתח Gemini API החינמי שלך מוכן",
    "your free quota resets in": "המכסה החינמית תתאפס בעוד",
    "your full gemini conversation will be visible to anyone you share this app with. review your chat for any sensitive information before sharing.": "השיחה המלאה עם Gemini תהיה גלויה לכל מי שהיישום ישותף איתו. לפני השיתוף כדאי לוודא שאין בה מידע רגיש.",
    "your gemini api key is ready": "מפתח Gemini API שלך מוכן",
    "your github authorization has expired or was revoked. sign in again to check the sync status.": "ההרשאה ל-GitHub פגה או בוטלה. יש להיכנס שוב כדי לבדוק את מצב הסנכרון.",
    "your google ai plan includes access to the latest models and features in ai studio, with higher rate limits to build with gemini and more.": "תוכנית Google AI שלך כוללת גישה למודלים וליכולות החדשים ביותר ב-AI Studio, עם מגבלות קצב גבוהות יותר לבנייה עם Gemini ועוד.",
    "your google cloud project could not be verified. please check billing or reselect your project.": "לא ניתן לאמת את פרויקט Google Cloud. יש לבדוק את החיוב או לבחור שוב פרויקט.",
    "your imported app is ready and contains a major rewrite": "היישום המיובא מוכן, ונכתב מחדש ברובו",
    "your log storage is almost full (": "אחסון היומנים כמעט מלא (",
    "your log storage is full. delete older logs to save new ones.": "אחסון היומנים מלא. יש למחוק יומנים ישנים כדי לשמור חדשים.",
    "your message exceeded the maximum number of tokens allowed.": "ההודעה חרגה ממספר האסימונים המרבי.",
    "your new logo has not been applied yet": "הלוגו החדש עדיין לא הוחל",
    "your plan may not include access to all models.": "ייתכן שהתוכנית שלך אינה כוללת את כל המודלים.",
    "your prepay credits are depleted": "הקרדיטים ששולמו מראש נוצלו",
    "your project does not have an api key yet, create one below to link.": "לפרויקט אין עדיין מפתח API. אפשר ליצור מפתח כאן ולקשר אותו.",
    "your project has been suspended for a policy violation.": "הפרויקט הושעה עקב הפרת מדיניות.",
    "your project is required to use a prepay billing plan.": "הפרויקט מחויב בתוכנית של תשלום מראש.",
    "your prompt exceeds the model's context limit. try shortening your prompt or starting a new chat.": "ההנחיה חורגת מחלון ההקשר של המודל. אפשר לקצר אותה או להתחיל שיחה חדשה.",
    "your prompt looks like it contains an api key or other secret. prompts are saved in your chat history and sent to the model, which may copy the key into your app's code. remove it and add it in settings > secrets instead.": "נראה שההנחיה מכילה מפתח API או סוד אחר. הנחיות נשמרות בהיסטוריית השיחה ונשלחות למודל, שעלול להעתיק את המפתח לקוד היישום. מומלץ להסיר אותו ולהוסיף אותו דרך הגדרות > סודות.",
    "your prompt looks like it contains an api key or other secret. prompts are saved in your chat history and sent to the model, which may copy the key into your app's code. remove it, create your app, and then add the key in settings > secrets instead.": "נראה שההנחיה מכילה מפתח API או סוד אחר. הנחיות נשמרות בהיסטוריית השיחה ונשלחות למודל, שעלול להעתיק את המפתח לקוד היישום. מומלץ להסיר אותו, ליצור את היישום, ורק אז להוסיף את המפתח דרך הגדרות > סודות.",
    "your response is feedback under the": "התגובה שלך היא ״משוב״ לפי",
    "your response:": "התשובה שלך:",
    "your session has expired. please refresh the page to sign in again.": "תוקף החיבור פג. יש לרענן את הדף ולהיכנס שוב.",
    "your task is taking too long. would you like to continue?": "המשימה נמשכת זמן רב מדי. להמשיך?",
    "youtube url": "כתובת YouTube",
    "youtube video player": "נגן הסרטונים של YouTube",
    "youtube video thumbnail": "תמונה ממוזערת של סרטון YouTube",
    "youtube video": "סרטון YouTube",
    "” meaning the dataset may be used to develop and improve google products, services, and machine learning technologies, including improving and training our models.": "״, כלומר ייתכן שמערך הנתונים ישמש לפיתוח ולשיפור של מוצרים, שירותים וטכנולוגיות למידת מכונה של Google, לרבות שיפור ואימון של המודלים.",
    "” meaning they may be used to develop and improve google products, services, and machine learning technologies, including improving and training our models. do not include personal, sensitive, or confidential information.": "״, כלומר ייתכן שישמשו לפיתוח ולשיפור של מוצרים, שירותים וטכנולוגיות למידת מכונה של Google, לרבות שיפור ואימון של המודלים. אין לכלול מידע אישי, רגיש או סודי."
  };
  var HE_PATTERNS = [
    ["Copy link to {*} section", "העתקת קישור לחלק {0}"],
    ["View {*} model details", "פרטי המודל {0}"],
    ["Try {*} in AI Studio", "לנסות את {0} ב-AI Studio"],
    ["Read {*} docs", "לתיעוד של {0}"],
    ["{*} template preview", "תצוגה מקדימה של התבנית: {0}"],
    ["{*} live preview", "תצוגה חיה: {0}"],
    ["{*} showcase preview", "תצוגה מקדימה: {0}"],
    ["{n} changed files", "{0} קבצים שהשתנו"],
    ["Force push to {*}", "דחיפה בכוח אל {0}"],
    ["{n} errors running the code", "{0} שגיאות בהרצת הקוד"],
    ["Every {n} days", "כל {0} ימים"],
    ["{n} testers", "{0} בודקים"],
    ["{*} is here", "{0} כאן"],
    ["{*} is available on paid Google AI Ultra plans", "{0} זמין בתוכניות Google AI Ultra בתשלום"],
    ["{*} is available on paid Google AI Pro & Ultra plans", "{0} זמין בתוכניות Google AI Pro ו-Ultra בתשלום"],
    ["{*} is now available to Google AI Pro subscribers", "{0} זמין עכשיו למנויי Google AI Pro"],
    ["{*} is now available to Google AI Ultra subscribers", "{0} זמין עכשיו למנויי Google AI Ultra"],
    ["{*} is available via an API key. Link an API key to get started.", "{0} זמין בעזרת מפתח API. כדי להתחיל יש לקשר מפתח."],
    ["{*} is only available for paid tier usage. Link a paid API key to access higher rate limits, advanced features, and more.", "{0} זמין רק בתשלום. קישור מפתח API בתשלום נותן מגבלות גבוהות יותר, יכולות מתקדמות ועוד."],
    ["{*} is available on a paid Google AI plan.", "{0} זמין בתוכנית Google AI בתשלום."],
    ["Describe the sound or add lyrics for this {*}...", "תיאור הצליל או הוספת מילים לקטע…"],
    ["Couldn't disconnect from {*}. Try again.", "הניתוק מ-{0} נכשל. אפשר לנסות שוב."],
    ["Disconnected from {*}.", "נותק מ-{0}."],
    ["{*} pitch", "גובה {0}"],
    ["{n} tools", "{0} כלים"],
    ["{n} built in", "{0} מובנים"],
    ["{n} custom", "{0} מותאמים"],
    ["{n} triggers", "{0} טריגרים"],
    ["Open tools menu, {n} tools active", "פתיחת תפריט הכלים, {0} כלים פעילים"],
    ["Tools, {n} tools active", "כלים, {0} כלים פעילים"],
    ["Full access to {*}", "גישה מלאה אל {0}"],
    ["Read-only access to {*}", "גישה לקריאה בלבד אל {0}"],
    ["See, edit, create, and delete all your {*}.", "הצגה, עריכה, יצירה ומחיקה של כל {0}."],
    ["{n} generations", "{0} יצירות"],
    ["{n} apps found", "נמצאו {0} יישומים"],
    ["No apps found matching '{*}'", 'לא נמצאו יישומים שמתאימים ל"{0}"'],
    ["Why did you pick variant {*}?", "למה בחרת בגרסה {0}?"],
    ["Export to {*}", "ייצוא אל {0}"],
    ["Export your app to {*} to continue developing locally:", "ייצוא היישום אל {0} כדי להמשיך לפתח במחשב:"],
    ["{n} secrets will be included", "{0} סודות ייכללו"],
    ["Exporting to {*}", "מתבצע ייצוא אל {0}"],
    ["Your application is ready for {*}", "היישום מוכן עבור {0}"],
    ["{*} isn't installed.", "{0} לא מותקן."],
    ["{*} [Required]", "{0} [חובה]"],
    ["{n} turns", "{0} תורות"],
    ["{*}. If this repository is private or owned by an organization, make sure the", "{0}. אם המאגר פרטי או שייך לארגון, יש לוודא ש"],
    ["GDP credits: {*}", "קרדיטים של GDP:‏ {0}"],
    ["{*} status updates", "{0} עדכוני מצב"],
    ["Headers: {*}", "כותרות: {0}"],
    ["Tools: {*}", "כלים: {0}"],
    ["{*} access request", "בקשת גישה: {0}"],
    ["Allow {*} access", "אישור גישה: {0}"],
    ["Preview Option {*}", "תצוגה מקדימה של אפשרות {0}"],
    ["Activity ({*})", "פעילות ({0})"],
    ["{*} eligible GCP credits", "{0} קרדיטים זכאים של GCP"],
    ["Eligible ({*})", "זכאים ({0})"],
    ["Other ({*})", "אחרים ({0})"],
    ["URL Link {*}", "קישור {0}"],
    ["Connect {*}", "חיבור {0}"],
    ["To connect, register this Redirect URL in your {*} Developer Dashboard:", "כדי להתחבר, יש לרשום את כתובת ההפניה הזו בלוח המפתחים של {0}:"],
    ["Open {*} Developer Dashboard ↗", "פתיחת לוח המפתחים של {0} ↗"],
    ["Get a {*} API Token ↗", "קבלת אסימון API של {0} ↗"],
    ["Authorize with {*}", "אישור באמצעות {0}"],
    ["Move {*} to", "העברת {0} אל"],
    ["Open {*}", "פתיחת {0}"],
    ["You can control your Gemini API usage by setting a spend cap on {*}. Usage will stop once spend cap is reached.", "אפשר לשלוט בשימוש ב-Gemini API באמצעות תקרת הוצאה על {0}. השימוש ייעצר כשתושג התקרה."],
    ["Gemini API spend cap has been set for {*}", "הוגדרה תקרת הוצאה על Gemini API עבור {0}"],
    ["Copy Interaction ID {*}", "העתקת מזהה האינטראקציה {0}"],
    ["Tokens in / out: {*}", "אסימונים, קלט / פלט: {0}"],
    ["{*} interactions", "{0} אינטראקציות"],
    ["Created: {*}", "נוצר: {0}"],
    ["Showing latest {*} of 1 interaction", "מוצגות {0} האחרונות מתוך אינטראקציה אחת"],
    ["Showing latest {*} of {*} interactions", "מוצגות {0} האינטראקציות האחרונות מתוך {1}"],
    ["{*} token", "{0} אסימון"],
    ["{*} credentials", "{0} פרטי גישה"],
    ["Displaying {*} restrictions for {*}", "מוצגות {0} הגבלות עבור {1}"],
    ["Included SKUs ({*})", "מק״טים כלולים ({0})"],
    ["Excluded SKUs ({*})", "מק״טים שהוחרגו ({0})"],
    ["Locations ({*})", "מיקומים ({0})"],
    ["Delete {*}", "מחיקת {0}"],
    ["Variation {*}", "גרסה {0}"],
    ["Selected: {*}", "נבחר: {0}"],
    ["Could not load credentials. {*}", "טעינת פרטי הגישה נכשלה. {0}"],
    ["Uploading {*} of {*}…", "{0} מתוך {1} בהעלאה…"],
    ["Created {*}", "נוצר ב-{0}"],
    ["First opened {*}", "נפתח לראשונה ב-{0}"],
    ["Includes API key {*} — keep it private", "כולל את מפתח ה-API {0} — יש לשמור עליו בסוד"],
    ["Code snippet is not available for {*}.", "אין קטע קוד זמין עבור {0}."],
    ["Connected to {*}", "מחובר ל-{0}"],
    ["Upscale to {*}", "הגדלה ל-{0}"],
    ["{*} projects selected", "נבחרו {0} פרויקטים"],
    ["See more ({*})", "הצגת עוד ({0})"],
    ["{*} has been connected", "{0} חובר"],
    ["{*} have been connected", "{0} חוברו"],
    ["Change sent: {*}", "השינוי נשלח: {0}"],
    ["Created by {*}", "נוצר בידי {0}"],
    ["Input tokens: {*}", "אסימוני קלט: {0}"],
    ["Output tokens: {*}", "אסימוני פלט: {0}"],
    ["Total tokens: {*}", "סך האסימונים: {0}"],
    ["- Cached content tokens: {*}", "- אסימוני תוכן מהמטמון: {0}"],
    ["- Uncached content tokens: {*}", "- אסימוני תוכן שלא מהמטמון: {0}"],
    ["- {*} (cached): {*}", "- {0} (מהמטמון): {1}"],
    ["- Tool-use tokens: {*}", "- אסימוני שימוש בכלים: {0}"],
    ["- {*} (tool-use): {*}", "- {0} (שימוש בכלים): {1}"],
    ["Thought tokens: {*}", "אסימוני חשיבה: {0}"],
    ["{*} more datasets", "{0} מערכי נתונים נוספים"],
    ["Updated: {*}", "עודכן: {0}"],
    ["Base: {*}", "בסיס: {0}"],
    ["Model: {*}", "מודל: {0}"],
    ["Environment: {*}", "סביבה: {0}"],
    ["Knowledge cutoff: {*}", "הידע מעודכן עד: {0}"],
    ["Release date: {*}", "תאריך השקה: {0}"],
    ["{*} active", "{0} פעילים"],
    ["Your key, {*}, is in use", "המפתח שלך, {0}, בשימוש"],
    ["Key used: {*}", "המפתח בשימוש: {0}"],
    ["Expires in {*} days", "התוקף פג בעוד {0} ימים"],
    ["Expires on {*}", "התוקף פג ב-{0}"],
    ["{*} (preview unavailable)", "{0} (אין תצוגה מקדימה)"],
    ["· {*} Billing Account Tier Cap", "· {0} תקרת הרמה של חשבון החיוב"],
    ["by {*}", "מאת {0}"],
    ["Updated {*}", "עודכן ב-{0}"],
    ["Project {*}", "פרויקט {0}"],
    ["{*} needs permission to edit this project to verify it. Ask a project owner or editor to verify it, or", "לחשבון {0} נדרשת הרשאת עריכה כדי לאמת את הפרויקט. אפשר לבקש מהבעלים או מעורך לאמת אותו, או"],
    ["This project doesn't exist, or {*} can't access it. Check the project number, or", "הפרויקט אינו קיים, או שלחשבון {0} אין גישה אליו. יש לבדוק את מספר הפרויקט, או"],
    ["{*} AUTHORIZED", "{0} אושר"],
    ["AUTHORIZE {*}", "אישור {0}"],
    ["{*} skills proposed", "הוצעו {0} מיומנויות"],
    ["{*} consecutive", "{0} ברצף"],
    ["Currently you can only publish {*} apps for free. Upgrade or unpublish an app to continue.", "כרגע אפשר לפרסם ללא תשלום {0} יישומים בלבד. כדי להמשיך יש לשדרג או לבטל פרסום של יישום."],
    ["Failed to publish {*}", "פרסום {0} נכשל"],
    ["Account ({*})", "חשבון ({0})"],
    ["Billing account ID: {*}", "מזהה חשבון החיוב: {0}"],
    ["Peak usage per model compared to its limit {*}", "שיא השימוש לכל מודל ביחס למגבלה שלו {0}"],
    ["Compare: {*}", "השוואה: {0}"],
    ["{*} Do you want to continue?", "{0} להמשיך?"],
    ["Every {*} minutes", "כל {0} דקות"],
    ["Day {*}", "יום {0}"],
    ["Step {*}", "שלב {0}"],
    ["Currently, you can only share {*} apps. In order to share this app, you need to unshare an existing app.", "כרגע אפשר לשתף {0} יישומים בלבד. כדי לשתף את היישום הזה יש לבטל שיתוף של יישום קיים."],
    ["View skill {*}", "הצגת המיומנות {0}"],
    ["{*} tokens", "{0} אסימונים"],
    ["{*} logs", "{0} יומנים"],
    ["Are you sure you want to delete dataset '{*}'? This action cannot be undone.", "למחוק את מערך הנתונים ״{0}״? אי אפשר לבטל את הפעולה."],
    ["{*} logs selected", "נבחרו {0} יומנים"],
    ["Standard cron format (minute hour day month weekday). Evaluated in your local time zone ({*}).", "תבנית Cron רגילה (דקה שעה יום חודש יום-בשבוע). מחושב לפי אזור הזמן שלך ({0})."],
    ["{*} · Monthly subscription", "{0} · מינוי חודשי"],
    ["{*} and media generation models", "{0} ומודלים ליצירת מדיה"],
    ["Signed in as {*}", "מחובר בתור {0}"],
    ["No verification needed. {*} doesn't need to be verified right now. If you were asked to verify a different account, switch to that account and try again.", "אין צורך באימות. החשבון {0} אינו דורש אימות כרגע. אם התבקש אימות של חשבון אחר, יש לעבור אליו ולנסות שוב."],
    ["End time must be within the video duration (1 - {*}s).", "זמן הסיום צריך להיות בתוך משך הסרטון (1 עד {0} שניות)."],
    ["Start time must be within the video duration (0 - {*}s).", "זמן ההתחלה צריך להיות בתוך משך הסרטון (0 עד {0} שניות)."],
    ["{*} voices", "{0} קולות"],
    ["View all {*}", "הצגת כל {0}"],
    ["{*} selected", "נבחרו {0}"],
    ["{n} token", "{0} אסימון"],
    ["{n} tokens", "{0} אסימונים"],
    ["{n} / {n} tokens", "{0} / {1} אסימונים"],
    ["{n} of {n} tokens", "{0} מתוך {1} אסימונים"],
    ["Thought for {n} seconds", "חשיבה במשך {0} שניות"],
    ["Thought for {n} second", "חשיבה במשך שנייה"],
    ["Thought for {n}s", "חשיבה במשך {0} שניות"],
    ["Thought for {n}m {n}s", "חשיבה במשך {0} דקות ו-{1} שניות"],
    ["Thinking for {n} seconds", "חשיבה במשך {0} שניות"],
    ["Ran for {n}s", "משך ההרצה: {0} שניות"],
    ["Worked for {n}s", "משך העבודה: {0} שניות"],
    ["Worked for {n} seconds", "משך העבודה: {0} שניות"],
    ["{n} min", "{0} דק׳"],
    ["{n} seconds", "{0} שניות"],
    ["{n} second", "שנייה"],
    ["{n} minutes", "{0} דקות"],
    ["{n} hours", "{0} שעות"],
    ["{n} days", "{0} ימים"],
    ["{n} minutes ago", "לפני {0} דקות"],
    ["{n} minute ago", "לפני דקה"],
    ["{n} hours ago", "לפני {0} שעות"],
    ["{n} hour ago", "לפני שעה"],
    ["{n} days ago", "לפני {0} ימים"],
    ["{n} day ago", "לפני יום"],
    ["{n} weeks ago", "לפני {0} שבועות"],
    ["{n} years ago", "לפני {0} שנים"],
    ["{n} months ago", "לפני {0} חודשים"],
    ["{n} selected", "נבחרו {0}"],
    ["{n} tools", "{0} כלים"],
    ["{n} built in", "{0} מובנים"],
    ["{n} custom", "{0} מותאמים אישית"],
    ["{n} triggers", "{0} טריגרים"],
    ["{n} sources", "{0} מקורות"],
    ["{n} files", "{0} קבצים"],
    ["{n} changes", "{0} שינויים"],
    ["{n} changed files", "{0} קבצים שהשתנו"],
    ["{n} testers", "{0} בודקים"],
    ["{n} results", "{0} תוצאות"],
    ["{n} errors running the code", "{0} שגיאות בהרצת הקוד"],
    ["{n} of {n}", "{0} מתוך {1}"],
    ["{n} – {n} of {n}", "{0}–{1} מתוך {2}"],
    ["Page {n} of {n}", "עמוד {0} מתוך {1}"],
    ["Read {n} files", "נקראו {0} קבצים"],
    ["Edited {n} files", "נערכו {0} קבצים"],
    ["Every {n} minutes", "כל {0} דקות"],
    ["Every {n} days", "כל {0} ימים"],
    ["Up to {n}. Responses beyond {n} tokens continue automatically in multiple parts, so they take longer.", "עד {0}. תשובות של יותר מ-{1} אסימונים ממשיכות אוטומטית בכמה חלקים, ולכן נמשכות יותר זמן."],
    ["Open tools menu, {n} tools active", "פתיחת תפריט הכלים, {0} כלים פעילים"],
    ["Open tools menu, 1 tool active", "פתיחת תפריט הכלים, כלי אחד פעיל"],
    ["Tools, {n} tools active", "כלים, {0} פעילים"],
    ["Tools, 1 tool active", "כלים, אחד פעיל"],
    ["Prior turn {n}", "הודעה קודמת {0}"],
    ["Turn {n}", "הודעה {0}"],
    ["Send prompt (Enter)\nNew line (Shift + Enter)\nAppend to prompt ({*} + Enter)", "שליחה (Enter)\nשורה חדשה (Shift + Enter)\nהוספה להנחיה ({0} + Enter)"],
    ["Send prompt ({*} + Enter)\nAppend to prompt ({*} + Enter)", "שליחה ({0} + Enter)\nהוספה להנחיה ({1} + Enter)"],
    ["Run prompt ({*} + Enter)\nAppend to prompt ({*} + Enter)", "הרצה ({0} + Enter)\nהוספה להנחיה ({1} + Enter)"],
    ["Copied {*} to clipboard", "{0} הועתק ללוח"],
    ["Could not copy {*} to clipboard", "העתקת {0} ללוח נכשלה"],
    ["{*} external, opens new window", "{0}, קישור חיצוני שנפתח בחלון חדש"],
    ['Delete agent "{*}"?', "למחוק את הסוכן ״{0}״?"],
    ['Delete trigger "{*}"?', "למחוק את הטריגר ״{0}״?"],
    ["Deleting {*}...", "{0} במחיקה…"],
    ["Loading {*}...", "{0} בטעינה…"],
    ["Updating {*}...", "{0} בעדכון…"],
    ["{*} is not supported", "{0} אינו נתמך"],
    ["{*} are not supported for this model", "{0}: לא נתמך במודל הזה"],
    ["Pricing is based on the configured model: {*}.", "המחיר נקבע לפי המודל שהוגדר: {0}."],
    ["{*} is ready", "{0} מוכן"],
    ["Your free quota resets in {*}", "המכסה החינמית תתאפס בעוד {0}"],
    ["You’ve reached your daily limit for this model (resets in {*}).", "הגעת למגבלה היומית במודל הזה (מתאפסת בעוד {0})."],
    ["Switching to this model will remove unsupported content ({*}). Do you want to continue?", "מעבר למודל הזה יסיר תוכן שאינו נתמך ({0}). להמשיך?"],
    ["Resize {*}", "שינוי גודל: {0}"],
    ["{*} is only available via a Google AI plan. Upgrade to unlock higher limits, advanced features, and more.", "{0} זמין רק בתוכנית Google AI. שדרוג מגדיל את המגבלות ופותח יכולות מתקדמות ועוד."],
    ["{*} is available on a paid Google AI plan, or pay per request with an API key.", "{0} זמין בתוכנית Google AI בתשלום, או בתשלום לפי בקשה עם מפתח API."],
    ["{*} is only available via pay per request with an API key. Link a paid API key to unlock higher limits, advanced features, and more.", "{0} זמין רק בתשלום לפי בקשה עם מפתח API. קישור מפתח בתשלום מגדיל את המגבלות ופותח יכולות מתקדמות ועוד."],
    ["Aspect ratio {*}", "יחס רוחב-גובה {0}"],
    ["Expires on {d}", "התוקף פג ב-{0}"],
    ["Updated {d}", "עודכן ב-{0}"],
    ["Created {d}", "נוצר ב-{0}"]
  ];

  // src/core/hebrew-ui.js
  var FLIP_ICONS = /* @__PURE__ */ new Set(["arrow_back", "arrow_forward", "arrow_left_alt", "arrow_right_alt", "chevron_left", "chevron_right", "chevron_forward", "chevron_backward", "arrow_right", "arrow_left", "keyboard_arrow_right", "keyboard_arrow_left", "keyboard_double_arrow_left", "keyboard_double_arrow_right", "left_panel_close", "left_panel_open", "right_panel_close", "right_panel_open", "dock_to_left", "dock_to_right", "menu_open", "send", "undo", "redo", "reply", "format_list_bulleted", "format_align_left", "notes", "subject", "short_text", "segment", "arrow_back_ios", "arrow_forward_ios", "navigate_next", "navigate_before", "first_page", "last_page", "logout", "login", "open_in_new", "arrow_outward", "north_east", "call_made", "subdirectory_arrow_right", "trending_flat", "prompt_suggestion", "text_snippet_forward", "start", "input", "output", "exit_to_app"]);
  var normal = (t) => t.replace(/\s+/g, " ").trim().toLowerCase().replaceAll("’", "'").replaceAll("…", "...");
  var MONTHS = ["ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"];
  var DATE = "(?:(?:mon|tue|wed|thu|fri|sat|sun)[a-z]*,? )?(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\\.? \\d{1,2}(?:, \\d{4})?(?:,? (?:at )?\\d{1,2}:\\d{2}(?::\\d{2})?(?: ?[ap]m)?)?";
  var ONLY_DATE = new RegExp(`^${DATE}$`);
  var ONLY_TIME = /^(\d{1,2}):(\d{2})(?::\d{2})? ?([ap])m$/;
  var clock = (h2, m, ap) => `${ap ? +h2 % 12 + (ap === "p" ? 12 : 0) : +h2}:${m}`;
  function hebrewDate(d) {
    const m = normal(d).match(/(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.? (\d{1,2})(?:, (\d{4}))?(?:,? (?:at )?(\d{1,2}):(\d{2})(?::\d{2})?(?: ?([ap])m)?)?/);
    if (!m) return d;
    const month = MONTHS["janfebmaraprmayjunjulaugsepoctnovdec".indexOf(m[1]) / 3];
    return `${m[2]} ב${month}${m[3] ? ` ${m[3]}` : ""}${m[4] ? `, ${clock(m[4], m[5], m[6])}` : ""}`;
  }
  var patterns;
  var compile = () => HE_PATTERNS.map(([en, he]) => {
    const kinds = [];
    const src = normal(en).replace(/[.*+?^$()|[\]\\]/g, "\\$&").replace(/\{(n|d|\\\*)\}/g, (_, k) => {
      kinds.push(k === "n" || k === "d" ? k : "*");
      return k === "n" ? "([\\d.,]+[kmb]?)" : k === "d" ? `(${DATE})` : "(.+?)";
    });
    return { re: new RegExp(`^${src}$`, "i"), he, kinds, weight: en.replace(/\{.\}/g, "").length - 0.1 * en.split("{*}").length };
  }).sort((a, b) => b.weight - a.weight);
  var TAILS = [[/\s*\*$/, " *"], [/\s*\.\.\.$/, "…"], [/\s*:$/, ":"], [/\s*\.$/, "."], [/\s*\($/, " ("]];
  function find(text2) {
    const key = normal(text2);
    const exact = (k) => Object.hasOwn(HE, k) ? HE[k] : null;
    let he = exact(key);
    if (he) return he;
    for (const [re, tail] of TAILS) if (re.test(key)) {
      he = exact(key.replace(re, ""));
      if (he) return he.replace(/[.:…]$/, "") + tail;
    }
    for (const t of [".", "...", ":"]) {
      he = exact(key + t);
      if (he) return he.replace(/[.:…]+$/, "");
    }
    if (ONLY_DATE.test(key)) return hebrewDate(key);
    const time = key.match(ONLY_TIME);
    if (time) return clock(time[1], time[2], time[3]);
    patterns ||= compile();
    const flat = text2.replace(/\s+/g, " ").trim().replaceAll("’", "'").replaceAll("…", "...");
    for (const p of patterns) {
      const m = flat.match(p.re);
      if (m && p.weight < 14 && p.kinds.some((k, i) => k === "*" && (m[i + 1].length > 34 || /[,.!?] /.test(m[i + 1])))) continue;
      if (m) return p.he.replace(/\{(\d)\}/g, (_, i) => p.kinds[i] === "d" ? hebrewDate(m[+i + 1]) : p.kinds[i] === "n" ? m[+i + 1] : exact(normal(m[+i + 1])) || m[+i + 1]);
    }
    return null;
  }
  var cache = /* @__PURE__ */ new Map();
  function translate(text2) {
    if (!text2 || text2.length > 900 || !/[A-Za-z]{2}|\d ?[AP]M/.test(text2)) return null;
    if (cache.has(text2)) return cache.get(text2);
    let he = find(text2);
    if (he != null) {
      const [, lead, tail] = text2.match(/^(\s*)[\s\S]*?(\s*)$/);
      const joins = /(?:^|\s)[בכלמשהו]$|\S-$/.test(he);
      he = lead + he + (joins ? "" : tail);
      if (he === text2) he = null;
    }
    if (cache.size > 4e3) cache.clear();
    cache.set(text2, he);
    return he;
  }
  var FIXED = /* @__PURE__ */ new Set(["playground", "untitled prompt", "untitled app", "untitled", "untitled chat", "stream", "stream realtime", "build", "new chat", "temporary chat", "chat", "home", "live", "gallery", "dashboard", "api keys", "projects", "usage", "billing", "logs", "spend", "rate limit", "changelog", "documentation", "generate media", "my apps", "history", "library", "prompt", "chat prompt", "image prompt", "video prompt", "audio prompt", "type", "name", "updated", "description", "just now", "today", "yesterday"]);
  function translateFixed(text2) {
    const k = normal(text2 || "");
    return FIXED.has(k) || ONLY_DATE.test(k) || /^(?:an?|\d+) \w+ ago$/.test(k) ? translate(text2) : null;
  }

  // src/core/mirror.js
  var SIDES = [
    ["left", "right"],
    ["margin-left", "margin-right"],
    ["padding-left", "padding-right"],
    ["border-left-width", "border-right-width"],
    ["border-left-style", "border-right-style"],
    ["border-left-color", "border-right-color"],
    ["border-top-left-radius", "border-top-right-radius"],
    ["border-bottom-left-radius", "border-bottom-right-radius"],
    ["scroll-margin-left", "scroll-margin-right"],
    ["scroll-padding-left", "scroll-padding-right"]
  ];
  var KEYWORDS = ["text-align", "float", "clear"];
  var FOUR = ["margin", "padding", "inset", "border-width", "border-style", "border-color"];
  var SHORT = ["border-left", "border-right"];
  var SKIP = /\[dir|:dir\(|studiostyle|data-ss-|studio-style|\.cdk-(?:overlay|global|visually|drag|virtual)|\.katex|\.hljs|monaco|\.cm-|CodeMirror|\.token\.|m[a-z]{2}-(?:mdc-)?(?:slider|switch|slide-toggle|linear-progress|circular-progress|progress|spinner|ripple)|waveform|(?:^|[\s,])(?:pre|code)\b/i;
  function split(v, sep) {
    const out = [];
    let d = 0, cur = "";
    for (const c of v) {
      if (c === "(") d++;
      else if (c === ")") d--;
      if (!d && (sep === " " ? /\s/.test(c) : c === sep)) {
        if (cur.trim()) out.push(cur.trim());
        cur = "";
      } else cur += c;
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }
  var negate = (v) => {
    const t = v.trim();
    if (/^[+-]?0(?:[a-z%]*)$/i.test(t)) return t;
    if (/^-[\d.]/.test(t)) return t.slice(1);
    if (/^\+?[\d.]/.test(t)) return `-${t.replace(/^\+/, "")}`;
    return `calc(-1 * ${/^calc\(/.test(t) ? t.slice(4) : t})`;
  };
  var flipTransform = (v) => v.replace(/\b(translate(?:X|3d)?)\(((?:[^()]|\((?:[^()]|\([^()]*\))*\))*)\)/g, (all, fn, args) => {
    const a = split(args, ",");
    a[0] = negate(a[0]);
    return `${fn}(${a.join(", ")})`;
  });
  var swapFour = (v) => {
    const p = split(v, " ");
    return p.length === 4 && p[1] !== p[3] ? [p[0], p[3], p[2], p[1]].join(" ") : null;
  };
  var swapRadius = (v) => {
    const halves = split(v, "/").map((h2) => {
      const p = split(h2, " ");
      return p.length === 4 ? [p[1], p[0], p[3], p[2]] : p.length === 3 ? [p[1], p[0], p[1], p[2]] : p.length === 2 ? [p[1], p[0]] : p;
    });
    const out = halves.map((h2) => h2.join(" ")).join(" / ");
    return out === v ? null : out;
  };
  function mirrorStyle(s) {
    const get = (p) => [s.getPropertyValue(p), s.getPropertyPriority(p)];
    const writes = [];
    const put = (p, [v, i]) => writes.push([p, v, i]);
    for (const [a, b] of SIDES) {
      const x = get(a), y = get(b);
      if (x[0] !== y[0] || x[1] !== y[1]) {
        put(a, y);
        put(b, x);
      }
    }
    for (const p of KEYWORDS) {
      const [v, i] = get(p);
      if (v === "left" || v === "right") put(p, [v === "left" ? "right" : "left", i]);
    }
    for (const p of FOUR) {
      const [v, i] = get(p);
      if (v.includes("var(")) {
        const f = swapFour(v);
        if (f) put(p, [f, i]);
      }
    }
    {
      const x = get(SHORT[0]), y = get(SHORT[1]);
      if ((x[0].includes("var(") || y[0].includes("var(")) && x[0] !== y[0]) {
        put(SHORT[0], y);
        put(SHORT[1], x);
      }
    }
    {
      const [v, i] = get("border-radius");
      if (v.includes("var(")) {
        const f = swapRadius(v);
        if (f) put("border-radius", [f, i]);
      }
    }
    {
      const [v, i] = get("transform");
      if (v && v !== "none") {
        const f = flipTransform(v);
        if (f !== v) put("transform", [f, i]);
      }
    }
    {
      const [v, i] = get("translate");
      if (v && v !== "none") {
        const p = split(v, " ");
        p[0] = negate(p[0]);
        put("translate", [p.join(" "), i]);
      }
    }
    {
      const [v, i] = get("transform-origin");
      if (/\b(left|right)\b/.test(v)) put("transform-origin", [v.replace(/\b(left|right)\b/g, (x) => x === "left" ? "right" : "left"), i]);
    }
    if (!writes.length) return false;
    for (const [p, v] of writes) if (!v) s.removeProperty(p);
    for (const [p, v, i] of writes) if (v) s.setProperty(p, v, i);
    return true;
  }
  var Mirror = class {
    constructor(doc = document) {
      this.doc = doc;
      this.on = false;
      this.reset();
    }
    reset() {
      this.done = /* @__PURE__ */ new WeakSet();
      this.undo = [];
      this.links = /* @__PURE__ */ new Map();
      this.waiting = /* @__PURE__ */ new WeakSet();
    }
    set(on) {
      if (on === this.on) return;
      this.on = on;
      if (on) return this.scan();
      for (const { rule: rule2, css } of this.undo) {
        try {
          rule2.style.cssText = css;
        } catch {
        }
      }
      for (const [link, copy] of this.links) {
        copy?.remove();
        link.disabled = false;
      }
      this.reset();
    }
    /** Mirror every stylesheet not handled yet. Cheap when there is nothing new. */
    scan() {
      if (!this.on) return;
      for (const l of this.doc.querySelectorAll('link[rel~="stylesheet"]')) if (!l.sheet && !this.waiting.has(l)) {
        this.waiting.add(l);
        l.addEventListener("load", () => this.scan(), { once: true });
      }
      if (this.undo.length > 4e4) this.undo = this.undo.filter(({ rule: rule2 }) => rule2.parentStyleSheet?.ownerNode?.isConnected ?? true);
      for (const sheet of [...this.doc.styleSheets, ...this.doc.adoptedStyleSheets || []]) {
        if (this.done.has(sheet)) continue;
        const own = sheet.ownerNode;
        if (own?.id === "studiostyle-css" || own?.dataset?.ssFont || own?.dataset?.ssMirror) {
          this.done.add(sheet);
          continue;
        }
        let rules;
        try {
          rules = sheet.cssRules;
        } catch {
          this.done.add(sheet);
          if (own?.localName === "link") this.copy(own);
          continue;
        }
        this.done.add(sheet);
        this.walk(rules);
      }
      for (const link of this.links.keys()) if (!link.isConnected) {
        this.links.get(link)?.remove();
        this.links.delete(link);
      }
    }
    walk(rules, inherited = false) {
      for (const rule2 of rules) {
        const type = rule2.constructor.name;
        if (type === "CSSKeyframesRule") {
          if (!SKIP.test(rule2.name)) for (const k of rule2.cssRules) this.flip(k);
          continue;
        }
        const skip = inherited || rule2.selectorText != null && SKIP.test(rule2.selectorText);
        if (rule2.style && !skip && (type === "CSSStyleRule" || type === "CSSNestedDeclarations")) this.flip(rule2);
        if (rule2.cssRules?.length) this.walk(rule2.cssRules, skip);
      }
    }
    flip(rule2) {
      const css = rule2.style.cssText;
      if (!/left|right|translate|margin|padding|inset|border|radius/.test(css)) return;
      if (mirrorStyle(rule2.style)) this.undo.push({ rule: rule2, css });
    }
    /** The main stylesheet comes from another origin and cannot be edited, so a mirrored copy takes its place. */
    async copy(link) {
      if (this.links.has(link) || !/gstatic\.com\/_\/|aistudio\.google\.com/.test(link.href)) return;
      this.links.set(link, null);
      try {
        const r = await fetch(link.href);
        if (!r.ok) throw new Error(String(r.status));
        const css = (await r.text()).replace(/url\((['"]?)(?!['"]?(?:data:|https?:|\/\/|#))([^'")]+)\1\)/g, (_, _q, u) => `url("${new URL(u, link.href)}")`);
        if (!this.on || !link.isConnected) return;
        const style = this.doc.createElement("style");
        style.dataset.ssMirror = "";
        style.textContent = css;
        link.after(style);
        this.walk(style.sheet.cssRules);
        link.disabled = true;
        this.links.set(link, style);
      } catch (e) {
        console.warn("[StudioStyle] main stylesheet left unmirrored", e);
      }
    }
  };

  // src/core/engine.js
  var BLOCKS = "p,h1,h2,h3,h4,h5,h6,ul,ol,table,blockquote,details,summary";
  var PRIVATE = `${SITE.markdown}, ms-cmark-node, ms-text-chunk, ms-docs-ast-node, pre, code, textarea, input, [contenteditable]:not([contenteditable="false"]), .monaco-editor, script, style, studio-style, ss-tools, ${SITE.icons}`;
  var NAMES = "ms-library-table tbody, .flyout-item-link, .page-title, .mode-title";
  var PROSE = "p, h1, h2, h3, h4, h5, h6, li, ul, ol, td, th, dd, blockquote";
  var ENGLISH = /[A-Za-z]{2,}(?:[^A-Za-z]+[A-Za-z][\w'’-]*){3}/;
  var ATTRS = ["aria-label", "title", "placeholder", "alt"];
  var ATTR_SEL = ATTRS.map((a) => `[${a}]`).join(",");
  var CONTROL = 'button, [role="button"], [ms-button], textarea, input';
  var Engine = class {
    constructor(store, doc = document) {
      this.store = store;
      this.doc = doc;
      this.root = doc.documentElement;
      this.css = null;
      this.dirty = /* @__PURE__ */ new Set();
      this.translated = /* @__PURE__ */ new Map();
      this.attrs = /* @__PURE__ */ new Map();
      this.mirror = new Mirror(doc);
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
      setInterval(() => {
        if (this.settings.mode === "time" && this.root.dataset.ssMode !== this.mode) this.syncMode();
      }, 3e4);
      this.media.addEventListener("change", () => this.apply());
      this.observer = new MutationObserver((list) => this.onMutations(list));
      this.observer.observe(this.root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["class", "data-studiostyle", ...ATTRS] });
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
      return resolveMode(this.settings, this.systemMode());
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
      this.mirror.set(this.on && this.settings.siteDir === "rtl");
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
      let modeChanged = false, sheets = false;
      for (const m of list) {
        if (m.type === "attributes" && ATTRS.includes(m.attributeName)) {
          if (this.on && this.settings.siteLang === "he") this.translateAttr(m.target, m.attributeName);
          continue;
        }
        if (m.type === "attributes") {
          if (m.target === this.root || m.target === this.doc.body) modeChanged = true;
          continue;
        }
        if (m.type === "characterData") {
          this.dirty.add(m.target);
          continue;
        }
        if (m.target.localName === "style" || m.target.localName === "head") sheets = true;
        for (const n of m.addedNodes) {
          if (n.localName === "style" || n.localName === "link") sheets = true;
          if (n !== this.style && n.localName !== "studio-style" && n.localName !== "ss-tools") this.dirty.add(n);
        }
        if (m.addedNodes.length === 0 && m.removedNodes.length) this.dirty.add(m.target);
        if (m.target === this.root) modeChanged = true;
      }
      if (this.on && (!this.style.isConnected || this.root.dataset.studiostyle !== "on")) {
        this.root.dataset.studiostyle = "on";
        this.attach();
      }
      if (sheets) this.mirror.scan();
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
      for (const map of [this.translated, this.attrs]) if (map.size > 800) {
        for (const n of map.keys()) if (!n.isConnected) map.delete(n);
      }
      this.onChange?.();
    }
    scanAll() {
      if (!this.on || !this.doc.body) return;
      this.mirror.scan();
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
        if (flip && node.parentElement) this.prose(node.parentElement);
        return;
      }
      if (node.nodeType !== 1 || node.closest("studio-style, ss-tools")) return;
      if (flip) for (const i of node.matches(SITE.icons) ? [node] : node.querySelectorAll(SITE.icons)) i.toggleAttribute("data-ss-flip", FLIP_ICONS.has(i.textContent.trim()) && !i.querySelector("span"));
      if (flip) this.prose(node);
      if (!he) return;
      for (const el of [...node.matches(ATTR_SEL) ? [node] : [], ...node.querySelectorAll(ATTR_SEL)]) for (const a of ATTRS) if (el.hasAttribute(a)) this.translateAttr(el, a);
      if (node.closest(PRIVATE)) return;
      const w = this.doc.createTreeWalker(node, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, (n) => n.nodeType === 1 ? n.matches(PRIVATE) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP : NodeFilter.FILTER_ACCEPT);
      const texts = [];
      for (let n; n = w.nextNode(); ) texts.push(n);
      texts.forEach((n) => this.translateText(n));
      if (flip) this.prose(node);
    }
    prose(node) {
      const up = node.closest(PROSE);
      for (const b of [...up ? [up] : [], ...node.querySelectorAll(PROSE)]) {
        if (b.closest(`${SITE.markdown}, studio-style, ss-tools`)) continue;
        const x = b.textContent;
        b.toggleAttribute("data-ss-ltr", ENGLISH.test(x) && !/[א-ת]/.test(x));
      }
    }
    translateText(n) {
      const v = (n.parentElement?.closest(NAMES) ? translateFixed : translate)(n.data);
      if (v) {
        this.translated.set(n, { from: n.data, to: v });
        n.data = v;
      }
    }
    translateAttr(el, name) {
      const from = el.getAttribute(name);
      if (!from || this.attrs.get(el)?.[name]?.to === from) return;
      if (el.closest("studio-style, ss-tools") || el.closest(PRIVATE) && !el.matches(CONTROL)) return;
      const v = (el.closest(NAMES) ? translateFixed : translate)(from);
      if (!v) return;
      const mine = this.attrs.get(el) || {};
      mine[name] = { from, to: v };
      this.attrs.set(el, mine);
      el.setAttribute(name, v);
      if (name === "placeholder" && el.localName === "textarea") this.inputDir(el);
    }
    resetText() {
      for (const el of this.doc.querySelectorAll("[data-ss-dir]")) {
        if (el.localName !== "textarea") el.removeAttribute("dir");
        delete el.dataset.ssDir;
      }
      this.doc.querySelectorAll("[data-ss-flip]").forEach((i) => i.removeAttribute("data-ss-flip"));
      this.doc.querySelectorAll("[data-ss-ltr]").forEach((e) => e.removeAttribute("data-ss-ltr"));
      for (const [n, { from, to }] of this.translated) if (n.data === to) n.data = from;
      for (const [el, names] of this.attrs) for (const [a, { from, to }] of Object.entries(names)) if (el.getAttribute(a) === to) el.setAttribute(a, from);
      this.translated.clear();
      this.attrs.clear();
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
    const user = { padding: `${pad * 0.7}px ${pad}px`, borderRadius: px(r), background: p.userBg, color: p.userText, maxWidth: "88%", alignSelf: s.userAlign === "full" || style === "cards" && s.userAlign === "site" ? "stretch" : s.userAlign !== "left" === panel.rtl ? "flex-start" : "flex-end" };
    const model = boxed ? { padding: `${pad * 0.8}px ${pad}px`, borderRadius: px(r), background: p.modelBg, color: p.modelText, border: `${bw} solid ${p.border}` } : {};
    if (style === "lines") {
      Object.assign(user, { background: "none", borderRadius: 0, borderInlineStart: `3px solid ${p.accent}`, alignSelf: "stretch", color: p.text });
      Object.assign(model, { paddingInlineStart: px(pad), borderInlineStart: `3px solid ${p.border}` });
    }
    if (style === "plain") Object.assign(user, { background: "none", padding: 0, alignSelf: "stretch", color: p.text, fontWeight: 600 });
    const shadow = { none: "none", soft: "0 2px 10px rgba(0,0,0,.07)", medium: "0 4px 16px rgba(0,0,0,.15)", strong: "0 8px 26px rgba(0,0,0,.26)" }[s.shadow] || "0 1px 4px rgba(0,0,0,.06)";
    const dirOf = (m) => m === "rtl" || m === "ltr" ? m : panel.rtl ? "rtl" : "ltr";
    const c = (i, x) => h("span", { style: { color: syn[i] } }, x);
    const bg = { dots: `radial-gradient(${alpha(p.accent, 0.4)} 1px,transparent 1.2px) 0 0/14px 14px`, grid: `linear-gradient(${alpha(p.accent, 0.16)} 1px,transparent 1px) 0 0/18px 18px,linear-gradient(90deg,${alpha(p.accent, 0.16)} 1px,transparent 1px) 0 0/18px 18px`, gradient: `linear-gradient(160deg,${alpha(p.accent, 0.32)},transparent 60%)`, rings: `repeating-radial-gradient(circle at 50% 120%,${alpha(p.accent, 0.22)} 0 1px,transparent 1px 16px)`, paper: `linear-gradient(transparent calc(100% - 1px),${alpha(p.accent, 0.25)} 0) 0 0/100% 18px`, aurora: `radial-gradient(circle at 10% 0,${alpha(p.accent, 0.4)},transparent 60%),radial-gradient(circle at 100% 100%,${alpha("#ff5fa2", 0.25)},transparent 55%)` }[s.bgKind];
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
      const act = { KeyS: () => this.toggle(), KeyP: () => this.nextProfile(), KeyF: () => this.store.set("focus", !this.store.settings.focus), KeyK: () => this.tools?.palette(), KeyO: () => this.tools?.toggle("find"), KeyU: () => this.tools?.toggle("snippets"), ArrowUp: () => this.tools?.turn(-1), ArrowDown: () => this.tools?.turn(1) }[e.code];
      if (e.code.startsWith("Arrow") && e.composedPath()[0]?.matches?.("input,textarea,[contenteditable]") && e.composedPath()[0].value) return;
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
      return paletteFor(this.store.settings, mode);
    }
    paint() {
      this.tools?.paint();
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
      const custom = { themes: () => this.themes(), colors: () => this.colors(), hide: () => this.hide(), profiles: () => this.profiles(), advanced: () => this.advanced(), tools: () => this.toolsPage() }[id];
      const changed = ids.some((i) => i in this.store.profile.s);
      const showPv = !["hide", "profiles", "advanced", "tools"].includes(id);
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
      if (search && !["range", "choice", "toggle", "text"].includes(d.type) || search && d.ui === "themes") {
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
      if (d.type === "text") return row(label, h("input", { class: "input", style: { marginTop: "8px" }, dir: "auto", maxlength: d.max, "aria-labelledby": `${id}-l`, placeholder: this.t.def, value: v, "data-k": d.id, oninput: (e) => this.setLive(d.id, e.target.value) }));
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
      const fmt = (x) => d.unit === "%" ? `${x}%` : d.unit === "×" ? `${x}` : d.unit === "h" ? `${String(x).padStart(2, "0")}:00` : `${x}px`;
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
        const p = id === "own" ? paletteFor({ ...s, theme: "own", colors: {} }, mode) : palette(id, mode);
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
        h("h4", {}, t.grow),
        h("p", { class: "note" }, t.growNote),
        this.grower(),
        s.theme === "own" && this.control(byId("seedTone")),
        h("h4", { id: "c-theme-l", style: { marginBottom: "10px" } }, t.allThemes),
        this.radios("c-theme-l", byId("theme").options, s.theme, "theme", "theme", "themes", (o, n) => [art(o), h("span", {}, this.l(n))])
      ];
    }
    grower() {
      const { t, store } = this, s = store.settings;
      const use = (c, live) => {
        const v = normalizeHex(c);
        if (!v) return;
        if (live) this.live = true;
        store.patch({ seed: v, theme: "own" });
        if (store.profile.s.seed && v === DEFAULTS.seed) store.reset(["seed"]);
        this.live = false;
      };
      const swatch = h("input", { type: "color", "aria-label": t.grow, "data-k": "seed" });
      swatch.value = s.seed;
      swatch.addEventListener("input", () => use(swatch.value, true));
      swatch.addEventListener("change", () => this.render());
      return h("div", { class: "grow" }, swatch, ["#0a7a98", "#0c7a57", "#a25a14", "#b0213f", "#7443c0", "#2f5fd0"].map((c) => h("button", { class: "sd", style: { background: c }, "aria-label": `${t.grow}: ${c}`, "aria-pressed": String(s.theme === "own" && s.seed === c), "data-k": `sd-${c}`, onclick: () => use(c) })), h("button", { class: "btn", "data-k": "shuffle", onclick: () => this.shuffle() }, icon("dice", { size: 18 }), t.shuffle));
    }
    /** A random colour in a range that always gives a pleasant, readable theme. */
    shuffle() {
      const r = Math.random;
      this.store.patch({ theme: "own", seed: hsl(r() * 360, 0.45 + r() * 0.35, 0.36 + r() * 0.12), seedTone: ["calm", "soft", "vivid"][Math.floor(r() * 3)] });
    }
    toolsPage() {
      const { t, tools } = this, T2 = tools.t, go = (f) => () => {
        this.close();
        f();
      };
      const b = (k, ic, label, run, kb) => h("button", { class: "btn", "data-k": k, onclick: go(run) }, icon(ic, { size: 18, flip: ic === "list" }), h("span", { style: { flex: "1", textAlign: "start" } }, label), kb && h("kbd", {}, kb));
      return [
        h("div", { class: "stack" }, b("o-pal", "command", T2.palette, () => tools.palette(), "Alt+Shift+K"), b("o-find", "list", T2.find, () => tools.show("find"), "Alt+Shift+O"), b("o-snip", "bookmark", T2.snippets, () => tools.show("snippets"), "Alt+Shift+U"), b("o-exp", "file", T2.export, () => tools.show("export"))),
        h("p", { class: "note" }, t.arrows, " ", h("span", { class: "ltr" }, "Alt+Shift+↑ / ↓")),
        ...SETTINGS.filter((d) => d.cat === "tools").map((d) => this.control(d))
      ];
    }
    preset(x) {
      const keep = {};
      for (const k of ["mode", "siteDir", "siteLang", "msgDir", "inputDir", "customCss", "customHide", "navSide", "runSide", "nameMe", "nameModel", "rail", "counter", "draft", "doneAlert", "userMax", "dayStart", "dayEnd"]) if (k in this.store.profile.s) keep[k] = this.store.profile.s[k];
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
        h("h4", {}, t.share),
        h("p", { class: "note" }, t.shareNote),
        h(
          "div",
          { class: "btns" },
          h("button", { class: "btn", "data-k": "code-copy", onclick: () => navigator.clipboard.writeText(toCode(store.profile)).then(() => this.toast(t.codeCopied), () => this.toast(t.copyFailed)) }, icon("share", { size: 18 }), t.codeCopy),
          h("button", { class: "btn", "data-k": "code-paste", onclick: () => this.ask(t.codePaste, "", (v) => {
            try {
              const p = fromCode(v);
              store.add(p.name, p.s);
              this.toast(t.imported(1));
            } catch {
              this.toast(t.badCode);
            }
          }, "SS1-…", 2e4) }, icon("up", { size: 18 }), t.codePaste)
        ),
        h("h4", {}, t.io),
        h("p", { class: "note" }, t.ioNote),
        file,
        h(
          "div",
          { class: "btns" },
          h("button", { class: "btn", onclick: () => file.click() }, icon("up", { size: 18 }), t.import),
          h("button", { class: "btn", onclick: () => this.download([store.profile], store.profile.name) }, icon("down", { size: 18 }), t.exportOne),
          (profiles.length > 1 || store.snippets.length > 0) && h("button", { class: "btn", onclick: () => this.download(profiles, "studiostyle-profiles", store.snippets) }, icon("down", { size: 18 }), t.exportAll)
        )
      ];
    }
    download(profiles, name, snippets) {
      const url = URL.createObjectURL(new Blob([serialize(profiles, snippets)], { type: "application/json" }));
      const a = h("a", { href: url, download: `${name.replace(/[\\/:*?"<>|]+/g, "-")}.studiostyle.json` });
      this.root.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1e4);
    }
    import(text2) {
      const { t, store } = this;
      let r;
      try {
        r = parseImport(text2);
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
        const have = new Set(store.snippets.map((x) => x.text)), fresh = r.snippets.filter((x) => !have.has(x.text));
        if (fresh.length) store.setSnippets([...store.snippets, ...fresh]);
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
        h("div", {}, [["Alt+Shift+S", t.scOpen], ["Alt+Shift+P", t.scProfile], ["Alt+Shift+F", t.scFocus], ["Alt+Shift+K", this.tools.t.palette], ["Alt+Shift+O", this.tools.t.find], ["Alt+Shift+U", this.tools.t.snippets], ["Alt+Shift+↑", this.tools.t.prevTurn], ["Alt+Shift+↓", this.tools.t.nextTurn]].map(([k, n]) => h("div", { class: "line" }, h("span", { class: "lbl" }, n), h("kbd", {}, k)))),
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
    ask(title, value, done, hint = this.t.profileName, max = 60) {
      const input = h("input", { class: "input", maxlength: max, value, dir: "auto", "aria-label": title, placeholder: hint });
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
    toast(text2, action, run, ms = 5e3) {
      this.root.querySelector(".toast")?.remove();
      const el = h("div", { class: "toast", role: "status" }, h("span", { dir: "auto" }, text2), action && h("button", { onclick: () => {
        el.remove();
        run();
      } }, action));
      this.root.append(el);
      setTimeout(() => el.remove(), ms);
    }
  };

  // src/ui/tool-strings.js
  var TSTR = {
    he: {
      tools: "כלי שיחה",
      find: "ניווט וחיפוש בשיחה",
      findHint: "חיפוש בשיחה",
      prevHit: "הקודם",
      nextHit: "הבא",
      toTop: "לתחילת השיחה",
      toBottom: "לסוף השיחה",
      export: "ייצוא השיחה",
      snippets: "הנחיות שמורות",
      palette: "לוח פקודות",
      settings: "הגדרות",
      back: "חזרה",
      prevTurn: "להודעה הקודמת שלי",
      nextTurn: "להודעה הבאה שלי",
      me: "אני",
      model: "המודל",
      noTurns: "עדיין אין הודעות בשיחה.",
      unread: "הודעה שטרם נטענה",
      hits: (n) => n === 1 ? "תוצאה אחת" : n === 2 ? "שתי תוצאות" : `${n} תוצאות`,
      noHits: "לא נמצאו תוצאות",
      readAll: (n) => n === 1 ? "הודעה אחת טרם נטענה. טעינה" : `${n} הודעות טרם נטענו. טעינת כל השיחה`,
      reading: (i, n) => `קריאת הודעה ${i} מתוך ${n}`,
      exportNote: "השיחה נשמרת במחשב בלבד. מהלך החשיבה של המודל אינו נכלל.",
      copyMd: "העתקה כטקסט מעוצב (Markdown)",
      saveHtml: "שמירה כדף לקריאה ולהדפסה",
      saveMd: "שמירה כקובץ Markdown",
      exported: "הייצוא הושלם",
      partial: (n) => `הייצוא הושלם, אבל ${n === 1 ? "הודעה אחת לא נטענה ואינה כלולה" : `${n} הודעות לא נטענו ואינן כלולות`} בו.`,
      exportFailed: "הייצוא נכשל. כדאי לנסות שוב.",
      stillRunning: "המודל עדיין כותב. אפשר לייצא כשהתשובה תושלם.",
      snippetsNote: "כאן שומרים הנחיות שחוזרים אליהן, ומוסיפים אותן לתיבת הכתיבה בלחיצה.",
      newSnippet: "הנחיה חדשה",
      keepCurrent: "שמירת הטקסט שבתיבת הכתיבה",
      addSamples: "הוספת דוגמאות",
      edit: "עריכה",
      remove: "מחיקה",
      removed: (n) => `ההנחיה ״${n}״ נמחקה`,
      snippetName: "שם ההנחיה",
      snippetText: "תוכן ההנחיה",
      fieldsNote: "שדה בסוגריים מסולסלים כפולים, כמו {{נושא}}, יוצג למילוי לפני ההוספה.",
      save: "שמירה",
      cancel: "ביטול",
      insert: "הוספה לתיבת הכתיבה",
      noComposer: "אין בדף הזה תיבת כתיבה",
      snippetHint: "הנחיה שמורה",
      samples: [["סיכום לנקודות", "סכם את הטקסט הבא לנקודות עיקריות, בעברית ברורה, ולבסוף הוסף משפט מסכם אחד:\n\n{{הטקסט}}"], ["הסבר פשוט", "הסבר לי את הנושא {{נושא}} במילים פשוטות, עם דוגמה אחת מחיי היום־יום."], ["שיפור ניסוח", "שפר את הניסוח של הטקסט הבא בלי לשנות את המשמעות, ופרט בקצרה מה שינית:\n\n{{הטקסט}}"], ["בדיקת קוד", "עבור על הקוד הבא. ציין באגים, מקרי קצה ובעיות אבטחה לפי סדר חשיבות, והצע תיקון לכל אחד:\n\n{{הקוד}}"], ["תרגום", "תרגם ל{{שפת היעד}} בשפה טבעית, ושמור על המונחים המקצועיים:\n\n{{הטקסט}}"]],
      paletteHint: "מה תרצו לעשות? למשל: כהה, ייצוא, גופן",
      noCommand: "לא נמצאה פקודה מתאימה",
      turnOn: "הפעלה",
      turnOff: "כיבוי",
      ready: "התשובה מוכנה",
      draftFound: "נמצאה טיוטה שלא נשלחה",
      restore: "שחזור",
      count: (w, c) => `מילים: ${w} · תווים: ${c}`
    },
    en: {
      tools: "Chat tools",
      find: "Navigate and search",
      findHint: "Search this conversation",
      prevHit: "Previous",
      nextHit: "Next",
      toTop: "To the start",
      toBottom: "To the end",
      export: "Export conversation",
      snippets: "Saved prompts",
      palette: "Command palette",
      settings: "Settings",
      back: "Back",
      prevTurn: "My previous message",
      nextTurn: "My next message",
      me: "Me",
      model: "Model",
      noTurns: "No messages yet.",
      unread: "Message not loaded yet",
      hits: (n) => n === 1 ? "1 result" : `${n} results`,
      noHits: "No results",
      readAll: (n) => n === 1 ? "1 message not loaded yet. Load it" : `${n} messages not loaded yet. Load all`,
      reading: (i, n) => `Reading message ${i} of ${n}`,
      exportNote: "Saved on your computer only. The model’s thoughts are not included.",
      copyMd: "Copy as Markdown",
      saveHtml: "Save as a page to read or print",
      saveMd: "Save as a Markdown file",
      exported: "Export finished",
      partial: (n) => `Export finished, but ${n === 1 ? "1 message" : `${n} messages`} could not be loaded and ${n === 1 ? "is" : "are"} missing.`,
      exportFailed: "Export failed. Try again.",
      stillRunning: "The model is still writing. Export when the reply is complete.",
      snippetsNote: "Keep prompts you use often here and add them to the prompt box with one click.",
      newSnippet: "New prompt",
      keepCurrent: "Save the text in the prompt box",
      addSamples: "Add examples",
      edit: "Edit",
      remove: "Delete",
      removed: (n) => `“${n}” deleted`,
      snippetName: "Name",
      snippetText: "Prompt text",
      fieldsNote: "A field in double braces, like {{topic}}, is filled in before inserting.",
      save: "Save",
      cancel: "Cancel",
      insert: "Add to the prompt box",
      noComposer: "This page has no prompt box",
      snippetHint: "Saved prompt",
      samples: [["Summary in points", "Summarize the following text as key points and end with one concluding sentence:\n\n{{text}}"], ["Explain simply", "Explain {{topic}} in simple words, with one everyday example."], ["Improve wording", "Improve the wording of this text without changing its meaning, and briefly list what you changed:\n\n{{text}}"], ["Code review", "Review this code. List bugs, edge cases and security issues by importance, with a fix for each:\n\n{{code}}"], ["Translate", "Translate into {{target language}} naturally, keeping professional terms:\n\n{{text}}"]],
      paletteHint: "What would you like to do? Try: dark, export, font",
      noCommand: "No matching command",
      turnOn: "Turn on",
      turnOff: "Turn off",
      ready: "Reply ready",
      draftFound: "An unsent draft was found",
      restore: "Restore",
      count: (w, c) => `${w} words · ${c} characters`
    }
  };

  // src/core/conversation.js
  var SKIP2 = `${SITE.thoughts}, .author-label, .turn-footer, .actions-container, button:not(.image-lightbox-trigger), script, style, ${SITE.icons}`;
  var clean = (s) => s.replace(/\u200b/g, "").replace(/[ \t\n\r]+/g, " ");
  var isUser = (turn) => !!turn.querySelector(SITE.userTurn);
  var turnsOf = (doc = document) => [...doc.querySelectorAll(SITE.turn)];
  var blocksOf = (turn) => [...turn.querySelectorAll(SITE.markdown)].filter((b) => !b.parentElement.closest(SITE.markdown) && !b.closest(SITE.thoughts));
  var composerOf = (doc = document) => [...doc.querySelectorAll(`${SITE.composer} textarea`)].find((t) => t.checkVisibility?.() ?? true) || null;
  var isRunning = (doc = document) => !!doc.querySelector(SITE.running);
  var titleOf = (doc = document) => clean(doc.querySelector(`${SITE.toolbar} h1`)?.textContent || "").trim() || "AI Studio";
  var BLOCK = "p,h1,h2,h3,h4,h5,h6,ul,ol,table,blockquote,pre,hr,details,ms-code-block,.katex-display,div,section";
  var tex = (el) => el.querySelector("annotation")?.textContent.trim() || el.textContent.trim();
  function codeOf(el) {
    const code2 = el.querySelector("pre code") || el.querySelector("pre") || el;
    const own = el.closest("ms-code-block")?.getAttribute("data-test-language");
    const cls = [...code2.classList, ...code2.querySelector('[class*="language-"]')?.classList || []].join(" ").match(/language-([\w+#-]+)/)?.[1];
    const head = el.localName === "ms-code-block" ? el.querySelector(".title-text")?.textContent.trim() : "";
    return { lang: (own || cls || head || "").toLowerCase().replace(/\s.*$/, ""), text: code2.textContent.replace(/\n+$/, "") };
  }
  function inline(node) {
    let out = "";
    for (const n of node.childNodes) {
      if (n.nodeType === 3) {
        out += clean(n.data);
        continue;
      }
      if (n.nodeType !== 1 || n.matches(SKIP2)) continue;
      const wrap = (m) => {
        const t = inline(n), x = t.trim();
        return x ? t.replace(x, () => `${m}${x}${m}`) : t;
      };
      const tag = n.localName;
      if (n.matches(".katex")) out += `$${tex(n)}$`;
      else if (tag === "br") out += "\n";
      else if (tag === "strong" || tag === "b") out += wrap("**");
      else if (tag === "em" || tag === "i") out += wrap("*");
      else if (tag === "del" || tag === "s") out += wrap("~~");
      else if (tag === "code" || n.matches(".inline-code")) {
        const t = n.textContent;
        out += t.includes("`") ? `\`\` ${t} \`\`` : `\`${t}\``;
      } else if (tag === "a") out += /^https?:/.test(n.href) ? `[${inline(n).trim()}](${n.href})` : inline(n);
      else if (tag === "img") out += /^https?:/.test(n.src) ? `![${n.alt}](${n.src})` : "";
      else out += inline(n);
    }
    return out;
  }
  function toMarkdown(el) {
    const parts = [];
    const list = (l, depth) => [...l.querySelectorAll("li")].filter((x) => x.parentElement.closest("ul,ol") === l).map((li, i) => {
      const mark = l.localName === "ol" ? `${(l.start || 1) + i}. ` : "- ";
      const box = li.querySelector("mat-checkbox"), done = box && box.closest("li") === li ? box.matches(".mat-mdc-checkbox-checked") || box.querySelector("input")?.checked ? "[x] " : "[ ] " : "";
      const body = done + block(li, depth + 1).join("\n\n").replace(/\n\n(?=\s*(?:- |\d+\. ))/g, "\n");
      return mark + body.replace(/\n(?=.)/g, `
${" ".repeat(mark.length)}`);
    }).join("\n");
    function block(node, depth = 0) {
      const out = [];
      let run = "";
      const flush = () => {
        const t = run.replace(/ *\n */g, "\n").trim();
        if (t) out.push(t);
        run = "";
      };
      for (const n of node.childNodes) {
        if (n.nodeType === 3) {
          run += clean(n.data);
          continue;
        }
        if (n.nodeType !== 1 || n.matches(SKIP2)) continue;
        const tag = n.localName;
        if (!n.matches(BLOCK) && !n.querySelector(BLOCK)) {
          run += inline({ childNodes: [n] });
          continue;
        }
        flush();
        if (tag === "ms-code-block" || tag === "pre") {
          const c = codeOf(n), f = c.text.includes("```") ? "````" : "```";
          out.push(`${f}${c.lang}
${c.text}
${f}`);
        } else if (n.matches(".katex-display")) out.push(`$$
${tex(n)}
$$`);
        else if (/^h[1-6]$/.test(tag)) out.push(`${"#".repeat(+tag[1])} ${inline(n).trim()}`);
        else if (tag === "p") {
          const t = inline(n).replace(/ *\n */g, "  \n").trim();
          if (t) out.push(t);
        } else if (tag === "ul" || tag === "ol") out.push(list(n, depth));
        else if (tag === "hr") out.push("---");
        else if (tag === "blockquote") out.push(block(n).join("\n\n").replace(/^/gm, "> "));
        else if (tag === "table") {
          const rows = [...n.querySelectorAll("tr")].map((r) => [...r.querySelectorAll("th,td")].map((c) => inline(c).trim().replace(/\|/g, "\\|").replace(/\n/g, "<br>")));
          if (rows.length) out.push([rows[0], rows[0].map(() => "---"), ...rows.slice(1)].map((r) => `| ${r.join(" | ")} |`).join("\n"));
        } else out.push(...block(n, depth));
      }
      flush();
      return out;
    }
    if (el.matches(".user-chunk, .very-large-text-container") && !el.querySelector(SITE.cmark)) return el.textContent.trim();
    parts.push(...block(el));
    return parts.join("\n\n");
  }
  var esc2 = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  var KEEP = /* @__PURE__ */ new Set(["p", "h1", "h2", "h3", "h4", "h5", "h6", "ul", "ol", "li", "table", "thead", "tbody", "tr", "th", "td", "blockquote", "strong", "b", "em", "i", "del", "s", "sup", "sub", "mark", "kbd", "u", "br", "hr", "a"]);
  function toHtml(el) {
    let out = "";
    for (const n of el.childNodes) {
      if (n.nodeType === 3) {
        out += esc2(n.data);
        continue;
      }
      if (n.nodeType !== 1 || n.matches(SKIP2)) continue;
      const tag = n.localName, dir = n.getAttribute("dir");
      if (tag === "ms-code-block" || tag === "pre") out += `<pre dir="ltr"><code>${esc2(codeOf(n).text)}</code></pre>`;
      else if (n.matches(".katex")) out += `<code dir="ltr">${esc2(tex(n))}</code>`;
      else if (tag === "code" || n.matches(".inline-code")) out += `<code>${esc2(n.textContent)}</code>`;
      else if (tag === "br" || tag === "hr") out += `<${tag}>`;
      else if (tag === "td" && n.closest(".table-header")) out += `<th>${toHtml(n)}</th>`;
      else if (KEEP.has(tag)) out += `<${tag}${dir === "rtl" || dir === "ltr" ? ` dir="${dir}"` : ""}${tag === "a" && /^https?:/.test(n.href) ? ` href="${esc2(n.href)}"` : ""}>${toHtml(n)}</${tag}>`;
      else out += toHtml(n);
    }
    return out;
  }
  var wait = (ms) => new Promise((r) => setTimeout(r, ms));
  function scrollerOf(el) {
    for (let p = el?.parentElement; p; p = p.parentElement) if (p.scrollHeight > p.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(p).overflowY)) return p;
    return document.scrollingElement;
  }
  var Conversation = class {
    constructor(doc = document) {
      this.doc = doc;
      this.seen = /* @__PURE__ */ new Map();
    }
    /** Remember what is rendered now; returns every message in order, with text where known. */
    read() {
      const turns = turnsOf(this.doc), out = [], live = /* @__PURE__ */ new Set();
      for (const el of turns) {
        const key = el.id || el;
        live.add(key);
        const boxes = blocksOf(el);
        let hit = this.seen.get(key);
        if (boxes.length) {
          const text2 = boxes.map((b) => b.textContent).join("\n");
          if (hit?.raw !== text2) {
            hit = { raw: text2, text: clean(this.plain(boxes)).trim(), heads: [...el.querySelectorAll("ms-cmark-node :is(h1,h2,h3)")].filter((x) => !x.closest(SITE.thoughts)).map((x) => clean(x.textContent).trim()).filter(Boolean) };
            this.seen.set(key, hit);
          }
        }
        out.push({ el, key, user: isUser(el), known: !!hit, text: hit?.text || "", heads: hit?.heads || [], rendered: boxes.length > 0 });
      }
      for (const k of this.seen.keys()) if (!live.has(k)) this.seen.delete(k);
      return out;
    }
    plain(boxes) {
      let out = "";
      for (const b of boxes) {
        const w = this.doc.createTreeWalker(b, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, (n) => n.nodeType === 1 ? n.matches(SKIP2) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_ACCEPT);
        for (let n; n = w.nextNode(); ) out += n.nodeType === 3 ? n.data : n.matches(BLOCK) || n.localName === "li" ? "\n" : "";
      }
      return out;
    }
    /** Walk through the whole conversation, bringing unrendered messages into view, then return to where the reader was. */
    async collect(progress = () => {
    }, make = (el) => ({ md: blocksOf(el).map(toMarkdown).join("\n\n"), html: blocksOf(el).map((b) => b.matches(".user-chunk") && !b.querySelector(SITE.cmark) ? `<p>${esc2(b.textContent.trim()).replace(/\n/g, "<br>")}</p>` : toHtml(b)).join("") })) {
      const turns = turnsOf(this.doc), scroller = scrollerOf(turns[0]), at = scroller.scrollTop, out = [];
      let missing = 0;
      for (let i = 0; i < turns.length; i++) {
        const el = turns[i];
        progress(i + 1, turns.length);
        if (!blocksOf(el).length && !el.querySelector(SITE.thoughts)) {
          el.scrollIntoView({ block: "start", behavior: "instant" });
          for (let k = 0; k < 24 && !blocksOf(el).length; k++) await wait(50);
          if (!blocksOf(el).length && !el.querySelector("ms-thought-chunk, img, audio, video")) missing++;
        }
        const c = make(el);
        if (c.md || c.html) out.push({ user: isUser(el), ...c });
      }
      this.read();
      scroller.scrollTo({ top: at, behavior: "instant" });
      return { messages: out, missing };
    }
  };
  var asMarkdown = (title, messages2, names) => `# ${title}

${messages2.map((m) => `## ${m.user ? names[0] : names[1]}

${m.md}`).join("\n\n")}
`;
  function asHtml(title, messages2, names, lang) {
    const all = messages2.map((m) => m.md).join("\n"), rtl = detectDir(all) === "rtl";
    return `<!DOCTYPE html>
<html lang="${rtl ? "he" : "en"}" dir="${rtl ? "rtl" : "ltr"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc2(title)}</title><style>
:root{color-scheme:light dark}body{max-width:760px;margin:0 auto;padding:40px 20px 80px;font:17px/1.75 Heebo,"Segoe UI",Arial,sans-serif;color:light-dark(#22222b,#e6e6ee);background:light-dark(#fff,#16161d)}
h1{font-size:1.7em;line-height:1.3}article{margin:28px 0}article>b{display:block;font-size:.85em;color:light-dark(#66667a,#a5a5b8);margin-bottom:6px}.me{background:light-dark(#f0effc,#26253c);border-radius:16px;padding:14px 20px}.me>:last-child{margin-bottom:0}
pre{background:light-dark(#f5f5f8,#0f0f15);border:1px solid light-dark(#e2e2ea,#32323f);border-radius:12px;padding:14px 16px;overflow:auto;text-align:left;font-size:.85em;line-height:1.5}code{font-family:Consolas,Menlo,monospace;unicode-bidi:isolate}
table{border-collapse:collapse;width:100%}th,td{border:1px solid light-dark(#dcdce6,#3a3a48);padding:7px 11px;text-align:start}blockquote{margin-inline:0;padding-inline-start:16px;border-inline-start:3px solid light-dark(#c9c9d8,#4a4a5c)}a{color:light-dark(#4438ca,#a29bff)}
@media print{body{padding:0;max-width:none}pre{white-space:pre-wrap}article{break-inside:auto}}</style></head><body><h1 dir="auto">${esc2(title)}</h1>
${messages2.map((m) => `<article class="${m.user ? "me" : "model"}" dir="${detectDir(m.md) || (rtl ? "rtl" : "ltr")}"><b dir="${lang === "he" ? "rtl" : "ltr"}">${esc2(m.user ? names[0] : names[1])}</b>${m.html}</article>`).join("\n")}
</body></html>`;
  }
  function insertText(box, text2) {
    box.focus();
    if (box.ownerDocument.execCommand?.("insertText", false, text2)) return;
    box.setRangeText(text2, box.selectionStart, box.selectionEnd, "end");
    box.dispatchEvent(new Event("input", { bubbles: true }));
  }

  // src/ui/tools.js
  var LOOK = `
.rail{position:fixed;width:30px;display:grid;gap:2px;opacity:.72;transition:opacity .15s}
.rail:hover,.rail:focus-within,.rail[data-open]{opacity:1}
.rail .ib{width:30px;height:32px;border-radius:9px}
.rail .ib[aria-expanded=true]{background:var(--active);color:var(--text)}
.pop{position:fixed;width:min(350px,calc(100vw - 24px));max-height:min(560px,calc(100vh - 100px));display:flex;flex-direction:column;background:var(--bg);border:1px solid var(--border-strong);border-radius:16px;box-shadow:0 18px 54px rgba(0,0,0,.24);overflow:hidden}
.pop>.ph{display:flex;align-items:center;gap:8px;padding:12px 14px 8px}.pop .ph h3{flex:1;font-size:16.5px}
.pop .ph .ib{width:30px;height:30px}
.pop>.pb{overflow-y:auto;padding:4px 14px 14px;scrollbar-width:thin}
.pop .search{padding:0 14px 8px;display:flex;gap:6px;align-items:center}.pop .search .input{flex:1}
.pop .search .ib{width:32px;height:32px}
.it{display:block;width:100%;text-align:start;padding:8px 10px;border-radius:10px;line-height:1.4;overflow-wrap:anywhere}
.it:hover,.it[data-on]{background:var(--hover)}.it[aria-current]{background:var(--active)}
.it.sub{padding-block:4px;padding-inline-start:26px;font-size:13.5px;color:var(--muted)}
.it.me{font-weight:500}.it b{color:var(--link);font-weight:600}.it small{display:block;color:var(--muted);font-size:13px}
.clamp,.it small.clamp{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.snip{display:flex;align-items:center;gap:2px}.snip .it{flex:1;min-width:0}.snip .ib{width:30px;height:30px}
.pop .btn{width:100%;justify-content:flex-start;margin-top:8px}.pop .btns .btn{width:auto}
.area{width:100%;min-height:130px;margin-top:8px;padding:10px 12px;resize:vertical;background:var(--surface);border:1px solid var(--border-strong);border-radius:10px;line-height:1.6}
.pal{position:fixed;inset:0;background:rgba(0,0,0,.32);display:grid;justify-items:center;align-items:start;padding:12vh 12px 0}
.pal .box{width:min(580px,100%);max-height:66vh;display:flex;flex-direction:column;background:var(--bg);border:1px solid var(--border-strong);border-radius:18px;box-shadow:0 24px 80px rgba(0,0,0,.35);overflow:hidden}
.pal .q{padding:14px;border-bottom:1px solid var(--border)}.pal .q .input{height:44px;font-size:16.5px}
.pal .ls{overflow-y:auto;padding:8px;scrollbar-width:thin}
.pal .it{display:flex;align-items:center;gap:11px;padding:8px 11px}.pal .it svg{color:var(--muted);flex:none}.pal .it span{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pal .it small{display:inline;white-space:nowrap}
.count{position:fixed;padding:2px 10px;border-radius:9px;background:var(--surface);border:1px solid var(--border);color:var(--muted);font-size:12.5px;font-variant-numeric:tabular-nums;pointer-events:none!important;white-space:nowrap}
.pal kbd{padding:1px 8px;border-bottom-width:1px;color:var(--muted);background:none}`;
  var DRAFT = "studiostyle-draft";
  var DONE = "✓ ";
  var Tools = class {
    constructor(store, engine, panel) {
      Object.assign(this, { store, engine, panel, talk: new Conversation(), view: null, query: "" });
      this.host = document.createElement("ss-tools");
      this.host.style.cssText = "all:initial";
      this.shadow = this.host.attachShadow({ mode: "open" });
      this.root = h("div", { class: "root", style: { zIndex: 2147483500 } });
      this.shadow.append(h("style", {}, CSS_TEXT + LOOK), this.root);
      for (const t of ["keydown", "keyup", "keypress"]) this.root.addEventListener(t, (e) => {
        if (!(e.altKey && e.shiftKey)) e.stopPropagation();
      });
      this.root.addEventListener("keydown", (e) => {
        if (e.key === "Escape") this.close();
      });
    }
    get t() {
      return TSTR[this.store.prefs.lang];
    }
    get li() {
      return this.panel.li;
    }
    get on() {
      return this.store.prefs.enabled;
    }
    get s() {
      return this.store.settings;
    }
    mount() {
      const attach = () => {
        if (document.body && this.host.parentNode !== document.body) document.body.append(this.host);
      };
      attach();
      new MutationObserver(attach).observe(document.body, { childList: true });
      this.store.subscribe((_, why) => {
        if (why !== "saved") this.render();
      });
      this.engine.onChange = () => this.soon();
      addEventListener("resize", () => this.place());
      this.sizes = new ResizeObserver(() => this.place());
      document.addEventListener("scroll", () => this.markSoon(), { capture: true, passive: true });
      document.addEventListener("input", (e) => {
        if (e.target === composerOf()) this.typed(e.target);
      }, true);
      document.addEventListener("pointerdown", (e) => {
        const p = e.composedPath();
        if (this.view && !p.includes(this.host) && !p.includes(this.panel.host)) this.close();
      }, true);
      document.addEventListener("visibilitychange", () => {
        if (!document.hidden) this.untitle();
      });
      this.render();
      this.tick();
    }
    // ---- keeping up with the page -------------------------------------------
    soon() {
      this.timer ||= setTimeout(() => {
        this.timer = null;
        this.tick();
      }, 350);
    }
    tick() {
      if (!this.on) return;
      this.watchRun();
      const n = turnsOf().length;
      if (n !== this.count) {
        this.count = n;
        this.render(true);
      }
      if (n && (this.s.rail || this.view === "find")) this.talk.read();
      if (this.view === "find") this.renderFind();
      this.offerDraft();
      this.place();
    }
    watchRun() {
      const now = isRunning();
      if (now) this.dropDraft();
      if (this.running && !now && document.hidden && this.s.doneAlert !== "off") {
        if (!document.title.startsWith(DONE)) {
          this.title = document.title;
          document.title = this.mine = `${DONE}${this.t.ready}`;
        }
        if (this.s.doneAlert === "sound") this.chime();
      }
      this.running = now;
    }
    untitle() {
      if (this.mine && document.title === this.mine) document.title = this.title;
      this.mine = null;
    }
    chime() {
      try {
        const a = new AudioContext();
        [[587, 0], [880, 0.16]].forEach(([f, at]) => {
          const o = a.createOscillator(), g = a.createGain(), t0 = a.currentTime + at;
          o.frequency.value = f;
          g.gain.setValueAtTime(0, t0);
          g.gain.linearRampToValueAtTime(0.12, t0 + 0.02);
          g.gain.exponentialRampToValueAtTime(1e-3, t0 + 0.5);
          o.connect(g).connect(a.destination);
          o.start(t0);
          o.stop(t0 + 0.55);
        });
        setTimeout(() => a.close(), 1200);
      } catch {
      }
    }
    // ---- drafts and counter -------------------------------------------------
    typed(box) {
      this.place();
      if (!this.s.draft) return;
      if (!box.value.trim()) return this.dropDraft();
      clearTimeout(this.draftTimer);
      this.draftTimer = setTimeout(() => {
        if (box.value.trim()) try {
          sessionStorage.setItem(DRAFT, JSON.stringify({ path: location.pathname, text: box.value.slice(0, 2e5) }));
        } catch {
        }
      }, 400);
    }
    dropDraft() {
      clearTimeout(this.draftTimer);
      try {
        sessionStorage.removeItem(DRAFT);
      } catch {
      }
    }
    offerDraft() {
      if (this.offered) return;
      const box = composerOf();
      if (!box) return;
      this.offered = true;
      if (!this.s.draft) return;
      let d = null;
      try {
        d = JSON.parse(sessionStorage.getItem(DRAFT));
      } catch {
      }
      if (!d || d.path !== location.pathname || typeof d.text !== "string" || d.text.trim().length < 10 || box.value.trim()) return;
      this.panel.toast(this.t.draftFound, this.t.restore, () => {
        const b = composerOf();
        if (b && !b.value.trim()) insertText(b, d.text);
      }, 15e3);
    }
    // ---- layout -------------------------------------------------------------
    region() {
      return document.querySelector(SITE.main) || document.querySelector(SITE.editor) || document.querySelector(SITE.chat);
    }
    place() {
      const el = this.region(), rail = this.root.querySelector(".rail");
      if (el !== this.watched) {
        this.sizes?.disconnect();
        if (el) this.sizes?.observe(el);
        this.watched = el;
      }
      const r = el?.getBoundingClientRect(), rtl = this.s.siteDir === "rtl";
      const fits = r && r.width >= 560 && r.height > 320;
      if (rail) {
        rail.hidden = !fits;
        if (fits) {
          rail.style.top = `${Math.round(r.top + 84)}px`;
          rail.style.left = `${Math.round(rtl ? r.right - 33 : r.left + 3)}px`;
        }
      }
      const pop = this.root.querySelector(".pop");
      if (pop) {
        const w = pop.offsetWidth, x = fits ? rtl ? r.right - 42 - w : r.left + 42 : (innerWidth - w) / 2;
        pop.style.left = `${Math.max(12, Math.min(innerWidth - w - 12, x))}px`;
        pop.style.top = `${fits ? Math.round(r.top + 84) : 70}px`;
        pop.style.maxHeight = `${Math.min(560, innerHeight - (fits ? r.top + 100 : 90))}px`;
      }
      this.root.querySelector(".count")?.remove();
      const box = this.on && this.s.counter && composerOf();
      if (box && box.value.trim()) {
        const c = box.closest(SITE.composerBox) || box, b = c.getBoundingClientRect(), v = box.value;
        const words = v.trim().split(/\s+/).length;
        const el2 = h("div", { class: "count" }, this.t.count(words.toLocaleString(), [...v].length.toLocaleString()));
        this.root.append(el2);
        el2.style.top = `${b.top - el2.offsetHeight - 5}px`;
        el2.style.left = `${rtl ? b.left + 14 : b.right - el2.offsetWidth - 14}px`;
      }
    }
    paint() {
      for (const [k, v] of Object.entries(themeVars(this.panel.pal()))) this.root.style.setProperty(k, v);
      this.root.style.colorScheme = this.engine.mode;
    }
    render(keepOpen = false) {
      this.paint();
      this.root.dir = this.panel.rtl ? "rtl" : "ltr";
      this.root.lang = this.store.prefs.lang;
      this.root.querySelector(".rail")?.remove();
      if (!this.on) {
        this.close();
        this.root.replaceChildren();
        return;
      }
      if (this.s.rail && this.region()) {
        const has = turnsOf().length > 0, b = (ic, label, run, view, kb) => h("button", { class: "ib", "aria-label": label, title: kb ? `${label} (${kb})` : label, "data-k": `t-${view || ic}`, "aria-expanded": view ? String(this.view === view) : null, onclick: run }, icon(ic, { size: 18, flip: ic === "list" }));
        this.root.prepend(h(
          "div",
          { class: "rail", role: "toolbar", "aria-orientation": "vertical", "aria-label": this.t.tools, "data-open": !!this.view },
          has && b("list", this.t.find, () => this.toggle("find"), "find", "Alt+Shift+O"),
          has && b("top", this.t.toTop, () => this.edge(false)),
          has && b("bottom", this.t.toBottom, () => this.edge(true)),
          has && b("file", this.t.export, () => this.toggle("export"), "export"),
          b("bookmark", this.t.snippets, () => this.toggle("snippets"), "snippets", "Alt+Shift+U"),
          b("command", this.t.palette, () => this.palette(), null, "Alt+Shift+K")
        ));
      }
      if (this.view && !keepOpen && this.view !== "edit") this.show(this.view);
      this.place();
    }
    // ---- windows ------------------------------------------------------------
    toggle(view) {
      this.view === view ? this.close() : this.show(view);
    }
    close() {
      if (!this.view && !this.root.querySelector(".pal")) return;
      this.view = null;
      this.query = "";
      this.unmark();
      this.root.querySelectorAll(".pop,.pal").forEach((x) => x.remove());
      this.root.querySelectorAll(".rail [aria-expanded]").forEach((b) => b.setAttribute("aria-expanded", "false"));
      this.root.querySelector(".rail")?.removeAttribute("data-open");
      if (this.back?.isConnected) this.back.focus({ preventScroll: true });
      this.back = null;
    }
    show(view) {
      if (!this.on) return;
      if (!this.view) this.back = document.activeElement;
      this.view = view;
      this.engine.loadFonts(["heebo", "inter"]);
      const [title, body] = { find: () => this.find(), export: () => this.exporter(), snippets: () => this.snippets() }[view]();
      this.window(title, body);
    }
    window(title, body, back) {
      this.root.querySelectorAll(".pop,.pal").forEach((x) => x.remove());
      this.root.append(h("section", { class: "pop", role: "dialog", "aria-label": title }, h("div", { class: "ph" }, back && this.panel.ib("more", this.t.back, back, {}, !this.panel.rtl ? true : false), h("h3", {}, title), this.panel.ib("close", this.panel.t.close, () => this.close())), ...body));
      this.root.querySelectorAll(".rail [aria-expanded]").forEach((b) => b.setAttribute("aria-expanded", String(b.dataset.k === `t-${this.view}`)));
      this.place();
      this.root.querySelector(".pop :is(input,textarea,.it,.btn)")?.focus({ preventScroll: true });
      if (this.view === "find") this.renderFind();
    }
    // ---- outline and search -------------------------------------------------
    find() {
      const { t } = this;
      const input = h("input", { class: "input", type: "search", placeholder: t.findHint, "aria-label": t.findHint, value: this.query, "data-k": "find", oninput: (e) => {
        this.query = e.target.value;
        this.hit = -1;
        this.renderFind();
      }, onkeydown: (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          this.step(e.shiftKey ? -1 : 1);
        }
      } });
      this.hit = -1;
      this.talk.read();
      return [t.find, [h("div", { class: "search" }, input, this.panel.ib("prev", t.prevHit, () => this.step(-1)), this.panel.ib("next", t.nextHit, () => this.step(1))), h("div", { class: "pb", "data-find": true })]];
    }
    renderFind() {
      const box = this.shadow.querySelector("[data-find]");
      if (!box) return;
      const { t } = this, list = this.talk.read(), q2 = this.query.trim().toLowerCase();
      const unknown = list.filter((m) => !m.known).length;
      const more = unknown > 0 && h("button", { class: "btn", onclick: (e) => this.readAll(e.currentTarget) }, t.readAll(unknown));
      const out = [];
      this.hits = [];
      if (!q2) {
        this.unmark();
        list.forEach((m) => {
          if (m.user) out.push(h("button", { class: "it me", dir: detectDir(m.text) || null, "data-turn": m.key, onclick: () => this.jump(m.el) }, h("span", { class: "clamp" }, m.text.slice(0, 160) || t.unread)));
          m.heads.slice(0, 12).forEach((x, i) => out.push(h("button", { class: "it sub", dir: detectDir(x) || null, onclick: () => this.jump(m.el, i) }, x.slice(0, 120))));
        });
        if (!out.length) out.push(h("p", { class: "note" }, t.noTurns));
      } else {
        for (const m of list) {
          const low = m.text.toLowerCase();
          for (let i = low.indexOf(q2), n = 0; i >= 0; i = low.indexOf(q2, i + q2.length), n++) this.hits.push({ m, i, n });
        }
        out.push(h("p", { class: "note", role: "status" }, this.hits.length ? t.hits(this.hits.length) : t.noHits));
        this.hits.slice(0, 200).forEach((x, k) => {
          const a = Math.max(0, x.i - 36), text2 = x.m.text, end = x.i + q2.length;
          out.push(h("button", { class: "it", dir: detectDir(text2.slice(a, end + 60)) || null, "data-on": k === this.hit, onclick: () => {
            this.hit = k;
            this.goHit();
          } }, h("small", {}, x.m.user ? this.names[0] : this.names[1]), a ? "…" : "", text2.slice(a, x.i), h("b", {}, text2.slice(x.i, end)), text2.slice(end, end + 60)));
        });
        this.markAll(q2);
      }
      if (more) out.push(more);
      const sig = out.map((x) => x.textContent).join("|") + this.hit;
      if (box.childNodes.length && sig === this.findSig) return;
      const focused = [...box.children].indexOf(this.shadow.activeElement);
      this.findSig = sig;
      box.replaceChildren(...out);
      if (focused >= 0) box.children[focused]?.focus({ preventScroll: true });
      this.mark();
    }
    get names() {
      return [this.s.nameMe || this.t.me, this.s.nameModel || this.t.model];
    }
    async readAll(btn) {
      btn.disabled = true;
      await this.talk.collect((i, n) => {
        btn.textContent = this.t.reading(i, n);
      }, () => ({}));
      this.findSig = null;
      this.renderFind();
    }
    step(d) {
      if (!this.query.trim()) return this.turn(d);
      if (!this.hits?.length) return;
      this.hit = (this.hit + d + this.hits.length) % this.hits.length;
      if (this.hit < 0) this.hit = this.hits.length - 1;
      this.goHit();
    }
    async goHit() {
      const x = this.hits[this.hit];
      if (!x) return;
      this.shadow.querySelectorAll("[data-find] .it").forEach((b, i) => b.toggleAttribute("data-on", i === this.hit));
      this.shadow.querySelector("[data-find] .it[data-on]")?.scrollIntoView({ block: "nearest" });
      const q2 = this.query.trim().toLowerCase();
      let ranges = this.ranges(x.m.el, q2);
      if (!ranges.length) {
        this.jump(x.m.el, null, "instant");
        await new Promise((r2) => setTimeout(r2, 350));
        ranges = this.ranges(x.m.el, q2);
      }
      this.markAll(q2);
      const r = ranges[Math.min(x.n, ranges.length - 1)];
      if (!r) return this.jump(x.m.el);
      if (globalThis.CSS?.highlights) CSS.highlights.set("ss-found", new Highlight(r));
      this.scrollTo(r.getBoundingClientRect().top, x.m.el, innerHeight / 3);
    }
    ranges(el, q2) {
      const nodes = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, (n) => n.nodeType === 1 ? n.matches(SKIP2) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP : NodeFilter.FILTER_ACCEPT);
      let all = "";
      for (let n; n = w.nextNode(); ) {
        nodes.push([all.length, n]);
        all += n.data.replace(/[\n\t]/g, " ");
      }
      const at = (i) => {
        let k = nodes.length - 1;
        while (k > 0 && nodes[k][0] > i) k--;
        return [nodes[k][1], i - nodes[k][0]];
      };
      const low = all.toLowerCase(), out = [];
      if (low.length !== all.length) return out;
      for (let i = low.indexOf(q2); i >= 0 && out.length < 500; i = low.indexOf(q2, i + q2.length)) {
        const r = new Range(), [a, x] = at(i), [b, y] = at(i + q2.length - 1);
        r.setStart(a, x);
        r.setEnd(b, y + 1);
        out.push(r);
      }
      return out;
    }
    markAll(q2) {
      if (globalThis.CSS?.highlights) CSS.highlights.set("ss-find", new Highlight(...turnsOf().flatMap((el) => this.ranges(el, q2))));
    }
    unmark() {
      globalThis.CSS?.highlights?.delete("ss-find");
      globalThis.CSS?.highlights?.delete("ss-found");
    }
    // ---- moving around ------------------------------------------------------
    scrollTo(top, el, room = 76, behavior) {
      const s = scrollerOf(el), base = s === document.scrollingElement ? 0 : s.getBoundingClientRect().top;
      s.scrollBy({ top: top - base - room, behavior: behavior || (this.s.calm || matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth") });
    }
    jump(el, head, behavior) {
      const target = () => head != null && [...el.querySelectorAll("ms-cmark-node :is(h1,h2,h3)")].filter((x) => !x.closest("ms-thought-chunk"))[head] || el;
      this.scrollTo(target().getBoundingClientRect().top, el, 76, behavior);
      if (behavior !== "instant") {
        clearTimeout(this.land);
        this.land = setTimeout(() => {
          if (Math.abs(target().getBoundingClientRect().top - (scrollerOf(el).getBoundingClientRect?.().top || 0) - 76) > 40) this.scrollTo(target().getBoundingClientRect().top, el, 76);
        }, 700);
      }
    }
    edge(bottom) {
      const list = turnsOf();
      if (!list.length) return;
      const s = scrollerOf(list[0]);
      s.scrollTo({ top: bottom ? s.scrollHeight : 0, behavior: this.s.calm ? "instant" : "smooth" });
    }
    current() {
      const list = turnsOf().filter((x) => x.querySelector(`${SITE.turnBox}.user`));
      if (!list.length) return [list, -1];
      const top = Math.max(0, scrollerOf(list[0]).getBoundingClientRect().top);
      let k = -1;
      list.forEach((el, i) => {
        if (el.getBoundingClientRect().top - top <= 90) k = i;
      });
      return [list, k];
    }
    /** To my previous or next message. */
    turn(d) {
      const [list, k] = this.current();
      if (!list.length) return;
      let n = k + d;
      if (d < 0 && k >= 0) {
        const s = scrollerOf(list[k]).getBoundingClientRect().top;
        if (list[k].getBoundingClientRect().top - s < 40) n = k;
      }
      if (n < 0) return this.edge(false);
      if (n >= list.length) return this.edge(true);
      this.jump(list[n]);
    }
    markSoon() {
      if (this.view === "find") this.markTimer ||= setTimeout(() => {
        this.markTimer = null;
        this.mark();
      }, 120);
    }
    mark() {
      const [list, k] = this.current(), id = list[Math.max(0, k)]?.id;
      this.shadow.querySelectorAll("[data-turn]").forEach((b) => {
        if (b.dataset.turn === id) b.setAttribute("aria-current", "true");
        else b.removeAttribute("aria-current");
      });
    }
    // ---- export -------------------------------------------------------------
    exporter() {
      const { t } = this, status = h("p", { class: "note", role: "status" });
      const run = (make) => async (e) => {
        if (isRunning()) {
          status.textContent = t.stillRunning;
          return;
        }
        const all = [...e.currentTarget.parentNode.querySelectorAll(".btn")];
        all.forEach((b) => {
          b.disabled = true;
        });
        try {
          const { messages: messages2, missing } = await this.talk.collect((i, n) => {
            status.textContent = t.reading(i, n);
          });
          if (!messages2.length) {
            status.textContent = t.noTurns;
            return;
          }
          await make(titleOf(), messages2);
          status.textContent = missing ? t.partial(missing) : t.exported;
        } catch (err) {
          console.warn("[StudioStyle] export", err);
          status.textContent = t.exportFailed;
        } finally {
          all.forEach((b) => {
            b.disabled = false;
          });
        }
      };
      const save = (name, type, text2) => {
        const url = URL.createObjectURL(new Blob([text2], { type })), a = h("a", { href: url, download: name });
        this.root.append(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1e4);
      };
      const file = (title, ext) => `${title.replace(/[\\/:*?"<>|\n]+/g, "-").slice(0, 80)}.${ext}`;
      return [t.export, [h(
        "div",
        { class: "pb" },
        h("p", { class: "note" }, t.exportNote),
        h("button", { class: "btn", "data-k": "x-copy", onclick: run(async (ti, m) => navigator.clipboard.writeText(asMarkdown(ti, m, this.names))) }, icon("copy", { size: 18 }), t.copyMd),
        h("button", { class: "btn", "data-k": "x-html", onclick: run((ti, m) => save(file(ti, "html"), "text/html", asHtml(ti, m, this.names, this.store.prefs.lang))) }, icon("down", { size: 18 }), t.saveHtml),
        h("button", { class: "btn", "data-k": "x-md", onclick: run((ti, m) => save(file(ti, "md"), "text/markdown", asMarkdown(ti, m, this.names))) }, icon("down", { size: 18 }), t.saveMd),
        status
      )]];
    }
    // ---- saved prompts ------------------------------------------------------
    snippets() {
      const { t, store } = this, list = store.snippets, now = composerOf()?.value.trim();
      return [t.snippets, [h(
        "div",
        { class: "pb" },
        !list.length && h("p", { class: "note" }, t.snippetsNote),
        ...list.map((x) => h("div", { class: "snip" }, h("button", { class: "it", "data-k": `s-${x.id}`, onclick: () => this.use(x) }, h("span", { dir: "auto" }, x.name), h("small", { class: "clamp", dir: detectDir(x.text) || "auto" }, x.text.slice(0, 140))), this.panel.ib("edit", `${t.edit}: ${x.name}`, () => this.editSnippet(x)), this.panel.ib("trash", `${t.remove}: ${x.name}`, () => {
          const before = store.snippets;
          store.setSnippets(before.filter((y) => y.id !== x.id));
          this.panel.toast(t.removed(x.name), this.panel.t.undo, () => store.setSnippets(before));
        }))),
        h("button", { class: "btn", "data-k": "s-new", onclick: () => this.editSnippet({ name: "", text: "" }) }, icon("plus", { size: 18 }), t.newSnippet),
        now && h("button", { class: "btn", "data-k": "s-keep", onclick: () => this.editSnippet({ name: "", text: composerOf()?.value.trim() || "" }) }, icon("bookmark", { size: 18 }), t.keepCurrent),
        !list.length && h("button", { class: "btn", "data-k": "s-samples", onclick: () => store.setSnippets(t.samples.map(([name, text2]) => ({ name, text: text2 }))) }, icon("layers", { size: 18 }), t.addSamples)
      )]];
    }
    editSnippet(x) {
      const { t, store } = this;
      const name = h("input", { class: "input", maxlength: 60, dir: "auto", placeholder: t.snippetName, "aria-label": t.snippetName, value: x.name, "data-k": "e-name" });
      const text2 = h("textarea", { class: "area", dir: "auto", maxlength: 2e4, placeholder: t.snippetText, "aria-label": t.snippetText, value: x.text, "data-k": "e-text" });
      const save = () => {
        if (!text2.value.trim()) return text2.focus();
        const y = { ...x, name: name.value, text: text2.value };
        this.view = "snippets";
        store.setSnippets(x.id ? store.snippets.map((s) => s.id === x.id ? y : s) : [...store.snippets, y]);
      };
      this.view = "edit";
      this.window(x.id ? t.edit : t.newSnippet, [h("div", { class: "pb" }, name, text2, h("p", { class: "note" }, t.fieldsNote), h("div", { class: "btns" }, h("button", { class: "btn main", "data-k": "e-save", onclick: save }, t.save), h("button", { class: "btn", onclick: () => this.show("snippets") }, t.cancel)))], () => this.show("snippets"));
    }
    use(x) {
      const { t } = this, fields = [...new Set([...x.text.matchAll(/\{\{\s*([^{}\n]{1,60}?)\s*\}\}/g)].map((m) => m[1]))];
      const put = (text2) => {
        const box = composerOf();
        this.back = null;
        this.close();
        if (!box) return this.panel.toast(t.noComposer);
        insertText(box, (box.value && !/\s$/.test(box.value.slice(0, box.selectionStart)) && box.selectionStart ? "\n" : "") + text2);
      };
      if (!fields.length) return put(x.text);
      const inputs = fields.map((f) => h("textarea", { class: "area", style: { minHeight: "52px" }, dir: "auto", "aria-label": f, "data-k": `f-${f}` }));
      const go = () => put(x.text.replace(/\{\{\s*([^{}\n]{1,60}?)\s*\}\}/g, (_, f) => inputs[fields.indexOf(f)].value));
      this.view = "edit";
      this.window(x.name, [h("div", { class: "pb" }, fields.map((f, i) => h("label", { style: { display: "block", marginTop: "8px" } }, f, inputs[i])), h("div", { class: "btns" }, h("button", { class: "btn main", "data-k": "f-go", onclick: go }, t.insert)))], () => this.show("snippets"));
    }
    // ---- command palette ----------------------------------------------------
    commands() {
      const { t, store, panel } = this, L = (p) => panel.l(p), has = turnsOf().length > 0, s = this.s, by = (id) => SETTINGS.find((d) => d.id === id);
      const c = [], add = (ic, label, hint, run, kb) => c.push({ ic, label, hint, run, kb });
      if (has) {
        add("list", t.find, t.tools, () => this.show("find"), "Alt+Shift+O");
        add("file", t.export, t.tools, () => this.show("export"));
        add("prev", t.prevTurn, t.tools, () => this.turn(-1), "Alt+Shift+↑");
        add("next", t.nextTurn, t.tools, () => this.turn(1), "Alt+Shift+↓");
        add("top", t.toTop, t.tools, () => this.edge(false));
        add("bottom", t.toBottom, t.tools, () => this.edge(true));
      }
      add("bookmark", t.snippets, t.tools, () => this.show("snippets"), "Alt+Shift+U");
      store.snippets.forEach((x) => add("bookmark", x.name, t.snippetHint, () => this.use(x)));
      add("sliders", panel.t.open, "", () => panel.open(), "Alt+Shift+S");
      by("mode").options.forEach(([id, n]) => add(id === "dark" ? "moon" : "sun", L(n), L(by("mode").label), () => store.set("mode", id)));
      SETTINGS.filter((d) => d.type === "toggle").forEach((d) => add("eye", L(d.label), s[d.id] ? t.turnOff : t.turnOn, () => store.set(d.id, !s[d.id]), d.id === "focus" ? "Alt+Shift+F" : null));
      add("dice", panel.t.shuffle, L(by("theme").label), () => panel.shuffle());
      PRESETS.forEach((x) => add("palette", L(x.name), panel.t.presets, () => panel.preset(x)));
      THEMES.forEach((x) => add("drop", L(x.name), L(by("theme").label), () => store.set("theme", x.id)));
      if (store.state.profiles.length > 1) store.state.profiles.forEach((p) => add("layers", p.name, panel.t.profiles, () => store.activate(p.id)));
      const seen = /* @__PURE__ */ new Set();
      document.querySelectorAll(`${SITE.nav} a[href]`).forEach((a) => {
        const n = [...a.childNodes].map((x) => x.nodeType === 1 && x.matches(SITE.icons) ? "" : x.textContent).join(" ").replace(/\s+/g, " ").trim();
        if (n && n.length < 60 && !seen.has(n) && a.checkVisibility()) {
          seen.add(n);
          add("more", store.prefs.lang === "he" ? translate(n) || n : n, "AI Studio", () => a.click());
        }
      });
      CATEGORIES.forEach(([id, n, ic]) => add(ic, L(n), t.settings, () => panel.open(id)));
      SETTINGS.filter((d) => !d.when).forEach((d) => add("sliders", L(d.label), L(CATEGORIES.find((x) => x[0] === d.cat)[1]), () => panel.open(d.cat)));
      return c;
    }
    palette() {
      if (!this.on) return;
      if (this.root.querySelector(".pal")) return this.close();
      this.close();
      this.back = document.activeElement;
      this.engine.loadFonts(["heebo", "inter"]);
      const { t } = this, all = this.commands();
      let list = [], at = 0;
      const ls = h("div", { class: "ls", role: "listbox", id: "pl", "aria-label": t.palette });
      const go = (x) => {
        this.close();
        x.run();
      };
      const pick2 = (i) => {
        at = i;
        [...ls.children].forEach((b, k) => {
          b.toggleAttribute("data-on", k === i);
          b.setAttribute("aria-selected", String(k === i));
        });
        ls.children[i]?.scrollIntoView({ block: "nearest" });
        input.setAttribute("aria-activedescendant", `pl-${i}`);
      };
      const draw = () => {
        const words = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
        const score = (x) => {
          const l = x.label.toLowerCase(), full = `${l} ${(x.hint || "").toLowerCase()}`;
          return words.every((w) => full.includes(w)) ? words[0] ? l.startsWith(words[0]) ? 0 : l.includes(words[0]) ? 1 : 2 : 0 : -1;
        };
        list = all.map((x) => [score(x), x]).filter(([n]) => n >= 0).sort((a, b) => a[0] - b[0]).slice(0, 60).map((x) => x[1]);
        ls.replaceChildren(...list.length ? list.map((x, i) => h("button", { class: "it", role: "option", id: `pl-${i}`, tabindex: -1, onclick: () => go(x), onpointermove: () => {
          if (at !== i) pick2(i);
        } }, icon(x.ic, { size: 18, flip: x.ic === "more" || x.ic === "list" }), h("span", { dir: "auto" }, x.label), x.kb ? h("kbd", {}, x.kb) : h("small", {}, x.hint))) : [h("p", { class: "note", style: { padding: "10px" } }, t.noCommand)]);
        if (list.length) pick2(0);
      };
      const input = h("input", { class: "input", role: "combobox", "aria-expanded": "true", "aria-controls": "pl", placeholder: t.paletteHint, "aria-label": t.paletteHint, "data-k": "pal", oninput: draw, onkeydown: (e) => {
        const d = { ArrowDown: 1, ArrowUp: -1 }[e.key];
        if (d && list.length) {
          e.preventDefault();
          pick2((at + d + list.length) % list.length);
        } else if (e.key === "Enter" && list[at]) {
          e.preventDefault();
          go(list[at]);
        } else if (e.key === "Tab") e.preventDefault();
      } });
      const pal = h("div", { class: "pal", role: "dialog", "aria-modal": "true", "aria-label": t.palette, onpointerdown: (e) => {
        if (e.target === pal) {
          e.preventDefault();
          this.close();
        }
      } }, h("div", { class: "box" }, h("div", { class: "q" }, input), ls));
      this.root.append(pal);
      draw();
      input.focus();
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
  var VERSION2 = "2.0.0";
  var DAY = 864e5;
  async function boot({ backend, updateUrl, lastCheck, selfUpdating }) {
    if (window.top !== window || document.documentElement.dataset.ssHost) return null;
    document.documentElement.dataset.ssHost = VERSION2;
    const store = await new Store(backend).load();
    const engine = new Engine(store);
    engine.start();
    const panel = new Panel(store, engine, { version: VERSION2, updateUrl, projectUrl: URLS.project, checkUpdate: () => checkUpdate(VERSION2) });
    const tools = panel.tools = new Tools(store, engine, panel);
    const ready = () => {
      engine.syncMode();
      engine.scanAll();
      panel.mount();
      tools.mount();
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
    return { store, engine, panel, tools };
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
    GM_registerMenuCommand(he ? "לוח פקודות" : "Command palette", () => app.tools.palette());
    GM_registerMenuCommand(he ? "מעבר לפרופיל הבא" : "Next profile", () => app.panel.nextProfile());
    GM_registerMenuCommand(he ? "הפעלה או כיבוי" : "Turn on or off", () => app.store.setPref("enabled", !app.store.prefs.enabled));
  });
})();
