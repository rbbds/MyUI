# Date picker

> Date field (in the order of the locale, mm/dd/yyyy by default) with a calendar as an extra. The calendar works like MUI DateCalendar: click "November 2026 ▾" to pick a year (and month if you want), arrows on the right for the previous and next month. Built from Calendar, Calendar day and Calendar cell.

- Category: Form inputs
- React: `DatePicker`. `import { DatePicker } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/form-inputs-date-picker--docs

## When to use

- Dates in the near future or the recent past: appointments, start dates.
- Date of birth: with views year, month, day and openTo year the user jumps to the right year quickly.

### Do not use for

- Date ranges: use Date range picker.
- When typing is enough and the calendar adds nothing (for example a known fixed date).

## Anatomy

1. Label, hint and error message (like Input).
2. Calendar button.
3. Text field, mm/dd/yyyy by default.
4. Popover with Calendar: the view switch (month year ▾) on the left, the arrows on the right, below them the weekdays (one letter) and the grid of days.
5. Year view and Month view: grid of 3 columns with Calendar cells.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| label, hint, error, required, size |  | Same as Input. |
| value / defaultValue | Date \| null |  |
| onValueChange | (date: Date \| null, { reason }) => void | reason: 'valid', 'empty', 'invalid' (not a date) or 'unavailable' (outside min/max or disabled). onChange is deprecated. |
| hideFormat | boolean | Hides "Format: MM/DD/YYYY" after the hint. Only when the format is clear from the page. |
| labels | { calendar, format, invalid, unavailable } | Name of the calendar button (default 'Choose a date'), the format hint and the built-in error messages. calendarLabel is deprecated. |
| min / max | Date | Days, months and years outside the range are disabled. |
| locale | string | Default 'en-US'. Sets the order of the typed date (mm/dd/yyyy), the placeholder and the month and day names. Use for example 'nl-NL' for dd-mm-yyyy. |
| calendarProps | CalendarProps | Everything below is passed to the calendar in the popover. |
| Calendar: views | ('day' \| 'month' \| 'year')[] | Default ['year', 'day'], like MUI. The order is the order of choosing. |
| Calendar: openTo | 'day' \| 'month' \| 'year' | Start view. Default day. |
| Calendar: disablePast / disableFuture | boolean |  |
| Calendar: shouldDisableDate | (date: Date) => boolean | For example to disable weekends. |
| Calendar: showDaysOutsideCurrentMonth | boolean | Off by default: only days of the month. |
| Calendar: fixedWeekNumber | number | Always show this many weeks, for example 6. |
| Calendar: yearsPerRow / yearsOrder | 3 \| 4 / 'asc' \| 'desc' | Default 3 and asc. Use desc for dates of birth. |
| Calendar: locale, weekStartsOn | string / 0 \| 1 | Default: the locale of the DatePicker ('en-US') and Monday. |

## Behaviour and states

- Typing: the value is checked when you leave the field. Not a date: "Enter a date as MM/DD/YYYY." A date outside min/max or disabled: "Choose a date between … and …." The error prop wins over these messages.
- The format shows after the hint ("Format: MM/DD/YYYY"), so it stays visible while you type.
- View switch: click "month year ▾" to go to the list of years. Choosing a year goes to the next view (Month or Day). The list scrolls to the chosen year.
- Day view: arrows move by day and week, Home/End go to the start/end of the week, PageUp/PageDown move by month (with Shift by year). Unavailable days are skipped.
- Month and Year view: arrows move through the grid, Enter or a click chooses.
- Enter or a click on a day chooses the date, closes the calendar and moves focus back to the button. Escape closes it and moves focus back to the button. Tab out or a click outside close it too. Inside a Modal, Escape closes only the calendar.
- The calendar keeps the same height in every view, so the popover does not jump.

## Motion and effects

- What moves: The chevron turns when you switch between days and months.
- Less motion: The chevron turns at once.
- In Figma: Figma shows the states, not the movement.

## Accessibility

- The grid of days is a grid with aria-labelledby pointing to the month title. The month is announced with aria-live.
- Weekdays show one letter, but the full name is there for screen readers.
- Every day has a full label ("Thursday, November 12, 2026"). Today has aria-current="date" and a ring, not only color.
- Year and Month view are a radiogroup with aria-checked. The view switch has aria-expanded.
- Unavailable days have aria-disabled, not disabled: the grid always keeps one reachable tab stop.

## Text and content

- The format is in the hint by default (MM/DD/YYYY). The placeholder shows it too, but disappears while typing.
- Error message that says how to fix it: "Enter a date as MM/DD/YYYY."

## Do

- Always allow typing, also when the calendar is there.
- Use views year, month, day for dates far away.

## Don't

- The calendar as the only way to enter a date.
- Show days outside the month without fixedWeekNumber: the height then jumps per month.

## Tokens

- `--calendar-*`
- `--calendar-day-*`
- `--calendar-cell-*`
- `and --input-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Date picker: State | Closed, Open, Error, Disabled | Error: the built-in message replaces the hint. Disabled: the field and the calendar button cannot be used. |
| Calendar: View | Day, Month, Year | Arrows only show in Day. |
| Calendar: Month | text | For example "November 2026". |
| _Calendar day: State | Default, Hover, Focus, Selected, Today, Disabled, Outside, Empty | Empty = place of a day outside the month (default). Outside only with showDaysOutsideCurrentMonth. |
| _Calendar cell: State | Default, Hover, Focus, Selected, Current, Disabled | Month or year. Current = this month or year (ring). |

## Related

Input, Date range picker, Combobox
