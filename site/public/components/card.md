# Card

> Container for one connected piece of content, like an article or a project. With a native Figma slot for your own content.

- Category: Content
- React: `Card`. `import { Card } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/content-card--docs

## When to use

- Overviews of similar items in a grid.

### Do not use for

- One long text: use normal page content.
- Data to compare: use Table.

## Anatomy

1. Media (optional).
2. Meta (optional).
3. Title.
4. Supporting text.
5. Content (slot, optional).
6. Action (optional).

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| title | ReactNode | Required. |
| href | string | Makes the whole card clickable through the title link. |
| media / meta / description / actions | ReactNode | Actions stay clickable when href is set. action is deprecated. |
| headingLevel | 2 \| 3 \| 4 | Default 3. |
| elevation | 'none' \| 'sm' \| 'md' \| 'lg' | Default sm. none: flat with a border. md: hover or a floating card. lg: highlighted. |
| elevated | boolean | Deprecated: use elevation="lg". Removed in 2.0.0. |
| children | ReactNode | Extra content. |

## Behaviour and states

- With href the whole card is clickable. The link sits on the title and is stretched over the card. An action is then not shown.

## Accessibility

- One link per clickable card. No separate "Read more" link next to it.
- Media is decorative unless it holds information. Then give it alt text.

## Text and content

- Title two lines at most. Text three lines at most.

## Do

- Keep cards in a grid the same height.

## Don't

- Several clickable elements inside a clickable card.

## Tokens

- `--card-{surface|border|radius|padding|gap|media}`
- `--card-foreground-*`
- `--elevation-{sm|md|lg}`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Elevation | Sm, Md, Lg, None | Sm is the default. Each level is a Shadow effect style plus a light fill layer under the content, which makes the surface lighter in Dark. |
| Show media / Show meta / Meta / Title / Supporting text / Show action | via _Card |  |
| Content / Show content | slot / boolean | Off by default. |

## Related

Table, Empty state
