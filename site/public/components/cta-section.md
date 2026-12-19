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
| background | ReactNode | A layer behind the whole section: an image, a gradient or a ShaderBackground from @rbbds/ui/effects. Decoration only. Only in code. |
| headingLevel | 2 \| 3 \| 4 | Default 2. |
| titleId | string |  |

## Behaviour and states

- Dark uses the Dark theme inside the section, also on a light page. Every component inside follows.

## Motion and effects

- Effect props: background: a layer behind the section, for example a ShaderBackground from @rbbds/ui/effects.
- What moves: Nothing by itself. A ShaderBackground in the background slot drifts slowly.
- Less motion: A shader shows one still frame with reduced motion, and a still gradient with data-motion="none" or without WebGL2.
- In Figma: Figma shows the section without a background layer. Shaders exist only in code.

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
