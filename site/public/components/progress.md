# Progress

> Bar that shows progress when the total is known, with an optional percentage to the right or below the bar.

- Category: Feedback
- React: `ProgressBar`. `import { ProgressBar } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/feedback-progress--docs

## When to use

- Uploads, steps in a process, how complete a profile is.

### Do not use for

- Unknown duration: use Spinner.

## Anatomy

1. Track.
2. Indicator.
3. Value (optional).

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| value / max | number |  |
| label | string | Required, for screen readers. |
| valuePosition | 'none' \| 'right' \| 'bottom' |  |

## Behaviour and states

- The indicator grows with value.

## Motion and effects

- What moves: The bar grows to its new value.
- Less motion: The bar shows the new value at once.
- In Figma: Figma shows the states, not the movement.

## Accessibility

- role="progressbar" with aria-valuenow, aria-valuemin and aria-valuemax, plus a label.

## Text and content

- Show the percentage when the user is waiting for it.

## Don't

- A bar that goes backwards.

## Tokens

- `--progress-{track|indicator|foreground}`
- `--progress-radius`
- `--progress-gap`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Value | text | For example 40%. Change the width of the Indicator layer to match. |
| Label | None, Right, Bottom | Position of the value. |

## Related

Spinner, File upload
