# Metric card

> KPI tile for dashboards: label, value and the change since the last period. Optional icon, menu and a link at the bottom.

- Category: Data display
- React: `MetricCard`. `import { MetricCard } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/data-display-metric-card--docs

## When to use

- Key numbers at the top of a dashboard or overview, usually 2 to 4 side by side.

### Do not use for

- A trend with axes and exact values: use Chart. The sparkline only shows the shape.
- Long text or lists.

## Anatomy

1. Featured icon (optional).
2. Label.
3. Menu (optional).
4. Value.
5. Trend: arrow and change, with context ("vs last month").
6. Sparkline (optional): recent values as a small line.
7. Footer with a link (optional).

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| label, value | ReactNode | Required. Pass the value already formatted. |
| delta | ReactNode | With a sign: "+12.4%" or "−3". |
| trend | 'up' \| 'down' \| 'neutral' | Choose by meaning, not by direction. Rising costs are "down" (red) if that is bad. |
| meta | ReactNode | Context for the change. |
| icon / menu / footer | ReactNode |  |
| sparkline | number[] | Recent values, oldest first. Two or more. |
| labels | { up, down, neutral } | Screen reader words for the trend. trendLabels is deprecated. |

## Behaviour and states

- Put tiles in a grid with the class rb-metric-grid (auto-fill, at least 240 px).
- The sparkline fills the width. Its lowest and highest values touch the bottom and the top: it shows the shape, not the size.

## Accessibility

- Group with the label as its name (role="group").
- The trend is not only color: arrow, sign and hidden text ("Up: +12.4%").
- Numbers use tabular-nums, so they line up.
- The sparkline is hidden from screen readers. Say what it shows in meta, for example "up 8 weeks in a row".
- The sparkline color has a contrast of at least 3:1 with the card.

## Text and content

- Keep the label short, without the unit if the value already has it.
- Meta says what you compare with.

## Do

- Use the same period in all tiles.

## Don't

- A change without context.
- More than 4 tiles in a row.

## Tokens

- `--metric-card-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Trend | Up, Down, Neutral | Color and arrow. |
| Label / Value / Delta / Meta | text | via _Metric card |
| Show icon / menu / delta / footer / sparkline | boolean | Footer and sparkline are off by default. |

## Related

Featured icon, Page header, Button group
