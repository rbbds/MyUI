# Verification code

> One-time code (2FA, email check) shown as boxes. In code it is one input, so typing, pasting and SMS autofill all work.

- Category: Form inputs
- React: `VerificationCode`. `import { VerificationCode } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/form-inputs-verification-code--docs

## When to use

- Sign in with a code, confirm an email address or phone number.

### Do not use for

- Other numbers (postcode, card number): use Input.

## Anatomy

1. Label.
2. Boxes (Code digit: Empty, Filled, Focus, Error, Disabled). With 6 characters: two groups of 3 with a dash between them.
3. Hint or error message.
4. "Send a new code".

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| length | number | Default 6. |
| value / defaultValue, onValueChange | string | Digits only. |
| onComplete | (value) => void | When all boxes are filled. |
| grouped | boolean | Two groups with a dash. Default true for length 6. Visual only. |
| label, hint, error, disabled, autoFocus |  |  |

## Behaviour and states

- Anything that is not a digit is ignored. Pasting the whole code works.

## Accessibility

- One input with autocomplete="one-time-code" and inputmode="numeric". The boxes are aria-hidden.

## Text and content

- Say where the code was sent and how long it is valid.

## Don't

- Six separate inputs: that breaks pasting and screen readers.

## Tokens

- `--code-input-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| State | Empty, Typing, Filled, Error, Disabled |  |
| Label / Hint / Show resend |  |  |

## Related

Input
