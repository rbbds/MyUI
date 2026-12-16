# Header

> Top bar with logo, main navigation, search and actions. A link with a menu opens a Mega menu. Below 900px the links and the search move into a Slideout behind a menu button, with Mobile nav. Logo and Navigation are native Figma slots.

- Category: Navigation
- React: `Header`. `import { Header } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/navigation-header--docs

## When to use

- Websites and apps with a few main sections.

### Do not use for

- Apps with many sections or deep navigation: use Sidebar.

## Anatomy

1. Logo (slot, _Logo by default).
2. Navigation (slot) with Header nav items. An item with Has menu opens a Mega menu.
3. Search (optional, Show search): a Search input sm of 240 px.
4. Actions: notifications, avatar, buttons.
5. Menu button (mobile only).

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| logo | ReactNode | Usually a link to home. |
| links | { label, href?, current?, menu? }[] | menu: { columns, featured? } opens a Mega menu; the item becomes a button. icon is deprecated (the mobile menu uses Mobile nav). |
| search | ReactNode | Usually a SearchInput (size sm). Right side on desktop, top of the mobile menu. |
| actions | ReactNode |  |
| label | string | Name of the navigation. Default 'Main menu'. navLabel is deprecated. |
| labels | { menu, menuTitle } | Default 'Open menu', 'Menu'. menuLabel and menuTitle are deprecated. |

## Behaviour and states

- Desktop: links in the bar. A link with a menu opens its Mega menu on click (or Enter/Space). Escape, a click outside, focus leaving the navigation or a click on a link closes it. One menu is open at a time.
- Mobile: the menu button opens a Slideout "Menu" with the search and Mobile nav. A press on a link closes the menu, and so do Escape and a press next to the panel. A press on an item with subpages only opens that item.

## Accessibility

- <header> with a <nav aria-label>. Current page with aria-current="page".
- An item with a menu is a <button aria-expanded aria-controls>. The panel follows it in the tab order and holds plain links (a disclosure, not an ARIA menu): Tab works as usual, no arrow keys needed.
- Escape moves focus back to the button.
- The search is a separate role="search" landmark, next to the navigation.
- The menu button has aria-expanded and aria-haspopup="dialog".

## Text and content

- 5 to 6 links at most, with short names.

## Do

- Keep the same order on desktop and mobile.

## Don't

- Mix actions and navigation in the row of links.

## Tokens

- `--header-*`
- `--header-nav-item-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Type | Desktop, Mobile |  |
| Logo / Navigation | slot | Logo holds a _Logo instance (Size=Large, tagline off). Select it in the slot to turn the tagline on or to swap in your own logo. |
| Show navigation / Show menu button / Show search | boolean | Via _Header. Show search is off by default. |
| _Header nav item: State | Default, Hover, Focus, Current, Expanded | Expanded: its Mega menu is open. |
| _Header nav item: Has menu | boolean | Shows the chevron. |

## Related

Mega menu, Mobile nav, Sidebar, Slideout, Search input
