# MyUI components: Navigation

Rules per component. Component names are the names in the Assets panel.

## Tabs

Switch between related panels on the same page. Two styles: Underline and Pill.

Use for
- Content of the same level that the user does not need to see at the same time.

Do not use for
- Steps in a process: use Stepper.
- Filters on the same content: use Button group.
- Navigation to other pages: use links.

Properties
- Tabs: Type: Underline, Pill
- _Tab: Type: Underline, Pill
- _Tab: State: Default, Hover, Focus, Active
- _Tab: Label / Icon leading / Leading icon / Show count / Count: via _Tab

Text and content
- One or two words per tab.

Do
- Keep the order fixed. The first tab is the one people use most.

Don't
- More than six tabs.
- Mix Underline and Pill on one page.

Related: Button group, Nav item

## Breadcrumbs

Trail that shows where the page sits in the structure, with links to the levels above it.

Use for
- Pages that are three or more levels deep.

Do not use for
- Flat sites with one or two levels.
- As a replacement for the main navigation.

Properties
- Back button / Show home: boolean
- 1st, 2nd, 3rd, 4th: boolean. Turns a level on or off, including its separator.
- Items: exposed. Change the labels of the levels in the properties panel.
- _Breadcrumb item: State: Default, Hover, Current

States and behaviour
- Items are links. The last item is not.

Text and content
- Use the page titles, made shorter where needed.

Do
- On mobile, shorten long paths to the level above.

Don't
- The current page as a link.

Related: Nav item

## Pagination

Navigation between the pages of a long list or table, with Previous and Next.

Use for
- Tables and search results with a fixed number of items per page.

Do not use for
- Feeds where scrolling on makes more sense: think about "Load more".

Properties
- Breakpoint: Desktop, Mobile. Mobile shows "Page 1 of 10" instead of the numbers. In templates bound to layout-tokens/breakpoint/pagination.
- Page status: text. The text of the Mobile variant.
- Show page 3 to 7: boolean. For short lists.
- _Pagination item: State: Default, Hover, Focus, Current. Current: a 2 px ring and background in the brand color.
- Number: via _Pagination item

States and behaviour
- Below 600px the numbers make way for the page status.

Do
- Show the total number of results nearby.

Don't
- Pagination with fewer than two pages.

Accessibility
- Numbers have a label: "Page 3".
- The current page does not rely on color alone: its ring has at least 3:1 contrast with the page and with its own background (WCAG 1.4.11).

Related: Table

## Nav item

Link in a side navigation, with icon, label and an optional count. In a collapsed sidebar it shows only the icon.

Use for
- Main navigation of an app or portal.

Do not use for
- Actions: use Button.

Properties
- State: Default, Hover, Focus, Active
- Collapsed: boolean. Icon only.
- Label / Icon / Show count / Count: via _Nav item

States and behaviour
- Goes to a page. The active page is highlighted.
- Inside a collapsed Sidebar the item switches to compact mode by itself (NavCompactContext).

Text and content
- Use nouns: "Projects", "Settings".

Do
- About 7 items per group at most.

Don't
- Two active items at the same time.

Related: Sidebar, Tabs, Breadcrumbs

## Stepper

Shows where the user is in a process with several steps. Built from Step variants (Complete, Current, Upcoming). Compact is the mobile version: a short title above a bar per step.

Use for
- Application flows and forms with 3 to 6 steps.

Do not use for
- Content of the same level: use Tabs.
- More than 6 steps: group the steps.

Properties
- Stepper: Orientation: Horizontal, Vertical, Compact. In templates, Orientation is bound to layout-tokens/breakpoint/stepper: Compact at Mobile (xs).
- _Step: Orientation / Status: Horizontal, Vertical, Compact / Complete, Current, Upcoming. Three bases, because the layout is different.
- _Step: Number / Title / Description / Show description / Show connector: via _Step. Turn Show connector off on the last step.

Text and content
- Titles as nouns: "Details", "Review".
- Keep titles to one or two words, so they fit in the compact version on a 320px screen.

Do
- Let the user go back to completed steps.

Don't
- Jump ahead to steps that are not ready yet.

Related: Progress, Tabs

## Header

Top bar with logo, main navigation, search and actions. A link with a menu opens a Mega menu. Below 900px the links and the search move into a Slideout behind a menu button, with Mobile nav. Logo and Navigation are native Figma slots.

Use for
- Websites and apps with a few main sections.

Do not use for
- Apps with many sections or deep navigation: use Sidebar.

Properties
- Type: Desktop, Mobile
- Logo / Navigation: slot. Logo holds a _Logo instance (Size=Large, tagline off). Select it in the slot to turn the tagline on or to swap in your own logo.
- Show navigation / Show menu button / Show search: boolean. Via _Header. Show search is off by default.
- _Header nav item: State: Default, Hover, Focus, Current, Expanded. Expanded: its Mega menu is open.
- _Header nav item: Has menu: boolean. Shows the chevron.

Text and content
- 5 to 6 links at most, with short names.

Do
- Keep the same order on desktop and mobile.

Don't
- Mix actions and navigation in the row of links.

Related: Mega menu, Mobile nav, Sidebar, Slideout, Search input

## Mega menu

Panel below the Header for a main link with many subpages: 2 to 4 columns with a heading and links (icon, title, one line of description), and an optional featured block. Header renders it for links with a menu.

Use for
- Websites with many pages per section: product, solutions, resources.

Do not use for
- A few subpages: link to an overview page instead.
- Apps: use Sidebar.

Properties
- Column 1 to 4 heading: text
- Show column 3 / Show column 4 / Show link 3 / Show link 4 / Show featured: boolean
- Featured title / Featured text: text
- _Mega menu link: State: Default, Hover, Focus, Current. Current: the page you are on.
- _Mega menu link: Show icon / Icon / Show description: 

States and behaviour
- Opens on click of its Header nav item, not on hover: hover menus open by accident and do not work on touch.
- The spacing between links is the padding of the link; there is no gap. The column heading is indented by the same padding, so it lines up with the icons.

Text and content
- Column headings: one or two words.
- Description: one short line that says what you find there.

Do
- Keep 3 to 5 links per column.
- Use the same icons on desktop and mobile.

Don't
- Put actions (buttons, forms) in the columns. The featured block may have one link.

Related: Header, Mobile nav

## Mobile nav

The navigation inside the mobile menu (Slideout "Menu" of Header). Items with subpages expand in place (accordion), with the same icons as in the Mega menu.

Use for
- Inside the Header mobile menu. Header renders it from the same links.

Do not use for
- Desktop: use Header with Mega menu.

Properties
- _Mobile nav item: State: Default, Hover, Focus, Current, Expanded. Expanded shows the subpages.
- _Mobile nav sublink: State: Default, Hover, Focus, Current
- _Mobile nav sublink: Label / Show icon / Icon: 

States and behaviour
- One section is open at a time. The section with the current page starts open.
- No padding of its own: the Slideout gives it.

Text and content
- Same labels as on desktop.

Do
- Put the search above the navigation, not inside it.

Don't
- Nest more than one level.

Accessibility
- Rows are 48 px high (touch).

Related: Header, Mega menu, Slideout

## Sidebar

Side panel for apps: logo, search, main menu, secondary menu and the signed-in user. It can collapse to icons only. The two-level version has a rail with sections and a panel with the pages of one section.

Use for
- Apps and portals with more than 5 sections.
- Two-level: apps with many sections that each have their own pages.

Do not use for
- Websites with few sections: use Header.

Properties
- Type: Single, Dual. Dual adds the rail and the panel.
- Collapsed: boolean. Icons only. Nav items switch to Collapsed=true.
- Navigation: slot. Place Nav item instances.
- Show search / Show footer navigation: boolean

States and behaviour
- Fixed width 280px, collapsed 72px. Content scrolls when it does not fit.
- Collapsed: labels are visually hidden and show as a tooltip on hover and focus. A count becomes a dot.

Text and content
- Group sections in a logical order, most important at the top.

Do
- Below 900px (portrait tablets and phones), replace the Sidebar with a header and Bottom navigation. In Figma this follows responsive-components/sidebar/show and bottom-nav/show.
- Remember the collapsed state per user.

Don't
- More than about 9 items without grouping.
- Collapse the sidebar without a way to expand it again.

Only in code: Figma shows the collapsed sidebar; the name appears only in code.

Related: Nav item, Header, Bottom navigation, Slideout

## Bottom navigation

App navigation at the bottom of the screen on phones and portrait tablets. It replaces the Sidebar below 900px, so the main sections stay one tap away. An optional raised button in the middle holds the main action.

Use for
- Apps with 3 to 5 main sections, on screens below 900px.
- Center action: one main action that users take often, for example "New project".

Do not use for
- More than 5 sections: use a Header with a menu.
- Actions such as "New project": use a Button.
- Tablets and desktop: use Sidebar.

Properties
- Bottom navigation: component. Five items. Turn items off or swap their icons and labels in the properties panel.
- _Bottom nav item: State: Default, Active, Focus
- Label / Icon / Show badge: text / instance swap / boolean. Via _Bottom nav item (base).
- Show center action: boolean. Off by default. Turn off one item (Show item 4) so 4 items and the action remain.
- Action icon: instance swap. Plus by default.

States and behaviour
- Items share the width equally.
- Padding at the bottom follows the safe area of the phone.
- Hide it from 900px and show the Sidebar instead (see the Dashboard template).
- The center action goes in the middle of the items.

Text and content
- Labels of one word. Always show the label, not only the icon.
- Use the same names and order as in the Sidebar.

Do
- Put the most used section first.

Don't
- Fewer than 3 or more than 5 items.
- Labels that wrap to two lines.
- A center action for navigation: it is for an action.

Accessibility
- Focus ring on the whole item.

Related: Sidebar, Nav item, Header

## Page header

Top of a page in a portal or dashboard: breadcrumbs, title (h1), description, actions and optional tabs.

Use for
- At the top of every page in a portal.

Do not use for
- The heading of a block inside a page: use the title of Card, Table or Description list.

Properties
- Breakpoint: Desktop, Mobile. On mobile the actions go below the title. Bind to breakpoint/page-header (Apply variable).
- Title / Description: text
- Show breadcrumbs / description / actions / secondary action / tabs / divider: boolean

States and behaviour
- Actions wrap to a new line when there is no room.

Text and content
- Title = where you are, the same as the menu item.
- Description in one sentence: what you can do here.

Do
- One primary action. If it is in the header, do not also put it in the table.

Don't
- More than 3 actions: put the rest in a DropdownMenu.

Accessibility
- One h1 per page.

Related: Breadcrumbs, Tabs, Button

## Section header

Title, optional description and optional actions above a block on a page, such as a list, a grid or a carousel.

Use for
- Above a block that has no title of its own.
- To give several blocks on one page the same kind of heading.

Do not use for
- The top of a page: use Page header.
- A block that already has a title: Card, Table card and Carousel have their own.

Properties
- Breakpoint: Desktop, Mobile. On mobile the actions go below the text. Bind to breakpoint/section-header (Apply variable).
- Divider: True, False
- Align: Left, Center. Center has its own base: the actions go below the text.
- Size: md, lg. lg: title in the h1 style, for a section of a marketing page.
- Show eyebrow / Eyebrow: boolean, text
- Title / Description: text
- Primary action: hidden. Show it in the instance when you need a second button.

States and behaviour
- Actions wrap to a new line when there is no room.

Text and content
- Title: say what the block holds. "Recent orders", not "Overview".
- Action: say where it goes. "View all orders" is better than "More".

Do
- One or two actions.

Don't
- Skip heading levels to get a smaller title.

Accessibility
- The title is a real heading. Choose the level that fits the page: the look stays the same.

Related: Page header, Carousel, Card

## Footer

Closes every page: links to the main parts of the site, legal links and a copyright line.

Use for
- At the bottom of every page of a site.
- Simple: a small site or an app with a few links.

Do not use for
- Links that people need to do their task: put those in the Header or on the page.

Properties
- Type: Columns, Simple. Simple is one row: logo, links, copyright.
- Breakpoint: Desktop, Mobile. Bind to breakpoint/footer (Apply variable).
- Columns: slot. Add or remove columns here.

States and behaviour
- The logo and tagline sit next to the columns when all columns fit on one row beside them. Otherwise they sit above the columns. Below 600 px there is one column.
- Without columns: when the row is too narrow, the copyright line moves below the links. The links stay on one line until they are wider than the footer.
- On mobile the legal links sit above the copyright line.
- Links use the LinkProvider of your router.

Text and content
- Column titles of one or two words.
- Link text says where you go. The same words as the page title.

Do
- Keep the same footer on every page.

Don't
- More than 4 or 5 columns.
- Logos of other companies, such as social networks or payment brands: MyUI does not ship them, because of their licenses.

Accessibility
- A footer element. The links are in a nav named "Footer", the legal links in a nav named "Legal".
- Column titles are real headings.
- On hover a link gets an underline, so the state does not depend on color alone.

Related: Header, Mega menu, Divider
