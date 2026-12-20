import { Children, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import type { HeadingLevel } from '../../utils/useControlled';
import './Marketing.css';

export interface FeatureItemProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title: ReactNode;
  /** The text. */
  children?: ReactNode;
  /** Usually a FeaturedIcon. */
  icon?: ReactNode;
  /** A step number instead of an icon. Use it in a FeatureGrid with ordered. */
  number?: ReactNode;
  /** A link under the text. */
  action?: ReactNode;
  /** vertical: icon on top. horizontal: icon on the left. Default vertical. */
  layout?: 'vertical' | 'horizontal';
  /** plain: no frame. card: in a card. Default plain. */
  variant?: 'plain' | 'card';
  /** start (default) or center. Center only works with layout vertical. */
  align?: 'start' | 'center';
  /** Level of the title. Default 3. */
  headingLevel?: HeadingLevel;
}

/** One feature or benefit: icon or number, title and a short text. */
export function FeatureItem({ title, children, icon, number, action, layout = 'vertical', variant = 'plain', align = 'start', headingLevel = 3, className, ...rest }: FeatureItemProps) {
  const H = `h${headingLevel}` as 'h3';
  return (
    <div className={cx('rb-feature', `rb-feature--${layout}`, variant === 'card' && 'rb-feature--card', align === 'center' && layout === 'vertical' && 'rb-feature--center', className)} {...rest}>
      {number != null ? <span className="rb-feature__number" aria-hidden="true">{number}</span> : icon && <span className="rb-feature__icon">{icon}</span>}
      <div className="rb-feature__text">
        <H className="rb-feature__title">{title}</H>
        {children && <div className="rb-feature__body">{children}</div>}
        {action && <div className="rb-feature__action">{action}</div>}
      </div>
    </div>
  );
}

export interface MarketingGridProps extends HTMLAttributes<HTMLUListElement> {
  children: ReactNode;
  /** Columns from 900 px. Below that the grid uses as many columns as fit. Default 3. */
  columns?: 2 | 3 | 4;
  /** A numbered list (ol), for steps. */
  ordered?: boolean;
}

function grid(kind: string) {
  return function Grid({ children, columns = 3, ordered, className, ...rest }: MarketingGridProps) {
    const L = (ordered ? 'ol' : 'ul') as 'ul';
    return (
      <L className={cx('rb-mgrid', `rb-mgrid--${kind}`, `rb-mgrid--${columns}`, className)} {...rest}>
        {Children.toArray(children).map((c, i) => <li key={i} className="rb-mgrid__item">{c}</li>)}
      </L>
    );
  };
}

/** A grid of FeatureItems. Every item is a list item. */
export const FeatureGrid = grid('feature');
/** A row of PricingCards with the same height, so the buttons line up. */
export const PricingGrid = grid('pricing');
/** A grid of Testimonials. */
export const TestimonialGrid = grid('testimonial');
