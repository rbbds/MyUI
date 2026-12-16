# Cart item

> Product row in the cart, the Mini cart and the order summary. The price is unit price × quantity.

- Category: E-commerce
- React: `CartItem`. `import { CartItem } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/e-commerce-cart-item--docs

## When to use

- Cart page (md), Mini cart (sm), checkout summary (sm, read-only).

## Anatomy

1. Image.
2. Title (link), chosen options.
3. Quantity stepper and remove button (or "Quantity: 2" when read-only).
4. Row price.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| title, href, image |  |  |
| options | string[] | "Color: blue", "Size: M". |
| price, compareAt, quantity, maxQuantity | number |  |
| minQuantity, quantityStep | number | Minimum order and order unit, default 1. Use the same values as on the product page. |
| onQuantityChange, onRemove |  |  |
| readOnly | boolean |  |
| size | 'sm' \| 'md' |  |
| labels | { quantity(n), quantityOf(title), remove(title) } | Defaults in DEFAULT_CART_ITEM_LABELS. |

## Behaviour and states

- Changing the quantity works straight away, and so does removing. After removing you can show a Toast with "Undo".
- A typed quantity below the minimum or outside the order unit is corrected. The message sits below the stepper and the remove button, which stay in place.

## Accessibility

- Remove button: "Remove {title}". Quantity field: "Quantity {title}".

## Don't

- Remove without a visible confirmation or a way to undo.

## Tokens

- `--cart-item-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Size | md, sm |  |
| Mode | Editable, Read-only |  |
| Title, Options, Quantity text | text |  |

## Related

Cart summary, Mini cart
