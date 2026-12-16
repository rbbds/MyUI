# Testimonial

> A quote from a real customer, with their name, role and optional stars.

- Category: Marketing
- React: `Testimonial`. `import { Testimonial } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/marketing-testimonial--docs

## When to use

- Proof from customers on a marketing page.

### Do not use for

- Made-up quotes or names: only use real quotes, with permission.

## Anatomy

1. Rating (optional).
2. Quote.
3. Avatar, name and role.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| quote, name | ReactNode | Required. |
| jobTitle | ReactNode | Role and company. |
| avatar | ReactNode | Usually an Avatar. |
| rating | number | Stars from 0 to 5. |
| variant | 'card' \| 'large' | Default 'card'. |

## Behaviour and states

- Large adds quotation marks around the quote.
- In a TestimonialGrid the cards get the same height.

## Accessibility

- A figure with a blockquote and a figcaption.
- The rating says its value to screen readers ("5 out of 5 stars").

## Text and content

- One or two sentences, in the words of the customer.

## Do

- Ask the customer before you publish the quote.

## Don't

- Stars without a real rating of this customer.

## Tokens

- `--testimonial-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Type | Card, Large | Large: one big quote in the middle. |
| Show rating / avatar | boolean | Rating is off by default. |

## Related

Rating, Avatar
