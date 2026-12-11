import { useCallback, useEffect, useRef, useState } from 'react';
import { products } from '../shared/data.js';
import { request } from './api.js';
import { APP_SCREENS, STEPS, stepFor } from './steps.js';

export const DEFAULT_SWITCHES = { xray: false, sharedSignIn: true, consent: true, recommendations: true };
const freshJourney = { list: [], bag: [], active: [], trolley: [], done: null, balance: null };
// Act 1: the four separate apps, each with its own state.
const freshToday = { open: null, signedIn: [], list: [], active: [], pains: [] };
const OPENING_PAIN = { food: 'picks', style: 'perk', scan: 'list' };
// The address keeps the current step, such as #plan, so a reload or a shared link opens it.
const stepInAddress = () => {
  const id = location.hash.slice(1);
  return STEPS.some((s) => s.id === id) ? id : null;
};
const withPain = (t, pain) => (pain && !t.pains.includes(pain) ? { ...t, pains: [...t.pains, pain] } : t);

/** All of the demo's state, and every action the app can take. */
// syncAddress is off while presenting, when the address holds the presentation's place instead.
export function useDemo({ syncAddress = true } = {}) {
  const [customerId, setCustomerId] = useState('maya');
  const [switches, setSwitches] = useState(DEFAULT_SWITCHES);
  const [screen, setScreen] = useState(() => ({ name: stepInAddress() || 'today' }));
  const [data, setData] = useState(null);
  const [journey, setJourney] = useState(freshJourney);
  const [today, setToday] = useState(freshToday);
  const [log, setLog] = useState([]);
  const [pulse, setPulse] = useState(null);
  const [run, setRun] = useState(0);
  const counter = useRef(0);

  const record = useCallback((entry) => {
    const id = ++counter.current;
    setLog((l) => [{ ...entry, id }, ...l].slice(0, 30));
    setPulse({ id, trace: entry.trace || entry.body?.trace || [], failed: entry.body?.failed || [], kind: entry.kind });
  }, []);

  /** Lights up the map without adding to the request list. Used by the four separate apps. */
  const ping = useCallback((trace) => setPulse({ id: ++counter.current, trace, failed: [], kind: 'today' }), []);

  const call = useCallback(async (name, method, input) => {
    const entry = await request(name, method, input);
    record(entry);
    return entry;
  }, [record]);

  // Load the home screen whenever the customer, or a switch that changes it, changes.
  const { consent, recommendations } = switches;
  useEffect(() => {
    let stale = false;
    request('home', 'GET', { customerId, consent, recommendations }).then((entry) => {
      if (stale) return;
      record(entry);
      setData(entry.body);
      setJourney((j) => (j.balance === null ? { ...j, balance: entry.body.customer.balance } : j));
    });
    return () => { stale = true; };
  }, [customerId, consent, recommendations, run, record]);

  useEffect(() => { if (syncAddress) history.replaceState(null, '', `#${screen.name}`); }, [screen.name, syncAddress]);
  useEffect(() => {
    const onHash = () => {
      const name = stepInAddress();
      if (name) setScreen((s) => (s.name === name ? s : { name }));
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const goTo = useCallback((name, params = {}) => setScreen({ name, ...params }), []);
  const leaveApp = (s) => (APP_SCREENS.has(s.name) ? { name: 'home' } : { name: s.name });

  const restart = useCallback((id) => {
    if (id) setCustomerId(id);
    setData(null);
    setJourney(freshJourney);
    setToday(freshToday);
    setLog([]);
    setScreen(leaveApp);
    setRun((n) => n + 1);
  }, []);

  const flip = useCallback((key) => {
    setSwitches((s) => ({ ...s, [key]: !s[key] }));
    if (key === 'consent' || key === 'recommendations') setScreen((s) => (s.name === 'plan' || !APP_SCREENS.has(s.name) ? s : { name: 'home' }));
  }, []);

  // Act 1: four separate apps.
  const openApp = (id) => {
    // Scan also shows that a perk activated in Perks can't be seen there,
    // and a second app asking for the same login shows the sign-in problem.
    setToday((t) => {
      const again = t.signedIn.length && !t.signedIn.includes(id) ? 'signin' : null;
      return withPain(withPain(withPain({ ...t, open: id }, OPENING_PAIN[id]), id === 'scan' && t.active.length ? 'perk' : null), again);
    });
    ping([id]);
  };
  const closeApp = () => setToday((t) => ({ ...t, open: null }));
  const signIn = (id) => {
    setToday((t) => withPain({ ...t, signedIn: [...new Set([...t.signedIn, id])] }, t.signedIn.length > 0 ? 'signin' : null));
    ping(['identity', id]);
  };
  const todayList = (id) => {
    setToday((t) => ({ ...t, list: t.list.includes(id) ? t.list.filter((x) => x !== id) : [...t.list, id] }));
    ping(['food']);
  };
  const todayActivate = (offerId) => {
    setToday((t) => ({ ...t, active: [...new Set([...t.active, offerId])] }));
    ping(['perks']);
  };

  // Act 3: one app.
  const toggleList = (id) => setJourney((j) => ({
    ...j, list: j.list.includes(id) ? j.list.filter((x) => x !== id) : [...j.list, id],
  }));
  const addToBag = useCallback((id) => setJourney((j) => ({ ...j, bag: [...j.bag.filter((x) => x !== id), id] })), []);

  const activate = async (offerId) => {
    const { status } = await call('offer', 'POST', { customerId, offerId });
    if (status === 200) setJourney((j) => ({ ...j, active: [...new Set([...j.active, offerId])] }));
  };
  const scan = async (id) => {
    const { status, body } = await call('scan', 'POST', { customerId, barcode: products[id].barcode, activeOffers: journey.active });
    if (status === 200) setJourney((j) => ({ ...j, trolley: [...j.trolley, body] }));
  };
  const finish = async () => {
    const { status, body } = await call('finish', 'POST', {
      customerId, items: journey.trolley.map((t) => t.id), activeOffers: journey.active,
    });
    if (status === 200) setJourney((j) => ({ ...j, done: body, balance: body.balance }));
  };

  return {
    customerId, switches, screen, step: stepFor(screen.name), data, journey, today, log, pulse,
    record, call, goTo, restart, flip, toggleList, addToBag, activate, scan, finish,
    openApp, closeApp, signIn, todayList, todayActivate,
  };
}

export const money = (n) => `£${n.toFixed(2)}`;
/** How a perk is written on its ticket: 60p, £2 or £1.50. */
export const perkAmount = (n) => (n < 1 ? `${Math.round(n * 100)}p` : n % 1 ? money(n) : `£${n}`);
