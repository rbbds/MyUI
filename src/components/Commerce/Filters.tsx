import { useId, useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { cx } from '../../utils/cx';
import { useLabels } from '../../utils/locale';
import { useControlled, type HeadingLevel } from '../../utils/useControlled';
import { Button } from '../Button/Button';
import { Checkbox, CheckboxGroup } from '../Selection/Checkbox';
import { Tag } from '../Display/Display';
import './Commerce.css';

/* ---------- Filter group ---------- */
export interface FilterOption {
  value: string;
  label: string;
  count?: number;
  disabled?: boolean;
  /** A CSS color. When options have a swatch, the group shows color swatches (checkboxes) instead of a list. */
  swatch?: string;
}
export interface FilterGroupLabels { showLess: string; showAll: (count: number) => string }
export const DEFAULT_FILTER_GROUP_LABELS: FilterGroupLabels = { showLess: 'Show less', showAll: (count) => `Show all ${count}` };
export interface FilterGroupProps {
  title: string;
  options?: FilterOption[];
  /** Selected values (checkbox list). */
  value?: string[];
  defaultValue?: string[];
  /** Called with the new selection. */
  onValueChange?: (value: string[]) => void;
  /** @deprecated Use onValueChange. Removed in 2.0.0. */
  onChange?: (value: string[]) => void;
  /** Show this many options; the rest behind "Show more". */
  limit?: number;
  defaultOpen?: boolean;
  /** Heading level of the title. Default 3 (under an h2 such as "Filters"). */
  headingLevel?: HeadingLevel;
  /** Custom content instead of the checkbox list, e.g. a RangeSlider. */
  children?: ReactNode;
  className?: string;
  labels?: Partial<FilterGroupLabels>;
}

/** Collapsible filter section with a checkbox list (or custom content). Stack several in a filter panel. */
export function FilterGroup({ title, options = [], value: valueProp, defaultValue = [], onValueChange, onChange, limit = 6, defaultOpen = true, headingLevel = 3, children, labels, className }: FilterGroupProps) {
  const l = useLabels('filterGroup', DEFAULT_FILTER_GROUP_LABELS, labels);
  const H = `h${headingLevel}` as 'h3';
  const [open, setOpen] = useState(defaultOpen);
  const [all, setAll] = useState(false);
  const id = useId();
  const shown = all ? options : options.slice(0, limit);
  const [value, setValue] = useControlled(valueProp, defaultValue, (v) => { onValueChange?.(v); onChange?.(v); });
  const toggle = (v: string) => setValue(value.includes(v) ? value.filter((x) => x !== v) : [...value, v]);
  return (
    <div className={cx('rb-filter', className)}>
      <H className="rb-filter__heading">
        <button type="button" className="rb-filter__trigger" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          <span className="rb-filter__title">{title}{value.length > 0 && <> <span className="rb-filter__selected">({value.length})</span></>}</span>
          <ChevronDown aria-hidden="true" className={cx(open && 'is-open')} />
        </button>
      </H>
      <div id={id} className="rb-filter__panel" hidden={!open}>
        {children ?? (options.some((o) => o.swatch) ? (
          <div className="rb-filter__list">
            <fieldset className="rb-filter__swatches">
              <legend className="rb-visually-hidden">{title}</legend>
              {shown.map((o) => (
                <label key={o.value} className={cx('rb-filter__swatch', o.disabled && 'is-disabled')}>
                  <input type="checkbox" className="rb-filter__swatch-input" checked={value.includes(o.value)} disabled={o.disabled} onChange={() => toggle(o.value)} />
                  <span className="rb-filter__swatch-color" style={{ ['--_c' as string]: o.swatch }} aria-hidden="true" />
                  <span className="rb-filter__swatch-name">{o.label}{o.count !== undefined && <> <span className="rb-filter__count">{o.count}</span></>}</span>
                </label>
              ))}
            </fieldset>
            {options.length > limit && (
              <Button hierarchy="link" size="sm" onClick={() => setAll(!all)}>{all ? l.showLess : l.showAll(options.length)}</Button>
            )}
          </div>
        ) : (
          <div className="rb-filter__list">
            <CheckboxGroup legend={title} hideLegend>
              {shown.map((o) => (
                <Checkbox
                  key={o.value}
                  checked={value.includes(o.value)}
                  disabled={o.disabled}
                  onChange={() => toggle(o.value)}
                  label={<>{o.label}{o.count !== undefined && <> <span className="rb-filter__count">{o.count}</span></>}</>}
                />
              ))}
            </CheckboxGroup>
            {options.length > limit && (
              <Button hierarchy="link" size="sm" onClick={() => setAll(!all)}>{all ? l.showLess : l.showAll(options.length)}</Button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Active filters ---------- */
export interface ActiveFilter { id: string; label: string }
export interface ActiveFiltersProps {
  filters: ActiveFilter[];
  onRemove: (id: string) => void;
  onClear?: () => void;
  /** Result count, announced politely when it changes. */
  resultCount?: number;
  labels?: Partial<ActiveFiltersLabels>;
  className?: string;
}
export interface ActiveFiltersLabels { results: (count: number) => string; list: string; remove: (label: string) => string; clearAll: string }
export const DEFAULT_ACTIVE_FILTERS_LABELS: ActiveFiltersLabels = {
  results: (count) => `${count} ${count === 1 ? 'product' : 'products'}`,
  list: 'Active filters', remove: (label) => `Remove filter ${label}`, clearAll: 'Clear all',
};

/** Chosen filters as removable Tags, with "Clear all" and the number of results. */
export function ActiveFilters({ filters, onRemove, onClear, resultCount, labels, className }: ActiveFiltersProps) {
  const l = useLabels('activeFilters', DEFAULT_ACTIVE_FILTERS_LABELS, labels);
  return (
    <div className={cx('rb-active-filters', className)}>
      {resultCount !== undefined && <p className="rb-active-filters__count" role="status">{l.results(resultCount)}</p>}
      {filters.length > 0 && (
        <ul className="rb-active-filters__list" aria-label={l.list}>
          {filters.map((f) => <li key={f.id}><Tag onRemove={() => onRemove(f.id)} labels={{ remove: () => l.remove(f.label) }}>{f.label}</Tag></li>)}
          {onClear && <li><Button hierarchy="link" size="sm" onClick={onClear}>{l.clearAll}</Button></li>}
        </ul>
      )}
    </div>
  );
}
