# Selection card

> Large clickable option with a title and an explanation. The whole card is the label of a native radio or checkbox.

- Category: Selection controls
- React: `SelectionCard`. `import { SelectionCard } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/selection-controls-selection-card--docs

## When to use

- Choices that need an explanation, like a payment method or a plan.
- 2 to 4 options the user must compare.

### Do not use for

- Short options without an explanation: use Radio or Checkbox.
- More than 5 options: it takes too much space.

## Anatomy

1. Featured icon (optional).
2. Title, with an optional badge slot next to it.
3. Explanation.
4. Optional meta line: short facts, or the reason why the option is off.
5. Radio or checkbox at the top right.
6. Optional content slot below the option, inside the card.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| type | 'radio' \| 'checkbox' | Default 'radio'. |
| title | ReactNode | Required. Becomes the label of the input. |
| description | ReactNode | Read out through aria-describedby. |
| icon | ReactNode | Usually <FeaturedIcon size="sm" color="gray" />. |
| aside | ReactNode | Price ("Free", "€2.95") or logo on the right. It is part of the label, so it is read out. |
| badge | ReactNode | Slot next to the title, usually a Badge. Text and images only: it is read out as part of the description. |
| meta | ReactNode | Slot for a line below the explanation. Stays readable when the card is disabled, so use it for the reason. Text and images only. |
| children | ReactNode | Slot for free content below the option, inside the card but outside the label: an Alert, extra fields, links, buttons. Pass null while it is empty to keep the slot open. |
| name / value / checked / onChange | native |  |
| SelectionCardGroup legend / columns | ReactNode / 1 \| 2 \| 3 | Fieldset with a legend. Always 1 column on mobile. |

## Behaviour and states

- Clicking anywhere on the card selects it. Chosen: brand background and a thicker border.
- With content (children) the top part is the clickable option and the content below it is free: a click there does not change the choice.
- An empty content slot takes no space.
- Pattern "decoration method" (see Examples): a recommended option, an option that is not ideal with a warning and actions after you choose it, an option that is off with the reason, and a loading state with Skeleton. The rules live in your page, not in Selection card.

## Accessibility

- Native input inside a <label>. Title as the name; badge, explanation and meta as the description.
- Content sits outside the label, so buttons and links in it work with the keyboard and a screen reader.
- Always put the group in SelectionCardGroup (fieldset + legend).
- Focus ring around the whole card.

## Text and content

- Title: the choice in one to three words. Explanation: what happens when you choose it.

## Do

- Keep the explanations about the same length, so the cards have the same height.

## Don't

- Links or buttons in the title, explanation, badge or meta: they sit inside the label and catch the click. Put them in the content slot.
- A disabled card without a reason.

## Tokens

- `--selection-card-*`
- `controls: --selection-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Type | Radio, Checkbox |  |
| Checked | False, True |  |
| State | Default, Hover, Focus, Disabled |  |
| Title / Description / Show icon | via _Selection card |  |
| Aside / Show aside | via _Selection card | Price or logo on the right, for example for delivery options. |
| Badge / Show badge | slot, via _Selection card | Native slot next to the title with a Badge in it. Off by default. |
| Meta / Show meta | text, via _Selection card | Line below the explanation. Stays readable in Disabled. Off by default. |
| Content / Show content | slot, via _Selection card | Native slot below the option: put an Alert, fields or links in it. Off by default. |

## Related

Radio, Checkbox, Featured icon
