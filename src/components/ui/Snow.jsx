import { useEffect, useRef } from 'react';
import { useApp } from '@/context/AppContext.jsx';
import { reduceMotion } from '@/lib/util.js';
import { useSeason } from '@/services/season.js';

const PETALS = ['#ffd3e0', '#ffe9f0', '#ffc2d4'];
const LEAVES = ['#f59e0b', '#ea580c', '#dc2626', '#eab308'];

export default function Snow() {
  const ref = useRef(null);
  const { S } = useApp();
  const on = useRef(S.snowOn);
  on.current = S.snowOn;
  const season = useSeason();
  const kind = useRef(season);
  kind.current = season;
  useEffect(() => {
    if (reduceMotion()) return;
    const cv = ref.current, cx = cv.getContext('2d');
    let fl = [], raf = 0;
    const rs = () => {
      const d = Math.min(devicePixelRatio || 1, 2);
      cv.width = innerWidth * d; cv.height = innerHeight * d; cx.setTransform(d, 0, 0, d, 0, 0);
      fl = [...Array(Math.round(Math.min(110, innerWidth / 12)))].map(() => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: Math.random() * 2 + 0.6, s: Math.random() * 0.6 + 0.25, w: Math.random() * 6, o: Math.random() * 0.5 + 0.35 }));
    };
    const tick = () => {
      cx.clearRect(0, 0, innerWidth, innerHeight);
      const k = kind.current;
      if (on.current && k !== 'off') {
        const light = document.documentElement.classList.contains('light');
        fl.forEach((p, i) => {
          const up = k === 'summer';
          p.y += up ? -p.s : p.s * (k === 'winter' ? 1 : 1.3); p.w += 0.01; p.x += Math.sin(p.w) * (k === 'winter' || up ? 0.35 : 1);
          if (p.y > innerHeight + 12) { p.y = -12; p.x = Math.random() * innerWidth; }
          if (p.y < -12) { p.y = innerHeight + 12; p.x = Math.random() * innerWidth; }
          if ((k === 'spring' || k === 'autumn') && i % 2) return; // fewer, bigger petals and leaves
          cx.globalAlpha = p.o;
          if (k === 'winter') { cx.fillStyle = light ? '#8aa0c4' : '#fff'; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 7); cx.fill(); }
          else if (up) { cx.strokeStyle = light ? '#2f8fd8' : '#9fd8ff'; cx.lineWidth = 1; cx.beginPath(); cx.arc(p.x, p.y, p.r * 2.2, 0, 7); cx.stroke(); }
          else {
            const col = k === 'spring' ? PETALS : LEAVES, size = p.r * (k === 'spring' ? 1.9 : 2.8) + 2;
            cx.fillStyle = k === 'spring' && light ? '#f48fb1' : col[i % col.length];
            cx.beginPath(); cx.ellipse(p.x, p.y, size, size * 0.55, p.w * 2 + i, 0, 7); cx.fill();
          }
        });
      }
      raf = requestAnimationFrame(tick);
    };
    rs(); addEventListener('resize', rs); tick();
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', rs); };
  }, []);
  return <canvas id="snow" ref={ref} aria-hidden="true" />;
}
