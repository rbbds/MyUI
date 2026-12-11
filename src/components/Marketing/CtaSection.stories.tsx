import type { Meta, StoryObj } from '@storybook/react-vite';
import { CtaSection } from './CtaSection';
import { LinkButton } from '../Button/Button';
import { CopyInput } from '../Portal/CopyInput';

const meta: Meta<typeof CtaSection> = {
  title: 'Marketing/CTA section',
  component: CtaSection,
  parameters: { layout: 'padded' },
  args: { title: 'Ready to start?', description: 'One sentence that says what happens when people click.', titleId: 'cta-title', actions: <><LinkButton href="#" size="lg">Get started</LinkButton><LinkButton href="#" size="lg" hierarchy="secondary">Talk to us</LinkButton></> },
};
export default meta;
type Story = StoryObj<typeof CtaSection>;

export const Default: Story = {};

/** The section uses the Dark theme, also when the page is light. */
export const Dark: Story = { args: { tone: 'dark' } };

/** Extra content between the text and the actions. */
export const WithExtra: Story = { args: { tone: 'dark', children: <CopyInput label="Install" hideLabel value="npm install @rbbds/ui" /> } };
