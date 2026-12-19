# MyUI: which component to choose

One line per component. Details are in the components-*.md files.

## Buttons, form inputs and selection controls

- Button: Starts an action: send a form, confirm a choice or go to the next step. All variants come from one base component (_Button). Change spacing, radius or typography there, and all 75 variants follow.
- Button destructive: Red variant of Button for actions that delete data or that you cannot undo. Same base, properties and states as Button. Only the color tokens are different.
- Button icon: Square button with only an icon, for compact actions like close, edit or more options. Has no Link hierarchy.
- Button group: Row of joined buttons where one is active, like a period choice (Day, Week, Month). Also called a segmented control or toggle button group. Built from Button group items.
- Input: Single-line text field with a label, hint and error message. Label, hint and error are part of the component, so they are always linked correctly.
- Select: Choose one option from a list. In code a native <select>, so keyboard, mobile and screen readers work out of the box.
- Textarea: Multi-line text field for explanations and messages. 128 px high by default, and you can make it taller.
- Slider: Choose a number in a range by dragging. Useful when exploring matters more than the exact value.
- Checkbox: Separate on/off choice, or several choices from a list. Indeterminate shows that only some of the items below it are chosen.
- Radio: One choice from a small set (2 to 6) of options that are all visible. Always in a group.
- Toggle: Switch for a setting that works straight away, without saving.
- Search input: Search field with an icon, a clear button and an optional shortcut hint. The label is visually hidden by default, but always there for screen readers.
- Date picker: Date field (in the order of the locale, mm/dd/yyyy by default) with a calendar as an extra. The calendar works like MUI DateCalendar: click "November 2026 ▾" to pick a year (and month if you want), arrows on the right for the previous and next month. Built from Calendar, Calendar day and Calendar cell.
- Selection card: Large clickable option with a title and an explanation. The whole card is the label of a native radio or checkbox.
- Combobox: Select with search and a visual per option (flag, avatar or icon). Typing filters the list, arrows and Enter choose. Country select is the Combobox with flags and all countries as a ready-made preset.
- Multi-select: Choose more than one option from a list with search. Chosen options show as tags in the field, each with a remove button. The list stays open after a choice, so you can pick several in a row.
- Range slider: Slider with two handles for a range, like a price from-to. In Figma this is Slider Type=Range.
- Date range picker: Pick a period: presets on the left, two months side by side, confirm with Apply. On mobile one month, with the presets as a row on top.
- Verification code: One-time code (2FA, email check) shown as boxes. In code it is one input, so typing, pasting and SMS autofill all work.
- Password input: Password field with show/hide. For a new password also a strength meter and rules that tick off as you type.
- Copy input: Value to copy, like an account ID, reference number or API key. After copying it shows "Copied" for 2 seconds.

## Badges, avatars, utilities, feedback and overlays

- Badge: Small, non-interactive label for a status or category. The color carries meaning: Success, Warning, Error, Info, Brand or neutral Gray.
- Tag: Interactive label for chosen filters or values. Optionally removable with a close button.
- Avatar: Picture of a person: photo, initials or an icon, with an optional online status.
- Avatar group: Overlapping stack of avatars with a counter for the rest, to show who is involved in something.
- Divider: Line that separates content, optionally with a label in the middle ("or").
- Featured icon: Decorative icon in a tinted circle. Gives Alerts, Modals and Empty states a visual anchor.
- Spinner: Spinning indicator for loading when you do not know how long it takes.
- Tooltip: Short explanation that shows on hover and keyboard focus. Never for essential or interactive content.
- Progress: Bar that shows progress when the total is known, with an optional percentage to the right or below the bar.
- Alert: Message on the page, linked to the content around it. Stays until the situation changes or the user closes it.
- Toast: Short-lived message after a user action, at the bottom right of the screen. Shares its base with Alert.
- Dropdown menu: Floating menu with actions, opened from a Button or Button icon. The items sit in a native Figma slot, so you fill them per use.
- Modal: Dialog for a focused task or a confirmation. Blocks the rest of the page until the user makes a choice. The content sits in a native Figma slot.
- Skeleton: Gray shapes with a soft shine where content will appear. Shows the layout early, so the page does not jump.
- Kbd: Small label for a key or shortcut, like ⌘K or Esc. Used in Search input and Command menu.
- Close button: The X button that closes or removes something. One building block for Tag, Alert, Toast, Modal and Slideout, so the size, hover and hit area are the same everywhere.
- Slideout: Panel that slides in from the side for side tasks: filters, details, mobile navigation. Content is a native Figma slot.
- Command menu: Search across pages and actions with the keyboard, opened with ⌘K or Ctrl+K. Results is a native Figma slot with Command items.
- Banner: Message across the full width of the page, above the content: maintenance, missing details, a new feature.
- Status indicator: Status of an item with a colored dot and text. Calmer than a Badge, for tables and lists.
- Notifications: Notifications in the header: a bell with the number of unread items, a panel with notifications, "Mark all as read" and a link to all notifications.
- Popover: Panel next to a button with an explanation or a small form. Closes with the close button, Escape, Tab out of the panel or a click outside.
- Code block: Code of one or more lines with a label and a copy button.
- Skip link: The first link on every page. Hidden until it gets keyboard focus; then it shows in the top left corner and jumps to the main content.

## Navigation

- Tabs: Switch between related panels on the same page. Two styles: Underline and Pill.
- Breadcrumbs: Trail that shows where the page sits in the structure, with links to the levels above it.
- Pagination: Navigation between the pages of a long list or table, with Previous and Next.
- Nav item: Link in a side navigation, with icon, label and an optional count. In a collapsed sidebar it shows only the icon.
- Stepper: Shows where the user is in a process with several steps. Built from Step variants (Complete, Current, Upcoming). Compact is the mobile version: a short title above a bar per step.
- Header: Top bar with logo, main navigation, search and actions. A link with a menu opens a Mega menu. Below 900px the links and the search move into a Slideout behind a menu button, with Mobile nav. Logo and Navigation are native Figma slots.
- Mega menu: Panel below the Header for a main link with many subpages: 2 to 4 columns with a heading and links (icon, title, one line of description), and an optional featured block. Header renders it for links with a menu.
- Mobile nav: The navigation inside the mobile menu (Slideout "Menu" of Header). Items with subpages expand in place (accordion), with the same icons as in the Mega menu.
- Sidebar: Side panel for apps: logo, search, main menu, secondary menu and the signed-in user. It can collapse to icons only. The two-level version has a rail with sections and a panel with the pages of one section.
- Bottom navigation: App navigation at the bottom of the screen on phones and portrait tablets. It replaces the Sidebar below 900px, so the main sections stay one tap away. An optional raised button in the middle holds the main action.
- Page header: Top of a page in a portal or dashboard: breadcrumbs, title (h1), description, actions and optional tabs.
- Section header: Title, optional description and optional actions above a block on a page, such as a list, a grid or a carousel.
- Footer: Closes every page: links to the main parts of the site, legal links and a copyright line.

## Data display and content

- Table: Data in rows and columns in a TableCard with a header, Table toolbar and Table bulk actions. In Figma you add columns through a slot and choose the number of rows with Rows.
- Card: Container for one connected piece of content, like an article or a project. With a native Figma slot for your own content.
- Carousel: A row of slides that scrolls sideways, with previous and next buttons and dots or a counter. For a row of products or articles that does not fit on one line.
- Accordion: List of sections you can open and close. The panel is a native Figma slot.
- Step list: A list of collapsible steps with a status per step: a number or icon, a title, the chosen value, a status message and an optional aside such as a price effect. All steps are in the page from the start. For a product configurator, a checkout on one page, a request form or onboarding.
- Empty state: Shown when a list, search or table has no content. Explains why and what the user can do now.
- File upload: Drop zone with a real file input, with the files below it. Each file shows its progress and status, and has slots for a preview, your own actions and free content.
- Media tile: A file to choose from a set, with a preview, the file name, short facts and the result of a check. A Media tile group shows the files in a grid, with a Media tile upload at the end to add one. For example: choose a logo you uploaded before.
- Metric card: KPI tile for dashboards: label, value and the change since the last period. Optional icon, menu and a link at the bottom.
- Description list: Data as label and value, like personal details or contract details. In code a <dl> in a section with a heading.
- Chart: Numbers as a picture: a line, an area, bars, stacked columns, a stacked bar, a donut, a pie or progress toward a target. With a description, a legend and a source.
- Document list: List of documents like invoices, contracts and reports: icon, title as a link, type, size, date and a download button.
- List: A list of rows, in a card or plain. Each row has leading content, a title, an optional description, trailing content and an optional chevron. For settings, people, files and navigation on mobile.
- Activity feed: Timeline of events, like the progress of an application. With a marker (icon, avatar or dot), title, time and text.
- Settings section: Block on a settings page: title and explanation on the left, settings on the right in a card. Each setting has a label, an explanation and a control.
- Checklist: Onboarding progress: title, progress bar and steps (done, current, open). The current step shows an explanation and an action.

## E-commerce

- Product card: Product tile for overviews and carousels: image, brand, title, rating, colors, price and an optional button. The whole card is clickable through the title.
- Product grid: Grid of Product cards that grows with the screen width. It is a list, so screen readers hear the number of products.
- Price: Price with an optional old price (sale), a text before and after it, and a VAT text. Amounts are formatted with Intl: en-US and euro by default, or the locale of the LocaleProvider.
- Rating: Star rating, read only, in half stars, with the number and the number of reviews as options.
- Quantity stepper: Choose an amount with − and +. You can also type. The value stays between min and max, and follows the order unit (step) when there is one.
- Stock indicator: Availability with a colored dot. The text carries the meaning.
- Product gallery: Main image with arrows, a counter and thumbnails.
- Variant picker: Choose color swatches or sizes. Options that are not available stay visible, struck through, and you cannot choose them.
- Add to cart: Buy block on the product page: stock, quantity, "Add to cart" button and delivery time. Optional: a minimum order, an order unit and a second action such as "Request a quote".
- Tier pricing table: Unit price per quantity tier, for bulk orders. The row that matches the current quantity is marked.
- Price breakdown: What a configured product costs and what the price is made of: lines, price per piece and the total. The status says how sure the price is: indicative (with the assumptions), calculating, final, or not available (with a next step).
- Action bar: A bar fixed at the bottom of a small screen with the total and the main action, for a product configurator or a long form. It hides while the on-screen keyboard is open and keeps its own height free at the end of the page.
- Cart item: Product row in the cart, the Mini cart and the order summary. The price is unit price × quantity.
- Cart summary: Total block for the cart and checkout: subtotal, shipping, discount, total, promo code and an action. In checkout also the order summary.
- Promo code: Enter a discount code. After applying, the code shows as a Tag you can remove.
- Mini cart: Cart in a Slideout. Opens from the Cart button in the header or after "Add to cart".
- Checkout options: A pattern, not a component: delivery and payment options as a Selection card group, with the price or a logo on the right (prop aside). Copy the example in Figma and change the texts.
- Address fields: Dutch address: first postcode, house number and addition, then street and city. With autocomplete attributes and a postcode check.
- Filter group: Filter section you can open and close, with checkboxes (with counts) or your own content like a price range. Several below each other form the filter panel.
- Active filters: Number of results and the chosen filters as Tags you can remove, with "Clear all".

## Marketing

- Hero: The first section of a marketing page: a short promise, one or two sentences, actions and an image or video.
- Feature item: One feature, benefit or step: an icon or a number, a title and a short text. Put them in a FeatureGrid.
- Pricing card: One plan in a pricing section: badge, name, description, price, what you get and a button.
- Testimonial: A quote from a real customer, with their name, role and optional stars.
- Stat: A key number with a label, in a row of numbers (StatGroup).
- Icon list: A list where every item starts with an icon, a check by default. Optionally with a bold start.
- CTA section: A call to action at the end of a page: a title, one sentence and one or two actions.
