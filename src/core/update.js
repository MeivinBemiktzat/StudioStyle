export const REPO = 'MeivinBemiktzat/StudioStyle';
const RAW = `https://raw.githubusercontent.com/${REPO}/HEAD`;
export const URLS = {
  project: `https://github.com/${REPO}`,
  version: `${RAW}/dist/version.json`,
  userscript: `${RAW}/dist/studiostyle.user.js`,
  zip: `${RAW}/dist/studiostyle-chrome.zip`,
};

export function isNewer(a, b) {
  const [x, y] = [a, b].map((v) => String(v).split('.').map(Number));
  for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0);
  return false;
}

/** @returns the newer version string, or null when up to date. */
export async function checkUpdate(current) {
  const r = await fetch(`${URLS.version}?t=${Math.floor(Date.now() / 36e5)}`, { credentials: 'omit', referrerPolicy: 'no-referrer' });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const { version } = await r.json();
  return /^\d+\.\d+\.\d+$/.test(version) && isNewer(version, current) ? version : null;
}
