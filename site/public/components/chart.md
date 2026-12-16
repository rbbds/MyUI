# Chart

> Numbers as a picture: a line, an area, bars, stacked columns, a stacked bar, a donut, a pie or progress toward a target. With a description, a legend and a source.

- Category: Data display
- React: `Chart`. `import { Chart } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/data-display-chart--docs

## When to use

- A trend over time: Line. One total over time: Area.
- Comparing a few groups: Bar.
- Parts of a total per group, and the total itself: Stacked column.
- Parts of a whole: Stacked bar, Donut or Pie.
- How far you are toward one target: Progress.

### Do not use for

- One number: use Metric card.
- Exact numbers that people look up or compare: use Table.
- More than 6 series: group the small ones as "Other".

## Anatomy

1. Description: says what you see, with the unit.
2. Plot.
3. Legend (_Chart legend item: Series 1 to 6, Remainder).
4. Source.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| type | 'line' \| 'area' \| 'bar' \| 'stacked-column' \| 'stacked-bar' \| 'donut' \| 'pie' \| 'progress' | Required. |
| summary | string | Required. What the chart shows, for screen readers. |
| description, source | ReactNode | Visible lines above and below the chart. |
| categories, series, max | string[], { label, values }[], number | Line, area, bar and stacked column. |
| segments, total | { label, value, remainder? }[], ReactNode | Stacked bar, donut and pie. total is the text in the middle of the donut. |
| value, max, valueLabel, minLabel, maxLabel |  | Progress. max is 100 by default. |
| legend | boolean | Default true. |
| formatValue | (value: number) => string | How a number is written, for example with a currency. |
| labels | { category, item, value, share, total } | Headers of the table for screen readers. Defaults in DEFAULT_CHART_LABELS. |

## Behaviour and states

- The chart fills the width it gets. The height of the plot is fixed.
- The y-axis starts at 0 and ends at a round number above the highest value, or at max. For stacked columns: above the highest total.
- Area: one series with a light fill (--chart-area-opacity). Two filled shapes over each other mix into a color you cannot read, so use Line for two or more series.
- Stacked column: series 1 at the bottom. The table for screen readers has a total column.
- Series get the colors in order. A seventh series gets the remainder color.
- There is no hover and no tooltip: every number you need is in the legend, the description or the table.

## Accessibility

- The picture is hidden from screen readers. They get the summary and a table with the same numbers.
- Progress is a meter with the value, the maximum and the percentage as text.
- Every series color has a contrast of at least 3:1 with the page, in every style and in Dark.
- Segments have a line between them, and every series has a label. Color is never the only way to tell series apart.

## Text and content

- Description: what and in which unit. "Orders per quarter, in thousands."
- Summary: the conclusion, not a list of numbers. "Online orders grew all year, with a dip in Q3."
- Legend labels of one or two words.

## Do

- Start the y-axis at 0.
- Put the most important series first: it gets the brand color.

## Don't

- Use red and green series to mean bad and good: the series colors have no meaning.
- A donut or pie with more than 5 parts.
- An area chart with more than one series.

## Tokens

- `--chart-series-1 … --chart-series-6, --chart-remainder`
- `--chart-{gap|plot-gap|bar-gap|segment-gap|legend-gap|legend-item-gap}`
- `--chart-{plot-height|donut-size|stack-height|track-height|point-size|swatch-size|line-width|column-width}`
- `--chart-area-opacity`
- `--chart-foreground-*`
- `--chart-{axis-line|grid-line|separator|track-surface}`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Type | Line, Area, Bar, Stacked column, Stacked bar, Donut, Pie, Progress | Each type has its own base. |
| _Chart legend item: Series | 1, 2, 3, 4, 5, 6, Remainder | Use the series in order. |
| Description, Source, legend labels | text | Change them in the instance. |

## Related

Metric card, Table, Card, Progress
