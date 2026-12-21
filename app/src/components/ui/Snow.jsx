import { useEffect, useRef } from 'react';
import { useApp } from '@/context/AppContext.jsx';
import { reduceMotion } from '@/lib/util.js';

export default function Snow() {
  const ref = useRef(null);
  const { S } = useApp();
  const on = useRef(S.snowOn);
  on.current = S.snowOn;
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
      if (on.current) {
        const light = document.documentElement.classList.contains('light');
        cx.fillStyle = light ? '#8aa0c4' : '#fff';
        for (const p of fl) {
          p.y += p.s; p.w += 0.01; p.x += Math.sin(p.w) * 0.35;
          if (p.y > innerHeight) { p.y = -4; p.x = Math.random() * innerWidth; }
          cx.globalAlpha = p.o; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 7); cx.fill();
        }
      }
      raf = requestAnimationFrame(tick);
    };
    rs(); addEventListener('resize', rs); tick();
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', rs); };
  }, []);
  return <canvas id="snow" ref={ref} aria-hidden="true" />;
}
