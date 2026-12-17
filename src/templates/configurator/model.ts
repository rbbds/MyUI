/**
 * State model for the Product configurator template. Template code: not part of the @rbbds/ui package (yet).
 *
 * One serializable object holds everything: the values per step, which steps are open, checks and their results,
 * suggestions, and the price. Change it only through `reduce` with an event. The same events are what you log to
 * measure use, and what an assistant sends to propose, set and validate a choice.
 *
 * No React and no fixed texts in here: labels come from the product data.
 */

export type StepKind = 'swatch' | 'radio' | 'tiles' | 'quantity' | 'file' | 'text';
export type StepValue = string | number;
export type Outcome = 'ok' | 'warning' | 'unknown';

export interface OptionDef {
  id: string;
  label: string;
  description?: string;
  /** CSS color, for kind "swatch". */
  color?: string;
  /** Change of the price per piece, shown before choosing. */
  priceEffect?: number;
  /** Extra delivery days, shown before choosing. */
  leadTimeDays?: number;
  recommended?: boolean;
  /** Not available at all, with the reason. */
  unavailable?: string;
  /** Only valid while these other steps have one of these values. With the reason shown when it is not. */
  requires?: { values: Record<string, StepValue[]>; reason: string };
}

export interface StepDef {
  /** Stable id: never derived from the position. */
  id: string;
  title: string;
  kind: StepKind;
  options?: OptionDef[];
  /** The step may stay empty. */
  optional?: boolean;
  /** The price depends on this step. Until it has a value, the price is indicative, based on `assume`. */
  priceRelevant?: boolean;
  /** The value the price is based on while nothing is chosen. */
  assume?: StepValue;
  /** For kind "quantity". */
  min?: number;
  step?: number;
  /** Cannot be opened until these steps have a value, with the reason. */
  dependsOn?: { steps: string[]; reason: string };
}

export interface ProductDef {
  id: string;
  name: string;
  steps: StepDef[];
}

export interface Check {
  id: string;
  stepId: string;
  /** Absent while the check runs. */
  outcome?: Outcome;
  message?: string;
  /** The user continued with a known warning, on purpose. */
  acknowledged?: boolean;
}

export interface Suggestion {
  id: string;
  stepId: string;
  value: StepValue;
  /** Why: "Your logo has 2 colours." */
  reason: string;
  state: 'proposed' | 'accepted' | 'dismissed';
}

export interface PriceLine { label: string; detail?: string; amount?: number; value?: string }
export interface PriceResult { available: boolean; perPiece?: number; total?: number; totalInclVat?: number; lines?: PriceLine[] }
export interface PriceState extends PriceResult {
  status: 'calculating' | 'indicative' | 'final' | 'unavailable';
  /** Steps the price had to assume a value for. Empty when final. */
  assumed: { stepId: string; value: StepValue }[];
}

export interface ConfiguratorState {
  productId: string;
  values: Record<string, StepValue>;
  open: string[];
  /** Steps whose value is no longer valid after another change, with the reason. The value is kept, not wiped. */
  review: Record<string, string>;
  /** Steps that cannot be changed, with the reason. */
  locked: Record<string, string>;
  /** Steps the user was sent to because they are missing, after a click on the action. */
  missing: string[];
  checks: Check[];
  suggestions: Suggestion[];
  price: PriceState;
  submitting: boolean;
}

/** Everything that can happen. These are also the events to log. */
export type ConfiguratorEvent =
  | { type: 'step_opened'; stepId: string }
  | { type: 'step_closed'; stepId: string }
  | { type: 'option_chosen'; stepId: string; value: StepValue; by?: 'user' | 'assistant' }
  | { type: 'value_cleared'; stepId: string }
  | { type: 'check_started'; checkId: string; stepId: string }
  | { type: 'check_finished'; checkId: string; outcome: Outcome; message?: string }
  | { type: 'warning_shown'; checkId: string }
  | { type: 'warning_accepted'; checkId: string }
  | { type: 'suggestion_proposed'; id: string; stepId: string; value: StepValue; reason: string }
  | { type: 'suggestion_accepted'; id: string }
  | { type: 'suggestion_dismissed'; id: string }
  | { type: 'price_requested' }
  /** `for`: the pricingKey the result was calculated for. A result for older choices is ignored. */
  | { type: 'price_received'; result: PriceResult; for?: string }
  | { type: 'action_clicked'; action: string }
  | { type: 'submit_started' }
  | { type: 'submit_finished'; ok: boolean };

export type DerivedStatus = 'todo' | 'current' | 'complete' | 'warning' | 'error' | 'review' | 'loading' | 'disabled' | 'locked';

const step = (product: ProductDef, id: string) => product.steps.find((s) => s.id === id);
const has = (state: ConfiguratorState, id: string) => state.values[id] !== undefined && state.values[id] !== '';

export function initialState(product: ProductDef, init: Partial<Pick<ConfiguratorState, 'values' | 'locked' | 'open'>> = {}): ConfiguratorState {
  const state: ConfiguratorState = {
    productId: product.id,
    values: { ...init.values },
    open: init.open ?? [],
    review: {},
    locked: { ...init.locked },
    missing: [],
    checks: [],
    suggestions: [],
    price: { status: 'calculating', available: true, assumed: [] },
    submitting: false,
  };
  state.review = invalidated(product, state);
  if (!init.open) { const first = product.steps.find((s) => !has(state, s.id) && !s.optional && !blockedBy(product, state, s)); state.open = first ? [first.id] : []; }
  return state;
}

/** Why an option cannot be chosen right now, or undefined when it can. */
export function optionBlocked(state: ConfiguratorState, option: OptionDef): string | undefined {
  if (option.unavailable) return option.unavailable;
  const req = option.requires;
  if (req) for (const [id, allowed] of Object.entries(req.values)) if (has(state, id) && !allowed.includes(state.values[id])) return req.reason;
  return undefined;
}

function blockedBy(product: ProductDef, state: ConfiguratorState, s: StepDef): string | undefined {
  return s.dependsOn && s.dependsOn.steps.some((id) => !has(state, id) || state.review[id]) ? s.dependsOn.reason : undefined;
}

/** Values that are no longer valid, with the reason. */
function invalidated(product: ProductDef, state: ConfiguratorState): Record<string, string> {
  const out: Record<string, string> = {};
  for (const s of product.steps) {
    if (!has(state, s.id) || !s.options) continue;
    const option = s.options.find((o) => o.id === state.values[s.id]);
    const reason = option ? optionBlocked(state, option) : undefined;
    if (reason) out[s.id] = reason;
  }
  return out;
}

/** Is a value valid for this step right now? Returns the reason when it is not. */
export function validate(product: ProductDef, state: ConfiguratorState, stepId: string, value: StepValue): string | undefined {
  const s = step(product, stepId);
  if (!s) return 'unknown-step';
  if (state.locked[stepId]) return state.locked[stepId];
  const blocked = blockedBy(product, state, s);
  if (blocked) return blocked;
  if (s.kind === 'quantity') {
    const n = Number(value);
    if (!Number.isFinite(n) || n < (s.min ?? 1) || (s.step && n % s.step !== 0)) return 'invalid-quantity';
    return undefined;
  }
  if (s.options) {
    const option = s.options.find((o) => o.id === value);
    if (!option) return 'unknown-option';
    return optionBlocked(state, option);
  }
  return undefined;
}

/** The first required step without a valid value, or undefined when everything is chosen. */
export function firstMissing(product: ProductDef, state: ConfiguratorState): string | undefined {
  return product.steps.find((s) => !s.optional && (!has(state, s.id) || state.review[s.id]))?.id;
}

export function isComplete(product: ProductDef, state: ConfiguratorState): boolean {
  return firstMissing(product, state) === undefined && !state.checks.some((c) => c.outcome === undefined);
}

/** Values to price with: what is chosen, and the assumed value where nothing valid is chosen yet. */
export function pricingValues(product: ProductDef, state: ConfiguratorState): { values: Record<string, StepValue>; assumed: PriceState['assumed'] } {
  const values: Record<string, StepValue> = {};
  const assumed: PriceState['assumed'] = [];
  for (const s of product.steps) {
    if (has(state, s.id) && !state.review[s.id]) values[s.id] = state.values[s.id];
    else if (s.priceRelevant && s.assume !== undefined) { values[s.id] = s.assume; assumed.push({ stepId: s.id, value: s.assume }); }
  }
  return { values, assumed };
}

/** Identifies the choices a price belongs to. Send it with the price request and give it back in price_received. */
export function pricingKey(product: ProductDef, state: ConfiguratorState): string {
  return JSON.stringify(pricingValues(product, state).values);
}

/** The status to show on a step. */
export function stepStatus(product: ProductDef, state: ConfiguratorState, stepId: string): { status: DerivedStatus; reason?: string } {
  const s = step(product, stepId);
  if (!s) return { status: 'todo' };
  if (state.locked[stepId]) return { status: 'locked', reason: state.locked[stepId] };
  const blocked = blockedBy(product, state, s);
  if (blocked) return { status: 'disabled', reason: blocked };
  if (state.review[stepId]) return { status: 'review', reason: state.review[stepId] };
  const checks = state.checks.filter((c) => c.stepId === stepId);
  if (checks.some((c) => c.outcome === undefined)) return { status: 'loading' };
  const warning = checks.find((c) => c.outcome === 'warning' && !c.acknowledged);
  if (warning) return { status: 'warning', reason: warning.message };
  if (has(state, stepId)) return { status: 'complete' };
  if (state.missing.includes(stepId)) return { status: 'error' };
  return { status: state.open.includes(stepId) ? 'current' : 'todo' };
}

/** The one place the state changes. Returns the same object when the event changes nothing. */
export function reduce(product: ProductDef, state: ConfiguratorState, event: ConfiguratorEvent): ConfiguratorState {
  switch (event.type) {
    case 'step_opened': {
      const s = step(product, event.stepId);
      if (!s || blockedBy(product, state, s) || state.open.includes(event.stepId)) return state;
      return { ...state, open: [event.stepId] };
    }
    case 'step_closed':
      return state.open.includes(event.stepId) ? { ...state, open: state.open.filter((id) => id !== event.stepId) } : state;
    case 'option_chosen': {
      if (validate(product, state, event.stepId, event.value) !== undefined) return state;
      if (state.values[event.stepId] === event.value && !state.review[event.stepId]) return state;
      const next: ConfiguratorState = { ...state, values: { ...state.values, [event.stepId]: event.value }, missing: state.missing.filter((id) => id !== event.stepId) };
      // A new value makes the results of earlier checks on this step out of date.
      next.checks = state.checks.filter((c) => c.stepId !== event.stepId);
      next.review = invalidated(product, next);
      next.price = { ...state.price, status: 'calculating' };
      return next;
    }
    case 'value_cleared': {
      if (state.locked[event.stepId] || !has(state, event.stepId)) return state;
      const values = { ...state.values }; delete values[event.stepId];
      const next = { ...state, values, checks: state.checks.filter((c) => c.stepId !== event.stepId) };
      return { ...next, review: invalidated(product, next), price: { ...state.price, status: 'calculating' } };
    }
    case 'check_started':
      return { ...state, checks: [...state.checks.filter((c) => c.id !== event.checkId), { id: event.checkId, stepId: event.stepId }] };
    case 'check_finished':
      return state.checks.some((c) => c.id === event.checkId) ? { ...state, checks: state.checks.map((c) => (c.id === event.checkId ? { ...c, outcome: event.outcome, message: event.message } : c)) } : state;
    case 'warning_accepted':
      return state.checks.some((c) => c.id === event.checkId && c.outcome === 'warning' && !c.acknowledged) ? { ...state, checks: state.checks.map((c) => (c.id === event.checkId ? { ...c, acknowledged: true } : c)) } : state;
    case 'suggestion_proposed':
      // A suggestion is never applied by itself, and only shown when it would be a valid choice.
      if (validate(product, state, event.stepId, event.value) !== undefined || state.values[event.stepId] === event.value) return state;
      return { ...state, suggestions: [...state.suggestions.filter((x) => x.id !== event.id), { id: event.id, stepId: event.stepId, value: event.value, reason: event.reason, state: 'proposed' }] };
    case 'suggestion_accepted': {
      const sug = state.suggestions.find((x) => x.id === event.id && x.state === 'proposed');
      if (!sug) return state;
      const chosen = reduce(product, state, { type: 'option_chosen', stepId: sug.stepId, value: sug.value, by: 'assistant' });
      return { ...chosen, suggestions: chosen.suggestions.map((x) => (x.id === event.id ? { ...x, state: 'accepted' } : x)) };
    }
    case 'suggestion_dismissed':
      return state.suggestions.some((x) => x.id === event.id && x.state === 'proposed') ? { ...state, suggestions: state.suggestions.map((x) => (x.id === event.id ? { ...x, state: 'dismissed' } : x)) } : state;
    case 'price_requested':
      return state.price.status === 'calculating' ? state : { ...state, price: { ...state.price, status: 'calculating' } };
    case 'price_received': {
      if (event.for !== undefined && event.for !== pricingKey(product, state)) return state;
      const { assumed } = pricingValues(product, state);
      if (!event.result.available) return { ...state, price: { status: 'unavailable', available: false, assumed: [] } };
      return { ...state, price: { ...event.result, status: assumed.length || firstMissingPriceStep(product, state) ? 'indicative' : 'final', assumed } };
    }
    case 'action_clicked': {
      const missing = firstMissing(product, state);
      if (!missing) return state;
      return { ...state, open: [missing], missing: state.missing.includes(missing) ? state.missing : [...state.missing, missing] };
    }
    case 'submit_started':
      return isComplete(product, state) && !state.submitting ? { ...state, submitting: true } : state;
    case 'submit_finished':
      return state.submitting ? { ...state, submitting: false } : state;
    case 'warning_shown':
      return state;
  }
}

function firstMissingPriceStep(product: ProductDef, state: ConfiguratorState) {
  return product.steps.some((s) => s.priceRelevant && (!has(state, s.id) || state.review[s.id]));
}

/**
 * The choices as a query string, to share a configuration or restore it after a reload. Only step values:
 * no files, no check results and no personal data. Steps of kind "file" and "text" are left out.
 */
export function serialize(product: ProductDef, state: ConfiguratorState): string {
  const params = new URLSearchParams();
  for (const s of product.steps) if (has(state, s.id) && s.kind !== 'file' && s.kind !== 'text') params.set(s.id, String(state.values[s.id]));
  return params.toString();
}

/** Values from a query string. Unknown steps and values that are not valid are dropped, in step order. */
export function parse(product: ProductDef, query: string): Record<string, StepValue> {
  const params = new URLSearchParams(query);
  let state = initialState(product, { open: [] });
  for (const s of product.steps) {
    const raw = params.get(s.id);
    if (raw === null || s.kind === 'file' || s.kind === 'text') continue;
    const value: StepValue = s.kind === 'quantity' ? Number(raw) : raw;
    state = reduce(product, state, { type: 'option_chosen', stepId: s.id, value });
  }
  return state.values;
}
