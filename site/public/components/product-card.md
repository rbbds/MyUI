# Product card

> Product tile for overviews and carousels: image, brand, title, rating, colors, price and an optional button. The whole card is clickable through the title.

- Category: E-commerce
- React: `ProductCard`. `import { ProductCard } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/e-commerce-product-card--docs

## When to use

- Product overviews, search results, "You may also like".

### Do not use for

- Long descriptions: they belong on the product page.
- More than one primary action per card.

## Anatomy

1. Media (square) with a badge on the left and a wishlist button on the right.
2. Brand or category (meta).
3. Title (link to the product page).
4. Rating (sm).
5. Color dots (4 at most plus "+n").
6. Price and an optional stock status.
7. Optional: "Add to cart" button.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| title, href | string | Required. The title is the link. |
| image | { src, alt? } | Leave alt empty if the image adds nothing to the title. |
| meta, badge | ReactNode | Badge for example <Badge color="error">Sale</Badge>. Two or more Badges stack. |
| description | ReactNode | A short line under the title, like "Delivered within 5 working days". |
| price, compareAt, currency | number, number, string | compareAt higher than price = sale. |
| pricePrefix, priceSuffix, vat, priceDecimals | ReactNode, ReactNode, 'excl' \| 'incl', number | Passed to Price: "From €2.45 per piece excl. VAT". priceDecimals for unit prices like €0.523. |
| rating, reviewCount | number |  |
| swatches | string[] | CSS colors. The number is read out, the dots are not. |
| stock | 'in-stock' \| 'low' \| 'out' \| 'preorder' |  |
| wishlisted, onToggleWishlist | boolean, () => void | Button with aria-pressed. |
| onAddToCart, addToCartLabel | () => void, string | Shows the button. |
| layout | 'vertical' \| 'horizontal' |  |
| hoverEffect | 'shadow' \| 'lift' \| 'none' | Default shadow: elevation md and the title underlined. lift also moves up 2px. Only in code: lift. |
| mediaHover | 'none' \| 'zoom' \| 'dim' | Default none. Only in code. Zoom stops with reduced motion. |
| labels | { wishlist(title), colors(n) } | Defaults in DEFAULT_PRODUCT_CARD_LABELS. |

## Behaviour and states

- A click on the card opens the product page. The wishlist and cart buttons sit on top and work on their own.
- On hover: a shadow and an underlined title. On keyboard focus: a focus ring around the whole card.

## Motion and effects

- Effect props: hoverEffect (shadow, lift, none) and mediaHover (none, zoom, dim). Hover and focus use elevation md.
- What moves: Hover and focus: the shadow changes (pattern State). lift moves the card up 2px, zoom grows the image a little.
- Less motion: Shadow, surface, underline and dim stay. Lift and zoom do not move.
- In Figma: Figma shows State Hover and Focus (the shadow effect). Lift, zoom and dim exist only in code.

## Accessibility

- One tab stop for the card (the title), plus the buttons.
- Wishlist button named "Save {title} to wishlist" with aria-pressed.
- Price: "Old price … Now …" for screen readers.

## Text and content

- Short, clear title, without the brand name if it is already in meta.

## Do

- Use the same image ratio for all products in an overview.

## Don't

- A second link in the card next to the title.
- Use only color to show "sale": also use the badge.

## Tokens

- `--product-card-*`
- `--price-*`
- `--rating-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Layout | Vertical, Horizontal | Horizontal for lists and search results. |
| State | Default, Hover, Focus, Sold out | Hover: elevation md and the title underlined. Focus: the focus ring with the same surface and underline. Sold out: button off, image dimmed, stock status visible. |
| Title, Meta | text |  |
| Description / Show description | text / boolean | A short line under the title, like a delivery time. |
| Show badge / Show second badge | boolean | Two labels stack in the top left corner. |
| Show badge / wishlist / rating / swatches / stock / button | boolean | Replace the image with an image fill on Media. |
| Price: Show prefix, Show suffix, Show VAT | boolean | On the nested _Price (base): "From", "per piece" and "excl. VAT". |

## Related

Product grid, Price, Rating, Stock indicator
