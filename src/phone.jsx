import { useCallback, useEffect, useRef, useState } from 'react';
import { products, offers } from '../shared/data.js';
import { productSvg, planSvg } from '../shared/art.js';
import { money, perkAmount } from './use-demo.js';
import { TodayPhone, MergePhone, TABS } from './story-phone.jsx';

const Art = ({ svg, className }) => <div className={className} dangerouslySetInnerHTML={{ __html: svg }} />;

/** Marks where a part of the screen comes from. X-ray view colours these. */
const From = ({ layer, label, className = '', children }) => (
  <div className={`from ${className}`} data-layer={layer} data-label={label}>{children}</div>
);


const SCREENS = { home: Home, plan: Plan, food: Food, style: Style, perks: Perks, scan: Scan };
// Food has no tab: its website opens from Home and the plan.
const TABBED = new Set(['style', 'perks', 'scan']);

export function Phone({ demo }) {
  const { screen, step, data, goTo, switches } = demo;
  const body = useRef(null);
  useEffect(() => { body.current?.scrollTo(0, 0); }, [screen.name, screen.product, demo.today.open]);

  if (step.act === 'today' || step.act === 'merge') {
    return (
      <div className="phone" aria-label="Phone">
        <div className="phone-body solo" ref={body}>
          {step.act === 'today' ? <TodayPhone demo={demo} /> : <MergePhone demo={demo} key={step.id} />}
        </div>
      </div>
    );
  }

  // Acts 3 and 4 show the one app. Act 4 keeps it on Home.
  const Screen = SCREENS[screen.name] || Home;
  const tab = TABBED.has(screen.name) ? screen.name : 'home';

  return (
    <div className={`phone one ${switches.xray ? 'xray' : ''}`} aria-label="Phone app">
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

function Ticket({ offer, demo, mark }) {
  const on = demo.journey.active.includes(offer.id);
  return (
    <article className={`ticket ${on ? 'on' : ''}`} data-mark={mark}>
      <strong className="ticket-price">{perkAmount(offer.back)}</strong>
      <span className="ticket-text">{offer.title}</span>
      <button onClick={() => demo.activate(offer.id)} disabled={on}>{on ? 'Activated' : 'Activate'}</button>
    </article>
  );
}

function Home({ demo }) {
  const { data, journey, goTo } = demo;
  const tailored = data.why.mode === 'personal';
  const openProduct = (p) => goTo(p.store, { product: p.id });
  return (
    <>
      <From layer="shell" label="Shell · new" className="top">
        <span className="wordmark">Pellow</span>
        <button className="balance" data-mark="balance" onClick={() => goTo('perks')}>{money(journey.balance ?? 0)} perks</button>
        <h1>Hello {data.customer.firstName}</h1>
      </From>
      <From layer={tailored ? 'recs' : 'shell'} label={tailored ? 'Recommendations' : 'Popular picks, not tailored'}>
        <button className="hero" data-mark="hero" onClick={() => goTo('plan')}>
          <Art className="hero-art" svg={planSvg(data.plan.id)} />
          <span className="hero-text"><strong>{data.plan.title}</strong><span>See all {data.products.length} picks</span></span>
        </button>
      </From>
      <From layer={tailored ? 'recs' : 'shell'} label="Food and Style, picked together" className="section">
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
      <From layer="perks" label="Perks · React Native package" className="section">
        <h2>Your perks</h2>
        <Ticket offer={data.offers[0]} demo={demo} />
      </From>
    </>
  );
}

function Plan({ demo }) {
  const { data, journey, goTo } = demo;
  return (
    <>
      <From layer="shell" label="Shell · new" className="plan-top">
        <Art className="plan-art" svg={planSvg(data.plan.id)} />
        <button className="back" onClick={() => goTo('home')}>Back</button>
        <h1>{data.plan.title}</h1>
      </From>
      <ul className="picks">
        {data.products.map((p, i) => {
          const listed = journey.list.includes(p.id);
          const bagged = journey.bag.includes(p.id);
          return (
            <li key={p.id}>
              <From layer={p.store} label={p.store === 'food' ? 'Opens the Food website, in the web view' : 'Opens the Style package'} className="pick">
                <Art className="tile" svg={productSvg(p.id)} />
                <div>
                  <span className="name">{p.name}</span>
                  <span className="reason" data-mark={i === 0 ? 'reason' : undefined}>{p.reason}</span>
                  <span className="pick-foot">
                    <b>{money(p.price)}</b>
                    {p.store === 'food'
                      ? <button className={listed ? 'small picked' : 'small'} data-mark={i === 0 ? 'view-food' : undefined} onClick={() => goTo('food', { product: p.id })}>{listed ? 'On your list' : 'View in Food'}</button>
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

/** Food's own website, in the shell's web view. The shell gives it the session; it tells the shell what goes on the list. */
function Food({ demo }) {
  const { customerId, data, screen, switches, journey, goTo, record, call, toggleList } = demo;
  const productId = screen.product || data.products.find((p) => p.store === 'food')?.id || 'suncream';
  const product = products[productId];
  const perk = journey.active.map((id) => offers[id]).find((o) => o.product === productId);
  const listed = journey.list.includes(productId);
  const [who, setWho] = useState(null);
  const visit = `${customerId}-${productId}-${switches.sharedSignIn}`;

  const tellShell = useCallback((body) => record({ kind: 'event', from: 'Food website', to: 'shell', body, trace: ['bus', 'webview'] }), [record]);

  useEffect(() => {
    let open = true;
    setWho(null);
    if (!switches.sharedSignIn) {
      setWho({ wall: true });
      return undefined;
    }
    tellShell({ type: 'session-needed', site: 'food.shop.example' });
    call('token', 'POST', { customerId, service: 'food' }).then(({ status, body }) => {
      if (open && status === 200) setWho(body);
    });
    return () => { open = false; };
  }, [visit]);

  const signInAgain = () => {
    tellShell({ type: 'signed-in-again' });
    setWho({ firstName: null });
  };
  const add = () => {
    if (listed) return;
    toggleList(productId);
    tellShell({ type: 'added-to-list', product: productId });
  };

  return (
    <div className="style-screen">
      <From layer="shell" label="Shell · web view" className="web-bar">
        <button onClick={() => goTo('plan')}>Close</button>
        <strong className="url" data-mark="food-url"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z" /></svg>food.shop.example</strong>
        <span className={journey.list.length ? 'bag full food' : 'bag'}>{journey.list.length ? `List: ${journey.list.length}` : 'List'}</span>
      </From>
      <From layer="food" label="Food · its website, in the shell’s web view" className="site food-site">
        {!who && <p className="loading">Getting the session from the shell…</p>}
        {who?.wall && (
          <section className="wall">
            <h1>Sign in to Food</h1>
            <p>You are signed in to the app, but the Food website still keeps its own login.</p>
            <div className="field" aria-hidden="true">Email address</div>
            <div className="field" aria-hidden="true">Password</div>
            <button className="main" onClick={signInAgain}>Sign in again</button>
          </section>
        )}
        {who && !who.wall && (
          <>
            <p className="who" data-mark="food-signed-in">{who.firstName ? `Signed in as ${who.firstName}, through the shell` : 'Signed in'}</p>
            <Art className="photo" svg={productSvg(productId)} />
            <section className="product-page">
              <h1>{product.name}</h1>
              <p>{product.detail}</p>
              <p className="price">{money(product.price)}</p>
              {perk && <p className="perk-tag">Your {money(perk.back)} perk is on</p>}
              <p className="site-note">Deliver it, or take it on your list into the store.</p>
              <button className="main" data-mark="food-add" onClick={add} disabled={listed}>{listed ? 'On your list' : 'Add to my list'}</button>
            </section>
          </>
        )}
      </From>
    </div>
  );
}

function Style({ demo }) {
  const { customerId, data, screen, switches, journey, goTo, record, call, addToBag } = demo;
  const productId = screen.product || data.products.find((p) => p.store === 'style')?.id || 'towel';
  const product = products[productId];
  const perk = journey.active.map((id) => offers[id]).find((o) => o.product === productId);
  const [who, setWho] = useState(null);
  const [size, setSize] = useState(null);
  const [added, setAdded] = useState(false);
  const visit = `${customerId}-${productId}-${switches.sharedSignIn}`;

  const tellShell = useCallback((body) => record({ kind: 'event', from: 'Style package', to: 'shell', body, trace: ['bus', 'modules'] }), [record]);

  useEffect(() => {
    let open = true;
    setWho(null);
    setAdded(false);
    setSize(product.sizes.length === 1 ? product.sizes[0] : null);
    if (!switches.sharedSignIn) {
      setWho({ wall: true });
      return undefined;
    }
    tellShell({ type: 'token-needed', service: 'style' });
    call('token', 'POST', { customerId, service: 'style' }).then(({ status, body }) => {
      if (!open || status !== 200) return;
      setWho(body);
      if (product.sizes.includes(body.savedSize)) setSize(body.savedSize);
    });
    return () => { open = false; };
  }, [visit]);

  const signInAgain = () => {
    tellShell({ type: 'signed-in-again' });
    setWho({ firstName: null });
  };
  const add = () => {
    if (!size) return;
    setAdded(true);
    addToBag(productId);
    tellShell({ type: 'added-to-bag', product: productId, size });
  };

  return (
    <div className="style-screen">
      <From layer="shell" label="Shell · new" className="web-bar">
        <button onClick={() => goTo('plan')}>Close</button>
        <strong>Style</strong>
        <span className={journey.bag.length ? 'bag full' : 'bag'}>{journey.bag.length ? `Bag: ${journey.bag.length}` : 'Bag'}</span>
      </From>
      <From layer="style" label="Style · React Native package, with its web view" className="site style-module">
        {!who && <p className="loading">Getting a token from the shell…</p>}
        {who?.wall && (
          <section className="wall">
            <h1>Sign in to Style</h1>
            <p>You are signed in to the app, but this package still keeps its own login.</p>
            <div className="field" aria-hidden="true">Email address</div>
            <div className="field" aria-hidden="true">Password</div>
            <button className="main" onClick={signInAgain}>Sign in again</button>
          </section>
        )}
        {who && !who.wall && (
          <>
            <p className="who" data-mark="signed-in">{who.firstName ? `Signed in as ${who.firstName}, through the shell` : 'Signed in'}</p>
            <Art className="photo" svg={productSvg(productId)} />
            <section className="product-page">
              <h1>{product.name}</h1>
              <p>{product.detail}</p>
              <p className="price">{money(product.price)}</p>
              {perk && <p className="perk-tag">Your {money(perk.back)} perk is on</p>}
              <fieldset>
                <legend>{who.savedSize && product.sizes.includes(who.savedSize) ? 'Size, set to the one you saved' : 'Size'}</legend>
                {product.sizes.map((s) => (
                  <button key={s} className="size" aria-pressed={s === size} onClick={() => { setSize(s); setAdded(false); }}>{s}</button>
                ))}
              </fieldset>
              <button className="main" onClick={add} disabled={added}>{added ? 'Added to bag' : size ? 'Add to bag' : 'Choose a size'}</button>
            </section>
          </>
        )}
      </From>
    </div>
  );
}

function Perks({ demo }) {
  const { data, journey } = demo;
  return (
    <>
      <From layer="perks" label="Perks · React Native package" className="perks-top">
        <h1>Perks</h1>
        <p className="big-balance">{money(journey.balance ?? 0)}</p>
        <p>to spend on your next shop</p>
      </From>
      <From layer="perks" label="Perks · loyalty service" className="section">
        <h2>Ready to activate</h2>
        {data.offers.map((o, i) => <Ticket key={o.id} offer={o} demo={demo} mark={i === 0 ? 'activate' : undefined} />)}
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
  // One line per product, in the order first scanned. A perk pays out once per offer, as the server works it out.
  const lines = trolley.reduce((all, t) => {
    const line = all.find((l) => l.id === t.id);
    if (line) { line.qty += 1; line.price += t.price; line.perk = Math.max(line.perk, t.perk); } else all.push({ ...t, unit: t.price, qty: 1 });
    return all;
  }, []);

  if (done) {
    return (
      <From layer="shell" label="Shell · new" className="done">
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
      <From layer="scan" label="Scan · package, with its own scanner" className={`finder ${busy ? 'busy' : ''}`}>
        {busy ? <Art className="finder-art" svg={productSvg(busy)} /> : last ? <Art className="finder-art" svg={productSvg(last.id)} /> : null}
        <span className="beam" />
        <p aria-live="polite">{busy ? 'Scanning…' : last ? `${last.name}, ${money(last.price)}` : 'Tap an item below to scan it'}</p>
      </From>
      <div className="aisle" data-mark="aisle" aria-label="Items on the shelf">
        {shelf.map((id) => (
          <button key={id} onClick={() => tap(id)} disabled={!!busy} aria-label={`Scan ${products[id].name}`}>
            <Art svg={productSvg(id)} />
          </button>
        ))}
      </div>
      <From layer="scan" label="Scan · prices from the tills" className="section trolley">
        <h2>Your trolley</h2>
        {trolley.length === 0 && list.length === 0 && <p className="hint">Scanned items appear here with their price.</p>}
        <ul>
          {lines.map((l) => (
            <li key={l.id}>
              {l.qty > 1 && <b className="qty" key={l.qty} aria-label={`${l.qty} of`}>{l.qty}</b>}
              <span>{l.name}{l.qty > 1 && <small>{l.qty} × {money(l.unit)}</small>}{l.perk > 0 && <em>{money(l.perk)} back in perks</em>}</span>
              <b>{money(l.price)}</b>
            </li>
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
