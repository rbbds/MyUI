# Activity feed

> Timeline of events, like the progress of an application. With a marker (icon, avatar or dot), title, time and text.

- Category: Data display
- React: `ActivityFeed`, `ActivityItem`. `import { ActivityFeed, ActivityItem } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/data-display-activity-feed--docs

## When to use

- Status and progress of an application, change history.

### Do not use for

- Steps that are still to come: use Stepper.

## Anatomy

1. Marker (_Activity marker: Icon, Avatar, Dot).
2. Connecting line.
3. Title and time.
4. Text (optional).

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| ActivityItem title, time | ReactNode, string | Required. |
| dateTime | string | For <time dateTime>. |
| icon / avatar | ReactNode | Without both you get a dot. |
| children | ReactNode | Text. |

## Accessibility

- Ordered list (<ol>). Give it a name with aria-label or a heading.
- Time in a <time> element.

## Text and content

- Title in the past tense: "Application received".

## Do

- Pick one direction (newest at the top or at the bottom) and keep it.

## Tokens

- `--activity-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Activity item: Marker | Icon, Avatar, Dot |  |
| Title / Text / Time / Show text / Show connector |  | Last item: turn Show connector off. |
| Activity feed: Items | slot |  |

## Related

Stepper, Status indicator
