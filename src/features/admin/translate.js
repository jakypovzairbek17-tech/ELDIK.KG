/** Automatic RU / KY / EN translation of product texts (MyMemory, free public API — no key). */
const API = 'https://api.mymemory.translated.net/get';
const LANGS = ['ru', 'ky', 'en'];

export function detectLang(text) {
  const s = String(text || '').toLowerCase();
  if (/[ңөү]/.test(s)) return 'ky';
  if (/(^|\s)(жана|үчүн|менен|бар|эмес|жаңы|кепилдик|баасы|кубаттагыч|кулакчын)(?=\s|$|[.,:!])/.test(s)) return 'ky';
  const cyr = (s.match(/[а-яё]/g) || []).length, lat = (s.match(/[a-z]/g) || []).length;
  return cyr >= lat / 3 && cyr > 0 ? 'ru' : 'en';
}

/* the service accepts at most 500 bytes per request */
const chunks = (line) => {
  const out = [''];
  line.split(' ').forEach((w) => { const c = out[out.length - 1]; if ((c + ' ' + w).length > 220 && c) out.push(w); else out[out.length - 1] = c ? c + ' ' + w : w; });
  return out;
};

async function one(q, from, to) {
  const r = await fetch(`${API}?q=${encodeURIComponent(q)}&langpair=${from}|${to}`, { signal: AbortSignal.timeout(12000) });
  const j = await r.json();
  const out = j?.responseData?.translatedText;
  if (Number(j?.responseStatus) !== 200 || !out || /MYMEMORY WARNING/i.test(out)) throw new Error('translate failed');
  return out;
}

async function text(src, from, to) {
  const lines = [];
  for (const line of String(src).split('\n')) {
    if (!line.trim()) { lines.push(''); continue; }
    const parts = [];
    for (const c of chunks(line.trim())) parts.push(await one(c, from, to));
    lines.push(parts.join(' '));
  }
  return lines.join('\n');
}

/**
 * fields: { name: '…', description: '…' } → { src, name: {ru,ky,en}, … }.
 * `prev` is the stored value: unchanged texts are not translated again.
 */
export async function translateFields(fields, lang, prev) {
  const res = {}; let failed = false;
  const src = lang && lang !== 'auto' ? lang : detectLang(Object.values(fields).filter(Boolean).join(' '));
  res.src = src;
  for (const [k, v] of Object.entries(fields)) {
    if (!v) continue;
    if (prev?.[k] && prev.src === src && prev[k][src] === v && LANGS.every((l) => prev[k][l])) { res[k] = prev[k]; continue; }
    res[k] = { [src]: v };
    for (const to of LANGS.filter((l) => l !== src)) {
      try { res[k][to] = await text(v, src, to); } catch { failed = true; }
    }
  }
  return { i18n: res, failed };
}
