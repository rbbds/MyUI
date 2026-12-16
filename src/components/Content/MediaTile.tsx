import { forwardRef, useId, useState, type DragEvent, type InputHTMLAttributes, type ReactNode } from 'react';
import { Check, CircleAlert, CircleCheck, CloudUpload, Image as ImageIcon, Info, LoaderCircle, Trash2, TriangleAlert } from 'lucide-react';
import { cx } from '../../utils/cx';
import { useLabels } from '../../utils/locale';
import { ButtonIcon } from '../Button/Button';
import '../Selection/Selection.css';
import './MediaTile.css';

export type MediaTileStatus = 'none' | 'uploading' | 'checking' | 'approved' | 'warning' | 'unknown' | 'error';

export interface MediaTileLabels {
  /** Name of the remove button. Gets the file name when the title is a string. */
  remove: (title: string) => string;
  /** Name of the progress bar while uploading. */
  uploading: (title: string) => string;
}
export const DEFAULT_MEDIA_TILE_LABELS: MediaTileLabels = {
  remove: (title) => (title ? `Remove ${title}` : 'Remove file'),
  uploading: (title) => (title ? `Uploading ${title}` : 'Uploading'),
};

export interface MediaTileProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'title' | 'size'> {
  /** radio: choose one file (default); checkbox: choose several. */
  type?: 'radio' | 'checkbox';
  /** The file name. Also the name of the radio or checkbox. */
  title: ReactNode;
  /** Short facts, for example "PNG · 1.2 MB". */
  meta?: ReactNode;
  /** An <img> of the file. Without it the tile shows an image icon. Give the image alt="": the title names the file. */
  preview?: ReactNode;
  /** What a check found. `uploading` and `error` cannot be chosen. Default `none`. */
  status?: MediaTileStatus;
  /** One line that says what the status means: "Ready to print", "Low resolution for this size". Give one for every status but none and uploading. */
  statusText?: ReactNode;
  /** Upload progress, 0 to 100. Shown when status is uploading. */
  progress?: number;
  /** Shows a remove button. It sits outside the label, so it does not choose the file. */
  onRemove?: () => void;
  labels?: Partial<MediaTileLabels>;
}

const STATUS_ICON = { checking: LoaderCircle, approved: CircleCheck, warning: TriangleAlert, unknown: Info, error: CircleAlert } as const;

/**
 * A file to choose from a set, for example a logo uploaded earlier. A native radio (or checkbox) covers the tile, so
 * clicking anywhere chooses it and the keyboard works as in any radio group. Put it in a MediaTileGroup.
 */
export const MediaTile = forwardRef<HTMLInputElement, MediaTileProps>(function MediaTile(
  { type = 'radio', title, meta, preview, status = 'none', statusText, progress = 0, onRemove, labels, disabled, className, style, ...rest },
  ref,
) {
  const id = useId();
  const l = useLabels('mediaTile', DEFAULT_MEDIA_TILE_LABELS, labels);
  const blocked = disabled || status === 'uploading' || status === 'error';
  const titleText = typeof title === 'string' || typeof title === 'number' ? String(title) : '';
  const Icon = status in STATUS_ICON ? STATUS_ICON[status as keyof typeof STATUS_ICON] : null;
  const hasStatus = statusText != null && statusText !== false;
  const describedBy = cx(rest['aria-describedby'], meta ? `${id}-m` : undefined, hasStatus ? `${id}-s` : undefined) || undefined;
  const pct = Math.max(0, Math.min(100, progress));
  return (
    <div className={cx('rb-media-tile', `rb-media-tile--${status}`, disabled && 'rb-media-tile--disabled', className)} data-status={status} style={style} aria-busy={status === 'uploading' || status === 'checking' || undefined}>
      <span className="rb-media-tile__preview" aria-hidden="true">{preview ?? <ImageIcon className="rb-media-tile__placeholder" />}</span>
      <span className="rb-media-tile__row">
        <span data-size="sm" className={cx('rb-check', 'rb-check--sm', type === 'radio' && 'rb-check--radio', blocked && 'rb-check--disabled')}>
          <span className="rb-check__control">
            <input ref={ref} type={type} className="rb-check__input" disabled={blocked} aria-labelledby={`${id}-t`} {...rest} aria-describedby={describedBy} />
            {type === 'radio' ? <span className="rb-check__dot" aria-hidden="true" /> : <Check className="rb-check__indicator rb-check__indicator--check" aria-hidden="true" strokeWidth={3} />}
          </span>
        </span>
        <span className="rb-media-tile__text">
          <span id={`${id}-t`} className="rb-media-tile__title">{title}</span>
          {meta && <span id={`${id}-m`} className="rb-media-tile__meta">{meta}</span>}
        </span>
        {onRemove && <ButtonIcon className="rb-media-tile__remove" hierarchy="tertiary" size="sm" icon={<Trash2 />} aria-label={l.remove(titleText)} disabled={disabled} onClick={onRemove} />}
      </span>
      {hasStatus && (
        <span id={`${id}-s`} className="rb-media-tile__status">
          {Icon && <Icon className="rb-media-tile__status-icon" aria-hidden="true" />}
          <span>{statusText}</span>
        </span>
      )}
      {status === 'uploading' && (
        <span className="rb-media-tile__progress" role="progressbar" aria-label={l.uploading(titleText)} aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100}>
          <span className="rb-media-tile__progress-bar" style={{ width: `${pct}%` }} />
        </span>
      )}
    </div>
  );
});

export interface MediaTileUploadLabels {
  /** Text on the tile, also the name of the file input. */
  action: string;
}
export const DEFAULT_MEDIA_TILE_UPLOAD_LABELS: MediaTileUploadLabels = { action: 'Upload file' };

export interface MediaTileUploadProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange'> {
  onFiles: (files: File[]) => void;
  /** For example the file types: "PNG, SVG or PDF". */
  hint?: ReactNode;
  labels?: Partial<MediaTileUploadLabels>;
}

/** A tile that adds a file, at the end of a MediaTileGroup. A real file input: click, keyboard and drag-and-drop. */
export function MediaTileUpload({ onFiles, hint, labels, disabled, className, style, ...rest }: MediaTileUploadProps) {
  const l = useLabels('mediaTileUpload', DEFAULT_MEDIA_TILE_UPLOAD_LABELS, labels);
  const [active, setActive] = useState(false);
  const hintId = useId();
  const onDrop = (e: DragEvent) => { e.preventDefault(); setActive(false); if (!disabled) onFiles(Array.from(e.dataTransfer.files)); };
  return (
    <div
      className={cx('rb-media-tile-upload', active && 'rb-media-tile-upload--active', disabled && 'rb-media-tile-upload--disabled', className)}
      style={style}
      onDragOver={(e) => { e.preventDefault(); if (!disabled) setActive(true); }}
      onDragLeave={() => setActive(false)}
      onDrop={onDrop}
    >
      <input type="file" className="rb-media-tile-upload__input" disabled={disabled} aria-label={l.action} aria-describedby={hint ? hintId : undefined} onChange={(e) => { onFiles(Array.from(e.target.files ?? [])); e.target.value = ''; }} {...rest} />
      <CloudUpload className="rb-media-tile-upload__icon" aria-hidden="true" />
      <span className="rb-media-tile-upload__action">{l.action}</span>
      {hint && <span id={hintId} className="rb-media-tile-upload__hint">{hint}</span>}
    </div>
  );
}

export interface MediaTileGroupProps {
  /** Question or label for the group, rendered as <legend>. */
  legend: ReactNode;
  hideLegend?: boolean;
  /** MediaTile elements, and a MediaTileUpload at the end. */
  children: ReactNode;
  className?: string;
}

/** A set of MediaTiles in a grid that fills the width: as many columns as fit. */
export function MediaTileGroup({ legend, hideLegend, children, className }: MediaTileGroupProps) {
  return (
    <fieldset className={cx('rb-media-tile-group', className)}>
      <legend className={cx('rb-media-tile-group__legend', hideLegend && 'rb-visually-hidden')}>{legend}</legend>
      <div className="rb-media-tile-group__items">{children}</div>
    </fieldset>
  );
}
