// The mock backend. The /api functions run this on the server. The browser also
// carries a copy, so the demo keeps working if the network drops mid-presentation.
import { customers, offers, plans, products, reasons } from './data.js';

const ok = (body) => ({ status: 200, body });
const fail = (status, message) => ({ status, body: { error: message, trace: [] } });
const isOff = (value) => value === false || value === 'false';
const pounds = (n) => Math.round(n * 100) / 100;
const SERVICES = ['food', 'style', 'perks', 'scan'];

/** Adds up each plan's points and returns the plans, best first. */
export function scorePlans(customer) {
  const totals = { sun: 0, school: 0, baby: 0 };
  for (const signal of customer.signals) totals[signal.plan] += signal.points;
  return Object.entries(totals)
    .map(([id, score]) => ({ id, title: plans[id].title, score }))
    .sort((a, b) => b.score - a.score);
}

/** GET /api/home: everything the home screen needs, in one response. */
export function home({ customerId, consent, recommendations }) {
  const customer = customers[customerId];
  if (!customer) return fail(404, 'Customer not found');

  const mode = isOff(consent) ? 'no-consent' : isOff(recommendations) ? 'unavailable' : 'personal';
  const scores = mode === 'personal' ? scorePlans(customer) : [];
  const plan = plans[mode === 'personal' ? scores[0].id : 'popular'];

  return ok({
    customer: { id: customer.id, firstName: customer.firstName, balance: customer.balance },
    plan: { id: plan.id, title: plan.title },
    products: plan.products.map((id) => ({
      ...products[id],
      reason: mode === 'personal' ? reasons[id] : 'Popular this week',
    })),
    offers: Object.values(offers).filter((o) => o.plan === plan.id || o.plan === 'popular'),
    why: {
      mode,
      scores,
      signals: mode === 'personal' ? customer.signals.filter((s) => s.plan === plan.id) : [],
    },
    trace: ['identity', ...(mode === 'no-consent' ? [] : ['recs']), 'food', 'style', 'perks'],
    failed: mode === 'unavailable' ? ['recs'] : [],
  });
}

/** POST /api/token: the shell asks for a token that only one service accepts. */
export function token({ customerId, service = 'style' }) {
  const customer = customers[customerId];
  if (!customer) return fail(404, 'Customer not found');
  if (!SERVICES.includes(service)) return fail(404, 'Service not found');
  return ok({
    token: `demo-${service}-${Math.random().toString(36).slice(2, 10)}`,
    service,
    expiresInSeconds: 300,
    firstName: customer.firstName,
    savedSize: customer.size,
    trace: ['identity'],
  });
}

/** POST /api/offer: activates a perk. */
export function offer({ customerId, offerId }) {
  if (!customers[customerId] || !offers[offerId]) return fail(404, 'Offer not found');
  return ok({ offerId, active: true, trace: ['identity', 'perks'] });
}

/** POST /api/scan: price and perk for one barcode. */
export function scan({ barcode, activeOffers = [] }) {
  const product = Object.values(products).find((p) => p.barcode === barcode);
  if (!product) return fail(404, 'Barcode not found');
  const match = Object.values(offers).find((o) => o.product === product.id && activeOffers.includes(o.id));
  return ok({
    id: product.id, name: product.name, price: product.price, perk: match ? match.back : 0,
    trace: ['food', 'till', 'perks'],
  });
}

/** POST /api/finish: works the total out again on the server, so the app can't set prices. */
export function finish({ customerId, items = [], activeOffers = [] }) {
  const customer = customers[customerId];
  if (!customer) return fail(404, 'Customer not found');
  const bought = items.map((id) => products[id]).filter(Boolean);
  const earned = Object.values(offers)
    .filter((o) => activeOffers.includes(o.id) && items.includes(o.product))
    .reduce((sum, o) => sum + o.back, 0);
  return ok({
    total: pounds(bought.reduce((sum, p) => sum + p.price, 0)),
    earned: pounds(earned),
    balance: pounds(customer.balance + earned),
    trace: ['identity', 'till', 'perks'],
  });
}

export const endpoints = { home, token, offer, scan, finish };
