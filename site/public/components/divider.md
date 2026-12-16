# Divider

> Line that separates content, optionally with a label in the middle ("or").

- Category: Utilities
- React: `Divider`. `import { Divider } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/utilities-divider--docs

## When to use

- Between groups that spacing alone does not separate clearly enough.
- Between alternative options, with the label "or".

### Do not use for

- When spacing already separates enough. Try space first.

## Anatomy

1. Line.
2. Label (optional).

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| orientation | 'horizontal' \| 'vertical' |  |
| label | ReactNode |  |

## Behaviour and states

- Static.

## Accessibility

- Without a label: role="separator". With a label: plain text, so screen readers read the label. Purely decorative lines can be aria-hidden.

## Text and content

- Short, small label: "or".

## Don't

- A divider under every row of a list.

## Tokens

- `--divider-color`
- `--divider-foreground`
- `--divider-gap`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Type | Line, Label |  |
| Label | text |  |
