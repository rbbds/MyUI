# Cart item

> Product row in the cart, the Mini cart and the order summary. The price is unit price × quantity.

- Category: E-commerce
- React: `CartItem`. `import { CartItem } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/e-commerce-cart-item--docs

## When to use

- Cart page (md), Mini cart (sm), checkout summary (sm, read-only).
- A configured product: show the chosen specs, the delivery date and a way back to the configurator (Edit).

### Do not use for

- A full order overview with addresses and payment: use Description list and Cart summary.

## Anatomy

1. Image.
2. Title (link), Status (slot, optional), chosen options, Meta (optional).
3. Details (slot, optional): the specs of a configured product.
4. Quantity stepper and remove button (or "Quantity: 2" when read-only).
5. Extra actions (slot, optional), also when read-only.
6. Row price and a Price note (optional).

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| title, href, image |  |  |
| options | string[] | "Color: blue", "Size: M". |
| price, compareAt, quantity, maxQuantity | number |  |
| status | ReactNode | Slot under the title: StockIndicator or Badge. |
| meta | ReactNode | One line under the options, like a delivery date. |
| children | ReactNode | Details of a configured product. Collapses behind a Details button below 480px. |
| detailsCollapsible | boolean | Default true. false keeps the details open on small screens. |
| actions | ReactNode | Extra actions, like Edit. Also shown when readOnly. |
| priceNote | ReactNode | Small text under the price, like the price per piece. |
| minQuantity, quantityStep | number | Minimum order and order unit, default 1. Use the same values as on the product page. |
| onQuantityChange, onRemove |  |  |
| readOnly | boolean |  |
| size | 'sm' \| 'md' |  |
| labels | { quantity(n), quantityOf(title), remove(title) } | Defaults in DEFAULT_CART_ITEM_LABELS. |

## Behaviour and states

- Below 480px the details collapse behind a Details button (aria-expanded, aria-controls). Above 480px they are always visible and the button is hidden.
- Without status, meta, details, actions and priceNote the row looks and renders exactly as before.
- Changing the quantity works straight away, and so does removing. After removing you can show a Toast with "Undo".
- A typed quantity below the minimum or outside the order unit is corrected. The message sits below the stepper and the remove button, which stay in place.

## Accessibility

- Remove button: "Remove {title}". Quantity field: "Quantity {title}".
- The Details button says if the details are open (aria-expanded). Its text comes from labels.details.
- Status says it in text, not only with a color.

## Text and content

- Meta: one short line. Price note: "€2.45 per piece".

## Do

- Show the specs a buyer needs to check before paying, and an Edit action that opens the configurator with the same choices.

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
| Status / Show status | slot / boolean | A Stock indicator or Badge under the title. |
| Meta / Show meta | text / boolean | One line, like a delivery date. |
| Details / Show details | slot / boolean | The specs, like a Description list or Caption lines. |
| Extra actions / Show extra actions | slot / boolean | For example a Button link "Edit". Also visible in Read-only. |
| Price note / Show price note | text / boolean | For example the price per piece. |

## Related

Cart summary, Mini cart
