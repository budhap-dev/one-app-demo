import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { useDemo } from './use-demo.js';
import { useTheme } from './theme.js';
import { Phone } from './phone.jsx';
import { Controls, Panel } from './panel.jsx';
import './styles.css';

const small = window.matchMedia('(max-width: 859px)');

function App() {
  const demo = useDemo();
  const theme = useTheme();
  const [isSmall, setIsSmall] = useState(small.matches);
  const [sheet, setSheet] = useState(false);
  const toggle = useRef(null);

  useEffect(() => {
    const onChange = () => setIsSmall(small.matches);
    small.addEventListener('change', onChange);
    return () => small.removeEventListener('change', onChange);
  }, []);

  if (isSmall) {
    return (
      <div className="mobile" data-act={demo.step.act}>
        <div className="mobile-bar">
          <span>Demo</span>
          <button ref={toggle} aria-expanded={sheet} onClick={() => setSheet(!sheet)}>{sheet ? 'Back to the app' : 'Under the hood'}</button>
        </div>
        <div className="mobile-app" hidden={sheet}><Phone demo={demo} /></div>
        {sheet && <div className="mobile-sheet"><Panel demo={demo} /><Controls demo={demo} theme={theme} /></div>}
      </div>
    );
  }
  return (
    <div className="stage" data-act={demo.step.act}>
      <Controls demo={demo} theme={theme} />
      <div className="plinth"><Phone demo={demo} /></div>
      <Panel demo={demo} />
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
