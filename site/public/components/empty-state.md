# Empty state

> Shown when a list, search or table has no content. Explains why and what the user can do now.

- Category: Content
- React: `EmptyState`. `import { EmptyState } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/content-empty-state--docs

## When to use

- No search results.
- No items created yet.

### Do not use for

- Errors while loading: use Alert with Color=Error.

## Anatomy

1. Featured icon.
2. Title.
3. Supporting text.
4. Actions (slot).

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| title | ReactNode | Required. |
| description | ReactNode |  |
| icon | ReactNode | Usually a FeaturedIcon. |
| actions | ReactNode |  |
| headingLevel | 2 \| 3 \| 4 | Default 3. |
| className, ref, ...rest |  |  |

## Behaviour and states

- Static.

## Accessibility

- Title as a heading in the right structure. After a search: announce the result in a live region.

## Text and content

- Title: what is going on. Text: why, and what the user can do.

## Do

- Offer a way out: clear the search or create something new.

## Don't

- Only "No data".

## Tokens

- `--empty-state-foreground-{title|text}`
- `--empty-state-gap`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Title / Supporting text | text |  |
| Actions | slot | Put one or two Buttons here. |

## Related

Featured icon, Table, Button
