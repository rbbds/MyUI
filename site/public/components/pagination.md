# Pagination

> Navigation between the pages of a long list or table, with Previous and Next.

- Category: Navigation
- React: `Pagination`. `import { Pagination } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/navigation-pagination--docs

## When to use

- Tables and search results with a fixed number of items per page.

### Do not use for

- Feeds where scrolling on makes more sense: think about "Load more".

## Anatomy

1. Previous button.
2. Page numbers with an ellipsis.
3. Next button.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| page / pageCount | number |  |
| onPageChange | (page) => void |  |
| previousLabel / nextLabel | string | Default 'Previous' and 'Next'. |
| pageStatus | (page, pageCount) => string | Text below 600px. Default 'Page 3 of 10'. |
| pageLabel | (page) => string | Screen reader name per number. Default 'Page 3'. |
| label | string | Name of the navigation. Default 'Pagination'. aria-label also works. |
| labels | { previous, next, pageStatus, page } | The single props are deprecated. |

## Behaviour and states

- Previous is off on page 1, Next on the last page. They keep focus (aria-disabled), so focus does not drop to the page when you reach the end.
- Below 600px the numbers make way for the page status.

## Accessibility

- <nav> with an aria-label. Current page with aria-current="page".
- Numbers have a label: "Page 3".
- The current page does not rely on color alone: its ring has at least 3:1 contrast with the page and with its own background (WCAG 1.4.11).

## Do

- Show the total number of results nearby.

## Don't

- Pagination with fewer than two pages.

## Tokens

- `--pagination-{foreground|foreground-current|surface-current|surface-hover|gap|radius}`
- `--pagination-border-current`
- `--pagination-border-width-current`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Breakpoint | Desktop, Mobile | Mobile shows "Page 1 of 10" instead of the numbers. In templates bound to layout-tokens/breakpoint/pagination. |
| Page status | text | The text of the Mobile variant. |
| Show page 3 to 7 | boolean | For short lists. |
| _Pagination item: State | Default, Hover, Focus, Current | Current: a 2 px ring and background in the brand color. |
| Number | via _Pagination item |  |

## Related

Table
