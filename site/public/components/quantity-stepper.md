# Quantity stepper

> Choose an amount with − and +. You can also type. The value stays between min and max, and follows the order unit (step) when there is one.

- Category: E-commerce
- React: `QuantityStepper`. `import { QuantityStepper } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/e-commerce-quantity-stepper--docs

## When to use

- Amount in the cart and on the product page.
- Bulk orders: a minimum order and an order unit, for example per 25.

### Do not use for

- Money amounts or numbers without limits: use Input with type number.

## Anatomy

1. Minus button.
2. Number (native number field). It grows with the largest number.
3. Plus button.
4. Optional line below: a hint, or a message after a correction.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| value / defaultValue | number |  |
| onValueChange | (value: number) => void | onChange is deprecated. |
| min, max | number | Default 1 and 99. Give a higher max for bulk orders; the field grows with it. |
| step | number | Order unit, default 1. − and + go per step. A typed number is rounded up to the next step. |
| hint | ReactNode | Line below the stepper, for example "Add 20 more for €0.48 each". You fill it yourself: the stepper knows no prices. |
| label | string | Accessible name, for example "Quantity Wool sweater". |
| labels | { decrease, increase, decreaseBy(step), increaseBy(step), minimum(min), maximum(max), stepped(value, step) } | decreaseLabel and increaseLabel are deprecated. |
| size, disabled |  |  |

## Behaviour and states

- A typed value is checked on Enter or when you leave the field.
- A number that is too low, too high or not a multiple of the step is corrected. A message below the stepper says why: "Minimum is 50", "Maximum is 5000" or "Changed to 75. Sold per 25." The message goes away at the next change.
- Valid numbers are multiples of the step. With step 12 and min 1 the lowest number is 12.
- While a message shows, it takes the place of the hint, so there is always one line.
- − is off at the minimum, + at the maximum. They keep focus (aria-disabled), so you can keep pressing without losing your place.

## Accessibility

- Native number field: arrow up and down work, per step.
- The message is a status: a screen reader reads it when it appears. The hint or the message is also the description of the field.
- With a step the buttons are named after it: "25 less", "25 more".
- The buttons have their own names and point to the field (aria-controls).
- Focus is visible on the part that has it: a ring inside − or +, a ring around the stepper for the field.

## Text and content

- Keep the hint to one short line.
- The default messages have no unit. Add one through labels when it helps: "Minimum is 50 pieces".

## Do

- Give a label with the product name when there are several on one page.

## Don't

- Allow 0 as a way to remove an item: use a remove button.

## Tokens

- `--qty-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Size | md (40), sm (36) |  |
| State | Default, Hover, Focus value, Focus button, Disabled, At minimum, At maximum | Focus value: ring around the stepper while typing. Focus button: ring inside the button. At minimum: − is off. At maximum: + is off. |
| Value | text | The field grows with the number. |
| Hint | text | The line below the stepper. Also used for the message after a correction. |
| Show hint | boolean | Off by default. |

## Related

Cart item, Add to cart
