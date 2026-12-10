import { Children, useCallback, useEffect, useId, useRef, useState, type CSSProperties, type HTMLAttributes, type KeyboardEvent, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cx } from '../../utils/cx';
import { useLabels } from '../../utils/locale';
import type { HeadingLevel } from '../../utils/useControlled';
import { ButtonIcon } from '../Button/Button';
import { SectionHeader } from '../Portal/SectionHeader';
import './Carousel.css';

export interface CarouselLabels {
  roleDescription: string;
  slideRoleDescription: string;
  /** Name of the scroll area, which is a tab stop. */
  slides: string;
  previous: string;
  next: string;
  /** Name of one slide, for example "3 of 8". */
  slide: (index: number, total: number) => string;
  /** Name of the group of dots. */
  pages: string;
  /** Name of one dot. */
  page: (index: number, total: number) => string;
  /** The visible counter. */
  counter: (index: number, total: number) => string;
  /** Announced after the page changes. */
  status: (index: number, total: number) => string;
}
export const DEFAULT_CAROUSEL_LABELS: CarouselLabels = {
  roleDescription: 'carousel', slideRoleDescription: 'slide', slides: 'Slides',
  previous: 'Previous slides', next: 'Next slides',
  slide: (index, total) => `${index} of ${total}`,
  pages: 'Choose a page', page: (index, total) => `Page ${index} of ${total}`,
  counter: (index, total) => `${index} / ${total}`,
  status: (index, total) => `Page ${index} of ${total}`,
};

interface CarouselBaseProps extends Omit<HTMLAttributes<HTMLElement>, 'title' | 'aria-label'> {
  /** Every child is one slide. */
  children: ReactNode;
  /** Level of the title. Default 2. */
  headingLevel?: HeadingLevel;
  /** Where the previous and next buttons sit. Default: 'header' with a title, 'below' without. */
  controls?: 'below' | 'header';
  /** Dots, a counter ("2 / 4") or nothing. Default 'dots'. With more than 6 pages the dots become a counter. */
  indicator?: 'dots' | 'counter' | 'none';
  /** Width of one slide, any CSS length ('280px', '45%', '100%'). A slide is never wider than the carousel. Default '280px'. */
  slideWidth?: string;
  labels?: Partial<CarouselLabels>;
}
/** A carousel needs a name: a visible `title`, or an `aria-label`. */
export type CarouselProps = CarouselBaseProps & (
  | { title: ReactNode; 'aria-label'?: string }
  | { title?: undefined; 'aria-label': string }
);

interface CarouselState { page: number; pages: number; prev: boolean; next: boolean }
/** With more pages than this, dots become a counter: a long row of dots is hard to read and does not fit a small screen. */
const MAX_DOTS = 6;
const START: CarouselState = { page: 0, pages: 1, prev: false, next: false };

/**
 * A row of slides that scrolls sideways (CSS scroll snap, so touch and trackpad work natively; arrow keys move one page).
 * The title is a Section header, so a carousel lines up with the other blocks on a page.
 * Previous and next move one page. Without overflow there are no buttons and no indicator. It never plays by itself.
 */
export function Carousel({ children, title, headingLevel = 2, controls, indicator = 'dots', slideWidth = '280px', labels, className, 'aria-label': ariaLabel, ...rest }: CarouselProps) {
  const l = useLabels('carousel', DEFAULT_CAROUSEL_LABELS, labels);
  const track = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  // Where a button or dot is scrolling to. A second press during the glide continues from there, not from halfway.
  const aim = useRef<number | null>(null);
  const id = useId();
  const [s, setS] = useState<CarouselState>(START);
  const [live, setLive] = useState('');
  const slides = Children.toArray(children);
  const count = slides.length;

  // Page starts: where the row stops when you press next again and again. Dots, counter and buttons all use these points.
  const points = useRef<number[]>([0]);
  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const items = Array.from(el.children) as HTMLElement[];
    const max = Math.max(0, el.scrollWidth - el.clientWidth);
    const w = el.clientWidth;
    const pos = Math.abs(el.scrollLeft);
    if (aim.current !== null && Math.abs(pos - aim.current) <= 1) aim.current = null;
    const start = (n: HTMLElement) => Math.abs(n.offsetLeft - items[0].offsetLeft);
    const pts = [0];
    let at = 0;
    while (items.length && at < max - 1 && pts.length < 100) {
      // The first slide that is cut off at the end becomes the first slide in view.
      const cut = items.find((n) => start(n) > at + 1 && start(n) + n.offsetWidth > at + w + 1);
      const to = Math.min(cut ? start(cut) : max, max);
      if (to <= at + 1) break;
      pts.push(to);
      at = to;
    }
    points.current = pts;
    const page = pts.reduce((best, p, k) => (Math.abs(p - pos) < Math.abs(pts[best] - pos) ? k : best), 0);
    const next: CarouselState = { page, pages: pts.length, prev: pos > 1, next: pos < max - 1 };
    setS((cur) => (cur.page === next.page && cur.pages === next.pages && cur.prev === next.prev && cur.next === next.next ? cur : next));
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => { moved.current = true; cancelAnimationFrame(frame); frame = requestAnimationFrame(measure); };
    el.addEventListener('scroll', onScroll, { passive: true });
    const release = () => { aim.current = null; };
    const own = ['scrollend', 'wheel', 'touchstart', 'pointerdown'];
    own.forEach((e) => el.addEventListener(e, release, { passive: true }));
    const ro = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    ro?.observe(el);
    Array.from(el.children).forEach((c) => ro?.observe(c));
    measure();
    return () => { el.removeEventListener('scroll', onScroll); own.forEach((e) => el.removeEventListener(e, release)); ro?.disconnect(); cancelAnimationFrame(frame); };
  }, [measure, count, slideWidth]);

  // Announce the page only after the user moved the carousel, not when it first measures itself.
  const status = l.status(s.page + 1, s.pages);
  useEffect(() => { if (moved.current) setLive(status); }, [status]);

  const scrollTo = (left: number) => {
    const el = track.current;
    if (!el) return;
    const rtl = getComputedStyle(el).direction === 'rtl';
    const reduce = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    aim.current = left;
    el.scrollTo({ left: rtl ? -left : left, behavior: reduce ? 'auto' : 'smooth' });
  };
  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const pos = aim.current ?? Math.abs(el.scrollLeft);
    const pts = points.current;
    const to = dir === 1 ? pts.find((p) => p > pos + 1) : [...pts].reverse().find((p) => p < pos - 1);
    if (to !== undefined) scrollTo(to);
  };
  const goTo = (page: number) => scrollTo(points.current[page] ?? 0);
  // Arrow keys on the row move one page. Native key scrolling fights with scroll snap in Safari (the row snaps back).
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const el = track.current;
    if (!el || e.target !== el) return;
    const rtl = getComputedStyle(el).direction === 'rtl';
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); step((e.key === 'ArrowRight') !== rtl ? 1 : -1); }
    else if (e.key === 'Home') { e.preventDefault(); scrollTo(0); }
    else if (e.key === 'End') { e.preventDefault(); scrollTo(points.current[points.current.length - 1]); }
  };

  const scrollable = s.pages > 1;
  const where = controls ?? (title ? 'header' : 'below');
  const buttons = scrollable && (
    <div className="rb-carousel__buttons">
      <ButtonIcon hierarchy="secondary" size="sm" icon={<ChevronLeft />} aria-label={l.previous} aria-disabled={!s.prev || undefined} onClick={() => step(-1)} />
      <ButtonIcon hierarchy="secondary" size="sm" icon={<ChevronRight />} aria-label={l.next} aria-disabled={!s.next || undefined} onClick={() => step(1)} />
    </div>
  );
  const kind = indicator === 'dots' && s.pages > MAX_DOTS ? 'counter' : indicator;
  const shown = scrollable && kind !== 'none' && (kind === 'dots' ? (
    <div className="rb-carousel__dots" role="group" aria-label={l.pages}>
      {Array.from({ length: s.pages }, (_, k) => (
        <button key={k} type="button" className="rb-carousel__dot" aria-label={l.page(k + 1, s.pages)} aria-current={k === s.page ? 'true' : undefined} onClick={() => goTo(k)} />
      ))}
    </div>
  ) : (
    <p className="rb-carousel__counter" aria-hidden="true">{l.counter(s.page + 1, s.pages)}</p>
  ));
  const inHeader = where === 'header' && buttons;
  const below = where === 'below' && buttons;

  return (
    <section {...rest} className={cx('rb-carousel', className)} aria-roledescription={l.roleDescription} aria-label={title ? undefined : ariaLabel} aria-labelledby={title ? `${id}-t` : undefined}>
      {title
        ? <SectionHeader className="rb-carousel__header" title={title} titleId={`${id}-t`} headingLevel={headingLevel} actions={inHeader || undefined} />
        : inHeader && <div className="rb-carousel__header rb-carousel__header--bare">{inHeader}</div>}
      <div ref={track} className="rb-carousel__track" role="group" aria-label={l.slides} tabIndex={scrollable ? 0 : undefined} onKeyDown={onKeyDown} style={{ '--_slide-w': slideWidth } as CSSProperties}>
        {slides.map((child, k) => (
          <div key={k} className="rb-carousel__slide" role="group" aria-roledescription={l.slideRoleDescription} aria-label={l.slide(k + 1, count)}>{child}</div>
        ))}
      </div>
      {(shown || below) && (
        <div className="rb-carousel__controls">
          {shown}
          {below}
        </div>
      )}
      <p className="rb-visually-hidden" aria-live="polite">{live}</p>
    </section>
  );
}
