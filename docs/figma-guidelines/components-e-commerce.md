# MyUI components: E-commerce

Rules per component. Component names are the names in the Assets panel.

## Product card

Product tile for overviews and carousels: image, brand, title, rating, colors, price and an optional button. The whole card is clickable through the title.

Use for
- Product overviews, search results, "You may also like".

Do not use for
- Long descriptions: they belong on the product page.
- More than one primary action per card.

Properties
- Layout: Vertical, Horizontal. Horizontal for lists and search results.
- State: Default, Hover, Focus, Sold out. Hover: elevation md and the title underlined. Focus: the focus ring with the same surface and underline. Sold out: button off, image dimmed, stock status visible.
- Title, Meta: text
- Description / Show description: text / boolean. A short line under the title, like a delivery time.
- Show badge / Show second badge: boolean. Two labels stack in the top left corner.
- Show badge / wishlist / rating / swatches / stock / button: boolean. Replace the image with an image fill on Media.
- Price: Show prefix, Show suffix, Show VAT: boolean. On the nested _Price (base): "From", "per piece" and "excl. VAT".

States and behaviour
- A click on the card opens the product page. The wishlist and cart buttons sit on top and work on their own.

Text and content
- Short, clear title, without the brand name if it is already in meta.

Do
- Use the same image ratio for all products in an overview.

Don't
- A second link in the card next to the title.
- Use only color to show "sale": also use the badge.

Only in code: Figma shows State Hover and Focus (the shadow effect). Lift, zoom and dim exist only in code.

Related: Product grid, Price, Rating, Stock indicator

## Product grid

Grid of Product cards that grows with the screen width. It is a list, so screen readers hear the number of products.

Use for
- Product overview and search results.

Do not use for
- Mixed content (articles and products together).

Properties
- Product grid: component. Example with 6 Product cards. Gap via product-grid/gap. Cards fill the row and wrap at product-grid/card-min-width.

States and behaviour
- As many columns as fit (auto-fill). Cards in a row have the same height.

Do
- Combine with Active filters and Pagination.

Don't
- Endless scrolling without an alternative.

Accessibility
- Put a heading above the grid and give the list a name.

Related: Product card, Active filters, Pagination

## Price

Price with an optional old price (sale), a text before and after it, and a VAT text. Amounts are formatted with Intl: en-US and euro by default, or the locale of the LocaleProvider.

Use for
- Everywhere a product amount is shown.

Do not use for
- Totals in an overview: use Cart summary.

Properties
- Size: sm, md, lg
- Sale: False, True. True: amount in the error color, old price visible.
- Amount, Compare, Prefix, Suffix, VAT: text
- Show compare, Show prefix, Show suffix, Show VAT: boolean. All off by default.

States and behaviour
- You can also use formatMoney(amount, currency, locale, decimals) on its own.
- With decimals the amount always has that many decimals: 0.52 with decimals 3 is €0.520. In a list the decimal marks then line up.
- The old price uses the same number of decimals as the amount.

Text and content
- Show the VAT text when it is not clear from the page: "incl." for consumers, "excl." for business customers.
- Use vat for the VAT text and suffix for the unit ("per piece", "per month"). Then the VAT text is the same everywhere and follows the language.

Do
- Use the same size and the same number of decimals for all prices in an overview.

Don't
- An old price that was never real.

Accessibility
- Prefix, amount, suffix and VAT text are read as one phrase, in that order: "From €0.523 per piece excl. VAT".

Related: Product card, Cart item

## Rating

Star rating, read only, in half stars, with the number and the number of reviews as options.

Use for
- Product cards and the product page.

Do not use for
- Giving a rating: that needs a separate input component.

Properties
- Size: sm, md. 16 or 20 px stars.
- Stars: 1 to 5 in half steps
- Value, Count: text
- Show value, Show count: boolean

Do
- Show the number of reviews, so a 5 from 1 review does not mislead.

Don't
- Stars without a count on a product page.

Accessibility
- Empty stars have low contrast, but the meaning is in the name and the numbers.

Related: Product card

## Quantity stepper

Choose an amount with − and +. You can also type. The value stays between min and max, and follows the order unit (step) when there is one.

Use for
- Amount in the cart and on the product page.
- Bulk orders: a minimum order and an order unit, for example per 25.

Do not use for
- Money amounts or numbers without limits: use Input with type number.

Properties
- Size: md (40), sm (36)
- State: Default, Hover, Focus value, Focus button, Disabled, At minimum, At maximum. Focus value: ring around the stepper while typing. Focus button: ring inside the button. At minimum: − is off. At maximum: + is off.
- Value: text. The field grows with the number.
- Hint: text. The line below the stepper. Also used for the message after a correction.
- Show hint: boolean. Off by default.

States and behaviour
- A number that is too low, too high or not a multiple of the step is corrected. A message below the stepper says why: "Minimum is 50", "Maximum is 5000" or "Changed to 75. Sold per 25." The message goes away at the next change.
- Valid numbers are multiples of the step. With step 12 and min 1 the lowest number is 12.
- While a message shows, it takes the place of the hint, so there is always one line.

Text and content
- Keep the hint to one short line.
- The default messages have no unit. Add one through labels when it helps: "Minimum is 50 pieces".

Do
- Give a label with the product name when there are several on one page.

Don't
- Allow 0 as a way to remove an item: use a remove button.

Accessibility
- With a step the buttons are named after it: "25 less", "25 more".
- Focus is visible on the part that has it: a ring inside − or +, a ring around the stepper for the field.

Related: Cart item, Add to cart

## Stock indicator

Availability with a colored dot. The text carries the meaning.

Use for
- Product page, Product card (when low or sold out), Add to cart.

Do not use for
- Delivery time: put it on its own line (see Add to cart).

Properties
- Status: In stock, Low, Out, Pre-order
- Label: text

Text and content
- Be concrete: "Only 3 left" instead of "Limited".

Don't
- Only a colored dot without text.

Accessibility
- Color is never the only signal: the text says the status.

Related: Add to cart, Product card

## Product gallery

Main image with arrows, a counter and thumbnails.

Use for
- Product page with several photos.

Do not use for
- One image: just show an img.

Properties
- Thumbnails: Below, None
- Show thumbnails, Show arrows: boolean

States and behaviour
- Arrows and thumbnails change the image. The list loops around.
- On touch and trackpad you swipe the main image (CSS scroll snap). Counter and thumbnail follow.

Text and content
- Alt describes what you see: "Sweater, back".

Don't
- Change images automatically.

Accessibility
- With reduced motion the image changes without a glide.

Only in code: Figma shows the states, not the movement.

Related: Variant picker, Add to cart

## Variant picker

Choose color swatches or sizes. Options that are not available stay visible, struck through, and you cannot choose them.

Use for
- Color, size or other variants on the product page.

Do not use for
- More than about 12 options: use Select or Combobox.

Properties
- Type: Color, Size
- Names: False, True. True only with Color: the name below each swatch, and the reason below one that is not available.
- State: Default, Error
- Show names / Show reasons, Reasons: boolean, text. Reasons: one line below the options, for compact swatches and sizes.
- _Swatch option: Name, Reason, Show reason: text, boolean. Swatch with its name, used with Names.
- Label, Current value, Error text: text
- Show aside: boolean
- Show label: boolean. False hides the row with the label, when a heading right above already names the group.
- _Swatch / _Size chip: State: Default, (Hover), Selected, Focus, Unavailable. Color of a swatch via the fill of Color.

Text and content
- Color names the way customers say them: "Rust red", not "#B5473A".

Don't
- Hide sizes that are sold out: then customers keep looking for nothing.

Accessibility
- Fieldset named by its legend. Each swatch has a text name.
- A color name and a reason are never only in a tooltip: use showNames, or give a reason so it shows below the options.

Related: Add to cart, Selection card

## Add to cart

Buy block on the product page: stock, quantity, "Add to cart" button and delivery time. Optional: a minimum order, an order unit and a second action such as "Request a quote".

Use for
- Product page, below the Variant picker.

Do not use for
- Product cards: one small button is enough there.

Properties
- State: Default, Low stock, Out of stock. Out of stock: quantity and button off, delivery time hidden.
- Delivery: text
- Show wishlist, Show delivery: boolean
- Quantity hint, Show quantity hint: text, boolean. Line below the row. Off by default.
- Show secondary action: boolean. Off by default. Change the button text in the nested Button.
- Secondary hint, Show secondary hint: text, boolean. The line below the second button.

States and behaviour
- After adding, the Mini cart usually opens (see Examples).
- With a minimum order the quantity starts at that minimum.
- The hint, and the message after a corrected quantity, sit below the whole row. The stepper and the buttons stay in place.
- While one action is busy, the other does not respond, so nothing is sent twice.
- When sold out the second action stays available.

Text and content
- Button: "Add to cart". Sold out: "Sold out".
- Second action: say what you get and when. "For large orders or a custom print. You get a price within one working day."

Do
- Keep one main action. The second action is always the smaller one.

Don't
- A disabled button with no explanation why.
- A second action without a line that says how it differs from buying.

Related: Button, Mini cart, Variant picker

## Tier pricing table

Unit price per quantity tier, for bulk orders. The row that matches the current quantity is marked.

Use for
- Product page for bulk orders, above or next to Add to cart.
- Anywhere the price each depends on the quantity.

Do not use for
- One fixed price: use Price.
- Comparing plans or products: use a Table.
- The total of the order: show that next to the buy button or in Cart summary.

Properties
- Density: Default, Compact
- State: Default, Loading
- Saving: True, False. Shows or hides the Saving column.
- Title, Show title: text, boolean
- Show indicative badge: boolean. Off by default.
- Footnote, Show footnote: text, boolean
- Rows: 8 rows of _Tier row, 4 visible. Show rows 5 to 8 in the layers panel. On a row: State (Default, Hover, Active, Focus), Selectable, Quantity, Price, Saving, Has saving.

States and behaviour
- The active row follows the quantity. Keep the quantity in the page and give it to both this table and Add to cart.
- With onTierSelect a click on a quantity sets the quantity to the start of that tier. The whole first cell is the click target.
- The hint to the next tier is not in the table. It belongs next to the quantity, where the customer acts: use useTierPricing and quantityHint.
- The tiers are sorted by quantity, whatever order you give them in.

Text and content
- Title: say what the table is. "Volume prices".
- Use the footnote for what the price includes: "Including one print position".

Do
- Use the same decimals as in Price on the same page.
- Show the VAT text once, below the table.

Don't
- More than 8 tiers.
- A second hint in the page that says the same as the active row.

Accessibility
- A row button is named after its range and what it does: "250 – 499 set quantity to 250".

Related: Price, Add to cart, Quantity stepper, Table

## Price breakdown

What a configured product costs and what the price is made of: lines, price per piece and the total. The status says how sure the price is: indicative (with the assumptions), calculating, final, or not available (with a next step).

Use for
- Next to a Step list in a product configurator, visible from the first step.
- In a quote, or wherever a price depends on choices that are not all made yet.

Do not use for
- The totals of a cart or checkout: use Cart summary.
- A price per quantity tier: use Tier pricing table.
- One fixed price: use Price.

Properties
- Status: Indicative, Calculating, Final, Unavailable
- Title, Status label, Assumptions: text. With Show title, Show status and Show assumptions.
- Lines: slot. Put _Price breakdown line instances here: Label, Detail (Show detail), Value.
- Per piece, Total label, Total, Note: text. With Show per piece and Show totals.
- Actions: slot. With Show actions.

States and behaviour
- Calculating keeps the last lines, amounts and assumptions in place, greyed, so nothing moves while the price is calculated.
- Unavailable hides the lines and the amounts.

Text and content
- Detail for indicative: the choices the price is based on, in a few words.
- Detail for unavailable: what happens next, like "Request a quote. We calculate the price for you within one working day."

Do
- Show it from the first step, with the indicative status and its assumptions.
- Keep the same lines while calculating, so people see what changes.

Don't
- Hide the price until every step is done.
- Show a final price while choices that change it are still open.

Accessibility
- A region named by its title. Use one per page, or give each its own title.

Only in code: Figma shows Calculating; the icon does not turn in Figma.

Related: Step list, Action bar, Cart summary, Tier pricing table, Price

## Action bar

A bar fixed at the bottom of a small screen with the total and the main action, for a product configurator or a long form. It hides while the on-screen keyboard is open and keeps its own height free at the end of the page.

Use for
- A configurator or a long form on a phone, where the total and the main action must stay in reach.

Do not use for
- Wide screens: show a Price breakdown next to the steps. The bar hides from 900px by default.
- Navigation between pages: use Bottom navigation.
- More than two actions.

Properties
- Status: Ready, Incomplete, Calculating, Unavailable, Processing. Processing: the Button in its Loading state.
- Label, Amount, Hint: text. With Show amount, Show hint and Show status icon.
- Actions: slot

States and behaviour
- Keep the action enabled while choices are open. On click, open the missing step, move focus there and set that step to error with a message.
- A click while the price is calculating waits for the price: give the Button loading, add at the new price, and add nothing when no price comes.

Text and content
- Hint: what is missing, in a few words: "choose a logo first".

Do
- Use the same status and amount as the Price breakdown on the page.

Don't
- Disable the action without saying why.
- Put more than two actions in the bar.

Accessibility
- A region named "Total and action" (labels.region). Use one per page.

Only in code: Figma shows Calculating; the icon does not turn in Figma.

Related: Price breakdown, Step list, Add to cart, Bottom navigation

## Cart item

Product row in the cart, the Mini cart and the order summary. The price is unit price × quantity.

Use for
- Cart page (md), Mini cart (sm), checkout summary (sm, read-only).
- A configured product: show the chosen specs, the delivery date and a way back to the configurator (Edit).

Do not use for
- A full order overview with addresses and payment: use Description list and Cart summary.

Properties
- Size: md, sm
- Mode: Editable, Read-only
- Title, Options, Quantity text: text
- Status / Show status: slot / boolean. A Stock indicator or Badge under the title.
- Meta / Show meta: text / boolean. One line, like a delivery date.
- Details / Show details: slot / boolean. The specs, like a Description list or Caption lines.
- Extra actions / Show extra actions: slot / boolean. For example a Button link "Edit". Also visible in Read-only.
- Price note / Show price note: text / boolean. For example the price per piece.

States and behaviour
- Without status, meta, details, actions and priceNote the row looks and renders exactly as before.
- Changing the quantity works straight away, and so does removing. After removing you can show a Toast with "Undo".
- A typed quantity below the minimum or outside the order unit is corrected. The message sits below the stepper and the remove button, which stay in place.

Text and content
- Meta: one short line. Price note: "€2.45 per piece".

Do
- Show the specs a buyer needs to check before paying, and an Edit action that opens the configurator with the same choices.

Don't
- Remove without a visible confirmation or a way to undo.

Accessibility
- Remove button: "Remove {title}". Quantity field: "Quantity {title}".
- Status says it in text, not only with a color.

Related: Cart summary, Mini cart

## Cart summary

Total block for the cart and checkout: subtotal, shipping, discount, total, promo code and an action. In checkout also the order summary.

Use for
- Next to the cart (Type=Cart).
- Next to the checkout steps (Type=Order).

Properties
- Type: Cart, Order
- Items: slot. Read-only Cart items.
- Title, Subtotal, Shipping, Discount, Total: text
- Show items / discount / promo code / action: boolean

States and behaviour
- The component does not calculate amounts: pass them in.

Text and content
- "Free" instead of "€0.00" for shipping.

Don't
- Show costs only on the last step.

Accessibility
- Section with a heading. The rows are a description list (dt/dd).

Related: Promo code, Cart item

## Promo code

Enter a discount code. After applying, the code shows as a Tag you can remove.

Use for
- In Cart summary.

Do not use for
- At the top of the checkout: it distracts and makes people go looking for codes.

Properties
- State: Empty, Filled, Error, Applied

States and behaviour
- While checking, the button shows it is loading.

Text and content
- Error message with a solution: "We do not know this code. Check the spelling."

Related: Cart summary

## Mini cart

Cart in a Slideout. Opens from the Cart button in the header or after "Add to cart".

Use for
- A quick overview without leaving the page.

Do not use for
- As a replacement for the cart page: always link to it.

Properties
- Mini cart: State: Filled, Empty. Empty: Empty state with "Continue shopping".
- Cart button: Count: Some, None

Text and content
- Title with the count: "Cart (3)".

Don't
- Close automatically after a few seconds.

Related: Slideout, Cart item, Header

## Checkout options

A pattern, not a component: delivery and payment options as a Selection card group, with the price or a logo on the right (prop aside). Copy the example in Figma and change the texts.

Use for
- Checkout: delivery, payment method, insurance.

Do not use for
- Options without an explanation or price: a normal Radio is enough.

Properties
- Selection card group: Legend, Show option 1 to 6: text, boolean. Part of Selection card group.
- Selection card: Aside: text. Show the Aside text layer for the price.
- Selection card: Show aside media: boolean. A gray placeholder for the logo of a payment method. Replace it with your own logo.
- Selection card: Meta, Content: text, slot. Meta for a short explanation, Content for a link on the chosen option. See Example / Payment methods.

States and behaviour
- Pattern "payment methods" (see Examples): the cost in aside ("Free", "+ 2%") with the logo next to it, a short explanation in meta, and a longer explanation as a link in the content of the chosen option.

Text and content
- A concrete time slot: "Tomorrow between 9:00 and 18:00".
- Say what an extra cost is for in a few words: "2% surcharge for card payments".

Do
- Show extra costs before the choice, in aside and meta.

Don't
- Pre-select a payment method that costs extra.
- Hide the reason for a cost behind an info icon.

Accessibility
- No info button inside the option: the card is a label, and an explanation people need before they choose must be visible.

Related: Selection card, Address fields, Text

## Address fields

Dutch address: first postcode, house number and addition, then street and city. With autocomplete attributes and a postcode check.

Use for
- Delivery and billing address.

Do not use for
- Addresses in other countries: they use a different format.

Properties
- State: Empty, Filled, Error. Error: postcode error.

States and behaviour
- The postcode is put in capitals and checked when you leave the field (1234 AB).
- You can fill in street and city in advance with a postcode API. That is not part of the component.

Text and content
- Error message with an example: "Enter a postcode like 1234 AB."

Do
- Only ask for what you need.

Don't
- House number and addition in one field.

Accessibility
- All fields have a visible label and autocomplete, so browsers and password managers can fill them in.

Related: Input, Checkout options

## Filter group

Filter section you can open and close, with checkboxes (with counts), color swatches or your own content like a price range. Several below each other form the filter panel.

Use for
- Filter panel next to or above a product overview.

Do not use for
- One filter with two options: use a Toggle.

Properties
- Type: List, Range, Color. Range uses Slider Type=Range. Color uses Swatch option from Variant picker.
- State: Open, Closed
- Title: text
- Show selected count, Show more: boolean

States and behaviour
- Filters work straight away. Show the new number of results (Active filters).
- Color: several colors can be chosen (checkboxes, not radios). A color with no results is disabled, not hidden.
- Mobile: below 900px put the filter groups in a Slideout behind a "Filters" button with the number of active filters, and a button "Show n results" at the bottom.

Don't
- Filters that only work after an "Apply" button, without saying so.

Accessibility
- Color swatches are native checkboxes; the color name is the label, so the color is never the only cue.
- RangeSlider: two native sliders with their own names ("Minimum price", "Maximum price").

Only in code: Figma shows the states, not the movement.

Related: Active filters, Product grid, Slider, Checkbox, Variant picker, Slideout

## Active filters

Number of results and the chosen filters as Tags you can remove, with "Clear all".

Use for
- Above the product overview.

Properties
- State: With filters, No filters
- Count: text

Accessibility
- Tag button: "Remove filter {label}".

Related: Filter group, Product grid
