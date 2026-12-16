# Range slider

> Slider with two handles for a range, like a price from-to. In Figma this is Slider Type=Range.

- Category: Form inputs
- React: `RangeSlider`. `import { RangeSlider } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/form-inputs-range-slider--docs

## When to use

- Price range, range of sizes or dates.

### Do not use for

- Exact values: also offer two input fields.

## Anatomy

1. Label.
2. Track with the filled range.
3. Two handles.
4. Values below the track.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| label, hideLabel, hint |  |  |
| min, max, step | number |  |
| value / defaultValue | [number, number] |  |
| onValueChange | ([lo, hi]) => void | onChange is deprecated. |
| formatValue | (v) => string | For example formatMoney. |
| labels | { min, max } | Names of the handles. minLabel and maxLabel are deprecated. |

## Behaviour and states

- The handles cannot pass each other.

## Accessibility

- Two native range inputs with their own names and aria-valuetext.

## Tokens

- `--slider-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Slider: Type | Single, Range |  |
| State | Default, Focus, Disabled, Pressed |  |
| Position | Start, Middle, End | Where the handles sit: 10 to 50, 30 to 70 or 50 to 90%. |
| Min value / Max value | text | The values below the handles. |

## Related

Slider, Filter group
