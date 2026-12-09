// Runs the myui-brand examples through build-brand.mjs. Fails (exit 1) when an example is not valid, a contrast
// check fails, or the accent button tokens show up where they should not (or are missing where they should be).
//   npm run check:brand
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { buildBrand } from '../skills/myui-brand/scripts/build-brand.mjs';

const dir = 'skills/myui-brand/examples';
const tokens = readFileSync('src/styles/tokens.css', 'utf8');
const problems = [];
for (const file of readdirSync(dir).filter((f) => f.endsWith('.json')).sort()) {
  const input = JSON.parse(readFileSync(join(dir, file), 'utf8'));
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
if (problems.length) { console.error(`\n${problems.length} problem(s):\n  ${problems.join('\n  ')}`); process.exit(1); }
