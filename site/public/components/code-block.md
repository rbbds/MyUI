# Code block

> Code of one or more lines with a label and a copy button.

- Category: Utilities
- React: `CodeBlock`. `import { CodeBlock } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/utilities-code-block--docs

## When to use

- Install commands and short code examples in docs or on a marketing page.

### Do not use for

- One value people copy in a form: use Copy input.

## Anatomy

1. Label (optional).
2. Copy button (optional): next to the label, or in the top right corner of the code when there is no label.
3. Code area.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| code | string | Required. |
| label | ReactNode | Also the name of the code area. |
| copyable | boolean | Default true. |
| labels | { copy, copied, copiedMessage, region } | Defaults in DEFAULT_CODE_BLOCK_LABELS. |

## Behaviour and states

- Without a label the copy button sits in the top right corner of the code, and the code keeps room for it on the right (--code-block-padding-copy).
- The code does not wrap; a long line scrolls sideways.
- After copying the button shows a check for 2 seconds.

## Accessibility

- The code area is a region with a name and a tab stop, so keyboard users can scroll it.
- Without a label, give the code area a name with labels.region, and with several code blocks on one page a copy label per block (labels.copy).
- After copying a screen reader hears "Code copied to the clipboard."

## Text and content

- Label says what the code does: "Install".

## Do

- Short examples that people can paste as they are.

## Don't

- Code with secrets, such as keys or passwords.

## Tokens

- `--code-block-*`
- `--text-body-code-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Show label | True, False | False puts the copy button in the top right corner of the code. |
| Show copy | boolean |  |
| Label | text |  |

## Related

Copy input
