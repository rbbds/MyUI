# Text

> Loose text in one of the MyUI text styles: headings, body text, captions, code and links. Pick the style by the look; in code, pick the element (h1, h2, p) by the structure of the page.

- Category: Content
- React: `Text`, `TextLink`. `import { Text, TextLink } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/content-text--docs

## When to use

- Headings and text that are not part of another component: a page title, a section heading, an intro, a note under a form.
- A link on its own, like "Forgot your password?" (Link small) or "View the size chart" (Link paragraph).
- A link inside a sentence: not a component, but a text style plus a color (see Text and content).

### Do not use for

- Titles inside a component that has its own title, like Card, Modal or Section header: use that title.
- Prices: use Price.
- An action that does something on the page (save, open a dialog): use Button or Button link, not a link.
- Changing text colors by hand on a dark area: set the frame to Dark instead.

## Anatomy

1. One text layer with a text style and a color variable.
2. Links: the link styles are underlined, so they are not marked by color alone.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| Text variant | 'display' \| 'h1'–'h5' \| 'paragraph-regular' \| 'paragraph-medium' \| … \| 'caption-semibold' \| 'code' | Same names as Style in Figma. Default paragraph-regular. Links are TextLink. |
| Text as | 'h1'–'h6' \| 'p' \| 'span' \| 'div' \| 'label' \| … | The element. Default: h1–h5 for headings (display = h1), p for body text, code for code. |
| Text color | 'default' \| 'secondary' \| 'tertiary' \| 'brand' \| 'success' \| 'error' \| 'on-brand' \| 'inherit' | Default: heading color for headings, secondary for captions, default for the rest. |
| Text align / truncate | 'start' \| 'center' \| 'end' / boolean | truncate cuts off after one line with an ellipsis. |
| TextLink href | string | Required. Uses the LinkProvider for internal links. |
| TextLink size | 'inherit' \| 'paragraph' \| 'small' | inherit (default) takes the size of the sentence. paragraph and small match Link paragraph and Link small. |
| TextLink external | boolean | Opens in a new tab, adds an arrow and "(opens in a new tab)" for screen readers. labels.external changes that text. |

## Behaviour and states

- Text has no states.
- A link: hover makes the color darker (lighter in Dark); keyboard focus shows a 2px outline with a small gap. Hover and focus only exist in code; the Example frame in Figma shows them.
- A link has no disabled state. Show plain text or a disabled button instead.
- Visited links have no own color.

## Accessibility

- Headings make the outline of the page: one h1, then h2, h3 in order, without skipping a level. The look can differ from the level: use as="h2" with variant="h4" for a small heading in a panel.
- Links are underlined, so they do not rely on color alone (WCAG 1.4.1). Link color is at least 4.5:1 on the page.
- Link text says where it goes, also out of context: "View the size chart", not "Click here".
- An external link says it opens a new tab, in text for screen readers.
- Use truncate only when the full text is also available.

## Text and content

- A link in a sentence (Figma): 1. select the words, 2. choose the text style Body/Link/Paragraph (Body/Link/Small in small text), 3. choose the color base-tokens › color › foreground › link. In code: <TextLink href="…">words</TextLink> inside the sentence.
- Headings: short, in sentence case, no full stop.
- Description or helper text: Caption regular.

## Do

- Pick one heading style per level on a page and stick to it.
- Use a link to go somewhere, a button to do something.
- On a dark area, set the frame to Dark; on a brand fill, use the color on-brand.

## Don't

- Bold or a bigger style instead of a heading: screen readers miss the structure.
- Underline text that is not a link.
- Several Display or H1 texts on one page.

## Tokens

- `--text-foreground-*`
- `--text-link-*`
- `--color-foreground-link`
- `--color-foreground-link-hover`
- `--text-*-font-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Style=Display | Display/Display | A hero or campaign title. At most one per page, only on marketing pages. Never in apps. |
| Style=H1 | Headings/H1 | The title of the page. Exactly one per page. |
| Style=H2 | Headings/H2 | The title of a main section of the page. |
| Style=H3 | Headings/H3 | A part of a section, or the title of a large panel. |
| Style=H4 | Headings/H4 | The title of a card, a panel or a group of fields. |
| Style=H5 | Headings/H5 | A small group title in a dense area, like a filter group or a footer column. |
| Style=Paragraph regular | Body/Paragraph/Regular | Body text. The default for running text. |
| Style=Paragraph medium / semibold / bold | Body/Paragraph/… | Medium for a lead-in or a value; semibold for a label that must stand out; bold only for a few words. |
| Style=Small regular | Body/Small/Regular | Secondary text: hints, short explanations, table cells, dense lists. |
| Style=Small medium / semibold / bold | Body/Small/… | Medium for labels, semibold for small titles, bold rarely (counts). |
| Style=Caption regular / medium / semibold | Body/Caption/… | The smallest text: a description, date, source or legal line. Secondary color. Never for text people must read to finish a task. |
| Style=Link paragraph | Body/Link/Paragraph | A link on its own, at body size. |
| Style=Link small | Body/Link/Small | A link on its own in small text: under a form, in a card footer. |
| Style=Code | Body/Code/Regular | A short piece of code or a file name in text. Longer code: Code block. |
| Text | text | The content. It stays when you switch Style. |
| Color | fill variable | Change it with a base-tokens › color › foreground variable. Headings use heading, captions secondary, links link. |

## Related

Section header, Page header, Button, Code block, Price
