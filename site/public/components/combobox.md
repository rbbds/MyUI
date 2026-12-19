# Combobox

> Select with search and a visual per option (flag, avatar or icon). Typing filters the list, arrows and Enter choose. Country select is the Combobox with flags and all countries as a ready-made preset.

- Category: Form inputs
- React: `Combobox`, `CountrySelect`. `import { Combobox } from '@rbbds/ui'`; `import { CountrySelect } from '@rbbds/ui/flags'`
- Storybook: https://www.myui.nl/docs/?path=/docs/form-inputs-combobox--docs

## When to use

- Long lists the user wants to search in, like countries or organisations.
- Options that need a visual to recognise them faster.
- Country choice: use CountrySelect (country of residence, nationality, country of an address).

### Do not use for

- Short lists without a visual: use Select (native), it works better on mobile. A Select can also show a flag for the chosen country.
- Free input that is not in the list: this component only accepts options from the list.
- Choosing a language with flags only: a flag is a country, not a language. Always add the language name.

## Anatomy

1. Label, hint and error message (like Input).
2. Field with the visual of the chosen option, text and a chevron.
3. Listbox with optional group headings and options (visual, label, check mark on the chosen option).
4. Country select: Flag (3:2) as the visual, group Popular and All countries (alphabetical).

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| options | ComboboxOption[] | { value, label, icon?, group?, keywords?, disabled? } |
| value / defaultValue | string \| null |  |
| onValueChange | (value, option) => void | onChange is deprecated (removed in 2.0.0). |
| label, hint, error, required, size, disabled, name |  | Same as Input. name adds a hidden input for forms. |
| placeholder / emptyText / toggleLabel | string | You can change the texts for other languages. |
| CountrySelect: countries / preferred | string[] | ISO codes. preferred goes at the top, for example ['NL', 'BE', 'DE']. |
| CountrySelect: locale / preferredLabel / allLabel / hideFlags | string / string / string / boolean | Default 'en-US', Popular, All countries. |
| Flag: code, size, title | string / 'sm' \| 'md' \| 'lg' \| 'xl' / string | Without a title the flag is decorative. Import from @rbbds/ui/flags. |
| labels | { count(n), required } | Announced result count and the message when required and nothing is chosen. Defaults in DEFAULT_COMBOBOX_LABELS. |

## Behaviour and states

- Click or arrow down opens the list. The chosen option is highlighted.
- Typing filters by label and keywords, without accents (belgie finds België). Country select also searches by English name and ISO code.
- Enter chooses, Escape closes without choosing, Tab chooses the highlighted option after a search.
- If you close without a choice, the previous value comes back in the field.

## Motion and effects

- What moves: The chevron turns when the list opens.
- Less motion: The chevron turns at once.
- In Figma: Figma shows the states, not the movement.

## Accessibility

- APG combobox pattern with a listbox popup: role combobox, aria-expanded, aria-controls and aria-activedescendant.
- Groups are role group with a label. The visual is decorative (aria-hidden), the label carries the name.
- The chevron button is not in the tab order. The field itself opens the list.
- The list is named by the label (aria-labelledby). One live region outside the list announces the number of results while you type.
- required checks the chosen option, not the typed text. Leaving the field empty clears the value (onChange gets null); Escape keeps the old value.
- Flags have a 1 px border, so light flags stay visible on white.

## Text and content

- Placeholder as an action: "Choose a country".
- Short group headings: "Popular", "All countries".
- Country names come from Intl. Do not write your own names.

## Do

- Put the most chosen options at the top in their own group.
- Add keywords for other names or codes.
- Import flags from @rbbds/ui/flags, so they only load where you need them.

## Don't

- A visual as the only difference between options.
- Use it for 3 to 5 options: choose Radio or Select instead.

## Tokens

- `--combobox-*`
- `--flag-*`
- `--menu-*`
- `--menu-item-*`
- `and --input-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Combobox: State | Closed, Open | The example in Figma is a Country select. |
| _Combobox option: State | Default, Active, Disabled | Active = highlighted with keyboard or mouse. |
| _Combobox option: Label / Leading / Show leading / Selected | text / instance swap / boolean / boolean | Leading swaps to a Flag/XX, Avatar or Icon. Flags are preferred values in the swap. |
| Flag/XX (Icons page, section Flags) | one component per country | 40 flags: EU27, GB, US, CA, AU, CH, NO, IS, TR, MA, SR, CW, AW and EU. More than 250 in code. |

## Related

Select, Multi-select, Command menu
