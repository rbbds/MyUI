# Rating

> Star rating, read only, in half stars, with the number and the number of reviews as options.

- Category: E-commerce
- React: `Rating`. `import { Rating } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/e-commerce-rating--docs

## When to use

- Product cards and the product page.

### Do not use for

- Giving a rating: that needs a separate input component.

## Anatomy

1. 5 stars (_Rating star: Full, Half, Empty).
2. Value (optional).
3. Number of reviews (optional).

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| value | number | Rounded to halves. |
| max | number | Default 5. |
| count | number |  |
| showValue | boolean |  |
| size | 'sm' \| 'md' |  |
| labels | { rating(value, max), reviews(count) } | Accessible name. Defaults in DEFAULT_RATING_LABELS. |

## Accessibility

- One name for the whole thing: "4.5 out of 5 stars, 128 reviews" (role=img).
- Empty stars have low contrast, but the meaning is in the name and the numbers.

## Do

- Show the number of reviews, so a 5 from 1 review does not mislead.

## Don't

- Stars without a count on a product page.

## Tokens

- `--rating-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Size | sm, md | 16 or 20 px stars. |
| Stars | 1 to 5 in half steps |  |
| Value, Count | text |  |
| Show value, Show count | boolean |  |

## Related

Product card
