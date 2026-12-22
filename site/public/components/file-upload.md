# File upload

> Drop zone with a real file input, with the files below it. Each file shows its progress and status, and has slots for a preview, your own actions and free content.

- Category: Content
- React: `FileUpload`. `import { FileUpload } from '@rbbds/ui'`
- Storybook: https://www.myui.nl/docs/?path=/docs/content-file-upload--docs

## When to use

- Add documents or images to a form or project.

### Do not use for

- One small file in a compact form: a normal button with a file input is enough.

## Anatomy

1. Drop zone: featured icon, action link, drag text, hint.
2. Files: a list of File upload items below the drop zone.
3. File upload item: file icon or your own media, name, size, progress or a spinner with text, and on the right your own actions, the done icon and the remove button.
4. Optional content below a file, inside its card.

## React props

| Prop | Type | Notes |
| --- | --- | --- |
| FileUploadItem status | 'uploading' \| 'processing' \| 'complete' \| 'warning' \| 'unknown' \| 'error' | warning: a check found something, the file can still be used. unknown: the check could not decide. |
| FileUploadItem statusText | ReactNode | One line with an icon under the file: the result of a check. Give it with warning and unknown; with complete it replaces the progress bar. |
| FileUpload onFiles | (files: File[]) => void |  |
| FileUpload hint | ReactNode | For example the file types and the maximum size. |
| FileUpload accept / multiple / disabled | native |  |
| FileUpload children | ReactNode | Slot for the files: FileUploadItem elements. They become a named list below the drop zone. |
| FileUploadItem name / size / progress / error / onRemove |  | onRemove also works when the file is complete. |
| FileUploadItem status | 'uploading' \| 'processing' \| 'complete' \| 'error' | processing: the upload is done and the file is being checked or converted. |
| FileUploadItem media | ReactNode | Slot that replaces the icon, for example a thumbnail. |
| FileUploadItem actions | ReactNode | Slot on the right for your own buttons: "Try again", "Replace". |
| FileUploadItem children | ReactNode | Slot for free content below the file, inside the card: the result of a check, an Alert. Pass null while it is empty. |
| labels (FileUpload) | { action, drop, files } | files is the name of the list. |
| labels (FileUploadItem) | { failed, uploading(name), uploaded, remove(name), processing, processingFile(name) } | Defaults in DEFAULT_FILE_UPLOAD_ITEM_LABELS. |

## Behaviour and states

- Clicking opens the file picker. Dragging shows the Drag over state.
- Each file gets its own item with progress.
- The drop zone passes every file on. Checking the type and the size is up to your page: show the reason in an item with status error.
- Pattern "artwork check" (see Examples): upload, check, a result with a list of checks, a warning with actions, a wrong file type and a check that timed out. The checks and their rules live in your page.

## Accessibility

- Works fully without dragging: the action link opens the native file input.
- File upload item reads out only the result ("report.pdf uploaded", or that the upload failed) in a status region; the progress bar is not read out at every step.
- The remove button has a label with the file name.
- With children the files are a list with a name, so a screen reader says how many files there are.
- Processing is read out once ("Checking report.pdf").

## Text and content

- The hint names the file types and maximum size: "PDF, JPG or PNG (max. 10 MB)".
- The error message names the cause: "The file is larger than 10 MB."

## Do

- Check the type and size before uploading.
- Give an error its own action in the actions slot, for example "Try again".
- Say it when a result is an estimate.

## Don't

- Offer drag and drop only.
- A warning without a next step.

## Tokens

- `--file-upload-{surface|border|foreground}-*`
- `--file-upload-padding*`
- `--file-upload-radius`
- `--file-item-*`

## Figma properties

| Property | Values | Notes |
| --- | --- | --- |
| _File upload item: State | Uploading, Complete, Error, Processing, Warning, Unknown | Warning and Unknown show a status line. |
| _File upload item: Show status, Status text | boolean, text |  |
| File upload: State | Default, Hover, Drag over, Disabled |  |
| File upload: Hint | text | Allowed types and maximum size. |
| File upload: Files / Show files | slot, boolean | Native slot below the drop zone with File upload items in it. Off by default. Add, remove or reorder the items in the slot. |
| _File upload item: State | Uploading, Processing, Complete, Error | Processing: a spinner with a text instead of the progress bar. Change the text with Processing text. |
| _File upload item: Media / Show media, Show icon | slot, boolean | Native slot for a preview. Turn Show icon off when you use it. |
| _File upload item: Actions / Show actions | slot, boolean | Native slot on the right for your own buttons. |
| _File upload item: Content / Show content | slot, boolean | Native slot below the file for free content. |

## Related

Progress, Featured icon
