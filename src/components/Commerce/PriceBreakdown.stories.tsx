import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useRef, useState } from 'react';
import { Button } from '../Button/Button';
import { LocaleProvider } from '../../utils/locale';
import { nlNL } from '../../locales/nl-NL';
import { PriceBreakdown, type PriceBreakdownLine, type PriceBreakdownStatus } from './PriceBreakdown';

const meta: Meta = { title: 'E-commerce/Price breakdown', parameters: { layout: 'padded' }, tags: ['configurator', 'quote', 'price summary'] };
export default meta;
type Story = StoryObj;

const box = { maxWidth: 380 };
const lines = (print: string, printAmount: number): PriceBreakdownLine[] => [
  { label: 'Product', detail: 'Cotton tote bag, navy blue', amount: 1.85 },
  { label: 'Print', detail: print, amount: printAmount },
  { label: 'Setup costs', amount: 45 },
  { label: 'Shipping', detail: 'Netherlands and Belgium', value: 'Free' },
];

/** Every status. Calculating keeps the last amounts in place, greyed. Unavailable shows a next step instead of amounts. Each has its own title here, because a page should not have two regions with the same name. */
export const Statuses: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24, alignItems: 'start' }}>
      <PriceBreakdown title="Price: indicative" status="indicative" detail="Based on 1 colour, single-sided, 100 pieces." lines={lines('1 colour, single-sided', 0.24)} perPiece={2.18} total={218} totalSecondary={263.78} />
      <PriceBreakdown title="Price: calculating" status="calculating" detail="Based on 1 colour, single-sided, 100 pieces." lines={lines('1 colour, single-sided', 0.24)} perPiece={2.18} total={218} totalSecondary={263.78} />
      <PriceBreakdown title="Price: final" status="final" lines={lines('2 colours, single-sided', 0.4)} perPiece={2.43} total={607.5} totalSecondary={735.08} />
      <PriceBreakdown title="Price: unavailable" status="unavailable" detail="Request a quote. We calculate the price for you within one working day." actions={<Button hierarchy="secondary" fullWidth>Request a quote</Button>} />
    </div>
  ),
};

/** A change of choice: the price is calculated again and the result is read out. Nothing moves while it calculates. */
export const Recalculate: Story = {
  render: function Render() {
    const [colours, setColours] = useState(1);
    const [status, setStatus] = useState<PriceBreakdownStatus>('indicative');
    const [shown, setShown] = useState(1);
    const timer = useRef<number | undefined>(undefined);
    useEffect(() => () => clearTimeout(timer.current), []);
    const change = (n: number) => {
      setColours(n); setStatus('calculating');
      clearTimeout(timer.current);
      timer.current = window.setTimeout(() => { setShown(n); setStatus('indicative'); }, 900);
    };
    const print = 0.24 * shown;
    const perPiece = 1.85 + print + 45 / 100;
    return (
      <div style={{ ...box, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', gap: 8 }}>
          {[1, 2, 3].map((n) => <Button key={n} size="sm" hierarchy={n === colours ? 'primary' : 'secondary'} aria-pressed={n === colours} onClick={() => change(n)}>{n} colour{n > 1 ? 's' : ''}</Button>)}
        </div>
        <PriceBreakdown status={status} detail={`Based on ${shown} colour${shown > 1 ? 's' : ''}, single-sided, 100 pieces.`} lines={lines(`${shown} colour${shown > 1 ? 's' : ''}, single-sided`, print)} perPiece={perPiece} total={perPiece * 100} totalSecondary={perPiece * 121} />
      </div>
    );
  },
};

/** Texts come from the LocaleProvider, amounts are formatted for the locale. */
export const Dutch: Story = {
  render: () => (
    <LocaleProvider locale={nlNL}>
      <div style={box} lang="nl">
        <PriceBreakdown status="indicative" detail="Op basis van 1 kleur, enkelzijdig, 100 stuks."
          lines={[{ label: 'Product', detail: 'Katoenen tas, donkerblauw', amount: 1.85 }, { label: 'Bedrukking', detail: '1 kleur, enkelzijdig', amount: 0.24 }, { label: 'Instelkosten', amount: 45 }, { label: 'Verzending', detail: 'Nederland en België', value: 'Gratis' }]}
          perPiece={2.18} total={218} totalSecondary={263.78} />
      </div>
    </LocaleProvider>
  ),
};
