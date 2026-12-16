# Date range picker

> Pick a period: presets on the left, two months side by side, confirm with Apply. On mobile one month, with the presets as a row on top.

- Category: Form inputs
- React: `DateRangePicker`. `import { DateRangePicker } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/form-inputs-date-range-picker--docs

## When to use

- Filter by period in dashboards, reports and overviews.

### Do not use for

- One date: use Date picker.
- Date of birth or another known date: use Date picker with openTo year, or Input.

## Anatomy

1. Field with a calendar icon and the chosen period.
2. Panel: presets, two Calendars (Calendar day: Range start, In range, Range end), footer with a summary, Cancel and Apply.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| value / defaultValue | { start: Date \| null; end: Date \| null } |  |
| onValueChange | (range) => void | Only on Apply. onChange is deprecated. |
| presets | DateRangePreset[] \| false | Default defaultDateRangePresets(). |
| min, max, disabled, locale |  |  |
| label, hint, error, required | FieldBaseProps |  |
| Calendar: rangeStart, rangeEnd, onDayHover, month, onMonthChange, hidePrevious, hideNext |  | New Calendar props for ranges and linked months. |
| labels | { quickPicks, custom, cancel, apply, chooseStart, chooseEnd, days(n) } | Defaults in DEFAULT_DATE_RANGE_PICKER_LABELS. Translate the quick picks with defaultDateRangePresets(today, labels). |

## Behaviour and states

- First click = start, second click = end. If you click before the start, they swap.
- While you pick, you see the range on hover or focus.
- Cancel or Escape closes without a change. Focus goes back to the field. Tab out or a click outside also close without a change.
- Inside a Modal, Escape closes only the panel. The panel opens in the top layer and stays inside the screen.

## Accessibility

- The field is a button with aria-haspopup="dialog". The panel is a dialog.
- Calendar works with arrow keys, PageUp and PageDown. Days in the range have aria-selected.
- Presets are buttons with aria-pressed. The summary is read out (aria-live).

## Text and content

- Summary with the number of days: "Nov 23 – Dec 4, 2026 · 12 days".

## Do

- Choose presets that fit the data.

## Don't

- Filter straight away on the first click: wait for Apply.

## Tokens

- `--date-range-*`
- `--calendar-day-surface-range`
- `--calendar-day-foreground-range`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| State | Closed, Open |  |
| Summary | text |  |
| Show presets / Show footer | boolean |  |
| _Calendar day: State | + Range start, Range end, In range | New for this component. |

## Related

Date picker, Button group
