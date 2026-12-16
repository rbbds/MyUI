# Settings section

> Block on a settings page: title and explanation on the left, settings on the right in a card. Each setting has a label, an explanation and a control.

- Category: Content
- React: `SettingsSection`, `SettingRow`. `import { SettingsSection, SettingRow } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/content-settings-section--docs

## When to use

- Settings and preferences pages.

### Do not use for

- Forms that belong to a task: use a normal form.

## Anatomy

1. Intro: title and explanation.
2. Card with rows (slot).
3. Setting row: label, explanation, control (slot, Toggle by default).
4. Actions (optional).

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| SettingsSection title, description, actions, headingLevel |  |  |
| SettingRow label, description, control |  | control gets aria-labelledby and aria-describedby from the row. |

## Behaviour and states

- Toggles save straight away: confirm that with a Toast. Fields that belong together: Save in actions.

## Accessibility

- The label and explanation of the row become the name and description of the control.

## Text and content

- Label says what it does, the explanation says what happens.

## Do

- Group by topic: Notifications, Language, Security.

## Don't

- Mix toggles and a Save button in one block.

## Tokens

- `--settings-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Breakpoint | Desktop, Mobile | Bind to breakpoint/settings-section. |
| Title / Description / Show description / Show actions |  |  |
| Rows | slot |  |
| Setting row: Label / Description / Show description / Control |  | Control is a slot. |

## Related

Toggle, Description list
