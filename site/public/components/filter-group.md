# Filter group

> Filter section you can open and close, with checkboxes (with counts) or your own content like a price range. Several below each other form the filter panel.

- Category: E-commerce
- React: `FilterGroup`, `RangeSlider`. `import { FilterGroup, RangeSlider } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/e-commerce-filter-group--docs

## When to use

- Filter panel next to or above a product overview.

### Do not use for

- One filter with two options: use a Toggle.

## Anatomy

1. Button with the title, the number chosen and a chevron.
2. Panel with a Checkbox group (legend hidden, the title names it) and "Show all n", or a Range slider.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| title | string |  |
| options | { value, label, count?, disabled? }[] |  |
| value / defaultValue, onValueChange | string[] | onChange is deprecated. |
| limit | number | Default 6. |
| defaultOpen | boolean |  |
| headingLevel | 2 \| 3 \| 4 | Default 3, below an h2 "Filters". |
| children | ReactNode | For example <RangeSlider>. |
| labels (FilterGroup) | { showLess, showAll(n) } | Defaults in DEFAULT_FILTER_GROUP_LABELS. |

## Behaviour and states

- Filters work straight away. Show the new number of results (Active filters).

## Motion and effects

- What moves: The chevron turns when a group opens.
- Less motion: The chevron turns at once.
- In Figma: Figma shows the states, not the movement.

## Accessibility

- Button with aria-expanded inside a heading. Checkboxes in a fieldset.
- RangeSlider: two native sliders with their own names ("Minimum price", "Maximum price").

## Don't

- Filters that only work after an "Apply" button, without saying so.

## Tokens

- `--filter-*`
- `--slider-*`
- `--checkbox-group-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Type | List, Range | Range uses Slider Type=Range. |
| State | Open, Closed |  |
| Title | text |  |
| Show selected count, Show more | boolean |  |

## Related

Active filters, Product grid, Slider, Checkbox
