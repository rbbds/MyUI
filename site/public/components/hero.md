# Hero

> The first section of a marketing page: a short promise, one or two sentences, actions and an image or video.

- Category: Marketing
- React: `Hero`. `import { Hero } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/marketing-hero--docs

## When to use

- The top of a home page or a landing page.

### Do not use for

- The top of a page in an app: use Page header.

## Anatomy

1. Badge (optional).
2. Title: the h1 of the page, in the Display style.
3. Lead: one or two sentences.
4. Actions: one or two buttons.
5. Extra (optional): for example an install line.
6. Media: an image, a video or your own content (slot in Figma).

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| title | ReactNode | Required. |
| description, badge, actions, media | ReactNode |  |
| children | ReactNode | Extra content under the actions. |
| background | ReactNode | A layer behind the whole hero: an image, a gradient or a ShaderBackground from @rbbds/ui/effects. Decoration only. Only in code. |
| layout | 'centered' \| 'split' | Default 'centered'. |
| headingLevel | 1 \| 2 | Default 1. |
| titleId | string | The section gets aria-labelledby with it. |

## Behaviour and states

- An img, video or picture as media fills a frame with a fixed height: 560 px on a wide screen, 240 px on a phone (--hero-media-height). Other content keeps its own height.
- Split: text and media next to each other from 900 px, below that the media goes under the text.
- Centered: the text is at most 600 px wide.

## Motion and effects

- Effect props: background: a layer behind the hero, for example a ShaderBackground from @rbbds/ui/effects.
- What moves: Nothing by itself. A ShaderBackground in the background slot drifts slowly.
- Less motion: A shader shows one still frame with reduced motion, and a still gradient with data-motion="none" or without WebGL2.
- In Figma: Figma shows the hero without a background layer. Shaders exist only in code.

## Accessibility

- The title is the h1 of the page by default. Use one h1 per page.
- Give a decorative image alt="". An image that shows something people need gets a real alt text.
- With titleId the section is a landmark with a name.

## Text and content

- Title: a promise in a few words, not the product name alone.
- Lead: what it does and for whom.
- One primary action. The second action is secondary.

## Do

- Keep the title short enough for two lines on a phone.

## Don't

- Text on top of a photo: the contrast changes with every photo.
- More than two actions.

## Tokens

- `--hero-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Layout | Centered, Split | Split puts the media next to the text from 900 px. |
| Breakpoint | Desktop, Mobile | Mobile uses the centered layout; Split Mobile is left aligned. |
| Show badge / secondary action / media | boolean |  |
| Media | slot | Put your image here. |

## Related

Feature item, CTA section, Section header
