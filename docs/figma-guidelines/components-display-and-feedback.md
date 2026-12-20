# MyUI components: Badges, avatars, utilities, feedback and overlays

Rules per component. Component names are the names in the Assets panel.

## Badge

Small, non-interactive label for a status or category. The color carries meaning: Success, Warning, Error, Info, Brand or neutral Gray.

Use for
- Status in tables and lists ("Active", "Draft").
- Counts or categories next to a title.

Do not use for
- Clickable filters or values you can remove: use Tag.
- Long text or sentences.

Properties
- Size: sm, md, lg
- Color: Gray, Brand, Error, Warning, Success, Info
- Style: Subtle, Outline, Solid. Subtle is the default. Outline for dense lists and tables. Solid for labels on a photo, like on a Product card.
- Label / Dot / Icon leading / Icon trailing: via _Badge

States and behaviour
- Static. No hover or focus.

Text and content
- One or two words, sentence case.
- Use the same words for a status across the whole product.

Do
- Link each status to one fixed color.

Don't
- Use badges as buttons.
- Use red for something that is not an error or a risk.

Accessibility
- Color is never the only signal: the label says the status.

Related: Tag, Alert

## Tag

Interactive label for chosen filters or values. Optionally removable with a close button.

Use for
- Active filters above a list.
- Chosen values in a multi-select.

Do not use for
- Only showing a status: use Badge.

Properties
- Size: sm, md, lg
- State: Default, Hover, Focus
- Label / Dot / Closable: via _Tag

States and behaviour
- The close button removes the tag. Then move focus to a logical place (the next tag or the filter field).

Text and content
- Show the value, not the category: "Amsterdam", not "Location".

Do
- Offer "Clear all" when there are more than three tags.

Don't
- Tags without a close button when you can remove them.

Related: Badge, Checkbox

## Avatar

Picture of a person: photo, initials or an icon, with an optional online status.

Use for
- Next to names in lists, tables, headers and comments.

Do not use for
- As the only way to show a person, with no name nearby.

Properties
- Size: xs, sm, md, lg, xl, 2xl
- Type: Initials, Icon. Photo: put an image fill on the circle.
- Initials / Status: via _Avatar

States and behaviour
- If a photo does not load, the avatar shows initials.

Text and content
- Two initials at most.

Do
- Use the same size within one list.

Don't
- Show an important status with color only: also put it in text.

Related: Avatar group, Table

## Avatar group

Overlapping stack of avatars with a counter for the rest, to show who is involved in something.

Use for
- Team members of a project, people in a conversation.

Do not use for
- When the user needs to choose or compare people: use a list.

Properties
- Size: xs, sm, md
- Count: text. For example +5.
- Show more: boolean. Shows the counter.

States and behaviour
- Static.

Do
- Show 4 to 5 avatars at most.

Don't
- Mix sizes in one group.

Accessibility
- Give the group a label with the total ("6 team members"). The counter alone is not enough.

Related: Avatar

## Divider

Line that separates content, optionally with a label in the middle ("or").

Use for
- Between groups that spacing alone does not separate clearly enough.
- Between alternative options, with the label "or".

Do not use for
- When spacing already separates enough. Try space first.

Properties
- Type: Line, Label
- Label: text

States and behaviour
- Static.

Text and content
- Short, small label: "or".

Don't
- A divider under every row of a list.

## Featured icon

Decorative icon in a tinted circle. Gives Alerts, Modals and Empty states a visual anchor.

Use for
- At the top of a Modal or Empty state.
- In Alerts and Toasts as a status icon.

Do not use for
- As a button or as a separate informative icon.

Properties
- Size: sm, md, lg
- Color: Gray, Brand, Error, Warning, Success, Info
- Icon: instance swap. via _Featured icon

States and behaviour
- Static.

Do
- Match the color to the status of the content.

Don't
- A featured icon with no text next to it.

Related: Alert, Modal, Empty state

## Spinner

Spinning indicator for loading when you do not know how long it takes.

Use for
- Content that loads inside an area or card.
- In Button with State=Loading (already built in).

Do not use for
- When the progress is known: use Progress.
- Whole pages: think about skeleton views.

Properties
- Size: sm, md, lg

States and behaviour
- Spins all the time. Respects prefers-reduced-motion.

Text and content
- The label says what is loading: "Loading projects".

Do
- Show the spinner only after about 300 ms, so fast actions do not flicker.

Don't
- Several spinners on one screen at the same time.

Only in code: Figma shows one frame of the spinner.

Related: Progress, Button

## Tooltip

Short explanation that shows on hover and keyboard focus. Never for essential or interactive content.

Use for
- Label for a Button icon.
- Short explanation of an abbreviation or icon.

Do not use for
- Information the user needs to continue: put it on the page.
- Links or buttons in the tooltip.

Properties
- Text: text
- Arrow: None, Top, Bottom, Left, Right
- Supporting text: False, True

States and behaviour
- Opens in the top layer, so a Modal or a table cannot clip it. It moves to the other side when there is no room.

Text and content
- One sentence at most.

Do
- Add a tooltip to every Button icon.

Don't
- A tooltip on disabled elements: they do not get focus.

Only in code: Figma shows the visible tooltip.

Related: Button icon

## Progress

Bar that shows progress when the total is known, with an optional percentage to the right or below the bar.

Use for
- Uploads, steps in a process, how complete a profile is.

Do not use for
- Unknown duration: use Spinner.

Properties
- Value: text. For example 40%. Change the width of the Indicator layer to match.
- Label: None, Right, Bottom. Position of the value.

States and behaviour
- The indicator grows with value.

Text and content
- Show the percentage when the user is waiting for it.

Don't
- A bar that goes backwards.

Only in code: Figma shows the states, not the movement.

Related: Spinner, File upload

## Alert

Message on the page, linked to the content around it. Stays until the situation changes or the user closes it.

Use for
- Error summary above a form.
- Warning or explanation for a section.

Do not use for
- Short confirmation after an action: use Toast.
- Critical choices: use Modal.

Properties
- Color: Gray, Brand, Error, Warning, Success, Info
- Title / Supporting text / Show actions / Closable: via _Notification. Shared with Toast.

Text and content
- Title: what is going on. Text: what the user can do now.

Do
- Put an error summary at the top and link to the fields.

Don't
- Several alerts of the same color under each other.
- An alert you must close before you can continue.

Accessibility
- The close button has a label ("Close").

Related: Toast, Modal, Featured icon

## Toast

Short-lived message after a user action, at the bottom right of the screen. Shares its base with Alert.

Use for
- Confirmation: "Project saved".
- Error in a background action, with a way to fix it.

Do not use for
- Information the user needs later: use Alert.

Properties
- Color: Gray, Brand, Error, Warning, Success, Info
- Base properties: via _Notification

States and behaviour
- Disappears by itself after a few seconds, except for errors or when it has an action.
- Pause the timer on hover and focus.

Text and content
- Short and in the past tense: "File uploaded".

Do
- Three toasts at the same time at most, newest at the bottom.

Don't
- Toasts for errors the user must fix in a form.

Accessibility
- While a Modal, Slideout or Command menu is open, the region moves into that dialog, so toasts stay visible and are read.
- Give people enough time to read (WCAG 2.2.1).

Related: Alert

## Dropdown menu

Floating menu with actions, opened from a Button or Button icon. The items sit in a native Figma slot, so you fill them per use.

Use for
- Secondary actions that do not all need to be visible ("More options").
- Actions per table row.

Do not use for
- Choosing a value for a form: use Select.
- Navigation between pages: use links or Nav item.

Properties
- Items: slot. Put Menu item instances here.
- Menu item: Type: Default, Destructive
- Menu item: State: Default, Hover, Focus, Disabled
- Menu item: Label / Icon leading / Leading icon / Show shortcut / Shortcut: via _Menu item

Text and content
- Labels start with a verb. Destructive actions go at the bottom, after a divider.

Do
- Group related actions with a separator.

Don't
- More than about 8 items.
- Nested submenus.

Related: Button icon, Select

## Modal

Dialog for a focused task or a confirmation. Blocks the rest of the page until the user makes a choice. The content sits in a native Figma slot.

Use for
- Confirm an action you cannot undo.
- A short task without leaving the context.

Do not use for
- Long forms or a lot of content: use a separate page.
- Messages without a choice: use Alert or Toast.

Properties
- Size: sm, md, lg
- Type: Default, Destructive. Destructive uses a red featured icon and Button destructive.
- Title / Supporting text / Featured icon: via _Modal
- Content: slot. Leave it empty if there is no extra content.

States and behaviour
- The page behind does not scroll while the modal is open.

Text and content
- Title as a question when you confirm: "Delete project?".
- Buttons name the result: "Delete" and "Cancel", not "Yes" and "No".

Do
- Primary on the right, Secondary on the left in the footer.

Don't
- Open a modal from a modal.
- Show important content only in a modal.

Accessibility
- After closing, focus goes back to the element that opened the modal.

Related: Button destructive, Featured icon, Alert

## Skeleton

Gray shapes with a soft shine where content will appear. Shows the layout early, so the page does not jump.

Use for
- Lists, cards and tables that take longer than about half a second to load.

Do not use for
- Short actions inside a button: use Loading on Button.
- Unknown layout: use Spinner.

Properties
- Type: Text, Circle, Rectangle. Change the width and height for each use.

States and behaviour
- The shine moves from left to right. With "reduce motion" it stands still.

Do
- Follow the real layout as closely as you can.

Don't
- Show skeletons for more than a few seconds without an explanation.

Only in code: Figma shows the shape without the shine.

Related: Spinner, Progress

## Kbd

Small label for a key or shortcut, like ⌘K or Esc. Used in Search input and Command menu.

Use for
- Show shortcuts in search fields, menus and help text.

Do not use for
- As a button: Kbd is only a hint.

Properties
- Label: text

States and behaviour
- Static.

Text and content
- Use ⌘ on Mac and Ctrl on Windows if you know the platform.

Don't
- Show shortcuts that do not work.

Related: Search input, Command menu

## Close button

The X button that closes or removes something. One building block for Tag, Alert, Toast, Modal and Slideout, so the size, hover and hit area are the same everywhere.

Use for
- Inside MyUI components: you get it through Tag, Alert, Toast, Modal and Slideout.

Do not use for
- As a general icon button in your own layout: use Button icon.

Properties
- Size: xs, sm, md. xs: Tag. sm: Alert and Toast. md: Modal and Slideout.
- State: Default, Hover, Focus. Focus: the standard focus ring around the hover shape.

States and behaviour
- The hover surface and hit area sit outside the icon (negative margin), so in the layout the button takes up only the icon size.
- Focus: the standard focus ring.

Text and content
- Name what it closes when that is not clear: "Remove Design" on a Tag, "Close" in a dialog.

Do
- Use the size of the component it sits in.

Don't
- An X without an accessible name.

Accessibility
- The hit area is at least 24 by 24 px (WCAG 2.5.8).

Related: Tag, Alert, Toast, Modal, Slideout, Button icon

## Slideout

Panel that slides in from the side for side tasks: filters, details, mobile navigation. Content is a native Figma slot.

Use for
- Filters or details next to a list that must stay visible.
- Mobile navigation.

Do not use for
- Short confirmations: use Modal.
- Main tasks: give them their own page.

Properties
- Size: sm (360), md (480), lg (640)
- Title / Supporting text / Show footer: via _Slideout
- Content: slot

States and behaviour
- The page behind does not scroll while it is open.

Text and content
- The title names the task: "Filters", "Project details".

Do
- Primary action on the right in the footer.

Don't
- Open a Slideout from a Slideout or a Modal.

Accessibility
- After closing, focus goes back to the button that opened it.

Only in code: Figma shows the open panel.

Related: Modal, Header

## Command menu

Search across pages and actions with the keyboard, opened with ⌘K or Ctrl+K. Results is a native Figma slot with Command items.

Use for
- Apps with many pages or actions, for experienced users.

Do not use for
- As the only way to find something: always add visible navigation too.

Properties
- Query: text
- Results: slot
- Command item: State: Default, Active, Disabled. Active = highlighted with the arrow keys.
- Command item: Icon / Label / Show shortcut: via _Command item

States and behaviour
- Typing filters by label and keywords.

Text and content
- Labels as a verb for actions ("New project"), as a name for pages.

Do
- Add keywords for words with the same meaning.

Don't
- Destructive actions without a confirmation.

Related: Search input, Kbd, Dropdown menu

## Banner

Message across the full width of the page, above the content: maintenance, missing details, a new feature.

Use for
- Something that applies to the whole page or the whole portal.

Do not use for
- Messages for a form or a block: use Alert.
- Confirmation after an action: use Toast.

Properties
- Color: Brand, Gray, Info, Warning, Error, Success
- Breakpoint: Desktop, Mobile. Bind to breakpoint/banner (Apply variable).
- Title / Text: text
- Show title / Show action / Closable: boolean

States and behaviour
- Stays until the user closes it or the problem is solved.
- On mobile the action goes below the text.

Text and content
- The title says what is going on, the text says what to do.

Do
- At most one banner at a time.

Don't
- A banner for marketing: use a Card.

Accessibility
- Color is not the only signal: icon and text too.
- Close button with a clear name, like "Close message".

Related: Alert, Toast

## Status indicator

Status of an item with a colored dot and text. Calmer than a Badge, for tables and lists.

Use for
- Status in a table column, list or header: Active, In progress, Rejected.

Do not use for
- Counts or labels: use Badge.
- Messages: use Alert or Banner.

Properties
- Color: Gray, Success, Warning, Error, Info. No Brand: a brand color can look like success or error.
- Label: text

Text and content
- One to three words, from the user's point of view: "Waiting for you" instead of "Action required".

Do
- Use one fixed list of statuses with fixed colors per product.

Don't
- A brand color for a status. It can look like success or error (Forest is green, for example). Use Info for "in progress".

Related: Badge, Table

## Notifications

Notifications in the header: a bell with the number of unread items, a panel with notifications, "Mark all as read" and a link to all notifications.

Use for
- Portals with events the user must see: new documents, decisions.

Do not use for
- Confirmation of an action: use Toast.

Properties
- Notification button: Count: Some, None
- Notification panel: State: Filled, Empty
- _Notification item: Unread / State: True, False / Default, Hover

States and behaviour
- Clicking a notification opens the subject and marks it as read.

Text and content
- Title = who or what. Text = what happened.

Don't
- Mark notifications as read automatically when the panel opens.

Related: Header, Toast, Popover

## Popover

Panel next to a button with an explanation or a small form. Closes with the close button, Escape, Tab out of the panel or a click outside.

Use for
- Explain a term (question mark icon).
- Small input without leaving the page.

Do not use for
- Actions only: use Dropdown menu.
- One sentence on hover: use Tooltip.
- Important choices: use Modal.

Properties
- Arrow: None, Top, Bottom, Left, Right. Side of the arrow. Top: the popover sits below the button.
- Title / Text: text
- Show title / Closable / Show text / Show content / Show actions: boolean

Accessibility
- Non-modal dialog with the title as its name.

Related: Tooltip, Dropdown menu, Modal

## Code block

Code of one or more lines with a label and a copy button.

Use for
- Install commands and short code examples in docs or on a marketing page.

Do not use for
- One value people copy in a form: use Copy input.

Properties
- Show label: True, False. False puts the copy button in the top right corner of the code.
- Show copy: boolean
- Label: text

States and behaviour
- The code does not wrap; a long line scrolls sideways.
- After copying the button shows a check for 2 seconds.

Text and content
- Label says what the code does: "Install".

Do
- Short examples that people can paste as they are.

Don't
- Code with secrets, such as keys or passwords.

Accessibility
- Without a label, give the code area a name with labels.region, and with several code blocks on one page a copy label per block (labels.copy).

Related: Copy input

## Skip link

The first link on every page. Hidden until it gets keyboard focus; then it shows in the top left corner and jumps to the main content.

Use for
- On every page with a header or navigation before the main content.

Properties
- Label: text. Shows the focused look.

Text and content
- "Skip to main content" or the same in your language.

Do
- Test it: press Tab on a fresh page.

Don't
- Hide it with display: none: then keyboard users cannot reach it.

Accessibility
- Put it first in the page, before the header.

Only in code: Figma shows the visible link.

Related: Header
