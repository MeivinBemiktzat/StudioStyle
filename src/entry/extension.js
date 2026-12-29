import { boot } from './boot.js';
import { chromeBackend } from './chrome-backend.js';
import { URLS } from '../core/update.js';

const KEY = 'studiostyle-checked';
const app = boot({
  backend: chromeBackend, updateUrl: URLS.zip,
  lastCheck: { get: async () => (await chrome.storage.local.get(KEY))[KEY], set: (v) => chrome.storage.local.set({ [KEY]: v }) },
});
chrome.runtime.onMessage.addListener((m, _s, reply) => {
  if (m?.type !== 'studiostyle-open') return;
  app.then((a) => { a?.panel.open(); reply({ ok: !!a }); });
  return true;
});
