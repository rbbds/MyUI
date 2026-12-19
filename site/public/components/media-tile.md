# Media tile

> A file to choose from a set, with a preview, the file name, short facts and the result of a check. A Media tile group shows the files in a grid, with a Media tile upload at the end to add one. For example: choose a logo you uploaded before.

- Category: Content
- React: `MediaTile`, `MediaTileUpload`, `MediaTileGroup`. `import { MediaTile, MediaTileUpload, MediaTileGroup } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/content-media-tile--docs

## When to use

- Choose one or more files from files the user uploaded before: a logo, a photo, a document.
- Show the result of a check on each file: ready, a warning, checked by hand, or an error.

### Do not use for

- Uploading files without choosing between them: use File upload.
- Choosing between options that are not files: use Selection card.

## Anatomy

1. Media tile: Preview (slot: an image of the file, or an image icon), radio or checkbox, file name, meta, remove button, status line with an icon, progress bar while uploading.
2. Media tile upload: icon, action text and hint. A real file input.
3. Media tile group: legend and Items (slot) in a grid.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| MediaTile title | ReactNode | Required. The file name; also the name of the radio or checkbox. |
| type | 'radio' \| 'checkbox' | Default 'radio'. |
| meta | ReactNode | For example "PNG · 1.2 MB". Part of the description. |
| preview | ReactNode | An <img alt=""> of the file. Without it: an image icon. |
| status | 'none' \| 'uploading' \| 'checking' \| 'approved' \| 'warning' \| 'unknown' \| 'error' | Default 'none'. Uploading and error cannot be chosen. |
| statusText | ReactNode | One line that says what the status means. Part of the description. |
| progress | number | 0 to 100, while uploading. |
| onRemove | () => void | Shows a remove button, outside the label. |
| name, value, checked, onChange, disabled … |  | Passed to the input, as on Radio. |
| labels | MediaTileLabels | Name of the remove button and the progress bar. Defaults in DEFAULT_MEDIA_TILE_LABELS; Dutch in the nl-NL locale. |
| MediaTileUpload onFiles, hint, accept, multiple, disabled |  | labels.action is the text on the tile and the name of the input. |
| MediaTileGroup legend, hideLegend |  | A fieldset with a grid: as many columns as fit, each at least --media-tile-min-width. |

## Behaviour and states

- A click anywhere on the tile chooses it. The remove button does not.
- Arrow keys move the choice between radio tiles, as in any radio group.
- Media tile upload opens the file picker on a click, Enter or Space, and takes a dropped file.
- Tiles in a row get the same height.

## Motion and effects

- What moves: While a file is checked, the status icon turns (pattern Busy).
- Less motion: Keeps turning with reduced motion, because it shows that something is busy. Stops with data-motion="none".
- In Figma: Figma shows Checking; the icon does not turn in Figma.

## Accessibility

- A native radio or checkbox, named by the file name and described by the meta and the status text.
- The status always has a text, never only a color or an icon.
- The remove button is named "Remove <file name>".
- While uploading: a progress bar with a value. A tile that is uploading or checking has aria-busy.
- A chosen tile shows a filled radio and a brand border, not only a color.

## Text and content

- Status text: what it means for the user, like "Ready to print" or "Low resolution for this size". For unknown: say who checks it, like "Checked by hand before print".

## Do

- Explain a warning below the group with an Alert, with a way to fix it and a way to continue.
- Keep the file name as uploaded, so people recognise it.

## Don't

- Hide the remove button until hover: it must work on touch and with the keyboard.
- Choose a file that is still uploading or failed.

## Tokens

- `--media-tile-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| Media tile: Status | None, Uploading, Checking, Approved, Warning, Unknown, Error |  |
| Media tile: Selected | False, True |  |
| Media tile: State | Default, Hover, Focus, Disabled | Hover, Focus and Disabled on Status None. |
| File name / Meta / Status text | text | With Show meta and Show status. |
| Show progress / Show remove | boolean |  |
| Preview | slot | Put an image of the file here. |
| Media tile upload: State | Default, Hover, Focus, Drag over, Disabled |  |
| Media tile upload: Label / Hint | text |  |
| Media tile group: Legend / Items | text, slot |  |

## Related

File upload, Selection card, Step list, Alert
