export const WA = '996505080817';
export const wa = (t) => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t);
export const fmt = (n) => Number(n || 0).toLocaleString('ru-RU').replace(/\s/g, ' ') + ' сом';
export const phoneOk = (v) => (v || '').replace(/\D/g, '').length === 12;
export const formatKg = (v) => {
  let d = (v || '').replace(/\D/g, '');
  if (d.startsWith('996')) d = d.slice(3); else if (d.startsWith('0')) d = d.slice(1);
  d = d.slice(0, 9);
  return '+996 ' + [d.slice(0, 3), d.slice(3, 6), d.slice(6, 9)].filter(Boolean).join(' ');
};
export const LS = {
  get: (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* ignore */ } },
};
export const reduceMotion = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
