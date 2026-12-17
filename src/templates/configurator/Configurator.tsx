/**
 * Product configurator template. Template code, not part of the @rbbds/ui package: copy it and replace the mock
 * data in products.ts with your own product data, price service and file check.
 *
 * All state lives in one object (model.ts) and changes only through events. Every event also goes to `onEvent`.
 */
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ActionBar, Alert, Badge, Button, MediaTile, MediaTileGroup, MediaTileUpload, PriceBreakdown, ProductGallery, QuantityStepper, Radio, RadioGroup, SelectionCard, SelectionCardGroup, StepList, StepListItem, Textarea, TierPricingTable, VariantPicker, formatMoney, useTierPricing, type GalleryImage } from '../../index';
import { firstMissing, initialState, optionBlocked, parse, pricingKey, pricingValues, reduce, serialize, stepStatus, type ConfiguratorEvent, type ConfiguratorState, type StepDef, type StepValue } from './model.ts';
import { FILES, LATER, checkFile, leadTime, quote, type MockFile, type MockProduct } from './products.ts';

export interface ProductConfiguratorProps {
  product: MockProduct;
  /** Start from an existing configuration, for example from the cart or a quote. */
  initial?: { values?: Record<string, StepValue>; locked?: Record<string, string>; open?: string[] };
  /** How long the mock price service and file check take, in ms. */
  delay?: number;
  /** Every event, with the state after it: for analytics, or for an assistant that follows along. */
  onEvent?: (event: ConfiguratorEvent, state: ConfiguratorState) => void;
  /** Keeps the choices in this query parameter, so a reload or a shared link restores them. */
  urlParam?: string;
  primaryLabel?: string;
  images?: GalleryImage[];
  /** Slot for an assistant or chat, below the price. It appears on request or on a relevant event, never by itself. */
  assistant?: ReactNode;
}

const money = (n: number) => formatMoney(n, 'EUR', 'en-US');

function QuantityStep({ product, step, value, onChoose }: { product: MockProduct; step: StepDef; value?: number; onChoose: (n: number) => void }) {
  const shown = value ?? Number(step.assume ?? step.min ?? 1);
  const { hint } = useTierPricing(product.tiers, shown);
  return (
    <>
      <TierPricingTable title="Volume prices" tiers={product.tiers} quantity={shown} onTierSelect={(t) => onChoose(t.min)} vat="excl" />
      <QuantityStepper label="Quantity" min={step.min} step={step.step} max={100000} value={shown} onValueChange={onChoose} hint={hint} />
    </>
  );
}

export function ProductConfigurator({ product, initial, delay = 600, onEvent, urlParam, primaryLabel = 'Add to cart', images, assistant }: ProductConfiguratorProps) {
  const [state, setState] = useState(() => {
    const fromUrl = urlParam && typeof window !== 'undefined' ? parse(product, new URLSearchParams(window.location.search).get(urlParam) ?? '') : {};
    return initialState(product, { ...initial, values: { ...initial?.values, ...fromUrl } });
  });
  const ref = useRef(state);
  const dispatch = (event: ConfiguratorEvent) => {
    const next = reduce(product, ref.current, event);
    ref.current = next;
    setState(next);
    onEvent?.(event, next);
  };
  const timers = useRef<number[]>([]);
  const later = (fn: () => void) => { const t = window.setTimeout(fn, delay); timers.current.push(t); return t; };
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const [files, setFiles] = useState<MockFile[]>(FILES);
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const values = state.values;
  const choose = (stepId: string, value: StepValue) => { setDone(false); dispatch({ type: 'option_chosen', stepId, value }); };

  // Price: ask when the choices the price depends on change, and answer every time the state waits for a price.
  // A late answer for older choices is ignored by the model.
  const key = pricingKey(product, state);
  const calculating = state.price.status === 'calculating';
  useEffect(() => {
    dispatch({ type: 'price_requested' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  useEffect(() => {
    if (!calculating) return;
    const t = later(() => dispatch({ type: 'price_received', result: quote(product, pricingValues(product, ref.current).values), for: pricingKey(product, ref.current) }));
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, calculating, values]);

  // File check: runs for the chosen file, and again when the print colours change.
  const file = files.find((f) => f.id === values.logo);
  useEffect(() => {
    if (!file) return;
    const results = checkFile(product, file, ref.current.values);
    results.forEach((r) => dispatch({ type: 'check_started', checkId: r.id, stepId: 'logo' }));
    const t = later(() => {
      results.forEach((r) => { dispatch({ type: 'check_finished', checkId: r.id, outcome: r.outcome, message: r.message }); if (r.outcome === 'warning') dispatch({ type: 'warning_shown', checkId: r.id }); });
      // The logo can suggest the print colours. A proposal, never a change.
      if (file.colours && ref.current.values.print === undefined) dispatch({ type: 'suggestion_proposed', id: `print-${file.id}`, stepId: 'print', value: String(file.colours), reason: `Your logo has ${file.colours} colours.` });
    });
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [file?.id, values.print]);

  // Keep the choices in the URL.
  useEffect(() => {
    if (!urlParam) return;
    const url = new URL(window.location.href);
    const query = serialize(product, state);
    if (query) url.searchParams.set(urlParam, query); else url.searchParams.delete(urlParam);
    window.history.replaceState(null, '', url);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [serialize(product, state), urlParam]);

  // The action: explain what is missing, or wait for a running price or check, then submit once.
  const missing = firstMissing(product, state);
  const act = (action: string) => {
    dispatch({ type: 'action_clicked', action });
    const target = firstMissing(product, ref.current);
    if (target) { window.setTimeout(() => document.querySelector<HTMLElement>(`[data-step-id="${target}"] .rb-step-item__trigger`)?.focus(), 0); return; }
    setPending(true);
  };
  const waiting = state.price.status === 'calculating' || state.checks.some((c) => c.outcome === undefined);
  useEffect(() => {
    if (!pending || waiting) return;
    setPending(false);
    if (state.price.status === 'unavailable' || firstMissing(product, ref.current)) return;
    dispatch({ type: 'submit_started' });
    later(() => { dispatch({ type: 'submit_finished', ok: true }); setDone(true); });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pending, waiting]);
  const busy = pending || state.submitting;

  const label = (s: StepDef, value: StepValue | undefined): string | undefined => {
    if (value === undefined || value === '') return undefined;
    if (s.kind === 'quantity') return `${Number(value).toLocaleString('en-US')} pieces`;
    if (s.kind === 'file') return value === LATER ? 'Send later' : files.find((f) => f.id === value)?.name;
    return s.options?.find((o) => o.id === value)?.label ?? String(value);
  };
  const stepById = (id: string) => product.steps.find((s) => s.id === id) as StepDef;
  const fileResults = file ? checkFile(product, file, values) : [];

  const content = (s: StepDef, locked: boolean): ReactNode => {
    const value = values[s.id];
    if (locked) return <p className="rb-template__configurator-note">{label(s, value)}</p>;
    const proposals = state.suggestions.filter((x) => x.stepId === s.id && x.state === 'proposed').map((x) => (
      <Alert key={x.id} color="info" role="status" title={`Suggested: ${label(s, x.value)}`}
        actions={<><Button size="sm" hierarchy="secondary" onClick={() => dispatch({ type: 'suggestion_accepted', id: x.id })}>Use this</Button><Button size="sm" hierarchy="tertiary" onClick={() => dispatch({ type: 'suggestion_dismissed', id: x.id })}>Choose myself</Button></>}>{x.reason}</Alert>
    ));
    const name = `${product.id}-${s.id}`;
    if (s.kind === 'swatch') return <>{proposals}<VariantPicker variant="color" label={s.title} hideLabel showNames value={value as string | undefined} onValueChange={(v) => choose(s.id, v)} options={(s.options ?? []).map((o) => ({ value: o.id, label: o.label, color: o.color, unavailable: !!optionBlocked(state, o), reason: optionBlocked(state, o) }))} /></>;
    if (s.kind === 'radio' || s.kind === 'tiles') return (
      <>{proposals}
        <SelectionCardGroup legend={s.title} hideLegend columns={s.kind === 'tiles' ? 2 : 1}>
          {(s.options ?? []).map((o) => {
            const blocked = optionBlocked(state, o);
            const meta = blocked ?? (o.leadTimeDays ? `${o.leadTimeDays} working days longer` : undefined);
            return <SelectionCard key={o.id} name={name} value={o.id} checked={value === o.id} disabled={!!blocked} onChange={() => choose(s.id, o.id)} title={o.label} description={o.description}
              aside={o.priceEffect ? `+ ${money(o.priceEffect)}` : undefined} badge={o.recommended ? <Badge color="brand" size="sm">Recommended</Badge> : undefined} meta={meta} />;
          })}
        </SelectionCardGroup>
      </>
    );
    if (s.kind === 'quantity') return <QuantityStep product={product} step={s} value={value as number | undefined} onChoose={(n) => choose(s.id, n)} />;
    if (s.kind === 'text') return <Textarea label={s.title} hideLabel hint="Optional. For example the position of the logo." value={(value as string | undefined) ?? ''} onChange={(e) => choose(s.id, e.target.value)} />;
    // file
    const sendLater = value === LATER;
    const checks = state.checks.filter((c) => c.stepId === s.id);
    const running = checks.some((c) => c.outcome === undefined);
    const warning = checks.find((c) => c.outcome === 'warning');
    const unknown = checks.find((c) => c.outcome === 'unknown');
    // One message for all open warnings on the file, with one way to fix and one way to continue.
    const warnings = checks.filter((c) => c.outcome === 'warning' && !c.acknowledged);
    const fix = warnings.map((c) => fileResults.find((r) => r.id === c.id)?.fix).find(Boolean);
    return (
      <>
        <RadioGroup legend="How do you deliver your logo?">
          <Radio name={`${name}-route`} label="Choose or upload it now" checked={!sendLater} onChange={() => { if (sendLater) dispatch({ type: 'value_cleared', stepId: s.id }); }} />
          <Radio name={`${name}-route`} label="Send it later" hint="Production starts after your approval." checked={sendLater} onChange={() => choose(s.id, LATER)} />
        </RadioGroup>
        {!sendLater && (
          <MediaTileGroup legend="Choose a logo">
            {files.map((f) => {
              const selected = value === f.id;
              const status = !selected ? 'none' : running ? 'checking' : warning ? 'warning' : unknown ? 'unknown' : 'approved';
              const text = !selected ? undefined : running ? 'Checking file…' : warning ? warning.message : unknown ? 'Checked by hand' : 'Ready to print';
              return <MediaTile key={f.id} name={name} value={f.id} checked={selected} onChange={() => choose(s.id, f.id)} title={f.name} meta={f.meta} preview={f.src ? <img src={f.src} alt="" /> : undefined} status={status} statusText={text} />;
            })}
            <MediaTileUpload hint="PNG, SVG or PDF" onFiles={(list) => { const added = list.map((x) => ({ id: x.name, name: x.name, meta: `${Math.max(1, Math.round(x.size / 1024))} KB`, quality: 'unknown' as const, qualityMessage: 'We cannot check this file automatically. Our designer always looks at it.', src: '' })); if (!added.length) return; setFiles((old) => [...old, ...added]); choose(s.id, added[0].id); }} />
          </MediaTileGroup>
        )}
        {!sendLater && warnings.length > 0 && (
          <Alert color="warning" role="status" title={warnings.length === 1 ? warnings[0].message : 'Check your file'}
            actions={<>
              {fix ? <Button size="sm" hierarchy="secondary" onClick={() => choose(fix.stepId, fix.value)}>{fix.label}</Button> : <Button size="sm" hierarchy="secondary" onClick={() => dispatch({ type: 'value_cleared', stepId: s.id })}>Choose another file</Button>}
              <Button size="sm" hierarchy="tertiary" onClick={() => warnings.forEach((c) => dispatch({ type: 'warning_accepted', checkId: c.id }))}>Continue anyway</Button>
            </>}>
            {warnings.length > 1 && <ul className="rb-template__configurator-list">{warnings.map((c) => <li key={c.id}>{c.message}</li>)}</ul>}
            You can fix this now, or continue. Our designer always checks your file before printing.
          </Alert>
        )}
        {!sendLater && !running && unknown && <Alert color="gray" role="status" title="Checked by hand">{unknown.message}</Alert>}
      </>
    );
  };

  const steps = product.steps;
  const open = state.open;
  const onOpenChange = (next: string[]) => {
    const opened = next.find((id) => !open.includes(id));
    if (opened) dispatch({ type: 'step_opened', stepId: opened });
    else open.filter((id) => !next.includes(id)).forEach((id) => dispatch({ type: 'step_closed', stepId: id }));
  };
  const price = state.price;
  const assumedText = price.assumed.length ? `Based on ${price.assumed.map((a) => label(stepById(a.stepId), a.value)?.toLowerCase()).join(', ')}.` : undefined;
  const unavailable = price.status === 'unavailable';
  const days = leadTime(product, pricingValues(product, state).values);
  const primary = unavailable ? 'Request a quote' : primaryLabel;

  return (
    <div className={images ? "rb-template__configurator" : "rb-template__configurator rb-template__configurator--no-gallery"}>
      {images && <div className="rb-template__configurator-gallery"><ProductGallery images={images} label={product.name} /></div>}
      <div className="rb-template__configurator-main">
        <h1 className="rb-text-h3">{product.name}</h1>
        <p className="rb-template__configurator-intro">{product.intro}</p>
        <StepList aria-label={`Configure ${product.name}`} headingLevel={2} value={open} onValueChange={onOpenChange}>
          {steps.map((s, i) => {
            const st = stepStatus(product, state, s.id);
            const chosen = s.options?.find((o) => o.id === values[s.id]);
            const accepted = state.checks.filter((c) => c.stepId === s.id && c.acknowledged).map((c) => `Accepted: ${c.message}`).join(' ');
            const next = steps[i + 1];
            const goNext = () => {
              if (s.kind === 'quantity' && values[s.id] === undefined) choose(s.id, Number(s.assume ?? s.min ?? 1));
              dispatch(next ? { type: 'step_opened', stepId: next.id } : { type: 'step_closed', stepId: s.id });
            };
            return (
              <StepListItem key={s.id} id={s.id} title={s.title} status={st.status}
                summary={s.kind === 'text' ? undefined : label(s, values[s.id])}
                message={st.reason ?? (st.status === 'error' ? 'Choose an option to continue.' : accepted || undefined)}
                aside={chosen?.priceEffect && st.status !== 'review' ? `+ ${money(chosen.priceEffect)}` : undefined}
                footer={st.status === 'locked' ? undefined : <Button size="sm" hierarchy="secondary" onClick={goNext}>{next ? 'Next' : 'Done'}</Button>}>
                {content(s, st.status === 'locked')}
              </StepListItem>
            );
          })}
        </StepList>
      </div>
      <aside className="rb-template__configurator-summary" aria-label="Price and order">
        <PriceBreakdown status={price.status} detail={unavailable ? 'Request a quote. We calculate the price for you within one working day.' : assumedText}
          lines={price.lines} perPiece={price.perPiece} total={price.total} totalSecondary={price.totalInclVat}
          actions={<>
            <Button fullWidth loading={busy} onClick={() => act(unavailable ? 'quote' : 'primary')}>{primary}</Button>
            {!unavailable && <Button fullWidth hierarchy="secondary" disabled={busy} onClick={() => act('quote')}>Request a quote</Button>}
          </>} />
        {done && <Alert color="success" role="status" title="Done">Your configuration is saved with these choices.</Alert>}
        <p className="rb-template__configurator-note">Delivery in {days} working days <Badge size="sm">Expected</Badge></p>
        <p className="rb-template__configurator-note">Does your request not fit here? <Button hierarchy="link" size="sm">Ask a question</Button></p>
        {assistant}
      </aside>
      <ActionBar status={unavailable ? 'unavailable' : price.status === 'calculating' ? 'calculating' : missing ? 'incomplete' : 'ready'} amount={price.total}
        hint={missing && !unavailable ? `· choose ${stepById(missing).title.toLowerCase()} first` : undefined}
        actions={<Button loading={busy} onClick={() => act(unavailable ? 'quote' : 'primary')}>{primary}</Button>} />
    </div>
  );
}
