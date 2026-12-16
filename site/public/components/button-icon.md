# Button icon

> Square button with only an icon, for compact actions like close, edit or more options. Has no Link hierarchy.

- Category: Buttons
- React: `ButtonIcon`. `import { ButtonIcon } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/buttons-button-icon--docs

## When to use

- In toolbars, table rows and headers where space is tight.
- For actions with a well-known icon: close, search, menu, edit.

### Do not use for

- Actions where the icon is not clear. Use Button with a label instead.
- The main action of a page.

## Anatomy

1. Container (square, padding per size).
2. Icon: via Icon (instance swap). The color follows the hierarchy.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| icon | ReactNode | Required. |
| aria-label | string | Required. Describes the action, not the icon. |
| hierarchy | 'primary' \| 'secondary' \| 'tertiary' | Default 'secondary'. |
| size, loading, destructive |  | Same as Button. |

## Behaviour and states

- Same as Button. When Loading, the spinner replaces the icon.

## Accessibility

- aria-label is required in code. Without it a screen reader does not know what the button does.
- Show the same label in a Tooltip for mouse users.
- Target size at least 24×24 px (WCAG 2.5.8). Size=sm meets this; smaller does not.

## Text and content

- aria-label describes the action: "Close", "Edit project", not "Cross".

## Do

- Combine with a Tooltip with the same text as the aria-label.
- Use Tertiary in rows that repeat a lot, so the page stays calm.

## Don't

- An icon button without an aria-label.
- Two icon buttons with the same icon but a different meaning on one screen.

## Tokens

- `--button-icon-only-{size}-padding`
- `colors are the same as Button`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Hierarchy | Primary, Secondary, Tertiary | Secondary by default in code. |
| Size | sm, md, lg |  |
| State | Default, Hover, Pressed, Focus, Disabled, Loading |  |
| Icon | instance swap | Via _Button icon. |

## Related

Button, Tooltip, Dropdown menu
