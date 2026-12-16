# Product grid

> Grid of Product cards that grows with the screen width. It is a list, so screen readers hear the number of products.

- Category: E-commerce
- React: `ProductGrid`. `import { ProductGrid } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/e-commerce-product-grid--docs

## When to use

- Product overview and search results.

### Do not use for

- Mixed content (articles and products together).

## Anatomy

1. List (ul) with Product cards.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| minItemWidth | number | Minimum card width in px. Default: --product-grid-card-min-width (200). |
| aria-label | string | Name of the list, for example the category. |

## Behaviour and states

- As many columns as fit (auto-fill). Cards in a row have the same height.

## Accessibility

- Put a heading above the grid and give the list a name.

## Do

- Combine with Active filters and Pagination.

## Don't

- Endless scrolling without an alternative.

## Tokens

- `--product-grid-gap`
- `--product-grid-card-min-width`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Product grid | component | Example with 6 Product cards. Gap via product-grid/gap. Cards fill the row and wrap at product-grid/card-min-width. |

## Related

Product card, Active filters, Pagination
