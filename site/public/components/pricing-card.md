# Pricing card

> One plan in a pricing section: badge, name, description, price, what you get and a button.

- Category: Marketing
- React: `PricingCard`. `import { PricingCard } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/marketing-pricing-card--docs

## When to use

- Two to four plans next to each other, in a PricingGrid.

### Do not use for

- Volume prices of one product: use Tier pricing table.

## Anatomy

1. Badge (optional, any text).
2. Name.
3. Description.
4. Price and period.
5. List title (optional) and a list with checks.
6. Button at the bottom.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| name, price | ReactNode | Required. Write the price as you show it: "€29". |
| description, badge, period, featuresTitle | ReactNode |  |
| features | ReactNode[] | Each item gets a check. |
| action | ReactNode | A Button or LinkButton. It fills the width. |
| featured | boolean |  |
| headingLevel | 2 \| 3 \| 4 | Default 3. |

## Behaviour and states

- In a PricingGrid every card has the same height and the button sits at the bottom, so the buttons line up.

## Motion and effects

- Effect props: The featured card uses elevation lg: a shadow, and in Dark a lighter surface.
- What moves: Nothing moves.
- Less motion: No change.
- In Figma: Figma shows Featured with the same elevation.

## Accessibility

- The name is a heading, the list is a real list.
- A plan that is not available: a button with aria-disabled and a text that says why ("Coming soon").
- The featured card is not only marked by color: give it a badge.

## Text and content

- Name of one or two words.
- Period says what the price is for: "per month", "One-time payment".
- Button text says what happens: "Choose Pro".

## Do

- Feature at most one plan.

## Don't

- Hide fees: put them in the period or a note under the grid.

## Tokens

- `--pricing-card-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Featured | False, True | True: brand border and a shadow. |
| Show badge / description / list title | boolean | List title is off by default. |
| Items | slot | The lines of the list. |

## Related

Icon list, Badge, Tier pricing table
