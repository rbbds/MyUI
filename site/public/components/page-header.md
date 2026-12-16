# Page header

> Top of a page in a portal or dashboard: breadcrumbs, title (h1), description, actions and optional tabs.

- Category: Navigation
- React: `PageHeader`. `import { PageHeader } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/navigation-page-header--docs

## When to use

- At the top of every page in a portal.

### Do not use for

- The heading of a block inside a page: use the title of Card, Table or Description list.

## Anatomy

1. Breadcrumbs (optional).
2. Title (h1).
3. Description (optional).
4. Actions on the right (optional).
5. Tabs (optional).
6. Divider.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| title | ReactNode | Required. |
| description, breadcrumbs, actions, tabs | ReactNode |  |
| divider | boolean | On by default, off when there are tabs. |
| headingLevel | 1 \| 2 | Default 1. |

## Behaviour and states

- Actions wrap to a new line when there is no room.

## Accessibility

- One h1 per page.
- Breadcrumbs in a nav with an aria-label.

## Text and content

- Title = where you are, the same as the menu item.
- Description in one sentence: what you can do here.

## Do

- One primary action. If it is in the header, do not also put it in the table.

## Don't

- More than 3 actions: put the rest in a DropdownMenu.

## Tokens

- `--page-header-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Breakpoint | Desktop, Mobile | On mobile the actions go below the title. Bind to breakpoint/page-header (Apply variable). |
| Title / Description | text |  |
| Show breadcrumbs / description / actions / secondary action / tabs / divider | boolean |  |

## Related

Breadcrumbs, Tabs, Button
