# Stat

> A key number with a label, in a row of numbers (StatGroup).

- Category: Marketing
- React: `Stat`. `import { Stat } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/marketing-stat--docs

## When to use

- A few facts in numbers on a marketing page.

### Do not use for

- A dashboard tile with a change: use Metric card.

## Anatomy

1. Value in the Display style.
2. Label.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| value, label | ReactNode | Required. |
| StatGroup: align | 'center' \| 'left' | Default 'center'. |

## Behaviour and states

- As many columns as fit.

## Accessibility

- StatGroup is a description list: the label is the term, the value its description. A screen reader reads the pair.
- An animation that counts up is decoration: let the real value be in the HTML.

## Text and content

- Label of one to three words.

## Do

- Three or four numbers in a row.

## Don't

- A number without a label.

## Tokens

- `--stat-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Align | Center, Left |  |
| Value / Label | text |  |

## Related

Metric card
