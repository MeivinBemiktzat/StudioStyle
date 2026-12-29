import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch { pw = require(join(execSync('npm root -g').toString().trim(), 'playwright')); }
const at = (p) => new URL(`../../${p}`, import.meta.url).pathname;

/** edition: 'extension' loads the real unpacked extension; 'userscript' runs the built .user.js with GM_* stand-ins. */
export async function launch({ edition, state = null, viewport = { width: 1440, height: 900 }, colorScheme = 'light', scale = 1 }) {
  const dir = mkdtempSync(join(tmpdir(), 'ss-'));
  const args = edition === 'extension' ? [`--disable-extensions-except=${at('dist/chrome')}`, `--load-extension=${at('dist/chrome')}`] : [];
  const context = await pw.chromium.launchPersistentContext(dir, { channel: 'chromium', headless: true, args, viewport, colorScheme, deviceScaleFactor: scale, env: { ...process.env, LC_ALL: 'C.UTF-8' } }); // UTF-8 locale: otherwise Hebrew file names are lost
  let extensionId;
  if (edition === 'extension') {
    const p = await context.newPage(); await p.goto('chrome://extensions');
    extensionId = await p.evaluate(() => new Promise((r) => chrome.developerPrivate.getExtensionsInfo({}, (l) => r(l[0]?.id))));
    await p.close();
    if (state) { const q = await context.newPage(); await q.goto(`chrome-extension://${extensionId}/popup.html`); await q.evaluate((v) => chrome.storage.local.set({ studiostyle: v }), state); await q.close(); }
  } else if (edition === 'userscript') {
    const seed = state ? JSON.stringify(state) : 'null';
    // localStorage stands in for Tampermonkey's storage, so reloads and second tabs behave as in real life.
    await context.addInitScript({ content: `if(location.hostname==='aistudio.google.com'&&window.top===window){(()=>{
      const K='__gm';if(!localStorage.getItem(K)&&${seed})localStorage.setItem(K,JSON.stringify(${seed}));
      window.GM_getValue=(k,d)=>{const v=localStorage.getItem(K);return v?JSON.parse(v):d};
      window.GM_setValue=(k,v)=>localStorage.setItem(K,JSON.stringify(v));
      window.GM_addValueChangeListener=(k,f)=>addEventListener('storage',e=>e.key===K&&f(k,null,JSON.parse(e.newValue),true));
      window.menu={};window.GM_registerMenuCommand=(n,f)=>{window.menu[n]=f};
    })();const start=()=>{${readFileSync(at('dist/studiostyle.user.js'), 'utf8')}};
      document.documentElement?start():new MutationObserver((_,o)=>{if(document.documentElement){o.disconnect();start()}}).observe(document,{childList:true});}` });
  }
  return { context, extensionId, close: async () => { await context.close(); rmSync(dir, { recursive: true, force: true }); } };
}
