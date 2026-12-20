# MyUI components: Buttons, form inputs and selection controls

Rules per component. Component names are the names in the Assets panel.

## Button

Starts an action: send a form, confirm a choice or go to the next step.

Use for
- For actions that do something on the current page or in the system.
- Choose Hierarchy by importance, and Size by space and density.

Do not use for
- Going to another page: use a link.
- Actions you cannot undo, like delete: use Button destructive.
- On/off settings that stay on: use Toggle.

Properties
- Hierarchy: Primary, Accent, Secondary, Tertiary, Link. Visual weight. Accent is for the action that sells (Add to cart, Buy now): bright yellow with dark text by default, set per brand with the accent color. A brand with a dark accent can set the exact button color and the text color (--brand-color-accent-solid-*). Use it once per screen.
- Size: sm, md, lg. Footprint. md is the default.
- State: Default, Hover, Pressed, Focus, Disabled, Loading. Interaction state. Pressed is one step darker than Hover.
- Label: text. Via _Button.
- Icon leading / Icon trailing: boolean. Shows the icon.
- Leading icon / Trailing icon: instance swap. Pick a Lucide icon. The color follows the label.

States and behaviour
- Hover: the color moves one step. Link gets an underline.
- Disabled: lower contrast colors, no hover, cursor not-allowed.
- Loading: the spinner replaces the leading icon and the label stays. You cannot click the button for a moment, but it keeps focus.

Text and content
- Start with a verb: "Save", "Create project".
- Three words at most. Sentence case, no full stop.
- Be specific: "Send application" instead of "OK".

Do
- One Primary per view or per dialog. Supporting actions get Secondary or Tertiary.
- Use Loading for actions with a noticeable delay, like a network request.
- Put a visible explanation near a disabled button.

Don't
- Several Primary buttons next to each other.
- Use Size to show importance. That is what Hierarchy is for.
- Vague labels like "Click here" or "OK".

Accessibility
- Contrast of label and background meets WCAG 1.4.3 in Light and Dark.

Only in code: Figma shows each state and Loading; the icon does not turn in Figma.

Related: Button destructive, Button icon, Button group, Toggle

## Button destructive

Red variant of Button for actions that delete data or that you cannot undo.

Use for
- Delete, withdraw, cancel a subscription or other actions you cannot undo.
- The confirm button in a Modal with Type=Destructive.

Do not use for
- Cancel or close: that is not destructive. Use Secondary.
- Warnings without an action: use Alert with Color=Warning.

Properties
- Hierarchy: Primary, Secondary, Tertiary, Link. Primary to confirm, Tertiary or Link for a less prominent delete action.
- Size: sm, md, lg
- State: Default, Hover, Pressed, Focus, Disabled, Loading
- Label, icons: via _Button. Same as Button.

States and behaviour
- Same as Button.
- Add a confirm step (Modal) when you cannot undo the action.

Text and content
- Say what will be gone: "Delete 3 files" instead of "Delete".
- No "Are you sure?" on the button itself. That question belongs in the Modal title.

Do
- Put the destructive button on the right in the Modal footer, with "Cancel" (Secondary) next to it.
- Use Tertiary destructive for a delete action in a list or table row.

Don't
- Use destructive to get attention.
- Run a destructive Primary straight away without a confirm step.

Accessibility
- Color is not the only signal: the label names the action ("Delete project").

Related: Button, Modal, Menu item (Type=Destructive)

## Button icon

Square button with only an icon, for compact actions like close, edit or more options. Has no Link hierarchy.

Use for
- In toolbars, table rows and headers where space is tight.
- For actions with a well-known icon: close, search, menu, edit.

Do not use for
- Actions where the icon is not clear. Use Button with a label instead.
- The main action of a page.

Properties
- Hierarchy: Primary, Secondary, Tertiary. Secondary by default in code.
- Size: sm, md, lg
- State: Default, Hover, Pressed, Focus, Disabled, Loading
- Icon: instance swap. Via _Button icon.

States and behaviour
- Same as Button. When Loading, the spinner replaces the icon.

Text and content
- aria-label describes the action: "Close", "Edit project", not "Cross".

Do
- Combine with a Tooltip with the same text as the aria-label.
- Use Tertiary in rows that repeat a lot, so the page stays calm.

Don't
- An icon button without an aria-label.
- Two icon buttons with the same icon but a different meaning on one screen.

Accessibility
- Show the same label in a Tooltip for mouse users.
- Target size at least 24×24 px (WCAG 2.5.8). Size=sm meets this; smaller does not.

Related: Button, Tooltip, Dropdown menu

## Button group

Row of joined buttons where one is active, like a period choice (Day, Week, Month). Also called a segmented control or toggle button group. Built from Button group items.

Use for
- Switch between 2 to 5 views or filters of the same content.
- When the choice works straight away, without saving.

Do not use for
- Separate actions next to each other: use separate Buttons with space between them.
- Navigation between sections with their own content: use Tabs.
- More than 5 options: use Select.

Properties
- Item: Position: First, Middle, Last. Sets which corners are rounded.
- Item: State: Default, Hover, Focus, Current, Disabled. Current marks the active option with a 2 px ring in the brand color, on every side.
- Item: Label, Icon leading, Leading icon: via _Button group item

Text and content
- Short labels of the same kind: "Day", "Week", "Month".

Do
- Keep the order logical (small to large, in time order).

Don't
- Mix items with different kinds of actions.
- A Button group without an active default value.

Accessibility
- The active item does not rely on a light background alone: its ring has at least 3:1 contrast with the page and with its own background (WCAG 1.4.11), checked by npm run check:contrast.

Related: Tabs, Button, Radio

## Input

Single-line text field with a label, hint and error message. Label, hint and error are part of the component, so they are always linked correctly.

Use for
- Short free input: name, email address, amount, search term.

Do not use for
- Long text: use Textarea.
- A choice from a fixed list: use Select or Radio.

Properties
- Size: sm, md, lg
- State: Placeholder, Filled, Hover, Focus, Error, Error empty, Error focus, Disabled, Success, Read-only. Error: invalid input, the value stays dark. Error empty: a required field left empty, the placeholder stays. Success: after a check the user cannot see. Read-only: no border or fill, the padding stays.
- Orientation (on _Input (base)): Vertical, Horizontal. Horizontal puts the label to the left, 200px wide. Select the nested base in the instance to change it.
- Success text: text. Visible with Success.
- Label / Show label: text / boolean. Only hide the label visually, never in code.
- Hint text / Show hint: text / boolean
- Error text: text. Visible with Error.
- Icon leading / Leading icon / Help icon: boolean / swap / boolean
- Show prefix / Prefix: boolean / text. Fixed text before the value, for example "€".
- Show suffix / Suffix: boolean / text. Fixed text after the value, for example "per month".

States and behaviour
- Focus: a blue border plus a focus ring. When a button in the field (clear, help, calendar) has focus, only that button gets the ring.
- Error: red border and error message. Stays until the input is correct.
- Disabled: you cannot edit it, lower contrast colors.
- Success: green border, check icon and message. Focus shows the normal focus ring.
- Read-only: you can select and copy the value, not change it. It can still get focus.
- Horizontal: the label sits on the same text line as the value. When the form is narrower than 600px, the label goes on top. Figma does not show this.

Text and content
- Label: a short noun ("Email address").
- Error message: say what is wrong and how to fix it. "Enter a valid email address, for example name@example.com."
- Only use a placeholder as an example of the format.

Do
- Validate when the user leaves the field or submits, not on every key press.
- Mark optional fields if most fields are required (or the other way round).
- Use success only after a check the user cannot see: a discount code, a VAT number, an address lookup.
- For a whole block of read-only data (an account overview), use Description list.

Don't
- A placeholder as the only label.
- Error messages without a solution ("Invalid input").
- A success message on every valid field.
- Disabled for data the user may read and copy: use readOnly.

Accessibility
- A placeholder is not a label and disappears when you type.
- Use autocomplete for personal data (WCAG 1.3.5).

Related: Select, Textarea, Field (React)

## Select

Choose one option from a list.

Use for
- One choice from 6 or more options.
- When space is tight and the options are known (country, month).

Do not use for
- 2 to 5 options: use Radio, so you see everything at once.
- Several choices: use Checkboxes.
- Actions: use Dropdown menu.

Properties
- Size: sm, md, lg
- State: Placeholder, Filled, Hover, Focus, Error, Disabled, Success. Success: green border and message, no icon (like Error).
- Orientation (on _Select (base)): Vertical, Horizontal. Horizontal puts the label to the left.
- Label, hint, error: via _Select. Same as Input.
- Icon leading / Leading icon: boolean / instance swap. Off by default. Turn it on and swap to an Icon or a Flag/XX for a country choice.

States and behaviour
- Opens the browser's own list. The placeholder has a lighter color until there is a value.

Text and content
- Placeholder as an instruction: "Choose a country".
- Sort options in a logical way: alphabetical, or the most chosen at the top.

Do
- Choose a sensible default value if there is one.
- success and orientation work like in Input.
- No read-only: show the value as a read-only Input.

Don't
- A Select with two options like Yes/No.

Accessibility
- Label, hint, error and success are linked like in Input.

Related: Input, Radio, Dropdown menu

## Textarea

Multi-line text field for explanations and messages. 128 px high by default, and you can make it taller.

Use for
- Free text longer than one sentence.

Do not use for
- Short values: use Input.

Properties
- State: Placeholder, Filled, Focus, Error, Disabled, Success, Read-only. One size.
- Label, hint, error, success: via _Textarea
- Orientation (on _Textarea (base)): Vertical, Horizontal

States and behaviour
- The user can make the field taller.

Text and content
- Hint with what to expect: "500 characters at most."

Do
- Match the default height to the expected length.

Don't
- Let users resize it sideways: that breaks the layout.

Accessibility
- Linked like Input. Mention a character limit in the hint, not only in maxLength.

Related: Input

## Slider

Choose a number in a range by dragging. Useful when exploring matters more than the exact value.

Use for
- Explore amounts or percentages, like a monthly amount in a calculator.

Do not use for
- Exact input: use Input with type="number", or combine both.

Properties
- Type: Single, Range
- State: Default, Focus, Pressed, Disabled. Pressed: the handle grows from 24 to 32 px.
- Position: Start, Middle, End. Where the handle sits: 20, 50 or 80%.
- Value: text. The value below the handle.

States and behaviour
- Pressed: while the user holds the handle (mouse or touch), it grows from 24 to 32 px. Letting go makes it small again.

Text and content
- Show the unit in the value ("€650 per month").

Do
- Always show the current value.

Don't
- A slider without a label or without a visible value.

Only in code: Figma shows the states, not the movement.

Related: Input, Progress

## Checkbox

Separate on/off choice, or several choices from a list. Indeterminate shows that only some of the items below it are chosen.

Use for
- Agree to terms, pick several filters, select rows in a table.

Do not use for
- One choice from a group: use Radio.
- A setting that works straight away: use Toggle.

Properties
- Size: sm, md
- Checked: False, True, Indeterminate
- State: Default, Hover, Focus, Disabled
- Show text / Label / Show hint / Hint text: via _Checkbox

States and behaviour
- Pattern "nested checkboxes" (see Examples): a parent with children below it, indented. The parent is checked when all children are, indeterminate when some are, and unchecked when none are. A click on the parent checks or clears all children. Your page keeps this state; Checkbox only shows it. Figma: copy the frame Nested checkboxes from the example.

Text and content
- Label as a statement: "Send me updates by email."

Do
- Put options below each other, not next to each other.

Don't
- A checkbox that runs an action straight away.
- Negative labels ("Do not receive emails").

Related: Radio, Toggle, Table

## Radio

One choice from a small set (2 to 6) of options that are all visible. Always in a group.

Use for
- Options that exclude each other and that the user must compare.

Do not use for
- More than 6 options: use Select.
- Several choices: use Checkbox.

Properties
- Size: sm, md
- Checked: False, True
- State: Default, Hover, Focus, Disabled
- Label / hint: via _Radio

Text and content
- Short labels of the same kind. Use the hint for what happens ("Pay a fixed amount every month.").

Do
- Select a safe default option if there is one.

Don't
- A single radio without a group.

Related: Checkbox, Select, Button group

## Toggle

Switch for a setting that works straight away, without saving.

Use for
- Settings: notifications on, dark mode on.

Do not use for
- Choices in a form you still have to submit: use Checkbox.

Properties
- Size: sm, md
- Pressed: False, True
- State: Default, Hover, Focus, Disabled
- Label / hint: via _Toggle

States and behaviour
- Switches straight away. Show the result without an extra confirmation.

Text and content
- The label names the setting, not the action: "Notifications", not "Turn on notifications".

Do
- In settings lists, put the label on the left and the toggle on the right, or the other way round, but always the same.

Don't
- A toggle that only works after "Save".

Accessibility
- Status is not only color: the knob moves too.

Only in code: Figma shows the states, not the movement.

Related: Checkbox, Button group

## Search input

Search field with an icon, a clear button and an optional shortcut hint. The label is visually hidden by default, but always there for screen readers.

Use for
- Search in a list, a table or the whole app.
- Filter while the user types.

Do not use for
- Normal text input in a form: use Input.
- Moving between pages and actions: use Command menu.

Properties
- Size: sm, md, lg
- State: Placeholder, Filled, Focus, Disabled. Filled shows the clear button and hides the shortcut.
- Value: text. Via _Search input.
- Show clear / Show shortcut: boolean

States and behaviour
- The clear button moves focus back into the field.
- The clear button is a field action of 24 px, like the other buttons in a field.

Text and content
- The placeholder says what you search in: "Search projects".

Do
- Show results straight away, or after Enter, but always the same way.

Don't
- A search field without a label, even if the icon seems clear.

Related: Input, Command menu, Kbd

## Date picker

Date field (in the order of the locale, mm/dd/yyyy by default) with a calendar as an extra. The calendar works like MUI DateCalendar: click "November 2026 ▾" to pick a year (and month if you want), arrows on the right for the previous and next month. Built from Calendar, Calendar day and Calendar cell.

Use for
- Dates in the near future or the recent past: appointments, start dates.
- Date of birth: with views year, month, day and openTo year the user jumps to the right year quickly.

Do not use for
- Date ranges: use Date range picker.
- When typing is enough and the calendar adds nothing (for example a known fixed date).

Properties
- Date picker: State: Closed, Open, Error, Disabled. Error: the built-in message replaces the hint. Disabled: the field and the calendar button cannot be used.
- Calendar: View: Day, Month, Year. Arrows only show in Day.
- Calendar: Month: text. For example "November 2026".
- _Calendar day: State: Default, Hover, Focus, Selected, Today, Disabled, Outside, Empty. Empty = place of a day outside the month (default). Outside only with showDaysOutsideCurrentMonth.
- _Calendar cell: State: Default, Hover, Focus, Selected, Current, Disabled. Month or year. Current = this month or year (ring).

States and behaviour
- The format shows after the hint ("Format: MM/DD/YYYY"), so it stays visible while you type.
- View switch: click "month year ▾" to go to the list of years. Choosing a year goes to the next view (Month or Day). The list scrolls to the chosen year.
- The calendar keeps the same height in every view, so the popover does not jump.

Text and content
- The format is in the hint by default (MM/DD/YYYY). The placeholder shows it too, but disappears while typing.
- Error message that says how to fix it: "Enter a date as MM/DD/YYYY."

Do
- Always allow typing, also when the calendar is there.
- Use views year, month, day for dates far away.

Don't
- The calendar as the only way to enter a date.
- Show days outside the month without fixedWeekNumber: the height then jumps per month.

Only in code: Figma shows the states, not the movement.

Related: Input, Date range picker, Combobox

## Selection card

Large clickable option with a title and an explanation. The whole card is the label of a native radio or checkbox.

Use for
- Choices that need an explanation, like a payment method or a plan.
- 2 to 4 options the user must compare.

Do not use for
- Short options without an explanation: use Radio or Checkbox.
- More than 5 options: it takes too much space.

Properties
- Type: Radio, Checkbox
- Checked: False, True
- State: Default, Hover, Focus, Disabled
- Title / Description / Show icon: via _Selection card
- Aside / Show aside: via _Selection card. Price or logo on the right, for example for delivery options.
- Badge / Show badge: slot, via _Selection card. Native slot next to the title with a Badge in it. Off by default.
- Meta / Show meta: text, via _Selection card. Line below the explanation. Stays readable in Disabled. Off by default.
- Content / Show content: slot, via _Selection card. Native slot below the option: put an Alert, fields or links in it. Off by default.

States and behaviour
- Clicking anywhere on the card selects it. Chosen: brand background and a thicker border.
- With content (children) the top part is the clickable option and the content below it is free: a click there does not change the choice.
- Pattern "decoration method" (see Examples): a recommended option, an option that is not ideal with a warning and actions after you choose it, an option that is off with the reason, and a loading state with Skeleton. The rules live in your page, not in Selection card.

Text and content
- Title: the choice in one to three words. Explanation: what happens when you choose it.

Do
- Keep the explanations about the same length, so the cards have the same height.

Don't
- Links or buttons in the title, explanation, badge or meta: they sit inside the label and catch the click. Put them in the content slot.
- A disabled card without a reason.

Accessibility
- Always put the group in SelectionCardGroup (fieldset + legend).
- Focus ring around the whole card.

Related: Radio, Checkbox, Featured icon

## Combobox

Select with search and a visual per option (flag, avatar or icon). Typing filters the list, arrows and Enter choose. Country select is the Combobox with flags and all countries as a ready-made preset.

Use for
- Long lists the user wants to search in, like countries or organisations.
- Options that need a visual to recognise them faster.
- Country choice: use CountrySelect (country of residence, nationality, country of an address).

Do not use for
- Short lists without a visual: use Select (native), it works better on mobile. A Select can also show a flag for the chosen country.
- Free input that is not in the list: this component only accepts options from the list.
- Choosing a language with flags only: a flag is a country, not a language. Always add the language name.

Properties
- Combobox: State: Closed, Open. The example in Figma is a Country select.
- _Combobox option: State: Default, Active, Disabled. Active = highlighted with keyboard or mouse.
- _Combobox option: Label / Leading / Show leading / Selected: text / instance swap / boolean / boolean. Leading swaps to a Flag/XX, Avatar or Icon. Flags are preferred values in the swap.
- Flag/XX (Icons page, section Flags): one component per country. 40 flags: EU27, GB, US, CA, AU, CH, NO, IS, TR, MA, SR, CW, AW and EU. More than 250 in code.

States and behaviour
- Typing filters by label and keywords, without accents (belgie finds België). Country select also searches by English name and ISO code.
- If you close without a choice, the previous value comes back in the field.

Text and content
- Placeholder as an action: "Choose a country".
- Short group headings: "Popular", "All countries".
- Country names come from Intl. Do not write your own names.

Do
- Put the most chosen options at the top in their own group.
- Add keywords for other names or codes.
- Import flags from @rbbds/ui/flags, so they only load where you need them.

Don't
- A visual as the only difference between options.
- Use it for 3 to 5 options: choose Radio or Select instead.

Accessibility
- Flags have a 1 px border, so light flags stay visible on white.

Only in code: Figma shows the states, not the movement.

Related: Select, Multi-select, Command menu

## Multi-select

Choose more than one option from a list with search. Chosen options show as tags in the field, each with a remove button. The list stays open after a choice, so you can pick several in a row.

Use for
- Several answers from a long list, like skills, topics or countries.
- When people need to see at a glance what they chose.

Do not use for
- One answer: use Combobox or Select.
- A short list of 2 to 6 options: use a Checkbox group, so all options are visible at once.
- Filters on a results page: use Filter group.
- Free input that is not in the list: this component only accepts options from the list.

Properties
- State: Placeholder, Filled, Focus, Open, Error, Disabled, Success. Same field look as Input md.
- Orientation (on _Multi-select (base)): Vertical, Horizontal. Horizontal puts the label to the left.
- Show tag 1 / 2 / 3: boolean. The tags are exposed instances: change their text in the instance.
- Search text / Show search text: text / boolean. The placeholder, or what you type.
- Label, Hint text, Show hint, Error text, Required: text / boolean. Same as Input.

States and behaviour
- Typing filters by label and keywords, without accents. After a choice the search text is cleared.
- Backspace in an empty search field removes the last tag. The remove button on a tag removes that one.
- All tags stay visible: the field grows to more lines. There is no limit with "+3".
- Disabled: the tags stay visible, without remove buttons.

Text and content
- Placeholder as an action: "Choose skills".
- Short option labels: they also become the tags.

Do
- Say in the hint how many people can choose, if there is a limit.
- Add keywords for other names or abbreviations.
- success and orientation work like in Input.

Don't
- Use it for a yes or no question.
- Very long labels: a tag can take the whole width.

Accessibility
- The remove button on a tag has a name with the option, for example "Remove Design systems".
- required checks the chosen options, not the typed text.

Related: Combobox, Tag, Checkbox

## Range slider

Slider with two handles for a range, like a price from-to. In Figma this is Slider Type=Range.

Use for
- Price range, range of sizes or dates.

Do not use for
- Exact values: also offer two input fields.

Properties
- Slider: Type: Single, Range
- State: Default, Focus, Disabled, Pressed
- Position: Start, Middle, End. Where the handles sit: 10 to 50, 30 to 70 or 50 to 90%.
- Min value / Max value: text. The values below the handles.

States and behaviour
- The handles cannot pass each other.

Related: Slider, Filter group

## Date range picker

Pick a period: presets on the left, two months side by side, confirm with Apply. On mobile one month, with the presets as a row on top.

Use for
- Filter by period in dashboards, reports and overviews.

Do not use for
- One date: use Date picker.
- Date of birth or another known date: use Date picker with openTo year, or Input.

Properties
- State: Closed, Open
- Summary: text
- Show presets / Show footer: boolean
- _Calendar day: State: + Range start, Range end, In range. New for this component.

States and behaviour
- While you pick, you see the range on hover or focus.

Text and content
- Summary with the number of days: "Nov 23 – Dec 4, 2026 · 12 days".

Do
- Choose presets that fit the data.

Don't
- Filter straight away on the first click: wait for Apply.

Related: Date picker, Button group

## Verification code

One-time code (2FA, email check) shown as boxes.

Use for
- Sign in with a code, confirm an email address or phone number.

Do not use for
- Other numbers (postcode, card number): use Input.

Properties
- State: Empty, Typing, Filled, Error, Disabled
- Label / Hint / Show resend: 

States and behaviour
- Anything that is not a digit is ignored. Pasting the whole code works.

Text and content
- Say where the code was sent and how long it is valid.

Don't
- Six separate inputs: that breaks pasting and screen readers.

Related: Input

## Password input

Password field with show/hide. For a new password also a strength meter and rules that tick off as you type.

Use for
- Sign in (the field only).
- Choose or change a password (showStrength).

Properties
- Strength: Empty, Weak, Fair, Good, Strong
- Visible: False, True
- Show strength / Show requirements: boolean

States and behaviour
- The eye button switches between hidden and visible.

Text and content
- Write rules in a positive way.

Don't
- Block pasting.

Related: Input

## Copy input

Value to copy, like an account ID, reference number or API key. After copying it shows "Copied" for 2 seconds.

Use for
- Numbers that people need to fill in or mention somewhere else.

Do not use for
- Long text or code: use a code block.

Properties
- State: Default, Copied

States and behaviour
- Copies with the clipboard. If that fails, the text is selected.

Accessibility
- The field is read-only but can get focus, and selects its text on focus.

Related: Input, Button
