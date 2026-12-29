// Paragraph direction for mixed Hebrew/English text.
// Browsers' dir="auto" looks only at the first strong letter, so "React היא ספרייה" would come out LTR.
// Here Hebrew wins as soon as it carries a meaningful share of the letters.
const RTL = /[\u0590-\u05ff\u0600-\u06ff\ufb1d-\ufdff\ufe70-\ufefc]/g;
const LTR = /[A-Za-z\u00c0-\u024f\u0370-\u03ff\u0400-\u04ff]/g;
const NOISE = /https?:\/\/\S+|\S+@\S+|`[^`]*`|\$[^$]*\$/g;
const SHARE = 0.3;

/** @returns {'rtl'|'ltr'|null} null when the text has no letters at all. */
export function detectDir(text, mode = 'smart') {
  if (mode === 'rtl' || mode === 'ltr') return mode;
  const t = String(text || '').slice(0, 4000);
  if (mode === 'auto') {
    const m = t.match(/[A-Za-z\u00c0-\u024f\u0370-\u04ff\u0590-\u06ff\ufb1d-\ufdff\ufe70-\ufefc]/);
    return m ? (m[0].search(RTL) >= 0 ? 'rtl' : 'ltr') : null;
  }
  const clean = t.replace(NOISE, ' ');
  const r = (clean.match(RTL) || []).length;
  const l = (clean.match(LTR) || []).length;
  if (!r && !l) return /[A-Za-z]/.test(t) ? 'ltr' : null;
  return r / (r + l) >= SHARE ? 'rtl' : 'ltr';
}
