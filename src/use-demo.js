import { useCallback, useEffect, useRef, useState } from 'react';
import { products } from '../shared/data.js';
import { request } from './api.js';

const freshJourney = { list: [], bag: [], active: [], trolley: [], done: null, balance: null };

/** All of the demo's state, and every action the app can take. */
export function useDemo() {
  const [customerId, setCustomerId] = useState('maya');
  const [switches, setSwitches] = useState({ xray: false, handoff: true, consent: true, recommendations: true });
  const [screen, setScreen] = useState({ name: 'home' });
  const [data, setData] = useState(null);
  const [journey, setJourney] = useState(freshJourney);
  const [log, setLog] = useState([]);
  const [pulse, setPulse] = useState(null);
  const [run, setRun] = useState(0);
  const counter = useRef(0);

  const record = useCallback((entry) => {
    const id = ++counter.current;
    setLog((l) => [{ ...entry, id }, ...l].slice(0, 30));
    setPulse({ id, trace: entry.trace || entry.body?.trace || [], failed: entry.body?.failed || [], kind: entry.kind });
  }, []);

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

  const goTo = useCallback((name, params = {}) => setScreen({ name, ...params }), []);

  const restart = useCallback((id) => {
    if (id) setCustomerId(id);
    setData(null);
    setJourney(freshJourney);
    setLog([]);
    setScreen({ name: 'home' });
    setRun((n) => n + 1);
  }, []);

  const flip = useCallback((key) => {
    setSwitches((s) => ({ ...s, [key]: !s[key] }));
    if (key === 'consent' || key === 'recommendations') setScreen((s) => (s.name === 'plan' ? s : { name: 'home' }));
  }, []);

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
    customerId, switches, screen, data, journey, log, pulse,
    record, call, goTo, restart, flip, toggleList, addToBag, activate, scan, finish,
  };
}

export const money = (n) => `£${n.toFixed(2)}`;
