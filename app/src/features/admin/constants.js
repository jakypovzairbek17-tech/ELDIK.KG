import { CAT } from '@/data/catalog.js';

/** Shared admin constants and formatters. */
export const CATS = [...CAT.map((c) => c[0]), 'Аксессуары'].filter((v, i, a) => a.indexOf(v) === i);
export const SUBS = [['case', 'Чехолдор'], ['glass', 'Коргоочу айнек'], ['charger', 'Кубаттагычтар'], ['headphones', 'Кулакчындар'], ['cable', 'Кабелдер'], ['powerbank', 'Повербанктар']];
export const TAGS = [['', '—'], ['hit', 'Хит'], ['new', 'Жаңы'], ['sale', 'Арзандатуу']];
export const BRANDS = [['ip', 'iPhone'], ['sm', 'Samsung'], ['rd', 'Redmi / Xiaomi']];
export const KINDS = [['base', 'Жөнөкөй'], ['pro', 'Pro'], ['max', 'Pro Max / Ultra']];
export const OST = [['new', 'Жаңы'], ['confirmed', 'Ырасталды'], ['shipped', 'Жөнөтүлдү'], ['done', 'Бүттү'], ['cancelled', 'Жокко чыгарылды']];
export const LST = [['new', 'Жаңы'], ['called', 'Чалынды'], ['done', 'Бүттү']];
export const som = (n) => (n == null ? '' : Number(n).toLocaleString('ru-RU').replace(/,/g, ' ') + ' сом');
export const dt = (s) => new Date(s).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
export const waLink = (p) => 'https://wa.me/' + String(p || '').replace(/\D/g, '');
export const PALETTE = ['#14b8a6', '#2563eb', '#f59e0b', '#8b5cf6', '#ef4444', '#22c55e', '#0ea5e9', '#64748b'];
