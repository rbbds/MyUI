# Textarea

> Multi-line text field for explanations and messages. 128 px high by default, and you can make it taller.

- Category: Form inputs
- React: `Textarea`. `import { Textarea } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/form-inputs-textarea--docs

## When to use

- Free text longer than one sentence.

### Do not use for

- Short values: use Input.

## Anatomy

1. Label.
2. Field with a resize corner.
3. Hint or error message.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| label, hint, error, success, orientation, required |  | Same as Input. No size prop. |
| readOnly | boolean | Same as Input. |
| rows / maxLength | native |  |

## Behaviour and states

- The user can make the field taller.

## Accessibility

- Linked like Input. Mention a character limit in the hint, not only in maxLength.

## Text and content

- Hint with what to expect: "500 characters at most."

## Do

- Match the default height to the expected length.

## Don't

- Let users resize it sideways: that breaks the layout.

## Tokens

- `--textarea-height`
- `--textarea-radius`
- `and --input-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| State | Placeholder, Filled, Focus, Error, Disabled, Success, Read-only | One size. |
| Label, hint, error, success | via _Textarea |  |
| Orientation (on _Textarea (base)) | Vertical, Horizontal |  |

## Related

Input
