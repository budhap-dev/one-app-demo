// The phone in acts 1 and 2: four separate apps, then the four becoming one.
import { customers, offers, plans, products } from '../shared/data.js';
import { scorePlans } from '../shared/engine.js';
import { productSvg } from '../shared/art.js';
import { APPS } from './steps.js';
import { money, perkAmount } from './use-demo.js';

const Art = ({ svg, className }) => <div className={className} dangerouslySetInnerHTML={{ __html: svg }} />;
/** The one app's tabs: one for each app, with Food inside Home. */
export const TABS = [
  { id: 'home', label: 'Home', icon: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z' },
  { id: 'style', label: 'Style', icon: 'M12 7a2.5 2.5 0 1 1 2.5-2.5M12 7v3l9 6.5V19H3v-2.5L12 10' },
  { id: 'perks', label: 'Perks', icon: 'M3 8h18v4a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM12 8v11' },
  { id: 'scan', label: 'Scan', icon: 'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M8 9v6M12 9v6M16 9v6' },
];

export const AppIcon = ({ app }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={app.icon} /></svg>;
const appById = Object.fromEntries(APPS.map((a) => [a.id, a]));

/** Act 1. A phone home screen with four separate apps on it. */
export function TodayPhone({ demo }) {
  const { today, customerId, openApp } = demo;
  if (today.open) return <TodayApp demo={demo} app={appById[today.open]} key={today.open} />;
  const customer = customers[customerId];
  return (
    <div className="springboard">
      <div className="sb-status" aria-hidden="true"><span>9:41</span><span>●●● 5G</span></div>
      <p className="sb-hello">{customer.firstName}’s phone</p>
      <p className="sb-sub">Four apps from one retailer</p>
      <div className="sb-grid" data-mark="app-icons">
        {APPS.map((a, i) => (
          <button key={a.id} className="app-icon" data-app={a.id} style={{ '--i': i }} onClick={() => openApp(a.id)}>
            <span className="icon-tile"><AppIcon app={a} />{today.signedIn.includes(a.id) && <i className="signed" title="Signed in" />}</span>
            <span>{a.name}</span>
          </button>
        ))}
      </div>
      <div className="sb-foot" data-mark="sb-foot" aria-label="What this means">
        <span><b>4</b> downloads</span><span><b>4</b> sessions</span><span><b>1</b> shared login</span>
      </div>
    </div>
  );
}

function TodayApp({ demo, app }) {
  const { today, closeApp, signIn, customerId } = demo;
  const signed = today.signedIn.includes(app.id);
  const customer = customers[customerId];
  const others = today.signedIn.filter((id) => id !== app.id).map((id) => appById[id].name);
  const Body = { food: FoodApp, style: StyleApp, perks: PerksApp, scan: ScanApp }[app.id];
  return (
    <div className="t-app" data-app={app.id}>
      <header className="t-head">
        <button onClick={closeApp} aria-label="Back to the home screen">‹ Apps</button>
        <strong><AppIcon app={app} />{app.name}</strong>
        <span>{signed ? customer.firstName : ''}</span>
      </header>
      <div className="t-body">
        {signed ? <Body demo={demo} customer={customer} /> : (
          <div className="t-signin">
            <span className="t-logo"><AppIcon app={app} /></span>
            <h1>Sign in to {app.name}</h1>
            <p>Use the login you have for all our apps.</p>
            <div className="field" aria-hidden="true">{customer.firstName.toLowerCase()}@example.com</div>
            <div className="field" aria-hidden="true">••••••••••</div>
            <button className="t-main" onClick={() => signIn(app.id)}>Sign in</button>
            {others.length > 0 && <Pain>Again? You already signed in to {others.join(' and ')} with the same login.</Pain>}
          </div>
        )}
      </div>
      <div className="home-bar"><button onClick={closeApp} aria-label="Back to the home screen"><i /></button></div>
    </div>
  );
}

const Pain = ({ children }) => <p className="pain" role="status"><b aria-hidden="true">!</b><span>{children}</span></p>;

/** The customer's best plan, worked out the same way as the one app does. */
const planFor = (customer) => plans[scorePlans(customer)[0].id];

function FoodApp({ demo, customer }) {
  const { today, todayList } = demo;
  const picks = [...planFor(customer).products, 'milk', 'bananas'].filter((id) => products[id].store === 'food');
  return (
    <>
      <h2>Order again</h2>
      <p className="t-sub">From your past orders</p>
      <Pain>Only Food products. This app can’t see what {customer.firstName} buys from Style.</Pain>
      <ul className="t-list">
        {picks.map((id) => {
          const on = today.list.includes(id);
          return (
            <li key={id}>
              <Art className="tile" svg={productSvg(id)} />
              <span><b>{products[id].name}</b>{money(products[id].price)}</span>
              <button className={on ? 'small picked' : 'small'} aria-pressed={on} onClick={() => todayList(id)}>{on ? 'In basket' : 'Add to basket'}</button>
            </li>
          );
        })}
      </ul>
      <p className="t-note">Basket: {today.list.length} {today.list.length === 1 ? 'item' : 'items'}, for delivery. Your past orders stay in this app.</p>
    </>
  );
}

function StyleApp({ demo, customer }) {
  const active = demo.today.active.map((id) => offers[id]).find((o) => products[o.product].store === 'style');
  const picks = planFor(customer).products.filter((id) => products[id].store === 'style');
  return (
    <>
      <h2>New in for you</h2>
      <Pain>{active
        ? `You activated ${perkAmount(active.back)} ${active.title} in Perks. Style can’t show it.`
        : 'Perks offers don’t show here, or in any app but Perks.'}</Pain>
      <div className="t-grid">
        {picks.map((id) => (
          <div key={id} className="t-card">
            <Art className="tile" svg={productSvg(id)} />
            <b>{products[id].name}</b>
            <span>{money(products[id].price)}</span>
          </div>
        ))}
      </div>
    </>
  );
}

function PerksApp({ demo, customer }) {
  const { today, todayActivate } = demo;
  const plan = planFor(customer);
  const list = Object.values(offers).filter((o) => o.plan === plan.id);
  return (
    <>
      <div className="t-balance"><span>Balance</span><b>{money(customer.balance)}</b></div>
      <h2>Offers</h2>
      {list.map((o) => {
        const on = today.active.includes(o.id);
        return (
          <div key={o.id} className={`ticket ${on ? 'on' : ''}`}>
            <strong className="ticket-price">{perkAmount(o.back)}</strong>
            <span className="ticket-text">{o.title}</span>
            <button onClick={() => todayActivate(o.id)} disabled={on}>{on ? 'Activated' : 'Activate'}</button>
          </div>
        );
      })}
      <p className="t-note">Remember to use it. Other apps won’t remind you.</p>
    </>
  );
}

function ScanApp({ demo }) {
  const n = demo.today.list.length;
  const active = demo.today.active.length;
  return (
    <>
      <div className="t-finder"><span className="beam" /><p>Point at a barcode</p></div>
      <h2>Your Scan list</h2>
      <Pain>{n
        ? `Your Food basket has ${n} ${n === 1 ? 'item' : 'items'}. Scan can’t see it, or your past orders, so this list starts empty.`
        : 'Scan can’t see what you order from Food, so this list starts empty.'}</Pain>
      <p className="t-empty">Nothing on this list yet</p>
      {active > 0 && <Pain>You activated {active === 1 ? 'a perk' : `${active} perks`} in Perks. Scan can’t show {active === 1 ? 'it' : 'them'}.</Pain>}
    </>
  );
}

/** Act 2. The four apps turn into one. */
export function MergePhone({ demo }) {
  const { step, customerId } = demo;
  if (step.id === 'design') return <DesignPhone name={customers[customerId].firstName} />;
  return <StackPhone withApi={step.id === 'arch'} />;
}

function DesignPhone({ name }) {
  return (
    <div className="m-design">
      <div className="m-gather" aria-hidden="true">
        {APPS.map((a, i) => <span key={a.id} className="m-icon" data-app={a.id} style={{ '--i': i }}><AppIcon app={a} /></span>)}
        <span className="m-one">One app</span>
      </div>
      <div className="m-wire" aria-label="The one app’s home screen, built from all four apps">
        <div className="w shell" style={{ '--i': 0 }}><b>Hello {name}</b><small>New in one app</small></div>
        <div className="w recs tall" data-mark="design-plan" style={{ '--i': 1 }}><b>A plan from all four apps</b><small>Recommendations</small></div>
        <div className="w-row">
          <div className="w food" style={{ '--i': 2 }}><small>Food</small></div>
          <div className="w style" style={{ '--i': 3 }}><small>Style</small></div>
          <div className="w food" style={{ '--i': 4 }}><small>Food</small></div>
        </div>
        <div className="w perks" style={{ '--i': 5 }}><b>Your perks, ready to use</b><small>Perks</small></div>
        <div className="w-tabs" data-mark="design-tabs" role="img" aria-label="Tabs: Home, Style, Perks and Scan" style={{ '--i': 6 }}>
          {TABS.map((t) => (
            <span key={t.id} className={t.id === 'home' ? 'shell' : t.id}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={t.icon} /></svg>{t.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

const STACK_BADGE = { food: 'Web view', style: 'Web view', perks: 'Package', scan: 'Package' };

function StackPhone({ withApi }) {
  return (
    <div className={`m-stack ${withApi ? 'with-api' : ''}`}>
      {withApi && <div className="m-api"><b>App API</b><small>one request per screen</small></div>}
      {withApi && <span className="m-pipe" aria-hidden="true" />}
      <h2>Inside the one app</h2>
      <div className="m-modules">
        {APPS.map((a, i) => (
          <div key={a.id} className="m-module" data-app={a.id} style={{ '--i': i }}>
            <AppIcon app={a} /><b>{a.name}</b><small>{STACK_BADGE[a.id]}</small>
          </div>
        ))}
      </div>
      <div className="m-shell">
        <b>Shell</b>
        <ul>{['One login', 'Navigation', 'Design system', 'Networking', 'Analytics', 'Events'].map((x, i) => <li key={x} style={{ '--i': i }}>{x}</li>)}</ul>
      </div>
    </div>
  );
}
