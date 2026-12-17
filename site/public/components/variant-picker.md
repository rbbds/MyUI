# Variant picker

> Choose color swatches or sizes. Options that are not available stay visible, struck through, and you cannot choose them.

- Category: E-commerce
- React: `VariantPicker`. `import { VariantPicker } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/e-commerce-variant-picker--docs

## When to use

- Color, size or other variants on the product page.

### Do not use for

- More than about 12 options: use Select or Combobox.

## Anatomy

1. Legend with the chosen value (for color).
2. Optional link on the right, like "Size guide".
3. Options: _Swatch or _Size chip.
4. Error message.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| label | string |  |
| variant | 'color' \| 'size' | type is deprecated. |
| options | { value, label, color?, unavailable?, reason? }[] | reason: why it is not available, shown as text. |
| showNames | boolean | Color only: the name below each swatch and the reason below one that is not available. Without names, the reasons go in one line below the options. |
| value / defaultValue, onValueChange |  | onChange is deprecated. |
| hideLabel | boolean | Hides the label visually, for example in a step whose title already names the group. Screen readers still get it. An aside stays visible. |
| aside | ReactNode |  |
| error | string |  |
| labels | { unavailable } | Defaults in DEFAULT_VARIANT_PICKER_LABELS. |

## Behaviour and states

- Arrow keys move the choice (native radio).

## Accessibility

- Fieldset named by its legend. Each swatch has a text name.
- Not available is read out with its reason ("…, not available: sold out").
- A color name and a reason are never only in a tooltip: use showNames, or give a reason so it shows below the options.

## Text and content

- Color names the way customers say them: "Rust red", not "#B5473A".

## Don't

- Hide sizes that are sold out: then customers keep looking for nothing.

## Tokens

- `--variant-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Type | Color, Size |  |
| Names | False, True | True only with Color: the name below each swatch, and the reason below one that is not available. |
| State | Default, Error |  |
| Show names / Show reasons, Reasons | boolean, text | Reasons: one line below the options, for compact swatches and sizes. |
| _Swatch option: Name, Reason, Show reason | text, boolean | Swatch with its name, used with Names. |
| Label, Current value, Error text | text |  |
| Show aside | boolean |  |
| Show label | boolean | False hides the row with the label, when a heading right above already names the group. |
| _Swatch / _Size chip: State | Default, (Hover), Selected, Focus, Unavailable | Color of a swatch via the fill of Color. |

## Related

Add to cart, Selection card
