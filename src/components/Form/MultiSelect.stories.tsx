import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { MultiSelect } from './MultiSelect';

const skills = [
  { value: 'design-systems', label: 'Design systems' },
  { value: 'ux-writing', label: 'UX writing' },
  { value: 'accessibility', label: 'Accessibility', keywords: ['a11y', 'WCAG'] },
  { value: 'prototyping', label: 'Prototyping' },
  { value: 'user-research', label: 'User research' },
  { value: 'figma', label: 'Figma' },
  { value: 'react', label: 'React' },
  { value: 'cobol', label: 'COBOL', disabled: true },
];

const meta: Meta<typeof MultiSelect> = {
  title: 'Form inputs/Multi-select',
  component: MultiSelect,
  args: { label: 'Skills', hint: 'Choose one or more.', placeholder: 'Choose skills', options: skills },
  decorators: [(S) => <div style={{ maxWidth: 360, minHeight: 360 }}><S /></div>],
};
export default meta;
type Story = StoryObj<typeof MultiSelect>;

export const Playground: Story = {};
export const WithValue: Story = { args: { defaultValue: ['design-systems', 'accessibility', 'figma'] } };
export const WithError: Story = { args: { required: true, error: 'Choose at least one skill.' } };
export const Disabled: Story = { args: { disabled: true, defaultValue: ['design-systems', 'figma'] } };
export const Small: Story = { args: { size: 'sm', defaultValue: ['ux-writing'] } };

/** Groups: give each option a group. Options are shown in the order given. */
export const Grouped: Story = {
  args: {
    label: 'Topics',
    hint: undefined,
    placeholder: 'Choose topics',
    options: [
      { value: 'tokens', label: 'Tokens', group: 'Design' },
      { value: 'components', label: 'Components', group: 'Design' },
      { value: 'react', label: 'React', group: 'Code' },
      { value: 'css', label: 'CSS', group: 'Code' },
    ],
  },
};

/** Controlled: the page keeps the values and shows how many are chosen. */
export const Controlled: Story = {
  render: (args) => {
    const [value, setValue] = useState<string[]>(['react']);
    return (
      <div style={{ display: 'grid', gap: 12 }}>
        <MultiSelect {...args} value={value} onValueChange={(v) => setValue(v)} />
        <p style={{ margin: 0 }}>{value.length} chosen: {value.join(', ') || 'none'}</p>
      </div>
    );
  },
};
