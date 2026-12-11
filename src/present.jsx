// The presentation: the story one focused point at a time, with marker notes and animated transitions.
import { useCallback, useEffect, useMemo, useRef } from 'react';
import { flushSync } from 'react-dom';
import { customers } from '../shared/data.js';
import { APPS, PART, PAINS, BUSINESS_PAINS, TECH, RECS, ROADMAP, RISKS } from './steps.js';
import { BEATS, PRESENT_ACTS } from './beats.js';
import { Phone } from './phone.jsx';
import { AppIcon } from './story-phone.jsx';
import { TodayMap, ShellBuild, Repos, Binary, Contract, ArchOne, EventFlow, Roles, Releases, Hackathon, HackathonPlan } from './story-panel.jsx';
import { THEMES } from './panel.jsx';
import { Marks, replayMarks } from './marks.jsx';
import './present.css';

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** The beat in the address, such as #present/5, counted from 1. */
export const beatInAddress = () => {
  const m = location.hash.match(/^#present(?:\/(\d+))?$/);
  if (!m) return null;
  const n = Number(m[1] || 1) - 1;
  return Math.min(Math.max(n, 0), BEATS.length - 1);
};

export function Presentation({ demo, theme, index, setIndex, onExplore }) {
  const beat = BEATS[index];
  const name = customers[demo.customerId].firstName;

  useEffect(() => { history.replaceState(null, '', `#present/${index + 1}`); }, [index]);

  // Put the live phone on the screen this beat talks about, once, as the beat opens.
  const latest = useRef(demo);
  latest.current = demo;
  useEffect(() => {
    if (!beat.phone) return;
    if (beat.phone === 'today') latest.current.closeApp();
    latest.current.goTo(beat.phone);
  }, [beat]);

  const go = useCallback((n) => {
    const to = Math.min(Math.max(n, 0), BEATS.length - 1);
    if (to === index) return;
    const html = document.documentElement;
    html.dataset.dir = to > index ? 'forward' : 'back';
    html.dataset.vt = BEATS[to].layout === 'act' ? 'act' : 'beat';
    if (document.startViewTransition && !calm()) {
      document.startViewTransition(() => flushSync(() => setIndex(to)));
    } else {
      setIndex(to);
    }
  }, [index, setIndex]);

  const stage = useRef(null);
  useEffect(() => {
    const onKey = (e) => {
      if (e.altKey || e.metaKey || e.ctrlKey || e.target.closest?.('input, select, textarea')) return;
      const onButton = e.target.closest?.('button');
      const forward = ['ArrowRight', 'PageDown'].includes(e.key) || (!onButton && [' ', 'Enter'].includes(e.key));
      const back = ['ArrowLeft', 'PageUp'].includes(e.key) || (!onButton && e.key === 'Backspace');
      if (forward) { e.preventDefault(); go(index + 1); }
      else if (back) { e.preventDefault(); go(index - 1); }
      else if (e.key === 'Home') go(0);
      else if (e.key === 'End') go(BEATS.length - 1);
      else if (e.key === 'e' || e.key === 'E') onExplore(beat.step);
      else if (e.key === 'f' || e.key === 'F') fullscreen();
      else if (e.key === 'r' || e.key === 'R') replayMarks(stage.current);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, go, onExplore, beat.step]);

  const actIndex = PRESENT_ACTS.findIndex((a) => a.id === beat.act);

  return (
    <div className="present" data-act={beat.act} data-layout={beat.layout}>
      <header className="p-top">
        <button className="p-brand" onClick={() => go(0)}><span className="mark" aria-hidden="true" />Four apps, one app</button>
        <nav className="p-acts" aria-label="Acts">
          {PRESENT_ACTS.slice(1).map((a, i) => (
            <button key={a.id} aria-current={a.id === beat.act ? 'step' : undefined} className={i + 1 < actIndex ? 'past' : ''}
              onClick={() => go(BEATS.findIndex((b) => b.act === a.id))}>
              <i>{i + 1}</i>{a.label}
            </button>
          ))}
        </nav>
        <div className="p-tools">
          <div className="toggle theme" role="group" aria-label="Theme">
            {THEMES.map((t) => <button key={t.id} aria-pressed={theme.choice === t.id} onClick={(e) => theme.setChoice(t.id, e)}>{t.label}</button>)}
          </div>
          <button className="p-tool" onClick={fullscreen} title="Full screen (F)">Full screen</button>
          <button className="p-tool strong" onClick={() => onExplore(beat.step)} title="Explore every part (E)">Explore</button>
        </div>
      </header>

      <main className="p-stage" ref={stage}>
        <Beat beat={beat} demo={demo} name={name} onExplore={onExplore} key={beat.id} />
      </main>

      <footer className="p-foot">
        <button className="p-arrow" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous">←</button>
        <ol className="p-progress" aria-label="Progress">
          {PRESENT_ACTS.map((a) => (
            <li key={a.id} className="p-group">
              {BEATS.map((b, i) => b.act === a.id && (
                <button key={b.id} className={i === index ? 'p-now' : i < index ? 'p-done' : ''} onClick={() => go(i)}
                  aria-label={`${i + 1}: ${fill(Array.isArray(b.title) ? b.title.join(' ') : b.title, name).replaceAll('*', '')}`} aria-current={i === index ? 'step' : undefined} />
              ))}
            </li>
          ))}
        </ol>
        <span className="p-count">{index + 1} / {BEATS.length}</span>
        <button className="p-arrow next" onClick={() => go(index + 1)} disabled={index === BEATS.length - 1} aria-label="Next">→</button>
      </footer>
    </div>
  );
}

function fullscreen() {
  if (document.fullscreenElement) document.exitFullscreen?.();
  else document.documentElement.requestFullscreen?.().catch(() => {});
}

const fill = (text, name) => text?.replaceAll('{name}', name);

/** A beat title. A word in *stars* can be marked, as `title-word`. */
const titled = (text, name) => fill(text, name).split(/\*(.+?)\*/).map((part, i) => (i % 2 ? <span key={i} className="b-word" data-mark="title-word">{part}</span> : part));

function Beat({ beat, demo, name, onExplore }) {
  const root = useRef(null);
  const Layout = { title: TitleBeat, act: ActBeat, phone: PhoneBeat, visual: VisualBeat, finale: FinaleBeat }[beat.layout];
  // Notes can name the customer too. Kept stable, so the marks aren't redrawn on every render.
  const marks = useMemo(() => beat.marks?.map((m) => (m.note ? { ...m, note: fill(m.note, name) } : m)), [beat, name]);
  return (
    <div className={`beat beat-${beat.layout}`} ref={root}>
      <Layout beat={beat} demo={demo} name={name} onExplore={onExplore} />
      <Marks marks={marks} root={root} wait={calm() ? 50 : beat.wait} />
    </div>
  );
}

function TitleBeat({ beat }) {
  return (
    <>
      <div className="b-copy">
        <p className="b-kicker r" style={{ '--i': 0 }}>{beat.kicker}</p>
        <h1 className="b-hero r" style={{ '--i': 1 }}>{beat.title[0]} <span data-mark="title-one">{beat.title[1]}</span></h1>
        <p className="b-text r" style={{ '--i': 2 }}>{beat.text}</p>
      </div>
      <div className="merge-icons" aria-hidden="true">
        {APPS.map((a, i) => <span key={a.id} className="mi" data-app={a.id} style={{ '--i': i }}><AppIcon app={a} /><b>{a.name}</b></span>)}
        <span className="mi-one" data-mark="one-tile"><span className="mark" />One app</span>
      </div>
    </>
  );
}

function ActBeat({ beat }) {
  return (
    <div className="act-card">
      <p className="act-number">{beat.number}</p>
      <h1 className="act-title"><span>{beat.title}</span></h1>
      <p className="act-text">{beat.text}</p>
    </div>
  );
}

function PhoneBeat({ beat, demo, name }) {
  return (
    <div className="phone-beat">
      <div className="b-copy">
        <p className="b-kicker r" style={{ '--i': 0 }}>{beat.kicker}</p>
        <h1 className="b-title r" style={{ '--i': 1 }}>{titled(beat.title, name)}</h1>
        <ol className="b-points">
          {beat.points.map((p, i) => <li key={p} className="r" style={{ '--i': i + 2 }}><i>{i + 1}</i>{fill(p, name)}</li>)}
        </ol>
        {beat.act === 'app' && <p className="b-hint r" style={{ '--i': beat.points.length + 2 }}>Live: tap anything on the phone</p>}
      </div>
      <div className="p-phone r" style={{ '--i': 1 }}><Phone demo={demo} /></div>
    </div>
  );
}

function VisualBeat({ beat, name }) {
  const Visual = VISUALS[beat.visual];
  return (
    <>
      <div className="b-copy wide">
        <p className="b-kicker r" style={{ '--i': 0 }}>{beat.kicker}</p>
        <h1 className="b-title r" style={{ '--i': 1 }}>{titled(beat.title, name)}</h1>
        <p className="b-text r" style={{ '--i': 2 }}>{fill(beat.text, name)}</p>
      </div>
      <div className={`b-visual v-${beat.visual} r`} style={{ '--i': 3 }}><Visual /></div>
    </>
  );
}

function FinaleBeat({ beat, onExplore }) {
  return (
    <div className="finale-beat">
      <h1 className="b-hero r" style={{ '--i': 0 }}>{beat.title}</h1>
      <ul className="f-chips">
        {beat.chips.map((c, i) => <li key={c} style={{ '--i': i }} data-mark={i === beat.chips.length - 1 ? 'chip-last' : undefined}>{c}</li>)}
      </ul>
      <p className="b-text r" style={{ '--i': 3 }}>{beat.text}</p>
      <button className="p-cta r" style={{ '--i': 4 }} onClick={() => onExplore('today')}>Explore the live demo</button>
    </div>
  );
}

/* ---------- The pictures ---------- */

function SignIns() {
  return (
    <div className="v-signins-row">
      {APPS.map((a, i) => (
        <div key={a.id} className="si-card" data-app={a.id} style={{ '--i': i }}>
          <span className="si-logo"><AppIcon app={a} /></span>
          <b>Sign in to {a.name}</b>
          <span className="si-field">maya@example.com</span>
          <span className="si-field">••••••••••</span>
          <span className="si-button" data-mark={`si-${i}`}>Sign in</span>
        </div>
      ))}
    </div>
  );
}

function Pains() {
  return (
    <ul className="v-tiles">
      {PAINS.filter((p) => p.id !== 'signin').map((p, i) => (
        <li key={p.id} style={{ '--i': i }} data-mark={`pain-${p.id}`}><b>{p.title}</b><span>{p.text}</span></li>
      ))}
    </ul>
  );
}

function Business() {
  return (
    <ul className="v-tiles four">
      {BUSINESS_PAINS.map((p, i) => (
        <li key={p} style={{ '--i': i }}><strong data-mark={i === 0 ? 'x4' : undefined}>×4</strong><span>{p}</span></li>
      ))}
    </ul>
  );
}

function Options() {
  return (
    <ul className="options">
      {TECH.options.map((o, i) => (
        <li key={o.id} className={o.pick ? 'chosen' : ''} style={{ '--i': i }} data-mark={o.pick ? 'option-pick' : undefined}>
          {o.pick && <span className="ribbon">Recommended</span>}
          <b>{o.title}</b>
          <span>{o.text}</span>
          <span className="good">+ {o.good}</span>
          <span className="bad">− {o.bad}</span>
        </li>
      ))}
    </ul>
  );
}

function Login() {
  return (
    <ol className="flow">
      {TECH.login.map((l, i) => (
        <li key={l.who} style={{ '--i': i }} data-mark={l.who === 'Each app' ? 'login-module' : undefined}><b>{l.who}</b><span>{l.text}</span></li>
      ))}
    </ol>
  );
}

function Ladder() {
  return (
    <ol className="ladder">
      {RECS.ladder.map((r, i) => (
        <li key={r.title} className={r.tag === 'This demo' ? 'here' : ''} style={{ '--i': i }} data-mark={r.tag === 'This demo' ? 'rung-here' : undefined}>
          {r.tag && <em>{r.tag}</em>}
          <b>{i + 1}. {r.title}</b>
          <span>{r.text}</span>
        </li>
      ))}
    </ol>
  );
}

function Teams() {
  return (
    <div className="teams">
      <div className="platform-team">
        <b>Platform team</b>
        <span>Shell · login · design system · app API · event stream · release tools</span>
      </div>
      <div className="team-row" data-mark="team-row">
        {APPS.map((a, i) => (
          <div key={a.id} className="team" data-app={a.id} style={{ '--i': i }}>
            <AppIcon app={a} />
            <b>{a.name} team</b>
            <span>{PART[a.id]} + {a.name === 'Scan' ? 'tills' : `${a.name} service`}</span>
            <small>Ships behind its own flags</small>
          </div>
        ))}
      </div>
    </div>
  );
}

function Roadmap() {
  return (
    <ol className="roadmap">
      {ROADMAP.map((r, i) => (
        <li key={r.title} style={{ '--i': i }} data-mark={i === 0 ? 'phase-1' : undefined}><i>{i + 1}</i><b>{r.title}</b><span>{r.text}</span></li>
      ))}
    </ol>
  );
}

function Risks() {
  return (
    <ul className="risks">
      {RISKS.map((r, i) => <li key={r.risk} style={{ '--i': i }} data-mark={`risk-${i}`}><b>{r.risk}</b><span>{r.plan}</span></li>)}
    </ul>
  );
}

const VISUALS = {
  signins: SignIns,
  pains: Pains,
  'today-map': () => <div className="map-wrap"><TodayMap pulse={null} pains={[]} signIns={0} /></div>,
  business: Business,
  options: Options,
  'build-strip': () => <ShellBuild from="today" to="strip" hold={2200} />,
  'build-shell': () => <ShellBuild from="strip" to="shell" />,
  'build-plug': () => <ShellBuild from="shell" to="plug" />,
  'build-ship': () => <ShellBuild from="plug" to="ship" />,
  repos: Repos,
  binary: Binary,
  contract: Contract,
  login: Login,
  arch: () => <div className="map-wrap"><ArchOne /></div>,
  ladder: Ladder,
  data: () => <div className="map-wrap"><EventFlow /></div>,
  teams: Teams,
  roles: Roles,
  releases: Releases,
  hackathon: Hackathon,
  'hackathon-plan': HackathonPlan,
  roadmap: Roadmap,
  risks: Risks,
};
