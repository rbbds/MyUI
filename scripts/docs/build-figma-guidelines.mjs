// Generates docs/figma-guidelines/*.md from docs/content: the guideline files of the Figma library.
// The Figma agent reads them on every prompt that uses the library, so they hold rules for designing, not code.
// Upload: Figma > Library > Manage guidelines, or the Figma MCP tool update_library_guidelines. Limit: 200 kB together.
import { writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { docs } from '../../docs/content/index.mjs';
import { foundations, groups } from '../../docs/content/figma-guidelines.mjs';

const OUT = 'docs/figma-guidelines';
const LIMIT = 180_000; // Figma allows 200 kB; keep room.
// Lines about code (ARIA, keyboard handling, props, tokens) do not help someone who designs a screen.
const CODE = /aria-|role=|<[a-z]|`|--[a-z]|\b(Enter|Escape|Esc|Tab|Space|Arrow|Home|End)\b|keyboard|screen reader|read out|announce|focus (moves|returns|trap|stays)|\bprops?\b|\bonc[a-z]+|href|React|callback|DOM|label(led)?by|tabindex|native (input|button|element)/i;
// Sentences for the maintainer of the library or about code: cut them out of a text, keep the rest.
const MAINTAINER = /base component|variants follow|is the opposite|\(_[A-Z]|Same base|tokens? are|\bIn (code|React)\b|<[a-z]/;
const clean = (text) => text.split(/(?<=[.!?])\s+(?=[A-Z])/).filter((s) => !MAINTAINER.test(s)).join(' ');
const cleanAll = (lines) => (lines ?? []).map(clean).filter(Boolean);
const design = (lines) => (lines ?? []).filter((l) => !CODE.test(l));
const list = (title, lines) => (lines.length ? `\n${title}\n${lines.map((l) => `- ${l}`).join('\n')}\n` : '');

const component = (d) => {
  const props = d.figmaProps.map(([name, values, note]) => `${name}: ${values}${note ? `. ${note}` : ''}`);
  return `## ${d.name}

${clean(d.summary)}
${list('Use for', cleanAll(d.use))}${list('Do not use for', cleanAll(d.avoid))}${list('Properties', props)}${list('States and behaviour', design(d.behaviour))}${list('Text and content', cleanAll(d.content))}${list('Do', cleanAll(d.do))}${list("Don't", cleanAll(d.dont))}${list('Accessibility', design(d.a11y))}${d.motion ? `\nOnly in code: ${d.motion.figma}\n` : ''}${d.related.length ? `\nRelated: ${d.related.join(', ')}\n` : ''}`;
};

const known = new Set(groups.flatMap((g) => g.pages));
const missing = [...new Set(docs.map((d) => d.page))].filter((p) => !known.has(p));
if (missing.length) throw new Error('figma-guidelines.mjs: no group for the page(s) ' + missing.join(', '));

const files = { 'myui-rules.md': foundations };
for (const g of groups) {
  const items = docs.filter((d) => g.pages.includes(d.page));
  files[g.file] = `# MyUI components: ${g.title}\n\nRules per component. Component names are the names in the Assets panel.\n\n${items.map(component).join('\n')}`;
}
// The index: how to choose. One line per component.
files['choosing-components.md'] = `# MyUI: which component to choose\n\nOne line per component. Details are in the components-*.md files.\n\n${groups.map((g) => `## ${g.title}\n\n${docs.filter((d) => g.pages.includes(d.page)).map((d) => `- ${d.name}: ${clean(d.summary)}`).join('\n')}`).join('\n\n')}\n`;

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
let total = 0;
for (const [name, text] of Object.entries(files)) {
  const body = text.replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
  total += Buffer.byteLength(body);
  writeFileSync(`${OUT}/${name}`, body);
}
if (total > LIMIT) throw new Error(`Figma guidelines are ${total} bytes, over the limit of ${LIMIT}. Shorten docs/content or drop a section.`);
console.log(`figma guidelines: ${Object.keys(files).length} files, ${Math.round(total / 1000)} kB (limit 200 kB)`);
