// Small colour toolkit: hex only, sRGB mixing, WCAG contrast.
const HEX = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;

export const isHex = (v) => typeof v === 'string' && HEX.test(v);

export function normalizeHex(v) {
  if (!isHex(v)) return null;
  const h = v.slice(1).toLowerCase();
  return '#' + (h.length === 3 ? [...h].map((c) => c + c).join('') : h);
}

const rgb = (hex) => {
  const h = normalizeHex(hex).slice(1);
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
};
const toHex = (c) => '#' + c.map((x) => Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, '0')).join('');

/** mix(a, b, t): t=0 gives a, t=1 gives b. */
export function mix(a, b, t) {
  const A = rgb(a), B = rgb(b);
  return toHex(A.map((x, i) => x + (B[i] - x) * t));
}

export function alpha(hex, a) {
  const [r, g, b] = rgb(hex);
  return `rgba(${r},${g},${b},${+a.toFixed(3)})`;
}

export function luminance(hex) {
  const [r, g, b] = rgb(hex).map((x) => {
    x /= 255;
    return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Nudge fg towards black or white until it is readable on every given background. */
export function readable(fg, backgrounds, min = 4.5) {
  const bgs = [].concat(backgrounds);
  const worst = (c) => Math.min(...bgs.map((b) => contrast(c, b)));
  if (worst(fg) >= min) return normalizeHex(fg);
  const target = worst('#ffffff') > worst('#000000') ? '#ffffff' : '#000000';
  for (let t = 0.05; t < 1; t += 0.05) {
    const c = mix(fg, target, t);
    if (worst(c) >= min) return c;
  }
  return target;
}

export const onColor = (bg) => (contrast('#ffffff', bg) >= 4.5 || contrast('#ffffff', bg) >= contrast('#111111', bg) ? '#ffffff' : '#111111');
