import type { Meta, StoryObj } from '@storybook/react-vite';
import { Breadcrumbs, Header, type GalleryImage } from '../../index';
import '../templates.css';
import { ProductConfigurator, type ProductConfiguratorProps } from './Configurator';
import { mug, notebook, tote, toteLogoFirst } from './products.ts';

/**
 * A product page where the visitor composes a product step by step: choices, a file, a quantity and a price that follows along.
 * Template code: copy `src/templates/configurator` and replace the mock data in `products.ts`. The state and the events are in `model.ts`.
 */
const meta: Meta = { title: 'Templates/Product configurator', parameters: { layout: 'fullscreen' }, tags: ['configurator', 'product page', 'personalise', 'customize', 'print', 'b2b'] };
export default meta;
type Story = StoryObj;

const shot = (fill: string, alt: string): GalleryImage => ({ alt, src: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='800' height='800'><rect width='800' height='800' fill='#eef0f3'/><rect x='240' y='300' width='320' height='360' rx='16' fill='${fill}'/><path d='M300 300 C300 140 500 140 500 300' fill='none' stroke='${fill}' stroke-width='22'/></svg>`)}` });
const images = [shot('#2b3f6b', 'Tote bag in navy blue, front'), shot('#222222', 'Tote bag in black, front'), shot('#e6dccb', 'Tote bag in natural, front')];
const all = { colour: 'navy', print: '2', sides: 'single', quantity: 250, logo: 'logo-blue.svg' };

function Page(props: ProductConfiguratorProps) {
  return (
    <div className="rb-template">
      <Header logo={<strong>Shop</strong>} links={[{ label: 'Products', href: '#', current: true }, { label: 'Inspiration', href: '#' }, { label: 'Contact', href: '#' }]} />
      <main className="rb-template__page">
        <div className="rb-template__content">
          <Breadcrumbs items={[{ label: 'Home', href: '#' }, { label: 'Bags', href: '#' }, { label: props.product.name }]} />
          <ProductConfigurator images={images} delay={500} {...props} />
        </div>
      </main>
    </div>
  );
}

/** Nothing chosen yet. The price is indicative and says what it assumes; the first step is open. */
export const FirstVisit: Story = { render: () => <Page product={tote} /> };

/** All required steps are done: every step shows its choice, the price is final. */
export const EverythingChosen: Story = { render: () => <Page product={tote} initial={{ values: all, open: [] }} /> };

/** The logo has more colours than the chosen print. The warning explains it and offers two ways out: fix it, or continue. It does not block. */
export const WarningAtLogo: Story = { render: () => <Page product={tote} initial={{ values: { ...all, logo: 'logo-photo.jpg' }, open: ['logo'] }} /> };

/** An earlier choice no longer fits (double-sided with full colour). The step asks to choose again and says why. Nothing is changed silently. */
export const ChoiceBecameInvalid: Story = { render: () => <Page product={tote} initial={{ values: { ...all, print: 'full', sides: 'double' }, open: ['sides'] }} /> };

/** No price for this combination. The page says so and the action becomes Request a quote. */
export const PriceUnavailable: Story = { render: () => <Page product={tote} initial={{ values: { ...all, print: 'full', quantity: 1000 }, open: [] }} /> };

/** Opened from the cart: the choices are filled in and the action saves the change. */
export const EditExisting: Story = { render: () => <Page product={tote} primaryLabel="Update cart" initial={{ values: { ...all, notes: 'Logo centred, 10 cm wide.' }, open: ['quantity'] }} /> };

/** Some choices are fixed, for example by a framework agreement. They show their value and the reason, and cannot be changed. */
export const LockedFields: Story = { render: () => <Page product={tote} initial={{ values: { colour: 'navy', print: '2' }, locked: { colour: 'Fixed in your agreement.', print: 'Fixed in your agreement.' } }} /> };

/** One column. The Action bar keeps the total and the action in view. */
export const Mobile: Story = { parameters: { viewport: { defaultViewport: 'mobile1' } }, render: () => <Page product={tote} initial={{ values: { colour: 'navy', print: '2', sides: 'single', quantity: 250 }, open: ['logo'] }} /> };

/** The same product with the logo as the first step. The print colours are then suggested from the logo: a proposal with a reason, never a silent change. */
export const LogoFirst: Story = { render: () => <Page product={toteLogoFirst} /> };

/** A product with two steps. */
export const FewSteps: Story = { render: () => <Page product={mug} images={[shot('#ffffff', 'White mug')]} /> };

/** A product without print: no logo step and no setup costs. */
export const NoPrint: Story = { render: () => <Page product={notebook} images={[shot('#2b3f6b', 'Notebook in navy blue')]} /> };

/** The choices are kept in the URL (?c=…), so a reload or a shared link restores them. */
export const KeptInUrl: Story = { render: () => <Page product={tote} urlParam="c" /> };
