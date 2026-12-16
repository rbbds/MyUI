# Icon list

> A list where every item starts with an icon, a check by default. Optionally with a bold start.

- Category: Marketing
- React: `IconList`. `import { IconList } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/marketing-icon-list--docs

## When to use

- Reasons, benefits or what a plan includes.

### Do not use for

- Tasks people tick off: use Checklist.

## Anatomy

1. Icon.
2. Text with an optional bold lead.
3. Line under the item (Divided).

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| IconList: size | 'sm' \| 'md' | Default 'md'. |
| IconList: divided | boolean |  |
| IconListItem: lead | ReactNode | Bold start. |
| IconListItem: icon | ReactNode | Another icon instead of the check. |

## Behaviour and states

- The icon stays at the top when the text wraps.

## Accessibility

- A real list (ul with li). The icon is hidden from screen readers.

## Text and content

- A lead of two or three words, then one sentence.

## Do

- The same icon for every item.

## Don't

- Icons with a meaning people need: say it in the text.

## Tokens

- `--icon-list-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Size | md, sm |  |
| Divided | False, True |  |

## Related

Pricing card, Checklist, Feature item
