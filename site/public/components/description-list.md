# Description list

> Data as label and value, like personal details or contract details. In code a <dl> in a section with a heading.

- Category: Data display
- React: `DescriptionList`, `DescriptionItem`. `import { DescriptionList, DescriptionItem } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/data-display-description-list--docs

## When to use

- "My details", contract details, a summary before you submit.

### Do not use for

- Data to compare across many items: use Table.
- Input: use a form.

## Anatomy

1. Header: title, description and action (optional).
2. Items (slot) with _Description item: label, value, action (optional), divider.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| title, description, actions | ReactNode | action is deprecated. |
| headingLevel | 2 \| 3 \| 4 | Default 2: a page section. |
| plain | boolean | Without the card border, for example in a Modal. |
| DescriptionItem label, children, actions | ReactNode | children is the value. action is deprecated. |

## Behaviour and states

- Label is 200 px wide. Below 600 px the value goes below the label.

## Accessibility

- <dl> with <dt> and <dd>.
- Action per row: add the field name for screen readers ("Change email address").

## Text and content

- Empty field: show "Not filled in" instead of nothing.
- Show sensitive data only in part (•••• ••• 12).

## Do

- Group in blocks of 3 to 7 rows with a clear title.

## Don't

- A "Change" on every row and also in the header: pick one.

## Tokens

- `--description-list-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Breakpoint | Desktop, Mobile | On mobile the value goes below the label. Bind to breakpoint/description-list (Apply variable) to follow the screen size. |
| Title / Description | text |  |
| Show header / description / action | boolean |  |
| Items | slot | Put Description items here. |
| _Description item: Label / Value / Show action / Show divider |  | Turn the divider off on the last item. |

## Related

Table, Page header, Card
