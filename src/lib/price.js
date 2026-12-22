import { fmt } from '@/lib/util.js';

/** Phones are priced as a range ("6–8 миң сом"): sums use the lower bound and are shown as "from". */
export const isRange = (txt) => /[–—-]\s*\d/.test(String(txt || ''));
export const phPrice = (txt) => {
  const m = String(txt || '').replace(/\s/g, '').match(/(\d+(?:[.,]\d+)?)/);
  if (!m) return 0;
  const v = parseFloat(m[1].replace(',', '.'));
  return Math.round(/миң|тыс/i.test(txt) ? v * 1000 : v);
};
/** "6 000 сом" or "от 6 000 сом" (translated prefix). */
export const money = (n, from, t) => (from ? t('от') + ' ' : '') + fmt(n);
