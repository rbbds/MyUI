# Accordion

> List of sections you can open and close. The panel is a native Figma slot.

- Category: Content
- React: `Accordion`. `import { Accordion } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/content-accordion--docs

## When to use

- Frequently asked questions.
- Long pages where the user looks for one part.

### Do not use for

- Content everyone must read: just show it.

## Anatomy

1. Header button with a title and a chevron.
2. Panel (slot).

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| items | { id, title, content }[] |  |
| allowMultiple | boolean | Default true. |
| value / defaultValue / onValueChange | string[] | Ids of the open items. defaultOpen is deprecated. |
| headingLevel | 2 \| 3 \| 4 | Default 3. Choose what fits the page. |
| className, ref, ...rest |  |  |

## Behaviour and states

- Click, Enter or Space on the header opens or closes the panel.

## Motion and effects

- What moves: The chevron turns when an item opens. The panel opens at once, without animation.
- Less motion: The chevron turns at once.
- In Figma: Figma shows the states, not the movement.

## Accessibility

- The header is a <button> inside a heading (h2 to h4) with aria-expanded and aria-controls.
- The panel has aria-labelledby. It is a region with 6 items or fewer; more regions would crowd the landmark list.

## Text and content

- Titles as a question or a clear topic.

## Do

- Choose the right headingLevel so the heading structure is correct.

## Don't

- Accordions inside accordions.

## Tokens

- `--accordion-{border|surface-hover|gap|padding-vertical|item-gap|item-radius}`
- `--accordion-foreground-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Accordion: Show item 2 to 10 | boolean | Group with 10 items, 4 on by default. Title and Expanded per item in the properties panel. |
| Expanded | False, True |  |
| State | Default, Hover, Focus |  |
| Title / Panel | text / slot | via _Accordion item |

## Related

Tabs
