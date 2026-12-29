// Renders the extension icons. Needs Playwright; run only when the logo changes.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="2" y="2" width="28" height="28" rx="7" fill="#5046e5"/><g fill="#fff"><rect x="7.200" y="8.500" width="17.600" height="3.600" rx="1.800"/><rect x="13.200" y="14.200" width="11.600" height="3.600" rx="1.800" opacity=".75"/><rect x="17.700" y="19.900" width="7.100" height="3.600" rx="1.800" opacity=".5"/></g></svg>';
const b = await chromium.launch(), p = await b.newPage();
for (const s of [16, 32, 48, 128]) {
  await p.setViewportSize({ width: s, height: s });
  await p.setContent(`<body style="margin:0">${svg.replace('<svg', `<svg width="${s}" height="${s}" style="display:block"`)}`);
  await p.screenshot({ path: new URL(`../extension/icons/${s}.png`, import.meta.url).pathname, omitBackground: true });
}
await b.close();
