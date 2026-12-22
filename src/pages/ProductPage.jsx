import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useApp } from '@/context/AppContext.jsx';
import Chrome from '@/components/layout/Chrome.jsx';
import Header from '@/components/layout/Header.jsx';
import Footer from '@/components/layout/Footer.jsx';
import CalcPanel from '@/components/panels/CalcPanel.jsx';
import InfoPanel from '@/components/panels/InfoPanel.jsx';
import Icon from '@/components/ui/Icon.jsx';
import Raw from '@/components/ui/Raw.jsx';
import { svg } from '@/lib/renders.js';
import { money, isRange } from '@/lib/price.js';
import { specsOf } from '@/lib/productInfo.js';
import { fmt, wa } from '@/lib/util.js';

/** /product/:id — photo, price, description and specifications of one product or phone. */
export default function ProductPage() {
  const { id } = useParams();
  const { S, A, t } = useApp();
  const p = A.item(id);
  useEffect(() => { window.scrollTo(0, 0); }, [id]);
  useEffect(() => { if (p) document.title = p.n + ' | ELDIK.KG'; }, [p?.n]);
  // admin texts in the chosen language (translated on save); falls back to what was typed
  const own = (k) => p?.i18n?.[k]?.[S.lang];
  const desc = own('description') || p?.desc;
  const specs = p ? specsOf({ ...p, specs: own('specs') || p.specs }) : [];
  const range = p?.ph && isRange(p.pt);
  const price = !p ? '' : p.pr ? money(p.pr, range, t) : t('Баасын сураңыз');

  return (
    <>
      <Chrome />
      <Header />
      <main className="catpage prodpage">
        <div className="wrap">
          {!p ? (
            <div className="cat-empty">
              <Icon n="search" className="i" />
              <b>{t(S.catalogStatus === 'loading' ? 'Загрузка…' : 'Товар не найден.')}</b>
              <Link className="btn" to="/catalog">{t('Перейти в каталог')}</Link>
            </div>
          ) : (
            <>
              <nav className="crumbs" aria-label="breadcrumb">
                <Link to="/">{t('Главная')}</Link><Icon n="chevron-right" className="i" />
                <Link to={'/catalog?cat=' + encodeURIComponent(p.c)}>{t(p.c)}</Link><Icon n="chevron-right" className="i" />
                <span>{t(p.n)}</span>
              </nav>
              <div className="pd">
                <div className="pd-img">{p.img ? <img src={p.img} alt={t(p.n)} /> : <Raw html={svg(p.r)} />}</div>
                <div className="pd-main">
                  <h1>{t(p.n)}</h1>
                  <div className="pd-meta">
                    <span>{p.ph ? p.brand : t('Арт.') + ' ' + p.a}</span>
                    <span className={'stock' + (p.s === 0 ? ' no' : '')}>{t(p.s === 0 ? 'Под заказ' : 'В наличии')}</span>
                  </div>
                  <div className="pd-price"><b>{price}</b>{p.old ? <s>{fmt(p.old)}</s> : null}</div>
                  {range ? <p className="pd-note">{t('Цена зависит от памяти и цвета')}: {p.pt} сом</p> : null}
                  <div className="pd-act">
                    <button className={'oh-b pri' + (S.cart[id] ? ' in' : '')} onClick={(e) => A.toggleCart(id, e)}>
                      <Icon n={S.cart[id] ? 'check' : 'shopping-cart'} className="i" />{t(S.cart[id] ? 'В корзине' : 'В корзину')}
                    </button>
                    <button className="oh-b ghost" onClick={() => A.toggleFav(id)} aria-pressed={S.fav.includes(id)}>
                      <Icon n="heart" className="i" />{t(S.fav.includes(id) ? 'В избранном' : 'В избранное')}
                    </button>
                    <a className="oh-b wa" href={wa(`Здравствуйте! Интересует товар: ${p.n}`)} target="_blank" rel="noopener"><Icon n="message-circle" className="i" />WhatsApp</a>
                  </div>
                  <p className="pd-note"><Icon n="truck" className="i" />{t('Бесплатная доставка во все 7 областей')}</p>
                </div>
              </div>
              <section className="pd-sec">
                <h2>{t('Подробное описание')}</h2>
                <p className="pd-desc">{desc ? desc : `${t(p.n)}. ${t('Подробности о комплектации, гарантии и наличии уточняйте у менеджера в WhatsApp.')}`}</p>
              </section>
              {specs.length ? (
                <section className="pd-sec">
                  <h2>{t('Характеристики')}</h2>
                  <dl className="pd-specs">
                    {specs.map(([k, v], i) => <div key={i}><dt>{p.specs ? k || t('Особенности') : t(k)}</dt><dd>{p.specs ? v : t(v)}</dd></div>)}
                  </dl>
                </section>
              ) : null}
            </>
          )}
        </div>
      </main>
      <Footer />
      <CalcPanel />
      <InfoPanel />
    </>
  );
}
