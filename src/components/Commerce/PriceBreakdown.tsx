import { useEffect, useId, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import { CircleAlert, CircleCheck, Info, LoaderCircle } from 'lucide-react';
import { cx } from '../../utils/cx';
import { useLabels, useLocale } from '../../utils/locale';
import type { HeadingLevel } from '../../utils/useControlled';
import { formatMoney } from './Basics';
import './PriceBreakdown.css';

export type PriceBreakdownStatus = 'calculating' | 'indicative' | 'final' | 'unavailable';

export interface PriceBreakdownLine {
  label: ReactNode;
  /** Small text below the label, for example "2 colours, single-sided". */
  detail?: ReactNode;
  /** The amount. Formatted with currency and locale. */
  amount?: number;
  /** Text instead of an amount, for example "Free". */
  value?: ReactNode;
}

export interface PriceBreakdownLabels {
  title: string;
  calculating: string;
  indicative: string;
  final: string;
  unavailable: string;
  perPiece: string;
  /** Label of the main total. */
  total: string;
  /** The smaller line below the total, with the other VAT amount. */
  totalSecondary: (amount: string) => string;
  /** Read out when the price is ready or not available. */
  announce: (status: string, total: string) => string;
}
export const DEFAULT_PRICE_BREAKDOWN_LABELS: PriceBreakdownLabels = {
  title: 'Price',
  calculating: 'Calculating the price…',
  indicative: 'Indicative price',
  final: 'Final price',
  unavailable: 'No price for this combination',
  perPiece: 'Per piece',
  total: 'Total excl. VAT',
  totalSecondary: (amount) => `${amount} incl. VAT`,
  announce: (status, total) => (total ? `${status}: ${total}` : status),
};

export interface PriceBreakdownProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** How sure the price is. `calculating` keeps the last amounts in place, greyed, so nothing moves. */
  status: PriceBreakdownStatus;
  /**
   * One or two lines below the status. For indicative: the assumptions, like "Based on 1 colour, single-sided, 100 pieces."
   * For unavailable: what to do now.
   */
  detail?: ReactNode;
  /** What the price is made of. Hidden when unavailable. */
  lines?: PriceBreakdownLine[];
  perPiece?: number;
  total?: number;
  /** The other VAT amount, shown smaller below the total. */
  totalSecondary?: number;
  /** For example a Button "Request a quote" when unavailable. */
  actions?: ReactNode;
  /** Heading text. Default from labels.title. */
  title?: ReactNode;
  /** Level of the title. Default 2. */
  headingLevel?: HeadingLevel;
  currency?: string;
  /** Locale for the amounts. Default: the LocaleProvider, else en-US. */
  locale?: string;
  labels?: Partial<PriceBreakdownLabels>;
}

const ICONS = { calculating: LoaderCircle, indicative: Info, final: CircleCheck, unavailable: CircleAlert } as const;

/**
 * What a configured product costs and what the price is made of. The status says how sure the price is, with the
 * assumptions in text. Use it next to a StepList in a configurator, or in a quote.
 */
export function PriceBreakdown({ status, detail, lines = [], perPiece, total, totalSecondary, actions, title, headingLevel = 2, currency = 'EUR', locale: localeProp, labels, className, ...rest }: PriceBreakdownProps) {
  const locale = useLocale(localeProp);
  const l = useLabels('priceBreakdown', DEFAULT_PRICE_BREAKDOWN_LABELS, labels);
  const id = useId();
  const H = `h${headingLevel}` as 'h2';
  const money = (n: number) => formatMoney(n, currency, locale);
  const Icon = ICONS[status];
  const showPrice = status !== 'unavailable';
  // Read out the result, not the calculating step and not the first render.
  const [message, setMessage] = useState('');
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (status === 'calculating') return;
    setMessage(l.announce(l[status], status !== 'unavailable' && total != null ? money(total) : ''));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, total]);
  return (
    <section className={cx('rb-price-breakdown', `rb-price-breakdown--${status}`, className)} aria-labelledby={id} aria-busy={status === 'calculating' || undefined} {...rest}>
      <H id={id} className="rb-price-breakdown__title">{title ?? l.title}</H>
      <div className="rb-price-breakdown__status">
        <Icon className="rb-price-breakdown__status-icon" aria-hidden="true" />
        <div className="rb-price-breakdown__status-text">
          <p className="rb-price-breakdown__status-label">{l[status]}</p>
          {detail != null && detail !== false && <p className="rb-price-breakdown__detail">{detail}</p>}
        </div>
      </div>
      {showPrice && lines.length > 0 && (
        <dl className="rb-price-breakdown__lines">
          {lines.map((line, i) => (
            <div key={i} className="rb-price-breakdown__line">
              <dt>
                <span className="rb-price-breakdown__label">{line.label}</span>
                {line.detail != null && line.detail !== false && <span className="rb-price-breakdown__line-detail">{line.detail}</span>}
              </dt>
              <dd className="rb-price-breakdown__value">{line.value ?? (line.amount != null ? money(line.amount) : null)}</dd>
            </div>
          ))}
        </dl>
      )}
      {showPrice && (perPiece != null || total != null) && (
        <dl className="rb-price-breakdown__totals">
          {perPiece != null && <div className="rb-price-breakdown__line"><dt>{l.perPiece}</dt><dd className="rb-price-breakdown__value">{money(perPiece)}</dd></div>}
          {total != null && <div className="rb-price-breakdown__line rb-price-breakdown__line--total"><dt>{l.total}</dt><dd className="rb-price-breakdown__value">{money(total)}</dd></div>}
        </dl>
      )}
      {showPrice && totalSecondary != null && <p className="rb-price-breakdown__secondary rb-price-breakdown__value">{l.totalSecondary(money(totalSecondary))}</p>}
      {actions != null && actions !== false && <div className="rb-price-breakdown__actions">{actions}</div>}
      <span className="rb-visually-hidden" role="status">{message}</span>
    </section>
  );
}
