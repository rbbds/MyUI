import type { Meta, StoryObj } from '@storybook/react-vite';
import { SkipLink } from './SkipLink';

const meta: Meta<typeof SkipLink> = {
  title: 'Utilities/Skip link',
  component: SkipLink,
  parameters: { layout: 'fullscreen', docs: { description: { component: 'Press Tab in the example: the link appears in the top left corner. Enter jumps to the main content.' } } },
};
export default meta;
type Story = StoryObj<typeof SkipLink>;

export const Default: Story = {
  render: () => (
    <div style={{ position: 'relative', minHeight: 200 }}>
      <SkipLink href="#skip-main" />
      <nav aria-label="Example"><a href="#">Home</a> · <a href="#">About</a></nav>
      <main id="skip-main" tabIndex={-1}><p>Main content.</p></main>
    </div>
  ),
};
