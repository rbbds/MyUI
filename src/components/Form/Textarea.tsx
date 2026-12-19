import { forwardRef, type TextareaHTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import { Field, type FieldBaseProps } from './Field';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement>, Omit<FieldBaseProps, 'size'> {}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, hideLabel, hint, error, success, orientation, required, disabled, className, id, 'aria-describedby': describedByProp, ...rest },
  ref,
) {
  return (
    <Field id={id} label={label} hideLabel={hideLabel} hint={hint} error={error} success={success} orientation={orientation} required={required} disabled={disabled} readOnly={rest.readOnly} className={className}>
      {({ id, describedBy, invalid, success }) => (
        <div className={cx('rb-control', 'rb-control--textarea', invalid && 'rb-control--error', !!success && !invalid && 'rb-control--success', disabled && 'rb-control--disabled', rest.readOnly && !disabled && 'rb-control--readonly')}>
          <textarea ref={ref} id={id} className="rb-control__input rb-control__textarea" disabled={disabled} required={required} aria-invalid={invalid || undefined} aria-describedby={[describedBy, describedByProp].filter(Boolean).join(' ') || undefined} {...rest} />
        </div>
      )}
    </Field>
  );
});
