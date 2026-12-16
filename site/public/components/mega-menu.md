# Mega menu

> Panel below the Header for a main link with many subpages: 2 to 4 columns with a heading and links (icon, title, one line of description), and an optional featured block. Header renders it for links with a menu.

- Category: Navigation
- React: `MegaMenu`. `import { MegaMenu } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/navigation-mega-menu--docs

## When to use

- Websites with many pages per section: product, solutions, resources.

### Do not use for

- A few subpages: link to an overview page instead.
- Apps: use Sidebar.

## Anatomy

1. Columns: heading and Mega menu links.
2. Mega menu link: icon, title, description.
3. Featured (optional): image, title, text and a link.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| columns | { heading, links: { label, href, description?, icon?, current? }[] }[] |  |
| featured | ReactNode | Usually <MegaMenuFeatured title media actions>. action is deprecated (removed in 2.0.0). |
| MegaMenuLink | component | One link, for a custom panel. |

## Behaviour and states

- Opens on click of its Header nav item, not on hover: hover menus open by accident and do not work on touch.
- The spacing between links is the padding of the link; there is no gap. The column heading is indented by the same padding, so it lines up with the icons.

## Accessibility

- Each column is a list named by its heading (aria-labelledby).
- The current page has aria-current="page" and a background, not only color.
- Icons are decorative (aria-hidden).

## Text and content

- Column headings: one or two words.
- Description: one short line that says what you find there.

## Do

- Keep 3 to 5 links per column.
- Use the same icons on desktop and mobile.

## Don't

- Put actions (buttons, forms) in the columns. The featured block may have one link.

## Tokens

- `--mega-menu-*`
- `--mega-menu-link-*`
- `--mega-menu-featured-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Column 1 to 4 heading | text |  |
| Show column 3 / Show column 4 / Show link 3 / Show link 4 / Show featured | boolean |  |
| Featured title / Featured text | text |  |
| _Mega menu link: State | Default, Hover, Focus, Current | Current: the page you are on. |
| _Mega menu link: Show icon / Icon / Show description |  |  |

## Related

Header, Mobile nav
