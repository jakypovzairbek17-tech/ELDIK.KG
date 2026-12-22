/** Forgiving search: case/accents/hyphens ignored, every word must match, Russian/Kyrgyz brand spellings understood. */
const SYN = [
  [/iphone|айфон|aйфон|ифон|iphon|apple|эпл/g, 'iphone'],
  [/ноут|(^|\s)нот(?=\s|$)/g, ' note'],
  [/самсунг|самсун|samsun[g]?|галакси|galax[y]?/g, 'samsung galaxy'],
  [/редми|рэдми|redmi/g, 'redmi'],
  [/сяоми|ксиоми|шаоми|ксяоми|xiaomi|xiomi|сяо ми/g, 'xiaomi'],
  [/поко|poco/g, 'poco'],
  [/камер[а-яё]*/g, 'камер'],
  [/телефон[а-яё]*|смартфон[а-яё]*|(?<![a-z])phones?(?![a-z])/g, 'телефон'],
  [/про макс|promax/g, 'pro max'],
  [/(^|\s)про(?=\s|$)/g, '$1pro'],
  [/(^|\s)макс(?=\s|$)/g, '$1max'],
  [/ультра/g, 'ultra'],
  [/плюс/g, 'plus'],
  [/чехол[а-яё]*|кейс/g, 'чехол'],
  [/наушник[а-яё]*|кулакчын[а-яё]*|airpods|эйрподс/g, 'наушник'],
  [/зарядк[а-яё]*|зарядн[а-яё]*|кубаттагыч[а-яё]*/g, 'заряд'],
];
export const norm = (s) => {
  let v = String(s || '').toLowerCase().replace(/ё/g, 'е').replace(/[‐-‒–—‑\-_/.,()«»"'+]/g, ' ');
  SYN.forEach(([re, to]) => { v = v.replace(re, to); });
  return v.replace(/([a-zа-я])(\d)/g, '$1 $2').replace(/(\d)([a-zа-я])/g, '$1 $2').replace(/\s+/g, ' ').trim();
};
/** true when every word of `q` occurs in `hay`. */
export const matches = (hay, q) => {
  const h = ' ' + norm(hay) + ' ';
  return norm(q).split(' ').filter(Boolean).every((w) => (/^\d+$/.test(w) ? h.includes(' ' + w + ' ') : h.includes(w)));
};
