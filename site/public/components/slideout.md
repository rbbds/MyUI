# Slideout

> Panel that slides in from the side for side tasks: filters, details, mobile navigation. Content is a native Figma slot.

- Category: Overlays
- React: `Slideout`. `import { Slideout } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/overlays-slideout--docs

## When to use

- Filters or details next to a list that must stay visible.
- Mobile navigation.

### Do not use for

- Short confirmations: use Modal.
- Main tasks: give them their own page.

## Anatomy

1. Header: title, explanation, close button.
2. Content (slot), scrolls.
3. Footer with actions (optional).

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| open / onClose | boolean / () => void |  |
| title / description | ReactNode |  |
| footer | ReactNode |  |
| size | 'sm' \| 'md' \| 'lg' | Always full width on mobile. |
| side | 'right' \| 'left' | Default 'right'. |
| initialFocus | RefObject<HTMLElement> | Element that gets focus when the slideout opens. Default: the close button. |

## Behaviour and states

- Slides in from the side. Escape, the close button or the backdrop closes it (only when the press starts on the backdrop).
- The page behind does not scroll while it is open.

## Motion and effects

- What moves: Slides in from the side (pattern Appear).
- Less motion: Appears at once.
- In Figma: Figma shows the open panel.

## Accessibility

- Native <dialog> with showModal: focus goes in and stays in.
- After closing, focus goes back to the button that opened it.

## Text and content

- The title names the task: "Filters", "Project details".

## Do

- Primary action on the right in the footer.

## Don't

- Open a Slideout from a Slideout or a Modal.

## Tokens

- `--slideout-*`
- `backdrop: --modal-backdrop`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Size | sm (360), md (480), lg (640) |  |
| Title / Supporting text / Show footer | via _Slideout |  |
| Content | slot |  |

## Related

Modal, Header
