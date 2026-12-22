# Price breakdown

> What a configured product costs and what the price is made of: lines, price per piece and the total. The status says how sure the price is: indicative (with the assumptions), calculating, final, or not available (with a next step).

- Category: E-commerce
- React: `PriceBreakdown`. `import { PriceBreakdown } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/e-commerce-price-breakdown--docs

## When to use

- Next to a Step list in a product configurator, visible from the first step.
- In a quote, or wherever a price depends on choices that are not all made yet.

### Do not use for

- The totals of a cart or checkout: use Cart summary.
- A price per quantity tier: use Tier pricing table.
- One fixed price: use Price.

## Anatomy

1. Title.
2. Status: an icon, the status text and a detail (the assumptions, or what to do when there is no price).
3. Lines (slot in Figma): label, optional detail, amount or text such as "Free".
4. Per piece, total, and the other VAT amount below it.
5. Actions (slot), for example "Request a quote".

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| status | 'calculating' \| 'indicative' \| 'final' \| 'unavailable' | Required. |
| detail | ReactNode | Indicative: the assumptions, like "Based on 1 colour, single-sided, 100 pieces." Unavailable: what to do now. |
| lines | { label, detail?, amount?, value? }[] | value is text instead of an amount, for example "Free". Hidden when unavailable. |
| perPiece, total, totalSecondary | number | totalSecondary is the other VAT amount, shown smaller below the total. |
| actions | ReactNode | For example a Button. |
| title, headingLevel | ReactNode, 2 to 6 | Default "Price" and 2. |
| currency, locale | string | Default EUR and the LocaleProvider. |
| labels | PriceBreakdownLabels | Status texts, Per piece, the total labels and the announcement. Dutch in the nl-NL locale. |

## Behaviour and states

- Calculating keeps the last lines, amounts and assumptions in place, greyed, so nothing moves while the price is calculated.
- When the price is ready or not available, the result is read out once. The calculating step is not read out.
- Unavailable hides the lines and the amounts.

## Motion and effects

- What moves: While the price is calculated, the status icon turns (pattern Busy). Amounts stay in place, so nothing jumps.
- Less motion: Keeps turning with reduced motion, because it shows that something is busy. Stops with data-motion="none".
- In Figma: Figma shows Calculating; the icon does not turn in Figma.

## Accessibility

- A region named by its title. Use one per page, or give each its own title.
- Lines and totals are description lists, so a screen reader reads the label with the amount.
- Status is an icon plus text, never only a color. While calculating the region has aria-busy.

## Text and content

- Detail for indicative: the choices the price is based on, in a few words.
- Detail for unavailable: what happens next, like "Request a quote. We calculate the price for you within one working day."

## Do

- Show it from the first step, with the indicative status and its assumptions.
- Keep the same lines while calculating, so people see what changes.

## Don't

- Hide the price until every step is done.
- Show a final price while choices that change it are still open.

## Tokens

- `--price-breakdown-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Status | Indicative, Calculating, Final, Unavailable |  |
| Title, Status label, Assumptions | text | With Show title, Show status and Show assumptions. |
| Lines | slot | Put _Price breakdown line instances here: Label, Detail (Show detail), Value. |
| Per piece, Total label, Total, Note | text | With Show per piece and Show totals. |
| Actions | slot | With Show actions. |

## Related

Step list, Action bar, Cart summary, Tier pricing table, Price
