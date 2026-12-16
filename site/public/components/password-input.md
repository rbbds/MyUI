# Password input

> Password field with show/hide. For a new password also a strength meter and rules that tick off as you type.

- Category: Form inputs
- React: `PasswordInput`. `import { PasswordInput } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/form-inputs-password-input--docs

## When to use

- Sign in (the field only).
- Choose or change a password (showStrength).

## Anatomy

1. Input with an eye button.
2. Strength meter (4 parts) and label.
3. Rules with a check mark.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| value / defaultValue, onValueChange | string | onChange with the value is deprecated; in 2.0.0 onChange gets the native event. |
| showStrength | boolean | Shows the meter and rules. Sets autocomplete new-password. |
| requirements | { label, test }[] | Default: 12 characters, upper and lower case letter, digit or symbol. |
| labels | { show, hide, empty, weak, fair, good, strong, met, notMet } | Names of the toggle button and strength texts. showLabel and hideLabelText are deprecated. Defaults in DEFAULT_PASSWORD_INPUT_LABELS. Translate the rules with passwordRequirements(labels). |

## Behaviour and states

- The eye button switches between hidden and visible.

## Accessibility

- Eye button whose name says what it does: "Show password" or "Hide password" (no aria-pressed as well, so it is not read twice).
- Strength is read out (aria-live). Rules are linked as a description with "met" or "not met yet".

## Text and content

- Write rules in a positive way.

## Don't

- Block pasting.

## Tokens

- `--password-strength-*`
- `--input-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Strength | Empty, Weak, Fair, Good, Strong |  |
| Visible | False, True |  |
| Show strength / Show requirements | boolean |  |

## Related

Input
