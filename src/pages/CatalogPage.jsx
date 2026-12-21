import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useApp } from '@/context/AppContext.jsx';
import { translate } from '@/lib/i18n.js';
import { CAT } from '@/data/catalog.js';
import { ACC_SUBS } from '@/components/panels/AccPanel.jsx';
import Chrome from '@/components/layout/Chrome.jsx';
import Header from '@/components/layout/Header.jsx';
import Footer from '@/components/layout/Footer.jsx';
import CartPanel from '@/components/panels/CartPanel.jsx';
import CalcPanel from '@/components/panels/CalcPanel.jsx';
import InfoPanel from '@/components/panels/InfoPanel.jsx';
import ProductCard from '@/components/catalog/ProductCard.jsx';
import Icon from '@/components/ui/Icon.jsx';

const SORTS = [['pop', 'По популярности'], ['asc', 'Сначала дешевле'], ['desc', 'Сначала дороже'], ['name', 'По названию']];
const TAGS = [['', 'Все'], ['hit', 'Хиты'], ['new', 'Новинки'], ['sale', 'Скидки']];

/** /catalog — full product catalog with filters kept in the URL (?cat=&sub=&q=&tag=&sort=&min=&max=&stock=1). */
export default function CatalogPage() {
  const { S, t } = useApp();
  const [sp, setSp] = useSearchParams();
  const [open, setOpen] = useState(false);
  const cat = sp.get('cat') || '', sub = sp.get('sub') || '', q = (sp.get('q') || '').trim().toLowerCase();
  const tag = sp.get('tag') || '', sort = sp.get('sort') || 'pop', stock = sp.get('stock') === '1';
  const min = +sp.get('min') || 0, max = +sp.get('max') || 0;
  const set = (patch) => {
    const n = new URLSearchParams(sp);
    Object.entries(patch).forEach(([k, v]) => (v === '' || v == null || v === false ? n.delete(k) : n.set(k, v === true ? '1' : v)));
    setSp(n, { replace: true });
  };
  const [qIn, setQIn] = useState(sp.get('q') || '');
  useEffect(() => setQIn(sp.get('q') || ''), [sp]);
  useEffect(() => { document.title = (cat ? t(cat) + ' — ' : '') + t('Каталог') + ' | ELDIK.KG'; }, [cat, t]);

  const cats = useMemo(() => {
    const names = [...new Set([...CAT.map((c) => c[0]), ...S.P.map((p) => p.c)])];
    return names.map((n) => [n, S.P.filter((p) => p.c === n).length, CAT.find((c) => c[0] === n)?.[1] || 'package']).filter(([, k]) => k);
  }, [S.P]);

  const list = useMemo(() => {
    let r = S.P.map((p, i) => [p, i]).filter(([p]) =>
      (!cat || p.c === cat) && (!sub || p.sub === sub) && (!tag || p.t === tag || (tag === 'sale' && p.old)) &&
      (!stock || p.s) && (!min || p.pr >= min) && (!max || p.pr <= max) &&
      (!q || (p.n + ' ' + p.c + ' ' + p.a + ' ' + translate(p.n, 'en') + ' ' + translate(p.n, 'ky')).toLowerCase().includes(q)));
    if (sort === 'asc') r = [...r].sort((a, b) => a[0].pr - b[0].pr);
    if (sort === 'desc') r = [...r].sort((a, b) => b[0].pr - a[0].pr);
    if (sort === 'name') r = [...r].sort((a, b) => t(a[0].n).localeCompare(t(b[0].n)));
    return r;
  }, [S.P, cat, sub, tag, stock, min, max, q, sort, t]);

  const active = [cat && [t(cat), { cat: '', sub: '' }], sub && [t(ACC_SUBS[sub]?.[0] || sub), { sub: '' }], q && ['«' + sp.get('q') + '»', { q: '' }],
    tag && [t(TAGS.find((x) => x[0] === tag)?.[1] || tag), { tag: '' }], stock && [t('В наличии'), { stock: '' }],
    (min || max) && [(min || 0) + '–' + (max || '∞') + ' сом', { min: '', max: '' }]].filter(Boolean);

  return (
    <>
      <Chrome />
      <Header />
      <main className="catpage">
        <div className="wrap">
          <nav className="crumbs" aria-label="breadcrumb">
            <Link to="/">{t('Главная')}</Link><Icon n="chevron-right" className="i" />
            {cat ? <><Link to="/catalog">{t('Каталог')}</Link><Icon n="chevron-right" className="i" /><span>{t(cat)}</span></> : <span>{t('Каталог')}</span>}
          </nav>
          <div className="cat-head">
            <h1>{cat ? t(cat) : q ? t('Результаты поиска') : t('Каталог товаров')}</h1>
            <span className="cnt">{list.length} {t('товаров')}</span>
          </div>

          <div className="cat-layout">
            <aside className={'filters' + (open ? ' open' : '')}>
              <div className="f-top"><b>{t('Фильтры')}</b><button className="x" onClick={() => setOpen(false)} aria-label={t('Закрыть')}><Icon n="x" className="i" /></button></div>
              <div className="fg">
                <h4>{t('Категории')}</h4>
                <button className={!cat ? 'on' : ''} onClick={() => set({ cat: '', sub: '' })}><Icon n="layout-grid" className="i" /><span>{t('Все товары')}</span><em>{S.P.length}</em></button>
                {cats.map(([n, k, ic]) => (
                  <button key={n} className={cat === n ? 'on' : ''} onClick={() => set({ cat: n, sub: '' })}><Icon n={ic} className="i" /><span>{t(n)}</span><em>{k}</em></button>
                ))}
              </div>
              {cat === 'Аксессуары' && (
                <div className="fg">
                  <h4>{t('Тип')}</h4>
                  <div className="chips">
                    <button className={!sub ? 'on' : ''} onClick={() => set({ sub: '' })}>{t('Все')}</button>
                    {Object.entries(ACC_SUBS).map(([k, [l]]) => <button key={k} className={sub === k ? 'on' : ''} onClick={() => set({ sub: k })}>{t(l)}</button>)}
                  </div>
                </div>
              )}
              <div className="fg">
                <h4>{t('Цена, сом')}</h4>
                <div className="price-in">
                  <input type="number" inputMode="numeric" min="0" placeholder={t('от')} defaultValue={min || ''} key={'min' + min} onBlur={(e) => set({ min: e.target.value })} onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()} />
                  <span>—</span>
                  <input type="number" inputMode="numeric" min="0" placeholder={t('до')} defaultValue={max || ''} key={'max' + max} onBlur={(e) => set({ max: e.target.value })} onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()} />
                </div>
                <div className="chips">
                  {[[0, 3000], [3000, 10000], [10000, 50000], [50000, 0]].map(([a, b]) => (
                    <button key={a + '-' + b} className={min === a && max === b ? 'on' : ''} onClick={() => set({ min: a || '', max: b || '' })}>{b ? (a ? a / 1000 + '–' : t('до') + ' ') + b / 1000 + 'k' : t('от') + ' ' + a / 1000 + 'k'}</button>
                  ))}
                </div>
              </div>
              <div className="fg">
                <h4>{t('Подборки')}</h4>
                <div className="chips">{TAGS.map(([k, l]) => <button key={k} className={tag === k ? 'on' : ''} onClick={() => set({ tag: k })}>{t(l)}</button>)}</div>
                <label className="chk"><input type="checkbox" checked={stock} onChange={(e) => set({ stock: e.target.checked })} /> {t('Только в наличии')}</label>
              </div>
              <button className="btn f-apply" onClick={() => setOpen(false)}>{t('Показать')} {list.length}</button>
            </aside>
            <div className="f-scrim" onClick={() => setOpen(false)} />

            <section className="cat-main">
              <div className="toolbar">
                <form className="cat-search" onSubmit={(e) => { e.preventDefault(); set({ q: qIn.trim() }); }}>
                  <Icon n="search" className="i" />
                  <input value={qIn} onChange={(e) => setQIn(e.target.value)} placeholder={t('Поиск в каталоге')} aria-label={t('Поиск')} />
                </form>
                <button className="f-btn" onClick={() => setOpen(true)}><Icon n="layers" className="i" />{t('Фильтры')}{active.length ? <b>{active.length}</b> : null}</button>
                <select value={sort} onChange={(e) => set({ sort: e.target.value === 'pop' ? '' : e.target.value })} aria-label={t('Сортировка')}>
                  {SORTS.map(([k, l]) => <option key={k} value={k}>{t(l)}</option>)}
                </select>
              </div>
              {active.length ? (
                <div className="active-f">
                  {active.map(([l, patch]) => <button key={l} onClick={() => set(patch)}>{l}<Icon n="x" className="i" /></button>)}
                  <button className="clr" onClick={() => setSp({}, { replace: true })}>{t('Сбросить всё')}</button>
                </div>
              ) : null}
              {list.length ? (
                <div className="grid-p">{list.map(([p, i]) => <ProductCard key={p.a} p={p} i={i} />)}</div>
              ) : (
                <div className="cat-empty"><Icon n="search" className="i" /><b>{t('Ничего не найдено.')}</b><button className="btn" onClick={() => setSp({}, { replace: true })}>{t('Сбросить фильтры')}</button></div>
              )}
              <p className="note">{t('Цены ориентировочные — уточняйте в WhatsApp.')}</p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
      <CartPanel />
      <CalcPanel />
      <InfoPanel />
    </>
  );
}
