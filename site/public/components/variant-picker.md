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
| options | { value, label, color?, unavailable? }[] |  |
| value / defaultValue, onValueChange |  | onChange is deprecated. |
| aside | ReactNode |  |
| error | string |  |
| labels | { unavailable } | Defaults in DEFAULT_VARIANT_PICKER_LABELS. |

## Behaviour and states

- Arrow keys move the choice (native radio).

## Accessibility

- Fieldset with a legend. Each swatch has a text name.
- Not available is read out ("…, not available").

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
| State | Default, Error |  |
| Label, Current value, Error text | text |  |
| Show aside | boolean |  |
| _Swatch / _Size chip: State | Default, (Hover), Selected, Focus, Unavailable | Color of a swatch via the fill of Color. |

## Related

Add to cart, Selection card
