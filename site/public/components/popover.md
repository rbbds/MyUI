# Popover

> Panel next to a button with an explanation or a small form. Closes with the close button, Escape, Tab out of the panel or a click outside.

- Category: Overlays
- React: `Popover`. `import { Popover } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/overlays-popover--docs

## When to use

- Explain a term (question mark icon).
- Small input without leaving the page.

### Do not use for

- Actions only: use Dropdown menu.
- One sentence on hover: use Tooltip.
- Important choices: use Modal.

## Anatomy

1. Title and close button.
2. Text.
3. Content (slot, optional).
4. Buttons (optional).
5. Arrow to the button (optional).

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| trigger | ReactElement | Gets aria-expanded, aria-controls and onClick. |
| title, children, actions | ReactNode |  |
| closable | boolean | Default true. |
| align | 'start' \| 'end' |  |
| arrow | boolean | Arrow that points to the middle of the button. Default false. |
| open, onOpenChange |  | Optional, for controlled use. |

## Behaviour and states

- Focus moves to the panel when it opens. The close button and Escape move it back to the button; Tab out or a click outside leave it where it went.
- Inside a Modal, Escape closes only the popover. It opens in the top layer and stays inside the screen.

## Accessibility

- Non-modal dialog with the title as its name.

## Tokens

- `--popover-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Arrow | None, Top, Bottom, Left, Right | Side of the arrow. Top: the popover sits below the button. |
| Title / Text | text |  |
| Show title / Closable / Show text / Show content / Show actions | boolean |  |

## Related

Tooltip, Dropdown menu, Modal
