import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import type { HeadingLevel } from '../../utils/useControlled';
import './Marketing.css';

export interface CtaSectionProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: ReactNode;
  description?: ReactNode;
  /** One or two buttons or links. */
  actions?: ReactNode;
  /** dark: the section uses the Dark theme, in any theme of the page. Default default. */
  tone?: 'default' | 'dark';
  /** A layer behind the whole section: an image, a gradient or a ShaderBackground from @rbbds/ui/effects. Decoration: hidden from assistive technology, takes no clicks. Check the contrast of your text on it. */
  background?: ReactNode;
  /** Level of the title. Default 2. */
  headingLevel?: HeadingLevel;
  /** id of the title. The section points to it with aria-labelledby. */
  titleId?: string;
  /** Extra content between the text and the actions, for example a CopyInput. */
  children?: ReactNode;
}

/** A call to action at the end of a page: title, one sentence and one or two actions. */
export function CtaSection({ title, description, actions, background, tone = 'default', headingLevel = 2, titleId, children, className, ...rest }: CtaSectionProps) {
  const H = `h${headingLevel}` as 'h2';
  return (
    <section className={cx('rb-cta', !!background && 'rb-section-background-host', className)} data-theme={tone === 'dark' ? 'dark' : undefined} aria-labelledby={titleId} {...rest}>
      {background && <div className="rb-section-background" aria-hidden="true">{background}</div>}
      <div className="rb-cta__text">
        <H id={titleId} className="rb-cta__title">{title}</H>
        {description && <p className="rb-cta__description">{description}</p>}
      </div>
      {children && <div className="rb-cta__extra">{children}</div>}
      {actions && <div className="rb-cta__actions">{actions}</div>}
    </section>
  );
}
