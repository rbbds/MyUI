# Mini cart

> Cart in a Slideout. Opens from the Cart button in the header or after "Add to cart".

- Category: E-commerce
- React: `MiniCart`, `CartButton`. `import { MiniCart, CartButton } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/e-commerce-mini-cart--docs

## When to use

- A quick overview without leaving the page.

### Do not use for

- As a replacement for the cart page: always link to it.

## Anatomy

1. Slideout (sm) with a title and the number of items.
2. Cart items (sm) in the Content slot.
3. Note (for example free shipping), subtotal.
4. Checkout and View cart.
5. Cart button: icon with a count.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| open, onClose |  |  |
| itemCount, subtotal, currency |  |  |
| onCheckout, cartHref |  |  |
| note | ReactNode |  |
| children | ReactNode | Cart items. |
| CartButton: count, onClick, label |  | The name becomes "Cart, 3 items". |
| labels (MiniCart) | { title(n), subtotal, checkout, viewCart, emptyTitle, emptyText, continueShopping } | Defaults in DEFAULT_MINI_CART_LABELS. |
| labels (CartButton) | { count(n) } | Defaults in DEFAULT_CART_BUTTON_LABELS. |

## Behaviour and states

- Focus goes to the panel and stays there. Escape closes it and moves focus back (Slideout).

## Accessibility

- The count is part of the name of the Cart button. The badge itself is aria-hidden.

## Text and content

- Title with the count: "Cart (3)".

## Don't

- Close automatically after a few seconds.

## Tokens

- `--cart-button-*`
- `--cart-summary-*`
- `Slideout`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Mini cart: State | Filled, Empty | Empty: Empty state with "Continue shopping". |
| Cart button: Count | Some, None |  |

## Related

Slideout, Cart item, Header
