import { Store } from '../core/store.js';
import { Engine } from '../core/engine.js';
import { Panel } from '../ui/panel.js';
import { Tools } from '../ui/tools.js';
import { checkUpdate, URLS } from '../core/update.js';

/* global __VERSION__ */
export const VERSION = __VERSION__;
const DAY = 864e5;

/** Shared start-up for both editions; they differ only in storage and update address. */
export async function boot({ backend, updateUrl, lastCheck, selfUpdating }) {
  // Extension and userscript installed together: the first one to arrive wins.
  if (window.top !== window || document.documentElement.dataset.ssHost) return null;
  document.documentElement.dataset.ssHost = VERSION;
  const store = await new Store(backend).load();
  const engine = new Engine(store);
  engine.start();
  const panel = new Panel(store, engine, { version: VERSION, updateUrl, projectUrl: URLS.project, checkUpdate: () => checkUpdate(VERSION) });
  const tools = panel.tools = new Tools(store, engine, panel);
  const ready = () => {
    engine.syncMode();
    engine.scanAll();
    panel.mount();
    tools.mount();
    if (!selfUpdating && store.prefs.updates) {
      setTimeout(async () => {
        try {
          if (Date.now() - ((await lastCheck.get()) || 0) < DAY) return;
          await lastCheck.set(Date.now());
          const v = await checkUpdate(VERSION);
          if (v) panel.announceUpdate(v);
        } catch { /* offline: try again tomorrow */ }
      }, 8000);
    }
  };
  document.body ? ready() : document.addEventListener('DOMContentLoaded', ready, { once: true });
  addEventListener('pagehide', () => store.flush());
  return { store, engine, panel, tools };
}
