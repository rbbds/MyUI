# Tag

> Interactive label for chosen filters or values. Optionally removable with a close button.

- Category: Badges & tags
- React: `Tag`. `import { Tag } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/badges-tags-tag--docs

## When to use

- Active filters above a list.
- Chosen values in a multi-select.

### Do not use for

- Only showing a status: use Badge.

## Anatomy

1. Container.
2. Dot (optional).
3. Label.
4. Close button (optional, Closable).

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| onRemove | () => void | Shows the close button. |
| size / dot |  |  |
| labels | { remove(label) } | Name of the close button. Defaults in DEFAULT_TAG_LABELS. removeLabel is deprecated. |

## Behaviour and states

- The close button removes the tag. Then move focus to a logical place (the next tag or the filter field).

## Accessibility

- The close button is a <button> with a label like "Remove filter Active".

## Text and content

- Show the value, not the category: "Amsterdam", not "Location".

## Do

- Offer "Clear all" when there are more than three tags.

## Don't

- Tags without a close button when you can remove them.

## Tokens

- `--tag-{surface|border|foreground}`
- `--tag-{size}-padding-*`
- `--tag-radius`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Size | sm, md, lg |  |
| State | Default, Hover, Focus |  |
| Label / Dot / Closable | via _Tag |  |

## Related

Badge, Checkbox
