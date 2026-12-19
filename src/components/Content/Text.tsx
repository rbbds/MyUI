import { createElement, forwardRef, type AnchorHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { cx } from '../../utils/cx';
import { Link } from '../../utils/link';
import { useLabels } from '../../utils/locale';
import './Text.css';

/** Same names as Style in the Figma component Text. Links are not a Text variant: use TextLink. */
export type TextVariant =
  | 'display' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5'
  | 'paragraph-regular' | 'paragraph-medium' | 'paragraph-semibold' | 'paragraph-bold'
  | 'small-regular' | 'small-medium' | 'small-semibold' | 'small-bold'
  | 'caption-regular' | 'caption-medium' | 'caption-semibold'
  | 'code';

export type TextColor = 'default' | 'secondary' | 'tertiary' | 'brand' | 'success' | 'error' | 'on-brand' | 'inherit';

const TAG: Record<TextVariant, string> = {
  display: 'h1', h1: 'h1', h2: 'h2', h3: 'h3', h4: 'h4', h5: 'h5',
  'paragraph-regular': 'p', 'paragraph-medium': 'p', 'paragraph-semibold': 'p', 'paragraph-bold': 'p',
  'small-regular': 'p', 'small-medium': 'p', 'small-semibold': 'p', 'small-bold': 'p',
  'caption-regular': 'p', 'caption-medium': 'p', 'caption-semibold': 'p',
  code: 'code',
};

export interface TextProps extends HTMLAttributes<HTMLElement> {
  /** The look. Same names as Style in Figma. Default `paragraph-regular`. */
  variant?: TextVariant;
  /** The element. Choose it by the structure of the page, not by the look: an `h2` can look like `h4`. Default: h1–h5 for headings, `p` for body text, `code` for code. */
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div' | 'label' | 'legend' | 'strong' | 'em' | 'small' | 'code' | 'figcaption' | 'li' | 'dt' | 'dd';
  /** Text color. Default: heading color for headings, secondary for captions, primary for the rest. */
  color?: TextColor;
  /** Center or end the text. Default: start. */
  align?: 'start' | 'center' | 'end';
  /** Cut off the text after one line, with an ellipsis. Give the full text in a title or Tooltip if it matters. */
  truncate?: boolean;
  htmlFor?: string;
  children?: ReactNode;
}

export const Text = forwardRef<HTMLElement, TextProps>(function Text(
  { variant = 'paragraph-regular', as, color, align, truncate, className, children, ...rest },
  ref,
) {
  return createElement(
    as ?? TAG[variant],
    {
      ref,
      className: cx('rb-text', 'rb-text--' + variant, color && 'rb-text--color-' + color, align && align !== 'start' && 'rb-text--align-' + align, truncate && 'rb-text--truncate', className),
      ...rest,
    },
    children,
  );
});

export interface TextLinkLabels {
  /** Read out after an external link. */
  external: string;
}
export const DEFAULT_TEXT_LINK_LABELS: TextLinkLabels = { external: '(opens in a new tab)' };

export interface TextLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  /** `inherit` (default) takes the size of the sentence around it. `paragraph` and `small` match the Figma styles Link paragraph and Link small, for a link on its own. */
  size?: 'inherit' | 'paragraph' | 'small';
  /** Opens in a new tab, with an arrow icon and a text for screen readers. Only for another website. */
  external?: boolean;
  labels?: Partial<TextLinkLabels>;
}

/** A link in or next to text. Uses the LinkProvider (your router) for internal links. A link has no disabled state. */
export const TextLink = forwardRef<HTMLAnchorElement, TextLinkProps>(function TextLink(
  { size = 'inherit', external, labels, className, children, target, rel, ...rest },
  ref,
) {
  const l = useLabels('textLink', DEFAULT_TEXT_LINK_LABELS, labels);
  return (
    <Link
      ref={ref}
      className={cx('rb-textlink', size !== 'inherit' && 'rb-textlink--' + size, className)}
      target={external ? '_blank' : target}
      rel={external ? cx('noopener noreferrer', rel) || undefined : rel}
      {...rest}
    >
      {children}
      {external && (
        <>
          <ArrowUpRight className="rb-textlink__icon" aria-hidden="true" />
          <span className="rb-visually-hidden">{' ' + l.external}</span>
        </>
      )}
    </Link>
  );
});
