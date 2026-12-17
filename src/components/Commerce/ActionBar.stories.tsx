import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useRef, useState } from 'react';
import { Button } from '../Button/Button';
import { Radio, RadioGroup } from '../Selection/Checkbox';
import { StepList, StepListItem, type StepStatus } from '../Content/StepList';
import { LocaleProvider } from '../../utils/locale';
import { nlNL } from '../../locales/nl-NL';
import { ActionBar } from './ActionBar';

const meta: Meta = { title: 'E-commerce/Action bar', parameters: { layout: 'padded' }, tags: ['sticky bar', 'bottom bar', 'checkout bar', 'configurator'] };
export default meta;
type Story = StoryObj;

const inFlow = { fixed: false, smallScreensOnly: false } as const;

/** Every status, in the flow. On a page the bar is fixed to the bottom of a small screen, and there is one. Here each has its own name, because a page should not have two regions with the same name. */
export const Statuses: Story = {
  render: () => (
    <div style={{ maxWidth: 390, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <ActionBar {...inFlow} labels={{ region: 'Ready' }} status="ready" amount={607.5} actions={<Button>Add to cart</Button>} />
      <ActionBar {...inFlow} labels={{ region: 'Incomplete' }} status="incomplete" amount={218} hint="· choose a logo first" actions={<Button>Add to cart</Button>} />
      <ActionBar {...inFlow} labels={{ region: 'Calculating' }} status="calculating" amount={607.5} actions={<Button>Add to cart</Button>} />
      <ActionBar {...inFlow} labels={{ region: 'Unavailable' }} status="unavailable" actions={<Button>Request a quote</Button>} />
      <ActionBar {...inFlow} labels={{ region: 'Processing' }} status="ready" amount={607.5} actions={<Button loading>Add to cart</Button>} />
    </div>
  ),
};

/**
 * On a phone. The button stays enabled while a step is open: a click opens the missing step and says what to do.
 * A click while the price is calculating waits for the price, with the button busy.
 */
export const InAConfigurator: Story = {
  parameters: { layout: 'fullscreen', viewport: { defaultViewport: 'mobile1' } },
  render: function Render() {
    const [colour, setColour] = useState<string>();
    const [logo, setLogo] = useState<string>();
    const [open, setOpen] = useState<string[]>(['colour']);
    const [error, setError] = useState<string>();
    const [calculating, setCalculating] = useState(false);
    const [busy, setBusy] = useState(false);
    const [added, setAdded] = useState(false);
    const timers = useRef<number[]>([]);
    useEffect(() => () => timers.current.forEach(clearTimeout), []);
    const later = (fn: () => void, ms: number) => { timers.current.push(window.setTimeout(fn, ms)); };
    const choose = (set: (v: string) => void, v: string) => { set(v); setError(undefined); setCalculating(true); later(() => setCalculating(false), 800); };
    const missing = !colour ? 'colour' : !logo ? 'logo' : undefined;
    const stepStatus = (id: string, value?: string): StepStatus => (value ? 'complete' : error === id ? 'error' : open.includes(id) ? 'current' : 'todo');
    const add = () => {
      if (missing) { setOpen([missing]); setError(missing); document.getElementById(`step-${missing}`)?.scrollIntoView({ block: 'center' }); return; }
      setBusy(true);
      const finish = () => later(() => { setBusy(false); setAdded(true); }, 600);
      if (calculating) later(finish, 800); else finish();
    };
    return (
      <div style={{ padding: 16, minHeight: '120vh', background: 'var(--color-surface-secondary)' }}>
        <StepList aria-label="Configure your bag" value={open} onValueChange={setOpen}>
          <StepListItem id="colour" title="Product colour" status={stepStatus('colour', colour)} summary={colour} message={error === 'colour' ? 'Choose a colour to continue.' : undefined}>
            <div id="step-colour"><RadioGroup legend="Colour">{['Navy blue', 'Black'].map((c) => <Radio key={c} name="c" label={c} checked={colour === c} onChange={() => choose(setColour, c)} />)}</RadioGroup></div>
          </StepListItem>
          <StepListItem id="logo" title="Logo" status={stepStatus('logo', logo)} summary={logo} message={error === 'logo' ? 'Choose how you deliver your logo.' : undefined}>
            <div id="step-logo"><RadioGroup legend="Logo">{['Upload now', 'Send later'].map((c) => <Radio key={c} name="l" label={c} checked={logo === c} onChange={() => choose(setLogo, c)} />)}</RadioGroup></div>
          </StepListItem>
        </StepList>
        {added && <p role="status" style={{ marginTop: 16 }}>Added to your cart.</p>}
        <ActionBar
          smallScreensOnly={false}
          status={calculating ? 'calculating' : missing ? 'incomplete' : 'ready'}
          amount={colour && logo ? 243 : 218}
          hint={missing ? `· choose a ${missing} first` : undefined}
          actions={<Button loading={busy} onClick={add}>Add to cart</Button>}
        />
      </div>
    );
  },
};

/** Texts come from the LocaleProvider, the amount is formatted for the locale. */
export const Dutch: Story = {
  render: () => (
    <LocaleProvider locale={nlNL}>
      <div style={{ maxWidth: 390 }} lang="nl">
        <ActionBar {...inFlow} status="incomplete" amount={218} hint="· kies eerst een logo" actions={<Button>In winkelwagen</Button>} />
      </div>
    </LocaleProvider>
  ),
};
