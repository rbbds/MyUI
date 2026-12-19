# Sidebar

> Side panel for apps: logo, search, main menu, secondary menu and the signed-in user. It can collapse to icons only. The two-level version has a rail with sections and a panel with the pages of one section.

- Category: Navigation
- React: `Sidebar`, `DualSidebar`. `import { Sidebar, DualSidebar } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/navigation-sidebar--docs

## When to use

- Apps and portals with more than 5 sections.
- Two-level: apps with many sections that each have their own pages.

### Do not use for

- Websites with few sections: use Header.

## Anatomy

1. Logo with collapse button.
2. Search input (optional).
3. Navigation (slot) with Nav items.
4. Footer navigation.
5. Divider and user with sign-out button.
6. Two-level: rail (always icons only) and panel with title.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| logo / logoCollapsed | ReactNode | logoCollapsed shows when the sidebar is collapsed. |
| search / searchCollapsed | ReactNode | Usually a SearchInput (size sm) in <form role="search">. |
| children / footer | NavItem[] | Each item goes in an <li>. |
| user / userCollapsed | ReactNode | Usually SidebarUser (avatar, name, email, action). |
| collapsed / onCollapsedChange | boolean / (v) => void | Shows the collapse button when onCollapsedChange is set. |
| labels | { footer, collapse, expand } | Default "More", "Collapse sidebar", "Expand sidebar". The single props are deprecated. |
| label | string | Name of the main navigation. Default "Main menu". navLabel is deprecated. |
| DualSidebar: rail, railFooter, title, avatar | ReactNode | rail holds NavItems for sections. title is the panel heading. |
| DualSidebar: labels | { rail, railFooter, collapse, expand } | When collapsed, the rail shows an expand button below the logo. |

## Behaviour and states

- Fixed width 280px, collapsed 72px. Content scrolls when it does not fit.
- Collapsed: labels are visually hidden and show as a tooltip on hover and focus. A count becomes a dot.
- Focus stays on the collapse button after a toggle. In DualSidebar the focus moves to the expand button in the rail, and back.

## Motion and effects

- What moves: In the collapsed sidebar, the name of an item fades in next to it on hover and focus.
- Less motion: Fades in short; with data-motion="none" it appears at once.
- In Figma: Figma shows the collapsed sidebar; the name appears only in code.

## Accessibility

- <aside> with two <nav> elements, each with its own label.
- The collapse button has aria-expanded and aria-controls.
- Collapsed items keep their name for screen readers, for example "Projects, 12 new".
- Active page with aria-current="page" (via NavItem active).

## Text and content

- Group sections in a logical order, most important at the top.

## Do

- Below 900px (portrait tablets and phones), replace the Sidebar with a header and Bottom navigation. In Figma this follows responsive-components/sidebar/show and bottom-nav/show.
- Remember the collapsed state per user.

## Don't

- More than about 9 items without grouping.
- Collapse the sidebar without a way to expand it again.

## Tokens

- `--sidebar-*`
- `items: --nav-item-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Type | Single, Dual | Dual adds the rail and the panel. |
| Collapsed | boolean | Icons only. Nav items switch to Collapsed=true. |
| Navigation | slot | Place Nav item instances. |
| Show search / Show footer navigation | boolean |  |

## Related

Nav item, Header, Bottom navigation, Slideout
