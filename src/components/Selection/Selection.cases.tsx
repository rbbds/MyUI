import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Checkbox, CheckboxGroup, Radio, RadioGroup, Toggle } from './Checkbox';

const meta: Meta<typeof Checkbox> = {
  title: 'Components/Selection controls/Checkbox',
  component: Checkbox,
  args: { label: 'I agree to the terms', hint: 'Read the terms before you continue.', size: 'sm', indeterminate: false, disabled: false },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md'] } },
};
export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Playground: Story = {};
export const States: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 16 }}>
      <Checkbox label="Not selected" />
      <Checkbox label="Selected" defaultChecked />
      <Checkbox label="Partly selected" indeterminate />
      <Checkbox label="Disabled" disabled />
      <Checkbox label="Disabled and selected" disabled defaultChecked />
    </div>
  ),
};
const channels = [{ value: 'email', label: 'Email' }, { value: 'push', label: 'Push notifications' }, { value: 'sms', label: 'Text messages' }];
/** Pattern: a parent checkbox with children. The page keeps the state; Checkbox only shows it. */
export const Nested: Story = {
  name: 'Nested checkboxes',
  render: () => {
    const [chosen, setChosen] = useState<string[]>(['email', 'push']);
    const all = chosen.length === channels.length;
    const toggle = (value: string) => setChosen((c) => (c.includes(value) ? c.filter((v) => v !== value) : [...c, value]));
    return (
      <div role="group" aria-label="Notifications" style={{ display: 'grid', gap: 'var(--base-spacing-3)' }}>
        <Checkbox label="All notifications" checked={all} indeterminate={chosen.length > 0 && !all} onChange={() => setChosen(all ? [] : channels.map((c) => c.value))} />
        <div style={{ display: 'grid', gap: 'var(--base-spacing-3)', paddingInlineStart: 'var(--base-spacing-6)' }}>
          {channels.map((c) => <Checkbox key={c.value} name="channel" value={c.value} label={c.label} checked={chosen.includes(c.value)} onChange={() => toggle(c.value)} />)}
        </div>
      </div>
    );
  },
};
export const Group: Story = {
  render: () => (
    <CheckboxGroup legend="How do you want to hear from us?">
      <Checkbox name="contact" value="email" label="Email" defaultChecked />
      <Checkbox name="contact" value="sms" label="Text message" />
      <Checkbox name="contact" value="push" label="Push notification" hint="Only on the mobile app." />
    </CheckboxGroup>
  ),
};
export const Radios: StoryObj<typeof Radio> = {
  render: () => (
    <RadioGroup legend="How do you want to pay?">
      <Radio name="payment" value="month" label="Monthly" hint="Pay a fixed amount every month." defaultChecked />
      <Radio name="payment" value="year" label="Yearly" hint="Pay once a year." />
      <Radio name="payment" value="one-off" label="One-off" disabled />
    </RadioGroup>
  ),
};
export const Toggles: StoryObj<typeof Toggle> = {
  render: () => (
    <div style={{ display: 'grid', gap: 16 }}>
      <Toggle label="Get notifications" hint="Get an email when there are new messages." defaultChecked />
      <Toggle size="md" label="Dark mode" />
      <Toggle label="Disabled" disabled />
    </div>
  ),
};
