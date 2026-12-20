# Table

> Data in rows and columns in a TableCard with a header, Table toolbar and Table bulk actions. In Figma you add columns through a slot and choose the number of rows with Rows.

- Category: Data display
- React: `Table`. `import { Table } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/data-display-table--docs

## When to use

- Data the user wants to compare, sort or scan.

### Do not use for

- Layout: use grid or flex.
- Little data per item: think about a list or Cards.

## Anatomy

1. TableCard: title, badge and primary action (optional).
2. Table toolbar: search, filters, columns, export.
3. Table bulk actions: number selected and actions, only when there is a selection.
4. Header cells: label, sort icon, optional checkbox.
5. Body cells: text, text + supporting text, avatar, badge or actions. In React a cell is free content: you can also put a Rating, a Progress bar or a Status indicator in it. In Figma the cell types are fixed.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| Table | native <table> props |  |
| TableCard title / badge / actions | ReactNode | actions: primary action on the right, for example "Add team member". |
| TableCard toolbar | ReactNode | TableToolbar and TableBulkActions. |
| TableCard headingLevel | 2 \| 3 \| 4 | Default 3. |
| TableCard labels | { region } | Name of the scroll area of a wide table without a title. Default 'Table'. |
| TableToolbar children / end | ReactNode | Search and filters on the left, columns and export on the right. |
| TableBulkActions count / onClear / actions | number, () => void, ReactNode | Hidden at 0. |
| TableSkeletonRows rows / columns | number | Sets aria-busy on the table. |
| TableEmptyRow colSpan / children | number, ReactNode | For an EmptyState inside the table. |
| <tr aria-selected> | boolean | A selected row gets --table-surface-selected. |
| TableHeader sort / onSort | 'ascending' \| 'descending' \| 'none' | Makes the header sortable. |
| PersonCell avatar / name / secondary | ReactNode |  |

## Behaviour and states

- Rows get a hover background.
- Sortable headers are buttons. Clicking switches the direction.
- The toolbar and the selection bar are on screen at the same time. Changing the search or filters clears the selection.
- Two empty states: no data yet (explanation and an add button, header without a button) and no search results (Clear search).

## Accessibility

- Native <table> with <th scope="col">.
- Sortable headers have aria-sort. The sort button has a hit area of at least 24 px high.
- Checkboxes in rows have a label with the row name and a hit area of 24 px.
- When the table is wider than its card, the scroll area is a tab stop and a region named after the TableCard title (or labels.region), so keyboard users can scroll it. A table that fits is no extra tab stop.
- Table bulk actions keep a live region on the page, so "1 selected" is read out too.

## Text and content

- Short column headers. Align numbers right and text left.

## Do

- Put the most important column on the left.
- Combine with Pagination for long lists.

## Don't

- The add button in the toolbar: it belongs in the table header or in the Page header.
- Tables inside tables.
- Actions that only show on hover: keyboard and touch users miss them.

## Tokens

- `--table-{surface|surface-header|surface-hover|surface-selected|border|radius}`
- `--table-toolbar-*`
- `--table-bulk-*`
- `--table-foreground-*`
- `--table-cell-padding-*`
- `--table-cell-gap`
- `--table-sort-icon-size`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Table: State | Default, Selected, Loading, Empty |  |
| Table: Show action / toolbar / bulk actions / empty state | boolean |  |
| Table: Columns | slot | Add a column: duplicate a Table column (Cmd+D) or drag one in. |
| Table column: Type | Text, Text + supporting, Avatar, Badge, Actions, Checkbox, Loading |  |
| Table column: Rows | 0 to 10 | Select all columns and choose Rows in one go. |
| Table toolbar: Show search / filters / columns / export | boolean |  |
| Table bulk actions: Count / Show action / Show destructive action |  |  |
| Table header cell: Sort | None, Ascending, Descending |  |
| Table header cell: State | Default, Focus | Focus: the focus ring around the sort button (label and arrow). |
| Table header cell: Label / Checkbox | via _Table header cell |  |
| Table cell: Type | Text, Text + supporting, Avatar, Badge, Actions |  |
| Table cell: Checkbox | boolean |  |

## Related

Pagination, Checkbox, Badge, Avatar
