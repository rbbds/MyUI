# Active filters

> Number of results and the chosen filters as Tags you can remove, with "Clear all".

- Category: E-commerce
- React: `ActiveFilters`. `import { ActiveFilters } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/e-commerce-active-filters--docs

## When to use

- Above the product overview.

## Anatomy

1. Number of results.
2. Tags.
3. Link "Clear all".

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| filters | { id, label }[] |  |
| onRemove | (id) => void |  |
| onClear | () => void |  |
| resultCount | number |  |
| labels | { results(n), list, remove(label), clearAll } | Defaults in DEFAULT_ACTIVE_FILTERS_LABELS. |

## Accessibility

- The number of results is a status and is announced on every change.
- Tag button: "Remove filter {label}".

## Tokens

- `--filter-*`
- `--tag-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| State | With filters, No filters |  |
| Count | text |  |

## Related

Filter group, Product grid
