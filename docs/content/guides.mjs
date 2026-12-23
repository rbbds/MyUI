// Guides: Getting started for designers and developers, and the versioning policy.
// One source for Storybook (src/docs/guides/*.mdx) and the Figma page "How to use".
// Run `npm run docs:build` after a change. B1 English, short sentences.

export const guides = [
  {
    id: 'designers',
    title: 'For designers',
    intro: 'MyUI in Figma: one library with three styles (Iris, Forest, Berry), Light and Dark, components and page templates. This guide takes you from the first file to your own brand.',
    sections: [
      {
        heading: '1. Add the library to your files',
        steps: [
          'Open MyUI on Figma Community (the link is on myui.nl) and click Open in Figma. Figma puts a copy in your drafts.',
          'Move the copy to your team and publish it as a library: Assets panel > Libraries > Publish.',
          'In your project file, turn the library on: Assets panel > Libraries > MyUI.',
        ],
        note: 'MyUI is free, with an MIT license. The file uses variable modes, so you need a paid Figma plan (Professional or higher). What you can publish depends on your plan. Check the plan details on figma.com.',
      },
      {
        heading: '2. Pick a style and a theme',
        paragraphs: [
          'Select a page or a frame. In the right panel, under Layer, set the modes: ↳ brand (Iris, Forest or Berry, or your own brand) and ↳ theme (Light or Dark).',
          'Components inside that page or frame follow these modes. A mode on a frame wins over the mode on the page.',
        ],
      },
      {
        heading: '3. Use the components',
        bullets: [
          'Insert components from the Assets panel. Change them with the properties in the right panel: variants, text, booleans and icons.',
          'Each component page has an Example frame. Try the properties there, not in the components themselves.',
          'Do not edit the base components or the variants. Layers that start with _ are building blocks. They are hidden in the library on purpose.',
          'Some components have a slot, for example Sidebar, Dropdown menu and Table. Put the matching items in the slot: Nav item, Menu item or Table column.',
        ],
      },
      {
        heading: '4. Colors and text',
        bullets: [
          'The variable picker shows only the base tokens: surface, text and border colors, border width, spacing (gap and padding) and radius. Use these for your own shapes and frames.',
          'All other tokens are already inside the components. You do not need to pick them.',
          'Use the text styles for text. They follow the style and the screen size.',
        ],
      },
      {
        heading: '5. Templates and screen sizes',
        paragraphs: [
          'The Templates page has a dashboard, an account page, a settings page, a shop, a form, log in, sign up, forgot password (with the "check your email" state) and a 404 page. Account and Settings come with a website header and with a Sidebar, for the app after log in. Set the mode ↳ screen-size on a template frame to see it at another breakpoint: Desktop (xl), Desktop (lg), Tablet landscape (md), Tablet portrait (sm) or Mobile (xs).',
          'Screen-size is only for templates and full pages. Leave it on the default for single components.',
        ],
      },
      {
        heading: '6. Your own brand',
        steps: [
          'Make your brand values with the Brand builder in Storybook, or let your AI tool read your brand guide with the myui-brand skill.',
          'Both give you a primary color, an accent color (bright yellow by default) and fonts, with a contrast check.',
          'Optional, only when your brand has them: the exact color of the accent button (for a dark accent with white text), a heading color, a gray tint and your own colors for success, warning, error and information.',
          'Open the variables, go to the collection ↳ brand and add a mode with your brand name. Copy the values from figma-brand.json into that mode.',
          'Set that mode on your pages. All components follow.',
        ],
      },
      {
        heading: 'What a brand can change',
        paragraphs: [
          'Everything a brand can change is in the collection ↳ brand. You do not edit the other collections.',
          'Colors with your own values: brand/color/primary and brand/color/accent (12 steps each).',
          'Colors that follow MyUI until you change them: brand/color/neutral (grays), success, warning, error and info (12 steps each), brand/color/heading (titles in Light) brand/color/accent-solid (the accent button: surface, hover, pressed and text color), and brand/color/primary-solid and primary-solid-dark (the primary button and every other full brand surface, in Light and in Dark). In your mode they are a link to the MyUI default.',
          'A black button next to a colored brand: set the four values of brand/color/primary-solid to black, hover, pressed and white text, and the four of primary-solid-dark to a light button with dark text. Links and tints keep brand/color/primary.',
          'To change one: select the value in your mode, detach the link and type or paste your own color. The other brands keep the default. To go back: link the value again to the same variable in ∙ color, or copy the link from the mode Iris.',
          'Fonts, font weights, radius and border width are in ↳ brand too.',
        ],
      },
      {
        heading: '7. Design with the Figma agent',
        paragraphs: [
          'The MyUI library comes with guidelines: rules the Figma agent reads when it designs with MyUI. It then uses the real components, variables and text styles, instead of drawing its own.',
        ],
        steps: [
          'Turn the library on in your file: Assets panel > Libraries > MyUI.',
          'Open the agent. Click + below the prompt field, go to Libraries and check MyUI. Turning the library on in Assets is not enough: the agent only uses the libraries you check here.',
          'Start on an empty page. The agent copies what is already on the canvas, so old drafts lead to old mistakes.',
          'Write what you need, not how. For example: "Design a settings page for a project management app." You do not have to name MyUI or its components.',
        ],
        note: 'The agent keeps the MyUI name and logo, because the library is white label. In your own copy, put your logo in the components once, and the agent uses it from then on.',
      },
      {
        heading: '8. Updates',
        paragraphs: [
          'Each update comes with a version number and a changelog. Read the changelog first: it says what changed and if you need to do something.',
          'Your copy does not update by itself. Open the new version on Figma Community, move it to your team and publish it.',
          'Did you add your own brand mode? Add it to the new file too, with the values from figma-brand.json. Do this before you swap.',
          'In your project files, use Swap library in the Libraries panel to move to the new file. Then accept the updates in the Assets panel.',
          'See Versioning for what a major, minor or patch update means.',
        ],
      },
      {
        heading: '9. Share your feedback',
        paragraphs: [
          'MyUI is free. Does it help you? Tell us how you use it in GitHub Discussions, in the category Testimonials (github.com/rbbds/MyUI). With your permission, we show your words on myui.nl.',
          'Found a bug or missing something? Open an issue on GitHub. Want to say thanks? You can sponsor the work on GitHub Sponsors. Sponsors do not get extra features or support.',
        ],
      },
    ],
  },
  {
    id: 'developers',
    title: 'For developers',
    intro: '@rbbds/ui is the React version of MyUI: components, design tokens as CSS custom properties, Light and Dark, and TypeScript types. It works with React 18 and newer.',
    sections: [
      {
        heading: '1. Install',
        codeFirst: true,
        code: 'npm install @rbbds/ui lucide-react',
        paragraphs: ['lucide-react is the icon set the components use. Install it too, so you can pass icons to components.'],
      },
      {
        heading: '2. Load the styles and a font',
        codeFirst: true,
        code: "import '@rbbds/ui/styles.css';\nimport '@fontsource-variable/inter';",
        paragraphs: [
          'Import styles.css once, for example in main.tsx. It holds the tokens and the component styles.',
          'Load the fonts yourself. All styles use Inter. Forest also uses Source Serif 4 for titles. You can also set --brand-font-body and --brand-font-title to your own fonts.',
        ],
      },
      {
        heading: '3. Use the components',
        codeFirst: true,
        code: "import { Button, Input } from '@rbbds/ui';\nimport { Plus } from 'lucide-react';\n\nexport function NewProject() {\n  return (\n    <form>\n      <Input label=\"Project name\" required />\n      <Button type=\"submit\" iconLeading={<Plus aria-hidden />}>Create project</Button>\n    </form>\n  );\n}",
        paragraphs: ['Every component has a Docs page in Storybook with its props, states and accessibility notes.', 'For tools and AI assistants: @rbbds/ui/tokens.json has all tokens with their values, types and modes (Design Tokens format). llms.txt in the package explains the layers, the naming and the rules.'],
      },
      {
        heading: '4. Style and theme',
        bullets: [
          'Style: set data-brand="forest" or data-brand="berry" on <html>. Iris needs no attribute.',
          'Theme: set data-theme="dark" on <html>.',
          'A dark section on a light page: set data-theme="dark" on the container, for example a <section>, and give it a background such as var(--color-surface-primary). Every component inside follows: buttons, fields, text. There is no separate button for dark backgrounds. In Figma: set the mode of the theme collection to Dark on the frame.',
          'Screen size: nothing to do. Type and spacing follow the screen width through media queries.',
        ],
      },
      {
        heading: '5. Routing and Next.js',
        codeFirst: true,
        code: "// app/providers.tsx\n'use client';\nimport NextLink from 'next/link';\nimport { LinkProvider } from '@rbbds/ui';\n\nexport function Providers({ children }: { children: React.ReactNode }) {\n  return <LinkProvider component={NextLink}>{children}</LinkProvider>;\n}\n\n// app/layout.tsx\n<body><Providers>{children}</Providers></body>",
        paragraphs: [
          'MyUI links (NavItem, Header, Mega menu, Breadcrumbs, Card, Bottom navigation, Stepper, Document list) render a plain <a href>. Put a LinkProvider around your app and they use the link of your router, so a click does not reload the page. For React Router, map href to to: component={({ href, ...p }) => <RouterLink to={href} {...p} />}.',
          'Next.js App Router: every file in the package starts with \'use client\'. You can import the components in a server component.',
          'Put the LinkProvider in a file of your own that starts with \'use client\', as in the example, and use that in your layout. A server layout cannot pass NextLink to LinkProvider directly: the build then fails with "Functions cannot be passed directly to Client Components".',
        ],
      },
      {
        heading: '6. Your own brand',
        paragraphs: [
          'Make your brand CSS with the Brand builder in Storybook or the myui-brand skill (in node_modules/@rbbds/ui/skills). Load that CSS after styles.css.',
          'Only change --brand-* tokens: colors, fonts, radius, border width and font weight. Spacing and sizes stay the same, so the components keep working.',
          'Headings: --brand-color-heading sets the color of titles in Light (cards, modals, page headers and so on). In Dark titles keep the light text color. For your own headings use color: var(--base-color-foreground-heading).',
          'Grays and status colors are brand tokens too: --brand-color-neutral-*, -success-*, -warning-*, -error-* and -info-* (12 steps each). By default they point to the MyUI grays, green, orange, red and blue. Set them only when your brand has its own. The Brand builder makes the 12 steps from one color.',
          'The accent button uses accent 400 with dark text. Is your accent a dark color? Set --brand-color-accent-solid-surface, -surface-hover, -surface-pressed and -foreground. The Brand builder does this for you with "Use my exact accent color on buttons".',
          'The primary button uses primary 600 with white text. Want its own color, such as black next to a red brand? Set --brand-color-primary-solid-surface, -surface-hover, -surface-pressed and -foreground, and the same four with -dark- for the dark theme (--brand-color-primary-solid-dark-surface and so on). The checked checkbox and radio, the toggle, progress and slider follow. Links, focus and light tints keep the primary color. The Brand builder does this for you with "Give the primary button its own color". For your own text on a brand surface use var(--base-color-foreground-on-brand).',
        ],
        code: '/* The Brand builder writes all 12 steps of every scale. This shows one line per kind. */\n:root {\n  --brand-color-primary-600: #0284c7;\n  --brand-color-accent-400: #facc15;\n  --brand-font-body: "Manrope", system-ui, sans-serif;\n\n  /* Optional */\n  --brand-color-accent-solid-surface: #2f7d5b;    /* exact accent button color */\n  --brand-color-accent-solid-foreground: #ffffff;\n  --brand-color-heading: #36254b;                 /* titles in Light */\n  --brand-color-neutral-900: #1c1722;             /* your own grays */\n  --brand-color-error-600: #c8322f;               /* your own status color */\n}',
      },
      {
        heading: '7. Language and dates',
        codeFirst: true,
        code: 'import { LocaleProvider } from \'@rbbds/ui\';\nimport { nlNL } from \'@rbbds/ui/locales/nl-NL\';\n\n<LocaleProvider locale={nlNL}>\n  <App />\n</LocaleProvider>\n\n// Your own words on top of the locale\n<LocaleProvider\n  locale={nlNL}\n  labels={{ cartSummary: { total: "Totaal excl. btw" } }}\n  texts={{ "cartSummary.title": "Je bestelling" }}\n>\n  <App />\n</LocaleProvider>',
        paragraphs: [
          'All built-in texts are English, and dates, numbers and amounts use en-US.',
          'Put a LocaleProvider around your app to change that for every component at once. MyUI comes with Dutch: nlNL from @rbbds/ui/locales/nl-NL has every built-in text in Dutch (informal, "je") and sets the formats: an amount is € 1.234,56 and a date is 27-11-2026.',
          'Another language: pass only a tag, for example locale="de-DE". The formats change and the texts stay English until you pass your own.',
          'Your own texts go in labels, per component. The key is the name of the component: cartSummary, pagination, datePicker. Single texts, such as a title or a placeholder, go in texts as component.prop.',
          'A locale or labels prop on a component still wins over the provider. Without a provider nothing changes.',
          'Next.js App Router: put the LocaleProvider in your own client component (a file that starts with \'use client\'), next to your other providers. A locale has functions for plurals, and a server component cannot pass functions on.',
        ],
      },
      {
        heading: '8. Props that work the same everywhere',
        bullets: [
          'value, defaultValue and onValueChange: leave value out and the component keeps its own state from defaultValue. onValueChange gets the value. onChange on Input, Select, Textarea, Checkbox, SearchInput, PasswordInput and Slider gets the native event.',
          'Open state: open, defaultOpen and onOpenChange (DropdownMenu, Popover). Modal and Slideout are always controlled.',
          'label: the accessible name of the component itself (Tabs, ButtonGroup, Pagination, Breadcrumbs, Stepper, BottomNavigation, Header, Sidebar). aria-label also works.',
          'locale: the format of dates, numbers and amounts, for example locale="nl-NL". Default: the LocaleProvider, else en-US.',
          'labels: all built-in texts in one object. For example labels={{ close: "Close window" }}.',
          'variant: the look (Tabs underline or pill, VariantPicker color or size). type is only the HTML type (Button) or the kind of input (SelectionCard radio or checkbox).',
          'actions: the slot for buttons or links (Alert, Banner, Card, CartSummary, DescriptionList, DocumentList, EmptyState, Popover).',
          'headingLevel: 2, 3 or 4. Default 2 for page sections (DescriptionList, DocumentList, Checklist, SettingsSection) and dialogs (Modal, Slideout); 3 for parts inside a section (Card, EmptyState, Accordion, FilterGroup).',
          'size: default md. Checkbox, Radio and Toggle default to sm, the size next to body text. AvatarGroup defaults to sm.',
          'className, ref and other HTML attributes go to the root element. Form components forward ref to the input.',
          'A prop that will be removed is first marked as deprecated: your editor shows it crossed out. It is removed in the next major version.',
        ],
      },
      {
        heading: '9. Updates',
        codeFirst: true,
        code: 'npm outdated @rbbds/ui\nnpm install @rbbds/ui@latest',
        paragraphs: ['Read the changelog before you update. A major update can need changes in your code; the changelog lists them under Breaking. See Versioning.'],
      },
      {
        heading: '10. Share your feedback',
        paragraphs: [
          'MyUI is free. Does it help you? Tell us how you use it in GitHub Discussions, in the category Testimonials (github.com/rbbds/MyUI). With your permission, we show your words on myui.nl.',
          'Found a bug or missing something? Open an issue on GitHub. Want to say thanks? You can sponsor the work on GitHub Sponsors. Sponsors do not get extra features or support.',
        ],
      },
    ],
  },
  {
    id: 'ai',
    title: 'Build with AI',
    intro: 'MyUI is made to work with AI coding tools. Give your tool the MyUI docs and a short rules file. It then uses the components and tokens instead of writing its own buttons, colors and spacing. That gives you a result that is consistent, accessible and in your brand, with less code to check.',
    sections: [
      {
        heading: '1. What your AI tool can read',
        paragraphs: ['All files are generated from the same docs as Storybook and Figma, so they stay up to date with every release.'],
        table: {
          head: ['File', 'Where', 'Use it for'],
          rows: [
            ['llms.txt', 'In the package, and https://www.myui.nl/llms.txt', 'How MyUI is built, the rules for generated code, and on the site a list of all components.'],
            ['Component pages', 'https://www.myui.nl/components/<name>.md', 'One component: when to use it, the import, props, behaviour, accessibility and tokens.'],
            ['llms-full.txt', 'In the package, and https://www.myui.nl/llms-full.txt', 'Everything in one file. Good for tools that read one link or one file.'],
            ['tokens.json', '@rbbds/ui/tokens.json', 'Every token with its value per style, theme and screen size.'],
            ['MCP server', 'npx -y @rbbds/mcp (see step 3)', 'Your tool looks up components, docs and tokens itself.'],
          ],
        },
      },
      {
        heading: '2. Add a rules file to your project',
        paragraphs: [
          'Most AI coding tools read a rules file in your project. Save the text below as AGENTS.md in the root of your project and change it to your needs.',
          'Claude Code reads CLAUDE.md: put the line @AGENTS.md in it, or copy the text. Check the docs of your own tool for the file name it reads.',
        ],
        code: "# Rules for AI coding tools\n\nThis project uses MyUI (@rbbds/ui): React components with design tokens.\nDocs for AI tools: https://www.myui.nl/llms.txt (rules and a list of components)\nand https://www.myui.nl/components/<name>.md (one page per component).\n\n## Components\n- Use MyUI components. Do not rebuild a button, input, menu, dialog or list\n  with plain HTML and your own CSS.\n- Import from '@rbbds/ui'. Country select comes from '@rbbds/ui/flags'.\n- Icons come from lucide-react and are passed as props, with aria-hidden.\n- Before you use a component for the first time, read its .md page.\n\n## Styling\n- Never hard-code colors, spacing, radius or font sizes.\n- For your own layout, use semantic tokens: var(--color-*), var(--spacing-*),\n  var(--border-radius-*), var(--text-*).\n- Component tokens (--button-*, --list-*) are for the components themselves.\n- Brand colors and fonts: only override --brand-* tokens.\n\n## Accessibility\n- Every form field has a label. ButtonIcon has an aria-label.\n- Keep focus styles. Check every page with the keyboard (Tab, Enter, Escape).\n- Do not show a state with color alone: add text or an icon.",
        lang: 'text',
      },
      {
        heading: '3. Connect the MCP server',
        paragraphs: [
          'With the MyUI MCP server your AI tool looks things up itself: which component fits, its props and the tokens. You do not have to paste links. It runs on your own computer, only reads its own data and is free. You need Node.js 18 or newer.',
          'Claude Code: run claude mcp add myui -- npx -y @rbbds/mcp in your project. Cursor, VS Code and other tools: add the text below to the MCP config file of your tool.',
        ],
        code: "{\n  \"mcpServers\": {\n    \"myui\": { \"command\": \"npx\", \"args\": [\"-y\", \"@rbbds/mcp\"] }\n  }\n}",
        lang: 'json',
        table: {
          head: ['Tool', 'What it does'],
          rows: [
            ['get_rules', 'How to use MyUI in code.'],
            ['list_components, search_components', 'Find the component for a need, also by a name from another library, like "segmented control" or "drawer".'],
            ['get_component', 'The full docs of one component.'],
            ['get_tokens', 'Tokens by name, with their values per style and theme.'],
          ],
        },
        note: '@rbbds/mcp has the same version number as @rbbds/ui, from 1.15.0.',
      },
      {
        heading: '4. Prompts that work',
        bullets: [
          'Name the components you want: "Build a settings page with MyUI. Use List with a Toggle as control for each setting."',
          'Point to the docs: "Read https://www.myui.nl/components/list.md first."',
          'Ask for tokens: "Use only MyUI tokens for colors and spacing. No hex values."',
          'Start from a template: "Use the MyUI Settings template as the starting point." The templates are in Storybook under Templates.',
          'Ask for a check: "Check that every field has a label and that it works with the keyboard."',
        ],
      },
      {
        heading: '5. In Figma: the Figma agent',
        paragraphs: [
          'The MyUI library in Figma has guidelines for the Figma agent: when to use which component, and the rules for variables, text styles, states and layout. They are generated from the same docs, so Figma, code and your AI tool follow the same rules.',
          'Check the library in the agent itself: click + below the prompt field > Libraries > MyUI. Turning it on in the Assets panel is not enough. Start on an empty page, so the agent does not copy older work on the canvas.',
        ],
      },
      {
        heading: '6. Tools that build a whole app',
        paragraphs: [
          'Some tools build an app from one prompt and have no rules file. Give them the link https://www.myui.nl/llms-full.txt in your first prompt and ask them to install @rbbds/ui. We have not tested every tool, so check the result.',
        ],
      },
      {
        heading: '7. Your own brand',
        paragraphs: [
          'The myui-brand skill sets up your brand: it reads a brand guide or moodboard and sets the --brand-* tokens, with a contrast check. In Figma it can also set the brand modes through a Figma MCP connection. You find it in node_modules/@rbbds/ui/skills/myui-brand.',
        ],
      },
      {
        heading: '8. Check the result',
        steps: [
          'Search the code for hex colors (#) and px values in your own CSS. Replace them with tokens.',
          'Check that components come from @rbbds/ui and are not rebuilt.',
          'Go through every page with the keyboard only: Tab, Enter, Space, Escape.',
          'Switch to Dark and to another style (data-theme, data-brand) and look again.',
        ],
        note: 'AI tools make mistakes. MyUI makes them smaller, but you stay responsible for what you ship.',
      },
    ],
  },
  {
    id: 'building',
    title: 'Building components',
    intro: 'Rules for anyone who adds or changes a component in the Figma file. They keep spacing, click areas and focus the same in every component, and they match the CSS.',
    sections: [
      {
        heading: '1. Variant and base',
        bullets: [
          'A component with states or sizes has a base: _Name (base). The base holds all padding, gaps, radius, borders and effects.',
          'A variant is a wrapper with padding 0 and one base instance in it. A variant only changes properties of the base. It may add a part next to the base, for example the subpages in Mobile nav item, State=Expanded.',
          'Composed components are built from parts and have no single base: for example Tabs, Pagination, Stepper, Sidebar, Calendar, Tooltip and Popover. Simple shapes need no base: Divider, Spinner and Progress bar.',
          'Building blocks start with _. They are hidden in the library.',
        ],
      },
      {
        heading: '2. Padding belongs to the element you click',
        bullets: [
          'A button, row, link, tab or nav item has its own padding. Hover, focus and the click area are then always the same size.',
          'Elements with a fixed size, such as a pagination item, a calendar day or a swatch, have a fixed width and height and center their content.',
          'Never put padding on text. Put the text in an auto layout frame.',
          'A click area is at least 24 px (WCAG). Rows for touch screens, in Mobile nav and Bottom navigation, are 48 px. Menu items, nav items, Command items and Combobox options on desktop are 36 px.',
          'Controls have three heights: 36 px (sm), 40 px (md) and 48 px (lg). This goes for Button, Input, Select and Search input. Button group has one height: 40 px. Quantity stepper has two: 36 px (sm) and 40 px (md). Tag and Badge are 20, 24 and 28 px.',
        ],
      },
      {
        heading: '3. Containers have padding, groups only a gap',
        bullets: [
          'The outer container (panel, sidebar, menu, card) has padding and a gap.',
          'Groups inside it (a list of items, a header, a button row) have padding 0 and only a gap.',
          'Items you click directly next to each other have a gap of 0. The space comes from their own padding, so there is no dead space between click areas.',
          'Use an inset on the container only when a hover surface must not touch the edge. Example: the subpages in Mobile nav.',
        ],
      },
      {
        heading: '4. Indent and alignment',
        bullets: [
          'An indent (sub items, subpages) is padding on the row itself, with its own token. The list around it does not indent.',
          'Content below a heading uses the same horizontal padding token as the heading. Text then lines up under the title.',
          'The page margin is set once, on the outer frame of a template or header. Everything inside has padding 0.',
        ],
      },
      {
        heading: '5. The 4 px grid',
        bullets: [
          'Spacing and radius use steps of 4 px. Half steps (2 px) are fine, for example spacing/1,5 or radius/1,5 = 6 px. Other values are not.',
          'The one exception is a technical offset of 1 px, for example the popover arrow that overlaps the border.',
          'Borders do not count in the layout. In Figma, turn off Include stroke in layout. In CSS, the padding is calc(padding - border width), so a 48 px button stays 48 px.',
        ],
      },
      {
        heading: '6. Focus',
        bullets: [
          'Focus is the effect style Focus ring/default on the base. Use Focus ring/error for destructive actions.',
          'The ring is a shadow, so it does not move the layout. It follows one token for the color: effect-tokens/border/focus. In CSS this is --focus-ring.',
          'The focus color is blue in every brand (info 500 in Light, info 400 in Dark). It does not follow the brand color: people know blue as focus, and it stays clear next to a red error border.',
          'Do not add a focus border or a focus color to a single component. Inputs are the exception: their border also changes color on focus.',
          'Inside a scroll area the ring would be cut off. Use the inset ring there. In CSS this is --focus-ring-inset.',
        ],
      },
      {
        heading: '7. Tokens',
        bullets: [
          'Bind every padding, gap, radius, border width and color to a component token. Component tokens point to the mapped tokens, never to primitives.',
          'Name tokens after the part: mobile-nav-item/sub-padding-horizontal, mega-menu/columns-gap.',
          'Content areas that people fill themselves are slots with a fixed gap token.',
        ],
      },
      {
        heading: '8. Slots before fixed props',
        bullets: [
          'A place for content gets a name and is a slot. In React that is a prop of type ReactNode (badge, meta, aside, actions, children). In Figma it is a native slot. Do not add a prop with one fixed meaning when a slot does the same.',
          'Always use native Figma slots, never a home-made placeholder with an instance swap. Turn clip content off on the slot, so a focus ring or a shadow of the content is not cut off.',
          'Give a slot a Show property that is off by default, and a gap token. Look at Card first: slot Content with Show content.',
          'Buttons, links and fields never go inside a label. A component whose whole surface is a label (Selection card) gets a separate slot outside the label for that content.',
          'Business rules stay in the page. A component gives the slots; which option is recommended or not ideal is decided by the page. Show the whole flow as a pattern story.',
        ],
      },
      {
        heading: '9. Keep it simple',
        paragraphs: ['MyUI is white label: every component must be easy to understand and to restyle. A complex component for one use case does not belong in the library. A company builds that itself, from the simple parts. Ask these questions before you add a prop, a Figma property or a variant.'],
        bullets: [
          'Can a slot that already exists do it? Then write a pattern story and a docs line, and change nothing in the component.',
          'Is it needed in at least two unrelated situations, not for one client?',
          'No numbered booleans (Show item 3, Show item 4). A free list is a slot.',
          'Do not copy the API of another library just to match it.',
          'More than 12 props in React or more than 8 properties in Figma on one component: explain why in the pull request.',
          'A new variant axis multiplies the variants. Add one only when designers choose it often.',
        ],
      },
    ],
  },
  {
    id: 'motion',
    title: 'Motion and effects',
    codeOnly: true,
    intro: 'Motion in MyUI is small and has one job: show that something changed. Figma shows the states of a component, like Hover or Open. How a component moves between those states only exists in code, so this guide is where it is written down.',
    sections: [
      {
        heading: '1. Motion tokens',
        paragraphs: ['Every transition in the library uses these tokens. They are in tokens.css. Figma has no variables for them, because Figma cannot bind a duration or an easing to a layer.'],
        table: {
          head: ['Token', 'Value', 'Use it for'],
          rows: [
            ['--motion-duration-fast', '120ms', 'Small changes: opacity, an indicator.'],
            ['--motion-duration-base', '150ms', 'Color, border and shadow. The default.'],
            ['--motion-duration-moderate', '220ms', 'Bigger changes of a surface.'],
            ['--motion-duration-slow', '320ms', 'Large areas and parts of a page.'],
            ['--motion-duration-move-fast, -base, -moderate, -slow', 'Same values', 'Anything that moves, grows or turns: transform, width, height. These stop with data-motion="reduced".'],
            ['--motion-easing-standard', 'ease', 'A state changes.'],
            ['--motion-easing-enter', 'ease-out', 'Something comes into view.'],
            ['--motion-easing-exit', 'ease-in', 'Something leaves.'],
            ['--motion-distance-sm, --motion-distance-md', '2px, 8px', 'How far something moves: a small lift, a panel that slides in.'],
            ['--motion-scale-media', '1.04', 'How much an image grows on hover (mediaHover="zoom").'],
          ],
        },
        lang: 'css',
        code: ".my-card {\n  transition:\n    box-shadow var(--motion-duration-base) var(--motion-easing-standard),\n    transform var(--motion-duration-move-base) var(--motion-easing-standard);\n}",
      },
      {
        heading: '2. Elevation',
        paragraphs: [
          'Elevation says how far a surface lifts off the page. A component picks a level; the tokens decide how it looks. Card has the prop elevation. Product card (on hover) and the featured Pricing card use a fixed level.',
          'Each level is a shadow plus a light layer under the content. In Light that layer is transparent. In Dark a shadow is hard to see, so the layer makes the surface lighter. Images and text are not covered. In Figma the level is a Shadow effect style plus a second fill layer bound to effect-tokens/elevation/overlay-*.',
        ],
        table: {
          head: ['Level', 'Use it for', 'CSS'],
          rows: [
            ['none', 'A flat surface with only a border.', 'box-shadow: none'],
            ['sm', 'A card in a list or grid. Default of Card.', 'var(--elevation-sm)'],
            ['md', 'A card on hover, or one that floats.', 'var(--elevation-md)'],
            ['lg', 'A highlighted card.', 'var(--elevation-lg)'],
          ],
        },
        lang: 'css',
        code: ".my-panel {\n  background: var(--color-surface-primary);\n  box-shadow: var(--elevation-md);\n}",
      },
      {
        heading: '3. Hover and focus',
        paragraphs: [
          'Card (with href) and Product card react the same way to hover and focus, so hover is never the only signal. Figma shows State Hover and Focus; the other effects below only exist in code.',
        ],
        table: {
          head: ['Prop', 'Value', 'What happens'],
          rows: [
            ['hoverEffect', 'shadow (default)', 'One elevation level up, the title is underlined. Focus: the focus ring with the same surface.'],
            ['hoverEffect', 'lift', 'The same, and the card moves up 2px (--motion-distance-sm). With reduced motion it does not move.'],
            ['hoverEffect', 'none', 'Only the underline of the title, and the focus ring on focus.'],
            ['mediaHover', 'zoom', 'The image grows a little inside its frame (--motion-scale-media). Stops with reduced motion.'],
            ['mediaHover', 'dim', 'The image gets a little darker (--media-hover-dim). Stays with reduced motion: it does not move.'],
          ],
        },
        note: 'Use one image effect per page. Zoom draws the eye; dim helps when text sits on or near the image.',
      },
      {
        heading: '4. Shader effects',
        paragraphs: [
          'Shaders are small programs that draw on the graphics chip. MyUI has two, in a separate entry: @rbbds/ui/effects. An app that does not import it ships none of the code (about 4 kB gzipped when you do). Shaders exist only in code; Figma shows the still version.',
          'They are decoration. The canvas is hidden from assistive technology and takes no clicks. There is always a fallback: a still gradient from the same tokens without WebGL2 or with data-motion="none", and one still frame with reduced motion. A shader pauses when it is off screen or the tab is hidden.',
        ],
        table: {
          head: ['Component', 'What it does', 'Props'],
          rows: [
            ['ShaderBackground', 'A soft background that drifts slowly, behind your content or in the background slot of Hero and CTA section.', 'preset (mesh, grain), intensity (0 to 1), speed (0 stands still), colors (four CSS colors)'],
            ['ShaderImage', 'An image with a soft wave from the pointer on hover. The real img stays in the page. No effect on touch screens.', 'src, alt, preset (ripple), intensity'],
          ],
        },
        lang: 'tsx',
        code: "import { Hero } from '@rbbds/ui';\nimport { ShaderBackground } from '@rbbds/ui/effects';\n\n<Hero\n  title=\"One system, every brand\"\n  background={<ShaderBackground preset=\"mesh\" />}\n/>",
        bullets: [
          'The default colors are the tokens --shader-color-1 to --shader-color-4. They follow brand and theme and are soft on purpose: body text and brand-colored links keep a contrast of 4.5:1 on each of them.',
          'With your own colors you check the contrast of the text yourself.',
          'Use at most two shaders on a page, and never on a button, a field or another control.',
          'An image from another site only gets the effect when that site allows it (CORS). Otherwise you see the plain image.',
        ],
      },
      {
        heading: '5. Four patterns',
        paragraphs: ['Components do not invent their own motion. They use one of these four.'],
        table: {
          head: ['Pattern', 'What changes', 'Tokens'],
          rows: [
            ['State', 'Hover, selected, focus: color, border, shadow.', 'duration-base, easing-standard'],
            ['Appear', 'A panel, toast or message comes into view.', 'duration-move-moderate, easing-enter. Leaving: duration-fast, easing-exit.'],
            ['Expand', 'An Accordion or Step list opens; a chevron turns.', 'duration-move-base or -moderate, easing-standard'],
            ['Busy', 'A spinner or skeleton that keeps going.', 'Own fixed loop speed.'],
          ],
        },
      },
      {
        heading: '6. Less motion: data-motion',
        paragraphs: [
          'Set data-motion on the root element, or on a part of the page, like data-theme. The default is full.',
          'The system setting of the user always wins. With "reduce motion" turned on in the operating system, transitions stop, whatever data-motion says. A site can lower motion, but never turn it back on for someone who asked for less.',
        ],
        table: {
          head: ['Value', 'What happens'],
          rows: [
            ['full', 'Everything moves as designed.'],
            ['reduced', 'Nothing moves, grows or slides (distances 0, scale 1). Color, border, shadow and opacity keep their short transition. A spinner keeps turning; the shine of a skeleton stops.'],
            ['none', 'No transitions and no animations.'],
          ],
        },
        lang: 'html',
        code: '<html data-theme="light" data-motion="reduced">',
      },
      {
        heading: '7. In your own components',
        paragraphs: ['Use useReducedMotion for motion that CSS cannot handle, like smooth scrolling. It follows the system setting and data-motion. In an event handler, use getMotionPreference(element).'],
        lang: 'tsx',
        code: "import { useReducedMotion } from '@rbbds/ui';\n\nfunction BackToTop() {\n  const reduced = useReducedMotion();\n  return (\n    <button onClick={() => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })}>\n      Back to top\n    </button>\n  );\n}",
      },
      {
        heading: '8. Rules',
        bullets: [
          'Motion is never needed to understand something. Every state also works without it.',
          'Hover is never the only signal. Focus shows the same change, plus the focus ring.',
          'A transition does not move text or change the layout around it.',
          'No flashing, and nothing that keeps moving next to text someone is reading, except a short busy indicator.',
          'A brand can change the pace by setting the motion tokens in its own brand file.',
        ],
        note: 'In Storybook, use the Motion button in the toolbar to see every component with full, reduced or no motion.',
      },
    ],
  },
  {
    id: 'configurator',
    title: 'Product configurator',
    codeOnly: true,
    intro: 'The Product configurator template is a product page where a visitor composes a product step by step: choices, a file, a quantity and a price that follows along. It is template code, not a component: copy src/templates/configurator and connect your own data. This guide explains the parts, the state object and the events.',
    sections: [
      {
        heading: '1. What it is made of',
        paragraphs: ['There is no Configurator component. The page is built from library components, so you can change the order, leave parts out or add your own.'],
        table: {
          head: ['Part', 'Component', 'What it does here'],
          rows: [
            ['Steps', 'Step list', 'One step per choice, with a status, the chosen value and the price effect.'],
            ['Colour', 'Variant picker with names', 'Swatches with a name, and a reason when an option is not available.'],
            ['Options', 'Selection card', 'One option per card, with price effect, extra delivery time and "Recommended".'],
            ['Quantity', 'Tier pricing table and Quantity stepper', 'Volume prices and the hint for the next tier.'],
            ['Logo', 'Media tile', 'Choose an earlier file or upload one. The result of the check is on the tile.'],
            ['Warnings and suggestions', 'Alert', 'Always with a reason and two ways out.'],
            ['Price', 'Price breakdown', 'Indicative, calculating, final or unavailable.'],
            ['Small screens', 'Action bar', 'Total and main action stay in view.'],
          ],
        },
      },
      {
        heading: '2. Files',
        table: {
          head: ['File', 'Content', 'Change it?'],
          rows: [
            ['model.ts', 'Types, the state object, the events and the rules. No React, no UI.', 'Rarely. Has its own tests (model.test.ts).'],
            ['products.ts', 'Mock products, mock price service, mock file check.', 'Yes: replace by your own data and requests.'],
            ['Configurator.tsx', 'The page. Reads the state, sends events.', 'Yes: layout, texts, which component per kind of step.'],
          ],
        },
      },
      {
        heading: '3. A product is data',
        paragraphs: [
          'A product is a list of steps. A step has a kind (swatch, radio, tiles, quantity, file or text) and options. The order of the list is the order on the page, so "logo first" is the same product with the steps in another order.',
          'Rules are part of the data: an option can require values of other steps (requires), a step can wait for other steps (dependsOn), and both carry the reason that the visitor reads.',
        ],
        lang: 'ts',
        code: "const sides: StepDef = {\n  id: 'sides', title: 'Print sides', kind: 'tiles', priceRelevant: true, assume: 'single',\n  options: [\n    { id: 'single', label: 'Single-sided' },\n    { id: 'double', label: 'Double-sided', priceEffect: 0.3,\n      requires: { values: { print: ['1', '2', '4'] }, reason: 'Not available with full colour.' } },\n  ],\n};",
      },
      {
        heading: '4. The state object',
        paragraphs: ['All state is in one object that you can store, send or log as JSON. The status of a step is not stored: stepStatus(product, state, stepId) derives it, so it cannot get out of sync.'],
        table: {
          head: ['Field', 'Content'],
          rows: [
            ['productId', 'Which product this state belongs to.'],
            ['values', 'The chosen value per step id.'],
            ['open', 'The ids of the open steps.'],
            ['review', 'Steps whose choice no longer fits, with the reason. The value is kept until the visitor chooses again.'],
            ['locked', 'Steps that cannot be changed, with the reason.'],
            ['missing', 'Required steps that were still empty when the visitor clicked the action.'],
            ['checks', 'Checks per step: running, ok, warning or unknown, the message, and whether a warning was accepted.'],
            ['suggestions', 'Proposed values with a reason: proposed, accepted or dismissed.'],
            ['price', 'Status (calculating, indicative, final, unavailable), amounts, lines and the assumptions behind an indicative price.'],
            ['submitting', 'True while the action is being sent.'],
          ],
        },
      },
      {
        heading: '5. Events',
        paragraphs: ['The state only changes through reduce(product, state, event). Every event also goes to onEvent with the state after it. Use that for analytics, or to let an assistant follow along.'],
        table: {
          head: ['Event', 'When'],
          rows: [
            ['step_opened, step_closed', 'The visitor opens or closes a step.'],
            ['option_chosen', 'A value is chosen. Dependent choices that no longer fit go to review, the price is requested again.'],
            ['value_cleared', 'A value is removed.'],
            ['check_started, check_finished', 'A check on a step runs and returns ok, warning or unknown.'],
            ['warning_shown, warning_accepted', 'A warning is visible, and the visitor continues anyway.'],
            ['suggestion_proposed, suggestion_accepted, suggestion_dismissed', 'A value is proposed. Only acceptance changes the value.'],
            ['price_requested, price_received', 'The price service is asked and answers. An answer for older choices is ignored.'],
            ['action_clicked', 'The main action or the quote request. Missing steps are marked and the first one opens.'],
            ['submit_started, submit_finished', 'The configuration is sent.'],
          ],
        },
        lang: 'tsx',
        code: "<ProductConfigurator\n  product={product}\n  urlParam=\"c\"\n  onEvent={(event, state) => analytics.track(event.type, { product: state.productId })}\n/>",
      },
      {
        heading: '6. Behaviour that is fixed',
        bullets: [
          'The main action is never disabled. With a step missing, a click opens that step and says what is needed.',
          'A click while the price or a check is running waits for the result and then sends once. With no price available nothing is added.',
          'A warning does not block. It gives the reason and two ways out: fix it, or continue.',
          'Nothing changes silently. A choice that no longer fits is kept and marked "choose again", with the reason.',
          'A suggestion is a proposal. The value only changes when the visitor accepts it.',
          'An indicative price says what it assumes. Unknown is shown as unknown, not as approved.',
          'The choices can be kept in the URL (urlParam), so a reload or a shared link restores them. serialize and parse do this.',
        ],
      },
      {
        heading: '7. Connect your own data',
        steps: [
          'Describe your products as ProductDef (section 3).',
          'Replace quote() by a request to your price service. Return a PriceResult; return available: false when there is no price.',
          'Replace checkFile() by your file check. Return ok, warning or unknown per check, with a message.',
          'Handle submit_started in onEvent, or replace the mock submit in Configurator.tsx by your cart or quote request.',
        ],
        note: 'The scenarios are in Storybook under Templates / Product configurator: first visit, everything chosen, warning at logo, choice became invalid, price unavailable, edit existing, locked fields and mobile.',
      },
    ],
  },
  {
    id: 'versioning',
    title: 'Versioning',
    intro: 'MyUI uses semantic versioning (major.minor.patch) for the React package and the Figma file. Both get the same number, so you always know which Figma file matches which package.',
    sections: [
      {
        heading: 'What a number means',
        table: {
          head: ['Update', 'Example', 'What changes', 'What you do'],
          rows: [
            ['Patch', '1.0.0 to 1.0.1', 'Fixes. No change in props, tokens or Figma properties.', 'Update. Nothing else.'],
            ['Minor', '1.0.0 to 1.1.0', 'New components, props, variants or tokens. Old ones keep working.', 'Update. Use the new parts when you want.'],
            ['Major', '1.0.0 to 2.0.0', 'Breaking changes: a prop, token, variant or component is renamed or removed.', 'Read Breaking in the changelog and change your code or files.'],
          ],
        },
      },
      {
        heading: 'Breaking changes',
        bullets: [
          'React: a removed or renamed prop, component, export or CSS custom property, or a changed default that changes how a page looks or works.',
          'Figma: a renamed or removed component, variant or property. Instances can lose their overrides after such a change.',
          'Before a breaking change, the old name stays for at least one minor version and is marked as deprecated in the changelog. A major version comes with a migration guide.',
        ],
      },
      {
        heading: 'Update from 1.x to 2.0',
        paragraphs: ['Version 2.0 removes the old names of props that were deprecated in 1.x. The look, the tokens and the Figma components stay the same. In Figma you do not have to change anything.'],
        bullets: [
          'The list of old and new names is in MIGRATION-2.0.md, in the npm package and on GitHub.',
          'Do you build with AI? Give your assistant this prompt: "Update this project to @rbbds/ui 2.0.0. Read node_modules/@rbbds/ui/MIGRATION-2.0.md first, change every old name, run the type check and list what you are not sure about."',
          'Check one thing by hand: onChange on SearchInput, PasswordInput and Slider now gets the native event, not the value.',
        ],
      },
      {
        heading: 'Not breaking',
        bullets: [
          'New components, props, variants, properties and tokens.',
          'Small visual fixes that make a component match its design, and better contrast. A size correction of up to 2 px counts as a small fix.',
          'Changes in Storybook, docs, examples and templates.',
        ],
      },
      {
        heading: 'Changelog',
        paragraphs: ['Every release has a section in CHANGELOG.md with Breaking, New, Changed and Fixed. In the Figma file, the How to use page shows the version and the Changelog page lists the changes.'],
      },
    ],
  },
  {
    id: 'licenses',
    title: 'Third-party licenses',
    intro: 'MyUI is made by Robert Trimp. The Figma file and the React library both use the MIT license. MyUI also uses icons, flags and fonts made by others. Their licenses allow commercial use. Keep these notices when you copy, share or sell MyUI files.',
    sections: [
      {
        heading: 'What MyUI uses',
        table: {
          head: ['Part', 'License', 'Where'],
          rows: [
            ['Lucide icons', 'ISC (some icons MIT, from Feather)', 'Icons in Figma, lucide-react in code'],
            ['Country flag icons', 'MIT', 'Flag and Country select in code'],
            ['Inter', 'SIL Open Font License 1.1', 'Text in all styles'],
            ['Source Serif 4', 'SIL Open Font License 1.1', 'Titles in the style Forest'],
            ['Roboto Mono', 'SIL Open Font License 1.1', 'Code text in Figma'],
          ],
        },
        note: 'The npm package does not include Lucide, the flags or the fonts. You install them yourself, and each package comes with its own license file.',
      },
      {
        heading: 'MyUI (MIT)',
        paragraphs: [
          'Copyright (c) 2026 Robert Trimp. This license covers the MyUI Figma file and the React library @rbbds/ui.',
          "Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the 'Software'), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:",
          "The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.",
          "THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.",
        ],
      },
      {
        heading: 'Lucide icons (ISC)',
        paragraphs: [
          'Copyright (c) 2026 Lucide Icons and Contributors. lucide.dev',
          "Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby granted, provided that the above copyright notice and this permission notice appear in all copies.",
          "THE SOFTWARE IS PROVIDED \"AS IS\" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.",
        ],
      },
      {
        heading: 'Feather icons in Lucide (MIT)',
        paragraphs: [
          'Copyright (c) 2013-present Cole Bemis. Some Lucide icons come from the Feather project and use this license.',
          "Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the 'Software'), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:",
          "The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.",
          "THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.",
        ],
      },
      {
        heading: 'Country flag icons (MIT)',
        paragraphs: [
          'Copyright (c) 2020 @catamphetamine. Package country-flag-icons.',
          "Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the 'Software'), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:",
          "The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.",
          "THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.",
        ],
      },
      {
        heading: 'Fonts (SIL Open Font License 1.1)',
        bullets: [
          'Inter: Copyright 2016 The Inter Project Authors (github.com/rsms/inter).',
          "Source Serif 4: Copyright 2014 - 2023 Adobe (adobe.com), with Reserved Font Name 'Source'. Source is a trademark of Adobe in the United States and other countries.",
          'Roboto Mono: Copyright 2015 The Roboto Mono Project Authors (github.com/googlefonts/robotomono).',
        ],
        paragraphs: ['The fonts below use the SIL Open Font License 1.1. The full text is at openfontlicense.org. You can use them in any project, also a commercial one. You cannot sell the fonts on their own.'],
      },
    ],
  },
];

// Figma changelog: shown on the page "📝 Changelog" in the Figma file. Newest first.
export const figmaChangelog = [
  {
    version: '2.0.0',
    items: [
      'You do not have to change anything in your Figma files. Components, variants, properties, variables and styles are the same as in 1.21.0.',
      'The number is new because the React package removes old names of props. Figma and React always have the same version number.',
      'Docs frames: every component page has the same text as Storybook again. Step list, Media tile, Price breakdown and Action bar now have a Docs frame too.',
      'How to use: new section Design with the Figma agent in For designers, and Update from 1.x to 2.0 in Versioning.',
    ],
  },
  {
    version: '1.21.0',
    items: [
      'Checkout options: new example Payment methods. The cost in Aside, a gray placeholder for the logo (Show aside media), a short explanation in Meta and a link in the Content slot of the chosen option.',
      'Checkbox: new frame Nested checkboxes in the example. A parent with indented children. Copy the frame and change the labels and the Checked state.',
      'Selection card: the title hugs its text. It had a fixed width of 84px and wrapped when it was longer.',
      'Table cell: the Checkbox property works again in Loading and in the Hover variants.',
      'Rating: removed the properties Show rating star 3, 4 and 5. They were always on. Stars sets the number of stars.',
      'A dark section on a light page: set the mode of the theme collection to Dark on the frame. There is no separate button for dark backgrounds.',
      'Guide Building components: new section Keep it simple, with six questions to ask before you add a property or a variant.',
    ],
  },
  {
    version: '1.20.0',
    items: [
      'Form fields: new state Success (Input, Select, Textarea, Multi-select) and Read-only (Input, Textarea). Password input and Copy input get them through their Input.',
      'Form fields: Orientation on the base of each field (Vertical, Horizontal). Horizontal puts the label to the left, 200px wide. Select the nested base in an instance to change it.',
      'New component Text: one Style per text style (Display, H1–H5, Paragraph, Small, Caption, Link paragraph, Link small, Code). The text stays when you switch Style. Docs say when to use each style.',
      'Links: new text style Body/Link/Small and the color base-tokens › color › foreground › link. A link in a sentence: select the words, choose the link style, choose the link color. Example frame on the page Text.',
      'Every variant where the choice matters now says when to choose it (Selected variant > Description). Every component links to its Storybook docs page.',
      'Cart item: slots Status, Details and Extra actions, texts Meta and Price note, each with a Show boolean (off by default). For a configured product.',
      'Product card: Description under the title and a second badge. Price shows "From", "per piece" and "excl. VAT" through the nested _Price (base).',
      'Card and Feature item: new variant property Align (Left, Center).',
      'Badge: new variant property Style (Subtle, Outline, Solid). Solid is for labels on a photo.',
      'Filter group: new Type Color (Open, Closed). Each color is a Swatch option from Variant picker with its name below; set State=Selected on the swatch for a chosen color.',
    ],
  },
  {
    version: '1.19.0',
    items: [
      'Library guidelines for the Figma agent: eight files with the rules of MyUI (Library > Manage guidelines). The agent uses them when MyUI is checked in its Libraries menu.',
      'Component descriptions are now all in English (43 were in Dutch, Pagination had none). Descriptions of page parts start with when to use them, so the agent picks the component instead of drawing its own.',
      'Shader effects (moving backgrounds and an image effect) are new in code, in @rbbds/ui/effects. Hero and CTA section have a background slot in code. Figma shows them without the effect.',
    ],
  },
  {
    version: '1.18.0',
    items: [
      'Card: the axis Type (Default, Elevated) is now Elevation (Sm, Md, Lg, None), and there is a new axis State (Default, Hover, Focus). Existing instances keep their look. Hover lifts one level and underlines the title; Focus shows the focus ring with the same surface.',
      'Elevation: each level is a Shadow effect style plus a light fill layer under the content. The layer is transparent in Light and makes the surface lighter in Dark, where a shadow is hard to see. Product card Hover and Focus and the featured Pricing card use it too.',
      'Variant picker: new boolean Show label on the base, to hide the label row when a heading above already names the group.',
      'Product configurator template: the Next button in the steps is Secondary.',
      'New variables: effect-tokens/elevation/overlay-sm, md and lg (mapped), effects/elevation/overlay-* (theme) and the primitive alpha/white-8.',
      'Motion, hover effects such as lift and image zoom, and shaders only exist in code. The guide Motion and effects in Storybook explains them.',
    ],
  },
  {
    version: '1.17.0',
    items: [
      'New component Price breakdown (E-commerce): what a configured product costs and what the price is made of. Status Indicative, Calculating, Final and Unavailable. A slot for the lines, price per piece, the total with and without VAT, and a slot for the actions. With _Price breakdown line and an Example in Light and Dark.',
      'New component Action bar (E-commerce): a bar at the bottom of a small screen with a label, a hint, the amount and the main action. Status Ready, Incomplete, Calculating, Unavailable and Processing. With an Example in a phone frame in Light and Dark.',
      'New template Product configurator on the Templates page: Desktop (gallery, steps and a price column) and Mobile (one column with the Action bar). Built from Step list, Variant picker, Media tile, Tier pricing table, Price breakdown and Action bar.',
      'New variables: component-tokens/e-commerce/price-breakdown/* (23) and component-tokens/e-commerce/action-bar/* (14).',
    ],
  },
  {
    version: '1.16.0',
    items: [
      'New component Step list (Content): Step list with an Items slot, and Step list item with nine statuses (To do, Current, Complete, Warning, Error, Review, Loading, Disabled, Locked), closed and open, Hover and Focus. Slots Aside, Content and Footer. With an Example in Light and Dark. For a product configurator, a checkout on one page or a request form.',
      'New component Media tile (Content): choose a file from a set, with a Preview slot, a radio, the file name, a remove button and a status line (None, Uploading, Checking, Approved, Warning, Unknown, Error). Also Media tile upload and Media tile group. With an Example in Light and Dark.',
      'Variant picker: new axis Names. With Names=True the name is below each color, and the reason below one that is not available. New line Reasons below the options, and new _Swatch option.',
      'File upload item: new states Warning and Unknown, and a status line with an icon and text in the base (Show status, Status text).',
      'New variables: component-tokens/content/step-list/* (47), component-tokens/content/media-tile/* (35), four for Variant picker and five for File upload item.',
      'Text layers in Step list, Media tile and List use text styles.',
    ],
  },
  {
    version: '1.15.0',
    items: [
      'New component List (Data display): List with Style Card and Plain and an Items slot, List item with State Default, Hover, Focus, Selected and Disabled, slots Leading and Trailing, and Show description, chevron and divider. With an Example in Light and Dark and a Docs frame.',
      'New variables component-tokens/data-display/list/* (25).',
      'New template Settings: Desktop, Mobile and Sidebar. Account also has a Sidebar version, for an app after log in.',
      'Table: a header cell with a checkbox is 40 px, like the other header cells, so the rows of the checkbox column line up again. The sort icon of Sort=Descending is 16 px. In State=Selected the header checkbox is Indeterminate.',
      'Button group: the description and the Docs frame say it is also called a segmented control.',
      'How to use: new guide Build with AI.',
    ],
  },
  {
    version: '1.14.0',
    items: [
      'New component Multi-select (Form inputs): State Placeholder, Filled, Focus, Open, Error and Disabled. Chosen options are Tag instances in the field (Show tag 1 to 3, exposed instances); the field grows to more lines.',
      'New variables component-tokens/forms/multi-select/tag-gap and row-gap.',
      'Combobox: the Docs frame links to Multi-select.',
    ],
  },
  {
    version: '1.13.0',
    items: [
      'New category Marketing with Hero, Feature item, Pricing card, Testimonial, Stat, Icon list and CTA section, each with an Example and a Docs frame.',
      'New components in Utilities: Code block (variant Show label; without a label the copy button sits in the corner of the code) and Skip link.',
      'Section header: properties Align (Left, Center) and Size (md, lg), and an optional Eyebrow. Center has its own base.',
      'Chart: types Area, Stacked column and Pie. Metric card: Show sparkline.',
      'Footer: a Container layer with a max width (footer/max-width).',
      'Templates: Log in, Sign up, Forgot password (with Check your email), Not found (404) and Marketing.',
      'New variables: component tokens for all of the above, responsive-components/hero/media-height and media-height-split, the auth container width, and a monospace chain (brand/font/mono, Roboto Mono) with the text style Body/Code/Regular.',
    ],
  },
  {
    version: '1.12.0',
    items: [
      'New component Carousel (Content): a row of slides with previous and next buttons and dots or a counter. Properties Controls (Below, Header), Breakpoint, Indicator and Position, and a native Slides slot.',
      'New component Section header (Navigation): title, description and actions above a block on a page. Properties Breakpoint and Divider.',
      'New component Footer (Navigation): Type Columns or Simple, with a native Columns slot and _Footer link (Default, Hover, Focus).',
      'New component Chart (Data display): Type Line, Bar, Stacked bar, Donut and Progress, with _Chart legend item (Series 1 to 6, Remainder).',
      'New variables color/chart/series-1 to series-6 and color/chart/remainder in ↳ theme. They point to the brand scales (primary, accent and neutral), so a brand gets its own chart colors. Each has a contrast of at least 3:1 with the page.',
      'New component tokens for carousel, section-header, footer and chart, and the variables breakpoint/carousel, breakpoint/section-header and breakpoint/footer.',
      'Text styles: 267 text layers that had the typography variables but no text style now have the matching style applied.',
    ],
  },
  {
    version: '1.11.0',
    items: [
      'New brand variables brand/color/primary-solid and brand/color/primary-solid-dark (surface, surface-hover, surface-pressed and foreground): a brand can give the primary button its own color, such as black next to a colored brand, with its own values for Dark. Iris, Forest and Berry keep primary 600, 700 and 800 with white text.',
      'Every full brand surface follows these variables: the primary button, the checked checkbox and radio, the toggle, progress, slider, stepper and the selected day in the calendar. Links, focus and light tints keep brand/color/primary.',
      'New variable color/foreground/on-brand in ↳ theme, and base-tokens/color/foreground/on-brand: text and icons on a full brand surface. Eight component tokens use it instead of on-solid. on-solid stays white, for the destructive button and the notification count.',
      'Toggle: new token toggle/knob-on. The knob follows on-brand when the toggle is on, so it stays visible on a light track.',
      'Nothing changes in how the file looks until you change the new variables.',
    ],
  },
  {
    version: '1.10.0',
    items: [
      'Selection card has a native Badge slot next to the title (Show badge), a Meta text below the explanation (Show meta) and a native Content slot below the option (Show content). All off by default.',
      'File upload has a native Files slot below the drop zone with File upload items in it (Show files, off by default). You no longer place File upload items yourself.',
      'File upload item has native slots Media, Actions and Content, a Show icon property and the new state Processing (a spinner with a text). In Complete the remove button stays, and the done icon lines up with the buttons.',
      'Clip content is off on all native slots in the file, so a focus ring or a shadow of the content is not cut off.',
      'New token selection-card/badge-gap.',
    ],
  },
  {
    version: '1.9.0',
    items: [
      'New page Tier pricing table: the unit price per quantity tier for bulk orders. The component has Density, State (Default, Loading) and Saving. The base components are _Tier row, _Tier header and _Tier row skeleton. 7 new tokens under e-commerce/tier-pricing; the rest of the look comes from the table tokens.',
      'Price has the properties Prefix, Show prefix, VAT and Show VAT (off by default). The default text of Suffix is "per piece".',
      'Quantity stepper has the properties Hint and Show hint (off by default). The number field has a minimum width and grows with the number.',
      'Add to cart has the properties Quantity hint, Show quantity hint, Show secondary action, Secondary hint and Show secondary hint. The new parts are off by default.',
      'Fixed: the icon in the Add to cart button, and in the disabled button of Product card (Horizontal, Sold out), now has the same color as the text.',
    ],
  },
  {
    version: '1.7.0',
    items: [
      'The focus color is blue in every brand: color/border/focus points to info 500 (Light) and info 400 (Dark) instead of the brand color. The focus ring, the focus border of Input and Verification code, and the active line of Menu item and Command item follow.',
      'The effect style Focus ring/brand is now called Focus ring/default. Layers that use it stay linked.',
    ],
  },
  {
    version: '1.6.0',
    items: [
      'New brand variable brand/color/heading: the color of titles in Light. It points to neutral 900 by default. In Dark titles use neutral 50. 24 title tokens (card, modal, page header, alert and more) now use color/foreground/heading. New base token color/foreground/heading for your own headings.',
      'New brand variables brand/color/neutral, success, warning, error and info (12 steps each). They point to ∙ color by default. Replace the alias with a color in the mode of your brand to give that brand its own grays or status colors. ↳ theme now points to these instead of to ∙ color.',
      'Dark: the primary and the destructive button get darker on hover and while pressed (steps 700 and 800), like in Light. White text on hover was below 4.5:1. The checked checkbox and radio, the toggle and the Bottom navigation action follow on hover.',
      'Button, Button destructive and Button icon have State=Pressed, in the column after Hover. New tokens button/<hierarchy>/surface-pressed, foreground-pressed and border-pressed.',
      'New brand variables brand/color/accent-solid/surface, surface-hover, surface-pressed and foreground: a brand can give the accent button its exact color and text color. Iris, Forest and Berry keep accent 400 with dark text.',
    ],
  },
  {
    version: '1.5.0',
    items: [
      'New tokens tab/indicator-width and avatar/status-ring-width: the line under the selected tab and the ring around the avatar status dot. The status ring is 2 px (was 1.5 px).',
      'Close button has State=Focus (xs, sm, md).',
    ],
  },
  {
    version: '1.4.0',
    items: [
      'New states: Date picker Disabled, Quantity stepper At maximum, Table header cell Focus.',
      'Nav item: the ring around the indicator dot is 2 px. Cart button: the count uses the 12 px text size.',
      'New Docs frame for Close button. The Docs frames of Table, Date picker, Mega menu and Quantity stepper are updated.',
    ],
  },
  {
    version: '1.3.0',
    items: [
      'The variable picker shows only the base tokens: surface, text and border colors, border width, spacing (gap and padding) and radius. Component tokens no longer show in the picker; they stay bound inside the components.',
      'New base tokens: spacing (2 to 80 px) and radius for control, containers and overlays, plus full. Radius follows the brand.',
    ],
  },
  {
    version: '1.2.0',
    items: [
      'Button group and Pagination: the current option has a 2 px ring and a background in the brand color. Before, only a light gray background showed it.',
    ],
  },
  {
    version: '1.1.0',
    items: [
      'New: Mega menu (panel with 2 to 4 columns and a featured block), Mobile nav (accordion for the mobile menu) and Header Show search.',
      'New states: _Header nav item Expanded and Has menu, _Mega menu link Current, _Mobile nav sublink, Input Error empty, Date picker Error, Quantity stepper Focus value and Focus button, _Field action Focus, Button group Disabled.',
      'Focus: effect style Focus ring/inset. A field shows one focus ring at a time. Focus states have a fill so the ring renders.',
      'Search input: the clear button is a _Field action (24 px with a 20 px icon). The base is Fill, so instances can be narrower than 320 px.',
      'Component tokens are grouped in category folders (component-tokens/<category>/...). Unbound and duplicate tokens are removed: every component token is bound in Figma and used in code.',
      'Control borders are lighter (color/border/control) and still WCAG. Checkbox and Radio follow the line height of their label.',
      'Close button, Checkbox group, Radio group and Selection card group are components. Docs frames are regenerated on every component page.',
      "Code: LinkProvider for router links, 'use client' for Next.js and labels on every component. Old props still work until 2.0.0.",
    ],
  },
  {
    version: '1.0.0',
    items: [
      'New page How to use with guides for designers and developers, and the versioning policy.',
      'Every component page has an Example frame to try the properties.',
      'Building blocks start with _ and are hidden in the library: for example _Step, _Tab, _Breadcrumb item and _Bottom nav item.',
      'Only the base tokens show in the variable picker. There are 26: surface, text and border colors, plus accent, warning and info.',
      'Button has Hierarchy=Accent for the action that sells. The accent is bright yellow with dark text in every style. Add to cart uses it.',
      'New component Bottom navigation, with an optional raised center action.',
      'Stepper has Orientation=Compact. Pagination has Breakpoint=Mobile. Slider has Position=Start, Middle, End.',
      'Templates: dashboard, account, shop and form. They follow ↳ screen-size: below Tablet landscape the sidebar makes way for a header and Bottom navigation.',
      'All example texts are English, with en-US dates and amounts.',
    ],
  },
];
