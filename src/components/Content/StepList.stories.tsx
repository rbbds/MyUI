import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '../Button/Button';
import { Radio, RadioGroup } from '../Selection/Checkbox';
import { Alert } from '../Overlay/Alert';
import { LocaleProvider } from '../../utils/locale';
import { nlNL } from '../../locales/nl-NL';
import { StepList, StepListItem, type StepStatus } from './StepList';

const meta: Meta = { title: 'Content/Step list', parameters: { layout: 'padded' }, tags: ['configurator', 'wizard', 'steps'] };
export default meta;
type Story = StoryObj;

const width = { maxWidth: 480 };
const COLOURS = ['Navy blue', 'Forest green', 'Black'];
const PRINTS = ['1 colour', '2 colours', 'Full colour'];
const QUANTITIES = ['100 pieces', '250 pieces', '500 pieces'];

function Configurator({ allowMultiple = false }: { allowMultiple?: boolean }) {
  const [open, setOpen] = useState<string[]>(['colour']);
  const [colour, setColour] = useState<string>();
  const [print, setPrint] = useState<string>();
  const [quantity, setQuantity] = useState<string>();
  const status = (id: string, value?: string): StepStatus => (value ? 'complete' : open.includes(id) ? 'current' : 'todo');
  const choices = (name: string, legend: string, options: string[], value: string | undefined, onChange: (v: string) => void) => (
    <RadioGroup legend={legend}>
      {options.map((o) => <Radio key={o} name={name} label={o} checked={value === o} onChange={() => onChange(o)} />)}
    </RadioGroup>
  );
  return (
    <div style={width}>
      <StepList aria-label="Configure your product" value={open} onValueChange={setOpen} allowMultiple={allowMultiple}>
        <StepListItem id="colour" title="Product colour" status={status('colour', colour)} summary={colour} footer={<Button size="sm" onClick={() => setOpen(['print'])}>Next</Button>}>
          {choices('colour', 'Choose a colour', COLOURS, colour, setColour)}
        </StepListItem>
        <StepListItem id="print" title="Print colours" status={status('print', print)} summary={print} aside={print === '2 colours' ? '+ $0.12' : print === 'Full colour' ? '+ $0.40' : undefined} footer={<Button size="sm" onClick={() => setOpen(['quantity'])}>Next</Button>}>
          {choices('print', 'Choose the number of print colours', PRINTS, print, setPrint)}
        </StepListItem>
        <StepListItem id="quantity" title="Quantity" status={status('quantity', quantity)} summary={quantity} footer={<Button size="sm" onClick={() => setOpen([])}>Done</Button>}>
          {choices('quantity', 'Choose a quantity', QUANTITIES, quantity, setQuantity)}
        </StepListItem>
      </StepList>
    </div>
  );
}

/** Choosing an option does not move the page. A step opens on a click on its header or on Next; the header you open stays where it was. */
export const Default: Story = { render: () => <Configurator /> };

/** More than one step open, for a wide page with few steps. */
export const AllowMultiple: Story = { render: () => <Configurator allowMultiple /> };

/** Every status has its own icon or number, and a text for screen readers. Give a message when the status needs an explanation. */
export const Statuses: Story = {
  render: () => (
    <div style={width}>
      <StepList aria-label="All statuses">
        <StepListItem id="todo" title="To do">Content</StepListItem>
        <StepListItem id="current" title="Current" status="current">Content</StepListItem>
        <StepListItem id="complete" title="Complete" status="complete" summary="Navy blue" aside="+ $0.12">Content</StepListItem>
        <StepListItem id="warning" title="Warning" status="warning" summary="logo-final.png" message="Your file has 3 colours, you chose 2.">Content</StepListItem>
        <StepListItem id="error" title="Error" status="error" message="Choose an option to continue.">Content</StepListItem>
        <StepListItem id="review" title="Review" status="review" message="Choose again: your earlier choice is no longer available.">Content</StepListItem>
        <StepListItem id="loading" title="Loading" status="loading" message="Checking your file…">Content</StepListItem>
        <StepListItem id="disabled" title="Disabled" status="disabled" message="Complete the previous step first.">Content</StepListItem>
        <StepListItem id="locked" title="Locked" status="locked" summary="2 colours" message="Fixed after approval.">Content</StepListItem>
      </StepList>
    </div>
  ),
};

/** A change of status is read out by a screen reader. A warning keeps the step usable: explain it in the step and offer a way out. */
export const StatusChange: Story = {
  render: function Render() {
    const [status, setStatus] = useState<StepStatus>('loading');
    const message = status === 'loading' ? 'Checking your file…' : status === 'warning' ? 'Your file has 3 colours, you chose 2.' : undefined;
    return (
      <div style={width}>
        <StepList aria-label="Logo" defaultValue={['logo']}>
          <StepListItem id="logo" title="Logo" status={status} summary="logo-final.png" message={message}>
            {status === 'warning' && <Alert color="warning" title="Your file has more colours than you chose" actions={<><Button size="sm" onClick={() => setStatus('complete')}>Change to 3 colours</Button><Button size="sm" hierarchy="tertiary" onClick={() => setStatus('complete')}>Continue anyway</Button></>}>We print 2 colours. The third colour will be left out.</Alert>}
            <div><Button size="sm" hierarchy="secondary" onClick={() => setStatus(status === 'loading' ? 'warning' : 'loading')}>{status === 'loading' ? 'Finish check' : 'Check again'}</Button></div>
          </StepListItem>
        </StepList>
      </div>
    );
  },
};

/** Texts for screen readers come from the LocaleProvider. Titles, summaries and messages are yours. */
export const Dutch: Story = {
  render: () => (
    <LocaleProvider locale={nlNL}>
      <div style={width} lang="nl">
        <StepList aria-label="Stel je product samen" defaultValue={['opdruk']}>
          <StepListItem id="kleur" title="Productkleur" status="complete" summary="Donkerblauw">Inhoud</StepListItem>
          <StepListItem id="opdruk" title="Opdrukkleuren" status="current" footer={<Button size="sm">Volgende</Button>}>Inhoud</StepListItem>
          <StepListItem id="logo" title="Logo" status="disabled" message="Kies eerst het aantal opdrukkleuren.">Inhoud</StepListItem>
        </StepList>
      </div>
    </LocaleProvider>
  ),
};
