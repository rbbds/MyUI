# Multi-select

> Choose more than one option from a list with search. Chosen options show as tags in the field, each with a remove button. The list stays open after a choice, so you can pick several in a row.

- Category: Form inputs
- React: `MultiSelect`. `import { MultiSelect } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/form-inputs-multi-select--docs

## When to use

- Several answers from a long list, like skills, topics or countries.
- When people need to see at a glance what they chose.

### Do not use for

- One answer: use Combobox or Select.
- A short list of 2 to 6 options: use a Checkbox group, so all options are visible at once.
- Filters on a results page: use Filter group.
- Free input that is not in the list: this component only accepts options from the list.

## Anatomy

1. Label, hint and error message (like Input).
2. Field with a tag per chosen option (Tag with a remove button) and the search text after them. The field grows with the tags.
3. Chevron button.
4. Listbox like Combobox, with a check mark on every chosen option.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| options | ComboboxOption[] | { value, label, icon?, group?, keywords?, disabled? }, the same as Combobox. |
| value / defaultValue | string[] | In the order they were chosen. |
| onValueChange | (value, options) => void |  |
| label, hint, error, required, size, disabled |  | Same as Input. required needs at least one choice. |
| name | string | One hidden input per chosen value, for forms. |
| placeholder / emptyText | string | Shown when nothing is chosen / when the search finds nothing. |
| labels | { count(n), required, toggle, added(label), removed(label), remove(label) } | Defaults in DEFAULT_MULTI_SELECT_LABELS. |

## Behaviour and states

- Click or arrow down opens the list. Enter or a click adds or removes the highlighted option, and the list stays open.
- Typing filters by label and keywords, without accents. After a choice the search text is cleared.
- Backspace in an empty search field removes the last tag. The remove button on a tag removes that one.
- Escape, Tab or a click outside closes the list.
- All tags stay visible: the field grows to more lines. There is no limit with "+3".
- Disabled: the tags stay visible, without remove buttons.

## Accessibility

- APG combobox pattern with a listbox popup: role combobox on the input and aria-multiselectable on the listbox. Every option has aria-selected.
- The remove button on a tag has a name with the option, for example "Remove Design systems".
- One live region announces the number of results while you type, and "Design systems added." or "removed." after a change.
- The chevron button is not in the tab order. The remove buttons are.
- required checks the chosen options, not the typed text.

## Text and content

- Placeholder as an action: "Choose skills".
- Short option labels: they also become the tags.

## Do

- Say in the hint how many people can choose, if there is a limit.
- Add keywords for other names or abbreviations.
- success and orientation work like in Input.

## Don't

- Use it for a yes or no question.
- Very long labels: a tag can take the whole width.

## Tokens

- `--multi-select-*`
- `--combobox-*`
- `--tag-*`
- `--menu-*`
- `and --input-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| State | Placeholder, Filled, Focus, Open, Error, Disabled, Success | Same field look as Input md. |
| Orientation (on _Multi-select (base)) | Vertical, Horizontal | Horizontal puts the label to the left. |
| Show tag 1 / 2 / 3 | boolean | The tags are exposed instances: change their text in the instance. |
| Search text / Show search text | text / boolean | The placeholder, or what you type. |
| Label, Hint text, Show hint, Error text, Required | text / boolean | Same as Input. |

## Related

Combobox, Tag, Checkbox
