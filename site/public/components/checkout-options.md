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
- Pattern "payment methods" (see Examples): the cost in aside ("Free", "+ 2%") with the logo next to it, a short explanation in meta, and a longer explanation as a link in the content of the chosen option.

## Accessibility

- The aside is part of the label, so the price is read out.
- A logo next to the cost is decoration when the title already names the payment method: give it an empty alt or aria-hidden.
- No info button inside the option: the card is a label, and an explanation people need before they choose must be visible.

## Text and content

- A concrete time slot: "Tomorrow between 9:00 and 18:00".
- Say what an extra cost is for in a few words: "2% surcharge for card payments".

## Do

- Show extra costs before the choice, in aside and meta.

## Don't

- Pre-select a payment method that costs extra.
- Hide the reason for a cost behind an info icon.

## Tokens

- `--selection-card-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Selection card group: Legend, Show option 1 to 6 | text, boolean | Part of Selection card group. |
| Selection card: Aside | text | Show the Aside text layer for the price. |
| Selection card: Show aside media | boolean | A gray placeholder for the logo of a payment method. Replace it with your own logo. |
| Selection card: Meta, Content | text, slot | Meta for a short explanation, Content for a link on the chosen option. See Example / Payment methods. |

## Related

Selection card, Address fields, Text
