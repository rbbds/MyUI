# Feature item

> One feature, benefit or step: an icon or a number, a title and a short text. Put them in a FeatureGrid.

- Category: Marketing
- React: `FeatureItem`. `import { FeatureItem } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/marketing-feature-item--docs

## When to use

- A row or grid of reasons, features or steps.

### Do not use for

- A list of short lines: use Icon list.
- Content people click as a whole: use Card.

## Anatomy

1. Icon (Featured icon) or Number.
2. Title.
3. Text.
4. Link (optional).

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| align | 'start' \| 'center' | center only works with layout vertical. Default start. |
| title | ReactNode | Required. |
| children | ReactNode | The text. |
| icon | ReactNode | Usually a FeaturedIcon. |
| number | ReactNode | A step number instead of the icon. |
| action | ReactNode | A link under the text. |
| layout | 'vertical' \| 'horizontal' | Default 'vertical'. |
| variant | 'plain' \| 'card' | Default 'plain'. |
| headingLevel | 2 \| 3 \| 4 | Default 3. |
| FeatureGrid: columns, ordered | 2 \| 3 \| 4, boolean | Columns from 900 px (default 3). ordered gives an ol, for steps. |

## Behaviour and states

- FeatureGrid: as many columns as fit below 900 px, from 900 px the number in columns.
- Cards in one row get the same height.

## Accessibility

- FeatureGrid is a list; give it an aria-label or put it under a heading.
- Steps: use ordered, so screen readers hear the order. The visible number is hidden for them.
- The title is a real heading. Choose the level that fits the page.

## Text and content

- Title of a few words.
- Text of one or two sentences.

## Do

- Use the same layout and style for every item in a grid.

## Don't

- More than six items in one grid.

## Tokens

- `--feature-item-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Layout | Vertical, Horizontal | Icon on top or on the left. |
| Align | Left, Center | Center only with Layout Vertical, for a row under a centered section header. |
| Style | Plain, Card | Card puts the item in a frame. |
| Show icon / number / text / link | boolean | Number replaces the icon for steps. |

## Related

Featured icon, Icon list, Card
