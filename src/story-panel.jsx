// The panel in acts 1, 2 and 4: the story around the one app.
import { useEffect, useState } from 'react';
import { APPS, PART, PAINS, BUSINESS_PAINS, DESIGN, TECH, ARCH, RECS, DATA, UPKEEP, ROADMAP, RISKS, HACKATHON } from './steps.js';
import { AppIcon } from './story-phone.jsx';
import { Why } from './panel.jsx';

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const appById = Object.fromEntries(APPS.map((a) => [a.id, a]));

export function StoryBody({ demo }) {
  const Body = { today: Today, design: Design, tech: Tech, arch: Arch, recs: Recs, data: Data, upkeep: Upkeep, roadmap: Roadmap }[demo.step.id];
  return <Body demo={demo} />;
}

/* ---------- Act 1: today ---------- */

function Today({ demo }) {
  const { today, pulse } = demo;
  const found = today.pains.length;
  return (
    <>
      <div className="map-wrap"><TodayMap pulse={pulse} pains={today.pains} signIns={today.signedIn.length} /></div>
      <div className="pains-head">
        <h3>What the customer runs into</h3>
        <span className={found === PAINS.length ? 'score all' : 'score'}>{found} of {PAINS.length} found</span>
      </div>
      <ul className="pains">
        {PAINS.map((p, i) => {
          const on = today.pains.includes(p.id);
          return (
            <li key={p.id} className={on ? 'found' : ''} style={{ '--i': i }}>
              <b>{p.title}</b>
              <span>{on ? p.text : `Try: ${p.hint}`}</span>
            </li>
          );
        })}
      </ul>
      <div className="card-list">
        <h3>What the business runs into</h3>
        <ul className="needs">{BUSINESS_PAINS.map((n) => <li key={n}>{n}</li>)}</ul>
      </div>
    </>
  );
}

/** Four separate stacks, joined only by the shared login. */
export function TodayMap({ pulse, pains, signIns }) {
  const [live, setLive] = useState(null);
  useEffect(() => {
    if (pulse?.kind !== 'today') return undefined;
    setLive(pulse);
    const timer = setTimeout(() => setLive(null), 1500);
    return () => clearTimeout(timer);
  }, [pulse]);
  const lit = new Set(live?.trace || []);
  const x = (i) => 20 + i * 212;
  const mid = (i) => x(i) + 92;

  return (
    <svg className="map today-map" viewBox="0 0 860 330" role="img" aria-label="Four apps, each with its own API and data, sharing only a login">
      {pains.includes('list') && (
        <g className="break">
          <path d={`M${mid(0)} 64C${mid(0)} 4 ${mid(3)} 4 ${mid(3)} 64`} />
          <text x="430" y="24">✕ orders</text>
        </g>
      )}
      {pains.includes('perk') && (
        <g className="break">
          <path d={`M${mid(1) + 30} 64C${mid(1) + 30} 34 ${mid(2) - 30} 34 ${mid(2) - 30} 64`} />
          <text x="430" y="50">✕ perk</text>
        </g>
      )}
      {APPS.map((a, i) => (
        <g key={a.id} className={`silo ${lit.has(a.id) ? 'lit' : ''}`} data-app={a.id} style={{ '--i': i }}>
          <path className="drop" d={`M${mid(i)} 120V146M${mid(i)} 192V214`} />
          <path className="login-line" d={`M${x(i) + 14} 120V282`} />
          <rect className="app-box" data-mark={`app-${a.id}`} x={x(i)} y="64" width="184" height="56" rx="12" />
          <text className="app-name" x={mid(i)} y="88">{a.name} app</text>
          <text className="app-built" x={mid(i)} y="109">{a.built}</text>
          <rect className="own" x={x(i) + 24} y="146" width="160" height="46" rx="9" />
          <text x={mid(i) + 12} y="175">Own API</text>
          <rect className="own" x={x(i) + 24} y="214" width="160" height="46" rx="9" />
          <text x={mid(i) + 12} y="243">Own data</text>
        </g>
      ))}
      {/* Unseen boxes round each pair of apps, for the presentation's notes. */}
      <rect data-mark="pair-web" x={x(0)} y="64" width={x(1) + 184 - x(0)} height="56" fill="none" />
      <rect data-mark="pair-native" x={x(2)} y="64" width={x(3) + 184 - x(2)} height="56" fill="none" />
      <g className={`login ${lit.has('identity') ? 'lit' : ''} ${pains.includes('signin') ? 'sore' : ''}`} data-mark="login">
        <rect x="20" y="282" width="820" height="42" rx="10" />
        <text x="430" y="309">{signIns > 1 ? `One shared login, entered ${signIns} times` : 'One shared login: the only thing in common'}</text>
      </g>
    </svg>
  );
}

/* ---------- Act 2: bring them together ---------- */

function Design() {
  const right = (id) => DESIGN.sections.findIndex((s) => s.id === id);
  const left = (id) => APPS.findIndex((a) => a.id === id);
  const yl = (i) => 45 + i * 70;
  return (
    <>
      <div className="map-wrap"><svg className="map design-map" viewBox="0 0 860 290" role="img" aria-label="How today’s four apps feed the parts of the one app">
        {DESIGN.links.map(([from, to], k) => {
          const a = left(from); const b = right(to);
          const yr = yl(b) + (a - 1.5) * 7;
          return <path key={k} className="link" data-app={from} pathLength="1" style={{ '--i': k }} d={`M222 ${yl(a)}C420 ${yl(a)} 420 ${yr} 598 ${yr}`} />;
        })}
        {APPS.map((a, i) => (
          <g key={a.id} className="chip" data-app={a.id} style={{ '--i': i }}>
            <rect x="20" y={yl(i) - 25} width="200" height="50" rx="12" />
            <text x="120" y={yl(i) + 6}>{a.name} app</text>
          </g>
        ))}
        <text className="col-label" x="120" y="14">Today</text>
        <text className="col-label" x="720" y="14">Tabs in the one app</text>
        {DESIGN.sections.map((s, i) => (
          <g key={s.id} className={`section-box ${i === 0 ? 'hero' : ''}`} style={{ '--i': i + 4 }}>
            <rect x="600" y={yl(i) - 25} width="240" height="50" rx="12" />
            <text x="720" y={yl(i) + 6}>{s.label}</text>
          </g>
        ))}
      </svg></div>
      <p className="aside design-note">{DESIGN.note}</p>
      <ul className="cards">
        {DESIGN.principles.map((p, i) => <li key={p.title} style={{ '--i': i }}><b>{p.title}</b><span>{p.text}</span></li>)}
      </ul>
    </>
  );
}

/**
 * How the one app is made, in five stages: today's four apps, what is kept and removed, the new shell,
 * how each part plugs in, and one app in the stores. Each stage reached adds a class, r1 to r4, and the
 * CSS animates the change. In the presentation a beat plays one stage, from `from` to `to`. In Explore
 * it plays all five in turn, and any stage can be chosen.
 */
const STAGES = TECH.build.stages;
const stageAt = (id) => Math.max(0, STAGES.findIndex((s) => s.id === id));
const SB_COL = (i) => 17 + i * 234; // each app's column
const SB_W = 224;
// How much of the diagram each stage needs, so a beat isn't shrunk to make room for stages still to come.
const SB_HEIGHT = [214, 214, 302, 350, 350];

export function ShellBuild({ from, to, hold = 600 }) {
  const explore = to === undefined;
  const end = explore ? STAGES.length - 1 : stageAt(to);
  const [stage, setStage] = useState(() => (calm() ? end : explore ? 0 : stageAt(from)));
  const [playing, setPlaying] = useState(!calm());
  useEffect(() => {
    if (!playing || stage >= end) return undefined;
    const wait = !explore ? hold : stage === 0 ? 2400 : 3600;
    const timer = setTimeout(() => setStage((n) => n + 1), wait);
    return () => clearTimeout(timer);
  }, [playing, stage, end, explore, hold]);

  const { apps, shell, ship } = TECH.build;
  const X = SB_COL; const W = SB_W;
  const now = STAGES[stage];
  const reached = STAGES.slice(1, stage + 1).map((_, i) => `r${i + 1}`).join(' ');

  return (
    <>
      {explore && (
        <div className="sb-controls">
          <ol className="sb-steps" aria-label="Stages">
            {STAGES.map((s, i) => (
              <li key={s.id}>
                <button aria-current={i === stage ? 'step' : undefined} className={i < stage ? 'sb-past' : ''}
                  onClick={() => { setPlaying(false); setStage(i); }}><i>{i + 1}</i>{s.label}</button>
              </li>
            ))}
          </ol>
          <button className="sb-replay" onClick={() => { setStage(0); setPlaying(true); }}>Play again</button>
        </div>
      )}
      <div className="map-wrap">
        <svg className={`map sb ${reached}`} viewBox={`0 0 960 ${explore ? 350 : SB_HEIGHT[end]}`} role="img" aria-label={`${now.label}. ${now.text}`}>
          {/* Today: each app, with its own frame and app ID */}
          {apps.map((a, i) => (
            <g key={a.app} className="card" data-app={a.app}>
              <rect className="frame" x={X(i)} y="4" width={W} height="206" rx="16" />
              <text className="card-name" x={X(i) + W / 2} y="23">{appById[a.app].name} app</text>
              <rect className="id" x={X(i) + 6} y="168" width={W - 12} height="34" rx="9" />
              <text className="id-text" x={X(i) + W / 2} y="190">{TECH.build.today}</text>
            </g>
          ))}
          {/* The app around what customers use: struck out, then removed */}
          {apps.map((a, i) => (
            <g key={a.app} className="wrap" data-app={a.app} data-mark={`sb-wrap-${a.app}`} style={{ '--i': i }}>
              <rect className="box" x={X(i) + 6} y="108" width={W - 12} height="50" rx="10" />
              <text className="w-name" x={X(i) + W / 2} y="129">{a.wrap}</text>
              <text className="w-sub" x={X(i) + W / 2} y="147">{a.wrapSub}</text>
              <line className="strike" x1={X(i) + 20} y1="124" x2={X(i) + W - 20} y2="124" pathLength="1" />
              <g className="tag cut"><rect x={X(i) + W - 100} y="97" width="94" height="21" rx="10.5" /><text x={X(i) + W - 53} y="112">✕ Removed</text></g>
            </g>
          ))}

          {/* Where the marker points: the Flutter app, and the three React Native apps */}
          <rect className="sb-hit" x={X(0)} y="4" width={W} height="206" data-mark="sb-card-food" />
          <rect className="sb-hit" x={X(1)} y="4" width={X(3) + W - X(1)} height="206" data-mark="sb-cards-rn" />
          <rect className="sb-hit" x={X(1)} y="158" width={X(3) + W - X(1)} height="80" data-mark="sb-slots-pkg" />

          {/* The new shell: a place for each part (Food has no tab), and what every part shares */}
          <g className="shell">
            <rect className="shell-frame" x="6" y="122" width="948" height="176" rx="18" />
            <text className="shell-name" x="940" y="146" data-mark="sb-shell"><tspan className="nm">{shell.name}</tspan>{`  ${shell.about}`}</text>
            {apps.map((a, i) => (
              <g key={a.app} className="slot">
                <rect x={X(i)} y="158" width={W} height="80" rx="12" />
                <text x={X(i) + W / 2} y="203">{a.slot || `${appById[a.app].name} tab`}</text>
              </g>
            ))}
            {apps.map((a, i) => a.how === 'web' && (
              <g key={a.app} className="webview" data-app={a.app} data-mark={`sb-web-${a.app}`}>
                <rect className="wv" x={X(i)} y="158" width={W} height="80" rx="12" />
                <rect className="wv-bar" x={X(i)} y="158" width={W} height="20" rx="12" />
                <rect className="wv-bar" x={X(i)} y="168" width={W} height="10" />
                <text className="wv-url" x={X(i) + W / 2} y="172">{a.url}</text>
                <text className="wv-name" x={X(i) + W / 2} y="205">{a.keep}</text>
                <text className="wv-sub" x={X(i) + W / 2} y="225">{TECH.build.webview}</text>
              </g>
            ))}
            <g className="chips" data-mark="sb-chips">
              {shell.parts.map((p, k) => (
                <g key={p} className={`chip ${p.includes('sdk') ? 'sdk' : ''}`} style={{ '--i': k }}>
                  <rect x={17 + k * 187.25} y="250" width="177" height="38" rx="10" />
                  <text x={17 + k * 187.25 + 88.5} y="274">{p}</text>
                </g>
              ))}
            </g>
          </g>

          {/* Food and Style stay on the web: Food's loads into the shell's web view, Style's into its package's */}
          <g className="band" data-mark="sb-band">
            <rect x="11" y="5" width="470" height="99" rx="14" />
            <text x="24" y="22">{TECH.build.web}</text>
          </g>
          {apps.map((a, i) => a.site && (
            <g key={a.app} className="site" data-app={a.app}>
              <rect x={X(i) + 6} y="30" width={W - 12} height="68" rx="12" />
              <text className="k-name" x={X(i) + W / 2} y="59">{a.site}</text>
              <text className="k-sub" x={X(i) + W / 2} y="81">{a.url}</text>
            </g>
          ))}
          {apps.map((a, i) => a.url && (
            <g key={a.app} className="link" style={{ '--i': i }}>
              <line x1={X(i) + 36} y1="98" x2={X(i) + 36} y2="158" />
              <circle className="msg" cx={X(i) + 36} cy="98" r="4.5" />
              <text x={X(i) + 46} y="117">{TECH.build.runtime}</text>
            </g>
          ))}

          {/* What customers use: kept. Style, Perks and Scan move into their tabs as packages */}
          {apps.map((a, i) => (
            <g key={a.app} className={`keep ${a.how}`} data-app={a.app} data-mark={`sb-keep-${a.app}`} style={{ '--i': i }}>
              <rect x={X(i) + 6} y="30" width={W - 12} height="68" rx="12" />
              <text className="k-name" x={X(i) + W / 2} y="59">{a.keep}</text>
              <text className="k-sub a" x={X(i) + W / 2} y="81">{a.keepSub}</text>
              <text className="k-sub b" x={X(i) + W / 2} y="81">{a.how === 'web' ? a.url : `${a.pkg} · ${TECH.build.builtIn}`}</text>
              <g className="tag kept"><rect x={X(i) + W - 72} y="20" width="66" height="21" rx="10.5" /><text x={X(i) + W - 39} y="35">✓ Kept</text></g>
            </g>
          ))}

          {/* One app in the stores */}
          {ship.map((s, k) => (
            <g key={s.text} className={`ship-item ${s.gone ? 'gone' : ''}`} style={{ '--i': k }} data-mark={`sb-ship-${k}`}>
              <rect x={X(k)} y="308" width={W} height="36" rx="10" />
              <text x={X(k) + W / 2} y="331">{s.text}</text>
            </g>
          ))}
        </svg>
      </div>
      {explore && <p className="aside sb-caption" aria-live="polite"><b>{stage + 1}. {now.label}.</b> {now.text}</p>}
    </>
  );
}

const Code = ({ lines }) => <pre className="code"><code>{lines.join('\n')}</code></pre>;

/** Every team keeps its repo. The shell repo pulls their output into one build. */
export function Repos() {
  const { teams, how, shell } = TECH.repos;
  return (
    <div className="repos">
      <ol className="repo-teams">
        {teams.map((t, i) => (
          <li key={t.app} className={`repo-row ${t.how}`} data-app={t.app} style={{ '--i': i }} data-mark={`repo-${t.app}`}>
            <span className="repo-name"><AppIcon app={appById[t.app]} /><code>{t.repo}</code></span>
            <span className="repo-ships"><small>{t.ships}</small><code>{t.out}</code></span>
            <em>{how[t.how]}</em>
          </li>
        ))}
      </ol>
      <div className="repo-shell" style={{ '--i': 4 }}>
        <p className="repo-shell-head"><code>{shell.repo}</code><span>{shell.owner}</span></p>
        <Code lines={shell.code} />
        <ol className="repo-steps">{shell.steps.map((s, i) => <li key={s} style={{ '--i': i }}>{s}</li>)}</ol>
        <p className="repo-out" data-mark="repo-out">{shell.out.map((o) => <b key={o}>{o}</b>)}</p>
      </div>
    </div>
  );
}

/** What goes into the one app build, what is loaded at run time, and what is left out. */
export function Binary() {
  const { inside, outside, gone } = TECH.binary;
  const list = (items, offset) => items.map((b, i) => <li key={b.title} style={{ '--i': i + offset }}><b>{b.title}</b><span>{b.text}</span></li>);
  return (
    <div className="binary">
      <div className="bin-inside" data-mark="bin-inside">
        <h4>In the one .aab and .ipa</h4>
        <ol>{list(inside, 0)}</ol>
      </div>
      <div className="bin-outside" data-mark="bin-outside"><h4>Loaded at run time</h4><ul>{list(outside, 4)}</ul></div>
      <div className="bin-gone"><h4>Left out</h4><ul>{list(gone, 6)}</ul></div>
    </div>
  );
}

/** One SDK for the shell, called directly by packages and through messages by web views. */
export function Contract() {
  const { calls, native, web } = TECH.contract;
  const side = (s, k) => (
    <div className={`ct-side ct-${k}`} data-mark={`ct-${k}`}>
      <h4>{s.title}</h4>
      <p>{s.text}</p>
      <Code lines={s.code} />
    </div>
  );
  return (
    <div className="contract">
      {side(native, 'native')}
      <div className="ct-sdk" data-mark="ct-sdk">
        <h4><code>@shop/shell-sdk</code></h4>
        <p>What the shell offers every part</p>
        <ul>{calls.map((c, i) => <li key={c.call} style={{ '--i': i }}><code>{c.call}</code><span>{c.text}</span></li>)}</ul>
      </div>
      {side(web, 'web')}
    </div>
  );
}

function Tech({ demo }) {
  return (
    <>
      <ShellBuild />
      <ul className="options">
        {TECH.options.map((o, i) => (
          <li key={o.id} className={o.pick ? 'chosen' : ''} style={{ '--i': i }}>
            {o.pick && <span className="ribbon">Recommended</span>}
            <b>{o.title}</b>
            <span>{o.text}</span>
            <span className="good">+ {o.good}</span>
            <span className="bad">− {o.bad}</span>
          </li>
        ))}
      </ul>
      <div className="card-list">
        <h3>What happens to each app</h3>
        <table className="merge modules-table">
          <thead><tr><th scope="col">App</th><th scope="col">Today</th><th scope="col">Becomes</th><th scope="col">Reused</th><th scope="col">Removed</th></tr></thead>
          <tbody>
            {TECH.modules.map((m) => (
              <tr key={m.app}>
                <th scope="row"><span className="dot" data-app={m.app} />{appById[m.app].name}</th>
                <td data-label="Today">{m.today}</td><td data-label="Becomes"><b>{m.becomes}</b></td><td data-label="Reused">{m.reused}</td><td data-label="Removed">{m.removed}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="aside">{TECH.stack}</p>
      </div>
      <div className="card-list">
        <h3>Every team keeps its repo</h3>
        <Repos />
        <p className="aside">{TECH.repos.note}</p>
      </div>
      <div className="card-list">
        <h3>Inside the one .aab and .ipa</h3>
        <Binary />
      </div>
      <div className="card-list">
        <h3>How the shell talks to each part</h3>
        <Contract />
        <p className="aside">{TECH.contract.note}</p>
      </div>
      <div className="card-list">
        <h3>What makes it work</h3>
        <ul className="cards">
          {TECH.work.map((w, i) => <li key={w.title} style={{ '--i': i }}><b>{w.title}</b><span>{w.text}</span></li>)}
        </ul>
      </div>
      <div className="card-list">
        <h3>One login, one shell</h3>
        <ol className="flow">
          {TECH.login.map((l, i) => <li key={l.who} style={{ '--i': i }}><b>{l.who}</b><span>{l.text}</span></li>)}
        </ol>
        <p className="aside">In the one app, turn off <b>Shared sign-in</b> on the Food or Style step to see what happens without this. {demo.switches.sharedSignIn ? 'It is on now.' : 'It is off now.'}</p>
      </div>
    </>
  );
}

function Arch() {
  const [view, setView] = useState(calm() ? 'one' : 'today');
  useEffect(() => {
    if (calm()) return undefined;
    const timer = setTimeout(() => setView('one'), 1400);
    return () => clearTimeout(timer);
  }, []);
  return (
    <>
      <div className="toggle" role="group" aria-label="Show the architecture">
        <button aria-pressed={view === 'today'} onClick={() => setView('today')}>Today</button>
        <button aria-pressed={view === 'one'} onClick={() => setView('one')}>One app</button>
      </div>
      <div className="map-wrap">{view === 'today' ? <ArchToday /> : <ArchOne />}</div>
      <ul className="cards">
        {ARCH.map((p, i) => <li key={p.title} style={{ '--i': i }}><b>{p.title}</b><span>{p.text}</span></li>)}
      </ul>
    </>
  );
}

function ArchToday() {
  const x = (i) => 20 + i * 212;
  return (
    <svg className="map arch" viewBox="0 0 860 400" role="img" aria-label="Today: four apps, each with its own API and data, and a shared login">
      {APPS.map((a, i) => (
        <g key={a.id} className="pop" data-app={a.id} style={{ '--i': i }}>
          <path className="wire" d={`M${x(i) + 92} 116V160M${x(i) + 92} 206V250`} />
          <path className="wire dashed" d={`M${x(i) + 10} 116V330`} />
          <rect className="fill" x={x(i)} y="60" width="184" height="56" rx="12" />
          <text className="on" x={x(i) + 92} y="95">{a.name} app</text>
          <rect className="outline" x={x(i) + 20} y="160" width="164" height="46" rx="9" />
          <text x={x(i) + 102} y="189">{a.name} API</text>
          <rect className="outline" x={x(i) + 20} y="250" width="164" height="46" rx="9" />
          <text x={x(i) + 102} y="279">{a.name} data</text>
        </g>
      ))}
      <g className="pop" style={{ '--i': 4 }}>
        <rect className="login-bar" x="20" y="330" width="820" height="44" rx="10" />
        <text className="on light" x="430" y="358">One shared login</text>
      </g>
      <text className="arch-note" x="430" y="30">4 apps · 4 APIs · 4 data stores · 4 release schedules</text>
    </svg>
  );
}

const ARCH_SERVICES = [
  { id: 'login', label: 'Login', app: 'shell' }, { id: 'recs', label: 'Picks', app: 'recs' },
  { id: 'food', label: 'Food', app: 'food' }, { id: 'style', label: 'Style', app: 'style' },
  { id: 'perks', label: 'Perks', app: 'perks' }, { id: 'tills', label: 'Tills', app: 'scan' },
];

export function ArchOne() {
  const sx = (i) => 20 + i * 138;
  return (
    <svg className="map arch" viewBox="0 0 860 400" role="img" aria-label="One app: a shell with three packages and a web view, one app API, the existing services, an event stream and a data platform">
      <g className="pop" style={{ '--i': 0 }}>
        <rect className="one-app" x="20" y="14" width="820" height="80" rx="16" />
        <text className="on light big start" x="40" y="62">One app</text>
        {APPS.map((a, i) => (
          <g key={a.id} data-app={a.id}>
            <rect className="fill" x={190 + i * 160} y="30" width="146" height="48" rx="10" />
            <text className="on" x={263 + i * 160} y="60">{a.name}</text>
          </g>
        ))}
      </g>
      <path className="wire flow" d="M430 94V130" />
      <g className="pop" style={{ '--i': 1 }}>
        <rect className="api-box" data-mark="api" x="290" y="130" width="280" height="52" rx="12" />
        <text x="430" y="162">App API · one front door</text>
      </g>
      {ARCH_SERVICES.map((s, i) => (
        <g key={s.id} className="pop" data-app={s.app} style={{ '--i': 2 + i * 0.5 }}>
          <path className="wire flow" d={`M430 182C430 210 ${sx(i) + 62} 200 ${sx(i) + 62} 228`} />
          <rect className="fill" x={sx(i)} y="228" width="124" height="44" rx="9" />
          <text className="on" x={sx(i) + 62} y="256">{s.label}</text>
          <path className="wire thin" d={`M${sx(i) + 62} 272V300`} />
        </g>
      ))}
      <g className="pop" style={{ '--i': 6 }}>
        <rect className="stream" x="20" y="300" width="820" height="34" rx="17" />
        <text x="430" y="322">Event stream: perk activated, item scanned, added to bag…</text>
        <path className="wire flow" d="M430 334V352" />
        <rect className="platform" x="250" y="352" width="360" height="40" rx="10" />
        <text className="on light" x="430" y="377">Data platform → picks and analysis</text>
      </g>
    </svg>
  );
}

/* ---------- Act 4: make it better ---------- */

function Recs({ demo }) {
  const { data } = demo;
  return (
    <>
      <ol className="ladder">
        {RECS.ladder.map((r, i) => (
          <li key={r.title} className={r.tag === 'This demo' ? 'here' : ''} style={{ '--i': i, '--h': `${40 + i * 20}%` }}>
            <span className="rung" />
            {r.tag && <em>{r.tag}</em>}
            <b>{i + 1}. {r.title}</b>
            <span>{r.text}</span>
          </li>
        ))}
      </ol>
      <div className="detail">
        <div>{data && <Why why={data.why} name={data.customer.firstName} />}</div>
        <div className="card-list">
          <h3>Guardrails</h3>
          <ul className="needs">{RECS.guardrails.map((g) => <li key={g}>{g}</li>)}</ul>
        </div>
      </div>
    </>
  );
}

const PSEUDONYM = { maya: 'c-4f2a', owen: 'c-91d3', leila: 'c-07be' };
const EVENT_NAMES = { '/api/home': 'home_viewed', '/api/token': 'signed_in_by_shell', '/api/offer': 'perk_activated', '/api/scan': 'item_scanned', '/api/finish': 'shop_finished' };

function Data({ demo }) {
  const events = demo.log
    .filter((e) => (e.kind === 'call' && e.status === 200) || (e.kind === 'event' && ['added-to-bag', 'added-to-list'].includes(e.body.type)))
    .slice(0, 5)
    .map((e) => ({
      id: e.id,
      event: e.kind === 'call' ? EVENT_NAMES[e.path] : e.body.type.replaceAll('-', '_'),
      app: e.kind === 'event' ? (e.from.startsWith('Food') ? 'food' : 'style')
        : e.path === '/api/token' ? e.input.service
        : { '/api/scan': 'scan', '/api/finish': 'scan', '/api/offer': 'perks' }[e.path] || 'shell',
    }));
  return (
    <>
      <div className="map-wrap"><EventFlow /></div>
      <div className="measures">
        {DATA.measures.map((m, i) => <Measure key={m.label} m={m} i={i} />)}
      </div>
      <p className="aside note">Example targets, to show the kind of measure. Not real figures.</p>
      <div className="detail">
        <div className="card-list">
          <h3>Questions we can answer for the first time</h3>
          <ul className="needs">{DATA.questions.map((q) => <li key={q}>{q}</li>)}</ul>
        </div>
        <div className="card-list">
          <h3>Events from this demo, in one format</h3>
          <p className="aside lead">Each event carries a coded customer ID, never a name.</p>
          {events.length === 0 ? <p className="aside">Walk through the one app to see its events here.</p> : (
            <ul className="events">
              {events.map((e) => (
                <li key={e.id}><code>{`{ event: "${e.event}", app: "${e.app}", customer: "${PSEUDONYM[demo.customerId]}", consent: ${demo.switches.consent} }`}</code></li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
}

function Measure({ m, i }) {
  const [value, setValue] = useState(calm() ? m.to : m.from);
  useEffect(() => {
    if (calm()) return undefined;
    let raf;
    let start;
    const tick = (t) => {
      start ??= t + i * 150;
      const p = Math.max(0, Math.min(1, (t - start) / 1400));
      setValue(m.from + (m.to - m.from) * (1 - (1 - p) ** 3));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [m, i]);
  const fill = m.unit === '%' ? value : (value / m.from) * 100;
  return (
    <div className="measure" style={{ '--i': i }}>
      <span className="m-label">{m.label}</span>
      <em className="m-example">Example</em>
      <b>{Math.round(value)}{m.unit}</b>
      <span className="m-from">from {m.from}{m.unit}</span>
      <span className="m-bar"><i style={{ width: `${fill}%` }} /></span>
    </div>
  );
}

export function EventFlow() {
  const moving = !calm();
  const y = (i) => 40 + i * 58;
  const outs = [{ label: 'Picks', y: 60 }, { label: 'Dashboards', y: 130 }, { label: 'A/B tests', y: 200 }];
  return (
    <svg className="map flow-map" viewBox="0 0 860 260" role="img" aria-label="Events from the four apps’ parts flow into one stream and one data platform, which feeds picks, dashboards and tests">
      {APPS.map((a, i) => {
        const d = `M180 ${y(i)}C260 ${y(i)} 250 130 330 130`;
        return (
          <g key={a.id} data-app={a.id}>
            <path className="wire" d={d} />
            <rect className="fill" x="20" y={y(i) - 20} width="160" height="40" rx="10" />
            <text className="on" x="100" y={y(i) + 6}>{PART[a.id]}</text>
            {moving && [0, 1].map((k) => (
              <circle key={k} r="7" className="dot-move">
                <animateMotion dur="2.2s" begin={`${i * 0.4 + k * 1.1}s`} repeatCount="indefinite" path={d} />
              </circle>
            ))}
          </g>
        );
      })}
      <rect className="stream-box" x="330" y="100" width="170" height="60" rx="12" />
      <text className="on light" x="415" y="136">Event stream</text>
      <path className="wire" d="M500 130H560" />
      <rect className="platform-box" data-mark="platform" x="560" y="100" width="150" height="60" rx="12" />
      <text x="635" y="136">Data platform</text>
      {outs.map((o, k) => {
        const d = `M710 130C740 130 730 ${o.y} 760 ${o.y}`;
        return (
          <g key={o.label}>
            <path className="wire" d={d} />
            <rect className="out-box" x="760" y={o.y - 20} width="94" height="40" rx="9" />
            <text className="small-text" x="807" y={o.y + 5}>{o.label}</text>
            {moving && <circle r="6" className="dot-out"><animateMotion dur="1.6s" begin={`${k * 0.5}s`} repeatCount="indefinite" path={d} /></circle>}
          </g>
        );
      })}
    </svg>
  );
}

/** How each role works on one app, and the rhythm they share. */
export function Roles() {
  return (
    <div className="roles">
      <div className="role-cols">
        {UPKEEP.roles.map((r, i) => (
          <section key={r.id} className="role" data-role={r.id} style={{ '--i': i }}>
            <h4>{r.who}</h4>
            <small>{r.lead}</small>
            <ul>{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </section>
        ))}
      </div>
      <ol className="rhythm">
        {UPKEEP.rhythm.map((x, i) => (
          <li key={x.when} data-mark={`rhythm-${i}`} style={{ '--i': i + 3 }}><b>{x.when}</b><span>{x.what}</span></li>
        ))}
      </ol>
    </div>
  );
}

/** How a change reaches customers: three lanes by what it touches, and the weekly train for native changes. */
export function Releases() {
  const { lanes, train } = UPKEEP.releases;
  return (
    <div className="releases">
      <ol className="rel-lanes">
        {lanes.map((l, i) => (
          <li key={l.id} className={`rel-lane ${l.id}`} style={{ '--i': i }} data-mark={`lane-${l.id}`}>
            <span className="rel-what"><b>{l.what}</b><small>{l.who}</small></span>
            <span className="rel-path">{l.path.map((p) => <i key={p}>{p}</i>)}</span>
            <span className="rel-when" data-mark={`when-${l.id}`}><small>Customers have it</small><strong>{l.when}</strong></span>
            <span className="rel-undo"><small>If it goes wrong</small>{l.undo}</span>
          </li>
        ))}
      </ol>
      <div className="rel-train">
        <h4>The weekly train, for native changes</h4>
        <ol>
          {train.map((t, i) => (
            <li key={t.day} style={{ '--i': i }}><b>{t.day}</b><span data-mark={`train-${i}`}>{t.what}</span></li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function Upkeep() {
  return (
    <>
      <div className="teams">
        <div className="platform-team">
          <b>Platform team</b>
          <span>Shell · login · design system · app API · event stream · release tools</span>
        </div>
        <div className="team-row">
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
      <div className="card-list">
        <h3>Business, dev and QA</h3>
        <Roles />
      </div>
      <div className="card-list">
        <h3>How releases work across teams</h3>
        <Releases />
        <p className="aside">{UPKEEP.releases.note}</p>
      </div>
      <ul className="cards">
        {UPKEEP.practices.map((p, i) => <li key={p.title} style={{ '--i': i }}><b>{p.title}</b><span>{p.text}</span></li>)}
      </ul>
    </>
  );
}

/** What a two-day hackathon shows at the end, and what it builds and leaves out. */
export function Hackathon() {
  const { demo, build, fallbacks, skip } = HACKATHON;
  return (
    <div className="hack">
      <div className="hack-demo">
        <h4>The demo at the end of day 2</h4>
        <ol>
          {demo.map((d, i) => <li key={d.title} style={{ '--i': i }} data-mark={`hk-demo-${i}`}><i>{i + 1}</i><b>{d.title}</b><span>{d.text}</span></li>)}
        </ol>
      </div>
      <div className="hack-build"><h4>We build</h4><ul>{build.map((x, i) => <li key={x} style={{ '--i': i }}>{x}</li>)}</ul></div>
      <div className="hack-fallback"><h4>If access is late</h4><ul>{fallbacks.map((x, i) => <li key={x} style={{ '--i': i }}>{x}</li>)}</ul></div>
      <div className="hack-skip" data-mark="hk-skip"><h4>We leave out, on purpose</h4><ul>{skip.map((x, i) => <li key={x} style={{ '--i': i }}>{x}</li>)}</ul></div>
    </div>
  );
}

/** Who does what in the two days, and what we know at the end. */
export function HackathonPlan() {
  const { slots, squads, checkpoints, learn } = HACKATHON;
  const [open, setOpen] = useState(null);
  return (
    <div className={`hack-plan ${open ? 'has-open' : ''}`}>
      <div className="hp-grid" role="table" aria-label="What each developer does in the two days">
        <div className="hp-row hp-head" role="row"><span role="columnheader">Developer <small>click for tasks</small></span>{slots.map((t) => <span key={t} role="columnheader">{t}</span>)}</div>
        {squads.map((q, i) => {
          const on = open === q.id;
          return (
            <div key={q.id} className={`hp-dev ${on ? 'open' : ''}`} data-app={q.app} style={{ '--i': i }}>
              <div className="hp-row" role="row">
                <span role="rowheader">
                  <button className="hp-who" aria-expanded={on} aria-controls={`hp-tasks-${q.id}`} onClick={() => setOpen(on ? null : q.id)}>
                    <b>{q.who}</b><span>{q.role}</span><i aria-hidden="true">›</i>
                  </button>
                </span>
                {q.cells.map((c, k) => <span key={k} role="cell" className="hp-cell" data-mark={`hp-${q.id}-${k}`}>{c}</span>)}
              </div>
              {on && (
                <div className="hp-row hp-tasks" id={`hp-tasks-${q.id}`} role="row">
                  <span role="rowheader" className="hp-tasks-label">{q.who}’s tasks</span>
                  {q.tasks.map((list, k) => (
                    <ul key={k} role="cell" aria-label={slots[k]}>{list.map((t, n) => <li key={t} style={{ '--n': n + k }}>{t}</li>)}</ul>
                  ))}
                </div>
              )}
            </div>
          );
        })}
        <div className="hp-row hp-check" role="row" style={{ '--i': squads.length }}>
          <span role="rowheader">Checkpoint</span>
          {checkpoints.map((c, k) => <span key={k} role="cell" data-mark={`hp-check-${k}`}>{c}</span>)}
        </div>
      </div>
      <div className="hp-learn" data-mark="hp-learn">
        <h4>What we will know at the end</h4>
        <ul>{learn.map((l, i) => <li key={l.title} style={{ '--i': i }}><b>{l.title}</b><span>{l.text}</span></li>)}</ul>
      </div>
    </div>
  );
}

function Roadmap() {
  return (
    <>
      <ol className="roadmap">
        {ROADMAP.map((r, i) => (
          <li key={r.title} style={{ '--i': i }}>
            <i>{i + 1}</i>
            <b>{r.title}</b>
            <span>{r.text}</span>
          </li>
        ))}
      </ol>
      <div className="card-list">
        <h3>Risks, and the plan for each</h3>
        <ul className="risks">
          {RISKS.map((r, i) => <li key={r.risk} style={{ '--i': i }}><b>{r.risk}</b><span>{r.plan}</span></li>)}
        </ul>
      </div>
      {HACKATHON.show && (
        <div className="card-list">
          <h3>Two days to prove it: a hackathon</h3>
          <Hackathon />
          <HackathonPlan />
          <p className="aside">{HACKATHON.note}</p>
        </div>
      )}
      <div className="finale">
        <p>Four apps become one</p>
        <ul>
          {['One download', 'One login', 'One list', 'One balance', 'One view of the customer'].map((x, i) => <li key={x} style={{ '--i': i }}>{x}</li>)}
        </ul>
      </div>
    </>
  );
}
