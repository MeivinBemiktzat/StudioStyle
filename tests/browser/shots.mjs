// Quick visual pass: node tests/browser/shots.mjs
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { installFixture, URL_ } from './fixture.mjs';
import { launch } from './launch.mjs';
const out = new URL('./out/', import.meta.url).pathname; mkdirSync(out, { recursive: true });
export async function shot(name, { theme = 'light', s = {}, prefs = {}, open, scale, path, w = 1440, h = 900, act, plain } = {}) {
  const c = await launch({ edition: plain ? 'none' : 'userscript', state: { prefs: { welcomed: true, ...prefs }, active: 'a', profiles: [{ id: 'a', name: 'העיצוב שלי', s }] }, viewport: { width: w, height: h }, scale });
  await installFixture(c.context, { theme });
  const p = await c.context.newPage();
  p.on('pageerror', (e) => console.log(name, 'PAGEERROR', e.message)); p.on('console', (m) => m.type() === 'error' && console.log(name, 'CONSOLE', m.text().slice(0, 300)));
  await p.goto(URL_); await p.waitForTimeout(900);
  if (open) { await p.keyboard.press('Alt+Shift+S'); await p.waitForTimeout(500); await p.locator(`studio-style [data-k="cat-${open}"]`).click(); await p.waitForTimeout(700); }
  if (act) await act(p);
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.screenshot({ path: path || `${out}${name}.png` });
  await c.close();
}
if (process.argv[1] === new URL(import.meta.url).pathname) {
  await Promise.all([
    shot('0-original', { plain: true }), shot('1-default-light', {}), shot('2-default-dark', { theme: 'dark' }),
    shot('3-hebrew-light', { s: { siteDir: 'rtl', siteLang: 'he', msgStyle: 'bubbles' } }),
  ]);
  await Promise.all([shot('4-panel-he', { open: 'themes', s: { siteDir: 'rtl', siteLang: 'he' } }), shot('5-panel-en', { open: 'themes', prefs: { lang: 'en' } }), shot('6-panel-dark', { theme: 'dark', open: 'type', s: { siteDir: 'rtl', siteLang: 'he' } }), shot('7-welcome', { prefs: { welcomed: false } })]);
}
