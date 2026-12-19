import { forwardRef, useEffect, useId, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { cx } from '../../utils/cx';
import { useLabels, useText } from '../../utils/locale';
import { useControlled } from '../../utils/useControlled';
import { usePlacement } from '../../utils/panel';
import { Tag } from '../Display/Display';
import { Field, type FieldBaseProps } from './Field';
import type { ComboboxOption } from './Combobox';
import './Combobox.css';
import './MultiSelect.css';

export interface MultiSelectProps extends FieldBaseProps {
  options: ComboboxOption[];
  value?: string[];
  defaultValue?: string[];
  /** Called with the chosen values and options, in the order they were chosen. */
  onValueChange?: (value: string[], options: ComboboxOption[]) => void;
  placeholder?: string;
  disabled?: boolean;
  /** Name for forms: one hidden input per chosen value. */
  name?: string;
  id?: string;
  emptyText?: string;
  /** Texts for screen readers, the required message and the name of the chevron button. */
  labels?: Partial<MultiSelectLabels>;
  className?: string;
}

export interface MultiSelectLabels {
  count: (count: number) => string;
  required: string;
  /** Name of the chevron button. */
  toggle: string;
  added: (label: string) => string;
  removed: (label: string) => string;
  /** Name of the remove button on a tag. */
  remove: (label: string) => string;
}
export const DEFAULT_MULTI_SELECT_LABELS: MultiSelectLabels = {
  count: (count) => `${count} ${count === 1 ? 'result' : 'results'}`,
  required: 'Choose at least one option from the list.',
  toggle: 'Show options',
  added: (label) => `${label} added.`,
  removed: (label) => `${label} removed.`,
  remove: (label) => `Remove ${label}`,
};

const norm = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
const TAG_SIZE = { sm: 'sm', md: 'md', lg: 'md' } as const;

/**
 * Choose more than one option from a list with search (APG combobox with a multi-select listbox).
 * Chosen options show as tags in the field. The list stays open after a choice, so you can pick several in a row.
 */
export const MultiSelect = forwardRef<HTMLInputElement, MultiSelectProps>(function MultiSelect({ label, hideLabel, hint, error, success, orientation, required, size = 'md', options, value, defaultValue = [], onValueChange, placeholder: placeholderProp, disabled, name, id, emptyText: emptyTextProp, labels, className }, ref) {
  const placeholder = useText('multiSelect.placeholder', placeholderProp);
  const emptyText = useText('multiSelect.emptyText', emptyTextProp);
  const l = useLabels('multiSelect', DEFAULT_MULTI_SELECT_LABELS, labels);
  const [values, setValues] = useControlled<string[]>(value, defaultValue, (v) => onValueChange?.(v, v.map((x) => options.find((o) => o.value === x)).filter(Boolean) as ComboboxOption[]));
  const chosen = values.map((v) => options.find((o) => o.value === v)).filter(Boolean) as ComboboxOption[];
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [message, setMessage] = useState('');
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const control = useRef<HTMLDivElement>(null);
  useImperativeHandle(ref, () => input.current as HTMLInputElement);
  const base = useId();

  const results = useMemo(() => {
    if (!query) return options;
    const q = norm(query.trim());
    return options.filter((o) => [o.label, ...(o.keywords ?? [])].some((t) => norm(t).includes(q)));
  }, [options, query]);
  const enabled = results.filter((r) => !r.disabled);
  const current = open ? enabled[Math.min(active, enabled.length - 1)] : undefined;
  const optId = (o: ComboboxOption) => `${base}-o-${o.value.replace(/[^\w-]/g, '_')}`;

  useEffect(() => {
    if (current) list.current?.querySelector(`#${CSS.escape(optId(current))}`)?.scrollIntoView({ block: 'nearest' });
  }, [current]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) close(); };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  usePlacement({ open, panel: list, anchor: control, matchWidth: true });
  /* required checks the chosen values, not the typed text. */
  useEffect(() => { input.current?.setCustomValidity(required && values.length === 0 ? l.required : ''); }, [required, values.length, l.required]);

  const openList = () => { if (disabled || open) return; setActive(0); setOpen(true); };
  const close = () => { setOpen(false); setQuery(''); };
  const toggle = (o?: ComboboxOption) => {
    if (!o || o.disabled) return;
    const on = values.includes(o.value);
    setValues(on ? values.filter((v) => v !== o.value) : [...values, o.value]);
    setMessage(on ? l.removed(o.label) : l.added(o.label));
    setQuery('');
    input.current?.focus();
  };
  const remove = (o: ComboboxOption) => {
    setValues(values.filter((v) => v !== o.value));
    setMessage(l.removed(o.label));
    input.current?.focus();
  };
  const groups = results.reduce<{ name: string; items: ComboboxOption[] }[]>((acc, r) => {
    const g = r.group ?? '';
    const last = acc[acc.length - 1];
    if (last && last.name === g) last.items.push(r); else acc.push({ name: g, items: [r] });
    return acc;
  }, []);
  const status = open && query ? (results.length ? l.count(results.length) : emptyText) : message;

  return (
    <Field id={id} label={label} hideLabel={hideLabel} hint={hint} error={error} success={success} orientation={orientation} required={required} disabled={disabled} className={cx('rb-combobox', 'rb-multiselect', className)}>
      {({ id: fieldId, labelId, describedBy, invalid }) => (
        <div ref={root} className="rb-combobox__anchor">
          <div ref={control} className={cx('rb-control', `rb-control--${size}`, 'rb-multiselect__control', invalid && 'rb-control--error', !!success && !invalid && 'rb-control--success', disabled && 'rb-control--disabled')} onMouseDown={(e) => { if (e.target === e.currentTarget) { e.preventDefault(); input.current?.focus(); openList(); } }}>
            <div className="rb-multiselect__values">
              {chosen.map((o) => (
                <Tag key={o.value} size={TAG_SIZE[size]} className="rb-multiselect__tag" onRemove={disabled ? undefined : () => remove(o)} labels={{ remove: l.remove }}>{o.label}</Tag>
              ))}
              <input
                ref={input}
                id={fieldId}
                className="rb-control__input rb-multiselect__input"
                role="combobox"
                aria-expanded={open}
                aria-controls={`${base}-list`}
                aria-autocomplete="list"
                aria-activedescendant={current ? optId(current) : undefined}
                aria-invalid={invalid || undefined}
                aria-describedby={describedBy}
                autoComplete="off"
                placeholder={chosen.length ? undefined : placeholder}
                value={query}
                disabled={disabled}
                required={required && values.length === 0}
                onClick={openList}
                onChange={(e) => { setQuery(e.target.value); setActive(0); setOpen(true); }}
                onBlur={(e) => { if (!root.current?.contains(e.relatedTarget as Node)) close(); }}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') { e.preventDefault(); if (!open) openList(); else setActive((a) => (enabled.length ? (a + 1) % enabled.length : 0)); }
                  else if (e.key === 'ArrowUp') { e.preventDefault(); if (!open) openList(); else setActive((a) => (enabled.length ? (a - 1 + enabled.length) % enabled.length : 0)); }
                  else if (e.key === 'Home' && open) { e.preventDefault(); setActive(0); }
                  else if (e.key === 'End' && open) { e.preventDefault(); setActive(enabled.length - 1); }
                  else if (e.key === 'Enter' && open) { e.preventDefault(); toggle(current); }
                  else if (e.key === 'Escape') { if (open) { e.preventDefault(); e.stopPropagation(); close(); } }
                  else if (e.key === 'Backspace' && query === '' && chosen.length) { remove(chosen[chosen.length - 1]); }
                  else if (e.key === 'Tab' && open) { close(); }
                }}
              />
            </div>
            {name && values.map((v) => <input key={v} type="hidden" name={name} value={v} />)}
            <button type="button" tabIndex={-1} className="rb-combobox__toggle" aria-label={l.toggle} aria-expanded={open} aria-controls={`${base}-list`} disabled={disabled} onClick={() => { if (open) close(); else { openList(); input.current?.focus(); } }}>
              <ChevronDown aria-hidden="true" className={cx(open && 'is-open')} />
            </button>
          </div>
          {/* One live region that is always there: the number of results while you type, and what was added or removed. */}
          <p className="rb-visually-hidden" role="status">{status}</p>
          <div ref={list} id={`${base}-list`} role="listbox" aria-multiselectable="true" aria-labelledby={labelId} className="rb-combobox__list" hidden={!open}>
            {open && results.length === 0 && <p className="rb-combobox__empty" aria-hidden="true">{emptyText}</p>}
            {open && groups.map((g, gi) => (
              <div key={`${g.name}-${gi}`} role="group" aria-labelledby={g.name ? `${base}-g${gi}` : undefined} className="rb-combobox__group">
                {g.name && <div id={`${base}-g${gi}`} className="rb-combobox__group-label" role="presentation">{g.name}</div>}
                {g.items.map((o) => {
                  const on = values.includes(o.value);
                  return (
                    <div
                      key={o.value}
                      id={optId(o)}
                      role="option"
                      aria-selected={on}
                      aria-disabled={o.disabled || undefined}
                      className={cx('rb-combobox__option', o === current && 'is-active', on && 'is-selected', o.disabled && 'is-disabled')}
                      onMouseDown={(e) => e.preventDefault()}
                      onMouseMove={() => { const i = enabled.indexOf(o); if (i >= 0 && i !== active) setActive(i); }}
                      onClick={() => toggle(o)}
                    >
                      {o.icon && <span className="rb-combobox__option-icon" aria-hidden="true">{o.icon}</span>}
                      <span className="rb-combobox__option-label">{o.label}</span>
                      {on && <Check aria-hidden="true" className="rb-combobox__check" />}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      )}
    </Field>
  );
});
