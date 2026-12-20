import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { ArrowRight, Plus, Trash2, Pencil } from 'lucide-react';
import { Button, ButtonIcon, LinkButton } from './Button';
import { ButtonGroup } from './ButtonGroup';

const meta: Meta<typeof Button> = {
  title: 'Components/Buttons/Button',
  component: Button,
  args: { children: 'Button', hierarchy: 'primary', size: 'md', destructive: false, loading: false, disabled: false },
  argTypes: {
    hierarchy: { control: 'inline-radio', options: ['primary', 'accent', 'secondary', 'tertiary', 'link'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    iconLeading: { control: false },
    iconTrailing: { control: false },
  },
};
export default meta;
type Story = StoryObj<typeof Button>;

export const Playground: Story = {};

export const Hierarchies: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 16 }}>
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <div key={size} style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <Button {...args} size={size} hierarchy="primary">Primary</Button>
          <Button {...args} size={size} hierarchy="accent">Accent</Button>
          <Button {...args} size={size} hierarchy="secondary">Secondary</Button>
          <Button {...args} size={size} hierarchy="tertiary">Tertiary</Button>
          <Button {...args} size={size} hierarchy="link">Link</Button>
        </div>
      ))}
    </div>
  ),
};

/** A link that looks like a button: for going to another page. It is a real <a href>. */
export const AsLink: Story = {
  name: 'As a link (LinkButton)',
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <LinkButton href="#pricing" iconTrailing={<ArrowRight aria-hidden />}>View pricing</LinkButton>
      <LinkButton href="#docs" hierarchy="secondary">Read the docs</LinkButton>
      <LinkButton href="#changelog" hierarchy="tertiary" size="sm">Changelog</LinkButton>
    </div>
  ),
};

export const Destructive: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Button {...args} destructive hierarchy="primary" iconLeading={<Trash2 aria-hidden />}>Delete</Button>
      <Button {...args} destructive hierarchy="secondary">Delete</Button>
      <Button {...args} destructive hierarchy="tertiary">Delete</Button>
      <Button {...args} destructive hierarchy="link">Delete</Button>
    </div>
  ),
};

/** A dark section on a light page: set data-theme="dark" on the container. Every component inside follows. */
export const OnDarkSection: Story = {
  name: 'On a dark section',
  render: () => (
    <section data-theme="dark" aria-label="Dark section" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--base-spacing-3)', padding: 'var(--base-spacing-8)', background: 'var(--color-surface-primary)', borderRadius: 'var(--base-radius-containers-md)' }}>
      <Button>Get started</Button>
      <Button hierarchy="secondary">Read the docs</Button>
      <Button hierarchy="tertiary">Contact us</Button>
    </section>
  ),
};
export const WithIcons: Story = { args: { iconLeading: <Plus aria-hidden />, children: 'New project' } };
export const TrailingIcon: Story = { args: { iconTrailing: <ArrowRight aria-hidden />, children: 'Next', hierarchy: 'secondary' } };
export const Loading: Story = { args: { loading: true, children: 'Saving…' } };
export const Disabled: Story = { args: { disabled: true } };

export const IconOnly: StoryObj<typeof ButtonIcon> = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      {(['primary', 'secondary', 'tertiary'] as const).map((h) => (
        <ButtonIcon key={h} hierarchy={h} icon={<Pencil aria-hidden />} aria-label="Edit" />
      ))}
      <ButtonIcon hierarchy="secondary" destructive icon={<Trash2 aria-hidden />} aria-label="Delete" />
    </div>
  ),
};

export const Group: StoryObj<typeof ButtonGroup> = {
  render: () => {
    const [v, setV] = useState('week');
    return (
      <ButtonGroup label="Period" value={v} onValueChange={setV} options={[{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }, { value: 'year', label: 'Year' }]} />
    );
  },
};
export const GroupDisabled: StoryObj<typeof ButtonGroup> = {
  name: 'Group, disabled',
  render: () => (
    <div style={{ display: 'grid', gap: 16, justifyItems: 'start' }}>
      <ButtonGroup label="Period" defaultValue="week" disabled options={[{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }]} />
      <ButtonGroup label="View" defaultValue="list" options={[{ value: 'list', label: 'List' }, { value: 'grid', label: 'Grid' }, { value: 'map', label: 'Map', disabled: true }]} />
    </div>
  ),
};
