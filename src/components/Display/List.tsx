import { cloneElement, isValidElement, useId, type HTMLAttributes, type MouseEventHandler, type ReactElement, type ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from '../../utils/link';
import { cx } from '../../utils/cx';
import type { HeadingLevel } from '../../utils/useControlled';
import './List.css';

export interface ListProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Heading above the list. Without a title, give the list a name with aria-label. */
  title?: ReactNode;
  /** E.g. <Button hierarchy="link" size="sm">View all</Button>. */
  actions?: ReactNode;
  /** 2 by default: a page section below the h1. */
  headingLevel?: HeadingLevel;
  /** No card: no border, background or radius. For a list inside a Slideout, Modal or on a mobile screen. */
  plain?: boolean;
  /** ListItem elements. */
  children: ReactNode;
}

/** A list of rows (ListItem) in a card or plain. For settings, people, files and navigation on mobile. */
export function List({ title, actions, headingLevel = 2, plain, className, children, 'aria-label': ariaLabel, ...rest }: ListProps) {
  const id = useId();
  const H = `h${headingLevel}` as 'h2';
  return (
    <section aria-labelledby={title ? id : undefined} aria-label={title ? undefined : ariaLabel} className={cx('rb-list', plain && 'rb-list--plain', className)} {...rest}>
      {(title || actions) && <div className="rb-list__header">{title && <H id={id} className="rb-list__title">{title}</H>}{actions}</div>}
      <ul className="rb-list__items">{children}</ul>
    </section>
  );
}

export interface ListItemProps {
  title: ReactNode;
  description?: ReactNode;
  /** Icon, Avatar, FeaturedIcon or Checkbox on the left. Give an icon aria-hidden. */
  leading?: ReactNode;
  /** Text, Badge or a small button on the right. For a Toggle or Checkbox, use control. */
  trailing?: ReactNode;
  /** A Toggle or Checkbox without its own label. It gets aria-labelledby and aria-describedby from the row. Do not combine with href or onClick. */
  control?: ReactElement<Record<string, unknown>>;
  /** Makes the whole row a link. */
  href?: string;
  /** Makes the whole row a button. */
  onClick?: MouseEventHandler<HTMLButtonElement>;
  /** Shows a chevron on the right. On by default for a link, off otherwise. */
  chevron?: boolean;
  /** Marks the current or chosen row: aria-current="page" on a link, aria-pressed on a button. Always say it in text too when the row is not navigation. */
  selected?: boolean;
  disabled?: boolean;
  className?: string;
}

/** One row in a List: leading content, title, description, trailing content and an optional chevron. */
export function ListItem({ title, description, leading, trailing, control, href, onClick, chevron, selected, disabled, className }: ListItemProps) {
  const id = useId();
  const titleId = `${id}-title`;
  const descId = description ? `${id}-desc` : undefined;
  const showChevron = chevron ?? (href !== undefined && !disabled);
  const c = control && isValidElement(control)
    ? cloneElement(control, { 'aria-labelledby': control.props['aria-labelledby'] ?? titleId, 'aria-describedby': control.props['aria-describedby'] ?? descId, disabled: control.props.disabled ?? disabled })
    : undefined;
  const inner = (
    <>
      {leading && <span className="rb-list-item__leading">{leading}</span>}
      <span className="rb-list-item__text">
        <span id={titleId} className="rb-list-item__title">{title}</span>
        {description && <span id={descId} className="rb-list-item__description">{description}</span>}
      </span>
      {(trailing || c) && <span className="rb-list-item__trailing">{trailing}{c}</span>}
      {showChevron && <ChevronRight className="rb-list-item__chevron" aria-hidden="true" />}
    </>
  );
  let main: ReactNode;
  if (href !== undefined && !disabled) main = <Link href={href} className="rb-list-item__main" aria-current={selected ? 'page' : undefined}>{inner}</Link>;
  else if (onClick) main = <button type="button" className="rb-list-item__main" aria-pressed={selected === undefined ? undefined : selected} disabled={disabled} onClick={onClick}>{inner}</button>;
  else main = <div className="rb-list-item__main">{inner}</div>;
  return <li className={cx('rb-list-item', selected && 'rb-list-item--selected', disabled && 'rb-list-item--disabled', className)}>{main}</li>;
}
