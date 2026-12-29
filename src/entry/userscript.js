import { boot } from './boot.js';
import { STORAGE_KEY } from '../core/store.js';
import { URLS } from '../core/update.js';

/* global GM_getValue, GM_setValue, GM_addValueChangeListener, GM_registerMenuCommand */
boot({
  selfUpdating: true, updateUrl: URLS.userscript, lastCheck: null,
  backend: {
    get: async () => GM_getValue(STORAGE_KEY, null),
    set: async (v) => GM_setValue(STORAGE_KEY, v),
    onChange: (cb) => { if (typeof GM_addValueChangeListener === 'function') GM_addValueChangeListener(STORAGE_KEY, (_n, _o, v, remote) => { if (remote) cb(v); }); },
  },
}).then((app) => {
  if (!app || typeof GM_registerMenuCommand !== 'function') return;
  const he = app.store.prefs.lang === 'he';
  GM_registerMenuCommand(he ? 'פתיחת StudioStyle' : 'Open StudioStyle', () => app.panel.open());
  GM_registerMenuCommand(he ? 'לוח פקודות' : 'Command palette', () => app.tools.palette());
  GM_registerMenuCommand(he ? 'מעבר לפרופיל הבא' : 'Next profile', () => app.panel.nextProfile());
  GM_registerMenuCommand(he ? 'הפעלה או כיבוי' : 'Turn on or off', () => app.store.setPref('enabled', !app.store.prefs.enabled));
});
