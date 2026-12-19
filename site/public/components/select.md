# Select

> Choose one option from a list. In code a native <select>, so keyboard, mobile and screen readers work out of the box.

- Category: Form inputs
- React: `Select`. `import { Select } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/form-inputs-select--docs

## When to use

- One choice from 6 or more options.
- When space is tight and the options are known (country, month).

### Do not use for

- 2 to 5 options: use Radio, so you see everything at once.
- Several choices: use Checkboxes.
- Actions: use Dropdown menu.

## Anatomy

1. Label.
2. Trigger: optional leading icon, chosen value or placeholder, chevron.
3. Hint or error message.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| options | { value, label, disabled? }[] |  |
| placeholder | string | First option, you cannot choose it. |
| label, hint, error, size |  | Same as Input. |
| iconLeading | ReactNode | Icon or <Flag code={value} /> (from @rbbds/ui/flags). Only shows the chosen country: a native select cannot show images in its options. |

## Behaviour and states

- Opens the browser's own list. The placeholder has a lighter color until there is a value.

## Accessibility

- Native <select>: arrow keys and typing to search work out of the box.
- Label, hint, error and success are linked like in Input.

## Text and content

- Placeholder as an instruction: "Choose a country".
- Sort options in a logical way: alphabetical, or the most chosen at the top.

## Do

- Choose a sensible default value if there is one.
- success and orientation work like in Input.
- No read-only: show the value as a read-only Input.

## Don't

- A Select with two options like Yes/No.

## Tokens

- `uses the --input-* tokens`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Size | sm, md, lg |  |
| State | Placeholder, Filled, Hover, Focus, Error, Disabled, Success | Success: green border and message, no icon (like Error). |
| Orientation (on _Select (base)) | Vertical, Horizontal | Horizontal puts the label to the left. |
| Label, hint, error | via _Select | Same as Input. |
| Icon leading / Leading icon | boolean / instance swap | Off by default. Turn it on and swap to an Icon or a Flag/XX for a country choice. |

## Related

Input, Radio, Dropdown menu
