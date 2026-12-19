import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Mail, User } from 'lucide-react';
import { Input } from './Input';
import { Select } from './Select';
import { Textarea } from './Textarea';
import { Slider } from './Slider';
import { Button } from '../Button/Button';

const meta: Meta<typeof Input> = {
  title: 'Components/Form inputs/Input',
  component: Input,
  args: { label: 'Email address', placeholder: 'name@example.com', hint: 'We never share your email address.', size: 'md', type: 'email', autoComplete: 'email' },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] }, iconLeading: { control: false } },
  decorators: [(S) => <div style={{ maxWidth: 360 }}><S /></div>],
};
export default meta;
type Story = StoryObj<typeof Input>;

export const Playground: Story = {};
export const WithIcon: Story = { args: { iconLeading: <Mail /> } };
export const WithError: Story = { args: { defaultValue: 'robert@', error: 'Enter a valid email address, for example name@example.com.' } };
export const PrefixSuffix: Story = { args: { label: 'Monthly amount', type: 'text', inputMode: 'decimal', placeholder: '0,00', prefix: '€', suffix: 'per month', hint: undefined, autoComplete: 'off' } };
export const Disabled: Story = { args: { disabled: true } };
export const Required: Story = { args: { required: true } };
/** A required field left empty: the placeholder stays, the message says what to fill in. Compare WithError (invalid input). */
export const ErrorEmpty: Story = { args: { required: true, error: 'Enter your email address.' } };
export const WithHelp: Story = { args: { label: 'IBAN', defaultValue: 'NL91 ABNA 0417 1643 00', hint: 'The account we pay your refund to.', help: 'You find your IBAN on your bank card or in your banking app.' } };
/** Success after a check the user cannot see. It replaces the hint; an error wins. Not for every valid field. */
export const WithSuccess: Story = { args: { label: 'VAT number', type: 'text', defaultValue: 'NL123456789B01', hint: 'We check it with the tax office.', success: 'VAT number checked.', autoComplete: 'off', placeholder: undefined } };
/** Read-only: no border, fill or shadow. The padding stays, so values line up with editable fields. The required mark is hidden. */
export const ReadOnly: Story = { args: { label: 'Customer number', type: 'text', readOnly: true, required: true, defaultValue: '100482', hint: undefined, placeholder: undefined, autoComplete: 'off' } };
/** Label to the left. When the form is narrower than 600px, the label goes back on top. */
export const Horizontal: Story = {
  decorators: [(S) => <div style={{ maxWidth: 720 }}><S /></div>],
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
      <Input orientation="horizontal" label="Company name" defaultValue="Northwind Trading" autoComplete="organization" />
      <Input orientation="horizontal" label="VAT number" defaultValue="NL123456789B01" success="VAT number checked." autoComplete="off" />
      <Input orientation="horizontal" label="Customer number" defaultValue="100482" readOnly />
      <Select orientation="horizontal" label="Country" options={[{ value: 'nl', label: 'Netherlands' }, { value: 'be', label: 'Belgium' }]} />
      <Textarea orientation="horizontal" label="Delivery note" hint="Up to 500 characters." />
    </div>
  ),
};
/** A check on the server: the success message is announced by screen readers when it appears. */
export const CheckOnServer: Story = {
  render: () => {
    const [code, setCode] = useState('');
    const [result, setResult] = useState<'idle' | 'ok' | 'error'>('idle');
    return (
      <form style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)', alignItems: 'flex-start' }} onSubmit={(e) => { e.preventDefault(); setResult(code.trim().toUpperCase() === 'WELCOME10' ? 'ok' : 'error'); }}>
        <Input label="Discount code" value={code} onChange={(e) => { setCode(e.target.value); setResult('idle'); }} hint="Try WELCOME10." autoComplete="off"
          success={result === 'ok' ? 'Code applied. You get 10% off.' : undefined} error={result === 'error' ? 'This code is not valid. Check the spelling.' : undefined} />
        <Button type="submit" hierarchy="secondary">Apply</Button>
      </form>
    );
  },
};

export const SelectField: StoryObj<typeof Select> = {
  render: () => (
    <Select label="Country" placeholder="Choose a country" hint="Where do you live?" iconLeading={<User />} options={[{ value: 'nl', label: 'Netherlands' }, { value: 'be', label: 'Belgium' }, { value: 'de', label: 'Germany' }]} />
  ),
};
export const SelectError: StoryObj<typeof Select> = {
  render: () => <Select label="Country" placeholder="Choose a country" error="Choose a country." options={[{ value: 'nl', label: 'Netherlands' }]} />,
};
export const SelectSuccess: StoryObj<typeof Select> = {
  render: () => <Select label="Country" defaultValue="nl" success="We deliver to this country." options={[{ value: 'nl', label: 'Netherlands' }, { value: 'be', label: 'Belgium' }]} />,
};
export const TextareaReadOnly: StoryObj<typeof Textarea> = {
  render: () => <Textarea label="Delivery note" readOnly defaultValue="Please ring the bell at the back door." />,
};
export const TextareaField: StoryObj<typeof Textarea> = {
  render: () => <Textarea label="Explanation" placeholder="Write your explanation here…" hint="Up to 500 characters." />,
};
export const SliderField: StoryObj<typeof Slider> = {
  render: () => <Slider label="Monthly amount" min={0} max={1000} step={50} defaultValue={650} formatValue={(v) => `€ ${v}`} />,
};
