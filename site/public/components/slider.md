# Slider

> Choose a number in a range by dragging. Useful when exploring matters more than the exact value.

- Category: Form inputs
- React: `Slider`. `import { Slider } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/form-inputs-slider--docs

## When to use

- Explore amounts or percentages, like a monthly amount in a calculator.

### Do not use for

- Exact input: use Input with type="number", or combine both.

## Anatomy

1. Label and current value.
2. Track with a filled bar.
3. Handle (one for Single, two for Range).

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| label | ReactNode | Required. |
| min / max / step | number |  |
| value / defaultValue | number |  |
| onValueChange | (value: number) => void | The new value. |
| onChange | (event) => void | The native change event, like Input. |
| formatValue | (v) => string | For example "€650". Also becomes the aria-valuetext. |
| showValue | boolean |  |

## Behaviour and states

- Pressed: while the user holds the handle (mouse or touch), it grows from 24 to 32 px. Letting go makes it small again.
- Arrow keys move one step. Home and End jump to min and max.

## Motion and effects

- What moves: The thumb grows a little on hover and focus.
- Less motion: The thumb has its bigger size at once.
- In Figma: Figma shows the states, not the movement.

## Accessibility

- Native <input type="range">.
- aria-valuetext gives the formatted value, not only the number.

## Text and content

- Show the unit in the value ("€650 per month").

## Do

- Always show the current value.

## Don't

- A slider without a label or without a visible value.

## Tokens

- `--slider-{track|fill|handle|handle-border|foreground}`
- `--slider-fill-disabled`
- `--slider-handle-size`
- `--slider-handle-size-pressed`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Type | Single, Range |  |
| State | Default, Focus, Pressed, Disabled | Pressed: the handle grows from 24 to 32 px. |
| Position | Start, Middle, End | Where the handle sits: 20, 50 or 80%. |
| Value | text | The value below the handle. |

## Related

Input, Progress
