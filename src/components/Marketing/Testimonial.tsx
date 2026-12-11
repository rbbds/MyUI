import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Rating } from '../Commerce/Basics';
import './Marketing.css';

export interface TestimonialProps extends HTMLAttributes<HTMLElement> {
  /** The words of a real customer. Only use real quotes, with permission. */
  quote: ReactNode;
  name: ReactNode;
  /** Role and company, for example "Designer at Company". (Not "role": that name is taken by the ARIA role.) */
  jobTitle?: ReactNode;
  /** Usually an Avatar. */
  avatar?: ReactNode;
  /** Stars from 0 to 5. Only when this customer gave this rating. */
  rating?: number;
  /** card: in a card, for a grid. large: one big quote in the middle. Default card. */
  variant?: 'card' | 'large';
}

/** A quote from a customer with their name and role. */
export function Testimonial({ quote, name, jobTitle, avatar, rating, variant = 'card', className, ...rest }: TestimonialProps) {
  return (
    <figure className={cx('rb-testimonial', `rb-testimonial--${variant}`, className)} {...rest}>
      {rating != null && <Rating value={rating} size="sm" className="rb-testimonial__rating" />}
      <blockquote className="rb-testimonial__quote"><p>{quote}</p></blockquote>
      <figcaption className="rb-testimonial__author">
        {avatar}
        <span className="rb-testimonial__who">
          <span className="rb-testimonial__name">{name}</span>
          {jobTitle && <span className="rb-testimonial__role">{jobTitle}</span>}
        </span>
      </figcaption>
    </figure>
  );
}
