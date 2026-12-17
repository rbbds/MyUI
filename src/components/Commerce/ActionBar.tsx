import { useEffect, useLayoutEffect, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import { LoaderCircle } from 'lucide-react';
import { cx } from '../../utils/cx';
import { useLabels, useLocale } from '../../utils/locale';
import { formatMoney } from './Basics';
import './ActionBar.css';

export type ActionBarStatus = 'ready' | 'incomplete' | 'calculating' | 'unavailable';

export interface ActionBarLabels {
  /** Name of the bar for screen readers. */
  region: string;
  ready: string;
  incomplete: string;
  calculating: string;
  unavailable: string;
}
export const DEFAULT_ACTION_BAR_LABELS: ActionBarLabels = {
  region: 'Total and action',
  ready: 'Total excl. VAT',
  incomplete: 'Indicative total',
  calculating: 'Calculating…',
  unavailable: 'No price for this combination',
};

export interface ActionBarProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * ready: the price is final. incomplete: choices are still open, the amount is indicative.
   * calculating: the last amount stays, greyed. unavailable: no amount.
   */
  status: ActionBarStatus;
  /** Text above the amount. Default from labels per status. */
  label?: ReactNode;
  amount?: number;
  /** Short text after the label, for example "choose a logo first". One line, cut off when it does not fit. */
  hint?: ReactNode;
  /**
   * The main action, usually one Button. Keep it enabled when choices are still open: on click, open the step that
   * is missing and say what to do. While the action runs, give the Button `loading`.
   */
  actions: ReactNode;
  /** Fixed to the bottom of the screen (default). Off: in the flow, for example in a story or a panel. */
  fixed?: boolean;
  /** Only on small screens, below 900px (default). The page shows the price next to the steps on wider screens. */
  smallScreensOnly?: boolean;
  currency?: string;
  locale?: string;
  labels?: Partial<ActionBarLabels>;
}

/** True while a text field has focus and the visual viewport is clearly smaller than the window: the on-screen keyboard is open. */
function useKeyboardOpen() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    const editable = () => { const a = document.activeElement; return a instanceof HTMLElement && (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) && !/^(checkbox|radio|button|submit|range|color|file)$/.test((a as HTMLInputElement).type ?? ''); };
    const check = () => setOpen(editable() && vv.height < window.innerHeight * 0.75);
    vv.addEventListener('resize', check);
    document.addEventListener('focusin', check);
    document.addEventListener('focusout', check);
    return () => { vv.removeEventListener('resize', check); document.removeEventListener('focusin', check); document.removeEventListener('focusout', check); };
  }, []);
  return open;
}

/**
 * A bar fixed at the bottom of a small screen with the total and the main action, for a product configurator or a
 * long form. It reserves its own height in the page, so it never covers the last content, and it hides while the
 * on-screen keyboard is open.
 */
export function ActionBar({ status, label, amount, hint, actions, fixed = true, smallScreensOnly = true, currency = 'EUR', locale: localeProp, labels, className, style, ...rest }: ActionBarProps) {
  const locale = useLocale(localeProp);
  const l = useLabels('actionBar', DEFAULT_ACTION_BAR_LABELS, labels);
  const keyboard = useKeyboardOpen();
  const bar = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  useLayoutEffect(() => {
    const el = bar.current;
    if (!el || !fixed) return;
    setHeight(el.offsetHeight);
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => setHeight(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, [fixed]);
  const showAmount = status !== 'unavailable' && amount != null;
  return (
    <>
      {fixed && <div className={cx('rb-action-bar-spacer', smallScreensOnly && 'rb-action-bar--small-only')} style={{ height }} aria-hidden="true" />}
      <div
        ref={bar}
        role="region"
        aria-label={l.region}
        aria-busy={status === 'calculating' || undefined}
        className={cx('rb-action-bar', `rb-action-bar--${status}`, fixed && 'rb-action-bar--fixed', smallScreensOnly && 'rb-action-bar--small-only', keyboard && 'is-keyboard-open', className)}
        style={style}
        {...rest}
      >
        <div className="rb-action-bar__summary">
          <p className="rb-action-bar__label-row">
            {status === 'calculating' && <LoaderCircle className="rb-action-bar__icon" aria-hidden="true" />}
            <span className="rb-action-bar__label">{label ?? l[status]}</span>
            {hint != null && hint !== false && <span className="rb-action-bar__hint">{hint}</span>}
          </p>
          {showAmount && <p className="rb-action-bar__amount">{formatMoney(amount, currency, locale)}</p>}
        </div>
        <div className="rb-action-bar__actions">{actions}</div>
      </div>
    </>
  );
}
