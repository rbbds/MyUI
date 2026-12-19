# Action bar

> A bar fixed at the bottom of a small screen with the total and the main action, for a product configurator or a long form. It hides while the on-screen keyboard is open and keeps its own height free at the end of the page.

- Category: E-commerce
- React: `ActionBar`. `import { ActionBar } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/e-commerce-action-bar--docs

## When to use

- A configurator or a long form on a phone, where the total and the main action must stay in reach.

### Do not use for

- Wide screens: show a Price breakdown next to the steps. The bar hides from 900px by default.
- Navigation between pages: use Bottom navigation.
- More than two actions.

## Anatomy

1. Label (the status, or your own text), with a spinner while calculating and an optional hint on the same line.
2. The amount.
3. Actions (slot): usually one Button.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| status | 'ready' \| 'incomplete' \| 'calculating' \| 'unavailable' | Required. |
| label | ReactNode | Default from labels per status. |
| amount | number | Hidden when unavailable. Formatted with currency and locale. |
| hint | ReactNode | Short text after the label, on one line. |
| actions | ReactNode | Required. Usually one Button. Give it loading while the action runs. |
| fixed | boolean | Default true: fixed to the bottom, with its height kept free in the page. False: in the flow. |
| smallScreensOnly | boolean | Default true: hidden from 900px. |
| currency, locale, labels |  | labels: the region name and the label per status. Dutch in the nl-NL locale. |

## Behaviour and states

- Keep the action enabled while choices are open. On click, open the missing step, move focus there and set that step to error with a message.
- A click while the price is calculating waits for the price: give the Button loading, add at the new price, and add nothing when no price comes.
- Hides while a text field has focus and the visual viewport is clearly smaller than the window, which means the on-screen keyboard is open. Browsers only allow an estimate; test it on real phones.
- Keeps its own height free at the end of the page, and stays above the home indicator of a phone.

## Motion and effects

- What moves: While the price is calculated, the icon turns (pattern Busy).
- Less motion: Keeps turning with reduced motion, because it shows that something is busy. Stops with data-motion="none".
- In Figma: Figma shows Calculating; the icon does not turn in Figma.

## Accessibility

- A region named "Total and action" (labels.region). Use one per page.
- While calculating the region has aria-busy.
- Status is text plus a spinner, never only a color. The amount is not read out on every change: the Price breakdown on the page does that.

## Text and content

- Hint: what is missing, in a few words: "choose a logo first".

## Do

- Use the same status and amount as the Price breakdown on the page.

## Don't

- Disable the action without saying why.
- Put more than two actions in the bar.

## Tokens

- `--action-bar-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Status | Ready, Incomplete, Calculating, Unavailable, Processing | Processing: the Button in its Loading state. |
| Label, Amount, Hint | text | With Show amount, Show hint and Show status icon. |
| Actions | slot |  |

## Related

Price breakdown, Step list, Add to cart, Bottom navigation
