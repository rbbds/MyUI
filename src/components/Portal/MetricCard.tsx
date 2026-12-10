import { useId, type HTMLAttributes, type ReactNode } from 'react';
import { ArrowDown, ArrowUp, Minus } from 'lucide-react';
import { cx } from '../../utils/cx';
import { useLabels } from '../../utils/locale';
import './Portal.css';

export type MetricTrend = 'up' | 'down' | 'neutral';

export interface MetricCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** What is measured, e.g. "Total revenue". */
  label: ReactNode;
  /** The number, already formatted, e.g. "€ 24.580". */
  value: ReactNode;
  /** Change versus the previous period, including the sign, e.g. "+12.4%". */
  delta?: ReactNode;
  /** Colour and arrow of the delta. Up is not always good (costs): pick what the change means. */
  trend?: MetricTrend;
  /** Context of the delta, e.g. "vs last month". */
  meta?: ReactNode;
  /** Usually <FeaturedIcon size="sm" icon={…} />. */
  icon?: ReactNode;
  /** Menu button, e.g. a DropdownMenu trigger. */
  menu?: ReactNode;
  /** Link or button at the bottom, e.g. <Button hierarchy="link" size="sm">View details</Button>. */
  footer?: ReactNode;
  /** Small line of recent values below the change, oldest first. Only a picture: say what it shows in meta or delta. */
  sparkline?: number[];
  /** Screen reader words for the trend. */
  labels?: Partial<Record<MetricTrend, string>>;
  /** @deprecated Use labels. Removed in 2.0.0. */
  trendLabels?: Record<MetricTrend, string>;
}

const ICON = { up: ArrowUp, down: ArrowDown, neutral: Minus };
export const DEFAULT_METRIC_CARD_LABELS: Record<MetricTrend, string> = { up: 'Up', down: 'Down', neutral: 'No change' };

/** KPI tile: label, value and the change versus the previous period. */
/** The line fills the width; the top and the bottom of the range touch the edges. */
function Sparkline({ values }: { values: number[] }) {
  const min = Math.min(...values), max = Math.max(...values);
  const pts = values.map((v, i) => [(i / (values.length - 1)) * 100, max > min ? 100 - ((v - min) / (max - min)) * 100 : 50]);
  const line = pts.map(([x, y]) => `${x},${y}`).join(' ');
  return (
    <svg className="rb-metric__sparkline" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <polygon className="rb-metric__sparkline-fill" points={`0,100 ${line} 100,100`} />
      <polyline className="rb-metric__sparkline-line" points={line} />
    </svg>
  );
}

export function MetricCard({ label, value, delta, trend = 'neutral', meta, icon, menu, footer, sparkline, labels, trendLabels, className, ...rest }: MetricCardProps) {
  const l = useLabels('metricCard', DEFAULT_METRIC_CARD_LABELS, labels, trendLabels);
  const labelId = useId();
  const Icon = ICON[trend];
  return (
    <div role="group" aria-labelledby={labelId} className={cx('rb-metric', className)} {...rest}>
      <div className="rb-metric__header">
        {icon}
        <p id={labelId} className="rb-metric__label">{label}</p>
        {menu && <div className="rb-metric__menu">{menu}</div>}
      </div>
      <p className="rb-metric__value">{value}</p>
      {(delta || meta) && (
        <p className="rb-metric__delta">
          {delta && (
            <span className={cx('rb-metric__trend', `rb-metric__trend--${trend}`)}>
              <Icon aria-hidden="true" />
              <span className="rb-visually-hidden">{l[trend]}: </span>
              {delta}
            </span>
          )}
          {meta && <span className="rb-metric__meta">{meta}</span>}
        </p>
      )}
      {sparkline && sparkline.length > 1 && <Sparkline values={sparkline} />}
      {footer && <div className="rb-metric__footer">{footer}</div>}
    </div>
  );
}
