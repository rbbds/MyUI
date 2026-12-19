# Skeleton

> Gray shapes with a soft shine where content will appear. Shows the layout early, so the page does not jump.

- Category: Utilities
- React: `Skeleton`. `import { Skeleton } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/utilities-skeleton--docs

## When to use

- Lists, cards and tables that take longer than about half a second to load.

### Do not use for

- Short actions inside a button: use Loading on Button.
- Unknown layout: use Spinner.

## Anatomy

1. Text: a line of text (the last line is shorter).
2. Circle: avatar.
3. Rectangle: image or block.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| variant | 'text' \| 'circle' \| 'rect' |  |
| lines | number | Number of text lines. |
| width / height | CSS size |  |

## Behaviour and states

- The shine moves from left to right. With "reduce motion" it stands still.

## Motion and effects

- What moves: A soft shine moves over the shape (pattern Busy).
- Less motion: The shine stops; the shape stays.
- In Figma: Figma shows the shape without the shine.

## Accessibility

- Shapes are aria-hidden.
- Set aria-busy="true" on the container and announce "Loading …" in a status region.

## Do

- Follow the real layout as closely as you can.

## Don't

- Show skeletons for more than a few seconds without an explanation.

## Tokens

- `--skeleton-surface`
- `--skeleton-radius`
- `--skeleton-radius-text`
- `--skeleton-gap`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Type | Text, Circle, Rectangle | Change the width and height for each use. |

## Related

Spinner, Progress
