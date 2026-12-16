# Add to cart

> Buy block on the product page: stock, quantity, "Add to cart" button and delivery time. Optional: a minimum order, an order unit and a second action such as "Request a quote".

- Category: E-commerce
- React: `AddToCart`. `import { AddToCart } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/e-commerce-add-to-cart--docs

## When to use

- Product page, below the Variant picker.

### Do not use for

- Product cards: one small button is enough there.

## Anatomy

1. Stock indicator.
2. Quantity stepper, Accent button (fills the space), optional wishlist.
3. Optional hint below that row, over the full width.
4. Delivery time with a truck icon.
5. Optional second action: a secondary button with one line of explanation below it.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| onAdd | (quantity: number) => void |  |
| stock, stockText |  |  |
| delivery | ReactNode |  |
| quantity, defaultQuantity, onQuantityChange | number, number, (quantity) => void | Use these when the page needs the quantity live, for example for a price per quantity. Without them Add to cart keeps the quantity itself. |
| minQuantity, maxQuantity | number | Default 1 and 10. Give a higher max for bulk orders. |
| quantityStep | number | Order unit, default 1. See Quantity stepper. |
| quantityHint | ReactNode | Line below the quantity and the button, for example "Add 200 more for €0.48 each". |
| label, productName | string |  |
| aside | ReactNode | For example a wishlist button. |
| loading | boolean |  |
| secondaryAction | { label, onClick(quantity), loading? } | Second, smaller action below the buy button. |
| secondaryHint | ReactNode | One line that says when to choose the second action. |
| hierarchy | 'accent' \| 'primary' | Default 'accent', so the buy action stands out from the brand color. |
| labels | { quantity, quantityOf(name), soldOut } | Defaults in DEFAULT_ADD_TO_CART_LABELS. |

## Behaviour and states

- After adding, the Mini cart usually opens (see Examples).
- With a minimum order the quantity starts at that minimum.
- The hint, and the message after a corrected quantity, sit below the whole row. The stepper and the buttons stay in place.
- While one action is busy, the other does not respond, so nothing is sent twice.
- When sold out the second action stays available.

## Accessibility

- Announce that the item was added (Mini cart or a status message), not only visually.
- The explanation is the description of the second button, so a screen reader reads it with the button.
- A busy button keeps the focus and says it is busy (aria-busy).

## Text and content

- Button: "Add to cart". Sold out: "Sold out".
- Second action: say what you get and when. "For large orders or a custom print. You get a price within one working day."

## Do

- Keep one main action. The second action is always the smaller one.

## Don't

- A disabled button with no explanation why.
- A second action without a line that says how it differs from buying.

## Tokens

- `--stock-*`
- `--button-accent-*`
- `Quantity stepper`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| State | Default, Low stock, Out of stock | Out of stock: quantity and button off, delivery time hidden. |
| Delivery | text |  |
| Show wishlist, Show delivery | boolean |  |
| Quantity hint, Show quantity hint | text, boolean | Line below the row. Off by default. |
| Show secondary action | boolean | Off by default. Change the button text in the nested Button. |
| Secondary hint, Show secondary hint | text, boolean | The line below the second button. |

## Related

Button, Mini cart, Variant picker
