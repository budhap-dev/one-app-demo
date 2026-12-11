import { useEffect, useState } from 'react';
import { customers } from '../shared/data.js';
import { ACTS, STEPS } from './steps.js';
import { StoryBody } from './story-panel.jsx';
import { DEFAULT_SWITCHES } from './use-demo.js';

// Each switch shows only on the steps where flipping it changes what you see.
const SWITCHES = [
  { key: 'xray', label: 'X-ray view', hint: 'Colour each part by the app it comes from', steps: ['home', 'plan', 'food', 'style', 'perks', 'scan', 'upkeep'] },
  { key: 'sharedSignIn', label: 'Shared sign-in', hint: 'The website uses the shell’s login', steps: ['food', 'style'] },
  { key: 'consent', label: 'Personalisation consent', hint: 'The customer allows tailored picks', steps: ['home', 'plan', 'recs', 'data'] },
  { key: 'recommendations', label: 'Recommendation service', hint: 'Turn off to pretend it has failed', steps: ['home', 'plan', 'recs'] },
];
const ONE_APP = new Set(['app', 'better']);

/** The switches that matter on this step. One that was changed stays in view while the one app is shown, so its effect is never hidden. */
const switchesFor = (step, switches) => SWITCHES.filter((s) => s.steps.includes(step.id)
  || (ONE_APP.has(step.act) && switches[s.key] !== DEFAULT_SWITCHES[s.key]));

export const THEMES = [{ id: 'light', label: 'Light' }, { id: 'dark', label: 'Dark' }, { id: 'auto', label: 'Auto' }];

export function Controls({ demo, theme, onPresent }) {
  const { customerId, switches, flip, restart, step } = demo;
  const shown = switchesFor(step, switches);
  return (
    <div className="controls">
      <div className="brand-row">
        <span className="mark" aria-hidden="true" />
        <div className="toggle theme" role="group" aria-label="Theme">
          {THEMES.map((t) => <button key={t.id} aria-pressed={theme.choice === t.id} onClick={(e) => theme.setChoice(t.id, e)}>{t.label}</button>)}
        </div>
      </div>
      <h1>Four apps, one app</h1>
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
      {shown.length > 0 && (
        <fieldset className="switches">
          <legend>Try changing, on this screen</legend>
          {shown.map((s) => (
            <label key={s.key}>
              <input type="checkbox" role="switch" checked={switches[s.key]} onChange={() => flip(s.key)} />
              <span><b>{s.label}</b>{s.hint}</span>
            </label>
          ))}
        </fieldset>
      )}
      <button className="restart" onClick={() => restart()}>Start again</button>
      {onPresent && <button className="present-again" onClick={onPresent}>Back to the presentation</button>}
    </div>
  );
}

export function Panel({ demo }) {
  const { step, goTo } = demo;
  const index = STEPS.indexOf(step);
  const next = STEPS[index + 1];
  const actIndex = ACTS.findIndex((a) => a.id === step.act);

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest?.('input, select, textarea') || e.altKey || e.metaKey || e.ctrlKey) return;
      const to = e.key === 'ArrowRight' ? STEPS[index + 1] : e.key === 'ArrowLeft' ? STEPS[index - 1] : null;
      if (to) goTo(to.id);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, goTo]);

  return (
    <section className="panel" aria-label="Under the hood" data-act={step.act}>
      <nav className="steps" aria-label="Story">
        <ol className="acts">
          {ACTS.map((a, i) => (
            <li key={a.id}>
              <button aria-current={a.id === step.act ? 'step' : undefined} className={i < actIndex ? 'past' : ''} onClick={() => goTo(STEPS.find((s) => s.act === a.id).id)}>
                <i>{i + 1}</i><span>{a.label}</span>
              </button>
            </li>
          ))}
        </ol>
      </nav>
      <div className="substeps">
        <ol aria-label={`${ACTS[actIndex].label}: steps`}>
          {STEPS.filter((s) => s.act === step.act).map((s) => (
            <li key={s.id}><button aria-current={s === step ? 'step' : undefined} onClick={() => goTo(s.id)}>{s.label}</button></li>
          ))}
        </ol>
        <span className="progress" aria-hidden="true"><i style={{ width: `${((index + 1) / STEPS.length) * 100}%` }} /></span>
        <button className="next" onClick={() => goTo(next ? next.id : STEPS[0].id)}>{next ? `Next: ${next.label}` : 'Back to the start'}</button>
      </div>

      <div className="intro" key={step.id}>
        <p className="kicker">Act {actIndex + 1} · {ACTS[actIndex].label}</p>
        <h2>{step.title}</h2>
        <p>{step.text}</p>
      </div>

      <div className="reveal" key={`body-${step.id}`}>
        {step.act === 'app' ? <AppBody demo={demo} /> : <StoryBody demo={demo} />}
      </div>
    </section>
  );
}

function AppBody({ demo }) {
  const { step, data, log, pulse, switches } = demo;
  return (
    <>
      <div className="map-wrap"><Map uses={step.uses} pulse={pulse} recsDown={!switches.recommendations && switches.consent} recsOff={!switches.consent} /></div>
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
    </>
  );
}

function RealVersion({ step }) {
  return (
    <div className="real">
      <div>
        <h3>Four apps today, together in one app</h3>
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

export function Why({ why, name }) {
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
                  <><b className="verb msg">Event</b><span className="path">{e.from} to {e.to}: {e.body.type.replaceAll('-', ' ')}</span></>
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
  { id: 'identity', label: 'Login', layer: 'shell' },
  { id: 'recs', label: 'Recommendations', layer: 'recs' },
  { id: 'food', label: 'Food service', layer: 'food' },
  { id: 'style', label: 'Style service', layer: 'style' },
  { id: 'perks', label: 'Perks service', layer: 'perks' },
  { id: 'till', label: 'Tills', layer: 'scan' },
];

function Map({ uses, pulse, recsDown, recsOff }) {
  const [live, setLive] = useState(null);
  useEffect(() => {
    if (!pulse || pulse.kind === 'today') return undefined;
    setLive(pulse);
    const timer = setTimeout(() => setLive(null), 1700);
    return () => clearTimeout(timer);
  }, [pulse]);

  const lit = new Set(live?.trace || []);
  if (live?.kind === 'call') lit.add('api').add('shell');
  const state = (...ids) => {
    if (ids.some((id) => lit.has(id))) return 'lit';
    return ids.some((id) => uses.includes(id)) ? 'used' : '';
  };
  const y = (i) => 24 + i * 50;

  return (
    <svg className="map" viewBox="0 0 860 300" role="img" aria-label={`This screen uses: ${uses.join(', ')}`}>
      <defs>
        <linearGradient id="four" x1="0" x2="1">
          <stop offset="0" stopColor="#ff5a1f" /><stop offset=".33" stopColor="#d1106c" /><stop offset=".66" stopColor="#7b3fe4" /><stop offset="1" stopColor="#0a74c4" />
        </linearGradient>
      </defs>
      <rect className="device" x="4" y="4" width="212" height="292" rx="22" />
      <text className="device-label" x="24" y="34">One app</text>

      <path className={`line ${state('api')}`} d="M196 95H318" />
      <path className={`line bridge ${state('bus')}`} d="M110 128V150M66 150V162M154 150V162M66 150H154" />
      <text className={`line-label ${state('bus')}`} x="122" y="145">events</text>

      {SERVICES.map((s, i) => {
        const down = s.id === 'recs' && (recsDown || recsOff);
        return <path key={s.id} className={`line ${state(s.id)} ${down ? 'cut' : ''}`} d={`M468 95C540 95 528 ${y(i)} 600 ${y(i)}`} />;
      })}

      <g className={`node shell ${state('api', 'bus')}`}>
        <rect x="24" y="50" width="172" height="78" rx="12" /><text x="110" y="85">Shell</text><text className="sub" x="110" y="107">login · navigation</text>
      </g>
      <g className={`node modules ${state('modules')}`}>
        <rect x="24" y="162" width="84" height="120" rx="12" /><text x="66" y="210">Packages</text>
        <text className="sub" x="66" y="234">Style</text><text className="sub" x="66" y="252">Perks</text><text className="sub" x="66" y="270">Scan</text>
      </g>
      <g className={`node webview food ${state('webview')}`}>
        <rect x="112" y="162" width="84" height="120" rx="12" /><text x="154" y="210">Web view</text>
        <text className="sub" x="154" y="234">Food</text><text className="sub" x="154" y="252">website</text>
      </g>
      <g className={`node api ${state('api')}`}>
        <rect x="318" y="50" width="150" height="92" rx="12" /><text x="393" y="92">App API</text><text className="sub" x="393" y="114">one front door</text>
      </g>
      {SERVICES.map((s, i) => {
        const down = s.id === 'recs' && (recsDown || recsOff);
        return (
          <g key={s.id} className={`node ${s.layer} ${state(s.id)} ${down ? (recsOff ? 'off' : 'down') : ''}`}>
            <rect x="600" y={y(i) - 20} width="256" height="40" rx="9" />
            <text x="728" y={y(i) + 6}>{down ? (recsOff ? 'Recommendations: not called' : 'Recommendations: no answer') : s.label}</text>
          </g>
        );
      })}
    </svg>
  );
}
