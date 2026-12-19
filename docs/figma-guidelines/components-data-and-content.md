# MyUI components: Data display and content

Rules per component. Component names are the names in the Assets panel.

## Table

Data in rows and columns in a TableCard with a header, Table toolbar and Table bulk actions. In Figma you add columns through a slot and choose the number of rows with Rows.

Use for
- Data the user wants to compare, sort or scan.

Do not use for
- Layout: use grid or flex.
- Little data per item: think about a list or Cards.

Properties
- Table: State: Default, Selected, Loading, Empty
- Table: Show action / toolbar / bulk actions / empty state: boolean
- Table: Columns: slot. Add a column: duplicate a Table column (Cmd+D) or drag one in.
- Table column: Type: Text, Text + supporting, Avatar, Badge, Actions, Checkbox, Loading
- Table column: Rows: 0 to 10. Select all columns and choose Rows in one go.
- Table toolbar: Show search / filters / columns / export: boolean
- Table bulk actions: Count / Show action / Show destructive action: 
- Table header cell: Sort: None, Ascending, Descending
- Table header cell: State: Default, Focus. Focus: the focus ring around the sort button (label and arrow).
- Table header cell: Label / Checkbox: via _Table header cell
- Table cell: Type: Text, Text + supporting, Avatar, Badge, Actions
- Table cell: Checkbox: boolean

States and behaviour
- Rows get a hover background.
- Sortable headers are buttons. Clicking switches the direction.
- The toolbar and the selection bar are on screen at the same time. Changing the search or filters clears the selection.
- Two empty states: no data yet (explanation and an add button, header without a button) and no search results (Clear search).

Text and content
- Short column headers. Align numbers right and text left.

Do
- Put the most important column on the left.
- Combine with Pagination for long lists.

Don't
- The add button in the toolbar: it belongs in the table header or in the Page header.
- Tables inside tables.
- Actions that only show on hover: keyboard and touch users miss them.

Accessibility
- Checkboxes in rows have a label with the row name and a hit area of 24 px.

Related: Pagination, Checkbox, Badge, Avatar

## Card

Container for one connected piece of content, like an article or a project. With a native Figma slot for your own content.

Use for
- Overviews of similar items in a grid.

Do not use for
- One long text: use normal page content.
- Data to compare: use Table.

Properties
- State: Default, Hover, Focus. Hover and Focus are for a clickable card only. Hover lifts one level and underlines the title; Focus shows the focus ring with the same surface. Show action is off: a clickable card has no separate action.
- Align: Left, Center. Center for category and image cards with a short title. Keep long text left-aligned.
- Elevation: Sm, Md, Lg, None. Sm is the default. Each level is a Shadow effect style plus a light fill layer under the content, which makes the surface lighter in Dark.
- Show media / Show meta / Meta / Title / Supporting text / Show action: via _Card
- Content / Show content: slot / boolean. Off by default.

States and behaviour
- Hover and focus look the same: one elevation level up (none to sm, sm to md, md to lg; lg stays) and the title is underlined. Focus adds the focus ring. Hover is never the only signal.

Text and content
- Title two lines at most. Text three lines at most.

Do
- Keep cards in a grid the same height.

Don't
- Several clickable elements inside a clickable card.

Accessibility
- One link per clickable card. No separate "Read more" link next to it.
- Media is decorative unless it holds information. Then give it alt text.

Only in code: Figma shows Elevation and State Hover and Focus (the shadow effect). Lift, zoom and dim exist only in code.

Related: Table, Empty state

## Carousel

A row of slides that scrolls sideways, with previous and next buttons and dots or a counter. For a row of products or articles that does not fit on one line.

Use for
- A row of similar items next to each other: products, articles, reviews.
- Extra content below the main content, like "Recommended for you".

Do not use for
- Content that everybody must see: people often miss what is not in view. Use a grid.
- A hero that changes by itself. This carousel never plays by itself.
- Photos of one product: use Product gallery.

Properties
- Controls: Below, Header. Header has a title and puts the buttons above the slides.
- Breakpoint: Desktop, Mobile. Bind it to the variable breakpoint/carousel to follow the screen size.
- Indicator: Dots, Counter, None. Dots: 4 at most in Figma. Use Counter for more.
- Position: Start, Middle, End. At the start the previous button is disabled, at the end the next button.
- Slides: slot. Put your own content here, for example Product cards. The example slides are placeholders.

States and behaviour
- You scroll with touch or a trackpad. Slides snap to the start of the row.
- The buttons move one page: the first slide that was cut off becomes the first slide in view.
- A dot stands for one page, not for one slide. The number of pages follows the width.
- When every slide fits, the buttons and the indicator are hidden.
- With more than 6 pages the dots become a counter, for example on a phone.
- Slides in one row get the same height.
- With prefers-reduced-motion the row jumps and does not glide.

Text and content
- Title: say what the row holds. "Recommended for you", not "Carousel".
- Give every slide the same kind of content and the same height.

Do
- Show a part of the next slide.

Don't
- Change slides automatically.
- Put a carousel inside a carousel.
- Hide the buttons on touch screens: not everybody can swipe.

Accessibility
- A dot has a hit area of 24 by 24 px. The current dot is wider, so the state does not depend on color alone.

Only in code: Figma shows the states, not the movement.

Related: Section header, Product card, Card, Product gallery, Product grid

## Accordion

List of sections you can open and close. The panel is a native Figma slot.

Use for
- Frequently asked questions.
- Long pages where the user looks for one part.

Do not use for
- Content everyone must read: just show it.

Properties
- Accordion: Show item 2 to 10: boolean. Group with 10 items, 4 on by default. Title and Expanded per item in the properties panel.
- Expanded: False, True
- State: Default, Hover, Focus
- Title / Panel: text / slot. via _Accordion item

Text and content
- Titles as a question or a clear topic.

Do
- Choose the right headingLevel so the heading structure is correct.

Don't
- Accordions inside accordions.

Only in code: Figma shows the states, not the movement.

Related: Tabs

## Step list

A list of collapsible steps with a status per step: a number or icon, a title, the chosen value, a status message and an optional aside such as a price effect. All steps are in the page from the start. For a product configurator, a checkout on one page, a request form or onboarding.

Use for
- A task in steps on one page where people go back and change an earlier choice: a product configurator, a checkout on one page.
- Steps that each need a status: done, needs attention, not valid, locked.

Do not use for
- Sections of equal weight without a status, like frequently asked questions: use Accordion.
- Steps on separate pages: use Stepper.
- A to-do list with a progress bar: use Checklist.

Properties
- Step list: Items: slot. Put Step list items here. Turn Show divider off on the last one.
- Step list item: Status: To do, Current, Complete, Warning, Error, Review, Loading, Disabled, Locked. Review: an earlier choice is no longer valid, choose again. Locked: can be read, not changed.
- Step list item: Open: False, True. Disabled only exists closed.
- Step list item: State: Default, Hover, Focus. Hover and Focus on Status To do, closed.
- Number / Title / Summary / Message: text. With Show summary and Show message.
- Aside / Content / Footer: slot. With Show aside and Show footer.
- Show divider: boolean

States and behaviour
- When a step opens and another one above it closes, the list scrolls so the opened header stays where it was. At the very top of the page there is nothing to scroll, and the header moves up.
- A disabled step cannot be opened. It can still get focus, so its message can be read.
- The step number comes from the order of the steps.

Text and content
- Title: what you choose, like "Print colours". Summary: the chosen value in a few words.
- Message: what is wrong and what to do, like "Choose again: your earlier choice is no longer available."

Do
- Show every step from the start, also the ones that cannot be opened yet.
- For a warning: explain it in the step with an Alert and offer two ways out, fix it or continue anyway.
- Keep choices when someone changes an earlier step. Set a later step to review when its choice is no longer valid.

Don't
- Open the next step by itself after a choice: the page moves under the pointer.
- A link or button in aside.
- A disabled step without a message.

Only in code: Figma shows each status and Open. The loading icon does not turn in Figma.

Related: Accordion, Stepper, Checklist, Selection card, Alert

## Empty state

Shown when a list, search or table has no content. Explains why and what the user can do now.

Use for
- No search results.
- No items created yet.

Do not use for
- Errors while loading: use Alert with Color=Error.

Properties
- Title / Supporting text: text
- Actions: slot. Put one or two Buttons here.

States and behaviour
- Static.

Text and content
- Title: what is going on. Text: why, and what the user can do.

Do
- Offer a way out: clear the search or create something new.

Don't
- Only "No data".

Related: Featured icon, Table, Button

## File upload

Drop zone with a real file input, with the files below it. Each file shows its progress and status, and has slots for a preview, your own actions and free content.

Use for
- Add documents or images to a form or project.

Do not use for
- One small file in a compact form: a normal button with a file input is enough.

Properties
- _File upload item: State: Uploading, Complete, Error, Processing, Warning, Unknown. Warning and Unknown show a status line.
- _File upload item: Show status, Status text: boolean, text
- File upload: State: Default, Hover, Drag over, Disabled
- File upload: Hint: text. Allowed types and maximum size.
- File upload: Files / Show files: slot, boolean. Native slot below the drop zone with File upload items in it. Off by default. Add, remove or reorder the items in the slot.
- _File upload item: State: Uploading, Processing, Complete, Error. Processing: a spinner with a text instead of the progress bar. Change the text with Processing text.
- _File upload item: Media / Show media, Show icon: slot, boolean. Native slot for a preview. Turn Show icon off when you use it.
- _File upload item: Actions / Show actions: slot, boolean. Native slot on the right for your own buttons.
- _File upload item: Content / Show content: slot, boolean. Native slot below the file for free content.

States and behaviour
- Clicking opens the file picker. Dragging shows the Drag over state.
- Each file gets its own item with progress.
- The drop zone passes every file on. Checking the type and the size is up to your page: show the reason in an item with status error.
- Pattern "artwork check" (see Examples): upload, check, a result with a list of checks, a warning with actions, a wrong file type and a check that timed out. The checks and their rules live in your page.

Text and content
- The hint names the file types and maximum size: "PDF, JPG or PNG (max. 10 MB)".
- The error message names the cause: "The file is larger than 10 MB."

Do
- Check the type and size before uploading.
- Give an error its own action in the actions slot, for example "Try again".
- Say it when a result is an estimate.

Don't
- Offer drag and drop only.
- A warning without a next step.

Accessibility
- Works fully without dragging: the action link opens the native file input.
- The remove button has a label with the file name.

Related: Progress, Featured icon

## Media tile

A file to choose from a set, with a preview, the file name, short facts and the result of a check. A Media tile group shows the files in a grid, with a Media tile upload at the end to add one. For example: choose a logo you uploaded before.

Use for
- Choose one or more files from files the user uploaded before: a logo, a photo, a document.
- Show the result of a check on each file: ready, a warning, checked by hand, or an error.

Do not use for
- Uploading files without choosing between them: use File upload.
- Choosing between options that are not files: use Selection card.

Properties
- Media tile: Status: None, Uploading, Checking, Approved, Warning, Unknown, Error
- Media tile: Selected: False, True
- Media tile: State: Default, Hover, Focus, Disabled. Hover, Focus and Disabled on Status None.
- File name / Meta / Status text: text. With Show meta and Show status.
- Show progress / Show remove: boolean
- Preview: slot. Put an image of the file here.
- Media tile upload: State: Default, Hover, Focus, Drag over, Disabled
- Media tile upload: Label / Hint: text
- Media tile group: Legend / Items: text, slot

States and behaviour
- A click anywhere on the tile chooses it. The remove button does not.
- Tiles in a row get the same height.

Text and content
- Status text: what it means for the user, like "Ready to print" or "Low resolution for this size". For unknown: say who checks it, like "Checked by hand before print".

Do
- Explain a warning below the group with an Alert, with a way to fix it and a way to continue.
- Keep the file name as uploaded, so people recognise it.

Don't
- Hide the remove button until hover: it must work on touch and with the keyboard.
- Choose a file that is still uploading or failed.

Accessibility
- A native radio or checkbox, named by the file name and described by the meta and the status text.
- The status always has a text, never only a color or an icon.
- A chosen tile shows a filled radio and a brand border, not only a color.

Only in code: Figma shows Checking; the icon does not turn in Figma.

Related: File upload, Selection card, Step list, Alert

## Text

Loose text in one of the MyUI text styles: headings, body text, captions, code and links. Pick the style by the look; in code, pick the element (h1, h2, p) by the structure of the page.

Use for
- Headings and text that are not part of another component: a page title, a section heading, an intro, a note under a form.
- A link on its own, like "Forgot your password?" (Link small) or "View the size chart" (Link paragraph).
- A link inside a sentence: not a component, but a text style plus a color (see Text and content).

Do not use for
- Titles inside a component that has its own title, like Card, Modal or Section header: use that title.
- Prices: use Price.
- An action that does something on the page (save, open a dialog): use Button or Button link, not a link.
- Changing text colors by hand on a dark area: set the frame to Dark instead.

Properties
- Style=Display: Display/Display. A hero or campaign title. At most one per page, only on marketing pages. Never in apps.
- Style=H1: Headings/H1. The title of the page. Exactly one per page.
- Style=H2: Headings/H2. The title of a main section of the page.
- Style=H3: Headings/H3. A part of a section, or the title of a large panel.
- Style=H4: Headings/H4. The title of a card, a panel or a group of fields.
- Style=H5: Headings/H5. A small group title in a dense area, like a filter group or a footer column.
- Style=Paragraph regular: Body/Paragraph/Regular. Body text. The default for running text.
- Style=Paragraph medium / semibold / bold: Body/Paragraph/…. Medium for a lead-in or a value; semibold for a label that must stand out; bold only for a few words.
- Style=Small regular: Body/Small/Regular. Secondary text: hints, short explanations, table cells, dense lists.
- Style=Small medium / semibold / bold: Body/Small/…. Medium for labels, semibold for small titles, bold rarely (counts).
- Style=Caption regular / medium / semibold: Body/Caption/…. The smallest text: a description, date, source or legal line. Secondary color. Never for text people must read to finish a task.
- Style=Link paragraph: Body/Link/Paragraph. A link on its own, at body size.
- Style=Link small: Body/Link/Small. A link on its own in small text: under a form, in a card footer.
- Style=Code: Body/Code/Regular. A short piece of code or a file name in text. Longer code: Code block.
- Text: text. The content. It stays when you switch Style.
- Color: fill variable. Change it with a base-tokens › color › foreground variable. Headings use heading, captions secondary, links link.

States and behaviour
- Text has no states.
- A link has no disabled state. Show plain text or a disabled button instead.
- Visited links have no own color.

Text and content
- A link in a sentence (Figma): 1. select the words, 2. choose the text style Body/Link/Paragraph (Body/Link/Small in small text), 3. choose the color base-tokens › color › foreground › link.
- Headings: short, in sentence case, no full stop.
- Description or helper text: Caption regular.

Do
- Pick one heading style per level on a page and stick to it.
- Use a link to go somewhere, a button to do something.
- On a dark area, set the frame to Dark; on a brand fill, use the color on-brand.

Don't
- Bold or a bigger style instead of a heading: screen readers miss the structure.
- Underline text that is not a link.
- Several Display or H1 texts on one page.

Accessibility
- Headings make the outline of the page: one h1, then h2, h3 in order, without skipping a level. The look can differ from the level: use as="h2" with variant="h4" for a small heading in a panel.
- Links are underlined, so they do not rely on color alone (WCAG 1.4.1). Link color is at least 4.5:1 on the page.
- Link text says where it goes, also out of context: "View the size chart", not "Click here".
- Use truncate only when the full text is also available.

Related: Section header, Page header, Button, Code block, Price

## Metric card

KPI tile for dashboards: label, value and the change since the last period. Optional icon, menu and a link at the bottom.

Use for
- Key numbers at the top of a dashboard or overview, usually 2 to 4 side by side.

Do not use for
- A trend with axes and exact values: use Chart. The sparkline only shows the shape.
- Long text or lists.

Properties
- Trend: Up, Down, Neutral. Color and arrow.
- Label / Value / Delta / Meta: text. via _Metric card
- Show icon / menu / delta / footer / sparkline: boolean. Footer and sparkline are off by default.

States and behaviour
- Put tiles in a grid with the class rb-metric-grid (auto-fill, at least 240 px).
- The sparkline fills the width. Its lowest and highest values touch the bottom and the top: it shows the shape, not the size.

Text and content
- Keep the label short, without the unit if the value already has it.
- Meta says what you compare with.

Do
- Use the same period in all tiles.

Don't
- A change without context.
- More than 4 tiles in a row.

Accessibility
- Numbers use tabular-nums, so they line up.
- The sparkline color has a contrast of at least 3:1 with the card.

Related: Featured icon, Page header, Button group

## Description list

Data as label and value, like personal details or contract details.

Use for
- "My details", contract details, a summary before you submit.

Do not use for
- Data to compare across many items: use Table.
- Input: use a form.

Properties
- Breakpoint: Desktop, Mobile. On mobile the value goes below the label. Bind to breakpoint/description-list (Apply variable) to follow the screen size.
- Title / Description: text
- Show header / description / action: boolean
- Items: slot. Put Description items here.
- _Description item: Label / Value / Show action / Show divider: . Turn the divider off on the last item.

States and behaviour
- Label is 200 px wide. Below 600 px the value goes below the label.

Text and content
- Empty field: show "Not filled in" instead of nothing.
- Show sensitive data only in part (•••• ••• 12).

Do
- Group in blocks of 3 to 7 rows with a clear title.

Don't
- A "Change" on every row and also in the header: pick one.

Related: Table, Page header, Card

## Chart

Numbers as a picture: a line, an area, bars, stacked columns, a stacked bar, a donut, a pie or progress toward a target. With a description, a legend and a source.

Use for
- A trend over time: Line. One total over time: Area.
- Comparing a few groups: Bar.
- Parts of a total per group, and the total itself: Stacked column.
- Parts of a whole: Stacked bar, Donut or Pie.
- How far you are toward one target: Progress.

Do not use for
- One number: use Metric card.
- Exact numbers that people look up or compare: use Table.
- More than 6 series: group the small ones as "Other".

Properties
- Type: Line, Area, Bar, Stacked column, Stacked bar, Donut, Pie, Progress. Each type has its own base.
- _Chart legend item: Series: 1, 2, 3, 4, 5, 6, Remainder. Use the series in order.
- Description, Source, legend labels: text. Change them in the instance.

States and behaviour
- The chart fills the width it gets. The height of the plot is fixed.
- The y-axis starts at 0 and ends at a round number above the highest value, or at max. For stacked columns: above the highest total.
- Series get the colors in order. A seventh series gets the remainder color.
- There is no hover and no tooltip: every number you need is in the legend, the description or the table.

Text and content
- Description: what and in which unit. "Orders per quarter, in thousands."
- Summary: the conclusion, not a list of numbers. "Online orders grew all year, with a dip in Q3."
- Legend labels of one or two words.

Do
- Start the y-axis at 0.
- Put the most important series first: it gets the brand color.

Don't
- Use red and green series to mean bad and good: the series colors have no meaning.
- A donut or pie with more than 5 parts.
- An area chart with more than one series.

Accessibility
- Progress is a meter with the value, the maximum and the percentage as text.
- Every series color has a contrast of at least 3:1 with the page, in every style and in Dark.
- Segments have a line between them, and every series has a label. Color is never the only way to tell series apart.

Related: Metric card, Table, Card, Progress

## Document list

List of documents like invoices, contracts and reports: icon, title as a link, type, size, date and a download button.

Use for
- Latest documents on an overview page (3 to 5, with "All documents").
- A separate documents page, with Pagination or "Load more" below it.

Do not use for
- Documents with many columns to sort: use Table.

Properties
- Breakpoint: Desktop, Mobile. Bind to breakpoint/document-list (Apply variable).
- Title / Show header / Show action: 
- Items: slot
- _Document item: Unread / State: False, True / Default, Hover
- _Document item: Title / Meta / Show icon / Show download: 

States and behaviour
- Paging is not part of the list: put Pagination or a "Load more" button below it.

Text and content
- Use the name of the document, without the file name or extension.

Do
- Newest at the top.

Don't
- Two links with the same name on one row.

Related: Pagination, Table, Description list

## List

A list of rows, in a card or plain. Each row has leading content, a title, an optional description, trailing content and an optional chevron. For settings, people, files and navigation on mobile.

Use for
- Navigation to sub pages, like a settings menu on mobile.
- People, teams or items with a status.
- Settings with a Toggle per row.
- Choosing one option from a short list on mobile.

Do not use for
- Data with several columns to compare or sort: use Table.
- Label and value pairs: use Description list.
- Documents with a download: use Document list.
- Navigation in a sidebar: use Nav item.

Properties
- List: Style: Card, Plain. Plain has no border, background or radius.
- List: Title / Show header / Show action: 
- List: Items: slot. Put List items here. Turn Show divider off on the last one.
- List item: State: Default, Hover, Focus, Selected, Disabled. Default only for a row that is not a link or button.
- List item: Title / Description / Show description: 
- List item: Leading / Trailing: slot. With Show leading and Show trailing.
- List item: Show chevron / Show divider: 

States and behaviour
- Hover and focus cover the whole row. Inside a card the focus ring is on the inside, so the card does not cut it off.
- When the trailing content does not fit next to the text (the text keeps at least half the row), it moves below the text, for example a Button group on a phone.

Text and content
- Title: a noun or short phrase, like "Notifications". Description: one short line that says what is behind it.

Do
- Keep rows of the same kind in one list.
- Use a link row for navigation and a control row for a setting that works straight away.

Don't
- A link or button inside a row that is a link or button itself. Use control, or a row without href and onClick.
- Long text in the trailing slot.

Accessibility
- A control gets its name from the row title and description.

Related: Settings section, Document list, Description list, Table, Nav item

## Activity feed

Timeline of events, like the progress of an application. With a marker (icon, avatar or dot), title, time and text.

Use for
- Status and progress of an application, change history.

Do not use for
- Steps that are still to come: use Stepper.

Properties
- Activity item: Marker: Icon, Avatar, Dot
- Title / Text / Time / Show text / Show connector: . Last item: turn Show connector off.
- Activity feed: Items: slot

Text and content
- Title in the past tense: "Application received".

Do
- Pick one direction (newest at the top or at the bottom) and keep it.

Related: Stepper, Status indicator

## Settings section

Block on a settings page: title and explanation on the left, settings on the right in a card. Each setting has a label, an explanation and a control.

Use for
- Settings and preferences pages.

Do not use for
- Forms that belong to a task: use a normal form.

Properties
- Breakpoint: Desktop, Mobile. Bind to breakpoint/settings-section.
- Title / Description / Show description / Show actions: 
- Rows: slot
- Setting row: Label / Description / Show description / Control: . Control is a slot.

States and behaviour
- Toggles save straight away: confirm that with a Toast. Fields that belong together: Save in actions.

Text and content
- Label says what it does, the explanation says what happens.

Do
- Group by topic: Notifications, Language, Security.

Don't
- Mix toggles and a Save button in one block.

Accessibility
- The label and explanation of the row become the name and description of the control.

Related: Toggle, Description list

## Checklist

Onboarding progress: title, progress bar and steps (done, current, open). The current step shows an explanation and an action.

Use for
- Complete your account, first steps in a portal.

Do not use for
- A process in a fixed order on one page: use Stepper.

Properties
- Checklist item: State: Done, Current, Open
- Title / Progress text: text
- Items: slot

Do
- Hide the checklist when everything is done.

Related: Stepper, Progress
