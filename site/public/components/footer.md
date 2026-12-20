# Footer

> Closes every page: links to the main parts of the site, legal links and a copyright line.

- Category: Navigation
- React: `Footer`. `import { Footer } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/navigation-footer--docs

## When to use

- At the bottom of every page of a site.
- Simple: a small site or an app with a few links.

### Do not use for

- Links that people need to do their task: put those in the Header or on the page.

## Anatomy

1. Container: holds the padding and the max width.
2. Brand: logo and one line of text.
3. Columns with a title and links (slot in Figma).
4. Divider.
5. Bottom bar: copyright and legal links.
6. _Footer link: Default, Hover, Focus.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| logo | ReactNode | Usually a link to the home page. |
| tagline | ReactNode | Only with columns. |
| columns | { title, links }[] | Gives the large footer. |
| links | { label, href, current? }[] | One row. Used when there are no columns. |
| legalLinks | { label, href, current? }[] | With columns: in the bottom bar. Without: in the row of links. |
| copyright | ReactNode |  |
| headingLevel | 2 \| 3 \| 4 | Level of the column titles. Default 2. |
| labels | { navigation, legal } | Defaults in DEFAULT_FOOTER_LABELS. |

## Behaviour and states

- The background and the top line run over the full width. The content stays within the website container (--footer-max-width) and is centered.
- The logo and tagline sit next to the columns when all columns fit on one row beside them. Otherwise they sit above the columns. Below 600 px there is one column.
- Without columns: when the row is too narrow, the copyright line moves below the links. The links stay on one line until they are wider than the footer.
- On mobile the legal links sit above the copyright line.
- Links use the LinkProvider of your router.

## Accessibility

- A footer element. The links are in a nav named "Footer", the legal links in a nav named "Legal".
- Column titles are real headings.
- The link of the page you are on has aria-current="page".
- On hover a link gets an underline, so the state does not depend on color alone.

## Text and content

- Column titles of one or two words.
- Link text says where you go. The same words as the page title.

## Do

- Keep the same footer on every page.

## Don't

- More than 4 or 5 columns.
- Logos of other companies, such as social networks or payment brands: MyUI does not ship them, because of their licenses.

## Tokens

- `--footer-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Type | Columns, Simple | Simple is one row: logo, links, copyright. |
| Breakpoint | Desktop, Mobile | Bind to breakpoint/footer (Apply variable). |
| Columns | slot | Add or remove columns here. |

## Related

Header, Mega menu, Divider
