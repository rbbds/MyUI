# List

> A list of rows, in a card or plain. Each row has leading content, a title, an optional description, trailing content and an optional chevron. For settings, people, files and navigation on mobile.

- Category: Data display
- React: `List`, `ListItem`. `import { List, ListItem } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/data-display-list--docs

## When to use

- Navigation to sub pages, like a settings menu on mobile.
- People, teams or items with a status.
- Settings with a Toggle per row.
- Choosing one option from a short list on mobile.

### Do not use for

- Data with several columns to compare or sort: use Table.
- Label and value pairs: use Description list.
- Documents with a download: use Document list.
- Navigation in a sidebar: use Nav item.

## Anatomy

1. Header: title and link (optional).
2. Items (slot) with List items.
3. List item: Leading (slot: icon, avatar, featured icon or checkbox), title, description, Trailing (slot: text, badge, toggle or button), chevron, divider.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| List title, actions, headingLevel |  | headingLevel default 2. Without a title, give the list an aria-label. |
| plain | boolean | No card. |
| ListItem title | ReactNode | Required. |
| description | ReactNode |  |
| leading / trailing | ReactNode | Give icons aria-hidden. |
| control | ReactElement | A Toggle or Checkbox without its own label. It gets aria-labelledby and aria-describedby from the row. |
| href | string | The whole row is a link. |
| onClick | () => void | The whole row is a button. |
| chevron | boolean | On by default for a link. |
| selected | boolean | aria-current="page" on a link, aria-pressed on a button. |
| disabled | boolean |  |

## Behaviour and states

- A row with href is one link, a row with onClick one button. Tab goes to each row, Enter (and Space on a button) opens or chooses it.
- A row with control is not a link or button itself: Tab goes to the control.
- Hover and focus cover the whole row. Inside a card the focus ring is on the inside, so the card does not cut it off.
- When the trailing content does not fit next to the text (the text keeps at least half the row), it moves below the text, for example a Button group on a phone.

## Accessibility

- <section> with a heading, or an aria-label when there is no title, and a <ul> with one <li> per row.
- The chevron and icons are aria-hidden.
- Selected: aria-current="page" for navigation, aria-pressed for a choice. Do not rely on color alone: add a check mark or text, as in the Selectable story.
- A control gets its name from the row title and description.

## Text and content

- Title: a noun or short phrase, like "Notifications". Description: one short line that says what is behind it.

## Do

- Keep rows of the same kind in one list.
- Use a link row for navigation and a control row for a setting that works straight away.

## Don't

- A link or button inside a row that is a link or button itself. Use control, or a row without href and onClick.
- Long text in the trailing slot.

## Tokens

- `--list-*`
- `--list-item-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| List: Style | Card, Plain | Plain has no border, background or radius. |
| List: Title / Show header / Show action |  |  |
| List: Items | slot | Put List items here. Turn Show divider off on the last one. |
| List item: State | Default, Hover, Focus, Selected, Disabled | Default only for a row that is not a link or button. |
| List item: Title / Description / Show description |  |  |
| List item: Leading / Trailing | slot | With Show leading and Show trailing. |
| List item: Show chevron / Show divider |  |  |

## Related

Settings section, Document list, Description list, Table, Nav item
