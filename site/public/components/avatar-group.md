# Avatar group

> Overlapping stack of avatars with a counter for the rest, to show who is involved in something.

- Category: Avatars
- React: `AvatarGroup`. `import { AvatarGroup } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/avatars-avatar-group--docs

## When to use

- Team members of a project, people in a conversation.

### Do not use for

- When the user needs to choose or compare people: use a list.

## Anatomy

1. Avatars with a ring in the background color.
2. Counter "+n" (optional).

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| max | number | Default 4. The rest goes into the counter. |
| size | 'xs' \| 'sm' \| 'md' |  |
| children | Avatar[] |  |
| labels | { more(n) } | Name of the "+n" avatar. Defaults in DEFAULT_AVATAR_GROUP_LABELS. |

## Behaviour and states

- Static.

## Accessibility

- Give the group a label with the total ("6 team members"). The counter alone is not enough.

## Do

- Show 4 to 5 avatars at most.

## Don't

- Mix sizes in one group.

## Tokens

- `--avatar-group-ring`
- `and --avatar-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Size | xs, sm, md |  |
| Count | text | For example +5. |
| Show more | boolean | Shows the counter. |

## Related

Avatar
