# Search input

> Search field with an icon, a clear button and an optional shortcut hint. The label is visually hidden by default, but always there for screen readers.

- Category: Form inputs
- React: `SearchInput`. `import { SearchInput } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/form-inputs-search-input--docs

## When to use

- Search in a list, a table or the whole app.
- Filter while the user types.

### Do not use for

- Normal text input in a form: use Input.
- Moving between pages and actions: use Command menu.

## Anatomy

1. Search icon.
2. Input field (type="search").
3. Clear button (shows as soon as there is a value).
4. Shortcut hint (Kbd, only when the field is empty).

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| label | ReactNode | Required. Visually hidden unless hideLabel is false. |
| hideLabel | boolean | Default true: the label is visually hidden. showLabel is deprecated. |
| value / defaultValue | string |  |
| shortcut | ReactNode | Only the hint. The app handles the shortcut itself. |
| onValueChange | (value: string) => void | The new text. Also called when the field is cleared with the button or Escape. |
| onChange | (event) => void | The native change event, only when the user types. Use onValueChange if you need every change. |
| labels | { clear } | Default 'Clear search'. clearLabel is deprecated. |
| size | 'sm' \| 'md' \| 'lg' |  |

## Behaviour and states

- Escape clears the field when it has a value.
- The clear button moves focus back into the field.
- The clear button is a field action of 24 px, like the other buttons in a field.

## Accessibility

- Native <input type="search"> with a label.
- Put the field in <form role="search"> so it is a search landmark.
- Announce the number of results in a live region when the list filters as you type.

## Text and content

- The placeholder says what you search in: "Search projects".

## Do

- Show results straight away, or after Enter, but always the same way.

## Don't

- A search field without a label, even if the icon seems clear.

## Tokens

- `--search-foreground-icon`
- `--kbd-*`
- `and --input-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Size | sm, md, lg |  |
| State | Placeholder, Filled, Focus, Disabled | Filled shows the clear button and hides the shortcut. |
| Value | text | Via _Search input. |
| Show clear / Show shortcut | boolean |  |

## Related

Input, Command menu, Kbd
