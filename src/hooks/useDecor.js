import { useEffect } from 'react';
import { reduceMotion } from '@/lib/util.js';

const PH = {
  ru: ['Wi‑Fi камера 3 объектив', 'iPhone 17 Pro', 'Камера на солнечной панели', 'Galaxy A56', 'Видеорегистратор 8 каналов', 'Redmi Note 15'],
  en: ['3-lens Wi‑Fi camera', 'iPhone 17 Pro', 'Solar camera', 'Galaxy A56', '8-channel recorder', 'Redmi Note 15'],
  ky: ['3 көздүү Wi‑Fi камера', 'iPhone 17 Pro', 'Күн панелдүү камера', 'Galaxy A56', '8 каналдуу регистратор', 'Redmi Note 15'],
};

/** Сайттын кооздук анимациялары: заставка, прокрутка тилкеси, толкун, жарык, пайда болуу, жазылып жаткан издөө. */
let splashSeen = false;
export default function useDecor(key) {
  useEffect(() => {
    const still = reduceMotion();
    const timers = [];
    const $ = (id) => document.getElementById(id);

    // splash
    timers.push(setTimeout(() => $('splash')?.classList.add('out'), splashSeen || key !== '/' ? 0 : still ? 200 : 1400));
    splashSeen = true;

    // scroll: progress bar, back-to-top, header shadow
    const onScroll = () => {
      const h = document.documentElement;
      const p = $('prog'); if (p) p.style.width = (scrollY / Math.max(1, h.scrollHeight - innerHeight)) * 100 + '%';
      $('toTop')?.classList.toggle('on', scrollY > 700);
      document.querySelector('header')?.classList.toggle('sc', scrollY > 10);
    };
    addEventListener('scroll', onScroll, { passive: true });

    // ripple on buttons
    const onDown = (e) => {
      const b = e.target.closest('.btn,.buy,.catbtn'); if (!b || still) return;
      const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height), c = document.createElement('span');
      c.className = 'rip'; c.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
      b.appendChild(c); setTimeout(() => c.remove(), 650);
    };
    document.addEventListener('pointerdown', onDown);

    // glow follows the pointer
    const onMove = (e) => {
      const g = e.target.closest('.glow,.pc,.ip,.phc,.so,.ac'); if (!g) return;
      const r = g.getBoundingClientRect();
      g.style.setProperty('--mx', e.clientX - r.left + 'px'); g.style.setProperty('--my', e.clientY - r.top + 'px');
    };
    document.addEventListener('pointermove', onMove, { passive: true });

    // hero parallax
    const hv = document.querySelector('.hero .slider');
    const onHero = (e) => {
      const r = hv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      hv.querySelectorAll('.vis').forEach((v) => { v.style.transform = `translate(${x * -18}px,${y * -12}px)`; });
    };
    if (hv && matchMedia('(pointer:fine)').matches && !still) hv.addEventListener('pointermove', onHero);

    // reveal on scroll
    let io = null, mo = null;
    if (!still && 'IntersectionObserver' in window) {
      io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
      const SEL = ['.sh', '.ben>div', '.brands', '.pc', '.phc', '.ip', '.bud', '.ct', '.ac', '.sell', '.steps>div', '.so', '.news', '.adr>*', '.sub', '.fc>div', '.promo'];
      const reveal = () => SEL.forEach((q) => document.querySelectorAll(q).forEach((el, i) => {
        if (el.dataset.rv) return; el.dataset.rv = '1';
        el.classList.add('rv'); el.style.setProperty('--d', (i % 6) * 0.07 + 's'); io.observe(el);
      }));
      reveal();
      let tm = 0; mo = new MutationObserver(() => { clearTimeout(tm); tm = setTimeout(reveal, 60); });
      mo.observe(document.body, { childList: true, subtree: true });
    }

    // typing search placeholder
    if (!still) {
      let i = 0, j = 0, del = false;
      const ty = () => {
        const q = $('q'); if (!q) return;
        if (document.activeElement === q || q.value) { timers.push(setTimeout(ty, 1500)); return; }
        const ph = PH[document.documentElement.lang] || PH.ru; const w = ph[i % ph.length];
        j += del ? -1 : 1; q.placeholder = w.slice(0, j) + (j < w.length && !del ? '|' : '');
        if (!del && j === w.length) { del = true; timers.push(setTimeout(ty, 1600)); return; }
        if (del && j === 0) { del = false; i++; }
        timers.push(setTimeout(ty, del ? 35 : 70));
      };
      timers.push(setTimeout(ty, 2200));
    }

    return () => {
      timers.forEach(clearTimeout);
      removeEventListener('scroll', onScroll);
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointermove', onMove);
      hv && hv.removeEventListener('pointermove', onHero);
      io && io.disconnect(); mo && mo.disconnect();
    };
  }, [key]);
}
