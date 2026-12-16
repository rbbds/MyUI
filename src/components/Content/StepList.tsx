import { createContext, useCallback, useContext, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import { Check, ChevronDown, CircleAlert, LoaderCircle, Lock, RefreshCw, TriangleAlert, type LucideIcon } from 'lucide-react';
import { cx } from '../../utils/cx';
import { useLabels } from '../../utils/locale';
import { useControlled, type HeadingLevel } from '../../utils/useControlled';
import './StepList.css';

export type StepStatus = 'todo' | 'current' | 'complete' | 'warning' | 'error' | 'review' | 'loading' | 'disabled' | 'locked';

export interface StepListLabels extends Record<StepStatus, string> {
  /** Read out when the status of a step changes. */
  announce: (title: string, status: string) => string;
}
export const DEFAULT_STEP_LIST_LABELS: StepListLabels = {
  todo: 'to do',
  current: 'current step',
  complete: 'completed',
  warning: 'needs attention',
  error: 'not valid',
  review: 'choose again',
  loading: 'busy',
  disabled: 'not available yet',
  locked: 'locked',
  announce: (title, status) => `${title}: ${status}.`,
};

interface StepListContext {
  open: string[];
  toggle: (id: string) => void;
  base: string;
  H: 'h3';
  labels: StepListLabels;
  announce: (text: string) => void;
}
const Ctx = createContext<StepListContext | null>(null);

export interface StepListProps extends Omit<HTMLAttributes<HTMLOListElement>, 'defaultValue' | 'onChange'> {
  /** Ids of the open steps. Leave out to let the list keep its own state. */
  value?: string[];
  defaultValue?: string[];
  /** Called with the ids that are open after a click on a step header. */
  onValueChange?: (open: string[]) => void;
  /** More than one step open at a time. Off by default: opening a step closes the other. */
  allowMultiple?: boolean;
  /** Level of the step headings. Default 3. */
  headingLevel?: HeadingLevel;
  labels?: Partial<StepListLabels>;
  /** StepListItem elements. */
  children: ReactNode;
}

const SNAPSHOT_MAX_AGE = 1000;
function scrollParent(el: HTMLElement): HTMLElement | Window {
  for (let p = el.parentElement; p; p = p.parentElement) {
    const o = getComputedStyle(p).overflowY;
    if ((o === 'auto' || o === 'scroll') && p.scrollHeight > p.clientHeight) return p;
  }
  return window;
}

/**
 * A list of collapsible steps with a status per step. All steps are in the page from the start, so people (and tools
 * that read the page) see how much is coming. Choosing something inside a step never moves the page: a step only opens
 * or closes on a click on a header, or when you change `value`.
 */
export function StepList({ value, defaultValue, onValueChange, allowMultiple = false, headingLevel = 3, labels, className, children, ...rest }: StepListProps) {
  const [open, setOpen] = useControlled(value, defaultValue ?? [], onValueChange);
  const base = useId();
  const l = useLabels('stepList', DEFAULT_STEP_LIST_LABELS, labels);
  const root = useRef<HTMLOListElement>(null);
  const [message, setMessage] = useState('');
  const announce = useCallback((text: string) => setMessage(text), []);
  const toggle = useCallback((id: string) => setOpen(open.includes(id) ? open.filter((x) => x !== id) : allowMultiple ? [...open, id] : [id]), [open, allowMultiple, setOpen]);

  // Where each header was at the start of the last interaction, to keep the newly opened header in place.
  const snapshot = useRef<{ at: number; tops: Map<string, number> } | null>(null);
  const measure = () => {
    const tops = new Map<string, number>();
    root.current?.querySelectorAll<HTMLElement>(':scope > .rb-step-item').forEach((li) => {
      const trigger = li.querySelector<HTMLElement>('.rb-step-item__trigger');
      if (li.dataset.stepId && trigger) tops.set(li.dataset.stepId, trigger.getBoundingClientRect().top);
    });
    snapshot.current = { at: Date.now(), tops };
  };

  const previous = useRef(open);
  useLayoutEffect(() => {
    const before = previous.current;
    previous.current = open;
    const list = root.current;
    if (!list || before === open) return;
    const openedId = open.find((id) => !before.includes(id));
    const closedId = before.find((id) => !open.includes(id));
    const item = (id: string | undefined) => (id ? Array.from(list.querySelectorAll<HTMLElement>(':scope > .rb-step-item')).find((li) => li.dataset.stepId === id) : undefined);
    const opened = item(openedId)?.querySelector<HTMLElement>('.rb-step-item__trigger');
    // 1. Keep the header of the opened step where it was: closing a step above it would move it away.
    const snap = snapshot.current;
    snapshot.current = null;
    if (opened && openedId && snap && Date.now() - snap.at < SNAPSHOT_MAX_AGE && snap.tops.has(openedId)) {
      const delta = opened.getBoundingClientRect().top - (snap.tops.get(openedId) as number);
      if (Math.abs(delta) > 0.5) scrollParent(list).scrollBy({ top: delta, behavior: 'instant' as ScrollBehavior });
    }
    // 2. Focus was inside a panel that is now closed (for example on a Next button): move it to a header.
    const active = document.activeElement;
    const lost = active instanceof HTMLElement && active !== document.body && list.contains(active) && active.closest('.rb-step-item__panel[hidden]');
    if (lost) (opened ?? item(closedId)?.querySelector<HTMLElement>('.rb-step-item__trigger'))?.focus({ preventScroll: true });
  }, [open]);

  const ctx = useMemo<StepListContext>(() => ({ open, toggle, base, H: `h${headingLevel}` as 'h3', labels: l, announce }), [open, toggle, base, headingLevel, l, announce]);
  return (
    <Ctx.Provider value={ctx}>
      <ol ref={root} className={cx('rb-step-list', className)} onPointerDownCapture={measure} onKeyDownCapture={measure} {...rest}>
        {children}
      </ol>
      <div className="rb-visually-hidden" role="status">{message}</div>
    </Ctx.Provider>
  );
}

const ICONS: Partial<Record<StepStatus, LucideIcon>> = { complete: Check, warning: TriangleAlert, error: CircleAlert, review: RefreshCw, loading: LoaderCircle, locked: Lock };

export interface StepListItemProps extends Omit<HTMLAttributes<HTMLLIElement>, 'title' | 'id'> {
  /** Stable id of the step: used in `value` of the StepList and as `data-step-id`. Do not derive it from the position. */
  id: string;
  title: ReactNode;
  /** `todo` by default. `disabled` cannot be opened; give the reason in `message`. `locked` opens, with content that cannot be changed. */
  status?: StepStatus;
  /** The chosen value, shown under the title, also when the step is closed. */
  summary?: ReactNode;
  /** One line that explains the status: what is wrong, what to do, or why the step is locked. */
  message?: ReactNode;
  /** Right of the title, for example a price effect. Text, Price or Badge: nothing clickable, it sits inside the header button. */
  aside?: ReactNode;
  /** Below the content, for example a Button that opens the next step. */
  footer?: ReactNode;
  /** The choices of this step. Stays in the page when the step is closed. */
  children?: ReactNode;
}

/** One step in a StepList. */
export function StepListItem({ id, title, status = 'todo', summary, message, aside, footer, className, children, ...rest }: StepListItemProps) {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('StepListItem must be used inside a StepList.');
  const { H, labels: l, announce } = ctx;
  const disabled = status === 'disabled';
  const isOpen = !disabled && ctx.open.includes(id);
  const Icon = ICONS[status];
  const titleRef = useRef<HTMLSpanElement>(null);
  const messageRef = useRef<HTMLSpanElement>(null);
  const messageText = typeof message === 'string' || typeof message === 'number' ? String(message) : undefined;
  // Tell assistive technology when the status or its message changes, not on the first render.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const text = [l.announce(titleRef.current?.textContent ?? '', l[status]), messageRef.current?.textContent].filter(Boolean).join(' ');
    announce(text);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, messageText]);
  const panelId = `${ctx.base}-${id}`;
  const buttonId = panelId + '-btn';
  const titleId = panelId + '-title';
  return (
    <li className={cx('rb-step-item', `rb-step-item--${status}`, isOpen && 'is-open', className)} data-step-id={id} data-status={status} aria-busy={status === 'loading' || undefined} {...rest}>
      <H className="rb-step-item__heading">
        <button type="button" id={buttonId} className="rb-step-item__trigger" aria-expanded={isOpen} aria-controls={panelId} aria-disabled={disabled || undefined} onClick={() => { if (!disabled) ctx.toggle(id); }}>
          <span className="rb-step-item__indicator" aria-hidden="true">{Icon && <Icon />}</span>
          <span className="rb-step-item__text">
            <span className="rb-step-item__title"><span ref={titleRef} id={titleId}>{title}</span><span className="rb-visually-hidden">{l[status]}.</span></span>
            {summary != null && summary !== false && <span className="rb-step-item__summary">{summary}</span>}
            {message != null && message !== false && <span ref={messageRef} className="rb-step-item__message">{message}</span>}
          </span>
          {aside != null && aside !== false && <span className="rb-step-item__aside">{aside}</span>}
          <ChevronDown className="rb-step-item__chevron" aria-hidden="true" />
        </button>
      </H>
      <div id={panelId} role="group" aria-labelledby={titleId} hidden={!isOpen} className="rb-step-item__panel">
        {children}
        {footer != null && footer !== false && <div className="rb-step-item__footer">{footer}</div>}
      </div>
    </li>
  );
}
