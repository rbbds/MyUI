# Button destructive

> Red variant of Button for actions that delete data or that you cannot undo. Same base, properties and states as Button. Only the color tokens are different.

- Category: Buttons
- React: `Button`. `import { Button } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/buttons-button-destructive--docs

## When to use

- Delete, withdraw, cancel a subscription or other actions you cannot undo.
- The confirm button in a Modal with Type=Destructive.

### Do not use for

- Cancel or close: that is not destructive. Use Secondary.
- Warnings without an action: use Alert with Color=Warning.

## Anatomy

1. Same as Button: container, optional leading icon, label, optional trailing icon.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| destructive | boolean | Set to true on Button or ButtonIcon. All other props are the same as Button. |

## Behaviour and states

- Same as Button.
- Add a confirm step (Modal) when you cannot undo the action.

## Accessibility

- Color is not the only signal: the label names the action ("Delete project").
- The focus ring uses --focus-ring-error so it stays visible on red.

## Text and content

- Say what will be gone: "Delete 3 files" instead of "Delete".
- No "Are you sure?" on the button itself. That question belongs in the Modal title.

## Do

- Put the destructive button on the right in the Modal footer, with "Cancel" (Secondary) next to it.
- Use Tertiary destructive for a delete action in a list or table row.

## Don't

- Use destructive to get attention.
- Run a destructive Primary straight away without a confirm step.

## Tokens

- `--button-{hierarchy}-destructive-{surface|foreground|border}-{state}`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Hierarchy | Primary, Secondary, Tertiary, Link | Primary to confirm, Tertiary or Link for a less prominent delete action. |
| Size | sm, md, lg |  |
| State | Default, Hover, Pressed, Focus, Disabled, Loading |  |
| Label, icons | via _Button | Same as Button. |

## Related

Button, Modal, Menu item (Type=Destructive)
