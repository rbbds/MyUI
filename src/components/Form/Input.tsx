import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { CircleAlert, CircleCheck, CircleHelp } from 'lucide-react';
import { cx } from '../../utils/cx';
import { useLabels } from '../../utils/locale';
import { Tooltip } from '../Display/Display';
import { Field, type FieldBaseProps } from './Field';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix'>, FieldBaseProps {
  /** Icon inside the field, before the value. */
  iconLeading?: ReactNode;
  /** Fixed text before the value, e.g. "€" or "https://". Not part of the value. */
  prefix?: ReactNode;
  /** Fixed text after the value, e.g. "per month" or "%". */
  suffix?: ReactNode;
  /** Extra explanation behind a help icon in the field (Figma: Help icon). Shown in a Tooltip on hover and focus. Keep it short; use hint for text everyone needs. */
  help?: ReactNode;
  labels?: Partial<InputLabels>;
}
export interface InputLabels {
  /** Name of the help button. */
  help: string;
}
export const DEFAULT_INPUT_LABELS: InputLabels = { help: 'More information' };

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hideLabel, hint, error, success, orientation, required, size = 'md', iconLeading, prefix, suffix, help, labels, disabled, className, id, 'aria-describedby': describedByProp, ...rest },
  ref,
) {
  const l = useLabels('input', DEFAULT_INPUT_LABELS, labels);
  return (
    <Field id={id} label={label} hideLabel={hideLabel} hint={hint} error={error} success={success} orientation={orientation} required={required} disabled={disabled} readOnly={rest.readOnly} className={className}>
      {({ id, describedBy, invalid, success }) => (
        <div className={cx('rb-control', `rb-control--${size}`, invalid && 'rb-control--error', !!success && !invalid && 'rb-control--success', disabled && 'rb-control--disabled', rest.readOnly && !disabled && 'rb-control--readonly')}>
          {iconLeading && <span className="rb-control__icon" aria-hidden="true">{iconLeading}</span>}
          {prefix && <span id={`${id}-prefix`} className="rb-control__addon">{prefix}</span>}
          <input ref={ref} id={id} className="rb-control__input" disabled={disabled} required={required} aria-invalid={invalid || undefined} aria-describedby={[prefix && `${id}-prefix`, suffix && `${id}-suffix`, describedBy, describedByProp].filter(Boolean).join(' ') || undefined} {...rest} />
          {suffix && <span id={`${id}-suffix`} className="rb-control__addon">{suffix}</span>}
          {invalid && <span className="rb-control__status" aria-hidden="true"><CircleAlert /></span>}
          {success && !invalid && <span className="rb-control__status rb-control__status--success" aria-hidden="true"><CircleCheck /></span>}
          {help && (
            <Tooltip title={help}>
              <button type="button" className="rb-control__trigger rb-control__help" aria-label={l.help} disabled={disabled}><CircleHelp aria-hidden="true" /></button>
            </Tooltip>
          )}
        </div>
      )}
    </Field>
  );
});
