# Radio

> One choice from a small set (2 to 6) of options that are all visible. Always in a group.

- Category: Selection controls
- React: `Radio`. `import { Radio } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/selection-controls-radio--docs

## When to use

- Options that exclude each other and that the user must compare.

### Do not use for

- More than 6 options: use Select.
- Several choices: use Checkbox.

## Anatomy

1. Circle with an indicator.
2. Label and optional hint.
3. Group with a legend (RadioGroup).

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| RadioGroup legend | ReactNode | Required. |
| Radio name / value / label / hint |  | Use the same name within a group. |

## Behaviour and states

- Arrow keys move within the group. Tab goes to the next group.

## Accessibility

- Native radios in a <fieldset> with a <legend>.
- One tab stop per group.

## Text and content

- Short labels of the same kind. Use the hint for what happens ("Pay a fixed amount every month.").

## Do

- Select a safe default option if there is one.

## Don't

- A single radio without a group.

## Tokens

- `--selection-*`
- `--selection-control-size (label line height)`
- `--radio-indicator-size`
- `--selection-radio-radius`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Size | sm, md |  |
| Checked | False, True |  |
| State | Default, Hover, Focus, Disabled |  |
| Label / hint | via _Radio |  |

## Related

Checkbox, Select, Button group
