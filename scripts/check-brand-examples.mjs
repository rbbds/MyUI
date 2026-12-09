// Runs the myui-brand examples through build-brand.mjs. Fails (exit 1) when an example is not valid, a contrast
// check fails, or the accent button tokens show up where they should not (or are missing where they should be).
//   npm run check:brand
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { buildBrand, buildBrands, STYLE_SHAPE } from '../skills/myui-brand/scripts/build-brand.mjs';

const dir = 'skills/myui-brand/examples';
const tokens = readFileSync('src/styles/tokens.css', 'utf8');
const problems = [];
for (const file of readdirSync(dir).filter((f) => f.endsWith('.json')).sort()) {
  const input = JSON.parse(readFileSync(join(dir, file), 'utf8'));
  if (Array.isArray(input.brands)) {
    const m = buildBrands(input.brands);
    if (m.errors) { problems.push(`${file}: ${m.errors.join(' ')}`); continue; }
    for (const r of m.results) for (const c of r.brand.checks) if (!c.pass) problems.push(`${file}, ${r.brand.name}: ${c.label} is ${c.ratio}:1`);
    for (const name of m.css.match(/--brand-[a-z0-9-]+(?=:)/g) || []) if (!tokens.includes(`${name}:`)) problems.push(`${file}: ${name} is not a MyUI token`);
    for (const ref of m.css.match(/var\(--[a-z0-9-]+\)/g) || []) if (!tokens.includes(`${ref.slice(4, -1)}:`)) problems.push(`${file}: ${ref} points to a token that does not exist`);
    const blocks = (m.css.match(/:root\[data-brand="[a-z0-9-]+"\]/g) || []).length;
    if (blocks !== input.brands.length) problems.push(`${file}: ${blocks} brand blocks for ${input.brands.length} brands`);
    console.log(`${file}: ${input.brands.length} brands side by side (${m.results.map((r) => r.slug).join(', ')})`);
    continue;
  }
  const r = buildBrand(input);
  if (r.errors) { problems.push(`${file}: ${r.errors.join(' ')}`); continue; }
  for (const c of r.brand.checks) if (!c.pass) problems.push(`${file}: ${c.label} is ${c.ratio}:1`);
  const hasTokens = r.css.includes('--brand-color-accent-solid-');
  const wants = Boolean(input.colors.accentButton);
  if (hasTokens !== wants) problems.push(`${file}: accent button tokens ${hasTokens ? 'written without' : 'missing with'} colors.accentButton`);
  const solid = (r.css.match(/--brand-color-primary-solid-/g) || []).length;
  if (solid !== (input.colors.primaryButton ? 8 : 0)) problems.push(`${file}: ${solid} primary button tokens, expected ${input.colors.primaryButton ? 8 : 0}`);
  for (const name of r.css.match(/--brand-[a-z0-9-]+(?=:)/g) || []) if (!tokens.includes(`${name}:`)) problems.push(`${file}: ${name} is not a MyUI token`);
  const corners = r.css.match(/--brand-radius-[a-z-]+: var\(--radius-[0-9a-z-]+\);/g) || [];
  if (Boolean(input.radius) !== corners.length > 0) problems.push(`${file}: corner tokens ${corners.length ? 'written without' : 'missing with'} radius`);
  for (const line of corners) { const step = line.match(/var\((--radius-[0-9a-z-]+)\)/)[1]; if (!tokens.includes(`${step}:`)) problems.push(`${file}: ${step} is not a MyUI primitive`); }
  console.log(`${file}: ${r.brand.checks.length} checks${corners.length ? `, ${corners.length} corner tokens` : ''}${solid ? `, primary button ${r.brand.primary.button.surface}` : ''}${wants ? `, accent button ${r.brand.accent.button.surface} with ${r.brand.accent.button.foreground} text` : ''}`);
}
// The shape of each style in build-brand.mjs must match tokens.css: Iris is the :root block, Forest and Berry only list what differs.
const blockOf = (sel) => { const i = tokens.indexOf(sel); return i < 0 ? '' : tokens.slice(i, tokens.indexOf('\n}', i)); };
const irisBlock = blockOf(':root{');
for (const [style, shape] of Object.entries(STYLE_SHAPE)) {
  const own = style === 'iris' ? '' : blockOf(`:root[data-brand="${style}"]{`);
  for (const [k, v] of Object.entries(shape)) {
    const name = `--brand-${k.replace(/\//g, '-')}:`;
    const from = (block) => { const i = block.indexOf(`\n${name}`); return i < 0 ? null : block.slice(i + name.length + 1, block.indexOf(';', i)); };
    const real = from(own) ?? from(irisBlock);
    if (real !== v.css) problems.push(`STYLE_SHAPE.${style} ${k}: build-brand.mjs has ${v.css}, tokens.css has ${real}`);
  }
}
console.log('Shape of Iris, Forest and Berry matches tokens.css');
if (problems.length) { console.error(`\n${problems.length} problem(s):\n  ${problems.join('\n  ')}`); process.exit(1); }
