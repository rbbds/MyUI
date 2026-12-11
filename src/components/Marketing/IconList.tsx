import type { HTMLAttributes, LiHTMLAttributes, ReactNode } from 'react';
import { Check } from 'lucide-react';
import { cx } from '../../utils/cx';
import './Marketing.css';

export interface IconListProps extends HTMLAttributes<HTMLUListElement> {
  children: ReactNode;
  /** md: paragraph text. sm: small text, for example in a card. Default md. */
  size?: 'sm' | 'md';
  /** A line between the items. */
  divided?: boolean;
}

/** A list where every item starts with an icon, a check by default. */
export function IconList({ children, size = 'md', divided, className, ...rest }: IconListProps) {
  return <ul className={cx('rb-icon-list', `rb-icon-list--${size}`, divided && 'rb-icon-list--divided', className)} {...rest}>{children}</ul>;
}

export interface IconListItemProps extends LiHTMLAttributes<HTMLLIElement> {
  children?: ReactNode;
  /** A short bold start, for example "One look." */
  lead?: ReactNode;
  /** Another icon instead of the check. It is hidden from screen readers. */
  icon?: ReactNode;
}

export function IconListItem({ children, lead, icon, className, ...rest }: IconListItemProps) {
  return (
    <li className={cx('rb-icon-list__item', className)} {...rest}>
      <span className="rb-icon-list__icon" aria-hidden="true">{icon ?? <Check />}</span>
      <span className="rb-icon-list__text">{lead && <strong className="rb-icon-list__lead">{lead}</strong>}{lead && children ? ' ' : null}{children}</span>
    </li>
  );
}
