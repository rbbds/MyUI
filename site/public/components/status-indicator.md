# Status indicator

> Status of an item with a colored dot and text. Calmer than a Badge, for tables and lists.

- Category: Badges & tags
- React: `StatusIndicator`. `import { StatusIndicator } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/badges-tags-status-indicator--docs

## When to use

- Status in a table column, list or header: Active, In progress, Rejected.

### Do not use for

- Counts or labels: use Badge.
- Messages: use Alert or Banner.

## Anatomy

1. Dot.
2. Text.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| color | StatusColor | Default gray. |
| children | ReactNode | The status in words. |

## Accessibility

- The text carries the meaning. The dot is aria-hidden.

## Text and content

- One to three words, from the user's point of view: "Waiting for you" instead of "Action required".

## Do

- Use one fixed list of statuses with fixed colors per product.

## Don't

- A brand color for a status. It can look like success or error (Forest is green, for example). Use Info for "in progress".

## Tokens

- `--status-indicator-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Color | Gray, Success, Warning, Error, Info | No Brand: a brand color can look like success or error. |
| Label | text |  |

## Related

Badge, Table
