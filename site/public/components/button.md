# Button

> Starts an action: send a form, confirm a choice or go to the next step. All variants come from one base component (_Button). Change spacing, radius or typography there, and all 75 variants follow.

- Category: Buttons
- React: `Button`. `import { Button } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/buttons-button--docs

## When to use

- For actions that do something on the current page or in the system.
- Choose Hierarchy by importance, and Size by space and density.

### Do not use for

- Going to another page: use a link. In React, LinkButton is a real link (<a href>) that looks like a button. Hierarchy=Link is the opposite: a button that looks like a link.
- Actions you cannot undo, like delete: use Button destructive.
- On/off settings that stay on: use Toggle.

## Anatomy

1. Container: background, border and focus ring.
2. Leading icon (optional): before the label. The spinner replaces it when Loading.
3. Label: required, always visible.
4. Trailing icon (optional): after the label, for example an arrow for "next".

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| hierarchy | 'primary' \| 'accent' \| 'secondary' \| 'tertiary' \| 'link' | Default 'primary'. ButtonIcon has no accent. |
| size | 'sm' \| 'md' \| 'lg' | Default 'md'. |
| iconLeading / iconTrailing | ReactNode | For example <Plus aria-hidden />. |
| loading | boolean | Shows a spinner, sets aria-busy and aria-disabled and ignores clicks. The button keeps focus. |
| aria-disabled | boolean | Looks disabled and ignores clicks (also no form submit), but stays in the tab order. Use it for a button that switches itself off. |
| destructive | boolean | Destructive colors. See Button destructive. |
| fullWidth | boolean | Takes the full width of the container. |
| type | 'button' \| 'submit' \| 'reset' | Default 'button'. Use 'submit' in forms. |
| LinkButton: href | string | LinkButton is a link that looks like a button, for going to another page. It takes href, hierarchy, size, iconLeading, iconTrailing and fullWidth, and uses the LinkProvider of your router. A link can not be disabled or loading. |

## Behaviour and states

- Hover: the color moves one step. Link gets an underline.
- Focus: a visible focus ring with keyboard navigation (:focus-visible).
- Disabled: lower contrast colors, no hover, cursor not-allowed.
- Loading: the spinner replaces the leading icon and the label stays. You cannot click the button for a moment, but it keeps focus.

## Motion and effects

- What moves: Colors change on hover and press (pattern State). Loading shows a turning icon (pattern Busy).
- Less motion: Colors change in a short time. Keeps turning with reduced motion, because it shows that something is busy. Stops with data-motion="none".
- In Figma: Figma shows each state and Loading; the icon does not turn in Figma.

## Accessibility

- Native <button> that works with Enter and Space. No div with onClick.
- LinkButton is a native <a href>: it works with Enter, shows the address and can open in a new tab. Do not use a button to go to another page.
- Native disabled takes the button out of the tab order. A button that switches itself off (Loading, Next on the last page) uses aria-disabled instead, so focus does not drop to the page. Button blocks the click for you.
- Loading sets aria-busy="true". Announce the result (success or failure) with a Toast or Alert in a live region.
- Icons next to a label are decorative: aria-hidden.
- Contrast of label and background meets WCAG 1.4.3 in Light and Dark.

## Text and content

- Start with a verb: "Save", "Create project".
- Three words at most. Sentence case, no full stop.
- Be specific: "Send application" instead of "OK".

## Do

- One Primary per view or per dialog. Supporting actions get Secondary or Tertiary.
- Use Loading for actions with a noticeable delay, like a network request.
- Put a visible explanation near a disabled button.

## Don't

- Several Primary buttons next to each other.
- Use Size to show importance. That is what Hierarchy is for.
- Vague labels like "Click here" or "OK".

## Tokens

- `--button-{hierarchy}-{surface|foreground|border}-{state}`
- `--button-{size}-padding-*`
- `--button-{size}-gap`
- `--button-border-width`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Hierarchy | Primary, Accent, Secondary, Tertiary, Link | Visual weight. Accent is for the action that sells (Add to cart, Buy now): bright yellow with dark text by default, set per brand with the accent color. A brand with a dark accent can set the exact button color and the text color (--brand-color-accent-solid-*). Use it once per screen. |
| Size | sm, md, lg | Footprint. md is the default. |
| State | Default, Hover, Pressed, Focus, Disabled, Loading | Interaction state. Pressed is one step darker than Hover. |
| Label | text | Via _Button. |
| Icon leading / Icon trailing | boolean | Shows the icon. |
| Leading icon / Trailing icon | instance swap | Pick a Lucide icon. The color follows the label. |

## Related

Button destructive, Button icon, Button group, Toggle
