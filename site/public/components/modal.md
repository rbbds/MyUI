# Modal

> Dialog for a focused task or a confirmation. Blocks the rest of the page until the user makes a choice. The content sits in a native Figma slot.

- Category: Overlays
- React: `Modal`. `import { Modal } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/overlays-modal--docs

## When to use

- Confirm an action you cannot undo.
- A short task without leaving the context.

### Do not use for

- Long forms or a lot of content: use a separate page.
- Messages without a choice: use Alert or Toast.

## Anatomy

1. Backdrop.
2. Panel: featured icon (optional), title, supporting text, close button.
3. Content (slot).
4. Footer with a Secondary action and a Primary action.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| open / onClose | boolean / () => void |  |
| title | ReactNode | Required. |
| description | ReactNode |  |
| icon | ReactNode | Featured icon. |
| footer | ReactNode | Buttons. |
| size | 'sm' \| 'md' \| 'lg' |  |
| labels | { close } | Default 'Close'. closeLabel is deprecated. |
| headingLevel | 2 \| 3 \| 4 | Default 2: a dialog is its own context. |
| className, ref, ...rest |  | Go to the <dialog>. |
| initialFocus | RefObject<HTMLElement> | Element that gets focus when the modal opens, e.g. the first field. Default: the close button. |

## Behaviour and states

- Native <dialog> with showModal: focus goes into the dialog and stays there.
- Escape, the close button or a click on the backdrop closes the modal. A click only counts when the press starts on the backdrop, so selecting text and letting go outside keeps it open.
- A <form method="dialog"> inside closes it through onClose.
- The page behind does not scroll while the modal is open.

## Accessibility

- aria-labelledby points to the title, aria-describedby to the explanation.
- After closing, focus goes back to the element that opened the modal.

## Text and content

- Title as a question when you confirm: "Delete project?".
- Buttons name the result: "Delete" and "Cancel", not "Yes" and "No".

## Do

- Primary on the right, Secondary on the left in the footer.

## Don't

- Open a modal from a modal.
- Show important content only in a modal.

## Tokens

- `--modal-{surface|backdrop|padding|radius|gap}`
- `--modal-foreground-*`
- `--modal-footer-gap`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Size | sm, md, lg |  |
| Type | Default, Destructive | Destructive uses a red featured icon and Button destructive. |
| Title / Supporting text / Featured icon | via _Modal |  |
| Content | slot | Leave it empty if there is no extra content. |

## Related

Button destructive, Featured icon, Alert
