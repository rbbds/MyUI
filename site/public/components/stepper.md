# Stepper

> Shows where the user is in a process with several steps. Built from Step variants (Complete, Current, Upcoming). Compact is the mobile version: a short title above a bar per step.

- Category: Navigation
- React: `Stepper`. `import { Stepper } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/navigation-stepper--docs

## When to use

- Application flows and forms with 3 to 6 steps.

### Do not use for

- Content of the same level: use Tabs.
- More than 6 steps: group the steps.

## Anatomy

1. Indicator: number or check mark.
2. Connecting line.
3. Title and optional explanation.
4. Compact: number and title above a bar. No description.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| steps | { title, description?, href? }[] | href only for completed steps. |
| current | number | Index (from 0) of the current step. |
| orientation | 'horizontal' \| 'vertical' \| 'compact' | Horizontal becomes compact below 600px. |
| label | string | Name of the navigation. Default 'Progress'. |
| labels | { complete, current, upcoming } | Screen reader text per status. Default 'completed', 'current step', 'to do'. statusLabels is deprecated. |

## Behaviour and states

- Completed steps with an href are links back.

## Accessibility

- <nav> with an aria-label and an <ol>.
- The current step has aria-current="step". Each step says its status in text, not only with color.

## Text and content

- Titles as nouns: "Details", "Review".
- Keep titles to one or two words, so they fit in the compact version on a 320px screen.

## Do

- Let the user go back to completed steps.

## Don't

- Jump ahead to steps that are not ready yet.

## Tokens

- `--stepper-*`
- `--stepper-compact-{bar-height|gap}`
- `--stepper-foreground-complete`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Stepper: Orientation | Horizontal, Vertical, Compact | In templates, Orientation is bound to layout-tokens/breakpoint/stepper: Compact at Mobile (xs). |
| _Step: Orientation / Status | Horizontal, Vertical, Compact / Complete, Current, Upcoming | Three bases, because the layout is different. |
| _Step: Number / Title / Description / Show description / Show connector | via _Step | Turn Show connector off on the last step. |

## Related

Progress, Tabs
