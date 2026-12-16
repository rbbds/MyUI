# Tabs

> Switch between related panels on the same page. Two styles: Underline and Pill.

- Category: Navigation
- React: `Tabs`. `import { Tabs } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/navigation-tabs--docs

## When to use

- Content of the same level that the user does not need to see at the same time.

### Do not use for

- Steps in a process: use Stepper.
- Filters on the same content: use Button group.
- Navigation to other pages: use links.

## Anatomy

1. Tab list with a track.
2. Tab: optional icon, label, optional count.
3. Active indicator (underline or pill).
4. Panel.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| items | { id, label, icon?, count?, content }[] |  |
| variant | 'underline' \| 'pill' | type is deprecated. |
| value / defaultValue / onValueChange | string | onChange is deprecated. |
| label | string | Name of the tab list. aria-label also works. |

## Behaviour and states

- Arrow left/right switches the tab and makes it active straight away. Home and End go to the first and last tab.

## Accessibility

- role="tablist", "tab" and "tabpanel" with aria-selected and aria-controls.
- Only the active tab is in the tab order.

## Text and content

- One or two words per tab.

## Do

- Keep the order fixed. The first tab is the one people use most.

## Don't

- More than six tabs.
- Mix Underline and Pill on one page.

## Tokens

- `--tab-{foreground|surface|indicator|track}-*`
- `--tab-padding-*`
- `--tab-radius`
- `--tabs-gap`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Tabs: Type | Underline, Pill |  |
| _Tab: Type | Underline, Pill |  |
| _Tab: State | Default, Hover, Focus, Active |  |
| _Tab: Label / Icon leading / Leading icon / Show count / Count | via _Tab |  |

## Related

Button group, Nav item
