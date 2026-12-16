# Breadcrumbs

> Trail that shows where the page sits in the structure, with links to the levels above it.

- Category: Navigation
- React: `Breadcrumbs`. `import { Breadcrumbs } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/navigation-breadcrumbs--docs

## When to use

- Pages that are three or more levels deep.

### Do not use for

- Flat sites with one or two levels.
- As a replacement for the main navigation.

## Anatomy

1. Back link (optional).
2. Home icon (optional).
3. Items with a separator.
4. Current page (not a link).

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| items | { label, href? }[] | The last item is the current page. |
| homeHref | string | Shows the home icon. |
| homeLabel | string | Screen reader name of the home link. Default 'Home'. |
| back | { href, label? } | Back link before the trail. Default label 'Back'. |
| label | string | Default 'Breadcrumb'. aria-label also works. |
| labels | { home, back } | homeLabel and backLabel are deprecated. |
| backLabel | string | Text of the back link when back.label is not set. Default 'Back'. |

## Behaviour and states

- Items are links. The last item is not.

## Accessibility

- <nav> with an aria-label. Current page with aria-current="page".
- Separators are aria-hidden.

## Text and content

- Use the page titles, made shorter where needed.

## Do

- On mobile, shorten long paths to the level above.

## Don't

- The current page as a link.

## Tokens

- `--breadcrumb-{foreground|foreground-hover|foreground-current|separator|gap}`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Back button / Show home | boolean |  |
| 1st, 2nd, 3rd, 4th | boolean | Turns a level on or off, including its separator. |
| Items | exposed | Change the labels of the levels in the properties panel. |
| _Breadcrumb item: State | Default, Hover, Current |  |

## Related

Nav item
