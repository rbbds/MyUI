# Step list

> A list of collapsible steps with a status per step: a number or icon, a title, the chosen value, a status message and an optional aside such as a price effect. All steps are in the page from the start. For a product configurator, a checkout on one page, a request form or onboarding.

- Category: Content
- React: `StepList`, `StepListItem`. `import { StepList, StepListItem } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/content-step-list--docs

## When to use

- A task in steps on one page where people go back and change an earlier choice: a product configurator, a checkout on one page.
- Steps that each need a status: done, needs attention, not valid, locked.

### Do not use for

- Sections of equal weight without a status, like frequently asked questions: use Accordion.
- Steps on separate pages: use Stepper.
- A to-do list with a progress bar: use Checklist.

## Anatomy

1. Step list: a card with Items (slot).
2. Step list item header: indicator (number or status icon), title, summary (the chosen value), message, Aside (slot, for example a price effect) and a chevron.
3. Step list item panel: Content (slot) and Footer (slot, for example a Next button).

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| StepList value / defaultValue / onValueChange | string[] | Ids of the open steps. Set value yourself to open the step that needs attention. |
| allowMultiple | boolean | Default false: opening a step closes the other. |
| headingLevel | 2 to 6 | Default 3. |
| labels | StepListLabels | Status texts for screen readers and the announcement. Defaults in DEFAULT_STEP_LIST_LABELS; Dutch in the nl-NL locale. |
| StepListItem id | string | Required and stable: do not derive it from the position. Also set as data-step-id. |
| title | ReactNode | Required. |
| status | 'todo' \| 'current' \| 'complete' \| 'warning' \| 'error' \| 'review' \| 'loading' \| 'disabled' \| 'locked' | Default 'todo'. Also set as data-status. |
| summary | ReactNode | The chosen value. Visible when the step is closed. |
| message | ReactNode | One line that explains the status. Give one for disabled and locked. |
| aside | ReactNode | Text, Price or Badge. Nothing clickable: it sits inside the header button. |
| footer | ReactNode | For example a Button that sets value to the next step. |
| children | ReactNode | Stays in the page when the step is closed. |

## Behaviour and states

- A step opens or closes on a click on its header (Enter or Space with the keyboard), or when you change value. Choosing an option inside a step never opens, closes or moves anything.
- When a step opens and another one above it closes, the list scrolls so the opened header stays where it was. At the very top of the page there is nothing to scroll, and the header moves up.
- When a button inside a step opens another step, focus moves to the header of that step.
- A disabled step cannot be opened. It can still get focus, so its message can be read.
- The step number comes from the order of the steps.

## Motion and effects

- What moves: The chevron turns when a step opens. A loading step shows a turning icon (pattern Busy). The open header keeps its place on screen.
- Less motion: The chevron turns at once. Keeps turning with reduced motion, because it shows that something is busy. Stops with data-motion="none".
- In Figma: Figma shows each status and Open. The loading icon does not turn in Figma.

## Accessibility

- An ordered list (<ol>). Give it a name with aria-label or aria-labelledby.
- Each header is a <button> inside a heading, with aria-expanded and aria-controls. Its name holds the title, the status as text, the summary, the message and the aside.
- Status is never color alone: each status has its own number or icon and a text for screen readers.
- A change of status or message is announced through a status region.
- A closed panel is hidden, but stays in the page. A loading step has aria-busy.

## Text and content

- Title: what you choose, like "Print colours". Summary: the chosen value in a few words.
- Message: what is wrong and what to do, like "Choose again: your earlier choice is no longer available."

## Do

- Show every step from the start, also the ones that cannot be opened yet.
- For a warning: explain it in the step with an Alert and offer two ways out, fix it or continue anyway.
- Keep choices when someone changes an earlier step. Set a later step to review when its choice is no longer valid.

## Don't

- Open the next step by itself after a choice: the page moves under the pointer.
- A link or button in aside.
- A disabled step without a message.

## Tokens

- `--step-list-*`
- `--step-list-indicator-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Step list: Items | slot | Put Step list items here. Turn Show divider off on the last one. |
| Step list item: Status | To do, Current, Complete, Warning, Error, Review, Loading, Disabled, Locked | Review: an earlier choice is no longer valid, choose again. Locked: can be read, not changed. |
| Step list item: Open | False, True | Disabled only exists closed. |
| Step list item: State | Default, Hover, Focus | Hover and Focus on Status To do, closed. |
| Number / Title / Summary / Message | text | With Show summary and Show message. |
| Aside / Content / Footer | slot | With Show aside and Show footer. |
| Show divider | boolean |  |

## Related

Accordion, Stepper, Checklist, Selection card, Alert
