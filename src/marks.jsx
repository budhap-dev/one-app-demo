// Marker annotations for the presentation: hand-drawn circles, underlines, arrows and notes.
// Each mark points at an element with a matching data-mark. They draw themselves in order,
// and follow their targets if the layout changes, the window resizes or the phone scrolls.
import { useEffect, useState } from 'react';

/** Notes shrink a little on smaller screens, such as a 1280 by 720 projector. */
const noteSize = () => Math.round(Math.max(24, Math.min(30, window.innerWidth / 48)));

/** A repeatable random sequence, so a mark looks the same every time it is drawn. */
function seeded(text) {
  let h = 2166136261;
  for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

const f = (n) => n.toFixed(1);

/** A smooth path through the points. */
function smooth(pts) {
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i]; const p1 = pts[i]; const p2 = pts[i + 1]; const p3 = pts[i + 2] || p2;
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}

/** A loose loop around the box, overshooting its start the way a marker does. */
function loop(r, rnd) {
  const cx = r.x + r.w / 2; const cy = r.y + r.h / 2;
  const rx = r.w / 2 + 16 + r.w * 0.05; const ry = r.h / 2 + 13 + r.h * 0.1;
  const start = -Math.PI * 0.75 + rnd() * 0.5;
  const turn = Math.PI * 2 * (1.1 + rnd() * 0.06);
  const phase = rnd() * 6;
  const pts = [];
  for (let k = 0; k <= 40; k++) {
    const t = k / 40; const a = start + turn * t;
    const wobble = 1 + 0.035 * Math.sin(a * 3 + phase) - 0.06 * t;
    pts.push([cx + Math.cos(a) * rx * wobble, cy + Math.sin(a) * ry * wobble]);
  }
  return { d: smooth(pts), rx, ry };
}

function underline(r, rnd) {
  const y = r.y + r.h + 7;
  const pts = [0, 0.3, 0.65, 1].map((t, k) => [r.x - 6 + (r.w + 14) * t, y + (k % 2 ? 2 : -1) * (1 + rnd() * 2) + t * 3]);
  return { d: smooth(pts) };
}

/** A curly bracket over the box, with its point in the middle, for a note about a group. */
function brace(r, rnd) {
  const y = r.y - 12; const cx = r.x + r.w / 2; const j = () => (rnd() - 0.5) * 3;
  const left = [[r.x + 4, y + 2], [r.x + 18, y - 9 + j()], [cx - 26, y - 11 + j()], [cx - 6, y - 15], [cx, y - 24]];
  const right = [[cx + 6, y - 15], [cx + 26, y - 11 + j()], [r.x + r.w - 18, y - 9 + j()], [r.x + r.w - 4, y + 2]];
  return { d: `${smooth(left)}${smooth([[cx, y - 24], ...right]).replace(/^M[^C]*/, '')}`, peak: y - 24 };
}

function arrow(from, to, rnd) {
  const mx = (from[0] + to[0]) / 2; const my = (from[1] + to[1]) / 2;
  const dx = to[0] - from[0]; const dy = to[1] - from[1];
  const bend = (rnd() > 0.5 ? 1 : -1) * 0.22;
  const c = [mx - dy * bend, my + dx * bend];
  const a = Math.atan2(to[1] - c[1], to[0] - c[0]);
  const head = (s) => `M${f(to[0] - 17 * Math.cos(a + s))} ${f(to[1] - 17 * Math.sin(a + s))}L${f(to[0])} ${f(to[1])}`;
  return { line: `M${f(from[0])} ${f(from[1])}Q${f(c[0])} ${f(c[1])} ${f(to[0])} ${f(to[1])}`, head: `${head(0.5)}${head(-0.5)}` };
}

/** Works out where everything goes, in the coordinates of the beat. */
function layout(mark, r, size, ns) {
  const LINE = ns * 1.05;
  const rnd = seeded(mark.target + (mark.note || ''));
  const shape = mark.shape === 'circle' ? loop(r, rnd)
    : mark.shape === 'underline' ? underline(r, rnd)
      : mark.shape === 'brace' ? brace(r, rnd) : null;
  if (!mark.note) return { shape };

  const lines = mark.note.split('\n');
  const textW = Math.max(...lines.map((l) => l.length)) * ns * 0.42;
  const textH = lines.length * LINE;
  // A brace carries its note on its point, with no arrow.
  if (mark.shape === 'brace') {
    const x = Math.min(Math.max(r.x + r.w / 2 - textW / 2, 12), size.w - textW - 12);
    return { shape, note: { x, y: shape.peak - 10 - textH, lines, ns } };
  }
  const cx = r.x + r.w / 2; const cy = r.y + r.h / 2;
  const padX = mark.shape === 'circle' ? shape.rx - r.w / 2 + 4 : 10;
  const padY = mark.shape === 'circle' ? shape.ry - r.h / 2 + 4 : mark.shape === 'underline' ? 16 : 10;
  const { side = 'right', dx = 0, dy = 0 } = mark;
  const clampX = (x, w) => Math.min(Math.max(x, 12), size.w - w - 12);
  const clampY = (y) => Math.min(Math.max(y, 12), size.h - textH - 6);

  let to; let from; let x; let y; let anchor;
  if (side === 'right' || side === 'left') {
    const right = side === 'right';
    to = [right ? r.x + r.w + padX : r.x - padX, cy];
    x = clampX(right ? to[0] + 58 + dx : to[0] - 58 - textW + dx, textW);
    y = clampY(cy - textH / 2 - 26 + dy);
    anchor = 'start';
    from = [right ? x - 8 : x + textW + 8, y + LINE * 0.55];
  } else {
    const top = side === 'top';
    to = [cx + dx * 0.25, top ? r.y - padY : r.y + r.h + padY];
    x = clampX(cx + dx - textW / 2, textW);
    const want = top ? to[1] - 62 - textH + dy : to[1] + 50 + dy;
    y = clampY(want);
    // On a short screen there may be no room above or below. A note pushed
    // back over its own circle or underline would hide it, so it is left out.
    if (y !== want && shape) {
      const [mx0, mx1] = mark.shape === 'circle' ? [cx - shape.rx, cx + shape.rx] : [r.x, r.x + r.w];
      const [my0, my1] = mark.shape === 'circle' ? [cy - shape.ry, cy + shape.ry] : [r.y + r.h, r.y + r.h + padY];
      if (x < mx1 && x + textW > mx0 && y < my1 && y + textH > my0) return { shape };
    }
    anchor = 'start';
    from = [x + textW / 2, top ? y + textH + 4 : y - 6];
  }
  return { shape, arrow: arrow(from, to, rnd), note: { x, y, lines, anchor, ns } };
}

/** Draws the beat's marks once it has settled, then keeps them on their targets. */
export function Marks({ marks = [], root, wait = 900 }) {
  const [placed, setPlaced] = useState(null);

  useEffect(() => {
    const el = root.current;
    if (!el || marks.length === 0) return undefined;
    let timer;
    const measure = () => {
      const box = el.getBoundingClientRect();
      const size = { w: box.width, h: box.height };
      const ns = noteSize();
      setPlaced({
        size,
        items: marks.map((m) => {
          const target = el.querySelector(`[data-mark="${m.target}"]`);
          if (!target) return null;
          const t = target.getBoundingClientRect();
          if (t.width === 0 && t.height === 0) return null;
          return layout(m, { x: t.left - box.left, y: t.top - box.top, w: t.width, h: t.height }, size, ns);
        }),
      });
    };
    const later = () => { clearTimeout(timer); timer = setTimeout(measure, 120); };
    const start = setTimeout(measure, wait);
    const watch = new MutationObserver(later);
    const resize = new ResizeObserver(later);
    // Start watching only once the beat has settled, so its own animations don't redraw the marks early.
    const begin = setTimeout(() => {
      watch.observe(el, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class'] });
      resize.observe(el);
      el.addEventListener('scroll', later, true);
    }, wait);
    return () => {
      clearTimeout(start); clearTimeout(begin); clearTimeout(timer);
      watch.disconnect(); resize.disconnect();
      el.removeEventListener('scroll', later, true);
    };
  }, [marks, root, wait]);

  if (!placed) return null;
  return (
    <svg className="marks" width={placed.size.w} height={placed.size.h} aria-hidden="true">
      {placed.items.map((m, i) => m && (
        <g key={marks[i].target} style={{ '--d': `${i * 0.9}s` }}>
          {m.shape && <path className="mk-line mk-shape" pathLength="1" d={m.shape.d} />}
          {m.arrow && <path className="mk-line mk-arrow" pathLength="1" d={m.arrow.line} />}
          {m.arrow && <path className="mk-line mk-head" pathLength="1" d={m.arrow.head} />}
          {m.note && (
            <text className="mk-note" x={m.note.x} y={m.note.y + m.note.ns * 0.8} style={{ fontSize: m.note.ns }}>
              {m.note.lines.map((l, k) => <tspan key={k} x={m.note.x} dy={k ? m.note.ns * 1.05 : 0}>{l}</tspan>)}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}
