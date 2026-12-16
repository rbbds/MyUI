# Section header

> Title, optional description and optional actions above a block on a page, such as a list, a grid or a carousel.

- Category: Navigation
- React: `SectionHeader`. `import { SectionHeader } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/navigation-section-header--docs

## When to use

- Above a block that has no title of its own.
- To give several blocks on one page the same kind of heading.

### Do not use for

- The top of a page: use Page header.
- A block that already has a title: Card, Table card and Carousel have their own.

## Anatomy

1. Eyebrow (optional).
2. Title.
3. Description (optional).
4. Actions on the right, or below with Align Center (optional).
5. Divider (optional).

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| title | ReactNode | Required. |
| description, actions, eyebrow | ReactNode |  |
| align | 'left' \| 'center' | Default 'left'. |
| size | 'md' \| 'lg' | Default 'md'. |
| divider | boolean | Off by default. |
| headingLevel | 2 \| 3 \| 4 | Default 2. |
| titleId | string | id of the title, for aria-labelledby on the block below. |

## Behaviour and states

- Actions wrap to a new line when there is no room.

## Accessibility

- The title is a real heading. Choose the level that fits the page: the look stays the same.
- Give the block below aria-labelledby with titleId, so a screen reader names it.

## Text and content

- Title: say what the block holds. "Recent orders", not "Overview".
- Action: say where it goes. "View all orders" is better than "More".

## Do

- One or two actions.

## Don't

- Skip heading levels to get a smaller title.

## Tokens

- `--section-header-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Breakpoint | Desktop, Mobile | On mobile the actions go below the text. Bind to breakpoint/section-header (Apply variable). |
| Divider | True, False |  |
| Align | Left, Center | Center has its own base: the actions go below the text. |
| Size | md, lg | lg: title in the h1 style, for a section of a marketing page. |
| Show eyebrow / Eyebrow | boolean, text |  |
| Title / Description | text |  |
| Primary action | hidden | Show it in the instance when you need a second button. |

## Related

Page header, Carousel, Card
