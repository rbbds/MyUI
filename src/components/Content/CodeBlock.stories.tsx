import type { Meta, StoryObj } from '@storybook/react-vite';
import { CodeBlock } from './CodeBlock';

const meta: Meta<typeof CodeBlock> = {
  title: 'Utilities/Code block',
  component: CodeBlock,
  parameters: { layout: 'padded' },
  args: { label: 'Install', code: "npm install @rbbds/ui\n\nimport { Button } from '@rbbds/ui';\nimport '@rbbds/ui/styles.css';" },
};
export default meta;
type Story = StoryObj<typeof CodeBlock>;

export const Default: Story = {};

/** A long line scrolls sideways instead of wrapping. */
export const LongLine: Story = { decorators: [(S) => <div style={{ maxWidth: 360 }}><S /></div>], args: { label: 'Brand CSS', code: ':root { --brand-color-primary-600: #4f46e5; /* The Brand builder writes all 12 steps. */ }' } };

/** Without label and without copy button. The code area still has a name for screen readers. */
/** No label: the copy button sits in the top right corner of the code. Give the code area a name with labels.region. */
export const NoLabel: Story = { args: { label: undefined, labels: { region: 'Install: code example' } } };

export const Plain: Story = { args: { label: undefined, copyable: false } };
