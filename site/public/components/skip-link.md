# Skip link

> The first link on every page. Hidden until it gets keyboard focus; then it shows in the top left corner and jumps to the main content.

- Category: Utilities
- React: `SkipLink`. `import { SkipLink } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/utilities-skip-link--docs

## When to use

- On every page with a header or navigation before the main content.

## Anatomy

1. Link with a brand surface and a focus ring.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| href | string | Default "#main". |
| children | ReactNode | Default text from labels.skip. |
| labels | { skip } | Default "Skip to main content". |

## Behaviour and states

- It slides into view on focus and out again when the focus moves on.

## Motion and effects

- What moves: Slides into view when it gets focus.
- Less motion: Appears at once.
- In Figma: Figma shows the visible link.

## Accessibility

- Put it first in the page, before the header.
- Give the main element the id and tabIndex={-1}, so the focus really moves there.

## Text and content

- "Skip to main content" or the same in your language.

## Do

- Test it: press Tab on a fresh page.

## Don't

- Hide it with display: none: then keyboard users cannot reach it.

## Tokens

- `--skip-link-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Label | text | Shows the focused look. |

## Related

Header
