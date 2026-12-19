# Input

> Single-line text field with a label, hint and error message. Label, hint and error are part of the component, so they are always linked correctly.

- Category: Form inputs
- React: `Input`. `import { Input } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/form-inputs-input--docs

## When to use

- Short free input: name, email address, amount, search term.

### Do not use for

- Long text: use Textarea.
- A choice from a fixed list: use Select or Radio.

## Anatomy

1. Label (with an optional help icon).
2. Field: optional leading icon, value or placeholder.
3. Hint: extra explanation below the field.
4. Error message: replaces the hint when State=Error.
5. Success message: replaces the hint when State=Success.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| label | ReactNode | Required. |
| hideLabel | boolean | Hidden visually, still there for screen readers. |
| hint | ReactNode |  |
| error | ReactNode | Sets aria-invalid and links the message. |
| success | ReactNode | Message after a check the user cannot see. Replaces the hint, shows a check icon (Input) and has role="status". error wins. |
| orientation | 'vertical' \| 'horizontal' | horizontal: label to the left. Below 600px form width the label goes back on top. |
| readOnly | boolean | Native. No border, fill or shadow; the required mark is hidden. |
| required | boolean |  |
| size | 'sm' \| 'md' \| 'lg' |  |
| iconLeading | ReactNode |  |
| prefix / suffix | ReactNode | Fixed text before or after the value. Read out through aria-describedby. |
| help | ReactNode | Extra explanation behind a help icon in the field, shown in a Tooltip. Figma: Help icon. |
| labels | { help } | Name of the help button. Default "More information". |

## Behaviour and states

- Focus: a blue border plus a focus ring. When a button in the field (clear, help, calendar) has focus, only that button gets the ring.
- Error: red border and error message. Stays until the input is correct.
- Disabled: you cannot edit it, lower contrast colors.
- Success: green border, check icon and message. Focus shows the normal focus ring.
- Read-only: you can select and copy the value, not change it. It can still get focus.
- Horizontal: the label sits on the same text line as the value. When the form is narrower than 600px, the label goes on top. Figma does not show this.

## Accessibility

- The label is linked with for/id. Hint and error with aria-describedby.
- With an error: aria-invalid="true".
- A placeholder is not a label and disappears when you type.
- Use autocomplete for personal data (WCAG 1.3.5).
- The success message is linked with aria-describedby and has role="status", so screen readers announce it when it appears. Fields without success are unchanged.
- Read-only is not disabled: the field stays in the tab order and screen readers say it is read-only.

## Text and content

- Label: a short noun ("Email address").
- Error message: say what is wrong and how to fix it. "Enter a valid email address, for example name@example.com."
- Only use a placeholder as an example of the format.

## Do

- Validate when the user leaves the field or submits, not on every key press.
- Mark optional fields if most fields are required (or the other way round).
- Use success only after a check the user cannot see: a discount code, a VAT number, an address lookup.
- For a whole block of read-only data (an account overview), use Description list.

## Don't

- A placeholder as the only label.
- Error messages without a solution ("Invalid input").
- A success message on every valid field.
- Disabled for data the user may read and copy: use readOnly.

## Tokens

- `--input-{surface|border|foreground}-*`
- `--input-border-success`
- `--input-foreground-success`
- `--input-success-icon-size`
- `--input-surface-readonly`
- `--input-border-readonly`
- `--field-horizontal-label-width`
- `--field-horizontal-gap`
- `--input-addon-foreground`
- `--input-{size}-padding-*`
- `--input-radius`
- `--input-gap`
- `--input-field-gap`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Size | sm, md, lg |  |
| State | Placeholder, Filled, Hover, Focus, Error, Error empty, Error focus, Disabled, Success, Read-only | Error: invalid input, the value stays dark. Error empty: a required field left empty, the placeholder stays. Success: after a check the user cannot see. Read-only: no border or fill, the padding stays. |
| Orientation (on _Input (base)) | Vertical, Horizontal | Horizontal puts the label to the left, 200px wide. Select the nested base in the instance to change it. |
| Success text | text | Visible with Success. |
| Label / Show label | text / boolean | Only hide the label visually, never in code. |
| Hint text / Show hint | text / boolean |  |
| Error text | text | Visible with Error. |
| Icon leading / Leading icon / Help icon | boolean / swap / boolean |  |
| Show prefix / Prefix | boolean / text | Fixed text before the value, for example "€". |
| Show suffix / Suffix | boolean / text | Fixed text after the value, for example "per month". |

## Related

Select, Textarea, Field (React)
