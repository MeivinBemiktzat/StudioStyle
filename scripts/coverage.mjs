// How much of AI Studio's interface text has a Hebrew version? Lists what is missing. Usage: node scripts/coverage.mjs [--list]
import { loadUpstream } from './upstream.mjs';
import { strings } from './strings.mjs';
import { translate } from '../src/core/hebrew-ui.js';

// Names, code and units that stay in English on purpose.
const KEEP = /^(?:[A-Z0-9][\w.+/-]*(?: (?:[A-Z0-9][\w.+/-]*|\d+|for|and|of|the|&|–|-))*|[\W\d_]*|https?:.*|.*\.(?:com|dev|json|ts|py|env)\b.*|[a-z][\w-]*)$/;
export function coverage(all) {
  let total = 0, done = 0; const missing = [];
  for (const [text, kind, where] of all) {
    if (kind !== 'text' && kind !== 'attr') continue; // templates only: code strings are mostly internal
    const sample = text.replace(/\{\d\}/g, '7');
    total++;
    if (translate(sample) || KEEP.test(text) && !/^[A-Z][a-z]+(?: [a-z]+)*$/.test(text)) done++; else missing.push(`${where[0]}: ${text}`);
  }
  return { total, done, missing };
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  const { total, done, missing } = coverage(strings(await loadUpstream()));
  console.log(`Hebrew coverage of interface templates: ${done}/${total} (${((done / total) * 100).toFixed(1)}%)`);
  if (process.argv.includes('--list')) console.log(missing.join('\n'));
}
