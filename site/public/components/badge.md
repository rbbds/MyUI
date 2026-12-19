# Badge

> Small, non-interactive label for a status or category. The color carries meaning: Success, Warning, Error, Info, Brand or neutral Gray.

- Category: Badges & tags
- React: `Badge`. `import { Badge } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/badges-tags-badge--docs

## When to use

- Status in tables and lists ("Active", "Draft").
- Counts or categories next to a title.

### Do not use for

- Clickable filters or values you can remove: use Tag.
- Long text or sentences.

## Anatomy

1. Container (pill).
2. Dot or leading icon (optional).
3. Label.
4. Trailing icon (optional).

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| color | 'gray' \| 'brand' \| 'error' \| 'warning' \| 'success' \| 'info' | Default 'gray'. |
| variant | 'subtle' \| 'outline' \| 'solid' | Default 'subtle'. Figma: Style. Solid warning and success use dark text, because white is below 4.5:1 on those fills. |
| size | 'sm' \| 'md' \| 'lg' |  |
| dot | boolean |  |
| iconLeading / iconTrailing | ReactNode |  |

## Behaviour and states

- Static. No hover or focus.

## Accessibility

- Color is never the only signal: the label says the status.
- Dot and icons are aria-hidden.

## Text and content

- One or two words, sentence case.
- Use the same words for a status across the whole product.

## Do

- Link each status to one fixed color.

## Don't

- Use badges as buttons.
- Use red for something that is not an error or a risk.

## Tokens

- `--badge-{color}-{surface|border|foreground|dot}`
- `--badge-{size}-padding-*`
- `--badge-radius`
- `--badge-gap`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Size | sm, md, lg |  |
| Color | Gray, Brand, Error, Warning, Success, Info |  |
| Style | Subtle, Outline, Solid | Subtle is the default. Outline for dense lists and tables. Solid for labels on a photo, like on a Product card. |
| Label / Dot / Icon leading / Icon trailing | via _Badge |  |

## Related

Tag, Alert
