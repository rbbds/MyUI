# Checklist

> Onboarding progress: title, progress bar and steps (done, current, open). The current step shows an explanation and an action.

- Category: Content
- React: `Checklist`, `ChecklistItem`. `import { Checklist, ChecklistItem } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/content-checklist--docs

## When to use

- Complete your account, first steps in a portal.

### Do not use for

- A process in a fixed order on one page: use Stepper.

## Anatomy

1. Title and progress.
2. Steps (slot) with Checklist item: icon, title, explanation and action.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| Checklist title, done, total, labels.progress |  | progressLabel is deprecated. headingLevel default 2. |
| ChecklistItem title, status, description, actions, labels.done |  | status: 'done' \| 'current' \| 'open'. action and doneLabel are deprecated. |

## Accessibility

- Ordered list. The current step has aria-current="step". Done is read out.

## Do

- Hide the checklist when everything is done.

## Tokens

- `--checklist-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Checklist item: State | Done, Current, Open |  |
| Title / Progress text | text |  |
| Items | slot |  |

## Related

Stepper, Progress
