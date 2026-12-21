import { I18N, RULES } from './i18n-dict.js';

export const LI = { ru: 0, en: 1, ky: 2 };
const byValue = new Map();
for (const row of Object.values(I18N)) for (const v of row) if (!byValue.has(v)) byValue.set(v, row);

export function addTranslations(map) {
  for (const [k, row] of Object.entries(map)) { I18N[k] = row; for (const v of row) byValue.set(v, row); }
}

/** Текстти тандалган тилге которот (ru / en / ky). */
export function translate(text, lang) {
  if (text == null || text === '') return text;
  const k = String(text).trim();
  let row = I18N[k] || byValue.get(k);
  if (!row) {
    for (const [re, f] of RULES) { const m = k.match(re); if (m) { row = f(m); break; } }
  }
  return row ? row[LI[lang] ?? 0] : text;
}
