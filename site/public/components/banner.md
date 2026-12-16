# Banner

> Message across the full width of the page, above the content: maintenance, missing details, a new feature.

- Category: Feedback
- React: `Banner`. `import { Banner } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/feedback-banner--docs

## When to use

- Something that applies to the whole page or the whole portal.

### Do not use for

- Messages for a form or a block: use Alert.
- Confirmation after an action: use Toast.

## Anatomy

1. Icon.
2. Title (bold, optional) and text.
3. Action (link, optional).
4. Close button (optional).

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| color | StatusColor | Default brand. |
| title, children, icon, actions | ReactNode | action is deprecated. |
| onClose | () => void | Shows the close button. |
| labels | { close, region } | closeLabel and regionLabel are deprecated. |
| role | 'status' \| 'alert' \| 'region' | status for a banner that shows up after an action. Leave it out if the banner is there when the page loads. |
| regionLabel | string | Name when role is 'region'. Default 'Message'. |

## Behaviour and states

- Stays until the user closes it or the problem is solved.
- On mobile the action goes below the text.

## Accessibility

- Color is not the only signal: icon and text too.
- Close button with a clear name, like "Close message".

## Text and content

- The title says what is going on, the text says what to do.

## Do

- At most one banner at a time.

## Don't

- A banner for marketing: use a Card.

## Tokens

- `--banner-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Color | Brand, Gray, Info, Warning, Error, Success |  |
| Breakpoint | Desktop, Mobile | Bind to breakpoint/banner (Apply variable). |
| Title / Text | text |  |
| Show title / Show action / Closable | boolean |  |

## Related

Alert, Toast
