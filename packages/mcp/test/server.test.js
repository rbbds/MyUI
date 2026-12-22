// Talks to the server the way an AI tool does: a real MCP client over stdio.
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

const client = new Client({ name: 'test', version: '0.0.0' });
const call = async (name, args = {}) => { const r = await client.callTool({ name, arguments: args }); assert.ok(!r.isError, JSON.stringify(r.content)); return r.content[0].text; };

before(() => client.connect(new StdioClientTransport({ command: process.execPath, args: [fileURLToPath(new URL('../src/cli.js', import.meta.url))] })));
after(() => client.close());

test('the server says what it is and lists five read-only tools', async () => {
  assert.equal(client.getServerVersion().name, 'myui');
  assert.match(client.getInstructions(), /get_rules/);
  const { tools } = await client.listTools();
  assert.deepEqual(tools.map((t) => t.name).sort(), ['get_component', 'get_rules', 'get_tokens', 'list_components', 'search_components']);
  for (const t of tools) assert.equal(t.annotations.readOnlyHint, true, t.name);
});

test('get_rules returns llms.txt', async () => {
  const t = await call('get_rules');
  assert.match(t, /Rules for generated code/);
  assert.match(t, /npm install @rbbds\/ui/);
  assert.match(t, /MIGRATION-2\.0\.md/);
});

test('list_components groups by category and can filter', async () => {
  const all = await call('list_components');
  assert.match(all, /## Buttons/);
  assert.match(all, /- List \(`List`, `ListItem`\)/);
  const one = await call('list_components', { category: 'data display' });
  assert.match(one, /## Data display/);
  assert.doesNotMatch(one, /## Buttons/);
  assert.match(await call('list_components', { category: 'nope' }), /No category "nope"/);
});

test('search_components finds a component by another name', async () => {
  for (const [q, name] of [['segmented control', 'Button group'], ['drawer', 'Slideout'], ['switch', 'Toggle'], ['snackbar', 'Toast'], ['settings list', 'List'], ['dialog', 'Modal']]) {
    const first = (await call('search_components', { query: q })).split('\n')[0];
    assert.ok(first.startsWith(`- ${name} (`), `${q} -> ${first}`);
  }
  assert.match(await call('search_components', { query: 'zzzz qqqq' }), /No MyUI component found/);
});

test('get_component accepts a name, a React name, an id or another name', async () => {
  for (const n of ['List', 'ListItem', 'list', 'settings list']) assert.match(await call('get_component', { name: n }), /^# List\n/);
  const bg = await call('get_component', { name: 'ButtonGroup' });
  assert.match(bg, /import \{ ButtonGroup \} from '@rbbds\/ui'/);
  assert.match(bg, /## React props/);
  assert.match(await call('get_component', { name: 'Combobox' }), /@rbbds\/ui\/flags/);
  assert.match(await call('get_component', { name: 'datepickr' }), /No MyUI component named "datepickr"/);
});

test('get_tokens finds tokens with values, resolved values and modes', async () => {
  const exact = await call('get_tokens', { query: '--color-surface-primary' });
  assert.ok(exact.startsWith('- `--color-surface-primary` (semantic, color): '), exact.slice(0, 120));
  assert.match(exact.split('\n')[0], /= #ffffff/);
  assert.match(exact.split('\n')[0], /theme:dark: /);
  const list = await call('get_tokens', { query: 'list item', layer: 'component' });
  assert.match(list, /`--list-item-padding-vertical`/);
  assert.match(await call('get_tokens', { layer: 'brand', limit: 5 }), /5 of \d+ shown/);
  assert.match(await call('get_tokens'), /Give a query or a layer/);
  assert.match(await call('get_tokens', { query: 'doesnotexist' }), /No token found/);
});

test('wrong arguments give an error, not a crash', async () => {
  const r = await client.callTool({ name: 'get_component', arguments: {} });
  assert.equal(r.isError, true);
  assert.match(await call('get_rules'), /MyUI/);
});
