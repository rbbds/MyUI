# Mobile nav

> The navigation inside the mobile menu (Slideout "Menu" of Header). Items with subpages expand in place (accordion), with the same icons as in the Mega menu.

- Category: Navigation
- React: `MobileNav`. `import { MobileNav } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/navigation-mobile-nav--docs

## When to use

- Inside the Header mobile menu. Header renders it from the same links.

### Do not use for

- Desktop: use Header with Mega menu.

## Anatomy

1. Mobile nav item: label and chevron, a divider below.
2. Subpages (Mobile nav sublink): icon and label.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| items | { label, href?, current?, menu? }[] | The links of all columns of a menu are shown one after the other. |
| label | string | Name of the navigation. |

## Behaviour and states

- One section is open at a time. The section with the current page starts open.
- No padding of its own: the Slideout gives it.

## Accessibility

- A section is a <button aria-expanded aria-controls>; its links follow it.
- Current page with aria-current="page" and the brand color on label and icon.
- Rows are 48 px high (touch).

## Text and content

- Same labels as on desktop.

## Do

- Put the search above the navigation, not inside it.

## Don't

- Nest more than one level.

## Tokens

- `--mobile-nav-*`
- `--mobile-nav-item-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| _Mobile nav item: State | Default, Hover, Focus, Current, Expanded | Expanded shows the subpages. |
| _Mobile nav sublink: State | Default, Hover, Focus, Current |  |
| _Mobile nav sublink: Label / Show icon / Icon |  |  |

## Related

Header, Mega menu, Slideout
