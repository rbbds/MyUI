# Featured icon

> Decorative icon in a tinted circle. Gives Alerts, Modals and Empty states a visual anchor.

- Category: Utilities
- React: `FeaturedIcon`. `import { FeaturedIcon } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/utilities-featured-icon--docs

## When to use

- At the top of a Modal or Empty state.
- In Alerts and Toasts as a status icon.

### Do not use for

- As a button or as a separate informative icon.

## Anatomy

1. Tinted circle.
2. Icon.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| icon | ReactNode | Required. |
| color | StatusColor | Default 'brand'. |
| size | 'sm' \| 'md' \| 'lg' |  |

## Behaviour and states

- Static.

## Accessibility

- Decorative: aria-hidden. The meaning is in the text next to it.

## Do

- Match the color to the status of the content.

## Don't

- A featured icon with no text next to it.

## Tokens

- `--featured-icon-{color}-{surface|foreground}`
- `--featured-icon-radius`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Size | sm, md, lg |  |
| Color | Gray, Brand, Error, Warning, Success, Info |  |
| Icon | instance swap | via _Featured icon |

## Related

Alert, Modal, Empty state
