// Every prop in the React props tables (docs/content) must exist in the types: npm run check:docs-props.
// Keeps Storybook, llms-full.txt and the MCP server from naming a prop that was renamed or removed.
import ts from 'typescript';
import { docs } from '../docs/content/index.mjs';

// Words in the first column that are not props.
const NOT_PROPS = {
  toast: ['props', 'except'],
  table: ['tr'],
  'bottom-navigation': ['other', 'props'],
  'command-menu': ['useCommandShortcut'],
  'tier-pricing-table': ['useTierPricing'],
};
const config = ts.getParsedCommandLineOfConfigFile('tsconfig.json', {}, { ...ts.sys, onUnRecoverableConfigFileDiagnostic(d) { throw new Error(String(d.messageText)); } });
const program = ts.createProgram(config.fileNames, config.options);
const checker = program.getTypeChecker();

const props = {};
for (const entry of ['src/index.ts', 'src/flags/index.ts', 'src/effects/index.ts']) {
  const file = program.getSourceFiles().find((f) => f.fileName.endsWith(entry) || f.fileName.endsWith(`${entry}x`));
  if (!file) throw new Error(`Entry not found: ${entry}`);
  for (const exported of checker.getExportsOfModule(checker.getSymbolAtLocation(file))) {
    const symbol = exported.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exported) : exported;
    if (!/^[A-Z]/.test(exported.name) || !symbol.valueDeclaration) continue;
    const param = checker.getTypeOfSymbolAtLocation(symbol, file).getCallSignatures()[0]?.parameters[0];
    if (!param) continue;
    const type = checker.getTypeOfSymbolAtLocation(param, file);
    props[exported.name] = (type.isUnion() ? type.types : [type]).flatMap((t) => checker.getPropertiesOfType(t)).map((p) => p.name);
  }
}

let errors = 0; let checked = 0;
for (const doc of docs) {
  const rows = doc.reactProps ?? [];
  const names = [...new Set(`${doc.react} ${rows.map((r) => r[0]).join(' ')}`.match(/\b[A-Z][A-Za-z]+\b/g) ?? [])].filter((n) => props[n]);
  if (!names.length) continue;
  const known = new Set([...names.flatMap((n) => props[n]), ...(NOT_PROPS[doc.id] ?? [])]);
  for (const [first] of rows) {
    const words = first.replace(/\([^)]*\)/g, '').replace(/labels\.\w+/g, '').match(/(?<![\w.-])[a-z][A-Za-z]+(?:-[a-z]+)?/g) ?? [];
    for (const word of words) { checked++; if (!known.has(word)) { errors++; console.error(`${doc.id}: "${word}" is not a prop of ${names.join(', ')}`); } }
  }
}
if (errors) { console.error(`\n${errors} documented props do not exist. Fix docs/content, then run npm run docs:build.`); process.exit(1); }
console.log(`${checked} documented props exist in the types.`);
