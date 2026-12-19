import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './Marketing.css';

export interface HeroProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: ReactNode;
  /** One or two sentences under the title. */
  description?: ReactNode;
  /** Small label above the title, for example a Badge. */
  badge?: ReactNode;
  /** One or two buttons or links. */
  actions?: ReactNode;
  /** An image, a video or your own content. An img, video or picture fills a frame of a fixed height. */
  media?: ReactNode;
  /** A layer behind the whole hero: an image, a gradient or a ShaderBackground from @rbbds/ui/effects. Decoration: hidden from assistive technology, takes no clicks. Check the contrast of your text on it. */
  background?: ReactNode;
  /** centered: text above the media. split: text left and media right from 900 px. Default centered. */
  layout?: 'centered' | 'split';
  /** Level of the title. Default 1: the hero is usually the top of the page. */
  headingLevel?: 1 | 2;
  /** id of the title. The section points to it with aria-labelledby. */
  titleId?: string;
  /** Extra content under the actions, for example an install line. */
  children?: ReactNode;
}

/** The first section of a marketing page: a short promise, one or two sentences, actions and media. */
export function Hero({ title, description, badge, actions, media, background, layout = 'centered', headingLevel = 1, titleId, children, className, ...rest }: HeroProps) {
  const H = `h${headingLevel}` as 'h1';
  return (
    <section className={cx('rb-hero', `rb-hero--${layout}`, !!background && 'rb-section-background-host', className)} aria-labelledby={titleId} {...rest}>
      {background && <div className="rb-section-background" aria-hidden="true">{background}</div>}
      <div className="rb-hero__content">
        <div className="rb-hero__text">
          {badge && <div className="rb-hero__badge">{badge}</div>}
          <H id={titleId} className="rb-hero__title">{title}</H>
          {description && <p className="rb-hero__lead">{description}</p>}
        </div>
        {actions && <div className="rb-hero__actions">{actions}</div>}
        {children && <div className="rb-hero__extra">{children}</div>}
      </div>
      {media && <div className="rb-hero__media">{media}</div>}
    </section>
  );
}
