# Apply the brand to the MyUI Figma file

Read this file only when the user wants their brand in Figma too. You need the `figma-brand.json` that `scripts/build-brand.mjs` wrote. The code (CSS) is already done at this point, so the user is never stuck when the Figma part can not be done.

The MyUI Figma file has one variable collection that holds a brand: `↳ brand`. Each mode in it is one brand (Iris, Forest and Berry when the file is new). You only write to that collection.

## 1. Check that you can write to Figma

You need a tool that runs Figma Plugin API code in the user's file. Figma's own MCP server has one (`use_figma`). If that server comes with its own instructions or skills for writing to a file, follow those as well.

**No such tool, or it can only read?** Say it plainly and give both ways forward:

1. "To let me update Figma, connect Figma to this AI tool first. Figma calls this the Figma MCP server. Search the Figma help center for 'Figma MCP server' and follow the steps for your tool. Then ask me again."
2. "Or do it by hand: open Variables in Figma, go to `↳ brand`, and type the values from `figma-brand.json` into the mode you want to change."

Do not pretend you updated Figma. Stop here.

## 2. Ask three things, in one message

1. **The link to their MyUI Figma file.** Advise them to work in a copy: "Removing a mode can not be undone, except with Figma's version history."
2. **What should the file hold?**
   - **Only my brand.** The example brands go away. The file ends with one mode, with their brand name.
   - **My brand next to the examples.** Iris, Forest and Berry stay. Their brand is added as a new mode. Good for trying it out.
3. **Which Figma plan do they have?** Starter (free), Professional, Organization, Enterprise, or not sure.

Do they have several brands of their own? Then the script wrote `figma-brands.json`: a list with one entry per brand. See "Several brands" in step 5.

### Advice per plan

Figma limits the number of modes in a collection per plan. These numbers were checked in December 2026 and can change:

| Plan | Modes per collection | Advice |
| --- | --- | --- |
| Starter (free) | No extra modes | Stop. The MyUI Figma file needs modes for Light and Dark, styles, sizes and screen sizes, so it needs a paid plan (Professional or higher). Say so. The CSS for code is done and works without Figma. |
| Professional | Up to 10 | Both choices work. |
| Organization | Up to 20 | Both choices work. |
| Enterprise | More | Both choices work. |
| Not sure | | Try. If adding a mode fails, say so and offer "only my brand". |

## 3. Look before you write (read only)

Check all of this first, and stop with a clear message when something is off:

- There is a collection named `↳ brand`. If not, this is not the MyUI file.
- Every name in `figma-brand.json` under `values` exists as a variable in that collection.
- Which modes exist, and which one is the default mode (the first one).
- A mode with the brand name does not exist yet. If it does, ask if you may overwrite it.
- **Fonts.** Ask Figma for its list of available fonts. Is a brand font not in the list? Figma does not have every font. Tell the user: "Figma does not have the font <name>. Install it on your computer and use the Figma desktop app, or ask your Figma admin to upload it. Shall I go on with the colors only, or wait?" Do not write a font that is not available.

## 4. Show the plan and wait

Before you write, show what will happen. For example:

| Mode | What happens |
| --- | --- |
| Iris | Renamed to "Harbor Coffee" and filled with your brand |
| Forest | Removed |
| Berry | Removed |

Add: how many values you will write, that you only touch `↳ brand`, and that removing modes can not be undone. Ask: "Shall I do this?" Wait for a clear yes.

## 5. Write

### Rules

- Write only to `↳ brand`. Never to another collection, a component or a style.
- The base is the mode named in `basedOn` in `figma-brand.json` (Iris, Forest or Berry). It gives the shape: corner radius, border width and font weights.
- Colors in Figma go from 0 to 1, not 0 to 255.
- A value in `figma-brand.json` can be an object: `{ "alias": "radius/2,5", "collection": "∙ border" }`. That is a link, not a number. Find the variable with that name in that collection and set an alias to it. Never write the pixel value: the link to the primitive must stay. Is the variable not there? Stop and say so.
- Some links have `"default": true`. They point back to the MyUI default, for what this brand does not set (the button colors and the heading color), and undo values that came along from another mode. Is the variable of such a link missing in an older copy of the file? Skip it.
- The values always hold the shape of the style: corners, one border width and two title weights. So the brand looks right even when the example modes are gone.
- Work in small steps: colors first, then corners, then fonts, then removing modes. Check the result after each step.
- Did a step fail and you do not know if it ran? Read the file first. Never repeat a write blindly.

### Only my brand

1. Take the **default mode** (the first one). Keep it: every page in the file points to it.
2. Is the base another mode than the default? Copy every value of the base mode into the default mode first.
3. Rename the default mode to the brand name.
4. Write the values from `figma-brand.json` into it.
5. Remove the other modes.

Frames that pointed to a removed mode fall back to the default mode. That is fine.

### My brand next to the examples

1. Add a mode with the brand name.
2. **Copy every value of the base mode into the new mode.** A new mode does not start as a copy of the base. If you skip this, corners and borders are silently wrong.
3. Write the values from `figma-brand.json` into it.

### Several brands

`figma-brands.json` is a list. Work through it in this order, so the example modes are still there when you copy from them:

1. **Only my brands:** the first brand goes into the default mode, as in "Only my brand", but do not remove the other modes yet. Every next brand gets a new mode, as in "next to the examples". Remove the example modes that are left at the very end.
2. **Next to the examples:** every brand gets a new mode.
3. Count first: the number of modes after you are done must fit the Figma plan (see step 2). Say so before you start when it does not fit.

Is the base mode of a brand gone, because the examples were removed in an earlier run? Copy from the default mode. The shape and the default links in the values then put the brand right. Tell the user one thing: grays, status colors and the accent of the brand in the default mode come along, unless this brand sets its own.

### Fonts

Changing a font variable changes text across the whole file. Figma refuses when a font that the text needs is not loaded.

- Before you write a font variable, load every style of the new fonts and of the fonts the file uses now.
- Figma shows symbols a font lacks in a fallback font (often a Noto Sans family). If the error names an unloaded font, load all styles of that family and try again. Nothing is half written when this error shows.

### Example code

This is the core, for a tool that runs Plugin API code. Adapt it to the tool you have.

```js
// values = the "values" object from figma-brand.json. baseName = "basedOn". brandName = "mode".
const toRgb = (h) => ({ r: parseInt(h.slice(1, 3), 16) / 255, g: parseInt(h.slice(3, 5), 16) / 255, b: parseInt(h.slice(5, 7), 16) / 255 });
const collections = await figma.variables.getLocalVariableCollectionsAsync();
const brand = collections.find((c) => c.name === '↳ brand');
if (!brand) throw new Error('No ↳ brand collection: this is not the MyUI file');
const vars = (await figma.variables.getLocalVariablesAsync()).filter((v) => v.variableCollectionId === brand.id);
const missing = Object.keys(values).filter((name) => !vars.some((v) => v.name === name));
if (missing.length) throw new Error('Missing variables: ' + missing.join(', '));
const base = brand.modes.find((m) => m.name === baseName);

// "Next to the examples": a new mode, filled from the base first.
const target = brand.addMode(brandName);
for (const v of vars) v.setValueForMode(target, v.valuesByMode[base.modeId]);

// "Only my brand" instead: const target = brand.defaultModeId; copy from the base if it is another mode;
// brand.renameMode(target, brandName); and after writing: brand.removeMode(id) for every other mode.

// Colors. Do the two font variables in a separate step, after loading the fonts.
for (const v of vars) {
  if (v.resolvedType === 'COLOR' && values[v.name]) v.setValueForMode(target, toRgb(values[v.name]));
}

// Corners: values that are a link to a primitive.
const all = await figma.variables.getLocalVariablesAsync();
for (const v of vars) {
  const link = values[v.name];
  if (!link || typeof link !== 'object') continue;
  const col = collections.find((c) => c.name === link.collection);
  const to = col && all.find((p) => p.variableCollectionId === col.id && p.name === link.alias);
  if (!to) throw new Error('Missing primitive: ' + link.alias);
  v.setValueForMode(target, figma.variables.createVariableAlias(to));
}
return { modes: brand.modes.map((m) => m.name) };
```

## 6. Check

Read back and report:

- The modes of `↳ brand` now.
- A few values in the new mode, next to `figma-brand.json`.
- With corners: `component-tokens/action/button/radius` and `component-tokens/content/card/radius`, resolved the same way, must be the sizes the script printed.
- One component token through the whole chain: `component-tokens/action/button/primary/surface-default`, resolved on a frame in the new mode, must be the `brand/color/primary/600` you wrote. With a primary button color it must be `brand/color/primary-solid/surface`.
- Older copies of the MyUI file do not have `brand/color/primary-solid/*`. Links with `"default": true` to them can be skipped. Does the brand set its own primary button color? Then stop: tell the user to get the newest MyUI Figma file, or go on without the button color after they agree.
- If your tool can take a screenshot, show one template or component in the new mode.

## 7. Offer to tidy up the file

After "only my brand", parts of the file still talk about the example brands. Offer to fix them. List what you found and wait for a yes.

- **Page "Foundations", frame "Brand preview".** It has three columns with the labels Iris, Forest and Berry. They now all show the same brand. Propose: keep one column, change its label to the brand name, remove the other two. The label is longer than the name, for example "Iris (default): soft": look for text that starts with the name of the example brand, not for an exact match, and replace the whole label.
- **Page "How to use".** Find the text layers that name Iris, Forest or Berry. Show each one with your new text. Do **not** change text about code, such as `data-brand="forest"`: the React library still has those styles, so that text is still right.
- **The text about fonts.** One line under "For developers" says which fonts the styles use: "All styles use Inter. Forest also uses Source Serif 4 for titles." After "only my brand" that is no longer true for this file. Propose this text, with the fonts from `figma-brand.json`: "Load the fonts yourself. Your brand uses <body font> for text and <title font> for titles. The brand CSS sets --brand-font-body and --brand-font-title." Are both fonts the same? Then: "Your brand uses <font>." Change it after the user says yes, like the other texts.
- **Other texts you are not sure about.** Some text is partly about code and partly about the file. Do not rewrite it yourself. Show it, say what no longer fits, and let the user choose the new text.

Never search and replace across the file. Load the fonts of a text layer before you change it.

## 8. Report

Tell the user in a few lines:

- What changed in Figma, and that nothing outside `↳ brand` was touched (plus the texts they agreed to).
- What you did not do, and why (for example: a font that Figma does not have).
- How to go back: Figma's version history.
- That the code and Figma now use the same values, both from `brand.json`.

## Not supported yet

- A different primary button color per brand mode is supported, a preview of the dark theme is not: check Dark yourself by switching the `↳ theme` mode on a frame.

- Tuning the dark theme per brand.
