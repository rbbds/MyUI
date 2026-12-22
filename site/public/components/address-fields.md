# Address fields

> Dutch address: first postcode, house number and addition, then street and city. With autocomplete attributes and a postcode check.

- Category: E-commerce
- React: `AddressFields`. `import { AddressFields } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/e-commerce-address-fields--docs

## When to use

- Delivery and billing address.

### Do not use for

- Addresses in other countries: they use a different format.

## Anatomy

1. Row: Postcode, House number, Addition.
2. Street.
3. City.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| value / defaultValue, onValueChange | Partial<Address> | { postcode, houseNumber, addition, street, city } |
| section | 'shipping' \| 'billing' | For autocomplete. |
| errors | Partial<Record<keyof Address, string>> | For example from the server. |
| labels | { postcode, houseNumber, addition, additionHint, street, city, postcodeInvalid } | Defaults in DEFAULT_ADDRESS_FIELDS_LABELS. |

## Behaviour and states

- The postcode is put in capitals and checked when you leave the field (1234 AB).
- You can fill in street and city in advance with a postcode API. That is not part of the component.

## Accessibility

- All fields have a visible label and autocomplete, so browsers and password managers can fill them in.

## Text and content

- Error message with an example: "Enter a postcode like 1234 AB."

## Do

- Only ask for what you need.

## Don't

- House number and addition in one field.

## Tokens

- `--input-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| State | Empty, Filled, Error | Error: postcode error. |

## Related

Input, Checkout options
