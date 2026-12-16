# Dropdown menu

> Floating menu with actions, opened from a Button or Button icon. The items sit in a native Figma slot, so you fill them per use.

- Category: Overlays
- React: `DropdownMenu`. `import { DropdownMenu } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/overlays-dropdown-menu--docs

## When to use

- Secondary actions that do not all need to be visible ("More options").
- Actions per table row.

### Do not use for

- Choosing a value for a form: use Select.
- Navigation between pages: use links or Nav item.

## Anatomy

1. Menu container with a shadow.
2. Items (slot): Menu item with icon, label and shortcut.
3. Dividers between groups.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| trigger | ReactElement | Usually a Button or ButtonIcon. Its own onClick and ref keep working. |
| items | { label, icon?, shortcut?, destructive?, disabled?, onSelect }[] \| { type: 'separator' } |  |
| align | 'start' \| 'end' |  |
| label | string | Accessible name of the menu. |

## Behaviour and states

- Opening moves focus to the first item. Arrow down on the trigger opens on the first item, Arrow up on the last.
- Arrow up/down, Home and End move the focus. Typing a letter moves to the next item that starts with it.
- Escape or a choice closes the menu and moves focus back to the trigger. Tab or a click outside closes it; the focus stays where it went.
- Inside a Modal, Escape closes only the menu. The menu opens in the top layer, so a scroll area or a table cannot clip it.

## Accessibility

- The trigger has aria-haspopup, aria-expanded and aria-controls.
- The menu has role="menu", items have role="menuitem".

## Text and content

- Labels start with a verb. Destructive actions go at the bottom, after a divider.

## Do

- Group related actions with a separator.

## Don't

- More than about 8 items.
- Nested submenus.

## Tokens

- `--menu-{surface|border|border-width|padding|radius}`
- `--menu-item-{surface|foreground}-*`
- `--menu-item-padding-*`
- `--menu-item-gap`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Items | slot | Put Menu item instances here. |
| Menu item: Type | Default, Destructive |  |
| Menu item: State | Default, Hover, Focus, Disabled |  |
| Menu item: Label / Icon leading / Leading icon / Show shortcut / Shortcut | via _Menu item |  |

## Related

Button icon, Select
