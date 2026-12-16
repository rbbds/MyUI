# Price

> Price with an optional old price (sale), a text before and after it, and a VAT text. Amounts are formatted with Intl: en-US and euro by default, or the locale of the LocaleProvider.

- Category: E-commerce
- React: `Price`. `import { Price } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/e-commerce-price--docs

## When to use

- Everywhere a product amount is shown.

### Do not use for

- Totals in an overview: use Cart summary.

## Anatomy

1. Prefix, for example "From".
2. Amount.
3. Old price (struck through, for a sale).
4. Suffix, for example "per piece".
5. VAT text.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| amount | number | Required. |
| compareAt | number | Only shown when it is higher than amount. |
| currency, locale | string | Default 'EUR' and 'en-US'. |
| size | 'sm' \| 'md' \| 'lg' |  |
| prefix, suffix | ReactNode | Small text before and after the amount: "From", "per piece". |
| decimals | number | Fixed number of decimals, for example 3 for a unit price such as €0.523. Default: what the currency uses. |
| vat | 'excl' \| 'incl' | Shows the VAT text after the price. Default: nothing. |
| labels | { was, now, vatExcl, vatIncl } | The hidden "Was" and "Now" for screen readers and the VAT texts. Defaults in DEFAULT_PRICE_LABELS. |

## Behaviour and states

- You can also use formatMoney(amount, currency, locale, decimals) on its own.
- With decimals the amount always has that many decimals: 0.52 with decimals 3 is €0.520. In a list the decimal marks then line up.
- The old price uses the same number of decimals as the amount.

## Accessibility

- Screen readers hear "Was €99.95 Now €79.95". A strike-through alone is not enough.
- Prefix, amount, suffix and VAT text are read as one phrase, in that order: "From €0.523 per piece excl. VAT".

## Text and content

- Show the VAT text when it is not clear from the page: "incl." for consumers, "excl." for business customers.
- Use vat for the VAT text and suffix for the unit ("per piece", "per month"). Then the VAT text is the same everywhere and follows the language.

## Do

- Use the same size and the same number of decimals for all prices in an overview.

## Don't

- An old price that was never real.

## Tokens

- `--price-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Size | sm, md, lg |  |
| Sale | False, True | True: amount in the error color, old price visible. |
| Amount, Compare, Prefix, Suffix, VAT | text |  |
| Show compare, Show prefix, Show suffix, Show VAT | boolean | All off by default. |

## Related

Product card, Cart item
