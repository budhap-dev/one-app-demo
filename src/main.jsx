import { useCallback, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
// First, so the presentation's own styles, loaded by present.jsx, come after it.
import './styles.css';
import { useDemo } from './use-demo.js';
import { useTheme } from './theme.js';
import { Phone } from './phone.jsx';
import { Controls, Panel } from './panel.jsx';
import { Presentation, beatInAddress } from './present.jsx';

const small = window.matchMedia('(max-width: 859px)');

// The demo opens on the presentation, unless the address names a step to explore, such as #plan.
// On a phone it opens on Explore, which is built for small screens.
const startMode = () => {
  if (beatInAddress() !== null) return 'present';
  return location.hash.length > 1 || small.matches ? 'explore' : 'present';
};

function App() {
  const [mode, setMode] = useState(startMode);
  const [beat, setBeat] = useState(() => beatInAddress() ?? 0);
  const demo = useDemo({ syncAddress: mode === 'explore' });
  const theme = useTheme();
  const [isSmall, setIsSmall] = useState(small.matches);
  const [sheet, setSheet] = useState(false);
  const toggle = useRef(null);

  useEffect(() => {
    const onChange = () => setIsSmall(small.matches);
    small.addEventListener('change', onChange);
    return () => small.removeEventListener('change', onChange);
  }, []);

  // A typed or pasted address such as #present/12 jumps the presentation there.
  useEffect(() => {
    const onHash = () => {
      const n = beatInAddress();
      if (n !== null) { setBeat(n); setMode('present'); } else if (location.hash.length > 1) setMode('explore');
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const { goTo } = demo;
  const explore = useCallback((step) => { goTo(step); setMode('explore'); }, [goTo]);
  const present = useCallback(() => setMode('present'), []);

  if (mode === 'present') {
    return <Presentation demo={demo} theme={theme} index={beat} setIndex={setBeat} onExplore={explore} />;
  }
  if (isSmall) {
    return (
      <div className="mobile" data-act={demo.step.act}>
        <div className="mobile-bar">
          <span>Demo</span>
          <button ref={toggle} aria-expanded={sheet} onClick={() => setSheet(!sheet)}>{sheet ? 'Back to the app' : 'Under the hood'}</button>
        </div>
        <div className="mobile-app" hidden={sheet}><Phone demo={demo} /></div>
        {sheet && <div className="mobile-sheet"><Panel demo={demo} /><Controls demo={demo} theme={theme} onPresent={present} /></div>}
      </div>
    );
  }
  return (
    <div className="stage" data-act={demo.step.act}>
      <Controls demo={demo} theme={theme} onPresent={present} />
      <div className="plinth"><Phone demo={demo} /></div>
      <Panel demo={demo} />
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
