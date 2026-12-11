import type { Meta, StoryObj } from '@storybook/react-vite';
import { SectionHeader } from './SectionHeader';
import { Button } from '../Button/Button';

const meta: Meta<typeof SectionHeader> = {
  title: 'Navigation/Section header',
  component: SectionHeader,
  parameters: { layout: 'padded' },
  args: { title: 'Recent orders', description: 'The last five orders on your account.' },
};
export default meta;
type Story = StoryObj<typeof SectionHeader>;

/** Title, description and one action. */
export const WithAction: Story = { args: { actions: <Button hierarchy="secondary" size="sm">View all</Button> } };

/** With a line below, to separate the header from a list without its own border. */
export const WithDivider: Story = { args: { divider: true, actions: <Button hierarchy="secondary" size="sm">View all</Button> } };

/** Only a title. */
export const TitleOnly: Story = { args: { description: undefined } };

/** In a narrow space the action moves below the text. */
export const Narrow: Story = { decorators: [(S) => <div style={{ maxWidth: 343 }}><S /></div>], args: { actions: <Button hierarchy="secondary" size="sm">View all</Button> } };

/** Centered with an eyebrow and a large title: for a section of a marketing page. */
export const Centered: Story = { args: { eyebrow: 'FAQ', title: 'Questions and answers', description: 'Answer what people ask before they buy.', align: 'center', size: 'lg' } };
