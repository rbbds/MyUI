import { useState } from 'react';
import { cx } from '../../utils/cx';
import { useControlled } from '../../utils/useControlled';
import { Field, type FieldBaseProps } from '../Form/Field';
import './Portal2.css';

export interface VerificationCodeProps extends Omit<FieldBaseProps, 'size'> {
  length?: number;
  value?: string;
  defaultValue?: string;
  /** Called with the digits typed so far. */
  onValueChange?: (value: string) => void;
  /** @deprecated Use onValueChange. Removed in 2.0.0. */
  onChange?: (value: string) => void;
  /** Called when all digits are filled. */
  onComplete?: (value: string) => void;
  disabled?: boolean;
  id?: string;
  name?: string;
  autoFocus?: boolean;
  /** Show the boxes in two groups with a dash between them. Default: true when length is 6 (3 and 3). Visual only. */
  grouped?: boolean;
  className?: string;
}

/**
 * One-time code (2FA, e-mail check). One real input with autocomplete="one-time-code",
 * shown as boxes. Typing, pasting and SMS autofill all work.
 */
export function VerificationCode({ label, hideLabel, hint, error, success, orientation, required, length = 6, value, defaultValue = '', onValueChange, onChange, onComplete, disabled, id, name, autoFocus, grouped, className }: VerificationCodeProps) {
  const [v, setValue] = useControlled(value, defaultValue, (x) => { onValueChange?.(x); onChange?.(x); });
  const [focused, setFocused] = useState(false);
  const split = (grouped ?? length === 6) && length % 2 === 0 ? length / 2 : 0;
  const box = (i: number) => (
    <span key={i} aria-hidden="true" className={cx('rb-code__box', focused && i === Math.min(v.length, length - 1) && 'is-active')}>{v[i] ?? ''}</span>
  );
  const change = (raw: string) => {
    const next = raw.replace(/\D/g, '').slice(0, length);
    setValue(next);
    if (next.length === length) onComplete?.(next);
  };
  return (
    <Field id={id} label={label} hideLabel={hideLabel} hint={hint} error={error} success={success} orientation={orientation} required={required} disabled={disabled} className={cx('rb-code', className)}>
      {({ id: fieldId, describedBy, invalid }) => (
        <div className={cx('rb-code__boxes', invalid && 'is-invalid', disabled && 'is-disabled')}>
          <input
            id={fieldId} name={name} className="rb-code__input" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]*"
            maxLength={length} value={v} disabled={disabled} required={required} autoFocus={autoFocus}
            aria-invalid={invalid || undefined} aria-describedby={describedBy}
            onChange={(e) => change(e.target.value)} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          />
          {split ? (
            <>
              <span className="rb-code__group" aria-hidden="true">{Array.from({ length: split }, (_, i) => box(i))}</span>
              <span className="rb-code__separator" aria-hidden="true">-</span>
              <span className="rb-code__group" aria-hidden="true">{Array.from({ length: length - split }, (_, i) => box(split + i))}</span>
            </>
          ) : Array.from({ length }, (_, i) => box(i))}
        </div>
      )}
    </Field>
  );
}
