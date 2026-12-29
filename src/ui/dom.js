// AI Studio enforces Trusted Types, so markup is always built node by node, never from strings.
const SVG = 'http://www.w3.org/2000/svg';

export function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'class') el.className = v;
    else if (k === 'style') for (const [p, x] of Object.entries(v)) p.startsWith('--') ? el.style.setProperty(p, x) : (el.style[p] = x);
    else if (k === 'value' || k === 'checked' || k === 'disabled') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  el.append(...kids.flat(Infinity).filter((x) => x != null && x !== false));
  return el;
}

const P = {
  tools: 'M4 6h10M4 12h16M4 18h7M18 4v4M14 16v4',
  file: 'M14 3H6v18h12V7l-4-4ZM14 3v4h4M12 11v6M9.500 14.500 12 17l2.500-2.500',
  list: 'M9 6h11M9 12h11M9 18h11M4.500 6h.01M4.500 12h.01M4.500 18h.01',
  bookmark: 'M7 4h10v16l-5-4-5 4V4Z',
  top: 'M5 4h14M12 20V8M7 13l5-5 5 5', bottom: 'M5 20h14M12 4v12M7 11l5 5 5-5',
  prev: 'M7 14l5-5 5 5', next: 'M7 10l5 5 5-5', command: 'M5 7l5 5-5 5M12 18h7', dice: 'M5 5h14v14H5zM9 9h.01M15 15h.01M15 9h.01M9 15h.01', share: 'M9 12h7a4 4 0 0 0 0-8h-1M15 12H8a4 4 0 0 0 0 8h1',
  palette: 'M12 3a9 9 0 1 0 0 18c1.4 0 2-1 2-2 0-1.700-1-1.500-1-3 0-1 .8-1.500 2-1.500h2.500A3.500 3.500 0 0 0 21 11c0-4.500-4-8-9-8ZM7.500 11.500h.01M10 7.500h.01M15 7.500h.01',
  drop: 'M12 3s6.500 6.500 6.500 11.200A6.500 6.500 0 0 1 12 21a6.500 6.500 0 0 1-6.500-6.800C5.500 9.500 12 3 12 3Z',
  type: 'M5 7V5h14v2M12 5v14M9 19h6',
  shape: 'M4 10V8a4 4 0 0 1 4-4h2M14 4h2a4 4 0 0 1 4 4v2M20 14v2a4 4 0 0 1-4 4h-2M10 20H8a4 4 0 0 1-4-4v-2',
  chat: 'M20 12a7.500 7.500 0 0 1-11 6.600L4 20l1.400-4.500A7.500 7.500 0 1 1 20 12Z',
  pen: 'M4 20h16M6 16l1-4 9-9 3 3-9 9-4 1Z',
  code: 'm8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16',
  layout: 'M4 5h16v14H4zM15 5v14',
  eye: 'M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  image: 'M4 5h16v14H4zM4 16l5-5 5 5 2-2 4 4M15.500 9h.01',
  layers: 'm12 3 9 5-9 5-9-5 9-5ZM3 13l9 5 9-5',
  sliders: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4',
  close: 'M6 6l12 12M18 6 6 18',
  undo: 'M4 9h10a6 6 0 0 1 0 12h-3M4 9l4-4M4 9l4 4',
  reset: 'M4 12a8 8 0 1 0 2.500-5.800M4 4v4h4',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-4-4',
  plus: 'M12 5v14M5 12h14', copy: 'M9 9h11v11H9zM5 15H4V4h11v1', trash: 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13',
  edit: 'M5 19l1-4 9-9 3 3-9 9-4 1Z', down: 'M12 4v11M7 11l5 5 5-5M5 20h14', up: 'M12 16V5M7 9l5-5 5 5M5 20h14',
  target: 'M12 19a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM12 2v5M12 17v5M2 12h5M17 12h5', check: 'm5 12.500 4.500 4.500L19 7.500', side: 'M4 5h16v14H4zM9 5v14', sun: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M5.600 18.400 7 17M17 7l1.400-1.400', moon: 'M19.500 14A8 8 0 0 1 10 4.500 8 8 0 1 0 19.500 14Z', more: 'M9 6l6 6-6 6',
};
/** @param flip mirror in right-to-left interfaces (only for icons with an inherent direction). */
export function icon(name, { size = 20, flip = false } = {}) {
  const s = document.createElementNS(SVG, 'svg');
  for (const [k, v] of Object.entries({ viewBox: '0 0 24 24', width: size, height: size, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' })) s.setAttribute(k, v);
  if (flip) s.setAttribute('class', 'flip');
  const p = document.createElementNS(SVG, name === 'aleph' ? 'text' : 'path');
  if (name === 'aleph') {
    for (const [k, v] of Object.entries({ x: 12, y: 19, 'text-anchor': 'middle', 'font-size': 21, 'font-weight': 500, fill: 'currentColor', stroke: 'none' })) p.setAttribute(k, v);
    p.textContent = 'א';
  } else p.setAttribute('d', P[name]);
  s.append(p);
  return s;
}

export function logo(size = 28) {
  const s = document.createElementNS(SVG, 'svg');
  s.setAttribute('viewBox', '0 0 32 32'); s.setAttribute('width', size); s.setAttribute('height', size); s.setAttribute('aria-hidden', 'true');
  for (const [d, fill, op] of [['M9 2h14a7 7 0 0 1 7 7v14a7 7 0 0 1-7 7H9a7 7 0 0 1-7-7V9a7 7 0 0 1 7-7Z', 'var(--accent)', 1], ['M9 8.500h14a1.800 1.800 0 0 1 0 3.600H9a1.800 1.800 0 0 1 0-3.600Z', 'var(--on-accent)', 1], ['M15 14.200h8a1.800 1.800 0 0 1 0 3.600h-8a1.800 1.800 0 0 1 0-3.600Z', 'var(--on-accent)', 0.75], ['M19.500 19.900H23a1.800 1.800 0 0 1 0 3.600h-3.500a1.800 1.800 0 0 1 0-3.600Z', 'var(--on-accent)', 0.5]]) {
    const p = document.createElementNS(SVG, 'path');
    p.setAttribute('d', d); p.setAttribute('style', `fill:${fill};opacity:${op}`);
    s.append(p);
  }
  return s;
}
