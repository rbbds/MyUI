import type { Meta, StoryObj } from '@storybook/react-vite';
import { Accessibility, Code, Moon, Palette, PenTool, Sparkles } from 'lucide-react';
import { FeatureGrid, FeatureItem } from './FeatureItem';
import { FeaturedIcon } from '../Display/Display';
import { LinkButton } from '../Button/Button';

const meta: Meta<typeof FeatureItem> = {
  title: 'Marketing/Feature item',
  component: FeatureItem,
  parameters: { layout: 'padded' },
};
export default meta;
type Story = StoryObj<typeof FeatureItem>;

const items = [
  [<Code key="a" />, 'Fast to start', 'Set up your first project in an afternoon.'],
  [<Palette key="b" />, 'Your brand', 'Change colors, fonts and the logo in one place.'],
  [<PenTool key="c" />, 'Figma and code', 'The same names, tokens and states in Figma and in React.'],
  [<Accessibility key="d" />, 'Accessible', 'Keyboard, focus and screen reader names are built in.'],
  [<Moon key="e" />, 'Light and Dark', 'Every color has a value for Light and for Dark.'],
  [<Sparkles key="f" />, 'No lock-in', 'Use as much or as little as you like.'],
] as const;

/** Six features in a grid of three columns. */
export const Grid: Story = {
  render: () => <FeatureGrid aria-label="Features">{items.map(([i, t, x]) => <FeatureItem key={t} icon={<FeaturedIcon icon={i} />} title={t}><p>{x}</p></FeatureItem>)}</FeatureGrid>,
};

/** In cards. */
export const Cards: Story = {
  render: () => <FeatureGrid aria-label="Features">{items.map(([i, t, x]) => <FeatureItem key={t} variant="card" icon={<FeaturedIcon icon={i} />} title={t}><p>{x}</p></FeatureItem>)}</FeatureGrid>,
};

/** Centered, for a row of three or four features under a centered section header. */
export const Centered: Story = {
  render: () => <FeatureGrid aria-label="Features">{items.slice(0, 3).map(([i, t, x]) => <FeatureItem key={t} align="center" icon={<FeaturedIcon icon={i} />} title={t}><p>{x}</p></FeatureItem>)}</FeatureGrid>,
};

/** Icon on the left, with a link. */
export const Horizontal: Story = {
  render: () => <FeatureGrid columns={2} aria-label="Features">{items.slice(0, 4).map(([i, t, x]) => <FeatureItem key={t} layout="horizontal" icon={<FeaturedIcon icon={i} />} title={t} action={<LinkButton href="#" hierarchy="link">Learn more</LinkButton>}><p>{x}</p></FeatureItem>)}</FeatureGrid>,
};

/** Numbered steps: an ordered list, so screen readers hear the order. */
export const Steps: Story = {
  render: () => <FeatureGrid ordered aria-label="How it works">{['Install', 'Pick a style', 'Build'].map((t, i) => <FeatureItem key={t} variant="card" number={i + 1} title={t}><p>One sentence about this step.</p></FeatureItem>)}</FeatureGrid>,
};
