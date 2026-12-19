# Tooltip

> Short explanation that shows on hover and keyboard focus. Never for essential or interactive content.

- Category: Feedback
- React: `Tooltip`. `import { Tooltip } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/feedback-tooltip--docs

## When to use

- Label for a Button icon.
- Short explanation of an abbreviation or icon.

### Do not use for

- Information the user needs to continue: put it on the page.
- Links or buttons in the tooltip.

## Anatomy

1. Bubble with a title.
2. Supporting text (optional).
3. Arrow (optional, four directions).

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| title | ReactNode | Required. |
| text | ReactNode | Supporting text. |
| placement | 'top' \| 'bottom' \| 'left' \| 'right' |  |
| children | ReactElement | The trigger. |

## Behaviour and states

- Shows on hover and focus. Hides on leave, blur and Escape. The pointer can move onto the tooltip without hiding it.
- Opens in the top layer, so a Modal or a table cannot clip it. It moves to the other side when there is no room.

## Motion and effects

- What moves: Fades in and out (pattern Appear).
- Less motion: Fades in short; with data-motion="none" it appears at once.
- In Figma: Figma shows the visible tooltip.

## Accessibility

- role="tooltip", linked to the trigger with aria-describedby.
- Escape closes the tooltip without moving focus, also when it is open by hover (WCAG 1.4.13). Inside a Modal it closes only the tooltip.

## Text and content

- One sentence at most.

## Do

- Add a tooltip to every Button icon.

## Don't

- A tooltip on disabled elements: they do not get focus.

## Tokens

- `--tooltip-{surface|foreground|foreground-secondary}`
- `--tooltip-padding-*`
- `--tooltip-radius`
- `--tooltip-gap`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Text | text |  |
| Arrow | None, Top, Bottom, Left, Right |  |
| Supporting text | False, True |  |

## Related

Button icon
