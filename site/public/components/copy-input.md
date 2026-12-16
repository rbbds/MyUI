# Copy input

> Value to copy, like an account ID, reference number or API key. After copying it shows "Copied" for 2 seconds.

- Category: Form inputs
- React: `CopyInput`. `import { CopyInput } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/form-inputs-copy-input--docs

## When to use

- Numbers that people need to fill in or mention somewhere else.

### Do not use for

- Long text or code: use a code block.

## Anatomy

1. Label.
2. Read-only field.
3. Button with an icon (Copy / Copied).

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| value | string | Required. |
| label, hint |  |  |
| labels | { copy, copied, copiedMessage } | The single props are deprecated. |

## Behaviour and states

- Copies with the clipboard. If that fails, the text is selected.

## Accessibility

- After copying there is a status message for screen readers.
- The field is read-only but can get focus, and selects its text on focus.

## Tokens

- `--copy-input-gap`
- `--input-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| State | Default, Copied |  |

## Related

Input, Button
