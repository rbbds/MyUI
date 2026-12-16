# Document list

> List of documents like invoices, contracts and reports: icon, title as a link, type, size, date and a download button.

- Category: Data display
- React: `DocumentList`, `DocumentItem`. `import { DocumentList, DocumentItem } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/data-display-document-list--docs

## When to use

- Latest documents on an overview page (3 to 5, with "All documents").
- A separate documents page, with Pagination or "Load more" below it.

### Do not use for

- Documents with many columns to sort: use Table.

## Anatomy

1. Header: title and link (optional).
2. Items (slot) with Document items: icon, title, unread dot, meta, download.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| DocumentList title, actions, headingLevel |  | headingLevel default 2. action is deprecated. |
| DocumentItem title, href | string | Required. The title is the link. |
| meta | ReactNode | "PDF · 240 kB · Oct 12, 2026". |
| unread | boolean |  |
| downloadHref | string | Download link next to the title. |
| labels | { download(title), unread } | downloadLabel and unreadLabel are deprecated. |
| icon | ReactNode |  |

## Behaviour and states

- Paging is not part of the list: put Pagination or a "Load more" button below it.

## Accessibility

- <ul> with one link per document. Download is a separate link named "Download {title}".
- Unread is read out (", New").

## Text and content

- Use the name of the document, without the file name or extension.

## Do

- Newest at the top.

## Don't

- Two links with the same name on one row.

## Tokens

- `--document-list-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Breakpoint | Desktop, Mobile | Bind to breakpoint/document-list (Apply variable). |
| Title / Show header / Show action |  |  |
| Items | slot |  |
| _Document item: Unread / State | False, True / Default, Hover |  |
| _Document item: Title / Meta / Show icon / Show download |  |  |

## Related

Pagination, Table, Description list
