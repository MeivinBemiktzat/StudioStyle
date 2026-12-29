import { STORAGE_KEY } from '../core/store.js';
export const chromeBackend = {
  get: async () => (await chrome.storage.local.get(STORAGE_KEY))[STORAGE_KEY],
  set: (v) => chrome.storage.local.set({ [STORAGE_KEY]: v }),
  onChange: (cb) => chrome.storage.onChanged.addListener((c, area) => { if (area === 'local' && c[STORAGE_KEY]) cb(c[STORAGE_KEY].newValue); }),
};
