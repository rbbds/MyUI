import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArrowRight } from 'lucide-react';
import { Hero } from './Hero';
import { Badge } from '../Display/Display';
import { LinkButton } from '../Button/Button';
import { CopyInput } from '../Portal/CopyInput';

const media = `data:image/svg+xml,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='600'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#c7d2fe'/><stop offset='1' stop-color='#e0e7ff'/></linearGradient></defs><rect width='1200' height='600' fill='url(#g)'/></svg>")}`;

const meta: Meta<typeof Hero> = {
  title: 'Marketing/Hero',
  component: Hero,
  parameters: { layout: 'fullscreen' },
  args: {
    title: 'A short promise in a few words',
    description: 'One or two sentences that say what the product does and for whom. Keep it concrete.',
    badge: <Badge color="brand">New: version 2.0</Badge>,
    actions: <><LinkButton href="#" size="lg" iconTrailing={<ArrowRight aria-hidden="true" />}>Get started</LinkButton><LinkButton href="#" size="lg" hierarchy="secondary">Learn more</LinkButton></>,
    titleId: 'hero-title',
  },
};
export default meta;
type Story = StoryObj<typeof Hero>;

/** Text above an image. */
export const Centered: Story = { args: { media: <img src={media} alt="" /> } };

/** Text left, image right from 900 px. */
export const Split: Story = { args: { layout: 'split', media: <img src={media} alt="" /> } };

/** Extra content under the actions, for example an install line. */
export const WithExtra: Story = { args: { layout: 'split', children: <CopyInput label="Install" value="npm install @rbbds/ui" />, media: <img src={media} alt="" /> } };
