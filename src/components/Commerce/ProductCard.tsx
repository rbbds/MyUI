import type { HTMLAttributes, ReactNode } from 'react';
import { Link } from '../../utils/link';
import { Heart, ShoppingCart } from 'lucide-react';
import type { CardHoverEffect, MediaHoverEffect } from '../Content/Content';
import { cx } from '../../utils/cx';
import { useLabels } from '../../utils/locale';
import { Button, ButtonIcon } from '../Button/Button';
import { Price, Rating, StockIndicator, type StockStatus } from './Basics';
import './Commerce.css';

export interface ProductCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: string;
  /** Product page. The title link makes the whole card clickable (one tab stop). */
  href: string;
  image?: { src: string; alt?: string };
  /** Small line above the title, e.g. the brand. */
  meta?: ReactNode;
  /** Short line under the title, e.g. "Delivered within 5 working days". */
  description?: ReactNode;
  price: number;
  compareAt?: number;
  currency?: string;
  /** Small text before the price, e.g. "From". Passed to Price. */
  pricePrefix?: ReactNode;
  /** Small text after the price, e.g. "per piece". Passed to Price. */
  priceSuffix?: ReactNode;
  /** Shows "excl. VAT" or "incl. VAT" after the price. Passed to Price. */
  vat?: 'excl' | 'incl';
  /** Fixed number of decimals, e.g. 3 for €0.523 per piece. Passed to Price. */
  priceDecimals?: number;
  rating?: number;
  reviewCount?: number;
  /** Top-left label, usually a Badge ("Sale", "New"). Two or more Badges stack. */
  badge?: ReactNode;
  /** Available colors as CSS colors; shown as dots (decorative, the count is announced). */
  swatches?: string[];
  stock?: StockStatus;
  wishlisted?: boolean;
  onToggleWishlist?: () => void;
  onAddToCart?: () => void;
  /** @deprecated Use labels.addToCart. Removed in 2.0.0. */
  addToCartLabel?: string;
  layout?: 'vertical' | 'horizontal';
  /** Hover and focus. shadow (default): lifts to elevation md. lift: the same, and it moves up a little. none: only the underline of the title. */
  hoverEffect?: CardHoverEffect;
  /** Hover and focus of the image. zoom: grows a little inside its frame. dim: gets a little darker. Default none. Stops with reduced motion. */
  mediaHover?: MediaHoverEffect;
  labels?: Partial<ProductCardLabels>;
}
export interface ProductCardLabels { wishlist: (title: string) => string; colors: (count: number) => string; addToCart: string }
export const DEFAULT_PRODUCT_CARD_LABELS: ProductCardLabels = {
  wishlist: (title) => `Save ${title} to wishlist`,
  colors: (count) => `${count} ${count === 1 ? 'color' : 'colors'}`,
  addToCart: 'Add to cart',
};

/** Product tile for grids and carousels. */
export function ProductCard({
  title, href, image, meta, description, price, compareAt, currency, pricePrefix, priceSuffix, vat, priceDecimals, rating, reviewCount, badge, swatches, stock,
  wishlisted, onToggleWishlist, onAddToCart, addToCartLabel, layout = 'vertical', hoverEffect = 'shadow', mediaHover = 'none', labels, className, ...rest
}: ProductCardProps) {
  const l = useLabels('productCard', DEFAULT_PRODUCT_CARD_LABELS, labels, { addToCart: addToCartLabel });
  const shown = swatches?.slice(0, 4) ?? [];
  return (
    <article className={cx('rb-product-card', `rb-product-card--${layout}`, 'rb-product-card--hover-' + hoverEffect, mediaHover !== 'none' && 'rb-product-card--media-' + mediaHover, stock === 'out' && 'rb-product-card--out', className)} {...rest}>
      <div className="rb-product-card__media">
        {image ? <img src={image.src} alt={image.alt ?? ''} loading="lazy" /> : <span className="rb-product-card__placeholder" />}
        {badge && <span className="rb-product-card__badge">{badge}</span>}
        {onToggleWishlist && (
          <ButtonIcon
            className="rb-product-card__wish"
            hierarchy="secondary"
            size="sm"
            icon={<Heart fill={wishlisted ? 'currentColor' : 'none'} />}
            aria-label={l.wishlist(title)}
            aria-pressed={!!wishlisted}
            onClick={onToggleWishlist}
          />
        )}
      </div>
      <div className="rb-product-card__body">
        {meta && <p className="rb-product-card__meta">{meta}</p>}
        <h3 className="rb-product-card__title"><Link href={href}>{title}</Link></h3>
        {description && <p className="rb-product-card__meta rb-product-card__description">{description}</p>}
        {rating !== undefined && <Rating value={rating} count={reviewCount} size="sm" />}
        {shown.length > 0 && (
          <p className="rb-product-card__swatches">
            {shown.map((c) => <span key={c} className="rb-product-card__swatch" style={{ background: c }} aria-hidden="true" />)}
            {swatches!.length > shown.length && <span aria-hidden="true">+{swatches!.length - shown.length}</span>}
            <span className="rb-visually-hidden">{l.colors(swatches!.length)}</span>
          </p>
        )}
        <div className="rb-product-card__footer">
          <Price amount={price} compareAt={compareAt} currency={currency} size="md" prefix={pricePrefix} suffix={priceSuffix} vat={vat} decimals={priceDecimals} />
          {stock && stock !== 'in-stock' && <StockIndicator status={stock} />}
        </div>
        {onAddToCart && (
          <Button className="rb-product-card__cta" hierarchy="secondary" size="sm" iconLeading={<ShoppingCart />} disabled={stock === 'out'} onClick={onAddToCart} aria-label={`${l.addToCart}: ${title}`}>
            {l.addToCart}
          </Button>
        )}
      </div>
    </article>
  );
}

/* ---------- Product grid ---------- */
export interface ProductGridProps extends HTMLAttributes<HTMLDivElement> {
  /** Minimum card width in px; the grid fills the row with as many columns as fit. Default: the token --product-grid-card-min-width (200px). */
  minItemWidth?: number;
  children: ReactNode;
}
/** Responsive list of ProductCards. Renders a list, so screen readers announce the number of products. */
export function ProductGrid({ minItemWidth, className, children, style, ...rest }: ProductGridProps) {
  const items = Array.isArray(children) ? children : [children];
  return (
    <div className={cx('rb-product-grid', className)} style={minItemWidth ? { ['--_min' as string]: `${minItemWidth}px`, ...style } : style} {...rest}>
      <ul className="rb-product-grid__list">{items.map((c, i) => <li key={i}>{c}</li>)}</ul>
    </div>
  );
}
