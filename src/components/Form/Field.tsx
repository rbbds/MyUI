import { useId, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './Form.css';

export interface FieldBaseProps {
  /** Visible label. Always provide one; use `hideLabel` only when context makes it obvious. */
  label: ReactNode;
  hideLabel?: boolean;
  hint?: ReactNode;
  /** Error message. Replaces the hint and marks the control invalid. Say how to fix it. */
  error?: ReactNode;
  /** Success message after a check the user cannot see, e.g. a discount code or VAT number. Replaces the hint; `error` wins. Not for every valid field. */
  success?: ReactNode;
  /** `horizontal` puts the label to the left of the field. When the form is narrower than 600px, the label goes back on top. */
  orientation?: 'vertical' | 'horizontal';
  required?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

interface FieldProps extends FieldBaseProps {
  id?: string;
  disabled?: boolean;
  /** Hides the required mark: a read-only field cannot be filled in. */
  readOnly?: boolean;
  className?: string;
  children: (ids: { id: string; labelId: string; describedBy?: string; invalid: boolean; success: boolean }) => ReactNode;
}

export function Field({ id: idProp, label, hideLabel, hint, error, success, orientation = 'vertical', required, disabled, readOnly, className, children }: FieldProps) {
  const auto = useId();
  const id = idProp ?? `rb-${auto}`;
  const showSuccess = Boolean(success) && !error;
  const hintId = hint && !error && !showSuccess ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const successId = showSuccess ? `${id}-success` : undefined;
  const horizontal = orientation === 'horizontal' && !hideLabel;
  const labelEl = (
    <label id={`${id}-label`} htmlFor={id} className={cx('rb-field__label', hideLabel && 'rb-visually-hidden')}>
      {label}
      {required && !readOnly && <span className="rb-field__required" aria-hidden="true">*</span>}
    </label>
  );
  const body = (
    <>
      {children({ id, labelId: `${id}-label`, describedBy: errorId ?? successId ?? hintId, invalid: Boolean(error), success: showSuccess })}
      {error ? (
        <p id={errorId} className="rb-field__error">{error}</p>
      ) : showSuccess ? (
        <p id={successId} className="rb-field__success" role="status">{success}</p>
      ) : hint ? (
        <p id={hintId} className="rb-field__hint">{hint}</p>
      ) : null}
    </>
  );
  return (
    <div className={cx('rb-field', horizontal && 'rb-field--horizontal', disabled && 'rb-field--disabled', className)}>
      {horizontal ? (
        <div className="rb-field__row">
          {labelEl}
          <div className="rb-field__body">{body}</div>
        </div>
      ) : (
        <>
          {labelEl}
          {body}
        </>
      )}
    </div>
  );
}
