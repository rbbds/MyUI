# @rbbds/mcp

MCP server for [MyUI](https://www.myui.nl) (`@rbbds/ui`). It gives your AI coding tool the MyUI component docs, the rules for generated code and the design tokens, so it uses the components instead of writing its own buttons, colors and spacing.

It runs on your own computer, only reads its own data and makes no network calls. Free and MIT, like MyUI.

## Set up

Claude Code:

```bash
claude mcp add myui -- npx -y @rbbds/mcp
```

Cursor, VS Code, Windsurf and other tools with an MCP config file:

```json
{
  "mcpServers": {
    "myui": { "command": "npx", "args": ["-y", "@rbbds/mcp"] }
  }
}
```

Check the docs of your tool for where this file lives. You need Node.js 18 or newer.

## Tools

| Tool | What it does |
| --- | --- |
| `get_rules` | How to use MyUI in code: install, imports, rules, updating from 1.x, token layers, other names for components. |
| `list_components` | All components with their React names and a summary, per category. |
| `search_components` | Finds the component for a need or a name from another library ("segmented control", "drawer"). |
| `get_component` | The full docs of one component: import, when to use it, props, behaviour, accessibility, tokens. |
| `get_tokens` | Finds design tokens by name, with their value, resolved value and values per mode. |

## Versions

`@rbbds/mcp` has the same version number as `@rbbds/ui`. The docs and tokens in it belong to that version. To pin one: `npx -y @rbbds/mcp@1.15.0`.

The data is built from the same source as the MyUI docs in Storybook and Figma (`docs/content` in the [MyUI repository](https://github.com/rbbds/MyUI)).
