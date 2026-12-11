import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import type { HeadingLevel } from '../../utils/useControlled';
import './Portal.css';

export interface SectionHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title: ReactNode;
  description?: ReactNode;
  /** Small line above the title in the brand color, for example "FAQ". */
  eyebrow?: ReactNode;
  /** left (default) or center. Center puts the actions below the text. */
  align?: 'left' | 'center';
  /** md (default): title in the h3 style, for a block in an app. lg: title in the h1 style, for a section of a marketing page. */
  size?: 'md' | 'lg';
  /** Buttons or a link on the right, for example "View all". */
  actions?: ReactNode;
  /** Line below the header. Off by default. */
  divider?: boolean;
  /** Level of the title. Default 2. */
  headingLevel?: HeadingLevel;
  /** id of the title, so a section, table or list can point to it with aria-labelledby. */
  titleId?: string;
}

/** Title, optional description and optional actions above a block on a page. Page header is for the page itself. */
export function SectionHeader({ title, description, eyebrow, align = 'left', size = 'md', actions, divider = false, headingLevel = 2, titleId, className, ...rest }: SectionHeaderProps) {
  const H = `h${headingLevel}` as 'h2';
  return (
    <div className={cx('rb-section-header', divider && 'rb-section-header--divider', align === 'center' && 'rb-section-header--center', size === 'lg' && 'rb-section-header--lg', className)} {...rest}>
      <div className="rb-section-header__text">
        {eyebrow && <p className="rb-section-header__eyebrow">{eyebrow}</p>}
        <H id={titleId} className="rb-section-header__title">{title}</H>
        {description && <p className="rb-section-header__description">{description}</p>}
      </div>
      {actions && <div className="rb-section-header__actions">{actions}</div>}
    </div>
  );
}
