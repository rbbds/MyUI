# Bottom navigation

> App navigation at the bottom of the screen on phones and portrait tablets. It replaces the Sidebar below 900px, so the main sections stay one tap away. An optional raised button in the middle holds the main action.

- Category: Bottom navigation
- React: `BottomNavigation`, `BottomNavItem`. `import { BottomNavigation, BottomNavItem } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/navigation-bottom-navigation--docs

## When to use

- Apps with 3 to 5 main sections, on screens below 900px.
- Center action: one main action that users take often, for example "New project".

### Do not use for

- More than 5 sections: use a Header with a menu.
- Actions such as "New project": use a Button.
- Tablets and desktop: use Sidebar.

## Anatomy

1. Bar with a top border.
2. Items: icon in an indicator, label below.
3. Badge: dot on the icon (optional).
4. Center action (optional): round button that sits above the bar.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| BottomNavigation: children | BottomNavItem[] | 3 to 5 items. Each goes in an <li>. |
| BottomNavigation: action | { icon, label, onClick?, href? } | Center action. label is the screen reader name. |
| BottomNavigation: aria-label | string | Default 'Main menu'. |
| BottomNavItem: icon / children | ReactNode | children is the label. |
| BottomNavItem: active | boolean | Current page. |
| BottomNavItem: badge / badgeLabel | boolean / string | Dot on the icon. badgeLabel is read out, default 'new'. |
| BottomNavItem: other props | anchor attributes | href, onClick and so on. |
| label | string | Name of the navigation. Default 'Main menu'. aria-label also works. |

## Behaviour and states

- Items share the width equally.
- Padding at the bottom follows the safe area of the phone.
- Hide it from 900px and show the Sidebar instead (see the Dashboard template).
- The center action goes in the middle of the items.

## Accessibility

- <nav> with an aria-label and a list.
- The center action is a <button> (or a link with href) with an aria-label, because it shows only an icon.
- Current page with aria-current="page", not only color: the indicator also changes.
- The badge has text for screen readers.
- Focus ring on the whole item.

## Text and content

- Labels of one word. Always show the label, not only the icon.
- Use the same names and order as in the Sidebar.

## Do

- Put the most used section first.

## Don't

- Fewer than 3 or more than 5 items.
- Labels that wrap to two lines.
- A center action for navigation: it is for an action.

## Tokens

- `--bottom-nav-*`
- `--bottom-nav-item-*`
- `--bottom-nav-action-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Bottom navigation | component | Five items. Turn items off or swap their icons and labels in the properties panel. |
| _Bottom nav item: State | Default, Active, Focus |  |
| Label / Icon / Show badge | text / instance swap / boolean | Via _Bottom nav item (base). |
| Show center action | boolean | Off by default. Turn off one item (Show item 4) so 4 items and the action remain. |
| Action icon | instance swap | Plus by default. |

## Related

Sidebar, Nav item, Header
