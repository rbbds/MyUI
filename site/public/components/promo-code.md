# Promo code

> Enter a discount code. After applying, the code shows as a Tag you can remove.

- Category: E-commerce
- React: `PromoCode`. `import { PromoCode } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/e-commerce-promo-code--docs

## When to use

- In Cart summary.

### Do not use for

- At the top of the checkout: it distracts and makes people go looking for codes.

## Anatomy

1. Input (sm) with an "Apply" button.
2. Applied: label and Tag.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| onApply | (code) => string \| void \| Promise | Return an error message, or nothing when it works. |
| applied | string \| null |  |
| onRemove | () => void |  |
| label, buttonLabel | string |  |
| labels | { empty, remove(code) } | Defaults in DEFAULT_PROMO_CODE_LABELS. |

## Behaviour and states

- Empty field: the message "Enter a discount code."
- While checking, the button shows it is loading.

## Accessibility

- The error is linked to the field. An applied code is announced as a status.

## Text and content

- Error message with a solution: "We do not know this code. Check the spelling."

## Tokens

- `--input-*`
- `--tag-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| State | Empty, Filled, Error, Applied |  |

## Related

Cart summary
