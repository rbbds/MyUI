import { test } from 'node:test';
import assert from 'node:assert/strict';
import { firstMissing, initialState, isComplete, optionBlocked, parse, pricingKey, pricingValues, reduce, serialize, stepStatus, validate, type ConfiguratorEvent, type ConfiguratorState, type ProductDef } from './model.ts';

const product: ProductDef = {
  id: 'bag',
  name: 'Bag',
  steps: [
    { id: 'colour', title: 'Colour', kind: 'swatch', options: [{ id: 'navy', label: 'Navy' }, { id: 'red', label: 'Red', unavailable: 'Sold out' }] },
    { id: 'print', title: 'Print', kind: 'radio', priceRelevant: true, assume: '1', options: [{ id: '1', label: '1 colour' }, { id: '2', label: '2 colours' }, { id: 'full', label: 'Full colour' }, { id: 'none', label: 'No print' }] },
    { id: 'sides', title: 'Sides', kind: 'tiles', priceRelevant: true, assume: 'single', options: [{ id: 'single', label: 'Single' }, { id: 'double', label: 'Double', requires: { values: { print: ['1', '2'] }, reason: 'Not with full colour' } }] },
    { id: 'quantity', title: 'Quantity', kind: 'quantity', priceRelevant: true, assume: 100, min: 50, step: 50 },
    { id: 'logo', title: 'Logo', kind: 'file', dependsOn: { steps: ['print'], reason: 'Choose the print first' } },
    { id: 'notes', title: 'Notes', kind: 'text', optional: true },
  ],
};
const run = (state: ConfiguratorState, ...events: ConfiguratorEvent[]) => events.reduce((s, e) => reduce(product, s, e), state);
const choose = (stepId: string, value: string | number): ConfiguratorEvent => ({ type: 'option_chosen', stepId, value });
const all = [choose('colour', 'navy'), choose('print', '2'), choose('sides', 'double'), choose('quantity', 100), choose('logo', 'logo.svg')];

test('starts with the first step open and an indicative basis for the price', () => {
  const s = initialState(product);
  assert.deepEqual(s.open, ['colour']);
  assert.deepEqual(pricingValues(product, s).assumed.map((a) => a.stepId), ['print', 'sides', 'quantity']);
  assert.equal(stepStatus(product, s, 'colour').status, 'current');
  assert.equal(stepStatus(product, s, 'print').status, 'todo');
});

test('a choice is stored, keeps the step open and asks for a new price', () => {
  const s = run(initialState(product), choose('colour', 'navy'));
  assert.equal(s.values.colour, 'navy');
  assert.deepEqual(s.open, ['colour']);
  assert.equal(s.price.status, 'calculating');
  assert.equal(stepStatus(product, s, 'colour').status, 'complete');
});

test('an option that is not available, an unknown option and a wrong quantity are refused', () => {
  const s = initialState(product);
  assert.equal(run(s, choose('colour', 'red')), s);
  assert.equal(run(s, choose('colour', 'green')), s);
  assert.equal(validate(product, s, 'colour', 'red'), 'Sold out');
  assert.equal(validate(product, s, 'quantity', 30), 'invalid-quantity');
  assert.equal(validate(product, s, 'quantity', 75), 'invalid-quantity');
  assert.equal(validate(product, s, 'quantity', 150), undefined);
});

test('navigation is free: any step opens, one at a time, and choices stay', () => {
  const s = run(initialState(product), choose('colour', 'navy'), { type: 'step_opened', stepId: 'quantity' }, { type: 'step_opened', stepId: 'colour' });
  assert.deepEqual(s.open, ['colour']);
  assert.equal(s.values.colour, 'navy');
});

test('a step that depends on another is disabled with the reason until that one is chosen', () => {
  const s = initialState(product);
  assert.deepEqual(stepStatus(product, s, 'logo'), { status: 'disabled', reason: 'Choose the print first' });
  assert.equal(run(s, { type: 'step_opened', stepId: 'logo' }), s);
  assert.equal(stepStatus(product, run(s, choose('print', '1')), 'logo').status, 'todo');
});

test('a change that makes a later choice invalid sets it to review, with the reason, and keeps the value', () => {
  const s = run(initialState(product), choose('print', '2'), choose('sides', 'double'), choose('print', 'full'));
  assert.equal(s.values.sides, 'double');
  assert.deepEqual(stepStatus(product, s, 'sides'), { status: 'review', reason: 'Not with full colour' });
  assert.equal(firstMissing(product, s), 'colour');
  assert.equal(optionBlocked(s, product.steps[2].options![1]), 'Not with full colour');
  // The price does not use the invalid value: it assumes one again.
  assert.deepEqual(pricingValues(product, s).assumed.map((a) => a.stepId), ['sides', 'quantity']);
  // Choosing a valid value, or going back, clears the review.
  assert.equal(stepStatus(product, run(s, choose('sides', 'single')), 'sides').status, 'complete');
  assert.equal(stepStatus(product, run(s, choose('print', '1')), 'sides').status, 'complete');
});

test('the price is indicative while it assumes values, final when everything is chosen', () => {
  const partial = run(initialState(product), choose('print', '2'), { type: 'price_received', result: { available: true, total: 100 } });
  assert.equal(partial.price.status, 'indicative');
  assert.deepEqual(partial.price.assumed.map((a) => a.stepId), ['sides', 'quantity']);
  const done = run(initialState(product), ...all, { type: 'price_received', result: { available: true, total: 300 } });
  assert.equal(done.price.status, 'final');
  assert.deepEqual(done.price.assumed, []);
  const none = run(done, { type: 'price_received', result: { available: false } });
  assert.equal(none.price.status, 'unavailable');
  assert.equal(none.price.total, undefined);
});

test('a price for older choices is ignored', () => {
  const first = run(initialState(product), choose('print', '1'));
  const key = pricingKey(product, first);
  const second = run(first, choose('print', '2'));
  assert.equal(run(second, { type: 'price_received', result: { available: true, total: 1 }, for: key }), second);
  assert.equal(run(second, { type: 'price_received', result: { available: true, total: 2 }, for: pricingKey(product, second) }).price.total, 2);
});

test('a check runs, can end in a warning, and the user can continue on purpose', () => {
  let s = run(initialState(product), ...all, { type: 'check_started', checkId: 'colours', stepId: 'logo' });
  assert.equal(stepStatus(product, s, 'logo').status, 'loading');
  assert.equal(isComplete(product, s), false);
  s = run(s, { type: 'check_finished', checkId: 'colours', outcome: 'warning', message: '3 colours found' });
  assert.deepEqual(stepStatus(product, s, 'logo'), { status: 'warning', reason: '3 colours found' });
  // A warning guides, it does not block.
  assert.equal(isComplete(product, s), true);
  s = run(s, { type: 'warning_accepted', checkId: 'colours' });
  assert.equal(stepStatus(product, s, 'logo').status, 'complete');
  assert.equal(s.checks[0].acknowledged, true);
});

test('unknown is a full outcome and no alarm; a new file drops the old results', () => {
  let s = run(initialState(product), ...all, { type: 'check_started', checkId: 'quality', stepId: 'logo' }, { type: 'check_finished', checkId: 'quality', outcome: 'unknown', message: 'Checked by hand' });
  assert.equal(stepStatus(product, s, 'logo').status, 'complete');
  assert.equal(s.checks[0].outcome, 'unknown');
  s = run(s, choose('logo', 'other.svg'));
  assert.deepEqual(s.checks, []);
});

test('a suggestion is a proposal: nothing changes until it is accepted', () => {
  let s = run(initialState(product), choose('print', '1'), { type: 'suggestion_proposed', id: 's1', stepId: 'print', value: '2', reason: 'Your logo has 2 colours' });
  assert.equal(s.values.print, '1');
  assert.equal(s.suggestions[0].state, 'proposed');
  const dismissed = run(s, { type: 'suggestion_dismissed', id: 's1' });
  assert.equal(dismissed.values.print, '1');
  assert.equal(dismissed.suggestions[0].state, 'dismissed');
  s = run(s, { type: 'suggestion_accepted', id: 's1' });
  assert.equal(s.values.print, '2');
  assert.equal(s.suggestions[0].state, 'accepted');
  // Not proposed when it is the current value or not a valid choice.
  assert.equal(run(s, { type: 'suggestion_proposed', id: 's2', stepId: 'print', value: '2', reason: 'x' }), s);
  assert.equal(run(s, { type: 'suggestion_proposed', id: 's3', stepId: 'colour', value: 'red', reason: 'x' }), s);
});

test('the action explains what is missing: it opens that step and marks it', () => {
  const s = run(initialState(product), choose('colour', 'navy'), { type: 'action_clicked', action: 'add-to-cart' });
  assert.deepEqual(s.open, ['print']);
  assert.equal(stepStatus(product, s, 'print').status, 'error');
  assert.equal(stepStatus(product, run(s, choose('print', '1')), 'print').status, 'complete');
  const done = run(initialState(product), ...all);
  assert.equal(run(done, { type: 'action_clicked', action: 'add-to-cart' }), done);
});

test('submitting happens once, and only when complete', () => {
  const partial = initialState(product);
  assert.equal(run(partial, { type: 'submit_started' }), partial);
  const busy = run(initialState(product), ...all, { type: 'submit_started' });
  assert.equal(busy.submitting, true);
  assert.equal(run(busy, { type: 'submit_started' }), busy);
  assert.equal(run(busy, { type: 'submit_finished', ok: false }).submitting, false);
  assert.equal(run(busy, { type: 'submit_finished', ok: false }).values.colour, 'navy');
});

test('starts from an existing configuration, with locked steps that refuse changes', () => {
  const s = initialState(product, { values: { colour: 'navy', print: '2', sides: 'single', quantity: 250 }, locked: { print: 'Fixed after approval' } });
  assert.deepEqual(stepStatus(product, s, 'print'), { status: 'locked', reason: 'Fixed after approval' });
  assert.equal(run(s, choose('print', '1')), s);
  assert.equal(run(s, { type: 'value_cleared', stepId: 'print' }), s);
  assert.deepEqual(s.open, ['logo']);
  assert.equal(run(s, choose('quantity', 500)).values.quantity, 500);
});

test('starting values that do not fit together are marked for review, not dropped', () => {
  const s = initialState(product, { values: { print: 'full', sides: 'double' } });
  assert.equal(stepStatus(product, s, 'sides').status, 'review');
  assert.equal(s.values.sides, 'double');
});

test('the choices round-trip through a query string, without files and notes', () => {
  const s = run(initialState(product), ...all, choose('notes', 'Call me first'));
  const query = serialize(product, s);
  assert.equal(query, 'colour=navy&print=2&sides=double&quantity=100');
  assert.deepEqual(parse(product, query), { colour: 'navy', print: '2', sides: 'double', quantity: 100 });
  assert.deepEqual(parse(product, 'colour=red&print=full&sides=double&quantity=30&hack=1'), { print: 'full' });
});

test('the state is plain data', () => {
  const s = run(initialState(product), ...all, { type: 'check_started', checkId: 'c', stepId: 'logo' });
  assert.deepEqual(JSON.parse(JSON.stringify(s)), s);
});
