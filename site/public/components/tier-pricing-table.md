# Tier pricing table

> Unit price per quantity tier, for bulk orders. The row that matches the current quantity is marked.

- Category: E-commerce
- React: `TierPricingTable`. `import { TierPricingTable } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/e-commerce-tier-pricing-table--docs

## When to use

- Product page for bulk orders, above or next to Add to cart.
- Anywhere the price each depends on the quantity.

### Do not use for

- One fixed price: use Price.
- Comparing plans or products: use a Table.
- The total of the order: show that next to the buy button or in Cart summary.

## Anatomy

1. Optional title, with an "Indicative" badge when prices are an estimate.
2. Table: quantity, price each and optionally the saving compared to the first tier.
3. Active row: tinted, a line on the left and bold text. The saving is green on a normal row and takes the text color on the active row, for contrast.
4. Optional line below: the VAT text and a footnote.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| tiers | { min, unitPrice }[] | 2 to 8 tiers. A tier ends where the next one starts, so there is no max. |
| quantity | number | The matching row is marked. Below the first tier no row is marked. |
| onTierSelect | (tier) => void | Makes the quantity of each row a button. Set your quantity to tier.min. |
| title, footnote | ReactNode |  |
| vat | 'excl' \| 'incl' | Shows "Prices excl. VAT" or "Prices incl. VAT" once, below the table. |
| decimals, currency, locale |  | As in Price. Use decimals 3 for unit prices such as €0.523. |
| showSaving | boolean | Default true. The saving is a rounded percentage compared to the first tier. |
| indicative | boolean | Shows the "Indicative" badge. |
| loading | boolean | Skeleton rows. |
| density | 'default' \| 'compact' |  |
| labels | TierPricingLabels | Column names, the range text, the hidden texts and the hint. Defaults in DEFAULT_TIER_PRICING_LABELS. |
| useTierPricing(tiers, quantity, options) | { active, next, missing, hint } | Hook for the page. hint is a ready-made text such as "Add 200 more and pay €0.480 each": pass it to quantityHint of Add to cart. |

## Behaviour and states

- The active row follows the quantity. Keep the quantity in the page and give it to both this table and Add to cart.
- With onTierSelect a click on a quantity sets the quantity to the start of that tier. The whole first cell is the click target.
- The hint to the next tier is not in the table. It belongs next to the quantity, where the customer acts: use useTierPricing and quantityHint.
- The tiers are sorted by quantity, whatever order you give them in.

## Accessibility

- A real table with column headers, so a screen reader reads "Price each" with every price.
- The active row has aria-current and the hidden text "Your price". Color is not the only signal: there is a line on the left and bold text.
- When the tier changes, the new price is read out (status).
- A row button is named after its range and what it does: "250 – 499 set quantity to 250".

## Text and content

- Title: say what the table is. "Volume prices".
- Use the footnote for what the price includes: "Including one print position".

## Do

- Use the same decimals as in Price on the same page.
- Show the VAT text once, below the table.

## Don't

- More than 8 tiers.
- A second hint in the page that says the same as the active row.

## Tokens

- `--tier-pricing-*`
- `--table-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Density | Default, Compact |  |
| State | Default, Loading |  |
| Saving | True, False | Shows or hides the Saving column. |
| Title, Show title | text, boolean |  |
| Show indicative badge | boolean | Off by default. |
| Footnote, Show footnote | text, boolean |  |
| Rows | 8 rows of _Tier row, 4 visible | Show rows 5 to 8 in the layers panel. On a row: State (Default, Hover, Active, Focus), Selectable, Quantity, Price, Saving, Has saving. |

## Related

Price, Add to cart, Quantity stepper, Table
