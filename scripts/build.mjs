// Builds both editions from the same source:
//   dist/studiostyle.user.js, dist/studiostyle-chrome.zip, dist/chrome/ (unpacked), dist/version.json
import { build } from 'esbuild';
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { deflateRawSync, crc32 } from 'node:zlib';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const at = (...p) => join(root, ...p);
const { version } = JSON.parse(readFileSync(at('package.json'), 'utf8'));
const RAW = 'https://raw.githubusercontent.com/MeivinBemiktzat/StudioStyle/HEAD/dist/studiostyle.user.js';
const common = { bundle: true, target: 'chrome123', charset: 'utf8', define: { __VERSION__: JSON.stringify(version) }, legalComments: 'none', logLevel: 'warning' };

const icon = `data:image/png;base64,${readFileSync(at('extension/icons/48.png')).toString('base64')}`;
const banner = `// ==UserScript==
// @name         StudioStyle – custom design for Google AI Studio
// @name:he      StudioStyle – עיצוב אישי ל-Google AI Studio
// @namespace    https://github.com/MeivinBemiktzat/StudioStyle
// @version      ${version}
// @description  Themes, layout control and first-class Hebrew and right-to-left support for Google AI Studio.
// @description:he  ערכות נושא, שליטה במבנה ותמיכה מלאה בעברית ובכתיבה מימין לשמאל עבור Google AI Studio.
// @author       MeivinBemiktzat
// @license      MIT
// @match        https://aistudio.google.com/*
// @noframes
// @run-at       document-start
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_addValueChangeListener
// @grant        GM_registerMenuCommand
// @homepageURL  https://github.com/MeivinBemiktzat/StudioStyle
// @supportURL   https://github.com/MeivinBemiktzat/StudioStyle/issues
// @updateURL    ${RAW}
// @downloadURL  ${RAW}
// @icon         ${icon}
// ==/UserScript==
`;

rmSync(at('dist'), { recursive: true, force: true });
mkdirSync(at('dist/chrome'), { recursive: true });
await build({ ...common, entryPoints: [at('src/entry/userscript.js')], outfile: at('dist/studiostyle.user.js'), format: 'iife', banner: { js: banner } });
await build({ ...common, entryPoints: [at('src/entry/extension.js')], outfile: at('dist/chrome/content.js'), format: 'iife' });
await build({ ...common, entryPoints: [at('src/entry/popup.js')], outfile: at('dist/chrome/popup.js'), format: 'esm' });
cpSync(at('extension'), at('dist/chrome'), { recursive: true });
const manifest = JSON.parse(readFileSync(at('extension/manifest.json'), 'utf8'));
writeFileSync(at('dist/chrome/manifest.json'), JSON.stringify({ ...manifest, version }, null, 2) + '\n');
writeFileSync(at('dist/version.json'), JSON.stringify({ version }) + '\n');

// A zip with fixed timestamps, so identical sources give an identical file.
const walk = (d) => readdirSync(d).sort().flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
function zip(dir) {
  const files = [], central = [];
  let offset = 0;
  for (const f of walk(dir)) {
    const name = Buffer.from('StudioStyle/' + relative(dir, f).replaceAll('\\', '/')), data = readFileSync(f), z = deflateRawSync(data, { level: 9 });
    const head = Buffer.alloc(26);
    [[20, 0], [0x800, 2], [8, 4], [0, 6], [0x5a21, 8]].forEach(([v, o]) => head.writeUInt16LE(v, o));
    head.writeUInt32LE(crc32(data), 10); head.writeUInt32LE(z.length, 14); head.writeUInt32LE(data.length, 18); head.writeUInt16LE(name.length, 22);
    const tail = Buffer.alloc(14); tail.writeUInt32LE(offset, 10);
    files.push(Buffer.from('PK\x03\x04'), head, name, z);
    central.push(Buffer.from('PK\x01\x02'), Buffer.from([20, 0]), head, tail.subarray(0, 14), name);
    offset += 4 + 26 + name.length + z.length;
  }
  const c = Buffer.concat(central), end = Buffer.alloc(22), n = central.length / 5;
  end.write('PK\x05\x06', 'latin1'); end.writeUInt16LE(n, 8); end.writeUInt16LE(n, 10); end.writeUInt32LE(c.length, 12); end.writeUInt32LE(offset, 16);
  return Buffer.concat([...files, c, end]);
}
writeFileSync(at('dist/studiostyle-chrome.zip'), zip(at('dist/chrome')));
console.log(`StudioStyle ${version} built`);
