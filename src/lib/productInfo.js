/** Description and specs for the product page: admin text first, otherwise facts taken from the name / phone spec. */
export const parseSpecs = (text) => String(text || '').split('\n').map((l) => l.trim()).filter(Boolean)
  .map((l) => { const i = l.indexOf(':'); return i > 0 ? [l.slice(0, i).trim(), l.slice(i + 1).trim()] : ['', l]; });

export function autoSpecs(p) {
  const out = [];
  if (p.ph) {
    out.push(['Бренд', p.brand]);
    String(p.spec || '').split('·').map((x) => x.trim()).filter(Boolean).forEach((x) => {
      if (/[″"]/.test(x)) out.push(['Экран', x]);
      else if (/Мп/i.test(x)) out.push(['Камера', x]);
      else if (/мА/i.test(x)) out.push(['Аккумулятор', x]);
      else if (/ГБ|GB/i.test(x)) out.push(['Память', x]);
      else out.push(['Особенности', x]);
    });
    return out;
  }
  const n = p.n || '';
  const lens = n.match(/(\d)\s*объектив/i); if (lens) out.push(['Объективы', lens[1]]);
  const mp = n.match(/(\d+(?:\+\d+)?)\s*Мп/i); if (mp) out.push(['Разрешение', mp[1] + ' Мп']);
  const rot = n.match(/(\d{3})\s*°/); if (rot) out.push(['Поворот', rot[1] + '°']);
  const link = [/4G|SIM/i.test(n) && '4G (SIM-карта)', /(^|[^а-я])Wi[‑-]?Fi/i.test(n) && !/без Wi/i.test(n) && 'Wi‑Fi'].filter(Boolean);
  if (link.length) out.push(['Подключение', link.join(', ')]);
  return out;
}

export const specsOf = (p) => (p.specs ? parseSpecs(p.specs) : autoSpecs(p));
