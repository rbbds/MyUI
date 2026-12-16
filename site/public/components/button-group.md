# Button group

> Row of joined buttons where one is active, like a period choice (Day, Week, Month). Also called a segmented control or toggle button group. Built from Button group items.

- Category: Buttons
- React: `ButtonGroup`. `import { ButtonGroup } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/buttons-button-group--docs

## When to use

- Switch between 2 to 5 views or filters of the same content.
- When the choice works straight away, without saving.

### Do not use for

- Separate actions next to each other: use separate Buttons with space between them.
- Navigation between sections with their own content: use Tabs.
- More than 5 options: use Select.

## Anatomy

1. Group container with a shared border.
2. Items: label, optional leading icon. The active item has a ring and background in the brand color.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| options | { value, label, icon?, disabled? }[] | disabled on an option disables only that option. |
| disabled | boolean | Disables all options. |
| value / defaultValue | string | Leave value out to let the group keep its own state. |
| onValueChange | (value) => void | onChange is deprecated (removed in 2.0.0). |
| label | string | Name of the group, for example "Period". aria-label also works. |

## Behaviour and states

- Click or Enter/Space makes an item active. There is always exactly one active item.
- Disabled: the option cannot be chosen and is skipped by Tab. Use it for an option that does not apply now, and say why nearby.

## Accessibility

- role="group" with an aria-label on the group.
- Items are buttons with aria-pressed. The active item has aria-pressed="true".
- The active item does not rely on a light background alone: its ring has at least 3:1 contrast with the page and with its own background (WCAG 1.4.11), checked by npm run check:contrast.

## Text and content

- Short labels of the same kind: "Day", "Week", "Month".

## Do

- Keep the order logical (small to large, in time order).

## Don't

- Mix items with different kinds of actions.
- A Button group without an active default value.

## Tokens

- `--button-group-{surface|foreground|border}`
- `--button-group-{surface|foreground|border}-current`
- `--button-group-border-width-current`
- `--button-group-surface-hover`
- `--button-group-{foreground|border}-disabled`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Item: Position | First, Middle, Last | Sets which corners are rounded. |
| Item: State | Default, Hover, Focus, Current, Disabled | Current marks the active option with a 2 px ring in the brand color, on every side. |
| Item: Label, Icon leading, Leading icon | via _Button group item |  |

## Related

Tabs, Button, Radio
