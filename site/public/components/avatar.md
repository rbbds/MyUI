# Avatar

> Picture of a person: photo, initials or an icon, with an optional online status.

- Category: Avatars
- React: `Avatar`. `import { Avatar } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/avatars-avatar--docs

## When to use

- Next to names in lists, tables, headers and comments.

### Do not use for

- As the only way to show a person, with no name nearby.

## Anatomy

1. Circle with a photo, initials or an icon.
2. Status indicator (optional).

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| src | string | Falls back to initials if the photo does not load. |
| name | string | Becomes the aria-label. |
| initials | string |  |
| status | 'online' \| 'offline' |  |
| size | AvatarSize |  |
| labels | { online, offline } | Status for screen readers. Defaults in DEFAULT_AVATAR_LABELS. |

## Behaviour and states

- If a photo does not load, the avatar shows initials.

## Accessibility

- role="img" with the name as its label. If the name is already next to it, the avatar is decorative.

## Text and content

- Two initials at most.

## Do

- Use the same size within one list.

## Don't

- Show an important status with color only: also put it in text.

## Tokens

- `--avatar-{surface|border|foreground|radius}`
- `--avatar-status-{online|offline|ring}`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Size | xs, sm, md, lg, xl, 2xl |  |
| Type | Initials, Icon | Photo: put an image fill on the circle. |
| Initials / Status | via _Avatar |  |

## Related

Avatar group, Table
