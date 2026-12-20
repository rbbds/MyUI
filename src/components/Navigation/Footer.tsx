import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Link } from '../../utils/link';
import { useLabels } from '../../utils/locale';
import type { HeadingLevel } from '../../utils/useControlled';
import './Footer.css';

export interface FooterLink {
  label: string;
  href: string;
  /** The page you are on. */
  current?: boolean;
}
export interface FooterColumn {
  title: string;
  links: FooterLink[];
}
export interface FooterLabels {
  /** Name of the navigation with the main links. */
  navigation: string;
  /** Name of the navigation with the legal links. */
  legal: string;
}
export const DEFAULT_FOOTER_LABELS: FooterLabels = { navigation: 'Footer', legal: 'Legal' };

export interface FooterProps extends HTMLAttributes<HTMLElement> {
  /** Your logo, usually a link to the home page. */
  logo?: ReactNode;
  /** One line below the logo that says what you do. Only with columns. */
  tagline?: ReactNode;
  /** Groups of links with a title. Gives the large footer. */
  columns?: FooterColumn[];
  /** One row of links, for a small site or an app. Used when there are no columns. */
  links?: FooterLink[];
  /** Privacy, terms, cookies. With columns they sit in the bottom bar; without columns they join the row of links. */
  legalLinks?: FooterLink[];
  /** For example "© 2026 Company name". */
  copyright?: ReactNode;
  /** Level of the column titles. Default 2. */
  headingLevel?: HeadingLevel;
  labels?: Partial<FooterLabels>;
}

function Links({ links, row }: { links: FooterLink[]; row?: boolean }) {
  return (
    <ul className={cx('rb-footer__list', row && 'rb-footer__list--row')}>
      {links.map((l) => (
        <li key={l.href + l.label}>
          <Link className="rb-footer__link" href={l.href} aria-current={l.current ? 'page' : undefined}>{l.label}</Link>
        </li>
      ))}
    </ul>
  );
}

/**
 * Closes every page. With `columns` you get the large footer: logo and tagline, groups of links, and a bottom bar with
 * the copyright line and legal links. Without columns you get one row: logo, links and copyright.
 * The background runs over the full width; the content stays within `--footer-max-width`, centered.
 */
export function Footer({ logo, tagline, columns, links, legalLinks, copyright, headingLevel = 2, labels, className, ...rest }: FooterProps) {
  const l = useLabels('footer', DEFAULT_FOOTER_LABELS, labels);
  const H = `h${headingLevel}` as 'h2';
  if (columns?.length) {
    return (
      <footer className={cx('rb-footer', className)} {...rest}>
        <div className="rb-footer__inner">
        <div className="rb-footer__top">
          {(logo || tagline) && (
            <div className="rb-footer__brand">
              {logo}
              {tagline && <p className="rb-footer__tagline">{tagline}</p>}
            </div>
          )}
          <nav className="rb-footer__columns" aria-label={l.navigation} style={{ '--_columns': columns.length } as CSSProperties}>
            {columns.map((c) => (
              <div key={c.title} className="rb-footer__column">
                <H className="rb-footer__heading">{c.title}</H>
                <Links links={c.links} />
              </div>
            ))}
          </nav>
        </div>
        {(copyright || legalLinks?.length) && (
          <div className="rb-footer__bottom">
            {copyright && <p className="rb-footer__copyright">{copyright}</p>}
            {legalLinks?.length ? <nav aria-label={l.legal}><Links links={legalLinks} row /></nav> : null}
          </div>
        )}
        </div>
      </footer>
    );
  }
  const row = [...(links ?? []), ...(legalLinks ?? [])];
  return (
    <footer className={cx('rb-footer', 'rb-footer--simple', className)} {...rest}>
      <div className="rb-footer__inner">
      <div className="rb-footer__row">
        {logo}
        {row.length > 0 && <nav className="rb-footer__nav" aria-label={l.navigation}><Links links={row} row /></nav>}
        {copyright && <p className="rb-footer__copyright">{copyright}</p>}
      </div>
      </div>
    </footer>
  );
}
