# Spinner

> Spinning indicator for loading when you do not know how long it takes.

- Category: Utilities
- React: `Spinner`. `import { Spinner } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/utilities-spinner--docs

## When to use

- Content that loads inside an area or card.
- In Button with State=Loading (already built in).

### Do not use for

- When the progress is known: use Progress.
- Whole pages: think about skeleton views.

## Anatomy

1. Track.
2. Indicator.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| size | 'sm' \| 'md' \| 'lg' |  |
| label | string | Default 'Loading'. |

## Behaviour and states

- Spins all the time. Respects prefers-reduced-motion.

## Motion and effects

- What moves: Turns (pattern Busy).
- Less motion: Keeps turning with reduced motion, because it shows that something is busy. Stops with data-motion="none".
- In Figma: Figma shows one frame of the spinner.

## Accessibility

- role="status" with a text label, so screen readers announce the loading.

## Text and content

- The label says what is loading: "Loading projects".

## Do

- Show the spinner only after about 300 ms, so fast actions do not flicker.

## Don't

- Several spinners on one screen at the same time.

## Tokens

- `--spinner-indicator`
- `--spinner-track`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Size | sm, md, lg |  |

## Related

Progress, Button
