import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { useLabels } from '../../utils/locale';
import './Chart.css';

export interface ChartSeries {
  label: string;
  /** One value per category, in the same order. */
  values: number[];
}
export interface ChartSegment {
  label: string;
  value: number;
  /** "Other": gets the neutral remainder color. Put it last. */
  remainder?: boolean;
}
export interface ChartLabels {
  /** Header of the first column in the data table for screen readers (line and bar). */
  category: string;
  /** Header of the first column in the data table for screen readers (stacked bar and donut). */
  item: string;
  /** Header of the value column. */
  value: string;
  /** Header of the share column. */
  share: string;
  /** Header of the total column (stacked column). */
  total: string;
}
export const DEFAULT_CHART_LABELS: ChartLabels = { category: 'Category', item: 'Item', value: 'Value', share: 'Share', total: 'Total' };

interface ChartBaseProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** What the chart shows, in one or two sentences. Screen readers get this text with a table of the numbers. Required. */
  summary: string;
  /** Visible line above the chart that says what you see, with the unit. */
  description?: ReactNode;
  /** Visible line below the chart: where the numbers come from. */
  source?: ReactNode;
  /** Show the legend. Default true. A progress chart has none. */
  legend?: boolean;
  /** How a number is written, for example with a currency. Default: the plain number. */
  formatValue?: (value: number) => string;
  labels?: Partial<ChartLabels>;
}
export type ChartProps = ChartBaseProps & (
  | { type: 'line' | 'area' | 'bar' | 'stacked-column'; categories: string[]; series: ChartSeries[]; /** Top of the y-axis. Default: a round number above the highest value (for stacked columns: the highest total). */ max?: number }
  | { type: 'stacked-bar' | 'donut' | 'pie'; segments: ChartSegment[]; /** Text in the middle of the donut, for example the total. Not used by pie. */ total?: ReactNode }
  | { type: 'progress'; value: number; /** Default 100. */ max?: number; /** Text next to the value, for example "of the yearly target". */ valueLabel?: ReactNode; minLabel?: ReactNode; maxLabel?: ReactNode }
);

/** MyUI has six series colors. A seventh series and "Other" get the remainder color. */
const MAX_SERIES = 6;
const TICKS = 4;
const colorClass = (index: number, remainder?: boolean) => (remainder || index >= MAX_SERIES ? 'rb-chart__sr' : `rb-chart__s${index + 1}`);
const niceMax = (value: number) => {
  if (value <= 0) return 1;
  const pow = 10 ** Math.floor(Math.log10(value));
  const step = [1, 2, 2.5, 5, 10].find((s) => s * pow >= value) ?? 10;
  return step * pow;
};
const pct = (part: number, whole: number) => (whole > 0 ? Math.min(100, Math.max(0, (part / whole) * 100)) : 0);
const percentText = (part: number, whole: number) => `${Math.round(pct(part, whole))}%`;

function Legend({ items, vertical }: { items: { label: string; remainder?: boolean }[]; vertical?: boolean }) {
  return (
    <ul className={cx('rb-chart__legend', vertical && 'rb-chart__legend--vertical')} aria-hidden="true">
      {items.map((it, k) => (
        <li key={k} className={cx('rb-chart__legend-item', colorClass(k, it.remainder))}>
          <span className="rb-chart__swatch" />
          {it.label}
        </li>
      ))}
    </ul>
  );
}

/**
 * Numbers as a picture: a line, an area, bars, stacked columns, a stacked bar, a donut, a pie or progress toward a target. Plain HTML, CSS and SVG, no chart library.
 * The picture is hidden from screen readers. They get the `summary` and a table with the same numbers.
 */
export function Chart(props: ChartProps) {
  const { summary, description, source, legend = true, formatValue = String, labels, className } = props;
  const l = useLabels('chart', DEFAULT_CHART_LABELS, labels);
  let body: ReactNode = null;
  let table: ReactNode = null;
  let rest: HTMLAttributes<HTMLElement> = {};

  if (props.type === 'line' || props.type === 'area' || props.type === 'bar' || props.type === 'stacked-column') {
    const { type, categories, series, max: maxProp, summary: _s, description: _d, source: _so, legend: _l, formatValue: _f, labels: _la, className: _c, ...other } = props;
    rest = other;
    const n = categories.length;
    const stacked = type === 'stacked-column';
    const totals = categories.map((_, i) => series.reduce((a, s) => a + Math.max(0, s.values[i] ?? 0), 0));
    const top = maxProp ?? niceMax(Math.max(0, ...(stacked ? totals : series.flatMap((s) => s.values))));
    const x = (i: number) => ((i + 0.5) / n) * 100;
    const ticks = Array.from({ length: TICKS + 1 }, (_, k) => formatValue((top * (TICKS - k)) / TICKS));
    body = (
      <>
        <div className="rb-chart__plot" aria-hidden="true">
          <div className="rb-chart__y">{ticks.map((t, k) => <span key={k}>{t}</span>)}</div>
          <div className="rb-chart__area" style={{ '--_ticks': TICKS } as CSSProperties}>
            {type === 'bar' ? (
              <div className="rb-chart__cols">
                {categories.map((_, i) => (
                  <div key={i} className="rb-chart__col">
                    {series.map((s, k) => <span key={k} className={cx('rb-chart__bar', colorClass(k))} style={{ '--_h': `${pct(s.values[i] ?? 0, top)}%` } as CSSProperties} />)}
                  </div>
                ))}
              </div>
            ) : stacked ? (
              <div className="rb-chart__cols">
                {categories.map((_, i) => (
                  <div key={i} className="rb-chart__col">
                    {/* Series 1 at the bottom. Each part is a share of the column, which has the height of the total. */}
                    <div className="rb-chart__column" style={{ '--_h': `${pct(totals[i], top)}%` } as CSSProperties}>
                      {series.map((s, k) => <span key={k} className={cx('rb-chart__part', colorClass(k))} style={{ flexGrow: Math.max(0, s.values[i] ?? 0) }} />)}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <>
                <svg className="rb-chart__lines" viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false">
                  {type === 'area' && series.map((s, k) => (
                    <polygon key={`f${k}`} className={cx('rb-chart__fill-area', colorClass(k))} points={[`${x(0)},100`, ...s.values.slice(0, n).map((v, i) => `${x(i)},${100 - pct(v, top)}`), `${x(Math.min(n, s.values.length) - 1)},100`].join(' ')} />
                  ))}
                  {series.map((s, k) => (
                    <polyline key={k} className={colorClass(k)} points={s.values.slice(0, n).map((v, i) => `${x(i)},${100 - pct(v, top)}`).join(' ')} />
                  ))}
                </svg>
                {series.map((s, k) => s.values.slice(0, n).map((v, i) => (
                  <span key={`${k}-${i}`} className={cx('rb-chart__point', colorClass(k))} style={{ '--_x': `${x(i)}%`, '--_y': `${100 - pct(v, top)}%` } as CSSProperties} />
                )))}
              </>
            )}
          </div>
          <div className="rb-chart__x">{categories.map((c, i) => <span key={i}>{c}</span>)}</div>
        </div>
        {legend && <Legend items={series} />}
      </>
    );
    table = (
      <table className="rb-visually-hidden">
        <caption>{summary}</caption>
        <thead><tr><th scope="col">{l.category}</th>{series.map((s, k) => <th key={k} scope="col">{s.label}</th>)}{stacked && <th scope="col">{l.total}</th>}</tr></thead>
        <tbody>
          {categories.map((c, i) => (
            <tr key={i}><th scope="row">{c}</th>{series.map((s, k) => <td key={k}>{formatValue(s.values[i] ?? 0)}</td>)}{stacked && <td>{formatValue(totals[i])}</td>}</tr>
          ))}
        </tbody>
      </table>
    );
  } else if (props.type === 'stacked-bar' || props.type === 'donut' || props.type === 'pie') {
    const { type, segments, total, summary: _s, description: _d, source: _so, legend: _l, formatValue: _f, labels: _la, className: _c, ...other } = props;
    rest = other;
    const sum = segments.reduce((a, s) => a + Math.max(0, s.value), 0);
    if (type === 'stacked-bar') {
      body = (
        <>
          <div className="rb-chart__stack" aria-hidden="true">
            {segments.map((s, k) => <span key={k} className={cx('rb-chart__segment', colorClass(k, s.remainder))} style={{ flexGrow: Math.max(0, s.value) }} />)}
          </div>
          {legend && <Legend items={segments} />}
        </>
      );
    } else {
      // Arcs on a circle in a 100 by 100 box. The stroke is the ring; the gap between segments is drawn on top.
      // Donut: radius 40 with a stroke of 16. Pie: radius 25 with a stroke of 50, which fills the circle.
      const pie = type === 'pie';
      const R = pie ? 25 : 40, C = 2 * Math.PI * R;
      let offset = 0;
      body = (
        <div className="rb-chart__donut-row">
          <div className={cx('rb-chart__donut', pie && 'rb-chart__donut--pie')} aria-hidden="true">
            <svg viewBox="0 0 100 100" focusable="false">
              {segments.map((s, k) => {
                const len = sum > 0 ? (Math.max(0, s.value) / sum) * C : 0;
                const el = <circle key={k} className={colorClass(k, s.remainder)} cx="50" cy="50" r={R} strokeDasharray={`${len} ${C - len}`} strokeDashoffset={-offset} />;
                offset += len;
                return el;
              })}
              {segments.length > 1 && segments.map((_, k) => {
                const before = segments.slice(0, k).reduce((a, s) => a + Math.max(0, s.value), 0);
                const angle = sum > 0 ? (before / sum) * 360 : 0;
                // The arcs start at 3 o'clock (angle 0 of a circle in SVG), so the gap lines point that way too.
                return <line key={`g${k}`} className="rb-chart__gap" x1={pie ? 50 : 76} y1="50" x2="100" y2="50" transform={`rotate(${angle} 50 50)`} />;
              })}
            </svg>
            {!pie && total != null && <span className="rb-chart__total">{total}</span>}
          </div>
          {legend && <Legend items={segments} vertical />}
        </div>
      );
    }
    table = (
      <table className="rb-visually-hidden">
        <caption>{summary}</caption>
        <thead><tr><th scope="col">{l.item}</th><th scope="col">{l.value}</th><th scope="col">{l.share}</th></tr></thead>
        <tbody>{segments.map((s, k) => <tr key={k}><th scope="row">{s.label}</th><td>{formatValue(s.value)}</td><td>{percentText(s.value, sum)}</td></tr>)}</tbody>
      </table>
    );
  } else if (props.type === 'progress') {
    const { type: _t, value, max = 100, valueLabel, minLabel, maxLabel, summary: _s, description: _d, source: _so, legend: _l, formatValue: _f, labels: _la, className: _c, ...other } = props;
    rest = other;
    body = (
      <div className="rb-chart__progress">
        <p className="rb-chart__value-row" aria-hidden="true"><span className="rb-chart__value">{percentText(value, max)}</span>{valueLabel && <span>{valueLabel}</span>}</p>
        <div className="rb-chart__track" role="meter" aria-label={summary} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-valuetext={`${formatValue(value)} / ${formatValue(max)} (${percentText(value, max)})`}>
          <span className="rb-chart__fill rb-chart__s1" style={{ '--_w': `${pct(value, max)}%` } as CSSProperties} />
        </div>
        {(minLabel || maxLabel) && <p className="rb-chart__range" aria-hidden="true"><span>{minLabel}</span><span>{maxLabel}</span></p>}
      </div>
    );
  }

  return (
    <figure {...rest} className={cx('rb-chart', `rb-chart--${props.type}`, className)}>
      {description && <figcaption className="rb-chart__description">{description}</figcaption>}
      {body}
      {table}
      {source && <p className="rb-chart__source">{source}</p>}
    </figure>
  );
}
