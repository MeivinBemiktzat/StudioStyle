// Point-and-click hiding. Builds selectors from stable hooks (test ids, component names),
// never from Angular's generated attributes.
const esc = (v) => (globalThis.CSS?.escape ? CSS.escape(v) : v);
const JUNK = /^(ng-|_ng|cdk-|mat-mdc-|mdc-|ss-|is-|active|expanded|collapsed|animating|disabled|hover|focus)/;

function part(el) {
  for (const a of el.getAttributeNames()) {
    if (/^data-test/.test(a) || a === 'id') {
      const v = el.getAttribute(a);
      if (a === 'id' && /\d/.test(v)) continue;
      return a === 'id' ? `#${esc(v)}` : v ? `[${a}="${v.replace(/["\\]/g, '')}"]` : `[${a}]`;
    }
  }
  const cls = [...el.classList].filter((c) => !JUNK.test(c) && !/\d{3,}/.test(c)).slice(0, 2);
  return el.localName + cls.map((c) => '.' + esc(c)).join('');
}

/** Shortest selector that still matches the element, anchored on its nearest component. */
export function selectorFor(el, doc = document) {
  const parts = [part(el)];
  const strong = (p) => /^[#[]/.test(p) || /^ms-/.test(p);
  let cur = el;
  while (!strong(parts[0]) && (cur = cur.parentElement) && cur !== doc.body) {
    const p = part(cur);
    if (strong(p)) { parts.unshift(p); break; }
  }
  let sel = parts.join(' ');
  if (!strong(parts.at(-1)) && doc.querySelectorAll(sel).length > 1) {
    const same = [...el.parentElement.children].filter((c) => c.localName === el.localName);
    if (same.length > 1 && !el.classList.length) sel += `:nth-of-type(${same.indexOf(el) + 1})`;
  }
  return sel;
}

export function pick({ doc = document, message, onPick, onEnd }) {
  const box = doc.createElement('studio-style');
  const shade = doc.createElement('div'), tip = doc.createElement('div');
  box.style.cssText = 'all:initial;position:fixed;inset:0;z-index:2147483646;pointer-events:none';
  shade.style.cssText = 'position:fixed;border:2px solid #e5484d;background:rgba(229,72,77,.18);border-radius:6px;box-sizing:border-box;display:none';
  tip.style.cssText = 'position:fixed;top:16px;left:50%;transform:translateX(-50%);background:#1d1d2b;color:#fff;font:500 15px/1.5 Heebo,"Segoe UI",Arial,sans-serif;padding:10px 18px;border-radius:12px;box-shadow:0 8px 30px rgba(0,0,0,.35);max-width:90vw';
  tip.dir = 'auto';
  tip.textContent = message;
  box.append(shade, tip);
  doc.body.append(box);
  let target = null;
  const ok = (el) => el && el !== doc.body && el !== doc.documentElement && !el.closest('studio-style') && !/^(ms-app|router-outlet)$/.test(el.localName) && !el.matches('.banner-and-app-container,.makersuite-layout,.layout-wrapper,.layout-main,.router-outlet-wrapper');
  const move = (e) => {
    const el = e.target.closest?.('button,a,[data-test-id]') || e.target;
    target = ok(el) ? el : null;
    if (!target) { shade.style.display = 'none'; return; }
    const r = target.getBoundingClientRect();
    Object.assign(shade.style, { display: 'block', left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
  };
  const stop = (e) => { e.preventDefault(); e.stopImmediatePropagation(); };
  const click = (e) => { stop(e); const t = target; end(); if (t) onPick(selectorFor(t, doc)); };
  const key = (e) => { if (e.key === 'Escape') { stop(e); end(); } };
  const swallow = ['pointerdown', 'pointerup', 'mousedown', 'mouseup'];
  function end() {
    doc.removeEventListener('mousemove', move, true); doc.removeEventListener('click', click, true); doc.removeEventListener('keydown', key, true);
    swallow.forEach((t) => doc.removeEventListener(t, stop, true));
    box.remove();
    onEnd?.();
  }
  doc.addEventListener('mousemove', move, true); doc.addEventListener('click', click, true); doc.addEventListener('keydown', key, true);
  swallow.forEach((t) => doc.addEventListener(t, stop, true));
  return end;
}
