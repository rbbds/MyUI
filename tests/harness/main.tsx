import { Hero } from '../../src/components/Marketing/Hero';
import { FeatureGrid, FeatureItem, PricingGrid } from '../../src/components/Marketing/FeatureItem';
import { PricingCard } from '../../src/components/Marketing/PricingCard';
import { Testimonial } from '../../src/components/Marketing/Testimonial';
import { Stat, StatGroup } from '../../src/components/Marketing/Stat';
import { IconList, IconListItem } from '../../src/components/Marketing/IconList';
import { CtaSection } from '../../src/components/Marketing/CtaSection';
import { CodeBlock } from '../../src/components/Content/CodeBlock';
import { SkipLink } from '../../src/components/Navigation/SkipLink';
import { SectionHeader as SH2 } from '../../src/components/Portal/SectionHeader';
import { MetricCard } from '../../src/components/Portal/MetricCard';
import { ProductGallery } from '../../src/components/Commerce/Product';
import { FilterGroup as FilterGroupH } from '../../src/components/Commerce/Filters';
import { useRef, useState, type ChangeEvent, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';

function FieldLive() {
  const [ok, setOk] = useState(false);
  return <div style={{ width: 360 }}><Input id="live" label="Discount code" hint="Try it." success={ok ? 'Code applied.' : undefined} defaultValue="WELCOME10" /><button id="check" onClick={() => setOk(true)}>Check</button></div>;
}
import '../../src/styles/index.css';
import { AddToCart, Skeleton, Alert, Badge, Breadcrumbs, Button, ButtonGroup, ButtonIcon, Calendar, Card, Carousel, CartButton, Chart, CartItem, CartSummary, Combobox, CommandMenu, MultiSelect, DatePicker, DateRangePicker, DropdownMenu, DualSidebar, FileUpload, FileUploadItem, Footer, Header, Input, LinkProvider, LocaleProvider, MobileNav, Modal, NavItem, NavItem as NavItemLink, Pagination, Popover, Price, QuantityStepper, SearchInput, SectionHeader, SelectionCard, SelectionCardGroup, Spinner, Table, TableBulkActions, TableCard, Tabs, TierPricingTable, Toast, ToastRegion, Tooltip, useTierPricing, VariantPicker } from '../../src';
import { Info } from 'lucide-react';
import { Slider } from '../../src/components/Form/Slider';
import { PasswordInput } from '../../src/components/Portal/PasswordInput';
import { ProductCard as ProductCardH } from '../../src/components/Commerce/ProductCard';
import { Text, TextLink } from '../../src/components/Content/Text';
import { Checkbox, Radio, RadioGroup, Toggle } from '../../src/components/Selection/Checkbox';
import { List, ListItem } from '../../src/components/Display/List';
import { StepList, StepListItem } from '../../src/components/Content/StepList';
import { MediaTile, MediaTileGroup, MediaTileUpload } from '../../src/components/Content/MediaTile';
import { PriceBreakdown, type PriceBreakdownStatus } from '../../src/components/Commerce/PriceBreakdown';
import { ActionBar } from '../../src/components/Commerce/ActionBar';
import { nlNL } from '../../src/locales/nl-NL';
import '../../src/templates/templates.css';
import { ShaderBackground, ShaderImage } from '../../src/effects';
import { ProductConfigurator } from '../../src/templates/configurator/Configurator';
import { tote, toteLogoFirst } from '../../src/templates/configurator/products.ts';

/** One scenario per test, picked with ?s=name. Keep them small: one question each. */
function InModal({ children, toast }: { children?: ReactNode; toast?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open modal</Button>
      <Modal open={open} onClose={() => setOpen(false)} title="Modal title">{children}</Modal>
      {toast && <ToastRegion><Toast title="Saved" color="success" /></ToastRegion>}
    </>
  );
}

const megaLinks = [
  { label: 'Product', menu: { columns: [{ heading: 'Features', links: [{ label: 'Analytics', href: '#a' }, { label: 'Projects', href: '#p', current: true }] }, { heading: 'Learn', links: [{ label: 'Guides', href: '#g' }] }] } },
  { label: 'Solutions', menu: { columns: [{ heading: 'Pages', links: [{ label: 'For teams', href: '#t' }] }] } },
  { label: 'Pricing', href: '#price' },
];

const options = [{ value: 'nl', label: 'Netherlands' }, { value: 'be', label: 'Belgium' }, { value: 'de', label: 'Germany' }];

function BuyBulk() {
  const [q, setQ] = useState(50);
  const [log, setLog] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  return (
    <div style={{ width: 440 }}>
      <AddToCart productName="Pen" quantity={q} onQuantityChange={setQ} minQuantity={50} maxQuantity={5000} quantityStep={25} quantityHint={`Hint for ${q}`} onAdd={(n) => setLog((l) => [...l, `add ${n}`])} aside={<ButtonIcon icon={<Info />} aria-label="Save" />} secondaryAction={{ label: 'Request a quote', loading: busy, onClick: (n) => { setBusy(true); setLog((l) => [...l, `quote ${n}`]); } }} secondaryHint="For large orders." />
      <p data-testid="log">{log.join(', ')}</p>
      <Button onClick={() => setBusy(false)}>Done</Button>
    </div>
  );
}
function TierHintNl() { const { hint } = useTierPricing(tiers, 300, { decimals: 3 }); return <p data-testid="hint">{hint}</p>; }
const tiers = [{ min: 250, unitPrice: 0.48 }, { min: 50, unitPrice: 0.52 }, { min: 1000, unitPrice: 0.41 }];
function TierDemo() {
  const [q, setQ] = useState(50);
  const { hint } = useTierPricing(tiers, q, { decimals: 3 });
  return (
    <div style={{ width: 360 }}>
      <TierPricingTable title="Volume prices" tiers={tiers} quantity={q} onTierSelect={(t) => setQ(t.min)} decimals={3} vat="excl" footnote="One print included" />
      <p data-testid="q">{q}</p>
      <p data-testid="hint">{hint}</p>
      <Button onClick={() => setQ(20)}>Below</Button>
    </div>
  );
}
function CardSlots() {
  const [v, setV] = useState('a');
  const [clicks, setClicks] = useState(0);
  return (
    <div style={{ width: 420 }}>
      <SelectionCardGroup legend="Method">
        <SelectionCard name="m" value="a" checked={v === 'a'} onChange={() => setV('a')} title="Print" badge={<Badge size="sm">Recommended</Badge>} description="Any colors." meta="8 working days" />
        <SelectionCard name="m" value="b" checked={v === 'b'} onChange={() => setV('b')} title="Screen" description="Solid colors." meta="Max. 4 colors">
          {v === 'b' && <Alert color="warning" title="Your logo has 6 colors" actions={<Button size="sm" onClick={() => setClicks((n) => n + 1)}>Use fewer colors</Button>} />}
        </SelectionCard>
        <SelectionCard name="m" value="c" title="Engraving" description="Lasered." meta="Not available for this material." disabled />
      </SelectionCardGroup>
      <p data-testid="state">{v} {clicks}</p>
    </div>
  );
}
function Files() {
  const [log, setLog] = useState<string[]>([]);
  const add = (x: string) => setLog((l) => [...l, x]);
  return (
    <div style={{ width: 512 }}>
      <div data-testid="plain"><FileUpload onFiles={() => {}} hint="PDF" /></div>
      <div data-testid="loose"><FileUploadItem name="old.pdf" size="1 KB" progress={40} onRemove={() => add('remove old')} /></div>
      <div data-testid="group">
        <FileUpload onFiles={() => {}} hint="PNG">
          <FileUploadItem name="a.png" size="1 MB" status="processing" onRemove={() => add('remove a')} />
          <FileUploadItem name="a-very-long-file-name-that-keeps-going-and-going-and-going-until-it-no-longer-fits-in-the-row.png" size="2 MB" status="complete" media={<span data-testid="thumb" style={{ width: 40, height: 40, display: 'block' }} />} actions={<Button size="sm" hierarchy="tertiary" onClick={() => add('replace')}>Replace</Button>} onRemove={() => add('remove b')}>
            <Alert color="warning" title="Low resolution" />
          </FileUploadItem>
          <FileUploadItem name="c.docx" status="error" error="Wrong type." actions={<Button size="sm" hierarchy="tertiary" onClick={() => add('retry')}>Try again</Button>} />
        </FileUpload>
      </div>
      <LocaleProvider locale={nlNL}><div data-testid="nl"><FileUpload onFiles={() => {}}><FileUploadItem name="d.png" status="processing" /></FileUpload></div></LocaleProvider>
      <p data-testid="log">{log.join(', ')}</p>
    </div>
  );
}
function CartMin() {
  const [q, setQ] = useState(50);
  return <CartItem title="Pen" price={0.52} quantity={q} minQuantity={50} maxQuantity={5000} quantityStep={25} onQuantityChange={setQ} onRemove={() => {}} />;
}

function StepListCase() {
  const [open, setOpen] = useState<string[]>(['a']);
  const [status, setStatus] = useState<'loading' | 'warning'>('loading');
  return (
    <div style={{ paddingTop: 600, paddingBottom: 1400 }}>
      <StepList aria-label="Steps" value={open} onValueChange={setOpen}>
        <StepListItem id="a" title="Colour" status="complete" summary="Navy" footer={<button type="button" onClick={() => setOpen(['b'])}>Next</button>}><div style={{ height: 400 }}>Tall content</div></StepListItem>
        <StepListItem id="b" title="Print" status={status} message={status === 'warning' ? '3 colours found' : 'Checking'}><button type="button" onClick={() => setStatus('warning')}>Finish check</button></StepListItem>
        <StepListItem id="c" title="Logo" status="disabled" message="Choose a print first">Hidden content c</StepListItem>
      </StepList>
    </div>
  );
}
function MediaTileCase() {
  const [value, setValue] = useState('a');
  const [removed, setRemoved] = useState('');
  const [files, setFiles] = useState('');
  return (
    <div style={{ width: 700 }}>
      <MediaTileGroup legend="Choose a logo">
        <MediaTile name="logo" value="a" checked={value === 'a'} onChange={() => setValue('a')} title="logo-a.svg" meta="SVG · 24 KB" status="approved" statusText="Ready to print" onRemove={() => setRemoved('a')} />
        <MediaTile name="logo" value="b" checked={value === 'b'} onChange={() => setValue('b')} title="logo-b.jpg" meta="JPG · 1.2 MB" status="warning" statusText="Low resolution" onRemove={() => setRemoved('b')} />
        <MediaTile name="logo" value="c" checked={value === 'c'} onChange={() => setValue('c')} title="logo-c.png" status="uploading" progress={40} />
        <MediaTileUpload onFiles={(f) => setFiles(f.map((x) => x.name).join(','))} hint="PNG or SVG" />
      </MediaTileGroup>
      <p data-testid="value">{value}</p><p data-testid="removed">{removed}</p><p data-testid="files">{files}</p>
    </div>
  );
}
function PriceBreakdownCase() {
  const [status, setStatus] = useState<PriceBreakdownStatus>('indicative');
  const [total, setTotal] = useState(218);
  return (
    <div style={{ width: 380 }}>
      <button type="button" onClick={() => setStatus('calculating')}>Calculate</button>
      <button type="button" onClick={() => { setTotal(607.5); setStatus('final'); }}>Finish</button>
      <button type="button" onClick={() => setStatus('unavailable')}>Unavailable</button>
      <PriceBreakdown status={status} detail="Based on 100 pieces." lines={[{ label: 'Print', detail: '1 colour', amount: 0.24 }, { label: 'Shipping', value: 'Free' }]} perPiece={2.18} total={total} totalSecondary={263.78} />
    </div>
  );
}
const IMG = `data:image/svg+xml,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='800' height='400'><rect width='800' height='400' fill='#ccd'/></svg>")}`;
const scenarios: Record<string, ReactNode> = {
  'marketing': <div style={{ width: 1100 }}>
    <SkipLink href="#m-main" />
    <Hero layout="split" titleId="h-t" title="A short promise" description="Two sentences." actions={<button type="button">Start</button>} media={<img src={IMG} alt="" />} />
    <main id="m-main" tabIndex={-1}>
      <SH2 align="center" size="lg" eyebrow="FAQ" title="Questions and answers" description="Answer what people ask." />
      <FeatureGrid aria-label="Steps" ordered>{['Install', 'Pick', 'Build'].map((t, i) => <FeatureItem key={t} number={i + 1} variant="card" title={t}><p>Text.</p></FeatureItem>)}</FeatureGrid>
      <PricingGrid aria-label="Plans">
        <PricingCard name="Starter" price="€0" features={['One']} action={<button type="button" className="rb-button">Get started</button>} />
        <PricingCard featured name="Pro" description="A much longer description that wraps over more than one line in the card." price="€29" period="per month" features={['One', 'Two', 'Three', 'Four', 'Five']} action={<button type="button" className="rb-button">Choose Pro</button>} />
      </PricingGrid>
      <Testimonial quote="Real words." name="Name Surname" jobTitle="Role, Company" rating={4} />
      <StatGroup aria-label="In numbers"><Stat value="80+" label="Components" /><Stat value="3" label="Styles" /></StatGroup>
      <IconList divided><IconListItem lead="One look.">Same everywhere.</IconListItem><IconListItem>Second.</IconListItem></IconList>
      <CtaSection tone="dark" titleId="cta-t" title="Ready?" actions={<button type="button">Go</button>} />
      <CodeBlock label="Install" code="npm install @rbbds/ui" />
      <CodeBlock code="npm run build" labels={{ region: 'Build: code example', copy: 'Copy code: Build' }} />
    </main>
  </div>,
  'chart-2': <div style={{ width: 480 }}><div data-testid="area"><Chart type="area" categories={['Q1', 'Q2', 'Q3']} series={[{ label: 'Visitors', values: [20, 60, 40] }]} max={100} summary="Visitors peaked in Q2." /></div><div data-testid="stacked"><Chart type="stacked-column" categories={['Q1', 'Q2']} series={[{ label: 'Online', values: [30, 60] }, { label: 'In store', values: [10, 40] }]} summary="Q2 doubled." /></div><div data-testid="pie"><Chart type="pie" segments={[{ label: 'Direct', value: 60 }, { label: 'Other', value: 40, remainder: true }]} total="100" summary="Most orders are direct." /></div><div data-testid="metric"><MetricCard label="Revenue" value="€24k" sparkline={[1, 3, 2, 5]} /></div></div>,
  'chart': <div style={{ width: 480 }}><div data-testid="bar"><Chart type="bar" categories={['Q1', 'Q2']} series={[{ label: 'Online', values: [60, 80] }, { label: 'In store', values: [40, 20] }]} max={100} description="Orders per quarter." summary="Online grew, stores fell." source="Source: sales" /></div><div data-testid="donut"><Chart type="donut" segments={[{ label: 'Direct', value: 75 }, { label: 'Other', value: 25, remainder: true }]} total="100" summary="Three quarters are direct." /></div><div data-testid="progress"><Chart type="progress" value={34} max={50} summary="Revenue against the target" formatValue={(v) => `€${v}k`} /></div></div>,
  'footer': <Footer logo={<a href="/">Home</a>} tagline="Tagline" columns={[{ title: 'Product', links: [{ label: 'Features', href: '/features' }, { label: 'Pricing', href: '/pricing', current: true }] }, { title: 'Company', links: [{ label: 'About us', href: '/about' }] }]} legalLinks={[{ label: 'Privacy', href: '/privacy' }]} copyright="© 2026 Company" />,
  'footer-three': <Footer logo={<a href="/">Home</a>} tagline="Calm tools for teams that ship." columns={[{ title: 'Product', links: [{ label: 'Features', href: '/features' }, { label: 'Pricing', href: '/pricing' }] }, { title: 'Company', links: [{ label: 'About us', href: '/about' }] }, { title: 'Support', links: [{ label: 'Help center', href: '/help' }] }]} copyright="© 2026 Company" />,
  'footer-row': <Footer logo={<a href="/">Northlight</a>} links={[{ label: 'About us', href: '/about' }, { label: 'Contact', href: '/contact' }]} legalLinks={[{ label: 'Privacy', href: '/privacy' }, { label: 'Terms', href: '/terms' }]} copyright="© 2026 Northlight. All rights reserved." />,
  'footer-simple': <LocaleProvider locale={nlNL}><Footer links={[{ label: 'Contact', href: '/contact' }]} legalLinks={[{ label: 'Privacy', href: '/privacy' }]} copyright="© 2026 Bedrijf" /></LocaleProvider>,
  'section-header': <section aria-labelledby="orders"><SectionHeader titleId="orders" title="Recent orders" description="The last five." headingLevel={3} divider actions={<Button hierarchy="secondary">View all</Button>} /></section>,
  'gallery': <div style={{ width: 400 }}><ProductGallery label="Wool sweater" images={['#ccd', '#dcc', '#cdc', '#ddc'].map((c, k) => ({ src: ((c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'><rect width='400' height='400' fill='${c}'/></svg>`)}`)(c), alt: `View ${k + 1}` }))} /></div>,
  'carousel': <div style={{ width: 600 }}><div data-testid="row"><Carousel title="Guides" slideWidth="200px"><div style={{ height: 120 }}>Slide 1 <a href="#s1">Link 1</a></div><div style={{ height: 120 }}>Slide 2 <a href="#s2">Link 2</a></div><div style={{ height: 120 }}>Slide 3 <a href="#s3">Link 3</a></div><div style={{ height: 120 }}>Slide 4 <a href="#s4">Link 4</a></div><div style={{ height: 120 }}>Slide 5 <a href="#s5">Link 5</a></div><div style={{ height: 120 }}>Slide 6 <a href="#s6">Link 6</a></div></Carousel></div><div data-testid="few"><Carousel aria-label="Short" slideWidth="200px"><div style={{ height: 120 }}>Slide 1 <a href="#s1">Link 1</a></div><div style={{ height: 120 }}>Slide 2 <a href="#s2">Link 2</a></div></Carousel></div><div data-testid="counter"><Carousel aria-label="Numbers" indicator="counter" slideWidth="200px"><div style={{ height: 120 }}>Slide 1 <a href="#s1">Link 1</a></div><div style={{ height: 120 }}>Slide 2 <a href="#s2">Link 2</a></div><div style={{ height: 120 }}>Slide 3 <a href="#s3">Link 3</a></div><div style={{ height: 120 }}>Slide 4 <a href="#s4">Link 4</a></div><div style={{ height: 120 }}>Slide 5 <a href="#s5">Link 5</a></div><div style={{ height: 120 }}>Slide 6 <a href="#s6">Link 6</a></div></Carousel></div></div>,
  'carousel-many': <div style={{ width: 220 }}><Carousel aria-label="Many" slideWidth="200px"><div style={{ height: 60 }}>Slide 1</div><div style={{ height: 60 }}>Slide 2</div><div style={{ height: 60 }}>Slide 3</div><div style={{ height: 60 }}>Slide 4</div><div style={{ height: 60 }}>Slide 5</div><div style={{ height: 60 }}>Slide 6</div><div style={{ height: 60 }}>Slide 7</div><div style={{ height: 60 }}>Slide 8</div></Carousel></div>,
  'carousel-nl': <LocaleProvider locale={nlNL}><div style={{ width: 600 }}><Carousel title="Gidsen" slideWidth="200px"><div style={{ height: 120 }}>Slide 1 <a href="#s1">Link 1</a></div><div style={{ height: 120 }}>Slide 2 <a href="#s2">Link 2</a></div><div style={{ height: 120 }}>Slide 3 <a href="#s3">Link 3</a></div><div style={{ height: 120 }}>Slide 4 <a href="#s4">Link 4</a></div><div style={{ height: 120 }}>Slide 5 <a href="#s5">Link 5</a></div><div style={{ height: 120 }}>Slide 6 <a href="#s6">Link 6</a></div></Carousel></div></LocaleProvider>,
  'tier': <TierDemo />,
  'tier-static': <div style={{ width: 360 }}><TierPricingTable tiers={tiers} quantity={300} showSaving={false} indicative density="compact" /><div data-testid="loading"><TierPricingTable tiers={tiers} loading /></div></div>,
  'tier-nl': <LocaleProvider locale={nlNL}><div style={{ width: 360 }}><TierPricingTable title="Staffelprijzen" tiers={tiers} quantity={1200} decimals={3} vat="excl" /><TierHintNl /></div></LocaleProvider>,
  'files': <Files />,
  'card-slots': <CardSlots />,
  'buy-plain': <div style={{ width: 440 }}><AddToCart onAdd={() => {}} aside={<ButtonIcon icon={<Info />} aria-label="Save" />} /></div>,
  'buy-bulk': <BuyBulk />,
  'cart-min': <div style={{ width: 480 }}><CartMin /></div>,
  'qty-step': <><div data-testid="plain"><QuantityStepper defaultValue={2} max={5} label="Plain" /></div><div data-testid="unit"><QuantityStepper defaultValue={50} min={50} max={5000} step={25} label="Pens" hint="Add more for a lower price" /></div><LocaleProvider locale={nlNL}><div data-testid="nl"><QuantityStepper defaultValue={12} min={1} max={120} step={12} /></div></LocaleProvider></>,
  'price-unit': <><p data-testid="en"><Price prefix="From" amount={0.523} decimals={3} suffix="per piece" vat="excl" /></p><p data-testid="pad"><Price amount={0.52} decimals={3} /></p><p data-testid="plain"><Price amount={79.95} /></p><LocaleProvider locale={nlNL}><p data-testid="nl"><Price prefix="v.a." amount={0.523} decimals={3} suffix="per stuk" vat="incl" /></p></LocaleProvider></>,
  'locale-nl-full': <LocaleProvider locale={nlNL}><CartSummary subtotal={1234.56} total={1234.56} /><QuantityStepper /><Spinner /><Pagination page={2} pageCount={8} onPageChange={() => {}} /></LocaleProvider>,
  'locale-nl': <LocaleProvider locale="nl-NL" labels={{ cartSummary: { total: 'Totaal' } }} texts={{ 'cartSummary.title': 'Overzicht', 'spinner.label': 'Laden' }}><CartSummary subtotal={1234.56} total={1234.56} /><p data-testid="own-locale"><Price amount={2} locale="en-US" /></p><QuantityStepper /><Spinner /></LocaleProvider>,
  'locale-none': <><CartSummary subtotal={1234.56} total={1234.56} /><QuantityStepper /><Spinner /></>,
  'heading-color': <Alert title="Heads up">Body text</Alert>,
  'step-list': <StepListCase />,
  'variant-hide-label': <VariantPicker variant="color" label="Colour" hideLabel showNames defaultValue="blue" options={[{ value: 'blue', label: 'Blue', color: '#3b5b8c' }, { value: 'black', label: 'Black', color: '#2f2f2f' }]} />,
  'variant-names': (
    <>
      <VariantPicker variant="color" label="Colour" showNames defaultValue="blue" options={[{ value: 'blue', label: 'Blue', color: '#3b5b8c' }, { value: 'black', label: 'Black', color: '#2f2f2f', unavailable: true, reason: 'Sold out' }]} />
      <VariantPicker label="Size" options={[{ value: 'XS', label: 'XS', unavailable: true, reason: 'sold out' }, { value: 'M', label: 'M' }, { value: 'XXL', label: 'XXL', unavailable: true, reason: 'sold out' }]} />
    </>
  ),
  'file-status': (
    <FileUpload onFiles={() => {}}>
      <FileUploadItem name="photo.jpg" size="1.2 MB" status="warning" statusText="Low resolution" />
      <FileUploadItem name="scan.pdf" size="310 KB" status="unknown" statusText="Checked by hand" />
      <FileUploadItem name="vector.svg" size="24 KB" status="complete" statusText="Ready to print" />
    </FileUpload>
  ),
  'configurator': <ProductConfigurator product={tote} delay={50} urlParam="c" />,
  'configurator-done': <ProductConfigurator product={tote} delay={50} initial={{ values: { colour: 'navy', print: '2', sides: 'single', quantity: 250, logo: 'logo-blue.svg' }, open: [] }} />,
  'configurator-warning': <ProductConfigurator product={tote} delay={50} initial={{ values: { ...{ colour: 'navy', print: '2', sides: 'single', quantity: 250, logo: 'logo-blue.svg' }, logo: 'logo-photo.jpg' }, open: ['logo'] }} />,
  'configurator-invalid': <ProductConfigurator product={tote} delay={50} initial={{ values: { ...{ colour: 'navy', print: '2', sides: 'single', quantity: 250, logo: 'logo-blue.svg' }, print: 'full', sides: 'double' }, open: ['sides'] }} />,
  'configurator-unavailable': <ProductConfigurator product={tote} delay={50} initial={{ values: { ...{ colour: 'navy', print: '2', sides: 'single', quantity: 250, logo: 'logo-blue.svg' }, print: 'full', quantity: 1000 }, open: [] }} />,
  'configurator-locked': <ProductConfigurator product={tote} delay={50} initial={{ values: { colour: 'navy', print: '2' }, locked: { colour: 'Fixed in your agreement.', print: 'Fixed in your agreement.' } }} />,
  'configurator-logo-first': <ProductConfigurator product={toteLogoFirst} delay={50} />,
  'configurator-slow': <ProductConfigurator product={tote} delay={1500} initial={{ values: { colour: 'navy', print: '2', sides: 'single', quantity: 250, logo: 'logo-blue.svg' }, open: [] }} />,
  'card-elevation': <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 200px)', gap: 16 }}>{(['none', 'sm', 'md', 'lg'] as const).map((k) => <Card key={k} id={'c-' + k} title={k} elevation={k} />)}<Card id="c-old" title="old" elevated /></div>,
  'card-hover': <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 220px)', gap: 24, padding: 24 }}>{(['shadow', 'lift', 'none'] as const).map((h) => <Card key={h} id={'h-' + h} title={h} href="#" hoverEffect={h} />)}<Card id="h-zoom" title="zoom" href="#" mediaHover="zoom" media={<img className="rb-card__media" alt="" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='9'/%3E" />} /><Card id="h-static" title="static" /></div>,
  'shader-none': <div data-motion="none"><ShaderBackground style={{ height: 200 }}><p>Still</p></ShaderBackground><ShaderImage alt="A pattern" style={{ width: 320, height: 200 }} src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='200'%3E%3Crect width='320' height='200' fill='%236d5dfc'/%3E%3C/svg%3E" /></div>,
  'field-states': (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div id="wide" style={{ width: 720 }}><Input id="h" orientation="horizontal" label="Company name" defaultValue="Northwind" /></div>
      <div id="narrow" style={{ width: 400 }}><Input id="hn" orientation="horizontal" label="Company name" defaultValue="Northwind" /></div>
      <div style={{ width: 360 }}><Input id="ok" label="VAT number" hint="We check it." success="VAT number checked." defaultValue="NL123456789B01" /></div>
      <div style={{ width: 360 }}><Input id="both" label="Code" success="Applied." error="Not valid." defaultValue="X" /></div>
      <div style={{ width: 360 }}><Input id="ro" label="Customer number" required readOnly defaultValue="100482" /></div>
      <FieldLive />
    </div>
  ),
  'text': (
    <div>
      <Text id="h" variant="h4" as="h2">Delivery address</Text>
      <Text id="cap" variant="caption-regular">A caption</Text>
      <Text id="p">Read the <TextLink id="in" href="#terms">terms</TextLink> first.</Text>
      <TextLink id="sm" href="#forgot" size="small">Forgot your password?</TextLink>
      <p><TextLink id="ext" href="https://example.com" external>Example</TextLink></p>
      <LinkProvider component={(p) => <a data-router="yes" {...p} />}><TextLink id="routed" href="/account">Account</TextLink></LinkProvider>
    </div>
  ),
  'cart-item-configured': (
    <div style={{ maxWidth: 640 }}>
      <CartItem id="ci" title="Tote bag" price={2.45} quantity={100} onQuantityChange={() => {}} meta="Delivered Thursday" priceNote="€2.45 per piece" actions={<button id="edit">Edit</button>}>
        <p id="spec">Print method: screen print</p>
      </CartItem>
      <CartItem id="plain" title="Plain" price={10} quantity={1} onQuantityChange={() => {}} />
    </div>
  ),
  'product-card-b2b': (
    <div style={{ width: 280 }}>
      <ProductCardH id="pc" title="Tote bag" href="#" description="Delivered within 10 working days" badge={<><Badge id="b1">One</Badge><Badge id="b2">Two</Badge></>} price={2.45} pricePrefix="From" priceSuffix="per piece" vat="excl" />
    </div>
  ),
  'align-center': (
    <div style={{ width: 320 }}>
      <Card id="cc" title="Bags" description="From 50 pieces." align="center" />
      <FeatureItem id="fc" title="Fast" align="center">Text</FeatureItem>
      <FeatureItem id="fh" title="Fast" align="center" layout="horizontal">Text</FeatureItem>
    </div>
  ),
  'badge-styles': (
    <div>
      <Badge id="bs" color="warning" variant="solid">Low stock</Badge>
      <Badge id="bo" color="error" variant="outline">Error</Badge>
      <Badge id="bd" color="error">Default</Badge>
    </div>
  ),
  'filter-colors': <div style={{ maxWidth: 300 }}><FilterGroupH title="Color" limit={3} defaultValue={['navy']} options={[{ value: 'black', label: 'Black', swatch: '#1f2937' }, { value: 'navy', label: 'Navy', count: 18, swatch: '#1e3a8a' }, { value: 'pink', label: 'Pink', swatch: '#f9a8d4', disabled: true }, { value: 'red', label: 'Red', swatch: '#b91c1c' }]} /><FilterGroupH title="Brand" options={[{ value: 'a', label: 'Northlight' }]} /></div>,
  'shader-hero': <Hero id="hero" titleId="hh" title="Hero title" actions={<button>Hero action</button>} background={<ShaderBackground />} />,
  'shader': <div><ShaderBackground id="bg" style={{ height: 320, padding: 32 }}><h1 className="rb-text-h2">Text on a shader</h1><button>Click me</button></ShaderBackground><ShaderImage id="img" alt="A pattern" style={{ width: 320, height: 200 }} src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='200'%3E%3Crect width='320' height='200' fill='%236d5dfc'/%3E%3Ccircle cx='160' cy='100' r='60' fill='%23fff'/%3E%3C/svg%3E" /></div>,
  'motion': <div><div id="full"><Toggle label="Full" /></div><div id="reduced" data-motion="reduced"><Toggle label="Reduced" /><Skeleton width={120} height={16} /></div><div id="none" data-motion="none"><Toggle label="None" /><Spinner label="Busy" /></div></div>,
  'media-tile': <MediaTileCase />,
  'price-breakdown': <PriceBreakdownCase />,
  'action-bar': (
    <div>
      <div style={{ height: 1200 }}>Page content</div>
      <p>Last line of the page</p>
      <ActionBar status="incomplete" amount={218} hint="· choose a logo first" actions={<button type="button">Add to cart</button>} />
    </div>
  ),
  'action-bar-states': (
    <div style={{ width: 390 }}>
      <ActionBar fixed={false} smallScreensOnly={false} status="calculating" amount={218} actions={<button type="button">Add</button>} />
      <ActionBar fixed={false} smallScreensOnly={false} status="unavailable" amount={218} actions={<button type="button">Request a quote</button>} />
    </div>
  ),
  'radio-unchecked': (
    <>
      <RadioGroup legend="Colour"><Radio name="c" label="Navy" /><Radio name="c" label="Black" /></RadioGroup>
      <Checkbox label="Unchecked" /><Checkbox label="Some" indeterminate />
    </>
  ),
  'list': (
    <List title="Settings">
      <ListItem href="#account" title="Account" description="Name and email" />
      <ListItem title="Email" description="News and updates" control={<Toggle />} />
      <ListItem title="Deutsch" selected onClick={() => {}} />
      <ListItem title="Español" disabled onClick={() => {}} />
    </List>
  ),
  'table-header-checkbox': (
    <div>
      <Table data-testid="with"><thead><tr><th scope="col"><Checkbox aria-label="Select all" /></th><th scope="col">Name</th></tr></thead><tbody><tr><td><Checkbox aria-label="Select Anne" /></td><td>Anne</td></tr></tbody></Table>
      <Table data-testid="without"><thead><tr><th scope="col">Name</th><th scope="col">Role</th></tr></thead><tbody><tr><td>Anne</td><td>Designer</td></tr></tbody></Table>
    </div>
  ),
  'button-pressed': <div style={{ display: 'flex', gap: 16 }}><Button>Primary</Button><Button hierarchy="accent">Accent</Button><Button hierarchy="secondary">Secondary</Button><Button destructive>Delete</Button><Button aria-disabled>Switched off</Button></div>,
  'modal-dropdown': <InModal><DropdownMenu label="Actions" trigger={<Button hierarchy="secondary">Menu</Button>} items={[{ label: 'Edit', onSelect: () => {} }, { label: 'Delete', onSelect: () => {} }]} /></InModal>,
  'modal-popover': <InModal><Popover title="Help" trigger={<Button hierarchy="secondary">Info</Button>}>Text</Popover></InModal>,
  'modal-datepicker': <InModal><DatePicker label="Date" /></InModal>,
  'modal-daterange': <InModal><DateRangePicker label="Period" /></InModal>,
  'modal-combobox': <InModal><Combobox label="Country" options={options} /></InModal>,
  'modal-toast': <InModal toast />,
  combobox: <Combobox label="Country" options={options} />,
  'multi-select': <form onSubmit={(e) => e.preventDefault()}><MultiSelect label="Skills" name="skills" placeholder="Choose skills" options={[{ value: 'ds', label: 'Design systems' }, { value: 'ux', label: 'UX writing' }, { value: 'a11y', label: 'Accessibility', keywords: ['WCAG'] }, { value: 'figma', label: 'Figma' }, { value: 'cobol', label: 'COBOL', disabled: true }]} required /><button type="submit">Send</button></form>,
  'popover-focus': <><Popover title="Help" trigger={<Button hierarchy="secondary">Info</Button>}>Text</Popover><Button>After</Button></>,
  'modal-clip': (
    <InModal>
      {/* A small box that clips its content, like a scroll area or a table cell. */}
      <div style={{ height: 48, overflow: 'hidden' }}>
        <DropdownMenu label="Actions" trigger={<Button hierarchy="secondary">Menu</Button>} items={['Edit', 'Duplicate', 'Archive', 'Delete'].map((label) => ({ label, onSelect: () => {} }))} />
      </div>
    </InModal>
  ),
  dropdown: <DropdownKeys />,
  tooltip: <Tooltip title="More info"><ButtonIcon aria-label="Info" icon={<Info />} /></Tooltip>,
  'modal-tooltip': (
    <InModal>
      <div style={{ height: 40, overflow: 'hidden', display: 'flex', alignItems: 'flex-end' }}>
        <Tooltip title="More info" placement="top"><ButtonIcon aria-label="Info" icon={<Info />} /></Tooltip>
      </div>
    </InModal>
  ),
  'modal-text': <div style={{ height: 3000 }}><InModal><p>Some text you can select.</p></InModal></div>,
  'modal-form': <FormModal />,
  'modal-focus': <FocusModal />,
  command: <CommandScenario />,
  'combobox-form': <ComboboxForm />,
  labels: <CartButton count={3} labels={{ count: (n) => `${n} artikelen` }} label="Winkelwagen" />,
  api: <ApiScenario />,
  'native-onchange': <NativeOnChangeScenario />,
  'quantity-handlers': <QuantityHandlers />,
  'old-onchange': <QuantityStepper label="Quantity" defaultValue={2} {...({ onChange: () => undefined } as object)} />,
  'components-7b': <Scenario7b />,
  'a11y-7c': <Scenario7c />,
  'mega-menu': <Header logo={<a href="#">Logo</a>} links={megaLinks} search={<SearchInput label="Search" size="sm" />} actions={<Button hierarchy="secondary">After</Button>} />,
  'link-provider': (
    <LinkProvider component={({ href, ...p }) => <a {...p} href={href} data-router="yes" />}>
      <NavItemLink href="#home">Home</NavItemLink>
      <Breadcrumbs items={[{ label: 'Docs', href: '#docs' }, { label: 'Page' }]} />
      <Header logo={<span>Logo</span>} links={megaLinks} />
    </LinkProvider>
  ),
  'mobile-nav': <MobileNav label="Main menu" items={megaLinks} />,
  daterange: <DateRangePicker label="Period" defaultValue={{ start: new Date(2026, 10, 1), end: new Date(2026, 10, 7) }} />,
};

function FormModal() {
  const [open, setOpen] = useState(false);
  const [closes, setCloses] = useState(0);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open modal</Button>
      <p>Closed: {closes}</p>
      <Modal open={open} onClose={() => { setOpen(false); setCloses((c) => c + 1); }} title="Modal title">
        <form method="dialog"><Button type="submit">Done</Button></form>
      </Modal>
    </>
  );
}

function FocusModal() {
  const [open, setOpen] = useState(false);
  const name = useRef<HTMLInputElement>(null);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open modal</Button>
      <Modal open={open} onClose={() => setOpen(false)} title="Modal title" initialFocus={name}>
        <Input ref={name} label="Name" />
      </Modal>
    </>
  );
}

function CommandScenario() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open commands</Button>
      <CommandMenu open={open} onClose={() => setOpen(false)} items={[
        { id: 'new project', label: 'New project', onSelect: () => {} },
        { id: 'settings', label: 'Settings', onSelect: () => {} },
        { id: 'log out', label: 'Log out', onSelect: () => {} },
      ]} />
    </>
  );
}

function ComboboxForm() {
  const [value, setValue] = useState<string | null>('be');
  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <Combobox label="Country" options={options} value={value} onValueChange={(v) => setValue(v)} required />
      <p>Value: {value ?? 'none'}</p>
      <Button type="submit">Send</Button>
    </form>
  );
}

function DropdownKeys() {
  const [clicks, setClicks] = useState(0);
  return (
    <>
      <DropdownMenu label="Actions" trigger={<Button hierarchy="secondary" onClick={() => setClicks((c) => c + 1)}>Menu</Button>}
        items={['Edit', 'Download', 'Delete'].map((label) => ({ label, onSelect: () => {} }))} />
      <p>Trigger clicks: {clicks}</p>
    </>
  );
}

const name = new URLSearchParams(location.search).get('s') ?? '';
createRoot(document.getElementById('root')!).render(<div className="rb-root" style={{ padding: 24 }}>{scenarios[name] ?? <p>Unknown scenario</p>}</div>);

/* Own onBlur and onKeyDown next to the built-in ones. */
function QuantityHandlers() {
  const [log, setLog] = useState<string[]>([]);
  const add = (x: string) => setLog((l) => [...l, x]);
  return <><QuantityStepper label="Quantity" defaultValue={2} onValueChange={(v) => add(`value:${v}`)} onBlur={() => add('blur')} onKeyDown={(e) => { if (e.key === 'Enter') add('enter'); }} /><output data-testid="log">{log.join(' ')}</output></>;
}

/* 2.0.0: onChange is the native event, onValueChange the value. Uncontrolled and controlled. */
function NativeOnChangeScenario() {
  const [log, setLog] = useState<string[]>([]);
  const [text, setText] = useState('');
  const [n, setN] = useState(10);
  const [pw, setPw] = useState('');
  const event = (name: string) => (e: ChangeEvent<HTMLInputElement>) => { const v = e.target.value; setLog((l) => [...l, `${name}:event:${e.type}:${v}`]); };
  const val = (name: string) => (v: string | number) => setLog((l) => [...l, `${name}:value:${v}`]);
  return (
    <div style={{ display: 'grid', gap: 16, maxWidth: 480 }}>
      <SearchInput label="Search own" onChange={event('search')} onValueChange={val('search')} />
      <Slider label="Slider own" defaultValue={50} onChange={event('slider')} onValueChange={val('slider')} />
      <PasswordInput label="Password own" onChange={event('password')} onValueChange={val('password')} />
      <SearchInput label="Search set" value={text} onChange={(e) => setText(e.target.value)} />
      <Slider label="Slider set" value={n} onChange={(e) => setN(Number(e.target.value))} />
      <PasswordInput label="Password set" value={pw} onChange={(e) => setPw(e.target.value)} />
      <output data-testid="log">{log.join(' ')}</output>
    </div>
  );
}

/* PR 7a: new props, deprecated props that still work, uncontrolled state. */
function ApiScenario() {
  const [last, setLast] = useState('');
  return (
    <div style={{ display: 'grid', gap: 16, maxWidth: 480 }}>
      <ButtonGroup label="Period" defaultValue="week" onValueChange={setLast} options={[{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }]} />
      <p data-testid="last">{last}</p>
      <Tabs label="Sections" variant="pill" items={[{ id: 'a', label: 'A', content: 'Panel A' }, { id: 'b', label: 'B', content: 'Panel B' }]} />
      <Pagination page={2} pageCount={5} onPageChange={() => undefined} labels={{ previous: 'Vorige', next: 'Volgende' }} label="Paginering" />
      <Alert title="Old prop" onClose={() => undefined} closeLabel="Sluiten" />
      <SearchInput label="Zoeken" clearLabel="Wissen" defaultValue="abc" />
      <Card title="Card with link" href="#card" actions={<Button size="sm" onClick={() => setLast('card action')}>Action</Button>} />
    </div>
  );
}

/* PR 7b: Input help, ButtonGroup disabled, DualSidebar expand. */
function Scenario7c() {
  const [page, setPage] = useState(1);
  const [saving, setSaving] = useState(false);
  const [clicks, setClicks] = useState(0);
  const [reason, setReason] = useState('');
  return (
    <div style={{ display: 'grid', gap: 16, maxWidth: 480 }}>
      <QuantityStepper label="Quantity" defaultValue={2} min={1} max={3} />
      <Pagination page={page} pageCount={3} onPageChange={setPage} />
      <Button loading={saving} onClick={() => { setClicks((c) => c + 1); setSaving(true); }}>Save</Button>
      <output data-testid="clicks">{clicks}</output>
      <DatePicker label="Appointment" min={new Date(2026, 10, 1)} max={new Date(2026, 10, 30)} onValueChange={(_, d) => setReason(d.reason)} />
      <output data-testid="reason">{reason}</output>
      <Calendar defaultMonth={new Date(2026, 10, 6)} value={new Date(2026, 10, 6)} shouldDisableDate={(d) => d.getDay() === 0 || d.getDay() === 6} />
      <SearchInput label="Search" defaultValue="report" />
      <div style={{ width: 400 }}>
        <TableCard title="Orders" toolbar={<TableBulkActions count={0} onClear={() => {}} />}>
          <Table><tbody><tr><td style={{ minWidth: 1200 }}>One</td></tr></tbody></Table>
        </TableCard>
        <TableCard title="Small">
          <Table><tbody><tr><td>Two</td></tr></tbody></Table>
        </TableCard>
        <TableCard labels={{ region: 'Invoices' }}>
          <Table><tbody><tr><td style={{ minWidth: 1200 }}>Three</td></tr></tbody></Table>
        </TableCard>
      </div>
    </div>
  );
}

function Scenario7b() {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div style={{ display: 'flex', gap: 24 }}>
      <DualSidebar collapsed={collapsed} onCollapsedChange={setCollapsed} logo={<span>Logo</span>} title="Projects" rail={<NavItem href="#" icon={<Info />}>Home</NavItem>}>
        <NavItem href="#">All projects</NavItem>
      </DualSidebar>
      <div style={{ display: 'grid', gap: 16, alignContent: 'start' }}>
        <Input label="IBAN" help="On your bank card." />
        <ButtonGroup label="View" defaultValue="list" options={[{ value: 'list', label: 'List' }, { value: 'map', label: 'Map', disabled: true }]} />
      </div>
    </div>
  );
}

