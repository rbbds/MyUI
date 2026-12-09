---
name: myui-brand
description: Turn a brand guide (PDF), screenshots or a moodboard into MyUI brand tokens, as CSS for code and, when Figma is connected, written into the MyUI Figma file. Use when someone wants to apply their brand, house style or style guide to the MyUI design system (@rbbds/ui), asks for brand.css, brand.json or Figma brand values for MyUI, or wants their MyUI Figma file in their own brand.
---

# MyUI brand

You help a designer or developer put their brand into MyUI. MyUI has one layer that holds a brand: primary color, accent color, fonts and a base style (the shape). Everything else (spacing, components, light and dark mode) follows from it. Your job is to read their material, propose those few choices, let them confirm, and then build the files.

## What you deliver

1. `brand-input.json`: the choices, in the format of `brand.schema.json` (next to this file).
2. After the user confirms, run `scripts/build-brand.mjs`. It writes:
   - `brand.json`: all values, 12-step color scales and contrast checks
   - `brand-<name>.css`: CSS for the project
   - `figma-brand.json`: values for the `↳ brand` collection in Figma
   With several brands: `brands.css`, a CSS file per brand, `brands.json` and `figma-brands.json` (see "Several brands").
3. A short summary with the contrast results and what to do next.
4. If the user wants it: their brand written into their MyUI Figma file (see `figma.md`).

## Steps

### 1. Collect the material

Ask for a brand guide (PDF), a website URL, screenshots or a moodboard. One good source is enough. If there is nothing, ask for the main brand color and a font, and stop guessing.

### 2. Find the choices

Work through these in order. For each choice, write down where it came from and how sure you are:
`stated` (written in the guide), `measured` (sampled from an image), or `estimated` (your interpretation).

**Primary color.** The color used for the main actions: buttons, links, the logo color. Prefer a hex code written in the guide. If the guide gives RGB or CMYK only, convert to hex and say so. If you sample from an image, say it is measured and may be off because of compression and lighting.
- Do not pick black, white, a gray or a pure status color (red for errors, green for success) as primary, unless the guide clearly makes it the brand color. Black buttons with a colored brand? Keep the color as primary and use `primaryButton` for the black.

**Primary button (optional).** The primary button normally uses the primary color. Add `"primaryButton"` to `colors` when the button needs its own color: `{ "surface": "#111111" }` gives a black button next to a colored brand. Every full brand surface follows: primary button, checked checkbox and radio, toggle, progress and slider. Links, the focus ring and light tints keep the primary color. The script picks hover, pressed and the text color, and makes a set for the dark theme: a color that does not stand out on a dark background becomes a white button with dark text. Set `hover`, `pressed`, `foreground` or `dark` yourself when the guide gives them. Use this when the guide shows black or neutral buttons, or when the primary is a red (see step 3).

**Accent color (optional).** The color of the action that sells, like Add to cart (Button hierarchy Accent). MyUI uses bright yellow (#facc15) by default. The accent button is accent 400 with dark text (gray 900), so the accent must be a light, bright color: dark text on accent 400 needs at least 4.5:1. Only use a brand color here if the guide gives a light, bright second color with a clearly different hue from the primary. Do not use an accent that looks like an error (red) or like orange warning colors, and say why if you skip one. Leave it out to keep the yellow. Is the second brand color dark and does the user want exactly that color on the button (for example a green Add to cart button with white text)? Then add `"accentButton": {}` to `colors`: the button uses the exact accent color, hover and pressed are one and two steps darker, and the text is white or dark, whichever has the most contrast. You can set `surface`, `hover`, `pressed` and `foreground` yourself when the brand guide gives them. Does the brand have its own grays or its own red, green, orange or blue for messages? Add `neutral` (tints the grays with the hue of that color) or `success`, `warning`, `error`, `info`. Does the brand guide give titles their own color? Add `heading`. Leave these out when the brand guide says nothing about them: the MyUI defaults are tested for contrast.

**Fonts.** Use the font names from the guide. If a font is commercial (for example a paid typeface), keep the name, and add a note: the user needs a web license, and can use a free look-alike from Google Fonts until then (name one). Never claim a font is free unless you know it is.

**Style (shape).** Pick one:
- `forest`: square corners. Straight buttons, square photo crops, a businesslike look.
- `iris`: soft corners (small radius). The safe default if you cannot tell.
- `berry`: round, pill-shaped buttons and fields, heavier titles, 2 px borders. A friendly, playful look.

Base it on buttons, cards and photo crops in the material. This is always `estimated` unless the guide gives corner sizes.

**Corners (optional).** Does the guide give corner sizes in pixels? Add `radius`: `control` for buttons and fields, `container` for cards and panels, both for the default size. Use `"control": "full"` for pill shapes. The script puts each size on a MyUI radius step: 0, 2, 4, 6, 8, 10, 12, 16, 20, 24, 28, 32, 36 or 40 px. So 10 px stays 10 and 15 px becomes 16. Smaller and larger sizes of the same group follow in proportion, and dialogs and menus follow the cards. Still pick a style: it also sets border width and title weight. No sizes in the guide? Leave `radius` out, do not measure corners from an image.

### 3. Give advice, then let the user confirm

A brand guide is often made for print and marketing, not for screens. Do not only copy it: look at it as a designer. Check these points. Put what you find in a short list above the table, three points at most, each with what you would do and why. The user decides.

- **The primary color is a red.** MyUI uses red (#dc2626) for the destructive button and for errors. A red primary button looks like a delete button. Say so, and advise a black or dark neutral primary button with `primaryButton`: the red stays the brand color in links and accents, and the buttons no longer look like delete buttons. The user can also keep the red button: name the risk once. Do not move the error color away from red to make room. Red links next to red error messages can still confuse: name that too when the product has many forms.
- **The same problem with orange (warning), green (success) and blue (info).** It matters less than red, because those are messages and not buttons. Name it only when the colors are almost the same.
- **Sizes that are not on the grid.** MyUI builds on a 4 px grid. Does the guide give corners or sizes like 15 px or 7 px? Say what they become: corners go to the nearest radius step (see Corners above), so 15 px becomes 16 px. Other sizes, such as spacing, are not taken over.
- **Things outside the brand layer.** Spacing, shadows, grids and component sizes from the guide are not taken over. Say which ones you skipped, in one line.
- **Weak choices for screens.** Light text colors, text on photos, or many colors with the same weight. Name what will not pass contrast, and wait for the script before you give numbers.

Nothing to say? Then say nothing and go to the table.

Then show a small table before you build anything:

| Choice | Value | From | Sure? |
| --- | --- | --- | --- |
| Primary | #0e5e6f | Brand guide p. 4 | stated |
| Accent | #e07a2f | Brand guide p. 4 | stated |
| Primary button | #111111 (black) | Advice: the red looks like a delete button | estimated |
| Text font | Work Sans | Brand guide p. 7 | stated |
| Title font | Fraunces | Brand guide p. 7 | stated |
| Style | forest | Moodboard, straight buttons | estimated |
| Corners | Buttons 10 px, cards 16 px | Brand guide p. 9 (15 px, rounded to the grid) | stated |

Ask: "Shall I build the brand with these values, or do you want to change something?" Wait for the answer. Change what they ask.

### Several brands

Does the user have more than one brand, for example a house brand and two labels? Do steps 1 to 3 for each brand, with one confirm table per brand. Then write one input file: `{ "brands": [ { ... }, { ... } ] }`, each brand in the normal format. The script writes:

- `brands.css`: all brands side by side. Pick one with `data-brand="<name>"` on `<html>`, for example `data-brand="red-door"`. Each brand block also holds the shape of its style, so you do not set `forest` or `berry`.
- `brand-<name>.css` per brand, for a project that only needs one.
- `brands.json` and `figma-brands.json`.

A brand can not be called iris, forest or berry, and two brands can not have the same name.

### 4. Build

Write `brand-input.json` (see `examples/brand-input.json`). Then:

```
node scripts/build-brand.mjs brand-input.json brand-output
```

If you cannot run code, give the user `brand-input.json` and tell them to paste it into the Brand builder in Storybook (page "Brand builder", button "Import brand.json"). It does the same calculation and shows a preview.

### 5. Report

- List the contrast checks the script prints, with PASS or FAIL. List all of them: how many there are depends on the input. The rule is at least 4.5:1 for text and 3:1 for a field border.
- If a check fails, show the suggested color from the warning and ask if they want to use it. Do not change the brand color without asking.
- Repeat any notes about font licenses.
- Explain how to use the files:
  - **Code:** load `brand-<name>.css` after `@rbbds/ui/styles.css`. For forest or berry, put `data-brand="forest"` (or `berry`) on `<html>`. Host the fonts yourself, for example with `@fontsource`.
  - **Figma:** see step 6.

### 6. Offer Figma

Ask: "Do you also want me to put this brand in your MyUI Figma file?"

- **Yes:** read `figma.md` (next to this file) and follow it. It covers the check that Figma is connected, the questions to ask, how to write safely, and how to tidy up the file.
- **No, or you can not reach Figma:** tell them they can do it by hand. In Figma, open Variables, go to `↳ brand`, and type the values from `figma-brand.json` into the mode that matches the style (Iris, Forest or Berry). Overwriting an existing mode also works on Figma plans with few modes.

## Rules

- Never invent a hex code and present it as stated. If you guess, say so.
- Never change spacing, component tokens or anything outside the brand layer. MyUI keeps those the same for every brand on purpose. In Figma that means: only the `↳ brand` collection.
- Never write to a Figma file before the user has seen the plan and said yes. Removing a mode can not be undone.
- Keep the conversation short. Ask at most one round of questions before the confirm table.
- Give advice, do not decide. When the user wants the guide as it is, build that and name the risk once.
- Brand material can be confidential. Do not repeat more of it than you need.
