# MyUI components: Marketing

Rules per component. Component names are the names in the Assets panel.

## Hero

The first section of a marketing page: a short promise, one or two sentences, actions and an image or video.

Use for
- The top of a home page or a landing page.

Do not use for
- The top of a page in an app: use Page header.

Properties
- Layout: Centered, Split. Split puts the media next to the text from 900 px.
- Breakpoint: Desktop, Mobile. Mobile uses the centered layout; Split Mobile is left aligned.
- Show badge / secondary action / media: boolean
- Media: slot. Put your image here.

States and behaviour
- Split: text and media next to each other from 900 px, below that the media goes under the text.
- Centered: the text is at most 600 px wide.

Text and content
- Title: a promise in a few words, not the product name alone.
- Lead: what it does and for whom.
- One primary action. The second action is secondary.

Do
- Keep the title short enough for two lines on a phone.

Don't
- Text on top of a photo: the contrast changes with every photo.
- More than two actions.

Accessibility
- The title is the h1 of the page by default. Use one h1 per page.
- Give a decorative image alt="". An image that shows something people need gets a real alt text.
- With titleId the section is a landmark with a name.

Only in code: Figma shows the hero without a background layer. Shaders exist only in code.

Related: Feature item, CTA section, Section header

## Feature item

One feature, benefit or step: an icon or a number, a title and a short text. Put them in a FeatureGrid.

Use for
- A row or grid of reasons, features or steps.

Do not use for
- A list of short lines: use Icon list.
- Content people click as a whole: use Card.

Properties
- Layout: Vertical, Horizontal. Icon on top or on the left.
- Align: Left, Center. Center only with Layout Vertical, for a row under a centered section header.
- Style: Plain, Card. Card puts the item in a frame.
- Show icon / number / text / link: boolean. Number replaces the icon for steps.

States and behaviour
- FeatureGrid: as many columns as fit below 900 px, from 900 px the number in columns.
- Cards in one row get the same height.

Text and content
- Title of a few words.
- Text of one or two sentences.

Do
- Use the same layout and style for every item in a grid.

Don't
- More than six items in one grid.

Accessibility
- The title is a real heading. Choose the level that fits the page.

Related: Featured icon, Icon list, Card

## Pricing card

One plan in a pricing section: badge, name, description, price, what you get and a button.

Use for
- Two to four plans next to each other, in a PricingGrid.

Do not use for
- Volume prices of one product: use Tier pricing table.

Properties
- Featured: False, True. True: brand border and a shadow.
- Show badge / description / list title: boolean. List title is off by default.
- Items: slot. The lines of the list.

States and behaviour
- In a PricingGrid every card has the same height and the button sits at the bottom, so the buttons line up.

Text and content
- Name of one or two words.
- Period says what the price is for: "per month", "One-time payment".
- Button text says what happens: "Choose Pro".

Do
- Feature at most one plan.

Don't
- Hide fees: put them in the period or a note under the grid.

Accessibility
- The name is a heading, the list is a real list.
- The featured card is not only marked by color: give it a badge.

Only in code: Figma shows Featured with the same elevation.

Related: Icon list, Badge, Tier pricing table

## Testimonial

A quote from a real customer, with their name, role and optional stars.

Use for
- Proof from customers on a marketing page.

Do not use for
- Made-up quotes or names: only use real quotes, with permission.

Properties
- Type: Card, Large. Large: one big quote in the middle.
- Show rating / avatar: boolean. Rating is off by default.

States and behaviour
- Large adds quotation marks around the quote.
- In a TestimonialGrid the cards get the same height.

Text and content
- One or two sentences, in the words of the customer.

Do
- Ask the customer before you publish the quote.

Don't
- Stars without a real rating of this customer.

Accessibility
- A figure with a blockquote and a figcaption.

Related: Rating, Avatar

## Stat

A key number with a label, in a row of numbers (StatGroup).

Use for
- A few facts in numbers on a marketing page.

Do not use for
- A dashboard tile with a change: use Metric card.

Properties
- Align: Center, Left
- Value / Label: text

States and behaviour
- As many columns as fit.

Text and content
- Label of one to three words.

Do
- Three or four numbers in a row.

Don't
- A number without a label.

Accessibility
- An animation that counts up is decoration: let the real value be in the HTML.

Related: Metric card

## Icon list

A list where every item starts with an icon, a check by default. Optionally with a bold start.

Use for
- Reasons, benefits or what a plan includes.

Do not use for
- Tasks people tick off: use Checklist.

Properties
- Size: md, sm
- Divided: False, True

States and behaviour
- The icon stays at the top when the text wraps.

Text and content
- A lead of two or three words, then one sentence.

Do
- The same icon for every item.

Don't
- Icons with a meaning people need: say it in the text.

Related: Pricing card, Checklist, Feature item

## CTA section

A call to action at the end of a page: a title, one sentence and one or two actions.

Use for
- The last section of a marketing page.

Do not use for
- A message about the state of the app: use Banner or Alert.

Properties
- Style: Default, Dark. Dark sets the theme mode to Dark on the section.
- Breakpoint: Desktop, Mobile
- Show text / extra / secondary action: boolean

States and behaviour
- Dark uses the Dark theme inside the section, also on a light page. Every component inside follows.

Text and content
- Title as a question or a short invitation.
- One primary action.

Do
- One CTA section per page.

Don't
- A background image behind the text.

Accessibility
- With titleId the section is a landmark with a name.
- Every text has enough contrast in Dark too: the section uses the same tokens.

Only in code: Figma shows the section without a background layer. Shaders exist only in code.

Related: Hero, Button
