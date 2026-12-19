# Carousel

> A row of slides that scrolls sideways, with previous and next buttons and dots or a counter. For a row of products or articles that does not fit on one line.

- Category: Content
- React: `Carousel`. `import { Carousel } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/content-carousel--docs

## When to use

- A row of similar items next to each other: products, articles, reviews.
- Extra content below the main content, like "Recommended for you".

### Do not use for

- Content that everybody must see: people often miss what is not in view. Use a grid.
- A hero that changes by itself. This carousel never plays by itself.
- Photos of one product: use Product gallery.

## Anatomy

1. Header with a title and the buttons (Controls: Header). In React this is a Section header.
2. Slides (slot). The last slide in view is cut off, so you see that there is more.
3. Indicator: dots (_Carousel dot: Default, Hover, Current, Focus) or a counter.
4. Previous and next buttons (Button icon, Secondary, sm). Below the slides with Controls: Below.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| children | ReactNode | Every child is one slide. |
| title | ReactNode | Visible name. Without a title, give an aria-label. |
| headingLevel | 2 \| 3 \| 4 | Default 2. |
| controls | 'below' \| 'header' | Default 'header' with a title, 'below' without. |
| indicator | 'dots' \| 'counter' \| 'none' | Default 'dots'. With more than 6 pages the dots become a counter. |
| slideWidth | string | Any CSS length. Default '280px'. Use '100%' for one slide at a time. |
| labels | { roleDescription, slideRoleDescription, slides, previous, next, slide(i, n), pages, page(i, n), counter(i, n), status(i, n) } | Defaults in DEFAULT_CAROUSEL_LABELS. |

## Behaviour and states

- You scroll with touch or a trackpad. Slides snap to the start of the row.
- With the focus on the row, arrow left and right move one page. Home and End go to the first and the last page.
- The buttons move one page: the first slide that was cut off becomes the first slide in view.
- A dot stands for one page, not for one slide. The number of pages follows the width.
- When every slide fits, the buttons and the indicator are hidden.
- With more than 6 pages the dots become a counter, for example on a phone.
- Slides in one row get the same height.
- With prefers-reduced-motion the row jumps and does not glide.

## Motion and effects

- What moves: Scrolls smoothly to the next slide. The current dot grows wider (pattern Expand).
- Less motion: Jumps to the slide without scrolling. The dot changes at once.
- In Figma: Figma shows the states, not the movement.

## Accessibility

- The carousel is a section with a name (the title or aria-label) and the role description "carousel". Each slide is a group named "3 of 8".
- The row of slides is a tab stop, so keyboard users can move it with the arrow keys, Home and End. Links and buttons inside slides stay reachable with Tab.
- At the start and the end a button is aria-disabled. It keeps the focus.
- After you change the page, a screen reader hears "Page 2 of 4".
- A dot has a hit area of 24 by 24 px. The current dot is wider, so the state does not depend on color alone.

## Text and content

- Title: say what the row holds. "Recommended for you", not "Carousel".
- Give every slide the same kind of content and the same height.

## Do

- Show a part of the next slide.

## Don't

- Change slides automatically.
- Put a carousel inside a carousel.
- Hide the buttons on touch screens: not everybody can swipe.

## Tokens

- `--carousel-{gap|controls-gap|header-gap|button-gap}`
- `--carousel-dot-*`
- `--carousel-counter-foreground`
- `--carousel-title-foreground`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Controls | Below, Header | Header has a title and puts the buttons above the slides. |
| Breakpoint | Desktop, Mobile | Bind it to the variable breakpoint/carousel to follow the screen size. |
| Indicator | Dots, Counter, None | Dots: 4 at most in Figma. Use Counter for more. |
| Position | Start, Middle, End | At the start the previous button is disabled, at the end the next button. |
| Slides | slot | Put your own content here, for example Product cards. The example slides are placeholders. |

## Related

Section header, Product card, Card, Product gallery, Product grid
