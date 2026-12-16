// The MyUI MCP server: gives an AI tool the MyUI docs, rules and tokens. Read only, local, no network.
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { categories, data, findComponent, findTokens, searchComponents } from './data.js';

const text = (t) => ({ content: [{ type: 'text', text: t }] });
const line = (c) => `- ${c.name} (\`${c.react.join('`, `')}\`): ${c.summary}`;
const readOnly = { readOnlyHint: true, openWorldHint: false };

export function createServer() {
  const server = new McpServer(
    { name: 'myui', title: 'MyUI design system', version: data.version },
    {
      instructions:
        'MyUI (@rbbds/ui) is a React design system with design tokens. Before you write UI code in a project that uses MyUI: call get_rules once, find components with search_components or list_components, and read get_component before you use a component for the first time. Use get_tokens for colors, spacing and radius; never hard-code those values.',
    },
  );

  server.registerTool('get_rules', {
    title: 'MyUI rules',
    description: 'How to use MyUI in code: install, imports, the rules for generated code, the token layers and other names for components. Call this once before you write UI code with MyUI.',
    annotations: readOnly,
  }, async () => text(data.rules));

  server.registerTool('list_components', {
    title: 'List MyUI components',
    description: 'All MyUI components with their React names and a one-line summary, grouped by category. Optionally only one category.',
    inputSchema: { category: z.string().optional().describe(`One of: ${categories().join(', ')}`) },
    annotations: readOnly,
  }, async ({ category }) => {
    const cats = categories().filter((c) => !category || c.toLowerCase() === category.toLowerCase());
    if (!cats.length) return text(`No category "${category}". Categories: ${categories().join(', ')}.`);
    return text(cats.map((cat) => `## ${cat}\n\n${data.components.filter((c) => c.category === cat).map(line).join('\n')}`).join('\n\n'));
  });

  server.registerTool('search_components', {
    title: 'Search MyUI components',
    description: 'Find the MyUI component for a need or for a name from another library, for example "segmented control", "drawer", "settings list" or "upload". Returns the best matches with a summary.',
    inputSchema: { query: z.string().describe('What you look for, in a few words') },
    annotations: readOnly,
  }, async ({ query }) => {
    const found = searchComponents(query);
    if (!found.length) return text(`No MyUI component found for "${query}". Call list_components to see all components. If nothing fits, build it with MyUI tokens (get_tokens) and say that MyUI has no component for it.`);
    return text(`${found.map(line).join('\n')}\n\nCall get_component with a name for props, behaviour, accessibility and tokens.`);
  });

  server.registerTool('get_component', {
    title: 'MyUI component docs',
    description: 'The full docs of one MyUI component: the import, when to use it and when not, React props, behaviour, accessibility, tokens and related components. Read this before you use a component for the first time.',
    inputSchema: { name: z.string().describe('Component name, React name or id, for example "List", "ButtonGroup" or "date-picker"') },
    annotations: readOnly,
  }, async ({ name }) => {
    const c = findComponent(name);
    if (c) return text(c.markdown);
    const near = searchComponents(name, 5);
    return text(`No MyUI component named "${name}".${near.length ? ` Did you mean:\n${near.map(line).join('\n')}` : ' Call list_components to see all components.'}`);
  });

  server.registerTool('get_tokens', {
    title: 'MyUI design tokens',
    description: 'Find MyUI design tokens (CSS custom properties) by name, for example "surface", "spacing" or "list item". Returns the name to use in var(), the value, the resolved value in the default mode (Iris, Light, desktop) and the values in other modes. For your own layout use the semantic layer.',
    inputSchema: {
      query: z.string().optional().describe('Words in the token name, for example "color surface" or "--spacing-4"'),
      layer: z.enum(['primitive', 'brand', 'semantic', 'component']).optional().describe('semantic: for your own layout. brand: override for your own brand. component: used by the components. primitive: raw values, do not use directly.'),
      limit: z.number().int().min(1).max(200).optional().describe('Default 40'),
    },
    annotations: readOnly,
  }, async ({ query, layer, limit }) => {
    if (!query && !layer) return text(`Give a query or a layer. Layers:\n${Object.entries(data.layers).map(([k, v]) => `- ${k}: ${v}`).join('\n')}`);
    const { total, tokens } = findTokens({ query, layer, limit });
    if (!total) return text(`No token found for "${query ?? ''}"${layer ? ` in layer ${layer}` : ''}. Try fewer or other words, for example "surface", "foreground", "spacing", "radius".`);
    const rows = tokens.map((t) => {
      const modes = t.modes ? ` | ${Object.entries(t.modes).map(([m, v]) => `${m}: ${v}`).join(', ')}` : '';
      return `- \`${t.name}\` (${t.layer}, ${t.type}): ${t.value}${t.resolved ? ` = ${t.resolved}` : ''}${modes}`;
    });
    const more = total > tokens.length ? `\n\n${tokens.length} of ${total} shown. Add words to the query or raise limit.` : '';
    return text(`${rows.join('\n')}${more}\n\nUse a token as var(${tokens[0].name}).`);
  });

  return server;
}
