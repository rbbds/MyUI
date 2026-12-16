# CTA section

> A call to action at the end of a page: a title, one sentence and one or two actions.

- Category: Marketing
- React: `CtaSection`. `import { CtaSection } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/marketing-cta-section--docs

## When to use

- The last section of a marketing page.

### Do not use for

- A message about the state of the app: use Banner or Alert.

## Anatomy

1. Title.
2. Text.
3. Extra (slot, optional).
4. Actions.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| title | ReactNode | Required. |
| description, actions | ReactNode |  |
| children | ReactNode | Extra content between text and actions. |
| tone | 'default' \| 'dark' | dark sets data-theme="dark" on the section. |
| headingLevel | 2 \| 3 \| 4 | Default 2. |
| titleId | string |  |

## Behaviour and states

- Dark uses the Dark theme inside the section, also on a light page. Every component inside follows.

## Accessibility

- With titleId the section is a landmark with a name.
- Every text has enough contrast in Dark too: the section uses the same tokens.

## Text and content

- Title as a question or a short invitation.
- One primary action.

## Do

- One CTA section per page.

## Don't

- A background image behind the text.

## Tokens

- `--cta-section-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Style | Default, Dark | Dark sets the theme mode to Dark on the section. |
| Breakpoint | Desktop, Mobile |  |
| Show text / extra / secondary action | boolean |  |

## Related

Hero, Button
