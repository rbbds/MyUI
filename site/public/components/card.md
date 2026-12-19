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
| align | 'start' \| 'center' | center centers the text and actions. Default start. |
| title | ReactNode | Required. |
| href | string | Makes the whole card clickable through the title link. |
| media / meta / description / actions | ReactNode | Actions stay clickable when href is set. action is deprecated. |
| headingLevel | 2 \| 3 \| 4 | Default 3. |
| elevation | 'none' \| 'sm' \| 'md' \| 'lg' | Default sm. none: flat with a border. md: hover or a floating card. lg: highlighted. |
| elevated | boolean | Deprecated: use elevation="lg". Removed in 2.0.0. |
| hoverEffect | 'shadow' \| 'lift' \| 'none' | With href. Default shadow: one level up. lift also moves up 2px. none: only the underline. Only in code: lift. |
| mediaHover | 'none' \| 'zoom' \| 'dim' | With href and media. Default none. Only in code. Zoom stops with reduced motion. |
| children | ReactNode | Extra content. |

## Behaviour and states

- With href the whole card is clickable. The link sits on the title and is stretched over the card. An action is then not shown.
- Hover and focus look the same: one elevation level up (none to sm, sm to md, md to lg; lg stays) and the title is underlined. Focus adds the focus ring. Hover is never the only signal.

## Motion and effects

- Effect props: elevation (none, sm, md, lg). With href: hoverEffect (shadow, lift, none) and mediaHover (none, zoom, dim).
- What moves: Hover and focus: the shadow changes (pattern State). lift moves the card up 2px, zoom grows the image a little inside its frame.
- Less motion: Shadow, surface, underline and dim stay. Lift and zoom do not move.
- In Figma: Figma shows Elevation and State Hover and Focus (the shadow effect). Lift, zoom and dim exist only in code.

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
- `--focus-ring-elevated-{sm|md|lg}`
- `--motion-scale-media`
- `--media-hover-dim`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| State | Default, Hover, Focus | Hover and Focus are for a clickable card only. Hover lifts one level and underlines the title; Focus shows the focus ring with the same surface. Show action is off: a clickable card has no separate action. |
| Align | Left, Center | Center for category and image cards with a short title. Keep long text left-aligned. |
| Elevation | Sm, Md, Lg, None | Sm is the default. Each level is a Shadow effect style plus a light fill layer under the content, which makes the surface lighter in Dark. |
| Show media / Show meta / Meta / Title / Supporting text / Show action | via _Card |  |
| Content / Show content | slot / boolean | Off by default. |

## Related

Table, Empty state
