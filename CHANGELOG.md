# Changelog

## 2.0.0 (23 December 2026)

Removes the old names that were deprecated in 1.x. The look, the tokens and the Figma components stay the same. `MIGRATION-2.0.md` in the package lists every old and new name.

### Breaking
- **SearchInput, PasswordInput and Slider:** `onChange` gets the native change event, like Input. It used to get the value. Use `onValueChange` for the value. The clear button and Escape in SearchInput only call `onValueChange`.
- **`onChange` with a value is removed.** Use `onValueChange` on ButtonGroup, Tabs, Combobox, CountrySelect, Calendar, DatePicker, DateRangePicker, VerificationCode, QuantityStepper, RangeSlider, VariantPicker, FilterGroup and AddressFields. The arguments stay the same.
- **The single text props are removed.** Use `labels` for `closeLabel`, `clearLabel`, `hintLabels`, `statusLabels`, `trendLabels`, `pageStatus`, `menuTitle` and the others: 53 props in total, all in `MIGRATION-2.0.md`. On Tag (`remove`) and DocumentItem (`download`) the label is a function, not a text.
- **Other old names are removed.** `action` is `actions` on Card, CartSummary, ChecklistItem, DescriptionList, DescriptionItem, DocumentList, Banner, MegaMenuFeatured and SidebarUser. `type` is `variant` on Tabs and VariantPicker. `navLabel` is `label` on Header and Sidebar. Card `elevated` is `elevation="lg"`, Accordion `defaultOpen` is `defaultValue`, SearchInput `showLabel` is `hideLabel={false}`. `icon` on the links of Header is removed: it was not shown. The hook `useDismiss` is removed.

### Changed
- **Flag:** the size `xl` stays. It was announced as deprecated in the changelog.

### Added
- **`MIGRATION-2.0.md`** in the npm package: every old and new name, and a prompt for an AI assistant.
- **Update from 1.x to 2.0** in the guide Versioning, in `llms.txt` and in `get_rules` of the MCP server, so AI tools with old knowledge find the new names.
- **Check for the docs** (`npm run check:docs-props`, in CI): every prop in the docs must exist in the types.

### Fixed
- **Docs:** the props tables of 9 components still named single text props that are now in `labels`.
- **Docs in Figma:** all 102 Docs frames and the guides on the How to use page have the same text as Storybook again. Step list, Media tile, Price breakdown and Action bar now have a Docs frame too.
- **Price breakdown docs:** an outdated note about the Action bar is gone.
- **Quantity stepper:** your own `onBlur` and `onKeyDown` run next to the built-in ones. Before, they replaced them and a typed number was not used.

## 1.21.0 (20 December 2026)

Patterns and docs. No new props, tokens, components or variants.

### Added
- **Pattern: payment methods.** Checkout options shows payment methods with extra costs: the cost and a logo in `aside`, a short explanation in `meta`, and a longer explanation as a link in the content of the chosen option. No new props: Selection card already has these slots. Logos are your own content. Figma: Example / Payment methods. Story: Checkout options / Payment methods with extra costs.
- **Pattern: nested checkboxes.** A parent checkbox with indented children: checked, indeterminate or unchecked, with the state in your page. No new component. Figma: frame Nested checkboxes in the Checkbox example. Story: Checkbox / Nested checkboxes.
- **Docs: dark section.** Getting started explains how to make one dark section on a light page with `data-theme="dark"` on the container. Story: Button / On a dark section.
- **Docs: Table cell content.** The Table docs say that a cell is free content in React (a Rating, a Progress bar, a Status indicator).
- **Guide Building components: Keep it simple.** Six questions to ask before you add a prop, a Figma property or a variant.

### Fixed
- Figma, Selection card: the title had a fixed width of 84px and wrapped when it was longer. It now hugs its text.
- Figma, Table cell: the Checkbox property works again in Loading and in the Hover variants.
- Figma, Rating: removed the properties Show rating star 3, 4 and 5. They were always on and did nothing: Stars sets the number of stars.
- **Footer on a tablet.** Between about 800 and 1000px the logo sat next to the columns while the columns did not fit: three columns broke into two plus one. The logo and tagline now stay above the columns until all columns fit on one row beside them. In the footer without columns, one link no longer drops to a second line around 768px: the copyright line moves below the links instead. No new props or tokens.

## 1.20.0 (20 December 2026)

### Added
- **Product card for B2B.** New optional props: `description` (a line under the title, like a delivery time), `pricePrefix`, `priceSuffix`, `vat` and `priceDecimals` (passed to Price: "From €2.45 per piece excl. VAT"). Two or more Badges in `badge` now stack. New token `--product-card-badge-gap`. Figma: Description with Show description, a second badge (Show second badge), and an example. Story: Product card / B2B.
- **Card and Feature item: `align="center"`.** Centers the text and actions, for category and image cards and for a row of features under a centered section header. Feature item only centers with `layout="vertical"`. Figma: variant property Align (Left, Center) on Card (24 variants) and Feature item (Center only for Vertical). Stories: Card / Centered, Feature item / Centered.
- **Badge styles.** New prop `variant`: `subtle` (default, as before), `outline` (border in the text color, no fill) and `solid` (full fill, for labels on a photo). Solid warning and success use dark text (new theme tokens `--color-foreground-on-warning` and `--color-foreground-on-success`), because white is below 4.5:1 on those fills; every solid pair is 4.5:1 or more in Iris, Forest and Berry, Light and Dark. New tokens `--badge-outline-surface`, `--badge-{color}-outline-border`, `--badge-{color}-solid-surface`, `--badge-{color}-solid-foreground`. Figma: variant property Style (Subtle, Outline, Solid), 54 variants. Stories: Badge / Styles, On a photo.
- **Filter group: color filter.** An option can have `swatch` (a CSS color). When options have a swatch, the group shows color swatches with the name below instead of the checkbox list: native checkboxes, so several colors can be chosen, in a fieldset named by the title, with the same swatch, ring and focus as Variant picker. Disabled colors stay visible and fade. Groups without swatches render exactly as before. New token `--filter-swatches-gap`. The docs describe the mobile pattern: filters in a Slideout below 900px. Figma: Filter group Type Color (Open, Closed). Story: Filter group / Color filter.
- **Cart item for a configured product.** New optional props: `status` (StockIndicator or Badge under the title), `meta` (one line, like a delivery date), `children` (the specs), `actions` (like Edit, also when `readOnly`) and `priceNote` (like the price per piece). Below 480px the details collapse behind a Details button (`detailsCollapsible`, default true; label `labels.details`, Dutch in `nl-NL`). Without these props the row renders exactly as before. New token `--cart-item-price-gap`. Figma: slots Status, Details and Extra actions, texts Meta and Price note, each with a Show boolean (off by default), and an example of a configured product. Story: Cart item / Configured product.
- **Figma: when to choose a variant.** 750 of the 770 variants in 80 component sets have a description in Figma (Selected variant) that says when to choose that option: Hierarchy, Size, Color, Type, Layout, Breakpoint and the field states Error, Success and Read-only. Interaction states such as Hover and Focus get no text. Source: `docs/content/figma-variants.mjs`; `npm run docs:figma-variants` writes the script for Figma. Every component set also links to its Storybook docs page (Link to documentation).
- **Text and TextLink.** `Text` gives loose text one of the MyUI text styles: `variant` has the same names as Style in the new Figma component Text (`display`, `h1`–`h5`, `paragraph-regular` … `caption-semibold`, `code`), and `as` sets the element, so an `h2` can look like H4. Headings get the heading color, captions the secondary color; `color`, `align` and `truncate` change that. `TextLink` is a link in or next to text: underlined, uses the LinkProvider, a 2px outline on keyboard focus, `size` (`inherit` by default, `paragraph`, `small`) and `external` (new tab, arrow, "(opens in a new tab)" for screen readers; Dutch in `nl-NL`). No disabled state. New tokens: `--color-foreground-link`, `--color-foreground-link-hover` (both follow brand for now), `--text-foreground-*`, `--text-link-*`; utility class `.rb-text-link-sm`. The docs page Text says when to use each style (Display, H1–H5, Paragraph, Small, Caption, Link, Code). Figma: component Text (20 styles, one text property), text style Body/Link/Small, the link color in the color picker (base-tokens › color › foreground › link), and the steps for a link in a sentence on the link styles, the color, the component and an Example frame.
- **Form fields: success, read-only and label left.** Every field built on Field (Input, Select, Textarea, Combobox, Multi-select, Date picker, Date range picker, Password input, Copy input, Verification code) has two new props. `success` shows a message after a check the user cannot see (a discount code, a VAT number). It replaces the hint, has `role="status"` so screen readers announce it, and `error` wins. Fields without `success` render exactly as before. Input also shows a check icon. `orientation="horizontal"` puts the label to the left, 200px wide, on the same text line as the value; when the form is narrower than 600px, the label goes back on top (container query). `readOnly` on Input and Textarea now has its own style: no border, fill or shadow, the padding stays so values line up with editable fields, and the required mark is hidden. New tokens: `--input-border-success`, `--input-foreground-success`, `--input-success-icon-size`, `--input-surface-readonly`, `--input-border-readonly`, `--field-horizontal-label-width`, `--field-horizontal-gap`. Figma: states Success (Input, Select, Textarea, Multi-select) and Read-only (Input, Textarea), and Orientation on the base of each field. Stories: Input / WithSuccess, CheckOnServer, ReadOnly, Horizontal; Select / SelectSuccess; Textarea / TextareaReadOnly.

### Changed
- **Button link** uses the new link colors (`--color-foreground-link`, `--color-foreground-link-hover`). Same values as before, so nothing looks different.

### Fixed
- Test: the Text focus test waits for the page before it presses Tab, so it no longer fails now and then in CI.

## 1.19.0 (19 December 2026)

### Added
- **Hero and CTA section**: new prop `background`, a decorative layer behind the content (an image, a gradient or a `ShaderBackground`).
- **Shader effects**: new entry `@rbbds/ui/effects` with `ShaderBackground` (presets `mesh` and `grain`) and `ShaderImage` (preset `ripple`). WebGL2, no dependencies, about 3.7 kB gzipped, and not part of the main entry. Colors come from the new tokens `--shader-color-1` to `-4` (follow brand and theme; text and links stay at 4.5:1). Always with a fallback: a still gradient without WebGL2 or with `data-motion="none"`, one still frame with reduced motion. Paused off screen and on a hidden tab. Storybook: Effects / Shaders. The guide Motion and effects has a section Shader effects.
- **Guides**: For designers has a section Design with the Figma agent, and Build with AI a section In Figma. Main step: check MyUI in the agent's Libraries menu; turning the library on in Assets is not enough.
- **Figma guidelines**: new section "Page parts: always these components" in `myui-rules.md`, after a first test where the Figma agent built a sidebar, breadcrumb, gallery, rating and footer from loose frames.
- **Figma library guidelines**: `npm run docs:build` now also writes `docs/figma-guidelines/*.md` (8 files, 128 kB): the rules the Figma agent reads when it designs with the MyUI library. `myui-rules.md` (hand-written in `docs/content/figma-guidelines.mjs`), `choosing-components.md` and one file per group of components, generated from the component docs without the lines about code. Upload them in Figma with Library > Manage guidelines. CI fails when they are out of date. Sentences for the maintainer of the library (about base components or code) are cut from the summaries.

### Changed
- **Figma component descriptions**: 43 were still in Dutch and Pagination had none. All are now in English; page parts (Sidebar, Page header, Settings section, Table, Product card, Rating and more) start with when to use them.

## 1.18.0 (19 December 2026)

### Added
- **Docs: Motion and effects per component** for the 23 components where something moves or has an effect prop: effect props, what moves, what stays with less motion and what Figma shows. Text in `docs/content/motion.mjs`, shown in Storybook, `llms.txt` pages and (on the next payload run) the Figma Docs frames.
- **Hover effects** on Card (with `href`) and Product card: `hoverEffect="shadow | lift | none"` (default `shadow`: one elevation level up) and `mediaHover="none | zoom | dim"` (default `none`). New tokens `--motion-scale-media`, `--media-hover-dim` and `--focus-ring-elevated-sm|md|lg`. Figma: Card axis State (Default, Hover, Focus). Lift, zoom and dim only exist in code; the guide Motion and effects has a section Hover and focus.
- **Elevation**: `elevation="none | sm | md | lg"` on Card (default `sm`, as before). New tokens `--elevation-sm|md|lg`: a shadow plus a light layer under the content (`--effect-elevation-overlay-*`), transparent in Light and 5, 8 and 10% white in Dark, so a lifted surface stays visible on a dark page. Figma: Card axis Elevation (Sm, Md, Lg, None), overlay tokens in `↳ theme` and `↳ mapped`, primitive `alpha/white-8`. The guide Motion and effects explains the levels.
- **Motion tokens** (`src/styles/motion.css`, part of `tokens.css` and `tokens.json`): `--motion-duration-fast|base|moderate|slow`, the same four as `--motion-duration-move-*` for anything that moves, grows or turns, `--motion-easing-standard|enter|exit` and `--motion-distance-sm|md`. Kept in code: Figma cannot bind a duration or an easing.
- **`data-motion="full | reduced | none"`** on the root or on a part of the page. `reduced` stops movement and keeps the short transitions of color, border, shadow and opacity; `none` stops everything. The system setting "reduce motion" still wins.
- **`useReducedMotion()` and `getMotionPreference(element)`**: follow the system setting and `data-motion`. Carousel and Product gallery use them for smooth scrolling.
- **Guide Motion and effects** (Getting started) and a **Motion** button in the Storybook toolbar.
- **Variant picker**: `hideLabel` hides the label visually when a heading right above already names the group, for example the title of a step. The group keeps its name for screen readers and an `aside` stays visible. Figma: `Show label` on the base.

### Changed
- **Clickable Card** now reacts to hover: one elevation level up and the title is underlined (before: no hover feedback). Focus shows the same surface and underline as hover, plus the focus ring, on Card and Product card (before: only the ring).
- **Reduce motion** from the system now also sets `--motion-distance-*` to 0 and `--motion-scale-media` to 1, so nothing moves or grows.
- **Card**: the Figma axis Type (Default, Elevated) is now Elevation (Sm, Md, Lg, None). Existing instances keep their look. `elevated` still works as `elevation="lg"` and is deprecated (removed in 2.0.0).
- **In Dark, lifted surfaces are lighter**: Card (all levels except none), Product card on hover and the featured Pricing card. Light is unchanged.
- **Transitions use the motion tokens** instead of fixed values (24 declarations in 20 files). Same look: 0.12s is fast, 0.15s is base. Chevrons, the progress bar and the slideout went from 0.2s to 0.22s (moderate). The token lint now rejects a fixed duration or easing outside a loop.
- **Template Product configurator** (template code, not in the package): the colour step no longer shows its title twice, and several warnings on one file are one message with one set of actions ("Check your file"). Figma: the Next button in the template is Secondary, like in code.

### Fixed
- **Storybook docs**: the Figma link at the top of every component page had too little contrast (3.48:1, faded by opacity). Now 4.5:1 or more.

## 1.17.0 (17 December 2026)

### Added
- **Price breakdown** (E-commerce): `PriceBreakdown`. What a configured product costs and what the price is made of: lines with a detail, price per piece, the total and the other VAT amount. A `status` says how sure the price is: `indicative` (with the assumptions in `detail`), `calculating` (the last amounts stay in place, greyed, and the region is aria-busy), `final`, or `unavailable` (no amounts, with `actions` such as "Request a quote"). The result is read out once. 23 tokens `--price-breakdown-*`, the same look as Cart summary. Stories: Statuses, Recalculate, Dutch. Browser test `tests/browser/price-breakdown.spec.ts`; contrast pairs. Figma: page Price breakdown with Price breakdown (4 statuses) and `_Price breakdown line`.
- `llms.txt`: other names for Price breakdown (price summary, cost breakdown, quote summary).
- **Action bar** (E-commerce): `ActionBar`. A bar fixed at the bottom of a small screen with a label, an optional hint, the amount and the main action. `status`: `ready`, `incomplete`, `calculating` (amount greyed, aria-busy) or `unavailable` (no amount). Hidden from 900px (`smallScreensOnly`) and while the on-screen keyboard is open; keeps its own height free at the end of the page and stays above the home indicator. The docs describe the agreed behaviour: the action stays enabled while choices are open and opens the missing step on click; a click while calculating waits for the price with the Button busy. 14 tokens `--action-bar-*`. Token lint allows z-index 10 for a fixed bar. Stories: Statuses, In a configurator, Dutch. Browser test `tests/browser/action-bar.spec.ts`; contrast pairs. Figma: page Action bar with 5 statuses, including Processing.
- `llms.txt`: other names for Action bar (sticky bottom bar, checkout bar).
- **State model for the Product configurator template** (`src/templates/configurator/model.ts`, template code, not in the package): one serializable state object (values per step, open steps, checks with their outcome, suggestions, price) that only changes through `reduce` with an event. The events are also what you log and what an assistant sends. Rules: navigation is free; a change that makes a later choice invalid sets that step to review and keeps the value; a warning guides and does not block, and continuing is recorded; a suggestion is never applied by itself; the price is indicative while it assumes values and a result for older choices is ignored; the action opens the missing step. `serialize` and `parse` put the choices in a query string, without files and notes. 17 unit tests (`npm run test:unit`, Node test runner, also in CI). New dev dependency `@types/node`.
- **Template Product configurator** (Storybook: Templates / Product configurator; code in `src/templates/configurator`, not in the package): a product page built from Step list, Variant picker, Selection card, Tier pricing table, Quantity stepper, Media tile, Alert, Price breakdown and Action bar, driven by the state model. Mock data for three products (many steps, few steps, no print) and two step orders (logo last and logo first), a mock price service and a mock file check. Stories for first visit, everything chosen, warning at logo, choice became invalid, price unavailable, edit existing, locked fields, mobile, logo first and choices kept in the URL. The main action is never disabled: with a step missing it opens that step and says why, and a click while the price is running waits for the result.
- **Guide Product configurator** (Getting started): the parts, the files, the state object, the events and how to connect your own product data, price service and file check. Guides can have `codeOnly: true`, which keeps them off the Figma page How to use.

### Changed
- **Project instructions** (`docs/PROJECT.md`): commits use the GitHub noreply address as author, so the private email address is no longer in new commits. No change to the packages.

## 1.16.0 (17 December 2026)

### Added
- **Step list** (Content): `StepList` and `StepListItem`, a list of collapsible steps with a status per step (`todo`, `current`, `complete`, `warning`, `error`, `review`, `loading`, `disabled`, `locked`). The header shows a number or status icon, the title, the chosen value (`summary`), a `message` and an optional `aside` such as a price effect; the panel has free content and a `footer`. All steps are in the page from the start, also when closed. Open steps are controlled with `value` and `onValueChange` (one open by default, `allowMultiple` for more). Choosing something inside a step never moves the page: when a step opens and one above it closes, the opened header stays where it was, and focus moves to that header when a button inside a step opened it. A change of status is announced to screen readers; status texts come from `labels` and the nl-NL locale. 47 tokens `--step-list-*`. Stories: Default, Statuses, Status change, Allow multiple, Dutch. Browser test `tests/browser/step-list.spec.ts`; contrast pairs for the header texts and indicators. Figma: page Step list with Step list item (19 variants) and Step list; the names match the code.
- `llms.txt`: other names for Step list (configurator steps, collapsible steps, vertical wizard).
- **Media tile** (Content): `MediaTile`, `MediaTileUpload` and `MediaTileGroup`. A file to choose from a set, for example a logo uploaded before: a preview, the file name (the name of a native radio or checkbox that covers the tile), `meta`, a remove button outside the label, and a status line with an icon and text: `uploading` (with `progress`), `checking`, `approved`, `warning`, `unknown`, `error`. Uploading and error cannot be chosen. `MediaTileUpload` is a real file input with drag and drop. `MediaTileGroup` is a fieldset with a grid that fills the width. 35 tokens `--media-tile-*`; a chosen tile stays white with a brand border, so the status colors keep 4.5:1. Stories: Default, Statuses, Multiple, Dutch. Browser test `tests/browser/media-tile.spec.ts`; contrast pairs. Figma: page Media tile with Media tile (15 variants), Media tile upload and Media tile group.
- `llms.txt`: other names for Media tile (image picker, file picker, logo picker, upload tile).
- **Variant picker**: `showNames` shows the name below each color swatch. An option can have a `reason` (for example "Sold out"): below the swatch with names, otherwise grouped in one line below the options ("XS and XXL: sold out"), and always in the name read out by screen readers. Figma: axis Names, new `_Swatch option`, line Reasons. 4 tokens `--variant-foreground-name`, `--variant-foreground-reason`, `--variant-named-gap`, `--variant-named-options-gap`.
- **File upload item**: statuses `warning` and `unknown`, and `statusText`: one line with an icon under the file with the result of a check. Also with `complete` (for example "Ready to print"), where it replaces the progress bar. The result is read out. Figma: states Warning and Unknown, status line in the base. 5 tokens `--file-upload-status-*`.

### Fixed
- **Variant picker**: the group had no name for screen readers, because the legend is not the first child of the fieldset (it sits in a row with the aside). The fieldset is now named by the legend with `aria-labelledby`.
- **Radio**: a radio in a group where nothing is chosen yet looked checked (filled with the brand color). A browser treats such a radio as `:indeterminate`, and the style for an indeterminate checkbox applied to it too. That style now only applies to checkboxes. Browser test `tests/browser/radio.spec.ts`.

## 1.15.0 (16 December 2026)

### Added
- **MCP server `@rbbds/mcp`** (new package, `packages/mcp`): gives an AI tool the MyUI docs, rules and tokens as tools. `npx -y @rbbds/mcp`, or in Claude Code `claude mcp add myui -- npx -y @rbbds/mcp`. Tools: `get_rules`, `list_components`, `search_components` (also finds a component by a name from another library), `get_component` and `get_tokens`. Local and read only, no network. The data is built from `docs/content`, `llms.txt` and `tokens.json` (`npm run mcp:build`), and the package has the same version as `@rbbds/ui`. Tested with a real MCP client over stdio (`npm run mcp:test`, also in CI). `publish.yml` publishes it with every release; the first version is published by hand (`packages/mcp/PUBLISHING.md`).
- Guide Build with AI: step 3, Connect the MCP server. `llms.txt`: more other names (loader, loading placeholder, dropdown, tab bar).
- **Guide: Build with AI** (Storybook under Getting started, Figma page How to use): what an AI tool can read (`llms.txt`, the component pages, `llms-full.txt`, `tokens.json`), a rules file `AGENTS.md` to copy into your project, prompts that work, tools that build a whole app, your own brand with the `myui-brand` skill, and how to check the result.
- **Docs for AI tools.** `llms-full.txt` (in the package and on myui.nl) holds `llms.txt` plus every component page in one file. myui.nl also has one Markdown page per component (`https://www.myui.nl/components/<name>.md`, for example `list.md`) and an `llms.txt` with a list of them. All generated from `docs/content` by `scripts/docs/build-llms.mjs`, as part of `npm run docs:build`; CI fails when they are out of date. Each page has the import line, checked to compile (`CountrySelect` from `@rbbds/ui/flags`, `CloseButton` marked internal).
- **Template Settings**: page header, a List as sub navigation (General, Profile, Privacy, Email), Notifications with a Toggle per row (List with `control`) and Appearance with a Button group for the theme. Below 900px the sections menu shows chevrons and no selected section (each section opens its own page); the story docs name Accordion and Select or Tabs as other patterns. Figma: section Settings template with Desktop, Mobile and Sidebar.
- **Templates with a Sidebar**: Account and Settings have a Storybook control **Navigation**: Header (website) or Sidebar (the app shell after log in, the same as Dashboard). Dashboard, Account and Settings now share one app shell in the stories. Figma: `Template / Account (Sidebar)` and `Template / Settings (Sidebar)`, built on the Dashboard shell.
- **List** (Data display): `List` and `ListItem`, a list of rows in a card or `plain`. A row has `leading` (icon, Avatar, FeaturedIcon), a `title`, an optional `description`, `trailing` content (text, Badge) and an optional chevron. With `href` the whole row is a link (chevron by default), with `onClick` a button (`selected` gives `aria-pressed`, on a link `aria-current="page"`). `control` takes a Toggle or Checkbox and names it with the row title and description. Stories: Navigation, People, With controls, Selectable, Plain. Browser test `tests/browser/list.spec.ts`; contrast pairs for the list texts.
- Tokens: `--list-*` and `--list-item-*` (25).
- List item: when the trailing content does not fit next to the text, it moves below the text (the text keeps at least half the row).
- Figma: page List with `List` (Style Card and Plain, Items slot), `List item` (State Default, Hover, Focus, Selected, Disabled; slots Leading and Trailing; Show description, chevron and divider), bases and an Example in Light and Dark.
- **Docs: other names.** `llms.txt` has a list of names people and AI tools search for, with the MyUI component to use (segmented control is `ButtonGroup`, switch is `Toggle`, drawer is `Slideout`, and more). The Button group docs (Storybook and Figma) and its Figma description say it is also called a segmented control or toggle button group, so a search in Figma Assets finds it too.
- **Figma file is free**: the guides For designers and For developers explain how to get MyUI from Figma Community, how to move to a new version (your copy does not update by itself; add your own brand mode first), and how to share feedback. Third-party licenses now starts with the MIT notice for MyUI itself, which covers the Figma file and the React library.
- **Product site: the Figma file is free.** Two pricing cards (Figma file and React library, both € 0 and MIT). The Figma button goes to Figma Community; until the link is set in `LINKS.figma` it shows Coming soon. Under the cards: share your story (GitHub Discussions, Testimonials) or sponsor the work. FAQ: new questions on how to get and update the Figma file and how to share feedback; the questions about paying, solo and team, and buying are gone. README: the Figma file is MIT too.
- **Testimonials form**: `.github/DISCUSSION_TEMPLATE/testimonials.yml` for the GitHub Discussions category Testimonials, with a permission checkbox for myui.nl.
- **Product site: Third-party licenses page** (`/licenses/`): the same text as the guide, built with Hero, TableCard and Table. The footer links to it next to the MIT license.
- **Docs: Third-party licenses**: a new guide under Getting started (Storybook) and a frame on the Figma page How to use. It lists the icons, flags and fonts MyUI uses, with their copyright lines and license texts (Lucide ISC, Feather MIT, country-flag-icons MIT, Inter, Source Serif 4 and Roboto Mono under the SIL Open Font License 1.1).
- **Product site**: a thank-you after the first copy of an install command or code example. A toast (the library Toast in a ToastRegion) asks to sponsor the work on GitHub. Once per visitor, about a second after the copy, so "Copied" is read first. It is not a dialog: focus stays where it was, and it closes with the close button or Escape. It does not disappear by itself, because it holds a link.
- **Sponsor button**: `.github/FUNDING.yml` adds the Sponsor button to the repository (GitHub Sponsors, account `rbbds`). The product site has a line under the pricing, a link in the footer and a question in the FAQ. The README has a section "Support MyUI".

### Changed
- Product site: the Figma card links to MyUI on Figma Community (figma.com/community/file/1714300465603833154) and shows Available now.
- Product site: all copy now says the Figma file is free too: hero badge, the € 0 stat (for Figma and React), the reasons, the first feature, the final call to action, the bug question in the FAQ, the meta description and the README.
- Docs: the Figma links in Storybook ("Open in Figma") and the docs point to the new MyUI Design System file in Robert's own Figma team (`mqQHUP1ghhd5oKnewIxuDk`). Page and node IDs are the same.
- CI and publishing: `actions/checkout` and `actions/setup-node` to v5 and `actions/upload-artifact` to v6. These run on Node 24, so the warning about Node 20 is gone. No change to the package.
- Build: one file per component in `dist/` (Vite `preserveModules`) in place of one large `index.js`. A bundler now only takes the components an app imports. Measured with esbuild (minified, gzip, without CSS): Button alone 20.0 KB before, 2.4 KB now; Field, Input, Select and Checkbox 4.9 KB; Modal 2.8 KB; DatePicker 8.2 KB. Importing everything stays about the same (48.6 KB). The package exports and import paths do not change. Every file still starts with `'use client'`. Tested in a Next.js 16 App Router build: server-rendered, no hydration errors.

### Fixed
- Docs: a URL in a guide is no longer shown half as code (`build-guides.mjs` only marks file names, not the end of a link). Guide code blocks can set their language (`lang`).
- **Token export** (`scripts/figma-export-tokens.js`): the script made a different `tokens.css` than the one in the repo. Three real errors are fixed: the category `marketing` was missing (a new export would have renamed `--hero-*`, `--pricing-card-*`, `--testimonial-*` and the other marketing tokens to `--marketing-*`), opacity came out as `16px` instead of `0.16`, and the mono font came out as Roboto Mono with a sans-serif fallback instead of the system monospace stack. `tokens.css` is now a fresh export from Figma. Besides the order, 14 lines are written differently with the same value (for example `40px` for `var(--sizing-10)`, `--base-spacing-2` for `--spacing-2`). No visual change.
- Table: a checkbox in a header cell made the header row 44px in place of 40px. The checkbox now sits in the line of the label (`vertical-align: top` and a negative `margin-block` from `--text-body-description-medium-line-height` and `--selection-control-size`), so the header stays as high with or without a select-all checkbox. Its 24px click area does not change. New browser test `tests/browser/table.spec.ts`.
- Figma Table: the header cell with a checkbox was 44px, so in the checkbox column every row sat 4px lower than in the other columns. The checkbox in `_Table header cell (base)` now sits in a `Control slot` of 16px (`typography/line-height/xs`), and the Checkbox property shows or hides that slot. The `Sort=Descending` header cells were 44px too: their sort icon was 20px (`icon/size`); it is now 16px (`table/sort-icon-size`). All 121 header cells are 40px.
- Docs: the Next.js example for `LinkProvider` (README, For developers guide, llms.txt). Passing `NextLink` from a server layout fails the build with "Functions cannot be passed directly to Client Components". The example now puts the `LinkProvider` in a file of your own that starts with `'use client'`.

## 1.14.0 (12 December 2026)

### Added
- **MultiSelect** (Form inputs): choose more than one option from a list with search. Chosen options show as tags in the field, each with a remove button, and the field grows to more lines. The list stays open after a choice; Enter or a click adds or removes an option, Backspace in an empty search removes the last tag. A live region announces the result count and "… added." or "… removed.". `name` gives one hidden input per value, and `required` needs at least one choice. Options are the same as Combobox (`icon`, `group`, `keywords`, `disabled`). New labels `multiSelect` and texts `multiSelect.placeholder` and `multiSelect.emptyText`, also in nl-NL.
- Tokens: `--multi-select-tag-gap` and `--multi-select-row-gap`.
- Figma: page Multi-select with State Placeholder, Filled, Focus, Open, Error and Disabled, a base with Show tag 1 to 3 (exposed Tag instances), an Example and a Docs frame.
- Figma binding scan of 11 December 2026: 130 pages, 71,809 layers, 1,475 component tokens, none without a binding.

## 1.13.0 (11 December 2026)

### Added
- **Marketing components**, in Figma and React, so a marketing page such as myui.nl can be built from the library alone:
  - `Hero`: the first section of a page, centered or split (text next to an image from 900 px). The media height is a responsive token (`--hero-media-height`, 560 px wide, 240 px on a phone).
  - `FeatureItem` with `FeatureGrid`: an icon or a step number, a title and a short text, plain or as a card, vertical or horizontal. `ordered` makes the grid an `ol` for steps.
  - `PricingCard` with `PricingGrid`: badge, name, price, a list with checks and a button that lines up at the bottom. Featured gets a brand border and a shadow.
  - `Testimonial` with `TestimonialGrid`: a quote as a card or large, with avatar, name, role (`jobTitle`) and optional stars. Use only real quotes, with permission.
  - `Stat` with `StatGroup`: key numbers as a description list.
  - `IconList` and `IconListItem`: a list with a check (or another icon), an optional bold lead and optional lines between items.
  - `CtaSection`: a call to action at the end of a page; `tone="dark"` sets the Dark theme on the section.
- **CodeBlock** (Utilities): code with a label and a copy button. The code area is a named region with a tab stop; after copying, a screen reader hears that the code was copied. New labels `codeBlock` (also in nl-NL).
- **SkipLink** (Utilities): "Skip to main content", hidden until it gets keyboard focus. New label `skipLink` (also in nl-NL).
- **Templates**: Marketing, built only from library components (header, skip link, hero, section headers, feature cards, pricing, testimonials as clear placeholders, FAQ, dark CTA and footer), in Figma and Storybook.
- Tokens: component tokens for all of the above, a monospace font (`--brand-font-mono`, `--font-font-family-mono`) and the text style Body/Code (`--text-body-code-*`). In Figma the mono font is Roboto Mono.
- `npm run check:contrast` checks the new pairs (text 4.5:1, icons and values 3:1).
- **Templates**: Log in, Sign up, Forgot password (with the "Check your email" state after sending) and Not found (404), in Figma and in Storybook. The auth pages have no header or footer and use a new layout token for their width: `--layout-screen-size-container-size-auth-container-max-width` (400 px). In Storybook, Forgot password moves focus to the new title after sending, and the alert is announced.
- **Chart**: three new types. `area`: one line with a light fill down to the axis, for a total over time. `stacked-column`: the parts of a total per category, series 1 at the bottom; the y-axis runs to the highest total and the table for screen readers gets a total column (new label `total`, also in nl-NL). `pie`: a donut without a hole; use at most 5 parts.
- **MetricCard**: `sparkline`, a small line of recent values below the change. It is a picture only (hidden from screen readers) in `color/chart/series-1`, with a contrast of at least 3:1 on the card.
- Figma: Chart types Area, Stacked column and Pie, each with its own base. Metric card has a `Show sparkline` property (off by default).
- Tokens: `--chart-area-opacity`, `--chart-column-width` and four `--metric-card-sparkline-*` component tokens.
- `npm run check:contrast` also checks the sparkline (3:1 on the card).
- **Product gallery**: you can swipe the main image on touch and trackpad. The images sit in a row with CSS scroll snap; the counter and the current thumbnail follow. Buttons, thumbnails and arrow keys work as before, and the list still loops around. Screen readers still get one image at a time. Images after the first load lazily. Because the main image now scrolls, it is a tab stop named "Main image" (new label `stage`, also in nl-NL); arrow keys, Home and End change the image there.
- **Product site**: the code blocks have a copy button: "Your code" in Try it and the three steps. The steps have no visible label, so their button sits in the top right corner of the code and is named after the step ("Copy code: Install").
- **Product site**: a 404 page (`site/404.html`) with the same header and footer as the home page. Vercel shows it for any address that does not exist. Links in its header and footer lead to the sections of the home page.

### Changed
- **CodeBlock**: without a `label`, the copy button now sits in the top right corner of the code instead of on a row of its own. The code keeps room for it on the right. Two new tokens: `--code-block-copy-offset` (8 px) and `--code-block-padding-copy` (48 px). New story: No label.
- Figma: Code block is a component set with the variant `Show label` (True, False) instead of the boolean. False has the copy button in the corner. The copy button now has its real size (Button icon sm, 36 px), as in React.
- Figma binding scan of 11 December 2026: 129 pages, 71,201 layers, 1,473 component tokens, none without a binding.
- **SectionHeader**: new props `eyebrow` (a small line above the title), `align` (`'left' | 'center'`) and `size` (`'md' | 'lg'`, lg uses the h1 style). Figma: Section header has the properties Align and Size (16 variants) and an Eyebrow, with a separate base for Center.
- **Carousel**: the title is now a `SectionHeader`, with the previous and next buttons as its actions. Same look and the same tokens (`--carousel-title-foreground`, `--carousel-header-gap`). On a very narrow carousel the buttons now move below a long title instead of squeezing it. The class `rb-carousel__title` is gone; use `.rb-carousel .rb-section-header__title` if you styled it.
- **Product gallery**: the stage holds a scroll row, `.rb-gallery__track`, with all images. If you styled `.rb-gallery__stage > img`, use `.rb-gallery__track > img`.
- **Footer**: the content now stays within the website container (`--footer-max-width`, 1200 px on a wide screen) and is centered. The background and the top line still run over the full width. The padding moved to an inner element, `.rb-footer__inner`. If you set `padding` on `.rb-footer` yourself, set `--footer-padding-horizontal` and `--footer-padding-vertical` instead.
- Figma: the four Footer bases have a Container layer with the padding and a max width bound to the new variable `footer/max-width`.
- `docs/PROJECT.md` lists the text layers that keep no text style on purpose.
- The product site drops its own corner rule for the step code: the component does it now.
- **Product site**: myui.nl is now built from MyUI components: SkipLink, SectionHeader (Center, lg, with eyebrow) above every section, Hero (Split), StatGroup, IconList, FeatureGrid with Feature item cards (Why MyUI, the three steps and the brand skill flow), CodeBlock, PricingGrid with PricingCard, CtaSection (Dark), and Hero on the 404 page. The page looks the same as before: screenshots of every section, in Light and Dark, in Iris, Forest and Berry and from phone to desktop, match the previous version down to the pixel, apart from sub-pixel edges of letters.
- The effects stay site code: the spotlight on the cards, the glow and grid behind the hero and the CTA, the tilt of the example screen, the numbers that count up, the rise and reveal animations and the hover lift. Wrappers around the components pass the pointer position on.
- `site.css` gives the components the larger marketing look of the site (heading sizes, leads, gaps) through component tokens and a few overrides, and drops the rules it no longer needs.
- The product site drops its own footer padding rule and only sets the side padding token.

### Fixed
- **CI**: the a11y job (and sometimes build) failed before any test ran, because `playwright install --with-deps` stopped on a 403 from a Microsoft package source on the GitHub runner. The workflow now removes that source, which MyUI does not need, and tries the install up to three times.
- **Chart**: in a donut the white gap lines between the segments were in the wrong place (a CSS `transform-origin` moved them a second time). They now sit on the edges of the segments.
- **Product site**: pausing the moving list of components made the whole list and the pause button disappear. The scroll reveal set a class that React removed as soon as the list changed its own class. It now uses the attribute `data-revealed`. The same fix covers the two videos when you turn your phone.

## 1.12.0 (10 December 2026)

### Added
- **Chart**: numbers as a picture, in five types: `line`, `bar`, `stacked-bar`, `donut` and `progress`. Plain HTML, CSS and SVG, so no chart library. Every chart has a required `summary`: screen readers get that text and a table with the same numbers, and the picture is hidden for them. `description` and `source` are the visible lines above and below. Six series colors and a remainder color come from the brand (two tones of primary, two of accent, two neutral), with their own values in Dark. Each has a contrast of at least 3:1 with the page in Iris, Forest and Berry.
- Figma: page Chart under Data display, with the set Chart (Type) and `_Chart legend item`. New variables `color/chart/series-1` to `series-6` and `color/chart/remainder` in the theme collection.
- Tokens: 7 `--color-chart-*` aliases and 30 `--chart-*` component tokens.
- `npm run check:contrast` also checks the chart colors (3:1 on the page).
- **SectionHeader**: title, optional description and optional actions above a block on a page. `divider` adds a line below, `headingLevel` sets the level of the title, `titleId` lets the block below point to the title with `aria-labelledby`. Page header stays for the top of the page.
- **Footer**: closes every page. With `columns` you get the large footer (logo, tagline, groups of links, a bottom bar with `copyright` and `legalLinks`). Without columns you get one row with `links`. It is a `<footer>` with a nav named "Footer" and a nav named "Legal"; the link of the current page gets `aria-current`. Links use the LinkProvider. Texts in `labels` (`DEFAULT_FOOTER_LABELS`) and in the nl-NL locale.
- Figma: pages Section header and Footer under Navigation, with the variables `breakpoint/section-header` and `breakpoint/footer`.
- Tokens: 7 `--section-header-*` and 20 `--footer-*` component tokens.
- `npm run check:contrast` also checks the footer texts (4.5:1).
- **Carousel**: a row of slides that scrolls sideways, for a row of products or articles. Every child is a slide. With a `title` the previous and next buttons sit in the header, without one they sit below the slides (`controls`). `indicator` shows dots, a counter or nothing; with more than 6 pages the dots become a counter. `slideWidth` sets the width of a slide (`'100%'` for one at a time). It uses CSS scroll snap, so touch and trackpad work natively, and it has no new dependency. It never plays by itself. Keyboard: the row is a tab stop, arrow keys move one page, Home and End go to the first and last page. The buttons are `aria-disabled` at the start and the end and keep the focus. A screen reader hears the new page after a change. Without overflow there are no buttons and no dots. Texts in `labels` (`DEFAULT_CAROUSEL_LABELS`) and in the nl-NL locale.
- Figma: page Carousel under Content, with the set Carousel (Controls, Breakpoint, Indicator, Position), `_Carousel dot` and a Slides slot. New variable `breakpoint/carousel`.
- Tokens: 14 new `--carousel-*` component tokens and the alias `--sizing-2`.
- `npm run check:contrast` also checks the carousel dots (3:1 on the page).
- **myui-brand skill: several brands in one run.** Give `{ "brands": [ ... ] }` and the script writes `brands.css` with all brands side by side: pick one with `data-brand="<name>"` on `<html>`. Each brand block also holds the shape of its style (corners, border width, title weight), so a brand based on Forest or Berry needs no second attribute. You also get one CSS file per brand, `brands.json` and `figma-brands.json`. The skill writes each brand into its own mode in Figma, in an order that keeps the example modes until they are no longer needed. New example `brands-input.json`.
- **myui-brand skill**: the Figma values now always hold the shape of the style and links back to the MyUI default for the button and heading colors. A brand then looks right in a file where the example modes are gone, and values of another brand do not come along. `npm run check:brand` checks that the shape in the script matches `tokens.css`.
- **LinkButton**: a link that looks like a button, for going to another page ("Get started", "View pricing"). It is a real `<a href>` with `hierarchy`, `size`, `iconLeading`, `iconTrailing` and `fullWidth`, and it uses the LinkProvider of your router. A link can not be disabled or loading: use Button for actions. New story "As a link (LinkButton)". The product site now uses it and no longer has its own copy.

### Fixed
- **Accordion**: with more than 6 items the panels have no `region` role, and now also no `aria-labelledby`. A name on an element without a role is not allowed (axe: aria-prohibited-attr). The button still names the panel through `aria-controls`.

### Changed
- **Product site**: the footer is now the MyUI `Footer` component. The legal links moved to the bottom bar. The site keeps its own section headings: they are marketing headings with an eyebrow, not a SectionHeader.
- **myui-brand skill**: after "only my brand" the tidy step in Figma also proposes a new text for the line about fonts in How to use ("Your brand uses ..."), with the fonts of your brand. Before, the skill only reported that line.
- **Product site**: a new demo video of the brand skill (37 seconds, wide and upright). It now also shows the advice step (a corner of 15 px becomes 16 px) and the skill updating the variables in the MyUI Figma file. New poster images.
- **Product site**: the brand skill section says that the skill can also update your MyUI Figma file, and that you get advice before it builds. Three new questions in the FAQ: can the skill update my Figma file, what if my brand color is red, and what about sizes that are not on the 4 px grid. The solo price card names the brand skill.
- **Product site**: the FAQ and the pricing note say that the Figma file needs a paid Figma plan (Professional or higher). MyUI uses variable modes, and Figma has no extra modes on the free plan.
- **myui-brand skill**: on a free Figma plan the skill stops the Figma step and says why. Before, it said that one of the two choices might work.

## 1.11.0 (9 December 2026)

### Changed
- **myui-brand skill: advice before you confirm.** The skill now looks at a brand guide as a designer, not only as a copier. Before the confirm table it names up to three points: a red primary color that looks like the destructive button, sizes that are not on the 4 px grid, things outside the brand layer that are not taken over, and choices that are weak on screens. The user decides. In Figma the skill no longer rewrites texts it is not sure about: it shows them and asks.
- **Old Storybook address**: `my-ui-two.vercel.app` now redirects to `https://www.myui.nl/docs/`, with the same page and query. The Vercel project `myui-storybook` no longer builds Storybook: the root `vercel.json` only holds the redirect. Storybook is built once, in the project `myui-site`.
- **Docs on myui.nl**: Storybook is now also on `https://www.myui.nl/docs/`. Vercel builds it together with the product site (`npm run site:build:all`). The buttons on the site, the README, `llms.txt` and `homepage` in `package.json` point to myui.nl. The old address `my-ui-two.vercel.app` keeps working. The logo in the Storybook sidebar goes to myui.nl.
- **Product site**: the pricing says what the difference between solo and team is. It is the same Figma file with a different license: solo is for one person, team is for everyone in one company and allows a shared team library. Two new questions in the FAQ: the difference between solo and team, and how you get the file.
- **Product site**: on phones and tablets the example screen in the hero now moves too. It tilts a little while you scroll, and it follows the tilt of the device when the browser gives that. iPhone and iPad (and browsers that ask first) show a button "Move it with your phone" under the screen: the system question may only come after a press. If the visitor says no, the scroll effect stays. Nothing moves with reduced motion. Desktop does not change.
- **myui-brand skill**: the README says where the folder is after `npm install`, and has a ready message to let your AI assistant set the skill up for you. It also names screenshots and moodboards as input.
- **Product site**: the brand skill section has a demo video (27.5 seconds). It starts by itself without sound when it scrolls into view, plays in a loop and stops when it leaves the screen. There is a pause button and a sound button. With reduced motion it only plays after a press on play. Phones get the upright version (4:5). The steps are now four: add the skill, share your brand (PDF, screenshots or a moodboard), check, get your tokens. New link "How to add the skill".
- **Product site**: a new block right under the hero says in five lines why companies use MyUI. The six cards below it are now called "What you get" (`#features`), with their own link in the menu.
- **Product site**: phones (screens up to 599 px wide) get an upright version of the product video (4:5, 1080×1350). Wider screens keep the wide video. Files: `site/public/myui-product-video-mobile.mp4` and `.jpg`; paths in `VIDEO.mobile` in `site/src/content.ts`.
- **Product site**: the eyes of the MyUI logo follow the pointer, in the header and the footer. Only with a mouse or trackpad, and not with reduced motion. The logo component itself does not change.
- **Product site**: the product video (77 seconds, 1920×1080) is on the page, with a poster image. It replaces the "coming soon" frame. The files are `site/public/myui-product-video.mp4` and `.jpg`. The end frame shows `myui.nl`.

### Added
- **Brand builder: primary button color and corners.** New switch "Give the primary button its own color" with a color field: the preview, the CSS and the Figma values get the `primary-solid` tokens for Light and Dark, and the contrast checks follow. New fields under "Corners" for buttons and fields, and for cards and panels: a size goes to the nearest radius step. Importing a `brand.json` from the myui-brand skill now also reads `colors.primaryButton` and `radius`.
- **A primary button in its own color.** New brand tokens `--brand-color-primary-solid-surface`, `-surface-hover`, `-surface-pressed` and `-foreground`, and the same four with `-dark-` for the dark theme. They default to primary 600, 700, 800 and white, so nothing changes until you set them. Set them for a black or neutral button next to a colored brand. Every full brand surface follows: primary button, checked checkbox and radio, toggle, progress, slider, stepper and the selected day in the calendar. Links, focus and light tints keep the primary color.
- New tokens `--color-foreground-on-brand` and `--base-color-foreground-on-brand`: text and icons on a full brand surface. The primary button, the check mark, the stepper, the selected calendar day, the cart count and the Bottom navigation action use it. `--color-foreground-on-solid` stays white and is now only for the destructive button and the notification count.
- New token `--toggle-knob-on`: the knob of a toggle that is on. It follows `on-brand`, so it stays visible on a light track.
- **myui-brand skill: `colors.primaryButton`.** `{ "surface": "#111111" }` gives a black primary button. The script picks hover, pressed and the text color, and a set for Dark: a color that does not stand out on the dark background becomes a white button with dark text. It checks the text contrast in all states and the button against the page (3:1), in Light and Dark. The skill now advises a black or neutral primary button when the brand color is a red. New example `brand-input-black-button.json`.
- Figma: `brand/color/primary-solid/*` and `brand/color/primary-solid-dark/*` in `↳ brand`, `color/foreground/on-brand` in `↳ theme`, `toggle/knob-on` in `↳ mapped`. The knob of the Toggle is bound to it in the on variants.
- **myui-brand skill: corners from your brand guide.** New optional field `radius` in `brand-input.json`: `control` (buttons and fields) and `container` (cards and panels), in px, or `"control": "full"` for pill shapes. The script puts each size on a MyUI radius step, so 10 px stays 10 and 15 px becomes 16, and it says so in a note. The other sizes of the group follow in proportion; dialogs and menus follow the cards. The CSS gets `--brand-radius-*` tokens that point to `--radius-*`, and `figma-brand.json` gets links to the primitives in `∙ border`, which the skill writes as aliases. Without `radius` nothing changes: the style sets the corners. New example `brand-input-corners.json`; `npm run check:brand` checks that every corner token points to a primitive that exists. The Brand builder in Storybook does not read `radius` yet.
- **myui-brand skill: your brand in Figma.** After building the CSS, the skill offers to write the brand into your MyUI Figma file, through the Figma connection (MCP) of your AI tool. You choose: only your brand (the examples Iris, Forest and Berry go away) or your brand next to the examples. The skill only writes to the `↳ brand` collection, shows the plan first and waits for a yes. It asks for your Figma plan (mode limits), checks that Figma has your fonts, and offers to tidy up the Brand preview and the texts that name the example brands. Without a Figma connection it explains how to connect, and gives the values to type in by hand. New file: `skills/myui-brand/figma.md`.
- **Product site** in `site/`: a one page website for MyUI, built with MyUI components and tokens. Sections: hero with a live example screen, numbers, why MyUI, product video (a "coming soon" frame until the MP4 is added), a live "Try it" block (style, theme and brand color change the whole page), how it works, components, brand skill, pricing (React free, Figma file €19 solo and €49 team, "coming soon"), FAQ and footer. Dark mode switch in the header; the choice is saved. All copy lives in `site/src/content.ts`.
- Scripts `site:dev`, `site:build` and `site:preview`, and `vite.site.config.ts`. `site/vercel.json` for a second Vercel project with Root Directory `site`.
- CI builds the site on every pull request.

The npm package does not change: `site/` is not part of it.

### Fixed
- **myui-brand skill**: the tidy step in Figma now finds the label of the Brand preview column. The label is "Iris (default): soft", so a search for the exact word "Iris" missed it.
- **myui-brand skill**: `SKILL.md` gave a fixed number of contrast checks. The number depends on the input (a heading color or your own grays add checks), so the skill now lists every check the script prints. It also names the 3:1 rule for a field border.
- **Header**: the mobile menu closes after a press on a link. Before, the panel stayed open over the page, so an in-page link (`#section`) or a route change looked like it did nothing. A press on an item with subpages still only opens that item. This also fixes the menu of the product site on phones.
- Storybook: the stories for Tier pricing table, Add to cart (bulk order) and File upload show their full name in the sidebar, for example "Pattern: artwork check, in Dutch" instead of "Artwork Check Pattern Dutch". The links to the stories do not change.

## 1.10.0 (23 November 2026)

### Added
- **Selection card: three slots.** `badge` sits next to the title (usually a Badge such as "Recommended"). `meta` is a line below the explanation for short facts, or for the reason why an option is disabled; it stays readable on a disabled card. `children` is free content below the option, inside the card but outside the label, so an Alert with buttons, extra fields or links work there. Without these props Selection card renders as before.
- Stories "Pattern: decoration method", in English and in Dutch: a recommended option, an option that is not ideal with a warning and actions, an option that is off with the reason, and a loading state. Built with Selection card, Badge, Alert and Skeleton; the rules live in the story, not in a component.
- Token `--selection-card-badge-gap`: the space between the title and the badge.
- Figma: Selection card has a native Badge slot (Show badge), a Meta text (Show meta) and a native Content slot (Show content). All off by default.
- **File upload: the files are part of the component.** `FileUpload` has a `children` slot for `FileUploadItem` elements. They become a named list below the drop zone. Without children File upload renders as before.
- **File upload item: three slots and a new status.** `media` replaces the icon (a thumbnail), `actions` is for your own buttons on the right ("Try again", "Replace"), and `children` is free content below the file, inside the card. Status `processing` shows a spinner with a text instead of the progress bar, for when the upload is done and the file is being checked. New labels `processing` and `processingFile`, and `files` on File upload, also in nl-NL.
- Stories "Pattern: artwork check", in English and in Dutch: upload, check, a result with a list of checks, a warning with actions, a wrong file type and a check that timed out. The checks live in the story, not in a component.
- Figma: File upload has a native Files slot (Show files) with File upload items in it. File upload item has native slots Media, Actions and Content, a Show icon property and the state Processing.
- Building components guide: section "Slots before fixed props".
- `check:contrast` checks the text color of Selection card on its three surfaces.

### Changed
- File upload item: a complete file can be removed. Before, the remove button disappeared when the upload was done. The done icon and the buttons on the right now share one center line.
- Figma: clip content is off on all 31 native slots (Card, Modal, Slideout, Table, Sidebar and others), so a focus ring or shadow of the content is not cut off. No slot had overflowing content, so nothing looks different.

## 1.9.0 (21 November 2026)

### Added
- **New component: Tier pricing table** (`TierPricingTable`). Unit price per quantity tier for bulk orders: quantity, price each and the saving compared to the first tier. The row that matches `quantity` is marked (`aria-current`, a line on the left, bold text) and the new price is read out when the tier changes. `onTierSelect` makes the quantity of each row a button. Also: `title`, `footnote`, `vat`, `decimals`, `showSaving`, `indicative`, `loading` and `density`. Texts in `labels`, also in nl-NL.
- `useTierPricing(tiers, quantity)`: the active tier, the next tier and a ready-made hint such as "Add 200 more and pay €0.480 each", for `quantityHint` of Add to cart.
- Tokens `--tier-pricing-*` (7): cell padding, gap, the marker of the active row and the color of the saving. The rest of the look comes from the `--table-*` tokens.
- Figma: page Tier pricing table with the component (Density, State, Saving) and the base components `_Tier row`, `_Tier header` and `_Tier row skeleton`.
- `check:contrast` checks the texts and the marker of the active row in Tier pricing table.
- Story "Tier pricing with Add to cart, in Dutch": the whole buy flow in Dutch, with the nl-NL locale and Dutch page texts.
- **Price: `prefix`, `decimals` and `vat`.** `prefix` is a small text before the amount ("From"). `decimals` is a fixed number of decimals, for unit prices such as €0.523. `vat="excl"` or `vat="incl"` shows the VAT text after the price; the text comes from the new labels `vatExcl` and `vatIncl`, so it follows the `LocaleProvider` (nl-NL: "excl. btw", "incl. btw"). Without these props Price looks the same as before.
- `formatMoney(amount, currency, locale, decimals)`: optional fourth argument.
- Figma: Price has the properties Prefix, Show prefix, VAT and Show VAT (off by default).
- **Quantity stepper: `step` and `hint`.** `step` is the order unit (default 1): − and + go per step, a typed number is rounded up to the next step, and the buttons are named after it ("25 less", "25 more"). Valid numbers are multiples of the step; `min` and `max` move inward to the nearest one. `hint` is a line below the stepper, for example "Add 20 more for €0.48 each".
- New labels for Quantity stepper: `decreaseBy`, `increaseBy`, `minimum`, `maximum` and `stepped`, also in nl-NL.
- Figma: Quantity stepper has the properties Hint and Show hint (off by default), and an example with a large number.
- **Add to cart: minimum order, order unit and a second action.** `minQuantity` and `quantityStep` go to the stepper; the quantity then starts at the minimum. `quantityHint` is a line below the quantity and the button. `quantity`, `defaultQuantity` and `onQuantityChange` give the page the quantity live, for example for a price per quantity. `secondaryAction={{ label, onClick, loading }}` with `secondaryHint` adds a smaller action below the buy button, such as "Request a quote". While one action is busy, the other does not respond.
- Cart item: `minQuantity` and `quantityStep`, so the cart keeps the minimum order and the order unit of the product page.
- Figma: Add to cart has the properties Quantity hint, Show quantity hint, Show secondary action, Secondary hint and Show secondary hint (the new parts are off by default).

### Changed
- **Quantity stepper explains a corrected number.** A typed number below `min` or above `max` was corrected without a word. Now a message below the stepper says why ("Minimum is 1", "Maximum is 99"), as a status for screen readers. It goes away at the next change. This also happens without the new props: in Cart item the row is a little higher while the message shows.
- Quantity stepper: the number field grows with the largest number, so 1000 or 10000 fits. With the default `max` of 99 the width is the same as before. Figma: the field has a minimum width instead of a fixed one.
- Quantity stepper has one extra element around it (`.rb-qty-field`) for the line below. `className` is now on that element. The look without a hint or message is the same.
- In Add to cart and Cart item the hint and the message of the stepper sit below the whole row, so the stepper and the buttons next to it do not move when a message shows.

### Fixed
- Figma: the cart icon in the Add to cart button was white on the accent color while the text was dark. The icon now uses the same token as the text (`button/accent/foreground-default`). In code this was already right.
- Figma: in Product card (Horizontal, Sold out) the icon of the disabled button had the default icon color. It now uses the same token as the text (`button/secondary/foreground-disabled`).
- Figma: Quantity stepper with a two-digit number was 3px wider than in code. The space around the number is now `spacing/2,5` (md) and `spacing/2` (sm).
- Figma: the default text of the Suffix property of Price is "per piece" instead of "incl. VAT", now that VAT has its own property.

## 1.8.0 (21 November 2026)

### Added
- **`LocaleProvider`.** Sets the language for every component inside it: the format of dates, numbers and amounts (`locale`), the built-in texts per component (`labels`) and single texts such as a title or a placeholder (`texts`). A `locale` or `labels` prop on a component still wins. Without a provider everything stays en-US and English, as before.
- **Dutch (nl-NL).** `import { nlNL } from '@rbbds/ui/locales/nl-NL'` and `<LocaleProvider locale={nlNL}>`: every built-in text in Dutch (informal, "je") and Dutch formats (€ 1.234,56, 27-11-2026, week starts on Monday). A separate import, so an English site does not load it. The type `CompleteLocale` makes the type check fail when a text is missing.
- `locale` prop on Cart summary and Mini cart.
- Exports: `LocaleProvider`, `useLocale`, `DEFAULT_LOCALE`, `DEFAULT_TEXT_LABELS` and the types `LocaleDefinition`, `CompleteLocale`, `LocaleLabels`, `LocaleTexts`, `TextKey`, `LabelSets`.
- Storybook: a Locale toggle in the toolbar (en-US, nl-NL).

### Fixed
- Cart summary and Mini cart always showed amounts in the en-US format, also next to a Price with another locale. They now follow the `LocaleProvider` or their own `locale` prop.

### Changed
- The default quick picks of Date range picker and the default rules of Password input follow the language of the `LocaleProvider`. `defaultDateRangePresets()` and `passwordRequirements()` themselves still return English texts unless you pass labels.

## 1.7.0 (20 November 2026)

### Changed
- **The focus color is blue in every brand.** `--color-border-focus` points to `--info-500` (Light) and `--info-400` (Dark) instead of the brand color. You see it in the focus ring (`--focus-ring`, `--focus-ring-inset`), the focus border of Input and Verification code, and the line next to the active Menu item and Command item. This is a visible change for Iris, Forest and Berry. Why: people know blue as focus, and on a pink or red brand the focus border looked like the error border.
- `--input-border-focus` points to `--color-border-focus` instead of `--color-border-brand`.
- Figma: the effect style Focus ring/brand is now called Focus ring/default. Layers that use it stay linked.
- `npm run check:contrast` also checks the focus ring and the focus border of a field on every surface (3:1).

## 1.6.0 (20 November 2026)

### Added
- **Accent button per brand.** New brand tokens `--brand-color-accent-solid-surface`, `-surface-hover`, `-surface-pressed` and `-foreground`. A brand with a dark accent color can now give the accent button that exact color with white text. Iris, Forest and Berry keep accent 400 with dark text: the defaults point to the same values as before.
- **Pressed state for buttons.** Button, Button destructive and Button icon change color while you press them (`:active`). New tokens `--button-<hierarchy>-surface-pressed`, `-foreground-pressed` and `-border-pressed` for every hierarchy, and five theme tokens (`--color-surface-brand-solid-pressed`, `--color-surface-error-solid-pressed`, `--color-surface-error-subtle-pressed`, `--color-foreground-brand-pressed`, `--color-foreground-error-pressed`). Figma: State=Pressed in the three button sets.
- Brand builder: toggle "Use my exact accent color on buttons" and an accent button in the preview. myui-brand skill: optional `colors.accentButton` in brand-input.json (schema, script and a second example). Input without it gives exactly the same output as before.
- `npm run check:contrast` also checks the button label on its fill in Default, Hover and Pressed (4.5:1), and `npm run check:brand` runs the brand examples.

- **Grays and status colors per brand.** New brand tokens `--brand-color-neutral-*`, `--brand-color-success-*`, `-warning-*`, `-error-*` and `-info-*` (12 steps each). They point to the MyUI grays and status colors, so nothing changes until a brand sets its own. Brand builder: new fields "Gray tint", "Success", "Warning", "Error" and "Information". myui-brand skill: optional `colors.neutral`, `success`, `warning`, `error` and `info`, and a third example.
- **Heading color per brand.** New brand token `--brand-color-heading` (default: the text color) and theme token `--color-foreground-heading`. 24 title tokens (`--card-foreground-title`, `--modal-foreground-title`, `--page-header-foreground-title` and more) now point to it. In Dark titles keep the light text color. For your own headings: `color: var(--base-color-foreground-heading)`. Brand builder: field "Heading color". myui-brand skill: optional `colors.heading`.

### Fixed
- Dark: white text on the primary button on hover was 4.35:1 (Forest) and 4.29:1 (Berry), and 3.76:1 on the primary destructive button. Hover and pressed now get darker in Dark too (steps 700 and 800, the same as in Light). This also changes the hover color of a checked checkbox and radio, the toggle and the Bottom navigation action in Dark.

### Changed
- The theme tokens (`--color-*`) point to `--brand-color-neutral-*` and the brand status tokens instead of straight to `--gray-*`, `--error-*` and so on. The resolved colors are the same. `--gray-*` and the status primitives still exist.
- `--color-surface-accent-solid`, `--color-surface-accent-solid-hover` and `--color-foreground-on-accent` now point to the new brand tokens instead of straight to accent 400, accent 500 and gray 900. The resolved colors are the same. If you overrode `--color-surface-accent-solid` yourself, that still works.
- tokens.css: about 70 lines moved within their block (the Figma export sorts a few groups differently now). No values changed.

### Docs
- Getting started (For designers, For developers) and the README: what a brand can change since 1.6.0, how to replace a default in your own mode in Figma, and a full CSS example.
- README: links to Storybook, CHANGELOG and npm at the top, new sections Routing (`LinkProvider` for Next.js and React Router), Not in MyUI yet, and Questions and bugs. The component table now lists the dashboard and portal components, Mega menu, Mobile nav, Bottom navigation and the form inputs added since 1.0.
- Figma changelog (page 📝 Changelog, source `figmaChangelog` in `docs/content/guides.mjs`): versions 1.1.0 to 1.5.0 added. 1.1.0 was only in Figma, now also in the source.

## 1.5.0 (18 November 2026)

### Added
- Tokens `--tab-indicator-width` (2 px, the line under the selected underline tab) and `--avatar-status-ring-width`. Both were fixed values in CSS and are now set in Figma.
- Figma: Close button State=Focus (xs, sm, md).

### Changed
- **Avatar** status dot: the ring between dot and avatar is 2 px (was 1.5 px, off the 4 px grid).
- Token-lint: the two allowlist entries for these box-shadow values are gone.
- CI: the a11y job stops after 20 minutes.

## 1.4.1 (18 November 2026)

### Fixed
- **Type declarations** no longer import CSS (`import './Button.css'` in `dist/types`). In TypeScript 6 or later without a `declare module '*.css'` and with `skipLibCheck` off, that gave 47 errors TS2882 in your project. Build step `scripts/strip-dts-css.mjs`.

### Changed (tooling, no change in components)
- CI: `npm run docs:build` must leave `src/docs` unchanged, and a new job runs axe on every story in Light and Dark and in Iris, Forest and Berry (`npm run check:a11y`, 984 runs, 0 problems).
- Token-lint rule 6 (`raw`): z-index, durations and a percentage radius are only allowed with a value and reason in `rawAllow` (review L7). The allowlist for positions and box-shadow lines is now per selector instead of per property.

## 1.4.0 (18 November 2026)

### Added
- **TableCard** `labels.region` (default "Table"): names the scroll area of a wide table that has no `title`. Exported `DEFAULT_TABLE_CARD_LABELS`.
- **MegaMenuFeatured** `actions`, like the other components (7a). `action` is deprecated (removed in 2.0.0).
- Figma: Date picker State=Disabled, Quantity stepper State=At maximum (md and sm), Table header cell State=Focus (focus ring on the sort button). Docs page and Figma Docs frame for the internal **Close button** (Utilities / Close button).

### Changed
- **TableCard**: the scroll area is only a tab stop (and a named region) when the table is wider than the card. Before, it was always a tab stop, also when there was nothing to scroll.
- **Nav item** (collapsed, with indicator): the ring around the dot is 2 px (was 1.5 px), `--nav-item-indicator-border-width` → `var(--width-2)`. Review L8.
- **Cart button** count: 12 px text (was 11 px), `--cart-button-count-font-size` → `var(--typography-body-description)`. Review L8.

### Docs
- Quantity stepper md is 40 px (said 44). Date picker: removed the open point about the popover position (it flips since PR 4). Table header cell State, Date picker Disabled, Quantity stepper At maximum.
- `PROJECT.md`: package exports with `./tokens.json`, repo structure (`utils/`, `templates/`, Mega menu, Close button), history to #50, no more `test.fail()`, L5 done. `TOKEN-ARCHITECTURE.md`: only the avatar-group overlaps are still raw values.

## 1.3.0 (17 November 2026)

### Added
- **Base tokens for spacing and radius** (Figma `base-tokens/*`, CSS `--base-*`): `--base-spacing-{0-5|1|1-5|2|2-5|3|4|5|6|8|10|12|15|20}` (2 to 80 px) and `--base-radius-{control|containers|overlays}-{xs|sm|md|lg}` plus `--base-radius-full`. For your own frames and layouts. Radius follows the brand.

### Changed
- Figma: only base tokens have scopes, so the variable picker shows a short set (colors, border width, spacing, radius). Component tokens no longer show in pickers; they stay bound inside the components. Every base token has a WEB code syntax.
- Tokens: `--spinner-{sm|md|lg}-stroke-width` now point to `--width-2`, `--width-3` and `--width-4` (same values). In Figma `variant/swatch-size` points to `sizing/8` (CSS unchanged, 32px).
- Docs: `TOKEN-ARCHITECTURE.md` rules 2 and 5 match how the file works (fixed sizes may point to `∙ sizing`, `↳ size` is published, scopes only on base tokens, the remaining raw values listed). `PROJECT.md` and the designer guide updated.

## 1.2.0 (17 November 2026)

### Changed
- **Button group and Pagination, current option (L5, WCAG 1.4.11)**: the active option has a 2 px ring in the brand color, a brand-tinted background and brand-colored text. Before, only a light gray background showed it (1.11:1 against the other options). The ring is an `outline` with a negative offset, so it is equally thick on every side and sits over the shared border; a focused active option keeps it. Figma: `_Button group item` and `_Pagination item` State=Current use the same ring as a 2 px inside stroke.
  - New tokens: `--button-group-border-current`, `--button-group-border-width-current`, `--pagination-border-current`, `--pagination-border-width-current` (brand border color, `--border-width-control-strong`).
  - Changed tokens: `--button-group-surface-current` and `--pagination-surface-current` now use `--color-surface-brand-subtle` (was `--color-surface-tertiary`), `--button-group-foreground-current` and `--pagination-foreground-current` use `--color-foreground-brand` (was `--color-foreground-primary`).
  - `npm run check:contrast` also checks the ring on the page and on its own background: at least 3.82:1 in Iris, Forest and Berry, Light and Dark.
  - Figma: the icon in Button group Current follows the current text color.
- Docs: the Figma file is called **MyUI Design System** (was named WL Design System (rbbds) in README, Introduction, PROJECT.md and the scan scripts). The file key is unchanged.

## 1.1.0 (16 November 2026)

### Added (PR 9, links and cleanup)
- **`LinkProvider`** (M20): pass your router link once (for example Next.js `Link` or React Router `Link`) and every MyUI link uses it: Header, Mega menu, Mobile nav, Nav item, Breadcrumbs, Stepper, Bottom navigation, Product card, Cart, Document list, Notifications and content links. Without a provider MyUI renders a plain `<a>`. Download links stay a plain `<a>`. Types `LinkComponent`, `LinkComponentProps`, `LinkProviderProps`.
- **`'use client'`** at the top of every built file, so the components work in the Next.js App Router without a wrapper.
- Developer guide: section "Routing and Next.js". llms.txt: routing, site navigation (Header menu, Mega menu, Mobile nav, search).

### Changed (PR 9)
- **FileUploadItem** (L6): the row is no longer a live region. A hidden status reads out "{name} uploaded" or "{name}: upload failed" once (`labels.uploadedFile`, `labels.failedFile`), not every progress step.
- **PasswordInput** (L9): the eye button has no `aria-pressed` anymore. Its name already switches between "Show password" and "Hide password", so screen readers no longer read the state twice.
- **Textarea and File upload** (L2): the padding subtracts the border width, so a thicker border (File upload active) no longer moves the content.
- Figma: Docs frames regenerated for all components, including Mega menu and Mobile nav.
- `docs/PROJECT.md` brought up to date (history, components, checks, open points).

### Added (PR 8, Mega menu and Mobile nav)
- **Mega menu** (`MegaMenu`, `MegaMenuLink`, `MegaMenuFeatured`): a panel below the Header with 2 to 4 columns of links (icon, title, description) and an optional featured block. Header renders it for a link with `menu: { columns, featured }`; the link becomes a button with `aria-expanded` (a disclosure with plain links, no ARIA menu). Opens on click, closes on Escape (focus back to the button), a click outside, focus leaving the navigation or a click on a link. One menu at a time. Story Navigation/Mega menu and Header/WithMegaMenu.
- **Mobile nav** (`MobileNav`): the navigation in the Header mobile menu. Items with a menu expand in place (accordion, one at a time, the section with the current page starts open); subpages show the same icons as the Mega menu.
- **Header `search`**: usually a SearchInput (sm). Right side on desktop (`--header-search-width`, 240 px), at the top of the mobile menu. Both in a `role="search"` landmark.
- `_Header nav item` State=Expanded and Has menu, `_Mega menu link` State=Current, `_Mobile nav sublink` (Default, Hover, Focus, Current, with an optional icon), Header `Show search` in Figma.
- Tokens: `--mega-menu-link-surface-current`, `--mega-menu-featured-width`, `--mega-menu-featured-image-height`, `--mega-menu-featured-image-radius`, `--mobile-nav-item-sub-foreground-current`, `--mobile-nav-item-sub-icon-size`, `--mobile-nav-item-sub-icon-gap`, `--mobile-nav-item-sub-icon-foreground`, `--header-search-width`. The Mega menu, Mobile nav and Header nav item tokens are now used (off the pending list).

### Changed (PR 8)
- **Header mobile menu** uses Mobile nav instead of Nav items. `links[].icon` is no longer shown and is deprecated (removed in 2.0.0). `links[].href` is optional for an item with a `menu`.
- `--mega-menu-link-icon-foreground` is `--color-foreground-secondary` (was brand): calmer with many links.
- Removed tokens `--mega-menu-column-gap` (the padding of a link is the spacing between links) and `--mobile-nav-padding-horizontal` (the Slideout gives the padding).
- Figma: Search input variants have a Fill base, so an instance can be narrower than 320 px. Instances in Sidebar (248), Table (280) and the templates now show their set width instead of running to 320.
- Figma: focus states of Header nav item, Mega menu link and Mobile nav item show the ring (fill and clip content).

### Added (PR 7c, accessibility)
- **DatePicker checks what you type** (M6): text that is not a date gives "Enter a date as MM/DD/YYYY.", a date outside `min`/`max` (or disabled through `calendarProps`) gives "Choose a date between … and …." The `error` prop wins. Texts in `labels.invalid`, `labels.unavailable`. Figma: Date picker State=Error. Story Form/DatePicker/BuiltInErrors.
- **DatePicker format in the hint**: "Format: MM/DD/YYYY" after the hint (`labels.format`, `hideFormat`). The placeholder disappears while you type; the hint does not.
- **`onValueChange(date, { reason })`** on DatePicker: `'valid' | 'empty' | 'invalid' | 'unavailable'`. Existing handlers with one argument keep working.
- **Input `State=Error empty`** in Figma (a required field left empty, placeholder stays) next to `Error` (invalid input, the value stays dark). Story Forms/Input/ErrorEmpty.
- **Figma**: effect style `Focus ring/inset` (`--focus-ring-inset`), Quantity stepper `Focus value` and `Focus button`, `_Field action` State=Focus.

### Changed (PR 7c, accessibility)
- **Buttons that switch themselves off keep focus** (M9): QuantityStepper − and + at the limit, Pagination Previous and Next, and Button/ButtonIcon `loading` use `aria-disabled` instead of `disabled`. Button ignores clicks (and form submit) when `loading` or `aria-disabled` is set.
- **One focus ring at a time** (M8): a field (`.rb-control`) shows its ring only when the input has focus; the clear, help or calendar button gets its own ring. QuantityStepper: a ring inside the focused button (`--focus-ring-inset`), the ring around the stepper only while typing in the value.
- **Hit areas of 24 px** (M10): Checkbox, Radio and Toggle controls and the Table sort button get an invisible 24 px hit area. The SearchInput clear button is now a field action of 24 px with a 20 px icon, like the other buttons in a field.
- **Calendar**: unavailable days use `aria-disabled` and the arrow keys skip them, so the grid never loses its tab stop (M6).
- **Table** (M11): the scroll area is focusable (`tabindex="0"`, focus ring inside) and is a region named after the TableCard title. TableBulkActions keeps an (empty) live region on the page, so the first "1 selected" is read out.
- Removed token `--search-clear-icon-size`: the clear button uses `--input-action-icon-size`, in Figma too.
- Figma: `_Field action` is 20 × 20 with the 24 px button on top (like the negative margin in code). A field no longer grows by 4 px when it has a field action. Calendar weekday letters are English (M T W T F S S), like the code.

### Added (PR 7b)
- **Input `help`** (keuze 19): a help icon in the field (Figma: Help icon) that shows the text in a Tooltip on hover and focus. The button is named by `labels.help` ("More information"). Uses `--input-help-icon-size`. Story Forms/Input/WithHelp.
- **ButtonGroup `disabled`**, for the whole group or per option (`options[].disabled`). New tokens `--button-group-foreground-disabled` and `--button-group-border-disabled`; Figma: `_Button group item` State=Disabled. Story Button group/GroupDisabled.
- **DualSidebar expand button** (M19): when collapsed, the rail shows a button below the logo that opens the panel again (Figma: Sidebar Dual, Collapsed, Show expand button). `labels.expand` ("Expand panel"). The focus moves between the collapse and expand buttons, so it is never lost.

### Changed (PR 7b)
- ButtonGroup: vertical padding minus `--button-group-border-width` instead of a fixed 1 px (M14).
- Removed token `--command-item-shortcut-border-width`: the shortcut in a Command item is a Kbd and uses `--kbd-border-width`, in Figma too.

### Changed (PR 7a, API alignment, M19)
New names work now; the old ones still work, are marked `@deprecated` and go in 2.0.0 (keuze 5). No visual change.
- **`onValueChange`** with the value on ButtonGroup, Tabs, SearchInput, PasswordInput, Slider, RangeSlider, Combobox, Calendar, DatePicker, DateRangePicker, VerificationCode, QuantityStepper, VariantPicker, FilterGroup and AddressFields. `onChange` with a value is deprecated; on SearchInput, PasswordInput and Slider it becomes the native change event in 2.0.0, like Input.
- **Controlled or not, one rule:** new `useControlled` hook (exported). Leave `value` out and the component keeps its own state from `defaultValue`. New: `value`/`onValueChange` on Accordion (`defaultOpen` deprecated, use `defaultValue`), `defaultValue` on ButtonGroup, FilterGroup and AddressFields, `open`/`defaultOpen`/`onOpenChange` on DropdownMenu, `defaultOpen` on Popover.
- **`label`** is the accessible name of the component itself: Tabs, ButtonGroup (both accept `aria-label` too, one of the two is required), Pagination, Breadcrumbs, Stepper, BottomNavigation, Header and Sidebar (`navLabel` deprecated).
- **`labels`** holds all texts. Deprecated single props: `closeLabel` (Alert, Toast, Modal, Slideout, Banner, Popover), `regionLabel`, `clearLabel`, `toggleLabel`, `hintLabels`, `calendarLabel`, `previousLabel`/`nextLabel`/`switchViewLabel` (Calendar), `previousLabel`/`nextLabel`/`pageStatus`/`pageLabel` (Pagination), `homeLabel`/`backLabel`, `statusLabels`, `menuLabel`/`menuTitle`, `footerLabel`/`collapseLabel`/`expandLabel`, `railLabel`/`railFooterLabel`, `dialogLabel`, `minLabel`/`maxLabel`, `copyLabel`/`copiedLabel`/`copiedMessage`, `trendLabels`, `countLabel` (NotificationButton, TableBulkActions), `unreadLabel`, `markAllLabel`, `downloadLabel`, `doneLabel`, `progressLabel`, `actionLabel`/`dropLabel`, `decreaseLabel`/`increaseLabel`, `buttonLabel` (PromoCode), `addToCartLabel`, `removeLabel` (Tag). New exported defaults (`DEFAULT_PAGINATION_LABELS` and so on).
- **PasswordInput:** `showLabel` and `hideLabelText` become `labels.show` and `labels.hide`. **SearchInput:** `showLabel` becomes `hideLabel` (default true), like Field.
- **`variant`** for the look: Tabs and VariantPicker (`type` deprecated).
- **`actions`** for button slots: Banner, Card, CartSummary, DescriptionList, DescriptionItem, DocumentList, ChecklistItem, SidebarUser (`action` deprecated). Card shows its actions also when `href` is set (they used to disappear).
- **`headingLevel`** is `2 | 3 | 4` everywhere (type `HeadingLevel`). New on Card, EmptyState (default 3), Modal and Slideout (default 2). Checklist and SettingsSection now accept 4.
- **`className`, `ref` and other HTML attributes** on Modal, Slideout, CommandMenu (to the `<dialog>`), Tabs, Accordion, Pagination, Breadcrumbs, EmptyState, RangeSlider, Stepper, BottomNavigation and ButtonGroup. Combobox and DatePicker forward `ref` to the input. DropdownMenu accepts `className`.
- **Fixes:** Slider without `defaultValue` starts in the middle between `min` and `max` (was always 50). NavItem reads the count word (`countLabel`) also in the full variant.
- Docs: "Props that work the same everywhere" in For developers, and the props tables. Not changed: the default `size` (sm for Checkbox, Radio, Toggle and AvatarGroup) is now documented instead.

### Added (PR 6c)
- **Checkbox group** (`CheckboxGroup`, keuze 32): checkboxes in a fieldset with a legend, like `RadioGroup` and `SelectionCardGroup`. `hideLegend` hides the legend visually (screen readers still read it). Tokens `--checkbox-group-gap`, `--checkbox-group-legend-gap`, `--checkbox-group-legend-foreground`. Figma: `Checkbox group` with Legend, Show legend and Show option 1 to 6. Story Selection controls/Checkbox/Group.

### Changed (PR 6c)
- **Token checks are strict (keuze 18b):** CI runs `npm run lint:tokens -- --strict` (0 findings) and `npm run report:figma-bindings -- --strict`. New `scripts/figma-binding-scan.js` (read-only Figma scan: layers, text ranges, aliases and styles) and `scripts/figma-binding-report.mjs` (writes `docs/reports/figma-bindings.md`). First scan: 1,236 component tokens, 1 without a binding (`mega-menu-link/icon-foreground`, pending until PR 8), code syntax all correct. See `docs/TOKEN-ARCHITECTURE.md`.
- **Round 4, choices (15 November):**
  - Rating: star size from `--rating-star-size` with the size mode (`size/rating-star`: sm 16, md 20). Figma: half-star variants are named `Stars=4.5` etc. (the comma broke the variant names).
  - Quantity stepper: the value field is as wide as a button in both sizes (sm 36, was 40).
  - Cart item title focus radius `--focus-radius-inline`. Cart summary: no extra space above the total (8 px less); the note sits `--cart-summary-note-gap` (4) below the rows.
  - Filter group: the options are a `CheckboxGroup` with a hidden legend; the count sits in the label after a space (the wrapper with an 8 px gap is gone). Title and selected count with `--filter-heading-gap`, panel with `--filter-panel-gap`, range slider gap `--filter-range-gap`.
  - Badge: a trailing icon gets `--badge-trailing-icon-size`. Kbd: `--kbd-min-width` (20).
  - Combobox groups: 6 px above every group (`--combobox-group-padding-top`), 4 px around the line between groups (`--combobox-listbox-gap`).
  - Modal and Popover body: blocks are a column with `--modal-content-gap` and `--popover-content-gap` (8). Banner: title and text wrap with `--banner-text-gap` (6) between them.
  - Storybook logo (`src/docs/brand/Logo.css`) uses the `--logo-*` tokens and falls under the token lint. `_Logo` has no padding any more and `--logo-padding` is removed: the layout around the logo (Header, Sidebar) gives the space. The docs demo surface moved to `LogoDemo.css`.
  - Checkout options is a pattern, not a component: Figma keeps an example with two Selection card groups; the docs say so.
  - Figma only: placeholder icons removed from Product card, Gallery and Cart item; Swatch focus uses the focus ring effect; Checkout options built from Selection card group, then removed as a component; Spinner indicator is an arc without radii; Kbd min-width bound; Popover arrow overlap is a fixed −1. Focus variants without a background (Button tertiary and link, Nav item, Tabs, Pagination, Accordion) keep a surface fill in Figma, because Figma only draws a drop shadow from a visible fill; code stays transparent.
  - Removed tokens: `--product-card-icon-surface`, `--product-card-placeholder-icon-size`, `--gallery-icon-surface`, `--gallery-placeholder-icon-size`, `--cart-item-icon-surface`, `--cart-item-placeholder-icon-size`, `--swatch-swatch-border`, `--checkout-options-gap`, `--focus-surface-fallback`, `--popover-arrow-overlap`, `--logo-padding`.
  - Token lint: allowlist for the gallery thumbnail padding, the mobile date range panel and the logo mark size; `command-item-shortcut-*` and `input-help-icon-*` pending until PR 7. Lint config entries can be single files.
- **Round 4 (E-commerce, Utilities), values that Figma and code already shared:** new component tokens in Figma, bound to their layer, used in CSS: `--divider-width` (Divider, its label lines, Dropdown menu separator, Combobox group line, Page header line), `--featured-icon-sm|md|lg-size`, `--spinner-sm|md|lg-size`, `--spinner-sm|md|lg-stroke-width`, `--skeleton-text-height`, `--skeleton-circle-size`, `--skeleton-rect-height`, `--stock-dot-size`, `--product-card-swatch-size`, `--size-chip-min-width`, `--size-chip-height`, `--cart-button-count-size`, `--cart-button-count-font-size` (new primitives `sizing/3,5` = 14 and `sizing/30` = 120). CSS now also uses tokens that Figma already had: `--variant-options-row-gap`, `--variant-sizes-gap`, `--variant-sizes-row-gap`, `--variant-padding-vertical`, `--variant-radius`, `--filter-filters-gap`, `--filter-row-gap`, `--date-range-field-gap`, `--focus-radius-inline` (filter trigger), text token for the cart count weight. Figma fixes without visual change in code: Divider Label variant hugs its text (was 1 px high), Skeleton Lines variant hugs its lines (was 10 px high). Allowlist: product card and gallery overlay positions, minimum gap in cart summary rows, margin corrections of cart summary note and promo button, shimmer highlight, Combobox toggle hit area, wrap points of Add to cart and Date range trigger, deprecated flag xl. Token lint: `size-chip-*` count as component tokens. Nothing changes on screen.
- **Round 3, choices (15 November):** Breadcrumbs back link gap `--breadcrumb-gap` (8, was 4). Pagination compact text `--pagination-foreground` (tertiary, was secondary). Sidebar bottom group gap `--sidebar-gap` (24, was 16). Tabs panel `--tabs-panel-gap` (Figma: Tabs has a Panel slot and boolean Show panel). Table header actions `--table-header-actions-gap`; new `.rb-table__actions` with `--table-gap` for action buttons in a cell. Document download link and File upload icon use the Button icon-only classes (download: tertiary sm, icon 16, was 20; upload icon: secondary md, 40 incl. border, was 42). Metric card header without min-height. Metric grid `--metric-card-grid-gap` (Figma: Metric grid component). Focus radius `--focus-radius-inline` (Table sort, step link, document title) and `--focus-radius-panel` (tabs panel); Figma: `_Focus ring` on Foundations. Now also used: `--accordion-item-gap`, `--accordion-panel-gap` (open panel is a flex column), `--activity-content-gap` (2 px between title row and text, as Figma), `--activity-marker-column-gap` (connector position), `--card-content-gap` (Card children in `.rb-card__content`), `--description-list-description-list-padding-horizontal`. Removed: `--tag-surface-hover`, `--card-icon-surface`, `--card-media-icon-size`, `--page-header-breadcrumbs-gap`. Token lint: `focus-*` tokens in the mapped block count as component tokens.
- **Round 3 (Navigation, Data display, Content), values that Figma and code already shared:** new component tokens in Figma, bound to their layer, used in CSS: `--sidebar-width`, `--sidebar-panel-width`, `--nav-item-count-border-width`, `--nav-item-indicator-size`, `--nav-item-indicator-border-width`, `--tab-count-surface-selected`, `--tab-count-foreground-selected`, `--pagination-item-size`, `--step-indicator-size`, `--step-connector-width`, `--activity-marker-size`, `--activity-dot-size`, `--activity-connector-width`, `--document-list-dot-size`, `--accordion-border-width`, `--card-border-width`, `--empty-state-max-width`, `--file-upload-border-width`, `--file-upload-border-width-active` (new primitive `sizing/2,5` = 10). CSS now also uses tokens that Figma already had: `--table-border-width` (table card, header, toolbar, bulk bar; Figma table and cells bound too), `--table-header-gap`, `--table-search-and-filter-controls-gap`, `--table-table-view-controls-gap` (Figma: toolbar Tools gap on `table/toolbar-gap`), `--accordion-padding-horizontal`, `--file-upload-gap`, `--stepper-connector-radius`, text tokens for the person cell and the upload action. Figma: the Empty state in the Table sits in a centring frame (480 wide, as in code). Allowlist: nav item indicator and tooltip position, minimum gap of Pagination, Bottom navigation raise, wrap points of the toolbar search and activity title, minimum length of the vertical step connector (keuze 25). Nothing changes on screen.
- **Round 2, choices (15 November):** one close button (`_Close button` in Figma, internal `CloseButton` in code, `.rb-close` xs/sm/md) for Tag, Alert, Toast, Modal and Slideout, with `--close-button-*` tokens; the hit area stays outside the icon (negative margin, on the allowlist). Hover is now the same everywhere: surface plus darker icon (Alert had only a colour change, Modal and Slideout only a surface). Tag close icon 12 px in all sizes (was 14 at md and lg). Banner and Popover close and the Notification button use `ButtonIcon` (tertiary, sm and md): Popover close 36/16 (was 32/18), Banner close icon 16 (was 20), icon colour tertiary. Notification footer `--notification-footer-padding-vertical` and `--notification-footer-border-width`, list `--notification-items-max-height`. Command menu `--command-max-height`, `--command-foreground-input`, `--command-empty-padding-*` (Figma: set with State Default, Filled, No results). Dropdown menu `--menu-min-width`. Body colour `--modal-foreground-body`, `--slideout-foreground-body`. Tooltip `--tooltip-max-width`, arrow as a 12 x 6 triangle (`--tooltip-arrow-width`, `--tooltip-arrow-height`, was a rotated 8 px square). Toast region `--toast-region-gap`. Avatar group ring `--avatar-group-ring-width`, overlap `--avatar-group-xs|sm|md-overlap` (same values as before). Avatar status without min size. Removed: `--alert-close-icon-size`, `--alert-foreground-close`, `--modal-close-icon-size`, `--modal-foreground-close`, `--slideout-close-icon-size`, `--slideout-foreground-close`, `--tag-close-icon-size`, `--tag-foreground-icon`, `--avatar-avatar-padding-*`, `--avatar-more-padding-*`.
- **Round 2 (Badges & tags, Avatars, Feedback, Overlays), values that Figma and code already shared:** new component tokens in Figma, bound to their layer, used in CSS: `--badge-border-width`, `--badge-dot-size`, `--tag-border-width`, `--tag-dot-size`, `--status-indicator-dot-size`, `--avatar-border-width`, `--avatar-xs-size` to `--avatar-2xl-size` (also Avatar group), `--progress-track-height`, `--alert-border-width`, `--toast-width`, `--command-width`, `--modal-sm-width`, `--modal-md-width`, `--modal-lg-width`, `--slideout-sm-width`, `--slideout-md-width`, `--slideout-lg-width`, `--notification-count-size`, `--notification-panel-width`, `--notification-dot-size`, `--popover-width`. Figma: Dropdown menu panel now uses `menu/border-width`; new primitives `sizing/1,5` (6), `sizing/90` (360), `sizing/140` (560), `sizing/160` (640), `sizing/180` (720). Command item: active icon uses `--command-item-foreground` (as Figma). Avatar initials use the text token `--text-body-description-semibold-font-weight` (as Figma). Status and unread dots use `border-radius:50%` (an ellipse in Figma). Token lint allowlist: trigger distance of Dropdown menu, fallback position of Popover and Notification menu, Tooltip hover bridge, Command menu position on small screens (keuze 25). Nothing changes on screen: 152 stories, only the known round 1 differences against main.
- Tooling: `scripts/compare-stories.mjs` compares two Storybook builds pixel by pixel (`node scripts/compare-stories.mjs <old> <new>`, differences in `/tmp/shots`).
- **Round 1 (Action, Forms, Selection controls), values that Figma and code already shared:** new component tokens in Figma, bound to their layer, used in CSS: `--button-group-border-width`, `--slider-track-height`, `--slider-handle-border-width`, `--date-range-presets-width`, `--code-input-digit-width`, `--code-input-digit-height`, `--password-strength-segment-height`, `--calendar-switch-height`, `--calendar-weekday-height`, `--calendar-day-size`, `--calendar-cell-height`. CSS also uses existing tokens: `--button-icon-size` (icon-only buttons), `--select-chevron-icon-size` (Combobox chevron, select padding), `--input-leading-icon-size` and the input colours without fallback (Date range picker), `--password-input-gap`, `--calendar-row-gap`. Nothing changes on screen: 152 stories pixel-identical.
- **Round 1, choices (keuze 27):** Toggle size from `--toggle-track-width`, `--toggle-track-height` and `--toggle-knob-size` (size modes sm and md, `data-size` on the toggle; the knob travel is calculated, so md now slides all the way). Calendar: day 36 px in a 40 px cell (`--calendar-day-size`, `--calendar-day-cell-size`), header like Figma (no min-height and no correction). Password input: toggle from `--password-input-toggle-*` tokens and `aria-pressed`; 12 px between strength and requirements. Verification code: digit size from the screen-size mode (40 x 48 below 600 px, was below 400 px). Slider (`--slider-gap`, `--slider-row-gap`), required mark (`--input-required-foreground`, `--input-required-gap`), field actions (`--input-action-*`), Radio group and Selection card group (`--radio-group-*`, `--selection-card-group-*`), Selection card aside image (`--selection-card-aside-media-height`), Combobox empty text (`--combobox-empty-padding-vertical`).
- Figma: `_Password toggle` (Pressed and State), `_Field action`, Input slot Trailing action and boolean Required, Slider field, Radio group and Selection card group (6 options, show option 1 to 6), `_Combobox empty`, Selection card aside media, Calendar day as a 40 cell with a 36 circle.
- Token lint: `layerAllow` for a non-component token in one place with a reason (16 px input font on touch screens).
- Token reader (`scripts/lib/tokens.mjs`): a token in the mapped block is a component token, also when its value is a plain number (values from "∙ sizing" are exported as numbers). `tokens.json` now counts these as component.
- Token lint: technical CSS that Figma cannot set with a variable is on the allowlist, each with a reason (margin corrections, positions, gradients, box-shadow lines, screen margin of overlays, padding minus a 1 px border, visually hidden input, 24 px hit areas, 16 px input font for iOS, optical alignment). New match options `px` and `declValue`. Rule 4 (unused) only checks component tokens (keuze 18b). Report: px 271 → 190, unused 242 → 101.

### Changed (PR 6b-2, code)
- **Token export skips the category folder** (`scripts/figma-export-tokens.js`), so CSS names stay the same. `tokens.css` is exported again: 41 duplicate or obsolete tokens gone, 19 new (see below). `scripts/figma-lib.js` finds component tokens without the category too.
- Filter group: 8 px between options (`--filter-options-gap`, was 12). Variant picker: 8 px between label and action (`--variant-head-gap`, was 12); swatch ring and size chip from `--variant-swatch-ring-offset`, `--variant-swatch-ring-width`, `--size-chip-border-width` and `--size-chip-inset-width-checked`. Selection card: checked border from `--selection-card-border-width-checked`.
- Password input: requirement icon 20 px (`--password-input-icon-size`, was 16). File upload: 4 px between the text and the hint (`--file-upload-text-gap`), icon and percentage from `--file-upload-foreground-icon` and `--file-upload-percent-foreground`.
- Mini cart: note and subtotal grouped with 8 px (`--mini-cart-totals-gap`), 12 px to the buttons (`--mini-cart-footer-gap`). Cart item: image size from `--cart-item-media-size` (size mode on the image).
- Calendar cells padding from `--calendar-cells-padding-vertical(-sm)` and `--calendar-cells-padding-horizontal`. Slider track and fill radius from `--slider-track-radius` and `--slider-fill-radius`. Notification panel border from `--notification-panel-border-width`. Page header divider in the Divider colour.
- **Flag:** one token `--flag-width` with the size modes sm 16, md 20, lg 24 (`data-size` on the flag). `size="xl"` keeps working with a local value and is deprecated (removed in 2.0.0).
- Removed tokens: `--flag-sm-width`, `--flag-md-width`, `--flag-lg-width`, `--flag-xl-width`, `--skeleton-highlight`, `--combobox-toggle-width`, `--bottom-nav-action-offset` (technical values are local CSS variables now), `--combobox-foreground-icon` (Combobox uses `--input-foreground-icon`), `--page-header-border`, `--metric-card-icon-size`, `--password-input-requirement-icon-size`, `--alert-foreground-action`, `--avatar-icon-size` and the duplicates listed under the Figma part.

### Changed (Figma, PR 6b-2, part 2)
- Featured icon: the icon has the colour of its variant (was grey in every colour). Calendar size, Combobox list max height and Metric card trend icon bound to their tokens. New states: Avatar status Offline, Table cell State=Hover, Date range preset (Default, Hover, Current), Bottom nav action Hover, Skeleton Type=Lines. Flags: width from `size/flag`, placeholder flag added.

### Changed (Figma, PR 6b-2)
- **Component tokens in folders per category** (`component-tokens/<category>/<component>/…`), like the Figma pages: action, forms, selection-controls, badges-and-tags, avatars, feedback, overlays, navigation, data-display, content, e-commerce, utilities. CSS names stay the same: the token export will skip the category level (code step of PR 6b-2). Until then, do not run the old export.
- **Duplicate component tokens removed.** Layers now use the token the code uses: `header/border-width`, `slideout/border-width`, `selection-card/border-width`, `step/indicator-border-width`, `kbd/border-width` (Command menu, Search input, Sidebar, Table), `calendar/border-width`, `input/foreground-label`, `-hint`, `-error` (Verification code), `progress/gap` and `progress/radius` (File upload), `input/leading-icon-size` (Select). 22 duplicates deleted, among them `size-chip/size-chip-border-width`, `variant/size-chip-border-width`, `swatch/swatch-border-width`, `password-input/requirement-icon-size`, `alert/foreground-action`, `avatar/icon-size`, `mini-cart/totals-padding-top` and `mini-cart/totals-border-width`.
- Renamed: `selection-card/border-width-checked`, `variant/swatch-ring-width`, `notification/panel-border-width`, `file-upload/foreground-icon`, `calendar/cells-padding-vertical` and `-sm`.
- New: `filter/options-gap` (8), `variant/head-gap` (8), `variant/swatch-ring-offset` (2), `size-chip/inset-width-checked` (1), `calendar/cells-padding-horizontal` (4), `mini-cart/footer-gap` (12).
- Filter group: options in their own frame with 8 px between them; slider track and fill fully rounded; the range shows one row with the chosen values, like the code.
- Variant picker: the swatch ring is a stroke with padding (2 px ring, 2 px gap); a selected size chip has the control border plus a 1 px inner shadow; 8 px between the label and the action.
- Password input: requirement icon 20 px. Avatar: the icon is half the avatar size in every size; initials stay centered. Cart item: the image follows the size (md 96 px, sm 64 px, new `size/cart-item-media` and `cart-item/media-size`), so the actions fit in the Mini cart. Calendar: month and year views have padding at the bottom and sides too.
- Slideout: the footer is a slot. Mini cart uses it: totals (8 px) and full-width Checkout and View cart buttons, 12 px apart.
- Alert and Toast: the actions are Link buttons (sm), like the code.

### Added
- `scripts/figma-scan-6b2.js`: read-only scan of the Figma file for PR 6b-2. Lists pages per category, component token groups, where each duplicate component token is bound, and the layer tree of the components in the Figma ≠ code choices. Run it with the Figma MCP `use_figma` tool or the Scripter plugin.

### Fixed
- **Badge, Cart button, Active filters follow Figma (4 px grid):** the icon in a large Badge is 12 px (was 14 px). The Cart button count has 4 px side padding (was 5 px), from `--cart-button-count-padding-horizontal`. Active filters that wrap have 8 px between rows (was 12 px), from `--filter-row-gap`; the space between filters stays 12 px (`--filter-gap`).
- Component CSS uses 46 more component tokens that were bound in Figma but not used in code, for example the File upload item padding, the Checklist item padding, the Notification header and count, the Stepper text and indicator, the Select chevron, the Search icons and the Modal close icon. Nothing changes on screen: 304 screenshots are pixel-identical, and every token has the same value in all styles, themes, sizes and screen sizes.
- Component CSS uses the component tokens from Figma in 189 more places (padding, gap, border width, radius, icon size, colors), so a change in Figma reaches the code. Nothing changes on screen: 304 screenshots (152 stories in Iris Light and Berry Dark) are pixel-identical before and after.
- **Every text is a prop (H6).** Components with fixed English text get a `labels` prop. The English defaults are exported as `DEFAULT_<COMPONENT>_LABELS`, so you pass only what you change: Price, Rating, StockIndicator, CartItem, CartSummary, PromoCode, CartButton, MiniCart, AddressFields, FilterGroup, ActiveFilters, ProductGallery, VariantPicker, AddToCart, ProductCard, FileUploadItem, Tag, Avatar, AvatarGroup, DateRangePicker, PasswordInput, NotificationPanel, CommandMenu and Combobox. Breadcrumbs (`backLabel`, `aria-label`), Pagination, Stepper and BottomNavigation (`aria-label`) and Banner (`regionLabel`) get a single prop. `defaultDateRangePresets(today, labels)` and `passwordRequirements(labels)` translate the quick picks and the password rules.
- **Modal, Slideout and Command menu (M2):** a click on the backdrop closes only when the press also started there, so selecting text and letting go outside keeps them open. A `<form method="dialog">` inside closes them through `onClose`, so they open again. The page behind does not scroll. Modal: no empty spacer without a footer.
- **Command menu:** the dialog, the search field (Search) and the result list (Results) have their own names. Item ids with a space or other characters give valid ids.
- **Combobox (M3):** one live region outside the list announces the number of results (it was inside the list and appeared with its text). `required` checks the chosen option, not the typed text. Leaving the field empty clears the value: `onChange(null, null)`. The list is named by the label, also when the label is not a string.
- **Tooltip** opens in the top layer: a Modal or a table no longer clips it. It moves to the other side when there is no room.
- **Escape in a panel inside a Modal closes only the panel**: Dropdown menu, Popover, Date picker, Date range picker and Tooltip. Before, the Modal closed too.
- **A Toast stays visible and is read while a Modal, Slideout or Command menu is open.** `ToastRegion` renders inside the open dialog. A toast has no `role="status"` of its own anymore: the region is the live region, so it is not announced twice.
- **Panels are no longer clipped** by a Modal, a scroll area or a table: Dropdown menu, Popover, Date picker, Date range picker, Notification menu and the Combobox list open in the top layer (`popover` attribute). They open above the trigger when there is no room below, and stay inside the screen.
- Popover, Date picker, Date range picker and Notification menu close when the focus leaves them (Tab) (WCAG 2.4.11). A click outside closes them without moving the focus back to the trigger.
- Tooltip: the pointer can move onto the tooltip, and Escape hides it also when it is open by hover (WCAG 1.4.13).
- Dropdown menu: the own `onClick` and `ref` of the trigger keep working. Arrow down or up on the trigger opens the menu on the first or last item. Typing a letter moves to the next item that starts with it. Removed items no longer stay in the arrow-key order.
- `--table-header-padding-vertical` is declared once (12 px). The Figma variable for the table card header got its own name.
- Figma: Input in State=Error focus has the Focus ring/error effect style. Command item and Combobox option are 36 px, like in CSS.
- `@rbbds/ui/tokens.css` and `tokens.json` now include the effect styles: `--shadow-xs` to `--shadow-2xl`, `--focus-ring`, `--focus-ring-error` and `--focus-ring-inset`. Before, they were only in `styles.css`.
- `tokens.json`: `--effects-shadows-*` (shadow colours per theme) are in the semantic group, not component.
- `FileUploadItem`: the remove button said "Verwijder …" in Dutch. It now says "Remove …".
- `DateRangePicker`: screen readers now hear the label and the chosen period on the button. Before, only the label was read.
- `Input`, `Select`, `Textarea`: your own `aria-describedby` is added to the hint or error. Before, it replaced them.
- `NotificationItem`: the focus ring is fully visible. It was cut off at the sides of the list. New effect token `--focus-ring-inset`.
- `Avatar`: no `role="img"` without a name. `Checkbox`: no `aria-checked` on the native checkbox. `Divider` with a label: the label is read (no `role="separator"`). `PasswordInput`: the show/hide button changes its name only (no `aria-pressed`).
- `Tabs`: a `value` that matches no tab falls back to the first tab, so the tab list can always be reached with Tab. `Accordion`: panels are a region only with 6 items or fewer.
- `tokens.json`: when a token is declared twice, it now takes the last value, like the browser. `--table-header-padding-vertical` was 20 px in tokens.json and 12 px in CSS.
- `scripts/figma-export-tokens.js` stops when two Figma variables give the same CSS name.
- `llms.txt` and the guides: Forest (not Berry) uses Source Serif 4; Button group is 40 px and Quantity stepper 36 or 40 px; a token name that did not exist is replaced; fixed texts that are not a prop yet are listed.
- Versioning guide: a size correction of up to 2 px is a small visual fix, not a breaking change.

### New
- `scripts/suggest-component-tokens.mjs`: finds a component token for a loose value in component CSS. It only suggests a token with exactly the same value in every style, theme, size and screen size; `--apply` writes them. Settings (block aliases, preferred and excluded matches) in `scripts/token-lint.config.mjs`.
- `initialFocus` on Modal and Slideout: the element that gets focus when they open, e.g. the first field of a form.
- `npm run check:strings` in CI: fails on fixed user-facing text in component JSX (JSX text, aria-label, title, placeholder, label and other text props, and text built in a variable).
- `src/utils/panel.ts`: one shared layer for panels (Escape for the topmost panel only, focus out, click outside, top layer and placement). Covered by `tests/browser` in Chromium and WebKit.
- `npm run check:contrast`: checks control borders and the active option for 3:1 in every style and theme. Runs in CI and fails below 3:1.
- Tokens for Mega menu, Mobile nav and the expanded Header nav item (from Figma). The React components follow later.
- `npm run lint:tokens`: token-lint in CI, as a report in the job summary and an artifact (it does not fail the build yet). Rules: no px in component CSS outside a short allowlist, only component tokens in component CSS (plus `--text-*`, `--shadow-*`, `--focus-ring*`), no `var()` to a token that does not exist, unused tokens and duplicate tokens. Settings and allowlist in `scripts/token-lint.config.mjs`.
- `npm run test:browser`: Playwright tests in Chromium and WebKit for keyboard and screen reader behaviour that axe cannot check. They run in CI.
- `@rbbds/ui/tokens.json`: all tokens in the Design Tokens (DTCG) format, with value, type, CSS name and values per brand, theme and screen size. Built with every release.
- `llms.txt` in the package: how MyUI is built and the rules for AI assistants (layers, naming, sizes, accessibility).
- Tokens `--qty-size-md` (40 px) and `--qty-size-sm` (36 px).
- Docs: guide **Building components** with the build rules for Figma: variant and base, padding on the element you click, containers and groups, indent and alignment, the 4 px grid (half steps allowed), focus and tokens.
- Tokens `--notification-empty-padding-vertical`, `--notification-empty-gap` and `--mini-cart-totals-padding-top`.

### Removed
- 15 component and text tokens that no layer in Figma and no CSS used: `--text-body-link-bold-*` (4), `--sidebar-foreground-heading`, `--date-range-gap`, `--settings-gap`, `--code-input-foreground-placeholder`, `--copy-input-foreground-copied`, `--header-logo-mark-gap`, `--header-mark-radius`, `--header-mark-surface`, `--header-wordmark-foreground`, `--page-header-icon-size` and `--page-header-icon-surface`. If you used one in your own CSS, use the semantic token it pointed to.

### Changed
- `useDismiss` (exported from Popover) is deprecated and will be removed in 2.0.0. It now also closes when the focus leaves the element.
- **Control heights follow the 4 px grid: 36 (sm), 40 (md), 48 (lg).** The border is now inside the height, in Figma and in CSS (`calc(padding - border width)`). Most controls get 2 px lower; Button lg gets 2 px higher (46 to 48).
  - Button: 36 / 40 / 48. `--button-lg-padding-vertical` is 12 px (was 10). Icon-only buttons are square: 36 / 40 / 48, with icons of 16 / 20 / 24 px.
  - Input, Select, Search input: 36 / 40 / 48. `--input-lg-padding-vertical` is 12 px (was 10).
  - Button group: 40. Quantity stepper: 40 (md, was 44) and 36 (sm).
  - Tag and Badge: 20 / 24 / 28 (were 22 / 26 / 30). Kbd: 20. Link buttons have no border, so they are as high as their text.
- Tag: the close button has a click area of 24 × 24 px (WCAG 2.5.8). It looks the same.
- Button link sm and md: the click area is 24 px high (the text is 20 px). It looks the same. Link lg is already 24 px.
- Figma: borders do not count in the layout in any component. Tab is 36 px: the indicator lies over the bottom edge, like in CSS.
- Guide Building components: control heights and the border rule.
- `Kbd`: vertical padding is 2 px (was 1 px), so it fits the 4 px grid with half steps. The key is 2 px higher.
- Notification panel: the empty state uses its own tokens. It looks the same.
- Variant swatch: the focus ring uses `--focus-ring`, like all other components.
- Figma: every Focus variant uses the effect style Focus ring/brand (Focus ring/error for destructive buttons). Mobile nav item and Bottom nav item had a 2 px focus border instead; Code digit and Swatch had no ring.
- **Form controls have a border of at least 3:1** (WCAG 1.4.11) in every style and theme. New tokens `--color-border-control` and `--color-border-control-hover`. Input, Select, Search input, Combobox, Code input, Checkbox, Radio and the off track of Toggle use them. `--gray-400` is a little darker (`#9aa4b2` to `#838d9a`) so it reaches 3:1; this also makes `--color-border-strong` and disabled text a little darker in Light.
- **Checkbox and Radio are as high as the line height of their label**: 20 px (sm) and 24 px (md) on desktop, 16 and 20 px on small screens. The control no longer needs a top offset. New tokens `--selection-control-size`, `--selection-border-width`, `--radio-indicator-size`; `--checkbox-indicator-icon-size` follows the size. `--selection-control-offset` is removed.
- Button: the border width follows the style (`--brand-border-width-control-default`): 1 px in Iris and Forest, 2 px in Berry. The height stays the same.
- Combobox and Command menu: the option you reach with the arrow keys has a 2 px inside border in the focus color (WCAG 2.4.7). Before, only the background changed (1.05:1). New tokens `--menu-item-border-active`, `--menu-item-border-width-active`, `--command-item-border-active`, `--command-item-border-width-active`.
- Dropdown menu and Combobox list: the border width uses the new token `--menu-border-width`.
- Table card: the header above the table uses `--table-card-header-padding-vertical` (20 px, as before).

## 1.0.1

### Fixed
- `package.json`: the repository URL uses the format npm expects (`git+https://…`). No change in code.
- First release through GitHub Actions and npm trusted publishing (no token), with provenance.

## 1.0.0 (12 November 2026)

First public release. It includes everything below, from 0.4.0 on.

### Breaking
- The package moves from GitHub Packages to **npmjs.com**. Remove the `@rbbds:registry` line from your `.npmrc` and install with `npm install @rbbds/ui`.
- License: the React package is now **MIT**. The Figma file has its own license.

### New
- **Getting started** in Storybook: guides for designers and developers, and the versioning policy (semver for the package and the Figma file, with the same number). Source: `docs/content/guides.mjs`, built by `npm run docs:build`.
- Figma: page **📖 How to use** with the same guides and the version of the file, and a file thumbnail.
- `publish.yml` publishes to npmjs.com with npm trusted publishing (OIDC, no token) and provenance, and checks that the tag matches `package.json`.
- README in English, with install, styles, brand and release steps.

## 0.4.0 (part of 1.0.0)

### Breaking
- **English defaults.** All built-in labels, screen reader names and messages are now English, for example `Close`, `Loading`, `Breadcrumb`, `Previous` / `Next`, `Add to cart`, `Clear search`, `Show password`. Every label is still a prop: pass your own text for another language.
- **en-US by default.** `Price`, `Rating`, `formatMoney`, `Calendar`, `DatePicker`, `DateRangePicker` and `CountrySelect` use `locale = 'en-US'`. Amounts show as `€79.95`, dates as `11/06/2026`. Pass `locale="nl-NL"` for the old output.
- **DatePicker** has a new `locale` prop. The typed date follows the order of the locale (mm/dd/yyyy for en-US, dd-mm-yyyy for nl-NL). `formatDate(date, locale)` and `parseDate(text, locale)` take the locale as a second argument, and the new `datePlaceholder(locale)` gives the matching placeholder. The default placeholder is no longer `dd-mm-jjjj`.
- Storybook: "Introductie" is now "Introduction", "Voorbeelden" is now "Examples", and the "Portaal" examples are under "Account/Examples". Links to the old story ids no longer work.
- **The old `--wl-*` names are removed**, as announced in 0.3.0. Use `--brand-*`: `--wl-color-brand-*` is `--brand-color-primary-*`, `--wl-fonts-*` is `--brand-font-*`. README and Introduction show the new names.
- **Stepper**: `orientation="horizontal"` now becomes compact below 600px (short titles above a bar) instead of vertical. Use `orientation="vertical"` if you want the old mobile layout.

### Changed (accent)
- **The accent color is bright yellow for every style** (Iris, Forest and Berry): `--brand-color-accent-*` is a yellow scale from #fefdf0 to #422006. The Accent button is accent 400 with dark text (`--color-foreground-on-accent` is now gray 900), hover is accent 500. Accent text is accent 700 in Light and 300 in Dark. Contrast: dark text on accent 400 is 11.6:1, on 500 9.3:1.
- Brand builder and the myui-brand skill use #facc15 as the default accent and check dark text on accent 400.

### New
- **Button** `hierarchy="accent"`: the brand accent color for the action that sells (Add to cart, Buy now). Tokens `--button-accent-*`, and in the theme layer `--color-surface-accent-solid`, `--color-surface-accent-solid-hover`, `--color-foreground-on-accent`, `--color-foreground-accent` and `--color-border-accent`. Hover uses accent 700 in Light and Dark, because white text on accent 500 is below 4.5:1 for Iris and Berry. ButtonIcon has no accent.
- **AddToCart** `hierarchy` prop, default `'accent'`. Product cards keep the secondary button.
- **BottomNavigation** `action` prop: a raised round button in the middle for the main action (`{ icon, label, onClick?, href? }`). Tokens `--bottom-nav-action-*`.
- 10 more base tokens for designers: `--base-color-surface-accent-solid`, `-brand-subtle`, `-warning-subtle`, `-info-subtle`, `--base-color-foreground-accent`, `-warning`, `-info`, `--base-color-border-primary`, `-brand`, `-warning`.
- Figma: Slider has Position=Start, Middle, End, and separate text properties Value, Min value and Max value.
- Figma: Bottom navigation has Show center action (off by default) and Action icon.
- Figma: every component page has an `Example / <name>` frame with instances to try the properties, so nobody needs to touch the base or the variants.
- **BottomNavigation** and **BottomNavItem**: app navigation at the bottom of the screen on phones, with icon, label, active state (`aria-current="page"`) and an optional badge dot. Figma page `🧩 Bottom navigation`, tokens `--bottom-nav-*` and `--bottom-nav-item-*`.
- **Stepper** `orientation="compact"`: number and short title above a bar per step. Figma: Orientation=Compact with `_Step compact (base)`. Tokens `--stepper-compact-bar-height`, `--stepper-compact-gap`, `--stepper-foreground-complete`.
- **Breadcrumbs** `back` prop for a back link before the trail, and `homeLabel` for the screen reader name of the home link.
- **Pagination** `pageStatus` and `pageLabel` props, so the mobile text ("Page 1 of 10") and the page names can be translated.
- **Templates** in Storybook: Dashboard, Account, Shop and Form, the same as the Templates page in Figma. They use the new layout tokens and follow the breakpoints: the Sidebar collapses below 900px and makes way for Bottom navigation below 600px, Shop filters move into a Slideout below 900px.
- **Layout tokens** `--layout-*` (Figma: `mapped/layout-tokens`), a mapped copy of the screen-size tokens for templates: template spacings, component spacings, container sizes, `--layout-screen-size-min-height` and `--layout-screen-size-min-width`.
- New tokens `--screen-size-min-height`, `--screen-size-container-size-card-min-width`, `--responsive-components-product-grid-card-min-width` and `--product-grid-card-min-width`.
- Figma: Pagination is a component set with Breakpoint=Desktop, Mobile, a Page status text and Show page 3 to 7 booleans.
- Figma: Breadcrumbs has booleans Back button, Show home, 1st to 4th level, and the items are exposed in the properties panel. Page header uses this Breadcrumbs.
- Figma: a properties pass over all component pages: 60 text properties, 199 exposed nested instances and Show booleans for repeated items (Show page N, Show row N, Show option N and so on).

### Changed
- Templates: Bottom navigation and the mobile header now show below 900px (was 600px), and the Sidebar is hidden there. Figma: `responsive-components/bottom-nav/show`, `app-header/show` and `sidebar/show` follow this at sm.
- Figma: building blocks that are only used inside another component start with `_` and are hidden in the library: Button group item, Calendar day, Calendar cell, Combobox option, Code digit, Notification item, Header nav item, Tab, Breadcrumb item, Pagination item, Step, Bottom nav item, Document item, Accordion item, File upload item. Items that go into a slot (Nav item, Menu item, Command item, Activity item, Checklist item, Table column) stay visible.
- Figma: only the base tokens show up in the variable picker. All other variables have no scope, because the components already use them.
- Figma: every page has ↳ brand = Iris and ↳ theme = Light set.
- **ProductGrid**: `minItemWidth` has no fixed default anymore. Without it the grid uses `--product-grid-card-min-width` (200px).
- Breadcrumbs use their tokens for padding, radius and icon sizes instead of fixed values.
- Figma: Header, Banner, Page header, Description list, Document list, Product card, Stepper, Step, Selection card and Active filters scale with their container (fixed root width, base fills). Active filters wrap.
- Figma: templates bind width and min height to `layout-tokens/screen-size/*` and their variants to `layout-tokens/breakpoint/*` and `responsive-components/*`, so they follow the screen-size mode.
- Token export (`scripts/figma-export-tokens.js`): `layout-tokens/*` becomes `--layout-*`, `layout-tokens/breakpoint/*` is skipped, and the compatibility block is gone.
- All stories, examples and the Introduction page are in English, with neutral example content (projects, team, plan, invoices) instead of pension terms.
- Figma: all example texts are in English, with the same neutral content and en-US notation.
- Figma: `icon-size/xs|sm|md|lg` moved from `↳ style` to `↳ screen-size`, so icon sizes can differ per breakpoint. `↳ size` now only picks the size per component (Button, Button destructive, Button icon, Featured icon) and points to `icon-size/*`. The variable modes are set only on the variants (183) instead of 956 nodes. CSS names stay the same (`--icon-size-*`).

### Earlier in this release

### New
- **myui-brand skill** (`skills/myui-brand`): an AI skill that reads a brand guide (PDF) or moodboard and turns it into MyUI brand tokens. It proposes primary color, accent color, fonts and base style, asks the user to confirm, and then builds `brand.json`, `brand-<name>.css` and `figma-brand.json`. Includes `brand.schema.json`, an example, `PROMPT.md` for tools without skills, and `scripts/build-brand.mjs` (Node, no dependencies, same color math as the Brand builder).
- The skill is part of the npm package (`node_modules/@rbbds/ui/skills/myui-brand`).
- **Brand builder**: "Import brand.json" to paste or pick a file from the skill. Fonts outside the list are added to the font choice.
- Brand builder: the Figma tip now says to overwrite the values of the matching mode, which also works on plans with few modes.

### Fixed
- Storybook "Show code" now shows the JSX of the example, for example `<ButtonIcon hierarchy="primary" … />`. Before, it often showed only `S.IconOnly`, because the thin `*.stories.tsx` files pass on stories from `*.cases.tsx`.
- The Storybook build keeps component names, so the code shows `<Logo />` instead of a short name like `<W />`.

### Documentation
- All component documentation is now in B1 English: `docs/content/*.mjs`, the Storybook Docs pages and the 77 `Docs / <name>` frames in Figma.
- Section titles in Storybook and Figma are English too (When to use, Anatomy, Accessibility, and so on).
- Figma Docs frames now use the mapped `base-tokens` instead of the theme layer.
- `docs/README.md` in English, with a short writing guide.

### New
- **VerificationCode**: a 6-digit code shows as two groups of 3 with a dash between them (`grouped`, default true for length 6). It is still one input; the groups are visual only.
- **Popover**: new prop `arrow` for an arrow that points to the middle of the trigger. New tokens `--popover-arrow-width`, `--popover-arrow-height`, `--popover-arrow-offset`, `--popover-arrow-overlap`.
- Figma: Popover is now a component set with property Arrow (None, Top, Bottom, Left, Right), built on `_Popover (base)` and `_Popover arrow`.
- Figma: the Header uses the `_Logo` instance (Size=Large, tagline off) instead of a placeholder.
- New tokens `--code-input-group-gap` and `--code-input-separator-foreground`.

### Fixed
- Popover border width uses `--popover-border-width`.
- Storybook: Stepper sat alone under "Components". It is now under Navigation. The first example step has a real title again.


### Changed
- Figma: the `↳ icon-context` collection is removed. Every icon now uses the foreground token of its own component, the same token as its label. 2,331 icon fills are rebound.
- Icon size mode xs (12px) is removed. Rule: an icon next to text is as high as the line height of that text. `[data-size="xs"]` is gone from `tokens.css`.
- Table sort icon is now 16px (`--table-sort-icon-size` follows `--icon-size-sm`) and uses tokens instead of hardcoded 12px and 4px.
- Checkbox check icon keeps 12px through `checkbox/indicator-icon-size`.

### Breaking
- **StatusIndicator**: `color="brand"` is removed, and so is `--status-indicator-brand-dot`. Use `info` for "in progress". A brand color can look like success or error (Forest is green).

## 0.3.0

### Breaking: new token architecture
- Four layers: primitives, brand, alias (theme, style, screen-size, size), mapped. Components only use mapped tokens. See `docs/TOKEN-ARCHITECTURE.md`.
- `--wl-*` is renamed to `--brand-*`: `--wl-color-brand-*` is now `--brand-color-primary-*`, `--wl-fonts-*` is `--brand-font-*`, `--wl-radius-*` is `--brand-radius-*`. The old names still work until 0.4.0.
- New accent color per brand: `--brand-color-accent-*` (Iris teal, Forest orange, Berry violet).
- New tokens: `--base-*` (page frames), `--effect-*`, `--size-icon` with `[data-size="sm|lg|xs"]`.
- Figma: every binding goes through mapped (8,817 rebinds). One `Icon` component set with all icons as variants; icon size via the `↳ size` mode.

### New
- **Sidebar**: `collapsed` and `onCollapsedChange` with a collapse button (`aria-expanded`). Collapsed shows icons, a dot for counts and a tooltip on hover and focus. Focus stays on the button after a toggle.
- **DualSidebar**: two-level sidebar with a rail of sections and a panel with the pages of one section.
- **NavItem**: compact mode inside a collapsed sidebar, new prop `countLabel`.
- Brand builder in English, with an accent color and its contrast check.

### Fixed
- Berry: Textarea, checklist item and accordion item no longer get the full (pill) radius.
- Button and Featured icon: icon size follows the component size through tokens.
- Sidebar stories are no longer cut off at the top.

### Nieuw: logo en cover
- Storybook toont het MyUI-logo (met tagline "Eyes on every detail") in de zijbalk en als favicon.
- De Introductie-pagina opent met een cover, hetzelfde ontwerp als de Cover-pagina in Figma: tagline "One system, many faces.", echte componenten en chips die de stijl wisselen. De cover volgt de Theme- en Brand-knop.
- Sectie Logo op de Introductie-pagina. Het logo (`src/docs/brand/Logo.tsx`) volgt de merkkleur en hoekafronding van de actieve stijl en zit niet in de library-export.
- Docs-pagina's zonder stories volgen nu de toolbar via `useDocsGlobals`.
- Figma: Foundations bijgewerkt met de portaalcomponenten (Light, Dark en Brand preview); Metric card rekt mee met zijn container.

### Nieuw: portaal, ronde 2
- **StatusIndicator**: stip en tekst in 6 kleuren.
- **DocumentList** en **DocumentItem**: documenten met meta, ongelezen-stip en downloadlink.
- **ActivityFeed** en **ActivityItem**: tijdlijn met icoon, avatar of stip.
- **NotificationMenu**, **NotificationButton**, **NotificationPanel**, **NotificationItem**: meldingen met aantal ongelezen.
- **Popover** (met `useDismiss`): paneel bij een knop met uitleg of een klein formulier.
- **SettingsSection** en **SettingRow**: instellingenblok; de control krijgt label en uitleg van de rij.
- **Checklist** en **ChecklistItem**: onboarding-voortgang.
- **VerificationCode**: eenmalige code als vakjes, één input met `autocomplete="one-time-code"`.
- **PasswordInput**: tonen/verbergen, optioneel sterktemeter en eisen.
- **CopyInput**: alleen-lezen waarde met kopieerknop.
- Storybook-voorbeelden: Documenten, Aanvraag volgen, Inloggen met code.
- Figma: string-variabelen `breakpoint/<component>` in screen-size-(alias) om Breakpoint-varianten mee te laten wisselen; het export-script slaat ze over.

### Nieuw: dashboards en portalen
- **MetricCard**: KPI-tegel met label, waarde, trend (up, down, neutral) en context. Raster met `rb-metric-grid`.
- **PageHeader**: broodkruimel, h1, beschrijving, acties en optioneel tabs.
- **DescriptionList** en **DescriptionItem**: gegevens als label en waarde (`<dl>`), voor "Mijn gegevens".
- **Banner**: paginabrede melding in 6 kleuren, met actie en sluitknop.
- **TableToolbar**, **TableBulkActions**, **TableSkeletonRows**, **TableEmptyRow**. **TableCard** krijgt `actions`, `toolbar` en `headingLevel`; `<tr aria-selected>` krijgt de selectiekleur.
- **DateRangePicker**: snelkeuzes, twee maanden, Annuleren en Toepassen; op mobiel één maand.
- **Calendar**: nieuwe props `rangeStart`, `rangeEnd`, `onDayHover`, `month`, `onMonthChange`, `hidePrevious`, `hideNext`.
- Storybook: voorbeeldpagina's Portaal / Voorbeelden (Dashboard en Mijn gegevens).
- Figma: Table opnieuw opgebouwd met Table column (kolommen via een slot, rijen via Rows), Table toolbar en Table bulk actions als losse componenten, Accordion-groep met 10 items, Calendar day met range-states.

### Nieuw: e-commerce
- **Kern**: `ProductCard` (vertical, horizontal, sold out), `ProductGrid`, `Price` (met van-prijs en `formatMoney`), `Rating` (alleen lezen, halve sterren), `QuantityStepper`, `StockIndicator`.
- **Productpagina**: `ProductGallery` (pijlen, teller, miniaturen met roving tabindex), `VariantPicker` (kleur en maat, niet-beschikbaar blijft zichtbaar), `AddToCart`.
- **Winkelwagen en checkout**: `CartItem` (bewerkbaar of read-only), `CartSummary`, `PromoCode`, `CartButton`, `MiniCart` (in Slideout), `AddressFields` (NL-postcode, autocomplete).
- **Overzicht**: `FilterGroup` (met `headingLevel`), `ActiveFilters`, `RangeSlider` (twee bolletjes).
- **SelectionCard**: nieuwe prop `aside` voor prijs of logo rechts (checkout-opties).
- Storybook-categorie E-commerce met voorbeeldpagina's: productoverzicht, productpagina, winkelwagen en checkout.
- Figma: alle componenten op een eigen pagina onder ---- E-commerce ----, met Docs-frames.

### Opgelost
- QuantityStepper: rekte op tot de volle breedte in een flex-kolom (zoals de Storybook-voorbeelden). Hij is nu altijd zo breed als de inhoud, zoals in Figma.
- Brand builder: de Brand-knop in de Storybook-toolbar staat op die pagina vast. Eerder wisselde alleen de vorm en bleven de kleuren van de builder staan.

### Documentatie
- `docs/PROJECT.md`: projectoverzicht met architectuur, conventies en open punten.
- README: componentenlijst en rebranding (stijlen en Brand builder) bijgewerkt.

### Tokens
- 90 nieuwe component-tokens voor ronde 2: `--status-indicator-*`, `--document-list-*`, `--activity-*`, `--notification-*`, `--popover-*`, `--settings-*`, `--checklist-*`, `--code-input-*`, `--password-strength-*`, `--copy-input-*`.
- 69 nieuwe component-tokens voor dashboards en portalen: `--metric-card-*`, `--page-header-*`, `--description-list-*`, `--banner-*`, `--table-surface-selected`, `--table-toolbar-*`, `--table-bulk-*`, `--calendar-day-*-range`, `--date-range-*`, `--accordion-item-gap`.
- 74 nieuwe component-tokens: `--product-card-*`, `--product-grid-*`, `--price-*`, `--rating-*`, `--qty-*`, `--stock-*`, `--gallery-*`, `--variant-*`, `--cart-item-*`, `--cart-summary-*`, `--cart-button-*`, `--filter-*`.

## 0.2.0 (november 2026)

### Nieuw
- **SearchInput**: zoekveld met wisknop en sneltoets-hint.
- **DatePicker** en **Calendar**: datumveld (dd-mm-jjjj) met kalender, volledig met toetsenbord te bedienen. Werkt zoals MUI DateCalendar: view switch (maand jaar ▾) naar jaar- en maandoverzicht, pijlen rechts, dagen buiten de maand standaard leeg, vandaag als ring. Props `views`, `openTo`, `disablePast`, `disableFuture`, `shouldDisableDate`, `showDaysOutsideCurrentMonth`, `fixedWeekNumber`, `yearsPerRow`, `yearsOrder`.
- **Combobox**: select met zoeken en een visual per optie (vlag, avatar, icoon), APG combobox-patroon.
- **Flag** en **CountrySelect** in nieuwe entry `@rbbds/ui/flags`: ruim 250 vlaggen (country-flag-icons, MIT) en landkeuze met Nederlandse namen via Intl. Alleen geladen als je de entry importeert.
- **SelectionCard** en **SelectionCardGroup**: grote radio- of checkbox-opties met titel en toelichting.
- **Stepper**: voortgang in stappen, horizontaal of verticaal.
- **Header** (met mobiel menu), **Sidebar** en **SidebarUser**.
- **Slideout**: zijpaneel op native `<dialog>`.
- **CommandMenu** en `useCommandShortcut`: ⌘K-zoeken over pagina’s en acties.
- **Skeleton** en **Kbd**.
- **Input**: nieuwe props `prefix` en `suffix`.
- **Slider**: handle wordt groter tijdens vasthouden.
- Componentdocumentatie voor alle componenten in Storybook (Documentatie) en Figma (Docs-frames).

### Tokens
- 104 nieuwe component-tokens (o.a. `--search-*`, `--kbd-*`, `--skeleton-*`, `--selection-card-*`, `--stepper-*`, `--header-*`, `--sidebar-*`, `--slideout-*`, `--calendar-*`, `--command-*`, `--slider-handle-size*`, `--input-addon-foreground`, `--calendar-cell-*`, `--calendar-day-border-*`, `--combobox-*`, `--flag-*`). Verwijderd t.o.v. eerdere preview van deze branch: `--calendar-day-surface-today` en `--calendar-day-foreground-today` (vandaag is nu een ring).

### Brands
- Alles wat een merk mag aanpassen staat nu in brand/wl (Figma) en `--wl-*` (CSS): kleuren, fonts, en nieuw `--wl-radius-*`, `--wl-border-width-*`, `--wl-font-weight-*`. De theme-laag verwijst ernaar.
- Stijlen (brand-modes): Iris (standaard, licht afgerond), Forest (hoekig) en Berry (rond), in Figma als mode en in CSS als `:root[data-brand="…"]`. Storybook heeft een Brand-knop in de toolbar.
- Brand builder in Storybook: kies een stijl, merkkleur (schaal 25 t/m 950 wordt berekend in OKLCH, met contrastcheck), lettertypen en logo; download brand-<naam>.css en kopieer de waarden voor Figma.

### Opgelost
- Figma: icoonkleuren in Button-varianten (o.a. Pagination, File upload) waren wit op wit in Light na een icon-swap. De mode staat nu op de base-instance van elke variant.
- Figma: focus ring van Calendar day was onzichtbaar (geen vulling).

## 0.1.0
- Eerste release: tokens, 37 componenten en Storybook.
