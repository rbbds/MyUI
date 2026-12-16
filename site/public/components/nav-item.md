# Nav item

> Link in a side navigation, with icon, label and an optional count. In a collapsed sidebar it shows only the icon.

- Category: Navigation
- React: `NavItem`. `import { NavItem } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/navigation-nav-item--docs

## When to use

- Main navigation of an app or portal.

### Do not use for

- Actions: use Button.

## Anatomy

1. Icon.
2. Label.
3. Count (optional).
4. Active background.
5. Collapsed: icon, dot for the count, tooltip with the label.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| href | string | Native <a>. |
| icon | ReactNode |  |
| active | boolean | Sets aria-current="page". |
| count | number |  |
| countLabel | string | Word after the count for screen readers, also in the full variant. Default "new". |

## Behaviour and states

- Goes to a page. The active page is highlighted.
- Inside a collapsed Sidebar the item switches to compact mode by itself (NavCompactContext).

## Accessibility

- Real links in a <nav> with aria-label.
- The count gets context for screen readers, for example "10 new".
- In compact mode the label stays in the link name. The tooltip is aria-hidden.

## Text and content

- Use nouns: "Projects", "Settings".

## Do

- About 7 items per group at most.

## Don't

- Two active items at the same time.

## Tokens

- `--nav-item-{foreground|surface}-*`
- `--nav-item-padding-*`
- `--nav-item-gap`
- `--nav-item-radius`
- `--nav-item-leading-icon-size`
- `--nav-item-count-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| State | Default, Hover, Focus, Active |  |
| Collapsed | boolean | Icon only. |
| Label / Icon / Show count / Count | via _Nav item |  |

## Related

Sidebar, Tabs, Breadcrumbs
