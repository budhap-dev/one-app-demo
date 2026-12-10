import test from 'node:test';
import assert from 'node:assert/strict';
import { home, scan, finish, token } from '../shared/engine.js';

test('each customer gets their own plan', () => {
  const planFor = (customerId) => home({ customerId }).body.plan.id;
  assert.equal(planFor('maya'), 'sun');
  assert.equal(planFor('owen'), 'school');
  assert.equal(planFor('leila'), 'baby');
});
test('no consent means recommendations are never called', () => {
  const { plan, trace } = home({ customerId: 'maya', consent: 'false' }).body;
  assert.equal(plan.id, 'popular');
  assert.ok(!trace.includes('recs'));
});
test('a recommendation outage still returns a home screen', () => {
  const { status, body } = home({ customerId: 'maya', recommendations: 'false' });
  assert.equal(status, 200);
  assert.deepEqual(body.failed, ['recs']);
  assert.equal(body.products.length, 4);
});
test('an offer only pays out when it was activated', () => {
  assert.equal(scan({ barcode: '2000000000015' }).body.perk, 0);
  assert.equal(scan({ barcode: '2000000000015', activeOffers: ['o-suncream'] }).body.perk, 2);
  assert.equal(scan({ barcode: 'nope' }).status, 404);
});
test('the server works out the total and the new balance', () => {
  const { body } = finish({ customerId: 'maya', items: ['suncream', 'milk'], activeOffers: ['o-suncream'] });
  assert.deepEqual([body.total, body.earned, body.balance], [7.95, 2, 6.2]);
});
test('a token is only given for a known customer and service', () => {
  assert.equal(token({ customerId: 'maya', service: 'style' }).body.savedSize, '7-8');
  assert.equal(token({ customerId: 'maya', service: 'nope' }).status, 404);
  assert.equal(token({ customerId: 'nobody' }).status, 404);
});
