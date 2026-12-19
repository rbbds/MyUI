// Hand-written rules for the Figma library guidelines: the files the Figma agent reads when it designs with MyUI.
// The component rules are generated from the component docs by scripts/docs/build-figma-guidelines.mjs.
// Write rules, exceptions, common mistakes and how to choose. Keep it short: every line is read on every prompt.

export const foundations = `# MyUI: rules for designing with this library

MyUI is a white label design system. One library, several brands, each in Light and Dark. Follow these rules in every design.

## Always

- Build screens from MyUI components. Do not draw your own button, input, card, table or menu when MyUI has one.
- Insert a component and change it with its properties: variants, text, booleans, icon swaps and slots. Never detach an instance.
- Never use, edit or copy a layer whose name starts with an underscore, like \`_Card (base)\`. Those are building blocks inside the components.
- Use the text styles for every text layer. Do not set a font size, weight or line height by hand.
- Use variables for every color, spacing, radius and border width. Never type a hex color or a loose number.
- Use auto layout for every frame. Space items with gap and padding, never with spacer frames or empty layers.
- Keep everything on the 4px grid. Half steps (2px, 6px) exist only where a variable has them.
- Write example text in plain English (B1 level) and keep it generic. No lorem ipsum. No real company or person.

## Page parts: always these components

Before you draw a frame for a part of a page, check this list. If the part is here, insert the component. Never rebuild it from frames, text and Nav items.

- Side navigation of an app: Sidebar. Put Nav item instances in its slot. Do not build a sidebar from a frame.
- Top bar of a website: Header. Bottom of a website: Footer.
- Navigation on a phone: Bottom navigation or Mobile nav.
- Path to the current page: Breadcrumbs.
- Title of a page with its actions: Page header. Title of a section: Section header.
- Switching views on one page: Tabs.
- A group of settings: Settings section with Setting row.
- A dialog: Modal on Modal backdrop. A side panel: Slideout.
- Rows of data: Table. A list of items with an action: List.
- A block of content in a grid: Card. A number with a trend: Metric card.
- Product photos: Product gallery. Stars and review count: Rating. A price: Price. In stock or sold out: Stock indicator.
- Color or size choice of a product: Variant picker. Amount: Quantity stepper. Buying: Add to cart.
- A product in a grid: Product card inside Product grid.
- Cart rows and totals: Cart item and Cart summary.
- No content yet: Empty state. Loading: Skeleton or Spinner. A message: Alert, Banner or Toast.

Only draw your own frame for layout: columns, sections and spacing around components.

## Brand and theme

- Set the look with variable modes on the page or the top frame, not with overrides on layers.
- \`↳ brand\`: Iris, Forest or Berry, or the brand the team added. Use one brand per screen.
- \`↳ theme\`: Light or Dark. To show both, place two frames next to each other, each with its own mode.
- \`↳ screen-size\`: only on full pages and templates. Desktop (xl), Desktop (lg), Tablet landscape (md), Tablet portrait (sm), Mobile (xs). Leave it on the default for a single component.
- Do not edit the variable collections. A brand changes only its own mode in \`↳ brand\`.

## Variables for your own frames

- The variable picker shows the base tokens: surface, text and border colors, spacing, radius and border width. Use only these on your own frames and shapes.
- All other variables belong to one component. Do not bind them to anything else.
- Page background: surface primary. A section that stands apart: surface secondary.
- Text on a surface: foreground primary for titles, secondary for body text, tertiary for helper text.

## Layout

- Follow the page structure of the library examples: dashboard, account, settings, shop, product configurator, form, log in, sign up, forgot password, 404 and marketing. Same margins, columns and order of parts.
- An app after log in uses Sidebar. A website uses Header and Footer.
- One primary button per screen or per section. Other actions are secondary, tertiary or link.
- A destructive action uses Button destructive, never a red-colored normal button.
- On a small screen: one column, Bottom navigation or Mobile nav for navigation, and Action bar for a main action that must stay in view.
- Group form fields in one column. Put the label above the field. Show an error below the field with the Error state, never with only a red border you drew yourself.

## States

- Show a state with the State variant of the component: Hover, Focus, Disabled, Error, Loading and so on. Do not fake a state with overrides.
- Focus is always the shared focus ring (effect styles Focus ring/default, error and inset). Do not draw another outline.
- A clickable Card or Product card: use State Hover and Focus to show the interaction.
- Empty, loading and error screens: use Empty state, Skeleton or Spinner, and Alert or Banner.

## Elevation

- Card has Elevation: Sm (default, a card in a list), Md (hover or floating), Lg (highlighted), None (flat with a border).
- Do not add your own drop shadow. Use the Elevation variant, or the effect styles Shadow/xs to Shadow/2xl on your own frames.
- In Dark a lifted surface is lighter. That is on purpose. Do not remove the second fill layer.

## Icons

- Use the Icon component and pick the icon with its property. Do not paste SVGs.
- An icon next to text has the height of the text line: 16, 20 or 24. Inside a component, swap the icon; do not resize it.

## Slots

- Many components have a slot: Sidebar, Dropdown menu, Table, Card, List, Step list, Modal and more. Put matching MyUI components in the slot.
- Do not put a card in a card, or a clickable element inside a clickable card.

## What Figma does not show

- Motion, the hover effects lift, image zoom and dim, and shader backgrounds exist only in code. Do not try to draw them. Show the end state.
- Each component has more documentation in Storybook (myui.nl/docs): code, tokens and accessibility for developers.

## Common mistakes

- Typing a color, a font size or a spacing value by hand. Use a variable or a text style.
- Detaching a component to change one detail. Use a property or a slot, or pick another component.
- Two primary buttons next to each other. Make one secondary.
- Using Badge for an action, or Button for a status. Badge and Tag show information; Button acts.
- Using Tabs for steps in a process. Use Stepper or Step list.
- Using Modal for a long form or for a side task. Use a page, or Slideout.
- Using Toast for an error the user must fix. Use Alert near the problem.
- Building a sidebar, header, breadcrumb, gallery, rating or footer from loose frames. Insert the component.
- Inventing your own page margins and columns. Follow the library examples.
`;

/** Which component-docs pages go into which guideline file. One file per group keeps each file easy to scan. */
export const groups = [
  { file: 'components-actions-and-forms.md', title: 'Buttons, form inputs and selection controls', pages: ['Buttons', 'Form inputs', 'Selection controls'] },
  { file: 'components-display-and-feedback.md', title: 'Badges, avatars, utilities, feedback and overlays', pages: ['Badges & tags', 'Avatars', 'Utilities', 'Feedback', 'Overlays'] },
  { file: 'components-navigation.md', title: 'Navigation', pages: ['Navigation', 'Bottom navigation'] },
  { file: 'components-data-and-content.md', title: 'Data display and content', pages: ['Data display', 'Content'] },
  { file: 'components-e-commerce.md', title: 'E-commerce', pages: ['E-commerce'] },
  { file: 'components-marketing.md', title: 'Marketing', pages: ['Marketing'] },
];
