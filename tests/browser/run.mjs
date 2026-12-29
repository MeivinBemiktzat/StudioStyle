// End-to-end checks, run against the built extension and the built userscript.
//   node tests/browser/run.mjs [extension|userscript|popup|live] [name filter | i/n]
// `1/3` runs every third test, so the suite can be split over parallel processes.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { installFixture, URL_ } from './fixture.mjs';
import { launch } from './launch.mjs';

const HE = { siteDir: 'rtl', siteLang: 'he' };
const state = (s = {}, prefs = {}, more = []) => ({ prefs: { welcomed: true, updates: false, ...prefs }, active: 'a', profiles: [{ id: 'a', name: 'ראשון', s }, ...more] });
let failed = 0, passed = 0;

function suite(edition) {
  const tests = [];
  const test = (name, opts, fn) => tests.push([name, opts, fn]);
  const run = async () => {
    const one = async ([name, { s, prefs, more, first, theme, viewport, colorScheme }, fn]) => {
      const c = await launch({ edition, state: first ? null : state(s, prefs, more), viewport, colorScheme });
      const errors = [];
      try {
        await installFixture(c.context, { theme });
        const page = await c.context.newPage(); page.setDefaultTimeout(6000);
        page.on('pageerror', (e) => errors.push(e.message));
        page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
        await page.goto(URL_);
        await page.waitForFunction(() => document.querySelector('studio-style')?.shadowRoot || document.documentElement.dataset.studiostyle, null, { timeout: 8000 });
        await page.waitForTimeout(300);
        await fn(helpers(page), page, c);
        assert.deepEqual(errors, [], 'page errors');
        passed++; console.log(`  ok    ${edition}: ${name}`);
      } catch (e) { failed++; console.log(`  FAIL  ${edition}: ${name}\n        ${String(e.message).slice(0, 700).replaceAll('\n', '\n        ')}`); } finally { await c.close(); }
    };
    const arg = process.argv[3] || '', part = arg.match(/^(\d+)\/(\d+)$/);
    const queue = tests.filter(([n], i) => (part ? i % part[2] === part[1] - 1 : n.includes(arg)));
    await Promise.all([1, 2].map(async () => { while (queue.length) await one(queue.shift()); }));
  };
  return { test, run };
}

const helpers = (page) => {
  const ui = (sel) => page.locator(`studio-style ${sel}`);
  return {
    ui,
    tk: (key) => page.locator(`ss-tools [data-k="${key}"]`),
    tool: (sel) => page.locator(`ss-tools ${sel}`),
    k: (key) => ui(`[data-k="${key}"]`),
    css: (sel, prop) => page.locator(sel).first().evaluate((e, p) => getComputedStyle(e).getPropertyValue(p), prop),
    text: (sel) => page.locator(sel).first().evaluate((e) => e.textContent.trim()),
    box: (sel) => page.locator(sel).first().boundingBox(),
    /** Where the first line of text really sits, in pixels: catches alignment that computed styles hide. */
    ink: (sel) => page.locator(sel).first().evaluate((e) => { const r = document.createRange(); r.selectNodeContents(e); const all = [...r.getClientRects()], b = e.getBoundingClientRect(), line = all.filter((x) => Math.abs(x.top - all[0].top) < 12); return { left: Math.round(Math.min(...line.map((x) => x.left)) - b.left), right: Math.round(b.right - Math.max(...line.map((x) => x.right))) }; }),
    open: async (cat) => { await page.keyboard.press('Alt+Shift+KeyS'); await ui('.panel').waitFor(); if (cat) await ui(`[data-k="cat-${cat}"]`).click(); },
    saved: () => page.waitForTimeout(450),
    noOverflow: () => page.evaluate(() => { const r = document.querySelector('studio-style').shadowRoot, p = r.querySelector('.panel'), b = p.getBoundingClientRect(); const bad = [...p.querySelectorAll('main *, header *, footer *, .bar *')].filter((e) => { const x = e.getBoundingClientRect(); return x.width && (x.left < b.left - 1 || x.right > b.right + 1); }).map((e) => `${e.localName}.${e.className} ${e.textContent.slice(0, 30)}`); return { page: document.documentElement.scrollWidth <= innerWidth, main: r.querySelector('main').scrollWidth <= r.querySelector('main').clientWidth + 1, inView: b.left >= 0 && b.right <= innerWidth && b.top >= 0 && b.bottom <= innerHeight + 1, bad: bad.slice(0, 4) }; }),
  };
};
const CATS = ['themes', 'colors', 'comfort', 'type', 'shape', 'messages', 'composer', 'tools', 'code', 'layout', 'hide', 'hebrew', 'background', 'profiles', 'advanced'];
/** A longer conversation; `lazy` leaves early messages empty until they are scrolled into view, as the site does. */
const addTurns = (page, lazy = false) => page.evaluate((lazy) => {
  const list = [...document.querySelectorAll('ms-chat-turn')], box = list[0].parentElement, [u0, m0] = [list.find((x) => x.querySelector('.user')), list.find((x) => x.querySelector('.model'))];
  for (let i = 1; i <= 5; i++) for (const src of [u0, m0]) {
    const t = src.cloneNode(true), c = t.querySelector('.turn-content'), me = src === u0;
    t.querySelectorAll('[id]').forEach((e) => e.removeAttribute('id')); t.id = me ? `q${i}` : `r${i}`;
    const w = c.querySelector('ms-cmark-node') || c.querySelector('.cmark-node, .user-chunk'); w.replaceChildren();
    const add = (tag, ...k) => { const e = document.createElement(tag); e.append(...k); w.append(e); };
    const b = document.createElement('strong'); b.textContent = 'מודגש';
    if (me) add('p', `שאלה ${i} שלי`); else { add('h3', 'כותרת בתשובה'); add('p', 'טקסט ', b, ` באמצע ${i}`); for (let k = 0; k < 12; k++) add('p', `פסקה ${k} של תשובה ארוכה מספיק כדי שיהיה מה לגלול.`); }
    if (lazy) { const kids = [...c.childNodes]; t.style.minHeight = '300px'; c.replaceChildren(); new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); setTimeout(() => c.append(...kids), 60); } }).observe(t); }
    box.append(t);
  }
}, lazy).then(() => page.waitForTimeout(600));
const good = { page: true, main: true, inView: true, bad: [] };

function common(edition) {
  const { test, run } = suite(edition);

  test('first visit: Hebrew welcome, one click turns the whole site Hebrew and RTL', { first: true }, async (u, page) => {
    assert.equal(await u.ui('.root').getAttribute('dir'), 'rtl');
    await u.ui('.modal').waitFor();
    assert.match(await u.ui('.modal h3').textContent(), /ברוכים הבאים/);
    await u.ui('.modal .choice').first().click();
    await page.waitForTimeout(300);
    assert.equal(await u.css('.makersuite-layout', 'direction'), 'rtl');
    assert.equal(await u.text('#run'), 'הרצה');
    await u.saved(); await page.reload(); await page.waitForTimeout(700);
    assert.equal(await u.ui('.modal').count(), 0);
    assert.equal(await u.text('#run'), 'הרצה');
  });

  test('messages: every paragraph gets its own direction, in the untouched English layout too', {}, async (u) => {
    for (const [id, dir] of [['u1', 'rtl'], ['m1', 'rtl'], ['m2', 'rtl'], ['m4', 'rtl'], ['m3', 'ltr'], ['m5', 'ltr'], ['u2', 'ltr']]) assert.equal(await u.css(`#${id}`, 'direction'), dir, id);
    const he = await u.ink('#m1'), en = await u.ink('#m3');
    assert.ok(he.right <= 2 && he.left > 40, `Hebrew text sits at the right: ${JSON.stringify(he)}`);
    assert.ok(en.left <= 2 && en.right > 40, `English text sits at the left: ${JSON.stringify(en)}`);
    assert.equal(await u.css('.makersuite-layout', 'direction'), 'ltr');
  });

  test('code stays left to right inside Hebrew messages, even with Hebrew comments', { s: HE }, async (u) => {
    assert.equal(await u.css('ms-code-block pre', 'direction'), 'ltr');
    assert.equal(await u.css('ms-code-block code', 'direction'), 'ltr');
    assert.ok((await u.ink('ms-code-block code')).left < 30);
    assert.equal(await u.css('.inline-code', 'direction'), 'ltr');
  });

  test('Hebrew layout: bars, menus, order, icons and labels follow Hebrew', { s: HE }, async (u, page) => {
    const nav = await u.box('ms-navbar-v2'), chat = await u.box('.chunk-editor-main'), rs = await u.box('ms-right-side-panel');
    assert.ok(rs.x < chat.x && chat.x < nav.x, 'run settings left, navigation right');
    const icon = await u.box('ms-nav-items-v2 li:nth-child(1) .ms-button-icon-symbol'), label = await u.box('ms-nav-items-v2 li:nth-child(1) .nav-item-main-text');
    assert.ok(icon.x >= label.x + label.width - 1, 'icon to the right of its label');
    assert.equal(await u.text('ms-nav-items-v2 li:nth-child(1) .nav-item-main-text'), 'בית');
    assert.equal(await page.locator('textarea').getAttribute('placeholder'), 'אפשר להתחיל לכתוב כדי לראות מה המודלים יודעים לעשות');
    assert.equal(await u.css('textarea', 'direction'), 'rtl');
    assert.equal(await u.css('.navbar-toggle-button .ms-button-icon-symbol', 'scale'), '-1 1', 'panel arrow is mirrored');
    assert.equal(await u.css('ms-nav-items-v2 li:nth-child(1) .ms-button-icon-symbol', 'scale'), 'none', 'home icon is not');
    await page.evaluate(() => { document.getElementById('menu').style.display = 'block'; });
    assert.equal(await u.css('.mat-mdc-menu-panel', 'direction'), 'rtl');
    assert.equal(await u.text('.mat-mdc-menu-item-text'), 'מחיקה');
    const tk = await page.locator('.token-container').evaluate((e) => { const at = (i) => { const r = document.createRange(); r.setStart(e.firstChild, i); r.setEnd(e.firstChild, i + 1); return r.getBoundingClientRect().left; }; return at(0) > at(6); });
    assert.ok(tk, 'the number comes before the Hebrew word');
    assert.equal(await u.text('#u2'), 'Please say hello in Hebrew.', 'conversation content is never translated');
  });

  test('my messages sit on the right in every conversation, whatever the style', { s: HE }, async (u, page) => {
    const side = (sel) => page.locator(sel).first().evaluate((e) => { const b = e.getBoundingClientRect(), p = e.closest('.turn-content, .turn-container, .turn, ms-console-turn').getBoundingClientRect(); return { left: Math.round(b.left - p.left), right: Math.round(p.right - b.right) }; });
    const bubble = 'ms-chat-turn.user-turn ms-prompt-chunk';
    let b = await side(bubble); assert.ok(b.right <= 24 && b.left > 100, `default: ${JSON.stringify(b)}`);
    await page.evaluate(() => { document.getElementById('lab').style.display = 'flex'; }); await page.waitForTimeout(150);
    for (const id of ['#buildUser', '#liveUser']) { b = await side(id); assert.ok(b.right <= 24 && b.left > 100, `${id}: ${JSON.stringify(b)}`); }
    await page.evaluate(() => { document.getElementById('lab').style.display = 'none'; });
    await u.open('messages');
    for (const [k, right] of [['msgStyle-bubbles', true], ['userAlign-left', false], ['userAlign-right', true], ['msgStyle-site', true]]) { await u.k(k).click(); await page.waitForTimeout(120); b = await side(bubble); assert.ok(right ? b.right <= 24 && b.left > 100 : b.left <= 24 && b.right > 100, `${k}: ${JSON.stringify(b)}`); }
    // …and in the English layout the same words mean the same sides.
    await u.k('cat-hebrew').click(); await u.k('siteDir-site').click(); await page.waitForTimeout(200);
    b = await side(bubble); assert.ok(b.right <= 24 && b.left > 100, `English layout: ${JSON.stringify(b)}`);
  });

  test('the site’s own left/right rules are mirrored for RTL and restored exactly', { s: HE }, async (u, page) => {
    await page.evaluate(() => { document.getElementById('lab').style.display = 'flex'; });
    const read = () => page.evaluate(() => { const a = getComputedStyle(document.getElementById('physA')), b = getComputedStyle(document.getElementById('physB')), x = document.getElementById('physA').getBoundingClientRect(), p = document.getElementById('phys').getBoundingClientRect();
      return [Math.round(x.left - p.left), Math.round(p.right - x.right), a.marginLeft, a.marginRight, a.borderLeftWidth, a.borderRightWidth, a.paddingLeft, a.paddingRight, a.borderTopLeftRadius, a.borderTopRightRadius, b.textAlign, b.marginLeft, b.marginRight, b.transform]; });
    const rtl = await read();
    assert.deepEqual(rtl.slice(1), [12, '7px', '0px', '0px', '3px', '1px', '9px', '0px', '4px', 'right', '0px', '40px', 'matrix(1, 0, 0, 1, -10, 0)']);
    assert.equal(await page.locator('style[data-ss-mirror]').count(), 1, 'the cross-origin sheet has a mirrored copy');
    // A part that arrives later, with its own stylesheet, is mirrored before it is seen.
    const late = await page.evaluate(async () => { const s = document.createElement('style'); s.textContent = '.late{position:absolute;left:5px}'; document.head.append(s); const e = document.createElement('i'); e.className = 'late'; document.getElementById('phys').append(e); await new Promise(requestAnimationFrame); const c = getComputedStyle(e); return c.right; });
    assert.equal(late, '5px');
    await page.evaluate(() => { document.getElementById('lab').style.zIndex = 0; }); await u.open('hebrew'); await u.k('siteDir-site').click(); await page.waitForTimeout(200);
    const ltr = await read();
    assert.equal(ltr[0], 12); assert.deepEqual(ltr.slice(2), ['0px', '7px', '3px', '0px', '9px', '1px', '4px', '0px', 'left', '40px', '0px', 'matrix(1, 0, 0, 1, 10, 0)']);
    assert.equal(await page.locator('style[data-ss-mirror]').count(), 0);
    assert.equal(await page.evaluate(() => [...document.querySelectorAll('link')].some((l) => l.disabled)), false);
  });

  test('translation reaches tooltips, screen-reader labels, dates and split sentences, and leaves names alone', { s: HE }, async (u, page) => {
    await page.evaluate(() => { document.getElementById('lab').style.display = 'flex'; });
    const at = (id, a) => page.locator(id).getAttribute(a);
    assert.equal(await at('#tip', 'aria-label'), 'העתקה ללוח'); assert.equal(await at('#tip', 'title'), 'מחיקה'); assert.equal(await at('#pic', 'alt'), 'תצוגה מקדימה');
    assert.equal(await u.text('#when'), 'עודכן ב-3 בדצמבר 2026'); assert.equal(await u.text('#ago'), 'לפני יומיים'); assert.equal(await u.text('#more'), 'אסימון אחד');
    assert.equal(await u.text('#mine'), 'Settings', 'the user’s own title'); assert.equal(await u.text('#untitled'), 'הנחיה ללא שם');
    // The app updates a label later.
    await page.evaluate(() => { document.getElementById('tip').setAttribute('aria-label', 'Close'); document.getElementById('ago').firstChild.data = '3 days ago'; }); await page.waitForTimeout(200);
    assert.equal(await at('#tip', 'aria-label'), 'סגירה'); assert.equal(await u.text('#ago'), 'לפני 3 ימים');
    const left = await page.evaluate(() => { const out = []; const w = document.createTreeWalker(document.querySelector('ms-app'), 4); for (let n; (n = w.nextNode());) { const e = n.parentElement; if (/[A-Za-z]{3}/.test(n.data) && !/[א-ת]/.test(n.data) && !e.closest('ms-cmark-node,pre,.material-symbols-outlined,style') && e.checkVisibility()) out.push(n.data.trim()); } return out; });
    assert.deepEqual(left.filter((x) => !/^(Google AI Studio|Python)$/.test(x)), [], 'English left in the interface');
    await u.open('hebrew'); await page.evaluate(() => { document.getElementById('lab').style.zIndex = 0; }); await u.k('siteLang-site').click(); await page.waitForTimeout(200);
    assert.equal(await at('#tip', 'aria-label'), 'Close'); assert.equal(await at('#pic', 'alt'), 'Preview'); assert.equal(await u.text('#when'), 'Updated Dec 3, 2026');
  });

  test('typing: the box follows the language as you type', { s: { siteDir: 'site' } }, async (u, page) => {
    const t = page.locator('textarea');
    await t.fill('שלום, אפשר הסבר על React?'); assert.equal(await u.css('textarea', 'direction'), 'rtl');
    await t.fill('Explain React'); assert.equal(await u.css('textarea', 'direction'), 'ltr');
    await t.fill('React זה טוב?'); assert.equal(await u.css('textarea', 'direction'), 'rtl');
    assert.equal(await t.inputValue(), 'React זה טוב?');
  });

  test('streamed answers turn right to left while they arrive', {}, async (u, page) => {
    await page.evaluate(async () => {
      const src = document.querySelector('#m3').closest('ms-chat-turn'), t = src.cloneNode(true);
      t.querySelectorAll('ms-code-block').forEach((e) => e.remove());
      const p = t.querySelector('#m3') || t.querySelector('p'); t.querySelectorAll('[id]').forEach((e) => e.removeAttribute('id'));
      p.id = 'live'; p.textContent = 'TypeScript'; p.removeAttribute('dir');
      document.querySelector('.chat-session-content').append(t); window.scopeAll(t);
      for (const w of ' היא שפה שמוסיפה טיפוסים ל-JavaScript, ולכן קל יותר לתחזק קוד גדול.'.split(' ')) { p.firstChild.data += w + ' '; await new Promise((r) => setTimeout(r, 15)); }
    });
    await page.waitForTimeout(250);
    assert.equal(await u.css('#live', 'direction'), 'rtl');
  });

  test('settings window in Hebrew: direction, alignment, tidy at every category', { s: HE }, async (u, page) => {
    await u.open();
    assert.equal(await u.ui('.panel').evaluate((e) => getComputedStyle(e).direction), 'rtl');
    const p = await u.ui('.panel').boundingBox(), nav = await u.ui('nav').boundingBox();
    assert.ok(nav.x > p.x + p.width / 2, 'categories on the right');
    assert.ok(p.x < 100, 'window opens on the left');
    for (const c of CATS) {
      await u.k(`cat-${c}`).click();
      assert.deepEqual(await u.noOverflow(), good, c);
      const left = await u.ui('main').evaluate((m) => [...m.querySelectorAll('h3,h4,p.note,.lbl,button,option,small')].filter((e) => !e.closest('.ltr,.ltr *,.fonts,kbd,code') && e.checkVisibility() && /[A-Za-z]{3}/.test(e.textContent) && !/[א-ת]/.test(e.textContent)).map((e) => e.textContent.trim()));
      assert.deepEqual(left.filter((x) => !/^(StudioStyle|Google|JetBrains|Fira|One|GitHub|Dracula|Monokai|Nord|CSS|Heebo|Inter)/.test(x)), [], `untranslated text in ${c}`);
    }
  });

  test('switching to English flips the window to a natural left-to-right layout, and back', { s: HE }, async (u, page) => {
    await u.open('type');
    await u.k('lang-en').click();
    assert.equal(await u.ui('.root').getAttribute('dir'), 'ltr');
    await page.waitForTimeout(300);
    const p = await u.ui('.panel').boundingBox(), nav = await u.ui('nav').boundingBox();
    assert.ok(nav.x < p.x + 20, 'categories on the left'); assert.ok(p.x > 600, 'window on the right');
    for (const c of CATS) { await u.k(`cat-${c}`).click(); assert.deepEqual(await u.noOverflow(), good, c); assert.doesNotMatch(await u.ui('main h3').first().textContent(), /[א-ת]/); }
    await u.k('lang-he').click();
    assert.equal(await u.ui('.root').getAttribute('dir'), 'rtl');
  });

  test('themes and presets change the page at once, survive a reload and can be undone', {}, async (u, page) => {
    const bg = () => page.evaluate(() => getComputedStyle(document.body).getPropertyValue('--color-v3-surface').trim());
    const before = await bg();
    await u.open('themes'); await u.k('preset-reading').click();
    const reading = await bg(); assert.notEqual(reading, before);
    await u.k('undo').click(); assert.equal(await bg(), before);
    await u.k('theme-parchment').click(); const parch = await bg(); assert.equal(parch, reading);
    await u.saved(); await page.reload(); await page.waitForTimeout(700);
    assert.equal(await bg(), parch);
  });

  test('sliders, colors and fonts: live and saved', {}, async (u, page) => {
    await u.open('messages');
    const id = await u.ui('main input[type=number]').evaluateAll((l) => l.map((e) => e.dataset.k));
    assert.ok(id.length > 0);
    await u.k('cat-type').click(); await u.k('msgSize-n').fill('21'); await page.waitForTimeout(100);
    assert.equal(await u.css('#m1', 'font-size'), '21px');
    await u.k('cat-colors').click(); await u.k('hex-text').fill('#123456'); await page.waitForTimeout(100);
    assert.equal(await u.css('#m1', 'color'), 'rgb(18, 52, 86)');
    await u.k('cat-type').click(); await u.k('fontHe-rubik').click(); await page.waitForTimeout(100);
    assert.match(await u.css('#m1', 'font-family'), /Rubik/);
    await u.saved(); await page.reload(); await page.waitForTimeout(700);
    assert.equal(await u.css('#m1', 'font-size'), '21px'); assert.match(await u.css('#m1', 'font-family'), /Rubik/);
  });

  test('forced dark mode on a light page; releasing it gives the site its own mode back', {}, async (u, page) => {
    const cls = () => page.evaluate(() => document.body.className);
    await u.open('themes'); await u.k('mode-dark').click(); await page.waitForTimeout(150);
    assert.match(await cls(), /dark-theme/); assert.equal(await page.evaluate(() => document.documentElement.dataset.ssMode), 'dark');
    await u.k('mode-site').click(); await page.waitForTimeout(150);
    assert.match(await cls(), /light-theme/);
  });

  for (const theme of ['light', 'dark']) test(`Hebrew text is readable in ${theme} mode`, { s: HE, theme }, async (u, page) => {
    await u.open('type'); await page.waitForTimeout(250);
    const bad = await page.evaluate(() => {
      const cv = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
      const rgb = (c) => { cv.clearRect(0, 0, 1, 1); cv.fillStyle = c; cv.fillRect(0, 0, 1, 1); const d = cv.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
      const lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
      const up = (e) => e.parentElement || e.getRootNode().host;
      const back = (e) => { const st = []; for (let x = e; x; x = up(x)) { const c = rgb(getComputedStyle(x).backgroundColor); if (c[3] > 0) { st.push(c); if (c[3] > 0.99) break; } } let o = [255, 255, 255]; for (const c of st.reverse()) o = o.map((v, i) => v * (1 - c[3]) + c[i] * c[3]); return o; };
      const out = [], sh = document.querySelector('studio-style').shadowRoot;
      for (const root of [document.querySelector('ms-app'), sh.querySelector('.panel')]) for (const e of root.querySelectorAll('*')) {
        if (e.closest('pre,.pv,[disabled],.fonts') || !e.checkVisibility({ opacityProperty: true }) || ![...e.childNodes].some((n) => n.nodeType === 3 && /[א-תA-Za-z]/.test(n.data))) continue;
        const f = rgb(getComputedStyle(e).color).slice(0, 3), b = back(e), [a, z] = [lum(f), lum(b)].sort((x, y) => y - x), r = (a + 0.05) / (z + 0.05);
        if (r < 4.5) out.push(`${e.localName}.${e.className} "${e.textContent.trim().slice(0, 25)}" ${r.toFixed(2)}`);
      }
      return out;
    });
    assert.deepEqual(bad, []);
  });

  test('hiding parts, picking one by hand, and bringing it back', { s: HE }, async (u, page) => {
    await u.open('hide');
    await u.k('hide-tokens').click(); assert.equal(await page.locator('.token-container').isVisible(), false);
    await u.k('hide-tokens').click(); assert.equal(await page.locator('.token-container').isVisible(), true);
    await u.ui('main .btn.main').click();
    await page.locator('ms-stt-button').hover(); await page.locator('ms-stt-button').click({ force: true }); await page.waitForTimeout(200);
    assert.equal(await page.locator('ms-stt-button button').isVisible(), false);
    assert.equal(await page.evaluate(() => window.runs), 0);
    await u.ui('main .line code + .btn').click();
    assert.equal(await page.locator('ms-stt-button button').isVisible(), true);
  });

  test('profiles: create, switch by shortcut, export, import', { s: { theme: 'olive' }, more: [{ id: 'b', name: 'שני', s: { msgSize: 22 } }] }, async (u, page) => {
    await page.keyboard.press('Alt+Shift+KeyP'); await page.waitForTimeout(100);
    assert.equal(await u.css('#m1', 'font-size'), '22px'); assert.match(await u.ui('.toast').textContent(), /שני/);
    await u.open('profiles');
    await u.ui('main .btn.main').first().click(); await u.ui('.modal input').fill('עיצוב לעבודה'); await u.ui('.modal .btn.main').click();
    assert.equal(await u.ui('.prof').count(), 3);
    const [dl] = await Promise.all([page.waitForEvent('download'), u.ui('main .btns').last().locator('button').last().click()]);
    const file = await dl.path(), data = JSON.parse(readFileSync(file, 'utf8'));
    assert.equal(data.format, 'studiostyle'); assert.deepEqual(data.profiles.map((p) => p.name), ['ראשון', 'שני', 'עיצוב לעבודה']);
    await u.ui('input[type=file]').setInputFiles(file); await page.waitForTimeout(200);
    assert.equal(await u.ui('.prof').count(), 6);
    await u.ui('input[type=file]').setInputFiles({ name: 'x.json', mimeType: 'application/json', buffer: Buffer.from('{"a":1}') }); await page.waitForTimeout(150);
    assert.match(await u.ui('.toast').textContent(), /אינו קובץ עיצוב תקין/); assert.equal(await u.ui('.prof').count(), 6);
    await u.saved(); await page.reload(); await page.waitForTimeout(700); await u.open('profiles'); assert.equal(await u.ui('.prof').count(), 6);
  });

  test('the site itself keeps working, and turning StudioStyle off restores it exactly', { s: { ...HE, theme: 'forest', msgStyle: 'cards', hide: ['tokens'] } }, async (u, page) => {
    await page.locator('#run').click(); assert.equal(await page.evaluate(() => window.runs), 1);
    await u.open('advanced'); await u.k('pref-enabled').click(); await page.waitForTimeout(200);
    const off = await page.evaluate(() => ({ marks: document.querySelectorAll('[data-ss-dir],[data-ss-flip]').length, style: !!document.getElementById('studiostyle-css'), root: document.documentElement.dataset.studiostyle, mode: document.documentElement.dataset.ssMode, run: document.getElementById('run').textContent, ph: document.querySelector('textarea').placeholder, dir: getComputedStyle(document.querySelector('.makersuite-layout')).direction, tk: document.querySelector('.token-container').checkVisibility() }));
    assert.deepEqual(off, { marks: 0, style: false, root: undefined, mode: undefined, run: 'Run', ph: 'Start typing a prompt to see what our models can do', dir: 'ltr', tk: true });
    await u.k('pref-enabled').click(); await page.waitForTimeout(200);
    assert.equal(await u.text('#run'), 'הרצה');
  });

  test('keyboard: search, Escape, focus mode, no keys leaking to the site', { s: HE }, async (u, page) => {
    await page.evaluate(() => { window.keys = 0; document.addEventListener('keydown', (e) => { if (!e.altKey) window.keys++; }); });
    await u.open(); await u.k('search').click(); await page.keyboard.type('כיוון');
    assert.ok(await u.ui('main .row').count() >= 2);
    await page.keyboard.press('Escape'); await page.waitForTimeout(100);
    assert.equal(await page.evaluate(() => window.keys), 0);
    assert.equal(await u.ui('.panel').count(), 0);
    await page.keyboard.press('Alt+Shift+KeyF'); await page.waitForTimeout(400);
    assert.equal(await page.locator('ms-navbar-v2').evaluate((e) => e.checkVisibility() && e.getBoundingClientRect().width > 5), false);
    await page.keyboard.press('Alt+Shift+KeyF'); await page.waitForTimeout(400);
    assert.equal(await page.locator('ms-navbar-v2').isVisible(), true);
  });

  test('tools: outline, search across formatting, jumping, and no change to the page’s own DOM', { s: HE }, async (u, page) => {
    await addTurns(page);
    const before = await page.evaluate(() => document.querySelector('ms-app').outerHTML.length);
    await page.keyboard.press('Alt+Shift+KeyO');
    await u.tool('.pop').waitFor();
    assert.ok(await u.tool('.it.me').count() >= 6, 'my messages are listed');
    assert.equal(await u.tool('.it.sub').first().textContent(), 'כותרת בתשובה');
    await u.tool('.it.me').filter({ hasText: 'שאלה 3' }).click(); await page.waitForTimeout(1300);
    const at = await page.locator('#q3').evaluate((e) => e.getBoundingClientRect().top - e.closest('ms-autoscroll-container').getBoundingClientRect().top);
    assert.ok(at > 40 && at < 120, `landed at ${at}`);
    await u.tk('find').fill('מודגש באמצע'); await page.waitForTimeout(200);
    assert.match(await u.tool('.pop [role=status]').textContent(), /5 תוצאות/);
    await u.tk('find').press('Enter'); await page.waitForTimeout(900);
    const seen = await page.evaluate(() => [...CSS.highlights.get('ss-found')].map((r) => [r.toString(), r.getBoundingClientRect().top > 0 && r.getBoundingClientRect().bottom < innerHeight])[0]);
    assert.deepEqual(seen, ['מודגש באמצע', true]);
    await page.keyboard.press('Escape'); await page.waitForTimeout(100);
    assert.equal(await u.tool('.pop').count(), 0); assert.equal(await page.evaluate(() => CSS.highlights.has('ss-find')), false);
    assert.equal(await page.evaluate(() => document.querySelector('ms-app').outerHTML.length), before);
    await page.keyboard.press('Alt+Shift+ArrowUp'); await page.waitForTimeout(200);
  });

  test('tools: export includes messages the site had not rendered, as Markdown and as a page', { s: HE }, async (u, page, c) => {
    await addTurns(page, true);
    await c.context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: 'https://aistudio.google.com' });
    await u.tk('t-export').click(); await u.tk('x-copy').click();
    await u.tool('.pop [role=status]').filter({ hasText: 'הושלם' }).waitFor({ timeout: 15000 });
    const md = await page.evaluate(() => navigator.clipboard.readText());
    for (const x of ['# סביבת ניסוי', '## אני\n\nReact היא ספרייה טובה?', '- Components – ', '```python\ndef add(a, b):\n    # חיבור שני מספרים\n', '| תכונה | ערך |\n| --- | --- |\n| גרסה | 19 |', '### כותרת בתשובה', 'טקסט **מודגש** באמצע 5', 'שאלה 1', 'שאלה 5']) assert.ok(md.includes(x), `missing ${JSON.stringify(x)} in\n${md.slice(0, 900)}`);
    const [d] = await Promise.all([page.waitForEvent('download'), u.tk('x-html').click()]);
    const html = readFileSync(await d.path(), 'utf8');
    assert.match(d.suggestedFilename(), /\.html$/); assert.match(html, /<html lang="he" dir="rtl">/); assert.match(html, /<pre dir="ltr"><code>def add/); assert.doesNotMatch(html, /<script|onclick|class="ng/);
  });

  test('tools: saved prompts, fields to fill, insertion the site notices, and undo of a deletion', { s: HE }, async (u, page) => {
    await page.evaluate(() => { window.typed = 0; document.querySelector('ms-prompt-box textarea').addEventListener('input', () => window.typed++); });
    await page.keyboard.press('Alt+Shift+KeyU'); await u.tk('s-samples').click(); await page.waitForTimeout(150);
    assert.equal(await u.tool('.snip').count(), 5);
    await u.tool('.snip .it').filter({ hasText: 'הסבר פשוט' }).click(); await u.tk('f-נושא').fill('חשבון שברים'); await u.tk('f-go').click(); await page.waitForTimeout(100);
    const v = () => page.locator('ms-prompt-box textarea').first().inputValue();
    assert.match(await v(), /הנושא חשבון שברים במילים פשוטות/); assert.ok(await page.evaluate(() => window.typed) > 0);
    await page.keyboard.press('Alt+Shift+KeyU'); await u.tk('s-keep').click(); await u.tk('e-name').fill('שלי'); await u.tk('e-save').click(); await page.waitForTimeout(150);
    assert.equal(await u.tool('.snip').count(), 6);
    await u.tool('.snip').last().locator('.ib').last().click(); await page.waitForTimeout(150); assert.equal(await u.tool('.snip').count(), 5);
    await u.ui('.toast button').click(); await page.waitForTimeout(150); assert.equal(await u.tool('.snip').count(), 6);
    await u.saved(); await page.reload(); await page.waitForTimeout(700); await page.keyboard.press('Alt+Shift+KeyU'); assert.equal(await u.tool('.snip').count(), 6);
  });

  test('command palette: runs commands by keyboard in both languages, and hands focus back', { s: HE }, async (u, page) => {
    const box = page.locator('ms-prompt-box textarea').first(); await box.focus();
    await page.keyboard.press('Alt+Shift+KeyK'); await page.keyboard.type('ייצוא'); await page.keyboard.press('Escape');
    assert.equal(await page.evaluate(() => document.activeElement.localName), 'textarea');
    await page.keyboard.press('Alt+Shift+KeyK'); await page.keyboard.type('כהה'); await page.keyboard.press('Enter'); await page.waitForTimeout(200);
    assert.equal(await page.evaluate(() => document.documentElement.dataset.ssMode), 'dark');
    await page.keyboard.press('Alt+Shift+KeyK'); await page.keyboard.type('גופן קוד'); await page.keyboard.press('Enter'); await page.waitForTimeout(200);
    assert.equal(await u.k('cat-code').getAttribute('aria-selected'), 'true');
  });

  test('draft recovery, writing counter and “reply ready” mark', { s: { ...HE, counter: true, doneAlert: 'title' } }, async (u, page) => {
    const box = page.locator('ms-prompt-box textarea').first();
    await box.fill('טיוטה חשובה שלא נשלחה'); assert.match(await u.tool('.count').textContent(), /מילים: 4 · תווים: 21/);
    await page.waitForTimeout(600); await page.reload(); await u.ui('.toast button').click(); assert.equal(await box.inputValue(), 'טיוטה חשובה שלא נשלחה');
    // Sending clears the draft, and a finished reply marks a hidden tab.
    await page.evaluate(() => { document.title = 'שיחה'; Object.defineProperty(document, 'hidden', { get: () => window.away, configurable: true }); window.away = true; const r = document.createElement('ms-run-button'), i = document.createElement('span'); i.className = 'spin'; r.id = 'rb'; r.append(i); document.querySelector('ms-app').append(r); });
    await page.waitForTimeout(700); assert.equal(await page.evaluate(() => sessionStorage.getItem('studiostyle-draft')), null);
    if (edition === 'userscript') { // the extension reads its own world's `document.hidden`, which a page cannot fake
      await page.evaluate(() => document.querySelector('#rb .spin').remove()); await page.waitForTimeout(700); assert.equal(await page.title(), '✓ התשובה מוכנה');
      await page.evaluate(() => { window.away = false; document.dispatchEvent(new Event('visibilitychange')); }); assert.equal(await page.title(), 'שיחה');
    }
  });

  test('new looks: theme from one color, tint, names, ruled page, design code', { s: HE }, async (u, page, c) => {
    await c.context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: 'https://aistudio.google.com' });
    const token = () => page.evaluate(() => getComputedStyle(document.body).getPropertyValue('--v4-button-container-cta').trim());
    await u.open('themes'); await u.k('sd-#0c7a57').click(); await page.waitForTimeout(150); assert.equal(await token(), '#0c7a57');
    await u.k('shuffle').click(); await page.waitForTimeout(150); assert.notEqual(await token(), '#0c7a57');
    await u.k('undo').click(); await page.waitForTimeout(150); assert.equal(await token(), '#0c7a57');
    await u.k('cat-comfort').click(); await u.k('warmth').fill('50'); await page.waitForTimeout(100);
    assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement, '::after').mixBlendMode), 'multiply');
    await u.k('cat-messages').click(); await u.k('nameModel').pressSequentially('העוזר "שלי"'); await page.waitForTimeout(100);
    assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector('.chat-turn-container.model .author-label'), '::before').content), '"העוזר \\"שלי\\""');
    await u.k('cat-background').click(); await u.k('bgKind-paper').click();
    await u.k('cat-profiles').click(); await u.k('code-copy').click(); await page.waitForTimeout(150);
    const code = await page.evaluate(() => navigator.clipboard.readText()); assert.match(code, /^SS1-[\w-]+$/);
    await u.ui('.prof').first().waitFor(); await u.k('code-paste').click(); await u.ui('.modal .input').fill(code); await u.ui('.modal .btn.main').click(); await page.waitForTimeout(200);
    assert.equal(await u.ui('.prof').count(), 2); assert.equal(await token(), '#0c7a57');
  });

  test('survives the app rebuilding its head and body classes', { s: { theme: 'ocean' } }, async (u, page) => {
    await page.evaluate(() => { document.getElementById('studiostyle-css').remove(); document.documentElement.removeAttribute('data-studiostyle'); document.querySelector('studio-style').remove(); const s = document.createElement('style'); s.textContent = '.x{}'; document.head.append(s); document.body.className = 'dark-theme'; });
    await page.waitForTimeout(250);
    assert.deepEqual(await page.evaluate(() => [!!document.getElementById('studiostyle-css'), document.documentElement.dataset.studiostyle, document.documentElement.dataset.ssMode, !!document.querySelector('studio-style')]), [true, 'on', 'dark', true]);
  });

  for (const [w, h] of [[390, 844], [820, 1180], [1280, 720], [1920, 1080]]) test(`fits a ${w}×${h} screen in both languages`, { s: HE, viewport: { width: w, height: h } }, async (u, page) => {
    await u.open();
    for (const l of ['he', 'en']) { await u.k(`lang-${l}`).click(); await page.waitForTimeout(250); for (const c of CATS) { await u.k(`cat-${c}`).evaluate((b) => b.click()); assert.deepEqual(await u.noOverflow(), good, `${l} ${c}`); } }
  });
  return run;
}

async function popup() {
  const c = await launch({ edition: 'extension', state: state(HE) });
  try {
    await installFixture(c.context);
    const site = await c.context.newPage(); await site.goto(URL_); await site.waitForTimeout(600);
    const p = await c.context.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
    await p.setViewportSize({ width: 340, height: 560 }); await p.goto(`chrome-extension://${c.extensionId}/popup.html`); await p.waitForTimeout(400);
    assert.equal(await p.locator('.root').getAttribute('dir'), 'rtl');
    assert.equal(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await p.screenshot({ path: new URL('./out/popup.png', import.meta.url).pathname });
    await p.locator('[data-k="t-forest"]').click(); await p.waitForTimeout(500);
    const a = await site.evaluate(() => document.getElementById('studiostyle-css').textContent.length && getComputedStyle(document.body).getPropertyValue('--color-v3-surface'));
    await p.locator('[data-k="t-rose"]').click().catch(() => p.locator('[data-k^="t-"]').nth(3).click()); await p.waitForTimeout(500);
    assert.notEqual(await site.evaluate(() => getComputedStyle(document.body).getPropertyValue('--color-v3-surface')), a, 'popup changes reach the open tab');
    assert.deepEqual(errs, []);
    passed++; console.log('  ok    extension: popup in Hebrew, changes reach the open tab');
  } catch (e) { failed++; console.log('  FAIL  popup', e.message.slice(0, 500)); } finally { await c.close(); }
}

/** The real, public welcome page: the only AI Studio page that needs no account. */
async function live(edition) {
  const c = await launch({ edition, state: state({ theme: 'forest', ...HE }) });
  try {
    const p = await c.context.newPage(); const errs = []; p.on('pageerror', (e) => /studiostyle/i.test(e.stack || '') && errs.push(e.message));
    await p.goto('https://aistudio.google.com/welcome', { waitUntil: 'domcontentloaded', timeout: 40000 }); await p.waitForTimeout(3000);
    assert.equal(await p.evaluate(() => document.documentElement.dataset.studiostyle), 'on');
    assert.equal(await p.evaluate(() => [...document.querySelectorAll('link')].some((l) => l.disabled) && !!document.querySelector('style[data-ss-mirror]')), true, 'the real main stylesheet is mirrored');
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'no sideways scrolling');
    assert.equal(await p.evaluate(() => getComputedStyle(document.querySelector('app-root')).direction), 'rtl');
    const words = await p.evaluate(() => { const he = [], en = []; const w = document.createTreeWalker(document.body, 4); for (let n; (n = w.nextNode());) { const e = n.parentElement, x = n.data.trim(); if (x.length > 2 && !e.closest('style,script,noscript,.material-symbols-outlined,mat-icon') && e.checkVisibility()) (/[א-ת]/.test(x) ? he : /[A-Za-z]{3}/.test(x) ? en : []).push(x); } return { he, en }; });
    if (edition === 'userscript') console.log(`        Hebrew texts: ${words.he.length}, still English: ${JSON.stringify(words.en.slice(0, 40))}`);
    await p.screenshot({ path: new URL(`./out/live-page-${edition}.png`, import.meta.url).pathname });
    await p.keyboard.press('Alt+Shift+KeyS'); await p.locator('studio-style .panel').waitFor({ timeout: 5000 });
    assert.equal(await p.locator('studio-style .root').evaluate((e) => getComputedStyle(e).direction), 'rtl');
    await p.waitForTimeout(500); await p.screenshot({ path: new URL(`./out/live-${edition}.png`, import.meta.url).pathname });
    assert.deepEqual(errs, []);
    passed++; console.log(`  ok    ${edition}: real aistudio.google.com/welcome (${new URL(p.url()).pathname})`);
  } catch (e) { failed++; console.log(`  FAIL  ${edition}: live`, e.message.slice(0, 500)); } finally { await c.close(); }
}

const what = process.argv[2];
const jobs = { extension: common('extension'), userscript: common('userscript'), popup, live: () => Promise.all([live('extension'), live('userscript')]) };
for (const k of what ? [what] : Object.keys(jobs)) await jobs[k]();
console.log(`${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
