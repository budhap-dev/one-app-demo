import { useEffect, useState } from 'react';
import { customers } from '../shared/data.js';
import { STEPS } from './steps.js';

const SWITCHES = [
  { key: 'xray', label: 'X-ray view', hint: 'Colour each part by where it comes from' },
  { key: 'handoff', label: 'Sign-in handoff', hint: 'Stay signed in on the Style website' },
  { key: 'consent', label: 'Personalisation consent', hint: 'The customer allows tailored picks' },
  { key: 'recommendations', label: 'Recommendation service', hint: 'Turn off to pretend it has failed' },
];

export function Controls({ demo }) {
  const { customerId, switches, flip, restart } = demo;
  return (
    <div className="controls">
      <h1>One app, every service</h1>
      <p>A demo with made-up shops, customers and prices.</p>
      <fieldset className="people">
        <legend>Customer</legend>
        {Object.values(customers).map((c) => (
          <label key={c.id}>
            <input type="radio" name="customer" checked={customerId === c.id} onChange={() => restart(c.id)} />
            <span><b>{c.firstName}</b>{c.about}</span>
          </label>
        ))}
      </fieldset>
      <fieldset className="switches">
        <legend>Try changing</legend>
        {SWITCHES.map((s) => (
          <label key={s.key}>
            <input type="checkbox" role="switch" checked={switches[s.key]} onChange={() => flip(s.key)} />
            <span><b>{s.label}</b>{s.hint}</span>
          </label>
        ))}
      </fieldset>
      <button className="restart" onClick={() => restart()}>Start again</button>
    </div>
  );
}

export function Panel({ demo }) {
  const { screen, goTo, data, log, pulse } = demo;
  const index = STEPS.findIndex((s) => s.id === screen.name);
  const step = STEPS[index];
  const next = STEPS[index + 1];

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest?.('input, button, summary') || e.altKey || e.metaKey || e.ctrlKey) return;
      const to = e.key === 'ArrowRight' ? STEPS[index + 1] : e.key === 'ArrowLeft' ? STEPS[index - 1] : null;
      if (to) goTo(to.id);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, goTo]);

  return (
    <section className="panel" aria-label="Under the hood">
      <div className="steps">
        <ol>
          {STEPS.map((s, i) => (
            <li key={s.id}>
              <button aria-current={i === index ? 'step' : undefined} onClick={() => goTo(s.id)}><i>{i + 1}</i><span>{s.label}</span></button>
            </li>
          ))}
        </ol>
        <button className="next" onClick={() => goTo(next ? next.id : 'home')}>{next ? `Next: ${next.label}` : 'Back to Home'}</button>
      </div>

      <div className="intro">
        <h2>{step.title}</h2>
        <p>{step.text}</p>
      </div>

      <div className="map-wrap"><Map uses={step.uses} pulse={pulse} recsDown={!demo.switches.recommendations && demo.switches.consent} recsOff={!demo.switches.consent} /></div>

      <div className="detail">
        <div>
          <dl className="built">
            <div><dt>In this demo</dt><dd>{step.demo}</dd></div>
            <div><dt>In a real app</dt><dd>{step.real}</dd></div>
          </dl>
          {(step.id === 'home' || step.id === 'plan') && data && <Why why={data.why} name={data.customer.firstName} />}
        </div>
        <Log log={log} />
      </div>

      <RealVersion step={step} />
    </section>
  );
}

function RealVersion({ step }) {
  return (
    <div className="real">
      <div>
        <h3>Separate today, together in one app</h3>
        <table className="merge">
          <thead><tr><th scope="col">Service</th><th scope="col">Today</th><th scope="col">In one app</th></tr></thead>
          <tbody>
            {step.merge.map((m) => (
              <tr key={m.name}><th scope="row">{m.name}</th><td data-label="Today">{m.now}</td><td data-label="In one app">{m.together}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <div>
        <h3>What a real version needs to achieve this</h3>
        <ul className="needs">{step.needs.map((n) => <li key={n}>{n}</li>)}</ul>
      </div>
    </div>
  );
}

function Why({ why, name }) {
  if (why.mode === 'no-consent') {
    return <div className="why"><h3>Why {name} sees this</h3><p>{name} hasn’t agreed to tailored picks, so the recommendation service is never called. Everyone sees popular products instead.</p></div>;
  }
  if (why.mode === 'unavailable') {
    return <div className="why"><h3>Why {name} sees this</h3><p>The recommendation service didn’t answer. The API sent popular products instead, so the customer never sees an error.</p></div>;
  }
  return (
    <div className="why">
      <h3>Why {name} sees this</h3>
      <ul className="bars">
        {why.scores.map((s, i) => (
          <li key={s.id} className={i === 0 ? 'top-score' : ''}>
            <span>{s.title}</span><span className="bar"><i style={{ width: `${s.score}%` }} /></span><b>{s.score}</b>
          </li>
        ))}
      </ul>
      <ul className="signals">
        {why.signals.map((s) => <li key={s.text}>{s.text} <span>+{s.points} from {s.from}</span></li>)}
      </ul>
    </div>
  );
}

function Log({ log }) {
  return (
    <div className="log">
      <h3>What just happened</h3>
      {log.length === 0 && <p>Waiting for the first request.</p>}
      <ul>
        {log.map((e) => (
          <li key={e.id}>
            <details>
              <summary>
                {e.kind === 'call' ? (
                  <><b className="verb">{e.method}</b><span className="path">{e.path}</span><span className={e.status === 200 ? 'status' : 'status bad'}>{e.status}</span><span className="ms">{e.ms} ms</span></>
                ) : (
                  <><b className="verb msg">Message</b><span className="path">{e.from} to {e.to}: {e.body.type.replaceAll('-', ' ')}</span></>
                )}
              </summary>
              {e.kind === 'call' && <><h4>Sent</h4><pre>{JSON.stringify(e.input, null, 2)}</pre></>}
              <h4>{e.kind === 'call' ? `Received, from ${e.via === 'server' ? 'a Vercel function' : 'the offline copy'}` : 'Contents'}</h4>
              <pre>{JSON.stringify(e.body, null, 2)}</pre>
            </details>
          </li>
        ))}
      </ul>
    </div>
  );
}

const SERVICES = [
  { id: 'identity', label: 'Sign-in' },
  { id: 'recs', label: 'Recommendations', layer: 'recs' },
  { id: 'food', label: 'Food' },
  { id: 'perks', label: 'Perks' },
  { id: 'till', label: 'Till prices' },
  { id: 'style', label: 'Style website', layer: 'web' },
];

function Map({ uses, pulse, recsDown, recsOff }) {
  const [live, setLive] = useState(null);
  useEffect(() => {
    if (!pulse) return undefined;
    setLive(pulse);
    const timer = setTimeout(() => setLive(null), 1700);
    return () => clearTimeout(timer);
  }, [pulse]);

  const lit = new Set(live?.trace || []);
  if (live?.kind === 'call') lit.add('api');
  const state = (...ids) => {
    if (ids.some((id) => lit.has(id))) return 'lit';
    return ids.some((id) => uses.includes(id)) ? 'used' : '';
  };
  const y = (i) => 24 + i * 50;

  return (
    <svg className="map" viewBox="0 0 860 300" role="img" aria-label={`This screen uses: ${uses.join(', ')}`}>
      <rect className="device" x="4" y="4" width="212" height="292" rx="22" />
      <text className="device-label" x="24" y="34">Phone app</text>

      <path className={`line ${state('api')}`} d="M196 95H318" />
      <path className={`line bridge ${state('bridge')}`} d="M110 142V190" />
      <text className={`line-label ${state('bridge')}`} x="122" y="171">messages</text>

      {SERVICES.map((s, i) => {
        const down = s.id === 'recs' && (recsDown || recsOff);
        return <path key={s.id} className={`line ${s.id === 'style' ? (lit.has('style') ? 'lit' : uses.includes('style') ? 'used' : '') : state(s.id)} ${down ? 'cut' : ''}`} d={`M468 95C540 95 528 ${y(i)} 600 ${y(i)}`} />;
      })}
      <path className={`line web ${state('site')}`} d="M196 237C380 237 420 284 600 278" />

      <g className={`node app ${state('api', 'bridge')}`}>
        <rect x="24" y="50" width="172" height="92" rx="12" /><text x="110" y="92">App screens</text><text className="sub" x="110" y="114">React Native</text>
      </g>
      <g className={`node web ${state('bridge', 'site')}`}>
        <rect x="24" y="190" width="172" height="92" rx="12" /><text x="110" y="232">Web view</text><text className="sub" x="110" y="254">shows a website</text>
      </g>
      <g className={`node api ${state('api')}`}>
        <rect x="318" y="50" width="150" height="92" rx="12" /><text x="393" y="92">App API</text><text className="sub" x="393" y="114">one front door</text>
      </g>
      {SERVICES.map((s, i) => {
        const down = s.id === 'recs' && (recsDown || recsOff);
        const on = s.id === 'style' ? state('style', 'site') : state(s.id);
        return (
          <g key={s.id} className={`node ${s.layer || 'service'} ${on} ${down ? (recsOff ? 'off' : 'down') : ''}`}>
            <rect x="600" y={y(i) - 20} width="256" height="40" rx="9" />
            <text x="728" y={y(i) + 6}>{down ? (recsOff ? 'Recommendations: not called' : 'Recommendations: no answer') : s.label}</text>
          </g>
        );
      })}
    </svg>
  );
}
