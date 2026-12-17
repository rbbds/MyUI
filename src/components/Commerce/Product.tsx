import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight, ShoppingCart, Truck } from 'lucide-react';
import { cx } from '../../utils/cx';
import { useLabels, useLocale, useText } from '../../utils/locale';
import { useControlled } from '../../utils/useControlled';
import { Button, ButtonIcon } from '../Button/Button';
import { QuantityStepper, StockIndicator, type StockStatus } from './Basics';
import './Commerce.css';

/* ---------- Product gallery ---------- */
export interface GalleryImage { src: string; alt: string; thumb?: string }
export interface ProductGalleryLabels { gallery: (label: string) => string; roleDescription: string; /** Name of the main image, which is a tab stop: arrow keys change the image. */ stage: string; previous: string; next: string; image: (index: number, total: number, alt: string) => string }
export const DEFAULT_PRODUCT_GALLERY_LABELS: ProductGalleryLabels = {
  gallery: (label) => `Images ${label}`, roleDescription: 'carousel', stage: 'Main image', previous: 'Previous image', next: 'Next image',
  image: (index, total, alt) => `Image ${index} of ${total}: ${alt}`,
};
export interface ProductGalleryProps {
  images: GalleryImage[];
  /** Accessible name of the gallery, usually the product name. */
  label: string;
  className?: string;
  labels?: Partial<ProductGalleryLabels>;
}

/**
 * Main image with thumbnails. Arrows and thumbnails both switch; arrow keys work on the thumbnails.
 * The images sit in a row with CSS scroll snap, so you can also swipe the main image on touch and trackpad.
 */
export function ProductGallery({ images, label, labels, className }: ProductGalleryProps) {
  const l = useLabels('productGallery', DEFAULT_PRODUCT_GALLERY_LABELS, labels);
  const [i, setI] = useState(0);
  const thumbs = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  // The image a button or thumbnail is scrolling to. Until the row arrives, the images it passes do not count.
  const aim = useRef<number | null>(null);
  const current = useRef(0);
  current.current = i;
  const n = images.length;
  const scrollToImage = (k: number, smooth: boolean) => {
    const el = track.current;
    if (!el) return;
    const rtl = getComputedStyle(el).direction === 'rtl';
    const reduce = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const left = k * el.clientWidth;
    el.scrollTo({ left: rtl ? -left : left, behavior: smooth && !reduce ? 'smooth' : 'auto' });
  };
  const go = (k: number, focus = false) => {
    const next = (k + n) % n;
    aim.current = next;
    // Glide to the image next to this one; jump when the list loops around or a thumbnail is further away.
    scrollToImage(next, Math.abs(next - i) === 1);
    setI(next);
    if (focus) thumbs.current?.querySelectorAll<HTMLButtonElement>('button')[next]?.focus();
  };
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const read = () => {
      if (!el.clientWidth) return;
      const k = Math.min(n - 1, Math.max(0, Math.round(Math.abs(el.scrollLeft) / el.clientWidth)));
      if (aim.current !== null) { if (k === aim.current) aim.current = null; return; }
      setI(k);
    };
    const onScroll = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(read); };
    const release = () => { aim.current = null; };
    const own = ['wheel', 'touchstart', 'pointerdown'];
    el.addEventListener('scroll', onScroll, { passive: true });
    own.forEach((e) => el.addEventListener(e, release, { passive: true }));
    // A new width moves every image: put the current one back in view.
    const ro = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(() => { const left = current.current * el.clientWidth; if (Math.abs(Math.abs(el.scrollLeft) - left) > 1) { aim.current = current.current; el.scrollTo({ left: getComputedStyle(el).direction === 'rtl' ? -left : left, behavior: 'auto' }); } });
    ro?.observe(el);
    return () => { el.removeEventListener('scroll', onScroll); own.forEach((e) => el.removeEventListener(e, release)); ro?.disconnect(); cancelAnimationFrame(frame); };
  }, [n]);
  const onKey = (e: KeyboardEvent) => {
    const map: Record<string, number> = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: n - 1 };
    if (e.key in map) { e.preventDefault(); go(map[e.key], true); }
  };
  // The main image scrolls, so it is a tab stop. Arrow keys change the image here too; native key scrolling fights with scroll snap in Safari.
  const onStageKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const el = track.current;
    if (!el || e.target !== el) return;
    const rtl = getComputedStyle(el).direction === 'rtl';
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); go((e.key === 'ArrowRight') !== rtl ? i + 1 : i - 1); }
    else if (e.key === 'Home') { e.preventDefault(); go(0); }
    else if (e.key === 'End') { e.preventDefault(); go(n - 1); }
  };
  if (!n) return null;
  return (
    <section className={cx('rb-gallery', className)} aria-label={l.gallery(label)} aria-roledescription={l.roleDescription}>
      <div className="rb-gallery__stage">
        <div ref={track} className="rb-gallery__track" role="group" aria-label={l.stage} tabIndex={n > 1 ? 0 : undefined} onKeyDown={n > 1 ? onStageKey : undefined}>
          {images.map((img, k) => (
            <img key={k} src={img.src} alt={img.alt} aria-hidden={k === i ? undefined : true} loading={k === 0 ? undefined : 'lazy'} draggable={false} />
          ))}
        </div>
        {n > 1 && (
          <>
            <ButtonIcon className="rb-gallery__nav rb-gallery__nav--prev" hierarchy="secondary" size="sm" icon={<ChevronLeft />} aria-label={l.previous} onClick={() => go(i - 1)} />
            <ButtonIcon className="rb-gallery__nav rb-gallery__nav--next" hierarchy="secondary" size="sm" icon={<ChevronRight />} aria-label={l.next} onClick={() => go(i + 1)} />
            <p className="rb-gallery__counter" aria-live="polite">{i + 1} / {n}</p>
          </>
        )}
      </div>
      {n > 1 && (
        <div ref={thumbs} className="rb-gallery__thumbs" onKeyDown={onKey}>
          {images.map((img, k) => (
            <button key={k} type="button" className="rb-gallery__thumb" aria-current={k === i || undefined} aria-label={l.image(k + 1, n, img.alt)} tabIndex={k === i ? 0 : -1} onClick={() => go(k)}>
              <img src={img.thumb ?? img.src} alt="" />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

/* ---------- Variant picker ---------- */
export interface VariantOption {
  value: string;
  label: string;
  /** CSS color for type="color". */
  color?: string;
  /** Not available in this combination: still visible, crossed out, not selectable. */
  unavailable?: boolean;
  /** Why it is not available, for example "Sold out" or "Not with full colour". Shown as text, not only on hover. */
  reason?: string;
}
export interface VariantPickerLabels { unavailable: string }
export const DEFAULT_VARIANT_PICKER_LABELS: VariantPickerLabels = { unavailable: ', not available' };
export interface VariantPickerProps {
  /** Group label, e.g. "Color" or "Size". */
  label: string;
  /** Color swatches or size chips. */
  variant?: 'color' | 'size';
  /** @deprecated Use variant. Removed in 2.0.0. */
  type?: 'color' | 'size';
  options: VariantOption[];
  value?: string;
  defaultValue?: string;
  /** Called with the chosen value. */
  onValueChange?: (value: string) => void;
  /** @deprecated Use onValueChange. Removed in 2.0.0. */
  onChange?: (value: string) => void;
  name?: string;
  /** Link or button next to the label, e.g. "Size guide". */
  aside?: ReactNode;
  error?: string;
  /** Color swatches only: the name below each swatch, and the reason below one that is not available. */
  showNames?: boolean;
  /** Hides the label visually when a heading right above already names the group, for example the title of a step. Screen readers still get it. */
  hideLabel?: boolean;
  className?: string;
  labels?: Partial<VariantPickerLabels>;
}

/** Color swatches or size chips. A native radio group, so arrow keys and screen readers work out of the box. */
export function VariantPicker({ label, variant, type: typeProp, options, value, defaultValue, onValueChange, onChange, name, aside, error, showNames = false, hideLabel = false, labels, className }: VariantPickerProps) {
  const type = variant ?? typeProp ?? 'size';
  const l = useLabels('variantPicker', DEFAULT_VARIANT_PICKER_LABELS, labels);
  const [v, setValue] = useControlled<string | undefined>(value, defaultValue, (x) => { if (x === undefined) return; onValueChange?.(x); onChange?.(x); });
  const auto = useId();
  const locale = useLocale();
  const current = options.find((o) => o.value === v);
  const named = type === 'color' && showNames;
  // Without names, the reasons go in one line below the options, grouped: "XS and XXL: sold out."
  const reasons = named ? [] : Array.from(options.filter((o) => o.unavailable && o.reason).reduce((m, o) => m.set(o.reason as string, [...(m.get(o.reason as string) ?? []), o.label]), new Map<string, string[]>()));
  const ListFormat = (Intl as unknown as { ListFormat?: new (l: string, o: { type: 'conjunction' }) => { format: (items: string[]) => string } }).ListFormat;
  const list = (items: string[]) => (ListFormat ? new ListFormat(locale, { type: 'conjunction' }).format(items) : items.join(', '));
  return (
    <fieldset className={cx('rb-variant', `rb-variant--${type}`, named && 'rb-variant--named', className)} aria-labelledby={`${auto}-l`} aria-describedby={error ? `${auto}-e` : undefined}>
      <div className={cx('rb-variant__head', hideLabel && !aside && 'rb-visually-hidden')}>
        {/* The legend sits in a row with the aside, so it is not the first child of the fieldset and does not name it: aria-labelledby does. */}
        <legend id={`${auto}-l`} className={cx('rb-variant__legend', hideLabel && 'rb-visually-hidden')}>
          {label}{type === 'color' && current ? <span className="rb-variant__current">: {current.label}</span> : null}
        </legend>
        {aside}
      </div>
      <div className="rb-variant__options">
        {options.map((o) => (
          <label key={o.value} className={cx('rb-variant__option', o.unavailable && 'is-unavailable')} title={type === 'color' && !named ? o.label : undefined}>
            <input
              type="radio"
              className="rb-variant__input"
              name={name ?? auto}
              value={o.value}
              checked={v === o.value}
              disabled={o.unavailable}
              onChange={() => setValue(o.value)}
            />
            {named ? (
              <>
                <span className="rb-variant__swatch" style={{ ['--_c' as string]: o.color }} />
                <span className="rb-variant__name">{o.label}{o.unavailable && <span className="rb-visually-hidden">{l.unavailable}</span>}</span>
                {o.unavailable && o.reason && <span className="rb-variant__reason">{o.reason}</span>}
              </>
            ) : type === 'color' ? (
              <span className="rb-variant__swatch" style={{ ['--_c' as string]: o.color }}>
                <span className="rb-visually-hidden">{o.label}{o.unavailable ? l.unavailable : ''}{o.unavailable && o.reason ? `: ${o.reason}` : ''}</span>
              </span>
            ) : (
              <span className="rb-variant__chip">{o.label}{o.unavailable && <span className="rb-visually-hidden">{l.unavailable}{o.reason ? `: ${o.reason}` : ''}</span>}</span>
            )}
          </label>
        ))}
      </div>
      {reasons.length > 0 && <p className="rb-variant__reasons" aria-hidden="true">{reasons.map(([reason, names]) => `${list(names)}: ${reason}`).join('. ')}</p>}
      {error && <p id={`${auto}-e`} className="rb-variant__error">{error}</p>}
    </fieldset>
  );
}

/* ---------- Add to cart ---------- */
export interface AddToCartLabels { quantity: string; quantityOf: (productName: string) => string; soldOut: string }
export const DEFAULT_ADD_TO_CART_LABELS: AddToCartLabels = { quantity: 'Quantity', quantityOf: (productName) => `Quantity ${productName}`, soldOut: 'Sold out' };
export interface AddToCartSecondaryAction {
  label: ReactNode;
  /** Called with the chosen quantity. */
  onClick: (quantity: number) => void;
  loading?: boolean;
}
export interface AddToCartProps {
  onAdd: (quantity: number) => void;
  stock?: StockStatus;
  /** Override for the stock text, e.g. "Only 3 left". */
  stockText?: ReactNode;
  /** Delivery promise, e.g. "Order before 22:00, delivered tomorrow". */
  delivery?: ReactNode;
  /** Quantity from outside, when the page needs it live (for a price per quantity). */
  quantity?: number;
  /** Start quantity. Default: the lowest quantity you can order. */
  defaultQuantity?: number;
  onQuantityChange?: (quantity: number) => void;
  /** Minimum order. Default 1. */
  minQuantity?: number;
  maxQuantity?: number;
  /** Order unit, e.g. 25 when the product is sold per 25. Default 1. */
  quantityStep?: number;
  /** Line below the quantity and the button, e.g. "Add 200 more for €0.48 each". */
  quantityHint?: ReactNode;
  label?: string;
  productName?: string;
  /** Extra actions next to the button, e.g. a wishlist ButtonIcon. */
  aside?: ReactNode;
  loading?: boolean;
  /** Second, smaller action below the buy button, e.g. "Request a quote". */
  secondaryAction?: AddToCartSecondaryAction;
  /** One line that says when to choose the second action. */
  secondaryHint?: ReactNode;
  /** Button style. Accent (default) makes the buy action stand out from the brand color. */
  hierarchy?: 'accent' | 'primary';
  className?: string;
  labels?: Partial<AddToCartLabels>;
}

/** Purchase block on the product page: stock, quantity, add-to-cart button, delivery promise and an optional second action. */
export function AddToCart({ onAdd, stock = 'in-stock', stockText, delivery, quantity, defaultQuantity, onQuantityChange, minQuantity = 1, maxQuantity = 10, quantityStep = 1, quantityHint, label: labelProp, productName, aside, loading, secondaryAction, secondaryHint, hierarchy = 'accent', labels, className }: AddToCartProps) {
  const label = useText('addToCart.label', labelProp);
  const l = useLabels('addToCart', DEFAULT_ADD_TO_CART_LABELS, labels);
  const step = quantityStep >= 1 ? Math.round(quantityStep) : 1;
  const [q, setQ] = useControlled(quantity, defaultQuantity ?? Math.ceil(minQuantity / step) * step, onQuantityChange);
  const hintId = useId();
  const out = stock === 'out';
  // One action at a time: while one is busy, the other does not respond, so nothing is sent twice.
  const busy = Boolean(loading) || Boolean(secondaryAction?.loading);
  return (
    <div className={cx('rb-add-to-cart', className)}>
      <StockIndicator status={stock}>{stockText}</StockIndicator>
      <div className="rb-add-to-cart__row">
        <QuantityStepper value={q} onValueChange={setQ} min={minQuantity} max={maxQuantity} step={step} hint={quantityHint} disabled={out} label={productName ? l.quantityOf(productName) : l.quantity} />
        <Button className="rb-add-to-cart__button" hierarchy={hierarchy} iconLeading={<ShoppingCart />} disabled={out} loading={loading} aria-disabled={(busy && !loading) || undefined} onClick={() => onAdd(q)}>
          {out ? l.soldOut : label}
        </Button>
        {aside}
      </div>
      {delivery && !out && <p className="rb-add-to-cart__delivery"><Truck aria-hidden="true" />{delivery}</p>}
      {secondaryAction && (
        <div className="rb-add-to-cart__secondary">
          <Button hierarchy="secondary" loading={secondaryAction.loading} aria-disabled={(busy && !secondaryAction.loading) || undefined} aria-describedby={secondaryHint ? hintId : undefined} onClick={() => secondaryAction.onClick(q)}>
            {secondaryAction.label}
          </Button>
          {secondaryHint && <p id={hintId} className="rb-add-to-cart__secondary-hint">{secondaryHint}</p>}
        </div>
      )}
    </div>
  );
}
