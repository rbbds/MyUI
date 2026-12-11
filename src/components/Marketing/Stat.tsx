import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './Marketing.css';

export interface StatProps extends HTMLAttributes<HTMLDivElement> {
  value: ReactNode;
  label: ReactNode;
}

/** One key number with a label. Put it in a StatGroup: it is a pair in a description list. */
export function Stat({ value, label, className, ...rest }: StatProps) {
  return (
    <div className={cx('rb-stat', className)} {...rest}>
      <dt className="rb-stat__label">{label}</dt>
      <dd className="rb-stat__value">{value}</dd>
    </div>
  );
}

export interface StatGroupProps extends HTMLAttributes<HTMLDListElement> {
  children: ReactNode;
  /** center (default) or left. */
  align?: 'center' | 'left';
}

/** A row of Stats. As many columns as fit; a label goes under its number. */
export function StatGroup({ children, align = 'center', className, ...rest }: StatGroupProps) {
  return <dl className={cx('rb-stats', `rb-stats--${align}`, className)} {...rest}>{children}</dl>;
}
