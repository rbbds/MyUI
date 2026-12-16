# Notifications

> Notifications in the header: a bell with the number of unread items, a panel with notifications, "Mark all as read" and a link to all notifications.

- Category: Overlays
- React: `NotificationMenu`, `NotificationButton`, `NotificationPanel`, `NotificationItem`. `import { NotificationMenu, NotificationButton, NotificationPanel, NotificationItem } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/overlays-notifications--docs

## When to use

- Portals with events the user must see: new documents, decisions.

### Do not use for

- Confirmation of an action: use Toast.

## Anatomy

1. Notification button: bell and count.
2. Panel: header with "Mark all as read", items (slot), footer with a link.
3. Item: avatar or icon, title, text, time, unread dot.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| NotificationMenu count, onMarkAllRead, footer, empty, children |  | Button plus panel. |
| NotificationButton count, label, countLabel |  | Name: "Notifications, 3 unread". |
| NotificationItem title, children, time, unread, avatar, href / onClick |  | Mark as read in onClick. |
| labels (NotificationPanel) | { emptyTitle, emptyText } | Defaults in DEFAULT_NOTIFICATION_PANEL_LABELS. |

## Behaviour and states

- Clicking the bell opens the panel. Escape closes it and moves focus back. Tab out of the panel or a click outside closes it too.
- Clicking a notification opens the subject and marks it as read.

## Accessibility

- The count is part of the button name. The badge is aria-hidden.
- Unread is read out ("Unread: …").

## Text and content

- Title = who or what. Text = what happened.

## Don't

- Mark notifications as read automatically when the panel opens.

## Tokens

- `--notification-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Notification button: Count | Some, None |  |
| Notification panel: State | Filled, Empty |  |
| _Notification item: Unread / State | True, False / Default, Hover |  |

## Related

Header, Toast, Popover
