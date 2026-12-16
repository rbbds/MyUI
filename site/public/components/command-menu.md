# Command menu

> Search across pages and actions with the keyboard, opened with ⌘K or Ctrl+K. Results is a native Figma slot with Command items.

- Category: Overlays
- React: `CommandMenu`. `import { CommandMenu } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/overlays-command-menu--docs

## When to use

- Apps with many pages or actions, for experienced users.

### Do not use for

- As the only way to find something: always add visible navigation too.

## Anatomy

1. Search field with an Esc hint.
2. Results (slot): group headings and Command items.
3. Footer with keyboard hints.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| open / onClose | boolean / () => void |  |
| items | { id, label, group?, icon?, shortcut?, keywords?, disabled?, onSelect }[] |  |
| placeholder / emptyText / label | string |  |
| useCommandShortcut(onOpen, key?) | hook | Links ⌘K / Ctrl+K. |
| labels | { search, results, escapeKey, count(n) } | Names of the search field and the list, the key cap and the announced result count. Defaults in DEFAULT_COMMAND_MENU_LABELS. |

## Behaviour and states

- Typing filters by label and keywords.
- Arrow up/down highlights, Enter runs the item and closes, Escape closes.

## Accessibility

- Combobox (input) with a listbox. aria-activedescendant follows the highlight, so focus stays in the search field.
- The search field and the result list have their own names (Search, Results). One live region outside the list announces the number of results while you type.

## Text and content

- Labels as a verb for actions ("New project"), as a name for pages.

## Do

- Add keywords for words with the same meaning.

## Don't

- Destructive actions without a confirmation.

## Tokens

- `--command-*`
- `--command-item-*`
- `--kbd-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Query | text |  |
| Results | slot |  |
| Command item: State | Default, Active, Disabled | Active = highlighted with the arrow keys. |
| Command item: Icon / Label / Show shortcut | via _Command item |  |

## Related

Search input, Kbd, Dropdown menu
