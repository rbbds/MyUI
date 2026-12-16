# Close button

> The X button that closes or removes something. One building block for Tag, Alert, Toast, Modal and Slideout, so the size, hover and hit area are the same everywhere.

- Category: Utilities
- React: `CloseButton`. `CloseButton` is internal: other components use it, it is not exported
- Storybook: https://www.myui.nl/docs/?path=/docs/utilities-close-button--docs

## When to use

- Inside MyUI components: you get it through Tag, Alert, Toast, Modal and Slideout.

### Do not use for

- As a general icon button in your own layout: use Button icon.

## Anatomy

1. Icon (X).
2. Hover surface around the icon.
3. Hit area of at least 24 px.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| size | 'xs' \| 'sm' \| 'md' | Default 'sm'. Internal component: not exported from the package. |
| aria-label | string | Required. Comes from the labels of the component that uses it, for example labels.close. |

## Behaviour and states

- The hover surface and hit area sit outside the icon (negative margin), so in the layout the button takes up only the icon size.
- Focus: the standard focus ring.

## Accessibility

- Native <button type="button"> with an aria-label. The icon is aria-hidden.
- The hit area is at least 24 by 24 px (WCAG 2.5.8).

## Text and content

- Name what it closes when that is not clear: "Remove Design" on a Tag, "Close" in a dialog.

## Do

- Use the size of the component it sits in.

## Don't

- An X without an accessible name.

## Tokens

- `--close-button-{foreground|foreground-hover|surface-hover}`
- `--close-button-{xs|sm|md}-{icon-size|radius}`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Size | xs, sm, md | xs: Tag. sm: Alert and Toast. md: Modal and Slideout. |
| State | Default, Hover, Focus | Focus: the standard focus ring around the hover shape. |

## Related

Tag, Alert, Toast, Modal, Slideout, Button icon
