// Lookups over data.json. No MCP code here, so it is easy to test.
import { readFileSync } from 'node:fs';

export const data = JSON.parse(readFileSync(new URL('../data.json', import.meta.url), 'utf8'));

const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const squash = (s) => norm(s).replace(/ /g, '');

/** One component by id ("button-group"), name ("Button group"), React name ("ButtonGroup") or another name ("segmented control"). */
export function findComponent(name) {
  const q = squash(name);
  if (!q) return undefined;
  return data.components.find((c) => squash(c.id) === q || squash(c.name) === q)
    ?? data.components.find((c) => c.react.some((r) => squash(r) === q))
    ?? data.components.find((c) => c.aliases.some((a) => squash(a) === q));
}

/** Components that match the words in the query, best first. */
export function searchComponents(query, limit = 8) {
  const words = norm(query).split(' ').filter((w) => w.length > 1);
  if (!words.length) return [];
  const whole = squash(query);
  const scored = data.components.map((c) => {
    const names = [c.id, c.name, ...c.react].map(squash);
    const alias = c.aliases.map(squash);
    const text = norm([c.summary, ...c.use].join(' '));
    let score = 0;
    if (names.includes(whole)) score += 100;
    if (alias.includes(whole)) score += 90;
    for (const w of words) {
      if (names.some((n) => n.includes(w))) score += 10;
      if (alias.some((a) => a.includes(w))) score += 8;
      if (norm(c.category).includes(w)) score += 3;
      if (text.split(' ').includes(w)) score += 2;
      else if (text.includes(w)) score += 1;
    }
    return { c, score };
  });
  return scored.filter((s) => s.score > 0).sort((a, b) => b.score - a.score).slice(0, limit).map((s) => s.c);
}

export const categories = () => [...new Set(data.components.map((c) => c.category))];

/** Tokens whose CSS name contains every word of the query. */
export function findTokens({ query = '', layer, limit = 40 } = {}) {
  const words = String(query).toLowerCase().replace(/^--/, '').split(/[^a-z0-9]+/).filter(Boolean);
  const all = data.tokens.filter((t) => (!layer || t.layer === layer) && words.every((w) => t.name.includes(w)));
  const exact = `--${words.join('-')}`;
  all.sort((a, b) => (b.name === exact) - (a.name === exact) || a.name.length - b.name.length || a.name.localeCompare(b.name));
  return { total: all.length, tokens: all.slice(0, limit) };
}
