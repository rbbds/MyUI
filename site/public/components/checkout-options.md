# Checkout options

> A pattern, not a component: delivery and payment options as a Selection card group, with the price or a logo on the right (prop aside). Copy the example in Figma and change the texts.

- Category: E-commerce
- React: `SelectionCardGroup`, `SelectionCard`. `import { SelectionCardGroup, SelectionCard } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/e-commerce-checkout-options--docs

## When to use

- Checkout: delivery, payment method, insurance.

### Do not use for

- Options without an explanation or price: a normal Radio is enough.

## Anatomy

1. Legend.
2. Selection cards (radio) with title, description and aside.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| SelectionCard aside | ReactNode | Price ("Free", "€2.95") or logo. |
| SelectionCardGroup legend | ReactNode |  |

## Behaviour and states

- Native radio group: arrow keys switch.

## Accessibility

- The aside is part of the label, so the price is read out.

## Text and content

- A concrete time slot: "Tomorrow between 9:00 and 18:00".

## Don't

- Pre-select a payment method that costs extra.

## Tokens

- `--selection-card-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Selection card group: Legend, Show option 1 to 6 | text, boolean | Part of Selection card group. |
| Selection card: Aside | text | Show the Aside text layer for the price. |

## Related

Selection card, Address fields
