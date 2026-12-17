/**
 * Mock data for the Product configurator template: three products, a price service and file checks.
 * Everything a real shop gets from its product data, price service and file check comes in through these shapes,
 * so the template does not change when the source behind them does.
 */
import type { PriceLine, PriceResult, ProductDef, StepDef, StepValue, Outcome } from './model.ts';

export interface PriceTier { min: number; unitPrice: number }
export interface MockProduct extends ProductDef {
  intro: string;
  tiers: PriceTier[];
  /** One-off costs when the product is printed. */
  setup: number;
  /** Working days without extras. */
  leadTimeDays: number;
  /** Combinations the price service has no price for. */
  noPrice?: (values: Record<string, StepValue>) => boolean;
}
export interface MockFile { id: string; name: string; meta: string; colours?: number; quality: Outcome; qualityMessage: string; src: string }

const svg = (body: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90">${body}</svg>`)}`;
export const FILES: MockFile[] = [
  { id: 'logo-blue.svg', name: 'logo-blue.svg', meta: 'SVG · 24 KB', colours: 2, quality: 'ok', qualityMessage: 'Ready to print', src: svg('<circle cx="60" cy="45" r="26" fill="#2b4c9b"/><circle cx="60" cy="45" r="12" fill="#e0b400"/>') },
  { id: 'logo-photo.jpg', name: 'logo-photo.jpg', meta: 'JPG · 1.2 MB', colours: 4, quality: 'warning', qualityMessage: 'Low resolution for this print size', src: svg('<path d="M10 55 Q35 25 60 45 T110 35" stroke="#1f7a4d" stroke-width="10" fill="none" stroke-linecap="round"/>') },
  { id: 'logo-scan.pdf', name: 'logo-scan.pdf', meta: 'PDF · 310 KB', quality: 'unknown', qualityMessage: 'We cannot check this file automatically. Our designer always looks at it.', src: svg('<rect x="36" y="21" width="48" height="48" rx="8" fill="#222"/>') },
];
export const LATER = 'later';

const colour: StepDef = {
  id: 'colour', title: 'Product colour', kind: 'swatch',
  options: [
    { id: 'navy', label: 'Navy blue', color: '#2b3f6b' },
    { id: 'black', label: 'Black', color: '#222222' },
    { id: 'natural', label: 'Natural', color: '#e6dccb' },
    { id: 'red', label: 'Red', color: '#b5473a', unavailable: 'Sold out' },
  ],
};
const print: StepDef = {
  id: 'print', title: 'Print colours', kind: 'radio', priceRelevant: true, assume: '1',
  options: [
    { id: '1', label: '1 colour', priceEffect: 0.24 },
    { id: '2', label: '2 colours', priceEffect: 0.4, recommended: true },
    { id: '4', label: '4 colours', priceEffect: 0.72 },
    { id: 'full', label: 'Full colour', description: 'For photos and gradients.', priceEffect: 0.95, leadTimeDays: 3 },
  ],
};
const sides: StepDef = {
  id: 'sides', title: 'Print sides', kind: 'tiles', priceRelevant: true, assume: 'single',
  options: [
    { id: 'single', label: 'Single-sided' },
    { id: 'double', label: 'Double-sided', priceEffect: 0.3, requires: { values: { print: ['1', '2', '4'] }, reason: 'Not available with full colour.' } },
  ],
};
const quantity: StepDef = { id: 'quantity', title: 'Quantity', kind: 'quantity', priceRelevant: true, assume: 100, min: 50, step: 50 };
const logo: StepDef = { id: 'logo', title: 'Logo', kind: 'file', dependsOn: { steps: ['print'], reason: 'Choose the print colours first.' } };
const notes: StepDef = { id: 'notes', title: 'Instructions for the designer', kind: 'text', optional: true };
const tiers: PriceTier[] = [{ min: 50, unitPrice: 2.1 }, { min: 250, unitPrice: 1.85 }, { min: 500, unitPrice: 1.7 }, { min: 1000, unitPrice: 1.55 }];

/** Many steps, in the usual order: variant, print, quantity, logo. */
export const tote: MockProduct = {
  id: 'tote', name: 'Cotton tote bag', intro: 'Sturdy cotton bag with long handles. Printed with your logo in up to 4 colours or in full colour.',
  steps: [colour, print, sides, quantity, logo, notes], tiers, setup: 45, leadTimeDays: 8,
  noPrice: (v) => v.print === 'full' && Number(v.quantity) >= 1000,
};
/** The same product with the logo first: the print is then suggested from the logo. */
export const toteLogoFirst: MockProduct = { ...tote, id: 'tote-logo-first', steps: [{ ...logo, dependsOn: undefined }, print, sides, colour, quantity, notes] };
/** Few steps. */
export const mug: MockProduct = {
  id: 'mug', name: 'Ceramic mug', intro: 'White mug, printed in full colour all around.',
  steps: [quantity, { ...logo, dependsOn: undefined }], tiers: [{ min: 50, unitPrice: 3.4 }, { min: 250, unitPrice: 2.95 }, { min: 500, unitPrice: 2.6 }], setup: 30, leadTimeDays: 10,
};
/** A product without print: no logo, no setup costs. */
export const notebook: MockProduct = {
  id: 'notebook', name: 'Plain notebook', intro: 'A5 notebook with 80 blank pages. Delivered without print.',
  steps: [{ ...colour, options: colour.options!.slice(0, 3) }, quantity], tiers: [{ min: 50, unitPrice: 1.2 }, { min: 250, unitPrice: 1.05 }, { min: 500, unitPrice: 0.95 }], setup: 0, leadTimeDays: 4,
};

const option = (product: ProductDef, stepId: string, value: StepValue | undefined) => product.steps.find((s) => s.id === stepId)?.options?.find((o) => o.id === value);
const tierFor = (list: PriceTier[], n: number) => [...list].sort((a, b) => a.min - b.min).reduce((hit, t) => (n >= t.min ? t : hit), list[0]);

/** The mock price service. A real one is a request to the shop; the template only needs this shape back. */
export function quote(product: MockProduct, values: Record<string, StepValue>): PriceResult {
  if (product.noPrice?.(values)) return { available: false };
  const n = Number(values.quantity ?? 0);
  if (!n) return { available: false };
  const unit = tierFor(product.tiers, n).unitPrice;
  const lines: PriceLine[] = [{ label: 'Product', detail: [product.name, option(product, 'colour', values.colour)?.label].filter(Boolean).join(', '), amount: unit }];
  let perPiece = unit;
  const printed = product.setup > 0;
  const p = option(product, 'print', values.print), s = option(product, 'sides', values.sides);
  if (p || s) {
    const effect = (p?.priceEffect ?? 0) + (s?.priceEffect ?? 0);
    perPiece += effect;
    lines.push({ label: 'Print', detail: [p?.label, s?.label].filter(Boolean).join(', '), amount: effect });
  }
  if (printed) lines.push({ label: 'Setup costs', amount: product.setup });
  lines.push({ label: 'Shipping', detail: 'Netherlands and Belgium', value: 'Free' });
  const total = perPiece * n + product.setup;
  return { available: true, perPiece: total / n, total, totalInclVat: total * 1.21, lines };
}

/** Working days until delivery for these choices. */
export function leadTime(product: MockProduct, values: Record<string, StepValue>): number {
  return product.leadTimeDays + product.steps.reduce((sum, s) => sum + (option(product, s.id, values[s.id])?.leadTimeDays ?? 0), 0);
}

/** The mock file check: quality of the file, and its colours against the chosen print colours. */
export function checkFile(product: ProductDef, file: MockFile, values: Record<string, StepValue>): { id: string; outcome: Outcome; message: string; fix?: { stepId: string; value: StepValue; label: string } }[] {
  const out: ReturnType<typeof checkFile> = [{ id: 'quality', outcome: file.quality, message: file.qualityMessage }];
  const chosen = Number(values.print);
  if (file.colours && Number.isFinite(chosen) && product.steps.some((s) => s.id === 'print')) {
    if (file.colours === chosen) out.push({ id: 'colours', outcome: 'ok', message: `${chosen} colours, as chosen` });
    else {
      const fit = option(product, 'print', String(file.colours));
      out.push({ id: 'colours', outcome: 'warning', message: `Your file has ${file.colours} colours, you chose ${chosen}.`, fix: fit ? { stepId: 'print', value: fit.id, label: `Change to ${fit.label}` } : undefined });
    }
  }
  return out;
}
