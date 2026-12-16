# Toast

> Short-lived message after a user action, at the bottom right of the screen. Shares its base with Alert.

- Category: Feedback
- React: `Toast`. `import { Toast } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/feedback-toast--docs

## When to use

- Confirmation: "Project saved".
- Error in a background action, with a way to fix it.

### Do not use for

- Information the user needs later: use Alert.

## Anatomy

1. Same as Alert, with a shadow and its own border.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| All Alert props except role |  |  |
| ToastRegion label | string | Default 'Notifications'. Live region that holds the toasts. |

## Behaviour and states

- Disappears by itself after a few seconds, except for errors or when it has an action.
- Pause the timer on hover and focus.

## Accessibility

- Put toasts in a ToastRegion (aria-live="polite"). Render the region always, also when it is empty; a toast has no role of its own.
- While a Modal, Slideout or Command menu is open, the region moves into that dialog, so toasts stay visible and are read.
- Give people enough time to read (WCAG 2.2.1).

## Text and content

- Short and in the past tense: "File uploaded".

## Do

- Three toasts at the same time at most, newest at the bottom.

## Don't

- Toasts for errors the user must fix in a form.

## Tokens

- `--toast-surface`
- `--toast-border`
- `and --alert-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Color | Gray, Brand, Error, Warning, Success, Info |  |
| Base properties | via _Notification |  |

## Related

Alert
