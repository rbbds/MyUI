# Alert

> Message on the page, linked to the content around it. Stays until the situation changes or the user closes it.

- Category: Feedback
- React: `Alert`. `import { Alert } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/feedback-alert--docs

## When to use

- Error summary above a form.
- Warning or explanation for a section.

### Do not use for

- Short confirmation after an action: use Toast.
- Critical choices: use Modal.

## Anatomy

1. Status icon (Featured icon).
2. Title.
3. Supporting text.
4. Actions (optional).
5. Close button (optional).

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| color | StatusColor | Default 'info'. |
| title | ReactNode | Required. |
| children | ReactNode | Explanation. |
| actions | ReactNode |  |
| onClose | () => void | Shows the close button. |
| role | 'alert' \| 'status' \| 'region' |  |

## Behaviour and states

- Static on the page. If it shows up while you work, a screen reader announces it through the role.

## Accessibility

- role='alert' only for errors and warnings that show up while you work. Otherwise 'status' or no role.
- The close button has a label ("Close").

## Text and content

- Title: what is going on. Text: what the user can do now.

## Do

- Put an error summary at the top and link to the fields.

## Don't

- Several alerts of the same color under each other.
- An alert you must close before you can continue.

## Tokens

- `--alert-{color}-{surface|border|icon}`
- `--alert-foreground-*`
- `--alert-padding`
- `--alert-radius`
- `--alert-gap`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Color | Gray, Brand, Error, Warning, Success, Info |  |
| Title / Supporting text / Show actions / Closable | via _Notification | Shared with Toast. |

## Related

Toast, Modal, Featured icon
