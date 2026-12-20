# Checkbox

> Separate on/off choice, or several choices from a list. Indeterminate shows that only some of the items below it are chosen.

- Category: Selection controls
- React: `Checkbox`. `import { Checkbox } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/selection-controls-checkbox--docs

## When to use

- Agree to terms, pick several filters, select rows in a table.

### Do not use for

- One choice from a group: use Radio.
- A setting that works straight away: use Toggle.

## Anatomy

1. Box (check mark or dash).
2. Label (optional in Figma, required in code).
3. Hint (optional).
4. Group with a legend (CheckboxGroup; Figma: Checkbox group).

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| label / hint | ReactNode |  |
| indeterminate | boolean | Partly selected. Uses the native indeterminate state. |
| size | 'sm' \| 'md' |  |
| checked / onChange | native |  |
| CheckboxGroup legend | ReactNode | Required. |
| CheckboxGroup hideLegend | boolean | Hides the legend visually, screen readers still read it. Use when a heading or trigger already names the group (Filter group). Figma: Show legend. |

## Behaviour and states

- Clicking the box or the label switches the value. Space when it has focus.
- Pattern "nested checkboxes" (see Examples): a parent with children below it, indented. The parent is checked when all children are, indeterminate when some are, and unchecked when none are. A click on the parent checks or clears all children. Your page keeps this state; Checkbox only shows it. Figma: copy the frame Nested checkboxes from the example.

## Accessibility

- Native <input type="checkbox"> inside a <label>.
- Groups in a <fieldset> with a <legend>.
- Nested checkboxes: put parent and children in one group with a name (role="group" with aria-label, or a fieldset). Screen readers read the indeterminate parent as "mixed".
- Without a visible label: add an aria-label (for example in a table row: "Select Robert Trimp").

## Text and content

- Label as a statement: "Send me updates by email."

## Do

- Put options below each other, not next to each other.

## Don't

- A checkbox that runs an action straight away.
- Negative labels ("Do not receive emails").

## Tokens

- `--selection-{surface|border|foreground}-*`
- `--selection-control-size (label line height)`
- `--selection-border-width`
- `--checkbox-indicator-icon-size`
- `--selection-checkbox-{size}-radius`
- `--selection-{size}-gap`
- `--checkbox-group-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Size | sm, md |  |
| Checked | False, True, Indeterminate |  |
| State | Default, Hover, Focus, Disabled |  |
| Show text / Label / Show hint / Hint text | via _Checkbox |  |

## Related

Radio, Toggle, Table
