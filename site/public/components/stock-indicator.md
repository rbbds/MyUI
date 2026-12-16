# Stock indicator

> Availability with a colored dot. The text carries the meaning.

- Category: E-commerce
- React: `StockIndicator`. `import { StockIndicator } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/e-commerce-stock-indicator--docs

## When to use

- Product page, Product card (when low or sold out), Add to cart.

### Do not use for

- Delivery time: put it on its own line (see Add to cart).

## Anatomy

1. Dot.
2. Text.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| status | 'in-stock' \| 'low' \| 'out' \| 'preorder' |  |
| children | ReactNode | Your own text, for example "Only 3 left". |
| labels | Record<status, string> | Text per status. Defaults in DEFAULT_STOCK_LABELS. |

## Accessibility

- Color is never the only signal: the text says the status.

## Text and content

- Be concrete: "Only 3 left" instead of "Limited".

## Don't

- Only a colored dot without text.

## Tokens

- `--stock-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Status | In stock, Low, Out, Pre-order |  |
| Label | text |  |

## Related

Add to cart, Product card
