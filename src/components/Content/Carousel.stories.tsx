import type { Meta, StoryObj } from '@storybook/react-vite';
import { Carousel } from './Carousel';
import { Card } from './Content';
import { ProductCard } from '../Commerce/ProductCard';
import { products } from '../Commerce/demo-data';

const meta: Meta<typeof Carousel> = {
  title: 'Content/Carousel',
  component: Carousel,
  parameters: { layout: 'padded' },
};
export default meta;
type Story = StoryObj<typeof Carousel>;

const productSlides = [...products, ...products].map((p, k) => (
  <ProductCard key={k} href="#" title={p.title} meta={p.meta} price={p.price} compareAt={p.compareAt} rating={p.rating} reviewCount={p.reviewCount} image={{ src: p.image, alt: '' }} />
));
const articles = ['Tokens in three layers', 'One system, many brands', 'Accessible by default', 'From Figma to code', 'Writing clear labels', 'Dark mode without surprises'];
const articleSlides = articles.map((t) => (
  <Card key={t} headingLevel={3} href="#" meta="Guide · 5 min read" title={t} description="A short text that says what you will learn." media={<div className="rb-card__media" role="presentation" />} />
));

/** Title on the left, buttons on the right, dots below. The usual row of products. */
export const ProductRow: Story = { render: () => <Carousel title="Recommended for you">{productSlides}</Carousel> };

/** Without a title the buttons sit below the slides. The carousel then needs an aria-label. */
export const ControlsBelow: Story = { render: () => <Carousel aria-label="Guides">{articleSlides}</Carousel> };

/** A counter in place of dots. Dots also become a counter by themselves with more than 6 pages. */
export const Counter: Story = { render: () => <Carousel title="Guides" indicator="counter" slideWidth="320px">{articleSlides}</Carousel> };

/** One slide at a time: slideWidth="100%". */
export const OneAtATime: Story = { render: () => <div style={{ maxWidth: 480 }}><Carousel aria-label="Guides" slideWidth="100%">{articleSlides.slice(0, 4)}</Carousel></div> };

/** When every slide fits, there are no buttons and no dots. */
export const FewSlides: Story = { render: () => <Carousel title="Guides">{articleSlides.slice(0, 2)}</Carousel> };
