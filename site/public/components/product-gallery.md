# Product gallery

> Main image with arrows, a counter and thumbnails.

- Category: E-commerce
- React: `ProductGallery`. `import { ProductGallery } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/e-commerce-product-gallery--docs

## When to use

- Product page with several photos.

### Do not use for

- One image: just show an img.

## Anatomy

1. Stage with the image, previous/next buttons and a counter.
2. Thumbnails (_Gallery thumb: Default, Hover, Current, Focus).

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| images | { src, alt, thumb? }[] | Each image has its own alt. |
| label | string | Product name. The section is called "Images {label}". |
| labels | { gallery(label), roleDescription, stage, previous, next, image(i, n, alt) } | Defaults in DEFAULT_PRODUCT_GALLERY_LABELS. |

## Behaviour and states

- Arrows and thumbnails change the image. The list loops around.
- On touch and trackpad you swipe the main image (CSS scroll snap). Counter and thumbnail follow.
- On the thumbnails arrow left/right, Home and End work.

## Motion and effects

- What moves: Scrolls smoothly to the chosen image.
- Less motion: Jumps to the image without scrolling.
- In Figma: Figma shows the states, not the movement.

## Accessibility

- The counter is announced (aria-live). The current thumbnail has aria-current.
- One tab stop for the row of thumbnails (roving tabindex).
- The main image is a tab stop named "Main image", because it scrolls. Arrow left/right, Home and End change the image there too.
- Screen readers get only the image in view; the others are hidden for them.
- With reduced motion the image changes without a glide.

## Text and content

- Alt describes what you see: "Sweater, back".

## Don't

- Change images automatically.

## Tokens

- `--gallery-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Thumbnails | Below, None |  |
| Show thumbnails, Show arrows | boolean |  |

## Related

Variant picker, Add to cart
