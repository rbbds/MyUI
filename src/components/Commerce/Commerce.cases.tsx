import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Heart, Search } from 'lucide-react';
import { Badge } from '../Display/Display';
import { Text, TextLink } from '../Content/Text';
import { Button, ButtonIcon } from '../Button/Button';
import { Select } from '../Form/Select';
import { RangeSlider } from '../Form/RangeSlider';
import { SelectionCard, SelectionCardGroup } from '../Selection/SelectionCard';
import { Checkbox } from '../Selection/Checkbox';
import { Header } from '../Navigation/AppShell';
import { Breadcrumbs, Pagination } from '../Navigation/Navigation';
import { Stepper } from '../Navigation/Stepper';
import { Accordion } from '../Content/Content';
import { Price, Rating, QuantityStepper, StockIndicator, formatMoney } from './Basics';
import { ProductCard, ProductGrid } from './ProductCard';
import { CartItem, CartSummary, PromoCode, CartButton, MiniCart } from './Cart';
import { ProductGallery, VariantPicker, AddToCart } from './Product';
import { TierPricingTable, useTierPricing } from './TierPricing';
import { LocaleProvider } from '../../utils/locale';
import { nlNL } from '../../locales/nl-NL';
import { FilterGroup, ActiveFilters } from './Filters';
import { AddressFields } from './Checkout';
import { img, products } from './demo-data';

const meta: Meta = { title: 'E-commerce/Cases', parameters: { layout: 'padded' } };
export default meta;
type Story = StoryObj;

const grid = (min = 220): React.CSSProperties => ({ display: 'grid', gridTemplateColumns: `repeat(auto-fill,minmax(${min}px,1fr))`, gap: 24, alignItems: 'start' });
const col: React.CSSProperties = { display: 'grid', gap: 16, maxWidth: 420 };

/* ---------- Product card ---------- */
export const ProductCards: Story = {
  render: () => {
    const [wish, setWish] = useState<string[]>(['mok']);
    return (
      <div style={grid(240)}>
        {products.slice(0, 3).map((p) => (
          <ProductCard key={p.id} href="#" title={p.title} meta={p.meta} price={p.price} compareAt={p.compareAt} rating={p.rating} reviewCount={p.reviewCount} image={{ src: p.image, alt: '' }} swatches={p.swatches}
            badge={p.badge && <Badge color={p.badge === 'Sale' ? 'error' : 'brand'} size="sm">{p.badge}</Badge>}
            wishlisted={wish.includes(p.id)} onToggleWishlist={() => setWish((w) => (w.includes(p.id) ? w.filter((x) => x !== p.id) : [...w, p.id]))}
            onAddToCart={() => undefined} />
        ))}
      </div>
    );
  },
};
/** Hover effects: shadow (default), lift and none, and image hover zoom and dim. Hover or tab to a card to see it. Image hover stops with reduced motion. */
export const ProductCardHover: Story = {
  render: () => (
    <div style={grid(220)}>
      {([['shadow', 'none'], ['lift', 'none'], ['none', 'none'], ['shadow', 'zoom'], ['shadow', 'dim']] as const).map(([h, m], i) => {
        const p = products[i % products.length];
        return <ProductCard key={h + m} href="#" title={p.title} meta={'hoverEffect="' + h + '" mediaHover="' + m + '"'} price={p.price} image={{ src: p.image, alt: '' }} hoverEffect={h} mediaHover={m} />;
      })}
    </div>
  ),
};
/** B2B: two labels, a line under the title and a "from" price per piece, excluding VAT. */
export const ProductCardB2B: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 24, maxWidth: 800 }}>
      <ProductCard title="Cotton tote bag with your logo" href="#" meta="Northwind Promo" description="Delivered within 10 working days"
        badge={<><Badge color="brand">Bestseller</Badge><Badge color="success">Eco</Badge></>}
        price={2.45} pricePrefix="From" priceSuffix="per piece" vat="excl" onAddToCart={() => {}} />
      <ProductCard title="Ceramic mug with print" href="#" meta="Northwind Promo" description="Delivered within 5 working days"
        price={0.523} priceDecimals={3} pricePrefix="From" priceSuffix="per piece" vat="excl" onAddToCart={() => {}} />
    </div>
  ),
};

export const ProductCardHorizontal: Story = {
  render: () => <div style={{ maxWidth: 520 }}><ProductCard layout="horizontal" href="#" title={products[3].title} meta={products[3].meta} price={products[3].price} rating={products[3].rating} reviewCount={products[3].reviewCount} image={{ src: products[3].image }} stock="low" /></div>,
};
export const ProductCardSoldOut: Story = {
  render: () => <div style={{ maxWidth: 280 }}><ProductCard href="#" title={products[5].title} meta={products[5].meta} price={products[5].price} image={{ src: products[5].image }} stock="out" onAddToCart={() => undefined} /></div>,
};
export const ProductGridExample: Story = {
  render: () => (
    <ProductGrid aria-label="Products">
      {products.map((p) => <ProductCard key={p.id} href="#" title={p.title} meta={p.meta} price={p.price} compareAt={p.compareAt} rating={p.rating} reviewCount={p.reviewCount} image={{ src: p.image }} stock={p.stock} badge={p.badge && <Badge color={p.badge === 'Sale' ? 'error' : 'brand'} size="sm">{p.badge}</Badge>} />)}
    </ProductGrid>
  ),
};

/* ---------- Basics ---------- */
export const Prices: Story = {
  render: () => (
    <div style={col}>
      <Price amount={14.5} size="sm" />
      <Price amount={79.95} compareAt={99.95} />
      <Price amount={129} size="lg" suffix="incl. VAT" />
      <Price amount={9.99} suffix="per month" />
    </div>
  ),
};
/** Unit prices for large quantities: a prefix, three decimals, "per piece" and the VAT text. */
export const UnitPrices: Story = {
  render: () => (
    <div style={col}>
      <Price prefix="From" amount={0.523} decimals={3} suffix="per piece" vat="excl" />
      <Price amount={0.52} decimals={3} suffix="per piece" />
      <Price amount={0.489} compareAt={0.523} decimals={3} suffix="per piece" vat="excl" />
      <Price amount={261.5} vat="excl" />
      <Price amount={316.42} vat="incl" size="lg" />
    </div>
  ),
};
export const Ratings: Story = {
  render: () => (
    <div style={col}>
      <Rating value={4.5} count={128} />
      <Rating value={3} size="sm" count={12} />
      <Rating value={4.8} showValue count={64} />
    </div>
  ),
};
export const QuantitySteppers: Story = {
  render: () => {
    const [q, setQ] = useState(2);
    return (
      <div style={col}>
        <QuantityStepper value={q} onValueChange={setQ} max={5} label="Quantity mugs" />
        <span>Quantity: {q} (max 5)</span>
        <QuantityStepper size="sm" defaultValue={1} label="Quantity small" />
        <QuantityStepper disabled defaultValue={1} label="Quantity disabled" />
      </div>
    );
  },
};
export const OrderUnits: Story = {
  render: () => {
    const [q, setQ] = useState(50);
    return (
      <div style={col}>
        <QuantityStepper value={q} onValueChange={setQ} min={50} max={5000} step={25} label="Quantity pens" hint={q < 250 ? `Add ${250 - q} more for a lower price each` : 'You have the lowest price each'} />
        <span>Quantity: {q} (minimum 50, per 25, max 5000). Type 30 or 60 to see the message.</span>
        <QuantityStepper size="sm" defaultValue={12} min={1} max={120} step={12} label="Quantity boxes" />
      </div>
    );
  },
};
export const StockStatuses: Story = {
  render: () => (
    <div style={col}>
      <StockIndicator status="in-stock" />
      <StockIndicator status="low">Only 3 left</StockIndicator>
      <StockIndicator status="out" />
      <StockIndicator status="preorder">Pre-order, ships from December 1</StockIndicator>
    </div>
  ),
};

/* ---------- Cart ---------- */
const cartLines = [
  { id: 'sweater', title: products[0].title, image: { src: products[0].image }, options: ['Color: blue', 'Size: M'], price: 79.95, compareAt: 99.95, quantity: 1 },
  { id: 'mok', title: products[1].title, image: { src: products[1].image }, options: ['Color: terracotta'], price: 14.5, quantity: 2 },
];
/** A configured product: status, delivery date, the chosen specs, an Edit action and the price per piece. Below 480px the details collapse behind a Details button. */
export const ConfiguredProduct: Story = {
  render: () => {
    const [qty, setQty] = useState(100);
    const specs = (
      <>
        <Text variant="caption-regular">Print method: screen print, 1 colour</Text>
        <Text variant="caption-regular">Position: front, centred</Text>
        <Text variant="caption-regular">Logo: northwind-logo.svg</Text>
      </>
    );
    return (
      <div style={{ display: 'grid', gap: 32, maxWidth: 640 }}>
        <CartItem title="Tote bag with logo" href="#" options={['Natural', '100 pieces']} price={2.45} quantity={qty} minQuantity={50} quantityStep={50} maxQuantity={5000}
          onQuantityChange={setQty} onRemove={() => {}} status={<StockIndicator status="in-stock" />} meta="Delivered Thursday 9 January"
          actions={<Button hierarchy="link" size="sm">Edit</Button>} priceNote="€2.45 per piece">
          {specs}
        </CartItem>
        <CartItem title="Tote bag with logo" options={['Natural', '100 pieces']} price={2.45} quantity={100} readOnly status={<Badge color="warning">Proof needed</Badge>}
          meta="Delivered Thursday 9 January" actions={<Button hierarchy="link" size="sm">Edit</Button>} priceNote="€2.45 per piece">
          {specs}
        </CartItem>
      </div>
    );
  },
};

export const CartItems: Story = {
  render: () => {
    const [lines, setLines] = useState(cartLines);
    return (
      <div style={{ display: 'grid', gap: 24, maxWidth: 640 }}>
        {lines.map((l) => (
          <CartItem key={l.id} href="#" {...l} onQuantityChange={(q) => setLines((ls) => ls.map((x) => (x.id === l.id ? { ...x, quantity: q } : x)))} onRemove={() => setLines((ls) => ls.filter((x) => x.id !== l.id))} />
        ))}
        {lines.length === 0 && <p>All items removed.</p>}
        <hr />
        <CartItem size="sm" readOnly {...cartLines[1]} />
      </div>
    );
  },
};
export const CartSummaryExample: Story = {
  render: () => {
    const [code, setCode] = useState<string | null>(null);
    const discount = code ? -10.9 : 0;
    return (
      <div style={{ maxWidth: 380 }}>
        <CartSummary subtotal={108.95} lines={[{ label: 'Shipping', amount: 0, note: 'Free' }, ...(code ? [{ label: `Discount (${code})`, amount: discount }] : [])]} total={108.95 + discount}
          promo={<PromoCode applied={code} onRemove={() => setCode(null)} onApply={(c) => (c.toUpperCase() === 'WELCOME10' ? void setCode('WELCOME10') : 'We do not know this code. Try WELCOME10.')} />}
          actions={<Button fullWidth>Checkout</Button>} />
      </div>
    );
  },
};
export const OrderSummary: Story = {
  render: () => (
    <div style={{ maxWidth: 380 }}>
      <CartSummary title="Your order" subtotal={108.95} lines={[{ label: 'Shipping', amount: 4.95 }, { label: 'Discount', amount: -10.9 }]} total={102.99}>
        {cartLines.map((l) => <CartItem key={l.id} size="sm" readOnly {...l} />)}
      </CartSummary>
    </div>
  ),
};
export const PromoCodeExample: Story = {
  render: () => {
    const [code, setCode] = useState<string | null>(null);
    return <div style={{ maxWidth: 380 }}><PromoCode applied={code} onRemove={() => setCode(null)} onApply={async (c) => { await new Promise((r) => setTimeout(r, 600)); return c.toUpperCase() === 'WELCOME10' ? void setCode('WELCOME10') : 'We do not know this code.'; }} /><p style={{ fontSize: 13 }}>Try WELCOME10.</p></div>;
  },
};
export const MiniCartExample: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    const [lines, setLines] = useState(cartLines);
    const count = lines.reduce((n, l) => n + l.quantity, 0);
    const sub = lines.reduce((n, l) => n + l.price * l.quantity, 0);
    return (
      <>
        <Header logo={<strong>Shop</strong>} links={[{ label: 'New', href: '#' }, { label: 'Home', href: '#' }]} actions={<CartButton count={count} onClick={() => setOpen(true)} />} />
        <MiniCart open={open} onClose={() => setOpen(false)} itemCount={count} subtotal={sub} note={sub < 50 ? `${formatMoney(50 - sub)} to go for free shipping` : 'Your order ships for free'}>
          {lines.map((l) => <CartItem key={l.id} size="sm" {...l} onQuantityChange={(q) => setLines((ls) => ls.map((x) => (x.id === l.id ? { ...x, quantity: q } : x)))} onRemove={() => setLines((ls) => ls.filter((x) => x.id !== l.id))} />)}
        </MiniCart>
      </>
    );
  },
};

/* ---------- Product page parts ---------- */
const galleryImages = [
  { src: img('sweater', '#eef2f7', '#3b5b8c'), alt: 'Sweater, front' },
  { src: img('sweater', '#e5ebf3', '#2c4770'), alt: 'Sweater, back' },
  { src: img('sweater', '#f3efe8', '#3b5b8c'), alt: 'Sweater, fabric detail' },
  { src: img('sweater', '#e9eef0', '#3b5b8c'), alt: 'Sweater, worn' },
];
export const Gallery: Story = { render: () => <div style={{ maxWidth: 480 }}><ProductGallery label="Wool sweater" images={galleryImages} /></div> };
const colors = [
  { value: 'blue', label: 'Blue', color: '#3b5b8c' }, { value: 'red', label: 'Rust red', color: '#b5473a' },
  { value: 'creme', label: 'Crème', color: '#e6dccb' }, { value: 'black', label: 'Black', color: '#2f2f2f', unavailable: true },
];
const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((s) => ({ value: s, label: s, unavailable: s === 'XS' || s === 'XXL' }));
export const VariantPickers: Story = {
  render: () => (
    <div style={col}>
      <VariantPicker variant="color" label="Color" options={colors} defaultValue="blue" />
      <VariantPicker label="Size" options={sizes} aside={<Button hierarchy="link" size="sm">Size guide</Button>} />
      <VariantPicker label="Size" options={sizes} error="Choose a size." />
    </div>
  ),
};
/** The name below each swatch, and the reason below one that is not available: nothing is only on hover. Without names, reasons go in one line below the options. */
export const VariantPickerNamesAndReasons: Story = {
  render: () => {
    const withReasons = colors.map((c) => (c.unavailable ? { ...c, reason: 'Sold out' } : c));
    const sizesWithReasons = sizes.map((s) => (s.unavailable ? { ...s, reason: 'sold out' } : s));
    return (
      <div style={col}>
        <VariantPicker variant="color" label="Color" options={withReasons} defaultValue="blue" showNames />
        <VariantPicker variant="color" label="Color" options={withReasons} defaultValue="blue" />
        <VariantPicker label="Size" options={sizesWithReasons} defaultValue="M" />
      </div>
    );
  },
};
export const AddToCartExample: Story = {
  render: () => {
    const [msg, setMsg] = useState('');
    return (
      <div style={col}>
        <AddToCart productName="Wool sweater" stock="low" stockText="Only 3 left" delivery="Order before 22:00, delivered tomorrow" onAdd={(q) => setMsg(`${q} added to your cart`)} aside={<ButtonIcon hierarchy="secondary" icon={<Heart />} aria-label="Save to wishlist" />} />
        <p role="status">{msg}</p>
        <AddToCart stock="out" onAdd={() => undefined} />
      </div>
    );
  },
};
export const BulkOrder: Story = {
  name: 'Bulk order with a second action',
  render: () => {
    const [q, setQ] = useState(50);
    const [msg, setMsg] = useState('');
    const [busy, setBusy] = useState(false);
    const quote = (n: number) => { setBusy(true); window.setTimeout(() => { setBusy(false); setMsg(`Quote requested for ${n} pens`); }, 1500); };
    return (
      <div style={{ ...col, maxWidth: 440 }}>
        <AddToCart
          productName="Ballpoint pen"
          quantity={q}
          onQuantityChange={setQ}
          minQuantity={50}
          maxQuantity={5000}
          quantityStep={25}
          quantityHint={q < 250 ? `Add ${250 - q} more for a lower price each` : 'You have the lowest price each'}
          delivery="Delivered in 8 working days"
          onAdd={(n) => setMsg(`${n} pens added to your cart`)}
          secondaryAction={{ label: 'Request a quote', onClick: quote, loading: busy }}
          secondaryHint="For large orders or a custom print. You get a price within one working day."
        />
        <p role="status">{msg}</p>
      </div>
    );
  },
};

/* ---------- Tier pricing ---------- */
const penTiers = [{ min: 50, unitPrice: 0.52 }, { min: 250, unitPrice: 0.48 }, { min: 500, unitPrice: 0.45 }, { min: 1000, unitPrice: 0.41 }];
export const TierPricingTables: Story = {
  name: 'Tier pricing table',
  render: () => (
    <div style={{ display: 'grid', gap: 32, maxWidth: 360 }}>
      <TierPricingTable title="Volume prices" tiers={penTiers} quantity={300} decimals={3} vat="excl" />
      <TierPricingTable title="Volume prices" tiers={penTiers} quantity={300} decimals={3} density="compact" showSaving={false} indicative footnote="Until you choose a print." />
      <TierPricingTable title="Volume prices" tiers={penTiers} decimals={3} vat="excl" loading />
    </div>
  ),
};
export const TierPricingWithAddToCart: Story = {
  name: 'Tier pricing with Add to cart',
  render: () => {
    const [q, setQ] = useState(50);
    const [msg, setMsg] = useState('');
    const { active, hint } = useTierPricing(penTiers, q, { decimals: 3 });
    return (
      <div style={{ display: 'grid', gap: 24, maxWidth: 440 }}>
        <Price prefix="From" amount={active ? active.unitPrice : penTiers[0].unitPrice} decimals={3} suffix="per piece" vat="excl" size="lg" />
        <TierPricingTable title="Volume prices" tiers={penTiers} quantity={q} onTierSelect={(tier) => setQ(tier.min)} decimals={3} vat="excl" />
        <AddToCart productName="Ballpoint pen" quantity={q} onQuantityChange={setQ} minQuantity={50} maxQuantity={5000} quantityStep={25} quantityHint={hint} delivery="Delivered in 8 working days" onAdd={(n) => setMsg(`${n} pens added to your cart`)} />
        <p role="status">{msg}</p>
      </div>
    );
  },
};

function DutchBulkOrder() {
  const [q, setQ] = useState(50);
  const [msg, setMsg] = useState('');
  const { active, hint } = useTierPricing(penTiers, q, { decimals: 3 });
  return (
    <div style={{ display: 'grid', gap: 24, maxWidth: 440 }}>
      <Price prefix="Vanaf" amount={active ? active.unitPrice : penTiers[0].unitPrice} decimals={3} suffix="per stuk" vat="excl" size="lg" />
      <TierPricingTable title="Staffelprijzen" tiers={penTiers} quantity={q} onTierSelect={(tier) => setQ(tier.min)} decimals={3} vat="excl" footnote="Inclusief één drukpositie." />
      <AddToCart
        productName="Balpen"
        quantity={q}
        onQuantityChange={setQ}
        minQuantity={50}
        maxQuantity={5000}
        quantityStep={25}
        quantityHint={hint}
        delivery="Geleverd binnen 8 werkdagen"
        onAdd={(n) => setMsg(`${n} balpennen toegevoegd aan je winkelwagen`)}
        secondaryAction={{ label: 'Offerte aanvragen', onClick: (n) => setMsg(`Offerte aangevraagd voor ${n} balpennen`) }}
        secondaryHint="Voor grote aantallen of een eigen opdruk. Je krijgt binnen één werkdag een prijs."
      />
      <p role="status">{msg}</p>
    </div>
  );
}
/** The same flow fully in Dutch: the nl-NL locale for the texts of MyUI, and Dutch texts from the page itself. */
export const TierPricingDutch: Story = {
  name: 'Tier pricing with Add to cart, in Dutch',
  render: () => <LocaleProvider locale={nlNL}><DutchBulkOrder /></LocaleProvider>,
};

/* ---------- Checkout parts ---------- */
export const DeliveryAndPayment: Story = {
  name: 'Delivery and payment options',
  render: () => {
    const [d, setD] = useState('home');
    const [p, setP] = useState('ideal');
    return (
      <div style={{ display: 'grid', gap: 32, maxWidth: 520 }}>
        <SelectionCardGroup legend="Delivery">
          <SelectionCard name="d" value="home" checked={d === 'home'} onChange={() => setD('home')} title="Home delivery" description="Tomorrow between 9:00 and 18:00" aside="Free" />
          <SelectionCard name="d" value="evening" checked={d === 'evening'} onChange={() => setD('evening')} title="Evening delivery" description="Tomorrow between 18:00 and 22:00" aside="€ 2,95" />
          <SelectionCard name="d" value="pickup" checked={d === 'pickup'} onChange={() => setD('pickup')} title="Pick up at a pickup point" description="From the day after tomorrow, choose a point in the next step" aside="Free" />
        </SelectionCardGroup>
        <SelectionCardGroup legend="Payment method">
          <SelectionCard name="p" value="ideal" checked={p === 'ideal'} onChange={() => setP('ideal')} title="iDEAL" description="Pay straight away with your own bank" />
          <SelectionCard name="p" value="card" checked={p === 'card'} onChange={() => setP('card')} title="Credit card" description="Visa of Mastercard" />
          <SelectionCard name="p" value="later" checked={p === 'later'} onChange={() => setP('later')} title="Pay later" description="Within 14 days" aside="€ 1,00" />
        </SelectionCardGroup>
      </div>
    );
  },
};
/** A neutral stand-in for the logo of a payment method. Use your own logo here: an <img> or an <svg>. */
const LogoPlaceholder = () => (
  <svg viewBox="0 0 40 24" aria-hidden="true"><rect width="40" height="24" rx="4" fill="var(--color-surface-tertiary)" /></svg>
);
const withLogo = (cost: string) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--base-spacing-3)' }}>{cost}<LogoPlaceholder /></span>
);
export const PaymentMethods: Story = {
  name: 'Payment methods with extra costs',
  render: () => {
    const [p, setP] = useState('account');
    return (
      <div style={{ maxWidth: 520 }}>
        <SelectionCardGroup legend="Payment method">
          <SelectionCard name="pm" value="bank" checked={p === 'bank'} onChange={() => setP('bank')} title="Bank transfer" description="Pay straight away with your own bank" aside={withLogo('Free')} />
          <SelectionCard name="pm" value="card" checked={p === 'card'} onChange={() => setP('card')} title="Credit card" description="All major cards" meta="2% surcharge for card payments" aside={withLogo('+ 2%')} />
          <SelectionCard name="pm" value="account" checked={p === 'account'} onChange={() => setP('account')} title="Pay on account" description="Invoice, pay within 30 days" meta="For business customers" aside={withLogo('+ €1.00')}>
            {p === 'account' ? <TextLink href="#pay-on-account" size="small">How pay on account works</TextLink> : null}
          </SelectionCard>
        </SelectionCardGroup>
      </div>
    );
  },
};
export const Address: Story = {
  render: () => {
    const [a, setA] = useState({});
    return <div style={{ maxWidth: 520 }}><AddressFields value={a} onValueChange={setA} /></div>;
  },
};

/* ---------- Filters ---------- */
const brandOptions = ['Northlight', 'Clay Studio', 'Carry Co', 'Light & Co', 'Greenhouse', 'Stride', 'Home & Hearth', 'Linen Closet'].map((b, i) => ({ value: b, label: b, count: 40 - i * 4 }));
export const Filters: Story = {
  render: () => {
    const [brands, setBrands] = useState<string[]>(['Northlight']);
    const [price, setPrice] = useState<[number, number]>([20, 150]);
    return (
      <div style={{ maxWidth: 300 }}>
        <FilterGroup title="Brand" options={brandOptions} value={brands} onValueChange={setBrands} limit={5} />
        <FilterGroup title="Price">
          <RangeSlider label="Price" hideLabel min={0} max={250} step={5} value={price} onValueChange={setPrice} formatValue={(v) => formatMoney(v)} labels={{ min: 'Minimum price', max: 'Maximum price' }} />
        </FilterGroup>
        <FilterGroup title="Availability" defaultOpen={false} options={[{ value: 'stock', label: 'In stock', count: 182 }, { value: 'sale', label: 'On sale', count: 23 }]} />
      </div>
    );
  },
};
const colorOptions = [
  { value: 'black', label: 'Black', count: 42, swatch: '#1f2937' },
  { value: 'white', label: 'White', count: 31, swatch: '#ffffff' },
  { value: 'navy', label: 'Navy', count: 18, swatch: '#1e3a8a' },
  { value: 'red', label: 'Red', count: 12, swatch: '#b91c1c' },
  { value: 'green', label: 'Green', count: 9, swatch: '#15803d' },
  { value: 'natural', label: 'Natural', count: 7, swatch: '#e7dccb' },
  { value: 'pink', label: 'Pink', count: 0, swatch: '#f9a8d4', disabled: true },
];
/** Options with a swatch become color swatches: one checkbox per color, the name below. */
export const ColorFilter: Story = {
  render: () => {
    const [colors, setColors] = useState<string[]>(['navy', 'natural']);
    return <div style={{ maxWidth: 300 }}><FilterGroup title="Color" options={colorOptions} value={colors} onValueChange={setColors} limit={6} /></div>;
  },
};
export const ActiveFilterTags: Story = {
  render: () => {
    const [f, setF] = useState([{ id: 'b', label: 'Northlight' }, { id: 'c', label: 'Blue' }, { id: 'p', label: '€20 to €150' }]);
    return <ActiveFilters filters={f} resultCount={24 + f.length * 10} onRemove={(id) => setF((x) => x.filter((y) => y.id !== id))} onClear={() => setF([])} />;
  },
};
export const PriceRange: Story = {
  render: () => <div style={{ maxWidth: 360 }}><RangeSlider label="Price" min={0} max={250} step={5} defaultValue={[25, 175]} formatValue={(v) => formatMoney(v)} hint="Drag both handles or use the arrow keys." labels={{ min: 'Minimum price', max: 'Maximum price' }} /></div>,
};

/* ---------- Example pages ---------- */
const shopHeader = (count: number, onCart?: () => void) => (
  <Header logo={<strong>Shop</strong>} links={[{ label: 'New', href: '#' }, { label: 'Clothing', href: '#', current: true }, { label: 'Home', href: '#' }]}
    actions={<><ButtonIcon hierarchy="tertiary" icon={<Search />} aria-label="Search" /><CartButton count={count} onClick={onCart} /></>} />
);
const page: React.CSSProperties = { display: 'grid', gap: 24, maxWidth: 1200, margin: '0 auto', padding: '24px 0' };

export const ProductListingPage: Story = {
  name: 'Example: product listing',
  parameters: { layout: 'fullscreen' },
  render: () => {
    const [brands, setBrands] = useState<string[]>(['Northlight']);
    return (
      <>
        {shopHeader(3)}
        <main style={{ ...page, padding: 24 }}>
          <Breadcrumbs items={[{ label: 'Home', href: '#' }, { label: 'Clothing', href: '#' }, { label: 'Sweaters' }]} />
          <h1 style={{ margin: 0, fontFamily: 'var(--text-headings-h2-font-family)', fontSize: 'var(--text-headings-h2-font-size)', lineHeight: 'var(--text-headings-h2-line-height)', fontWeight: 'var(--text-headings-h2-font-weight)' as never }}>Sweaters</h1>
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(200px,260px) 1fr', gap: 32 }}>
            <aside aria-labelledby="flt-h">
              <h2 id="flt-h" className="rb-visually-hidden">Filters</h2>
              <FilterGroup title="Brand" options={brandOptions} value={brands} onValueChange={setBrands} limit={5} />
              <FilterGroup title="Price"><RangeSlider label="Price" hideLabel min={0} max={250} step={5} defaultValue={[0, 250]} formatValue={(v) => formatMoney(v)} labels={{ min: 'Minimum price', max: 'Maximum price' }} /></FilterGroup>
            </aside>
            <div style={{ display: 'grid', gap: 24, alignContent: 'start' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: 16, flexWrap: 'wrap' }}>
                <ActiveFilters resultCount={24} filters={brands.map((b) => ({ id: b, label: b }))} onRemove={(id) => setBrands((x) => x.filter((y) => y !== id))} onClear={() => setBrands([])} />
                <div style={{ width: 220 }}><Select label="Sort by" size="sm" options={[{ value: 'pop', label: 'Popular' }, { value: 'low', label: 'Price low to high' }, { value: 'high', label: 'Price high to low' }, { value: 'new', label: 'Newest' }]} /></div>
              </div>
              <ProductGrid aria-label="Sweaters">{products.map((p) => <ProductCard key={p.id} href="#" title={p.title} meta={p.meta} price={p.price} compareAt={p.compareAt} rating={p.rating} reviewCount={p.reviewCount} image={{ src: p.image }} stock={p.stock} />)}</ProductGrid>
              <Pagination page={1} pageCount={4} onPageChange={() => undefined} />
            </div>
          </div>
        </main>
      </>
    );
  },
};

export const ProductDetailPage: Story = {
  name: 'Example: product page',
  parameters: { layout: 'fullscreen' },
  render: () => {
    const [open, setOpen] = useState(false);
    const [count, setCount] = useState(3);
    return (
      <>
        {shopHeader(count, () => setOpen(true))}
        <main style={{ ...page, padding: 24 }}>
          <Breadcrumbs items={[{ label: 'Home', href: '#' }, { label: 'Sweaters', href: '#' }, { label: 'Wool crew neck sweater' }]} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))', gap: 48, alignItems: 'start' }}>
            <ProductGallery label="Wool crew neck sweater" images={galleryImages} />
            <div style={{ display: 'grid', gap: 20 }}>
              <div style={{ display: 'grid', gap: 8 }}>
                <span style={{ color: 'var(--color-foreground-tertiary)' }}>Northlight</span>
                <h1 style={{ margin: 0, fontFamily: 'var(--text-headings-h3-font-family)', fontSize: 'var(--text-headings-h3-font-size)', lineHeight: 'var(--text-headings-h3-line-height)', fontWeight: 'var(--text-headings-h3-font-weight)' as never }}>Wool crew neck sweater</h1>
                <Rating value={4.5} count={128} showValue />
              </div>
              <Price amount={79.95} compareAt={99.95} size="lg" />
              <VariantPicker variant="color" label="Color" options={colors} defaultValue="blue" />
              <VariantPicker label="Size" options={sizes} defaultValue="M" aside={<Button hierarchy="link" size="sm">Size guide</Button>} />
              <AddToCart productName="Wool sweater" stock="in-stock" delivery="Order before 22:00, delivered tomorrow" onAdd={(q) => { setCount((c) => c + q); setOpen(true); }} />
              <Accordion headingLevel={2} items={[{ id: 'm', title: 'Material and care', content: '100% merino wool. Wash at 30 degrees on the wool cycle.' }, { id: 'v', title: 'Shipping and returns', content: 'Free shipping from €50. Free returns within 30 days.' }]} />
            </div>
          </div>
        </main>
        <MiniCart open={open} onClose={() => setOpen(false)} itemCount={count} subtotal={108.95 + (count - 3) * 79.95} note="Your order ships for free">
          {cartLines.map((l) => <CartItem key={l.id} size="sm" {...l} onRemove={() => undefined} />)}
        </MiniCart>
      </>
    );
  },
};

export const CartPage: Story = {
  name: 'Example: cart',
  parameters: { layout: 'fullscreen' },
  render: () => {
    const [lines, setLines] = useState(cartLines);
    const [code, setCode] = useState<string | null>(null);
    const sub = lines.reduce((n, l) => n + l.price * l.quantity, 0);
    const disc = code ? -Math.round(sub * 10) / 100 : 0;
    return (
      <>
        {shopHeader(lines.reduce((n, l) => n + l.quantity, 0))}
        <main style={{ ...page, padding: 24, gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))', alignItems: 'start' }}>
          <section aria-labelledby="cart-h" style={{ display: 'grid', gap: 24, gridColumn: 'span 1' }}>
            <h1 id="cart-h" style={{ margin: 0, fontFamily: 'var(--text-headings-h3-font-family)', fontSize: 'var(--text-headings-h3-font-size)', fontWeight: 'var(--text-headings-h3-font-weight)' as never }}>Cart</h1>
            {lines.map((l) => <CartItem key={l.id} href="#" {...l} onQuantityChange={(q) => setLines((ls) => ls.map((x) => (x.id === l.id ? { ...x, quantity: q } : x)))} onRemove={() => setLines((ls) => ls.filter((x) => x.id !== l.id))} />)}
          </section>
          <CartSummary subtotal={sub} lines={[{ label: 'Shipping', amount: 0, note: sub >= 50 ? 'Free' : formatMoney(4.95) }, ...(code ? [{ label: `Discount (${code})`, amount: disc }] : [])]} total={sub + disc + (sub >= 50 ? 0 : 4.95)}
            promo={<PromoCode applied={code} onRemove={() => setCode(null)} onApply={(c) => (c.toUpperCase() === 'WELCOME10' ? void setCode('WELCOME10') : 'We do not know this code.')} />}
            actions={<Button fullWidth>Continue to checkout</Button>} />
        </main>
      </>
    );
  },
};

export const CheckoutPage: Story = {
  name: 'Example: checkout',
  parameters: { layout: 'fullscreen' },
  render: () => {
    const [a, setA] = useState({});
    const [d, setD] = useState('home');
    return (
      <>
        {shopHeader(3)}
        <main style={{ ...page, padding: 24 }}>
          <Stepper steps={[{ title: 'Details' }, { title: 'Delivery' }, { title: 'Payment' }, { title: 'Done' }]} current={1} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))', gap: 48, alignItems: 'start' }}>
            <form style={{ display: 'grid', gap: 32, minWidth: 0 }} onSubmit={(e) => e.preventDefault()}>
              <section style={{ display: 'grid', gap: 16 }}>
                <h2 style={{ margin: 0, fontFamily: 'var(--text-headings-h4-font-family)', fontSize: 'var(--text-headings-h4-font-size)', fontWeight: 'var(--text-headings-h4-font-weight)' as never }}>Delivery address</h2>
                <AddressFields value={a} onValueChange={setA} />
                <Checkbox label="Billing address is the same" defaultChecked />
              </section>
              <SelectionCardGroup legend="Delivery">
                <SelectionCard name="d2" value="home" checked={d === 'home'} onChange={() => setD('home')} title="Home delivery" description="Tomorrow between 9:00 and 18:00" aside="Free" />
                <SelectionCard name="d2" value="evening" checked={d === 'evening'} onChange={() => setD('evening')} title="Evening delivery" description="Tomorrow between 18:00 and 22:00" aside="€ 2,95" />
              </SelectionCardGroup>
              <div><Button type="submit">Continue to payment</Button></div>
            </form>
            <CartSummary title="Your order" subtotal={108.95} lines={[{ label: 'Shipping', amount: d === 'evening' ? 2.95 : 0, note: d === 'evening' ? undefined : 'Free' }]} total={108.95 + (d === 'evening' ? 2.95 : 0)}>
              {cartLines.map((l) => <CartItem key={l.id} size="sm" readOnly {...l} />)}
            </CartSummary>
          </div>
        </main>
      </>
    );
  },
};
