import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { useLabels } from '../../utils/locale';
import './SkipLink.css';

export interface SkipLinkLabels { skip: string }
export const DEFAULT_SKIP_LINK_LABELS: SkipLinkLabels = { skip: 'Skip to main content' };

export interface SkipLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Where the link goes. Default "#main": give your main element id="main" and tabIndex={-1}. */
  href?: string;
  children?: ReactNode;
  labels?: Partial<SkipLinkLabels>;
}

/** The first link on a page. Hidden until it gets keyboard focus; then it shows in the top left corner. */
export function SkipLink({ href = '#main', children, labels, className, ...rest }: SkipLinkProps) {
  const l = useLabels('skipLink', DEFAULT_SKIP_LINK_LABELS, labels);
  return <a className={cx('rb-skip-link', className)} href={href} {...rest}>{children ?? l.skip}</a>;
}
