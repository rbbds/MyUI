# Toggle

> Switch for a setting that works straight away, without saving.

- Category: Selection controls
- React: `Toggle`. `import { Toggle } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/selection-controls-toggle--docs

## When to use

- Settings: notifications on, dark mode on.

### Do not use for

- Choices in a form you still have to submit: use Checkbox.

## Anatomy

1. Track.
2. Knob.
3. Label and optional hint.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| label / hint / size |  | Same as Checkbox. |
| checked / onChange | native |  |

## Behaviour and states

- Switches straight away. Show the result without an extra confirmation.

## Motion and effects

- What moves: The knob slides to the other side (pattern Expand), the track changes color (pattern State).
- Less motion: With data-motion="reduced" or the system setting "reduce motion" it does not move; the end state shows at once. The color change stays.
- In Figma: Figma shows the states, not the movement.

## Accessibility

- Native checkbox with role="switch". Screen readers announce on/off.
- Status is not only color: the knob moves too.

## Text and content

- The label names the setting, not the action: "Notifications", not "Turn on notifications".

## Do

- In settings lists, put the label on the left and the toggle on the right, or the other way round, but always the same.

## Don't

- A toggle that only works after "Save".

## Tokens

- `--toggle-track-{on|off}[-hover]`
- `--toggle-knob`
- `--toggle-padding`
- `--toggle-radius`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Size | sm, md |  |
| Pressed | False, True |  |
| State | Default, Hover, Focus, Disabled |  |
| Label / hint | via _Toggle |  |

## Related

Checkbox, Button group
