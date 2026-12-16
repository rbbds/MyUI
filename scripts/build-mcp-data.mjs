// Builds packages/mcp/data.json: everything the MCP server (@rbbds/mcp) serves, in one file.
// Sources, all generated from Figma or docs/content, so the server cannot drift from the docs:
// - docs/content            name, category, summary, React names per component
// - site/public/components  the Markdown page per component (npm run docs:build)
// - llms.txt                the rules for generated code, and the "Other names" list
// - dist/tokens.json        every token (node scripts/build-tokens-json.mjs)
// Run: npm run mcp:build
import { readFileSync, writeFileSync } from 'node:fs';
import { docs } from '../docs/content/index.mjs';

const version = JSON.parse(readFileSync('package.json', 'utf8')).version;
const llms = readFileSync('llms.txt', 'utf8');

// "Other names" in llms.txt: "- Segmented control, toggle button group: `ButtonGroup`"
const other = llms.split('## Other names')[1]?.split('\n## ')[0] ?? '';
const aliases = {};
for (const m of other.matchAll(/^- (.+?): `(\w+)`/gm)) aliases[m[2]] = m[1].split(',').map((s) => s.trim().toLowerCase());

const components = docs.map((d) => {
  const react = [...new Set(d.react.match(/\b[A-Z][A-Za-z]+\b/g) ?? [])];
  return {
    id: d.id,
    name: d.name,
    category: d.page,
    summary: d.summary,
    react,
    aliases: react.flatMap((r) => aliases[r] ?? []),
    use: d.use,
    related: d.related,
    markdown: readFileSync(`site/public/components/${d.id}.md`, 'utf8'),
  };
});
const unknown = Object.keys(aliases).filter((r) => !components.some((c) => c.react.includes(r)));
if (unknown.length) throw new Error(`llms.txt "Other names" points to a component that has no docs: ${unknown.join(', ')}`);

// Tokens: a flat list. value is as written (a reference or a raw value), resolved follows the references in the default mode (Iris, Light, desktop).
const json = JSON.parse(readFileSync('dist/tokens.json', 'utf8'));
const LAYERS = ['primitive', 'brand', 'semantic', 'component'];
const raw = {};
for (const layer of LAYERS) for (const [key, t] of Object.entries(json[layer])) raw[`${layer}.${key}`] = { layer, t };
const resolve = (v, depth = 0) => {
  const ref = typeof v === 'string' && v.match(/^\{([\w.-]+)\}$/);
  return ref && raw[ref[1]] && depth < 20 ? resolve(raw[ref[1]].t.$value, depth + 1) : v;
};
const css = (v) => (typeof v === 'string' ? v.replace(/\{[a-z]+\.([\w-]+)\}/g, 'var(--$1)') : v);
const tokens = Object.values(raw).map(({ layer, t }) => {
  const ext = t.$extensions?.['com.rbbds'] ?? {};
  const out = { name: ext.css, layer, type: t.$type, value: css(t.$value) };
  const resolved = resolve(t.$value);
  if (resolved !== t.$value) out.resolved = css(resolved);
  if (ext.modes) out.modes = Object.fromEntries(Object.entries(ext.modes).map(([m, v]) => [m, css(v)]));
  return out;
});

const data = { version, rules: llms, layers: json.$extensions['com.rbbds'].layers, components, tokens };
writeFileSync('packages/mcp/data.json', JSON.stringify(data));
console.log(`mcp data: ${components.length} components, ${tokens.length} tokens, ${Math.round(JSON.stringify(data).length / 1024)} kB`);
