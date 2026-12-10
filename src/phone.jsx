import { useEffect, useRef, useState } from 'react';
import { products, offers } from '../shared/data.js';
import { productSvg, planSvg } from '../shared/art.js';
import { money } from './use-demo.js';

const Art = ({ svg, className }) => <div className={className} dangerouslySetInnerHTML={{ __html: svg }} />;

/** Marks where a part of the screen comes from. X-ray view colours these. */
const From = ({ layer, label, className = '', children }) => (
  <div className={`from ${className}`} data-layer={layer} data-label={label}>{children}</div>
);

const TABS = [
  { id: 'home', label: 'Home', icon: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z' },
  { id: 'style', label: 'Style', icon: 'M12 7a2.5 2.5 0 1 1 2.5-2.5M12 7v3l9 6.5V19H3v-2.5L12 10' },
  { id: 'perks', label: 'Perks', icon: 'M3 8h18v4a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM12 8v11' },
  { id: 'scan', label: 'Scan', icon: 'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M8 9v6M12 9v6M16 9v6' },
];

export function Phone({ demo }) {
  const { screen, data, goTo, switches } = demo;
  const body = useRef(null);
  useEffect(() => { body.current?.scrollTo(0, 0); }, [screen.name, screen.product]);

  const current = { home: Home, plan: Plan, style: Style, perks: Perks, scan: Scan }[screen.name];
  const Screen = current;
  const tab = screen.name === 'plan' ? 'home' : screen.name;

  return (
    <div className={`phone ${switches.xray ? 'xray' : ''}`} aria-label="Phone app">
      <div className="phone-body" ref={body}>
        {data ? <Screen demo={demo} key={screen.name} /> : <p className="loading">Loading…</p>}
      </div>
      <nav className="tabs" aria-label="App">
        {TABS.map((t) => (
          <button key={t.id} aria-current={tab === t.id ? 'page' : undefined} onClick={() => goTo(t.id)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={t.icon} /></svg>{t.label}
          </button>
        ))}
      </nav>
    </div>
  );
}

function Ticket({ offer, demo }) {
  const on = demo.journey.active.includes(offer.id);
  return (
    <article className={`ticket ${on ? 'on' : ''}`}>
      <strong className="ticket-price">{offer.back < 1 ? `${Math.round(offer.back * 100)}p` : offer.back % 1 ? money(offer.back) : `£${offer.back}`}</strong>
      <span className="ticket-text">{offer.title}</span>
      <button onClick={() => demo.activate(offer.id)} disabled={on}>{on ? 'Activated' : 'Activate'}</button>
    </article>
  );
}

function Home({ demo }) {
  const { data, journey, goTo } = demo;
  const tailored = data.why.mode === 'personal';
  const openProduct = (p) => (p.store === 'style' ? goTo('style', { product: p.id }) : goTo('plan'));
  return (
    <>
      <From layer="app" label="React Native screen" className="top">
        <span className="wordmark">Pellow</span>
        <button className="balance" onClick={() => goTo('perks')}>{money(journey.balance ?? 0)} perks</button>
        <h1>Hello {data.customer.firstName}</h1>
      </From>
      <From layer={tailored ? 'recs' : 'service'} label={tailored ? 'Recommendations' : 'Popular picks, not tailored'}>
        <button className="hero" onClick={() => goTo('plan')}>
          <Art className="hero-art" svg={planSvg(data.plan.id)} />
          <span className="hero-text"><strong>{data.plan.title}</strong><span>See all {data.products.length} picks</span></span>
        </button>
      </From>
      <From layer={tailored ? 'recs' : 'service'} label="Food and Style, in one list" className="section">
        <h2>{tailored ? 'Picked for you' : 'Popular with everyone'}</h2>
        <div className="shelf">
          {data.products.map((p) => (
            <button className="product" key={p.id} onClick={() => openProduct(p)}>
              <Art className="tile" svg={productSvg(p.id)} />
              <span className="name">{p.name}</span>
              <span className="meta"><b>{money(p.price)}</b>{p.store === 'food' ? 'Food' : 'Style'}</span>
            </button>
          ))}
        </div>
      </From>
      <From layer="service" label="Perks service" className="section">
        <h2>Your perks</h2>
        <Ticket offer={data.offers[0]} demo={demo} />
      </From>
    </>
  );
}

function Plan({ demo }) {
  const { data, journey, goTo, toggleList } = demo;
  return (
    <>
      <From layer="app" label="React Native screen" className="plan-top">
        <Art className="plan-art" svg={planSvg(data.plan.id)} />
        <button className="back" onClick={() => goTo('home')}>Back</button>
        <h1>{data.plan.title}</h1>
      </From>
      <ul className="picks">
        {data.products.map((p) => {
          const listed = journey.list.includes(p.id);
          const bagged = journey.bag.includes(p.id);
          return (
            <li key={p.id}>
              <From layer={p.store === 'food' ? 'service' : 'web'} label={p.store === 'food' ? 'Food service' : 'Opens the Style website'} className="pick">
                <Art className="tile" svg={productSvg(p.id)} />
                <div>
                  <span className="name">{p.name}</span>
                  <span className="reason">{p.reason}</span>
                  <span className="pick-foot">
                    <b>{money(p.price)}</b>
                    {p.store === 'food'
                      ? <button className={listed ? 'small picked' : 'small'} aria-pressed={listed} onClick={() => toggleList(p.id)}>{listed ? 'On your list' : 'Add to list'}</button>
                      : <button className={bagged ? 'small picked' : 'small'} onClick={() => goTo('style', { product: p.id })}>{bagged ? 'In your bag' : 'View in Style'}</button>}
                  </span>
                </div>
              </From>
            </li>
          );
        })}
      </ul>
      {journey.list.length > 0 && (
        <div className="sticky"><button className="main" onClick={() => goTo('scan')}>Take my list to the store</button></div>
      )}
    </>
  );
}

function Style({ demo }) {
  const { customerId, data, screen, switches, journey, goTo, record, call, addToBag } = demo;
  const frame = useRef(null);
  const productId = screen.product || data.products.find((p) => p.store === 'style').id;
  const perk = journey.active.find((id) => offers[id].product === productId) || null;
  const visit = `${customerId}-${productId}-${switches.handoff}`;

  useEffect(() => {
    let open = true;
    const toPage = (message) => {
      frame.current?.contentWindow?.postMessage(message, location.origin);
      record({ kind: 'message', from: 'App', to: 'web page', body: message, trace: ['bridge'] });
    };
    const onMessage = async (event) => {
      if (event.origin !== location.origin || event.source !== frame.current?.contentWindow) return;
      const message = event.data;
      record({ kind: 'message', from: 'Web page', to: 'app', body: message, trace: ['bridge', 'site'] });
      if (message.type === 'ready') {
        if (!switches.handoff) return toPage({ type: 'no-session' });
        const { body } = await call('session', 'POST', { customerId });
        if (open) toPage({ type: 'session', ticket: body.ticket, firstName: body.firstName, savedSize: body.savedSize, perk });
      }
      if (message.type === 'added-to-bag' && products[message.product]) addToBag(message.product);
    };
    window.addEventListener('message', onMessage);
    return () => { open = false; window.removeEventListener('message', onMessage); };
  }, [visit, perk, record, call, addToBag]);

  return (
    <div className="style-screen">
      <From layer="app" label="React Native screen" className="web-bar">
        <button onClick={() => goTo('plan')}>Close</button>
        <strong>Style</strong>
        <span>{journey.bag.length ? `Bag: ${journey.bag.length}` : 'Bag'}</span>
      </From>
      <From layer="web" label="Style website" className="web-frame">
        <iframe ref={frame} key={visit} title="Style website" src={`/store/index.html?p=${productId}`} />
      </From>
    </div>
  );
}

function Perks({ demo }) {
  const { data, journey } = demo;
  return (
    <>
      <From layer="app" label="React Native screen" className="perks-top">
        <h1>Perks</h1>
        <p className="big-balance">{money(journey.balance ?? 0)}</p>
        <p>to spend on your next shop</p>
      </From>
      <From layer="service" label="Perks service" className="section">
        <h2>Ready to activate</h2>
        {data.offers.map((o) => <Ticket key={o.id} offer={o} demo={demo} />)}
        <p className="hint">Activate before you shop. Money back lands here when you finish.</p>
      </From>
    </>
  );
}

function Scan({ demo }) {
  const { data, journey, scan, finish, goTo } = demo;
  const [busy, setBusy] = useState(null);
  const shelf = [...new Set([...data.products.filter((p) => p.store === 'food').map((p) => p.id), 'milk', 'bananas'])];
  const { trolley, done, list } = journey;
  const total = trolley.reduce((sum, t) => sum + t.price, 0);

  if (done) {
    return (
      <From layer="app" label="React Native screen" className="done">
        <h1>All done</h1>
        <dl>
          <div><dt>You paid</dt><dd>{money(done.total)}</dd></div>
          <div><dt>Perks earned</dt><dd>{money(done.earned)}</dd></div>
          <div className="now"><dt>Perks balance</dt><dd>{money(done.balance)}</dd></div>
        </dl>
        <p>Nothing was charged. This is a demo.</p>
        <button className="main" onClick={() => goTo('perks')}>See my perks</button>
      </From>
    );
  }

  const tap = async (id) => {
    if (busy) return;
    setBusy(id);
    await new Promise((r) => setTimeout(r, 650));
    await scan(id);
    setBusy(null);
  };
  const last = trolley[trolley.length - 1];

  return (
    <>
      <From layer="app" label="Phone camera" className={`finder ${busy ? 'busy' : ''}`}>
        {busy ? <Art className="finder-art" svg={productSvg(busy)} /> : last ? <Art className="finder-art" svg={productSvg(last.id)} /> : null}
        <span className="beam" />
        <p aria-live="polite">{busy ? 'Scanning…' : last ? `${last.name}, ${money(last.price)}` : 'Tap an item below to scan it'}</p>
      </From>
      <div className="aisle" aria-label="Items on the shelf">
        {shelf.map((id) => (
          <button key={id} onClick={() => tap(id)} disabled={!!busy} aria-label={`Scan ${products[id].name}`}>
            <Art svg={productSvg(id)} />
          </button>
        ))}
      </div>
      <From layer="service" label="Till prices and perks" className="section trolley">
        <h2>Your trolley</h2>
        {trolley.length === 0 && list.length === 0 && <p className="hint">Scanned items appear here with their price.</p>}
        <ul>
          {trolley.map((t, i) => (
            <li key={i}><span>{t.name}{t.perk > 0 && <em>{money(t.perk)} back in perks</em>}</span><b>{money(t.price)}</b></li>
          ))}
          {list.filter((id) => !trolley.some((t) => t.id === id)).map((id) => (
            <li key={id} className="todo"><span>{products[id].name}</span><i>On your list</i></li>
          ))}
        </ul>
      </From>
      {trolley.length > 0 && (
        <div className="sticky"><button className="main" onClick={finish}><span>Finish shopping</span><b>{money(total)}</b></button></div>
      )}
    </>
  );
}
