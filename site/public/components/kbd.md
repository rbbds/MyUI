# Kbd

> Small label for a key or shortcut, like ⌘K or Esc. Used in Search input and Command menu.

- Category: Utilities
- React: `Kbd`. `import { Kbd } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/utilities-kbd--docs

## When to use

- Show shortcuts in search fields, menus and help text.

### Do not use for

- As a button: Kbd is only a hint.

## Anatomy

1. Container with a border.
2. Label.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| children | ReactNode | The key. |

## Behaviour and states

- Static.

## Accessibility

- Native <kbd>. Purely decorative hints (next to a label that already names the action) can be aria-hidden.

## Text and content

- Use ⌘ on Mac and Ctrl on Windows if you know the platform.

## Don't

- Show shortcuts that do not work.

## Tokens

- `--kbd-surface`
- `--kbd-border`
- `--kbd-foreground`
- `--kbd-radius`
- `--kbd-padding-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Label | text |  |

## Related

Search input, Command menu
