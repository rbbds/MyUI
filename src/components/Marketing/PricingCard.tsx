import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import type { HeadingLevel } from '../../utils/useControlled';
import { IconList, IconListItem } from './IconList';
import './Marketing.css';

export interface PricingCardProps extends HTMLAttributes<HTMLDivElement> {
  /** Name of the plan. */
  name: ReactNode;
  description?: ReactNode;
  /** Above the name, for example <Badge>Most popular</Badge>. */
  badge?: ReactNode;
  /** The price as you want to show it, for example "€29". */
  price: ReactNode;
  /** Next to the price, for example "per month". */
  period?: ReactNode;
  /** What the plan includes. Each item gets a check. */
  features?: ReactNode[];
  /** Line above the list, for example "Everything in Free, and:". */
  featuresTitle?: ReactNode;
  /** Usually one Button or LinkButton. It sits at the bottom and fills the width. */
  action?: ReactNode;
  /** The plan you recommend: brand border and a shadow. */
  featured?: boolean;
  /** Level of the name. Default 3. */
  headingLevel?: HeadingLevel;
}

/** One plan in a pricing section. Put 2 to 4 in a PricingGrid. */
export function PricingCard({ name, description, badge, price, period, features, featuresTitle, action, featured, headingLevel = 3, className, ...rest }: PricingCardProps) {
  const H = `h${headingLevel}` as 'h3';
  return (
    <div className={cx('rb-pricing', featured && 'rb-pricing--featured', className)} {...rest}>
      <div className="rb-pricing__head">
        {badge && <div className="rb-pricing__badge">{badge}</div>}
        <H className="rb-pricing__name">{name}</H>
        {description && <p className="rb-pricing__description">{description}</p>}
      </div>
      <p className="rb-pricing__price">
        <span className="rb-pricing__amount">{price}</span>
        {period && <span className="rb-pricing__period">{period}</span>}
      </p>
      {features && features.length > 0 && (
        <div className="rb-pricing__features">
          {featuresTitle && <p className="rb-pricing__features-title">{featuresTitle}</p>}
          <IconList size="sm">{features.map((f, i) => <IconListItem key={i}>{f}</IconListItem>)}</IconList>
        </div>
      )}
      {action && <div className="rb-pricing__action">{action}</div>}
    </div>
  );
}
