# Cart summary

> Total block for the cart and checkout: subtotal, shipping, discount, total, promo code and an action. In checkout also the order summary.

- Category: E-commerce
- React: `CartSummary`. `import { CartSummary } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/e-commerce-cart-summary--docs

## When to use

- Next to the cart (Type=Cart).
- Next to the checkout steps (Type=Order).

## Anatomy

1. Title.
2. Items (slot, only for Order).
3. Rows. Discount in the success color.
4. Total with "Including VAT".
5. Promo code (Cart).
6. Action (Cart).

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| title | ReactNode |  |
| subtotal, total | number |  |
| lines | { label, amount, note? }[] | A negative amount = discount. note for example "Free". |
| totalNote | ReactNode |  |
| promo, actions | ReactNode | action is deprecated. |
| children | ReactNode | Items for the order summary. |
| labels | { subtotal, total } | Defaults in DEFAULT_CART_SUMMARY_LABELS. |

## Behaviour and states

- The component does not calculate amounts: pass them in.

## Accessibility

- Section with a heading. The rows are a description list (dt/dd).

## Text and content

- "Free" instead of "€0.00" for shipping.

## Don't

- Show costs only on the last step.

## Tokens

- `--cart-summary-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Type | Cart, Order |  |
| Items | slot | Read-only Cart items. |
| Title, Subtotal, Shipping, Discount, Total | text |  |
| Show items / discount / promo code / action | boolean |  |

## Related

Promo code, Cart item
