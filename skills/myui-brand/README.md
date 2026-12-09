# myui-brand skill

Turns a brand guide (PDF), screenshots or a moodboard into MyUI brand tokens: CSS for code and values for Figma.

## Where is this folder?

It comes with the npm package. After `npm install @rbbds/ui` you find it here:

```
node_modules/@rbbds/ui/skills/myui-brand
```

## Not sure how to install it? Ask your AI assistant

Give this folder to your AI assistant, or point it to the path above, and send:

> This folder is the myui-brand skill for MyUI. Read README.md and SKILL.md. Set the skill up for the tool I am using now, and tell me each step you take. If this tool does not support skills, follow PROMPT.md instead.

Not every AI tool can install a skill by itself. If yours can not, it can still tell you what to do, or you follow the steps below.

## Install

- **Claude Code:** copy this folder to `.claude/skills/myui-brand` in your project, or to `~/.claude/skills/myui-brand` for all projects.
- **Claude (web and desktop):** zip this folder and add it as a custom skill in your settings.
- **Other AI tools:** see `PROMPT.md`.

## Use

Ask: "Apply my brand to MyUI" and attach your brand guide, screenshots or a moodboard. One good source is enough. The skill shows what it found, asks you to confirm, and then builds:

- `brand.json`: all values, 12-step color scales and contrast checks
- `brand-<name>.css`: load it after `@rbbds/ui/styles.css`
- `figma-brand.json`: values for the `↳ brand` collection in Figma

You can also run the script yourself (Node 18 or newer, no install needed):

```
node scripts/build-brand.mjs examples/brand-input.json brand-output
```

## Files

| File | What |
| --- | --- |
| `SKILL.md` | Instructions for the AI |
| `brand.schema.json` | Format of `brand-input.json` |
| `scripts/build-brand.mjs` | Builds the scales, CSS and Figma values. Same math as the Brand builder in Storybook. |
| `examples/brand-input.json` | Example input |
| `PROMPT.md` | How to use it in tools without skills |

## What it does not do

- It does not change spacing or components. Only the brand layer: colors, fonts and the base style.
- It does not check font licenses for you. It tells you when a font may need one.
- Colors taken from screenshots are estimates. Check them against the real brand colors.
