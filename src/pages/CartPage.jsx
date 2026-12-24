import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext.jsx';
import Chrome from '@/components/layout/Chrome.jsx';
import Header from '@/components/layout/Header.jsx';
import Footer from '@/components/layout/Footer.jsx';
import CheckoutModal from '@/components/checkout/CheckoutModal.jsx';
import Icon from '@/components/ui/Icon.jsx';
import Raw from '@/components/ui/Raw.jsx';
import { svg } from '@/lib/renders.js';
import { money, isRange } from '@/lib/price.js';

/** /cart — pick items with checkboxes, change quantity, then check out. */
export default function CartPage() {
  const { S, A, t } = useApp();
  const keys = Object.keys(S.cart).filter((k) => A.item(k));
  const [sel, setSel] = useState(() => new Set(keys));
  const [co, setCo] = useState(false);
  const navigate = useNavigate();
  // Заказ берүү үчүн аккаунт керек: кирбеген адамды кирүү бетине жиберип, кийин себетке кайтарабыз
  const checkout = () => {
    if (S.sess) { setCo(true); return; }
    sessionStorage.setItem('eldik-after', 'cart');
    navigate('/register');
  };
  useEffect(() => { document.title = t('Корзина') + ' | ELDIK.KG'; }, [t]);
  useEffect(() => { setSel((s) => new Set([...s].filter((k) => S.cart[k]))); }, [S.cart]);
  const chosen = keys.filter((k) => sel.has(k));
  const total = useMemo(() => chosen.reduce((s, k) => s + (A.item(k)?.pr || 0) * S.cart[k], 0), [chosen.join(), S.cart]);
  const all = keys.length && chosen.length === keys.length;
  const toggle = (k) => setSel((s) => { const n = new Set(s); n.has(k) ? n.delete(k) : n.add(k); return n; });
  const remove = (ks) => ks.forEach((k) => A.removeFromCart(k));

  return (
    <>
      <Chrome />
      <Header />
      <main className="cartpage">
        <div className="wrap">
          <nav className="crumbs"><Link to="/">{t('Главная')}</Link><Icon n="chevron-right" className="i" /><Link to="/catalog">{t('Каталог')}</Link><Icon n="chevron-right" className="i" /><span>{t('Корзина')}</span></nav>
          <div className="cart-head"><h1>{t('Корзина')}</h1>{keys.length ? <span className="cart-badge">{keys.length}</span> : null}</div>
          {!keys.length ? (
            <div className="cart-empty">
              <Icon n="shopping-cart" className="i" />
              <b>{t('В корзине пока пусто.')}</b>
              <Link className="btn" to="/catalog">{t('Перейти в каталог')}</Link>
            </div>
          ) : (
            <>
              <p className="cart-sub">{t('Отметьте нужные товары галочкой и нажмите «Оформить заказ». Для заказа нужна регистрация.')}</p>
              <div className="cart-layout">
                <section className="cart-list">
                  <div className="cart-bar">
                    <label className="cb"><input type="checkbox" checked={!!all} ref={(el) => el && (el.indeterminate = !all && chosen.length > 0)} onChange={() => setSel(all ? new Set() : new Set(keys))} /><span>{t('Выбрано')} {chosen.length} {t('из')} {keys.length}</span></label>
                    {chosen.length ? <button className="cart-del" onClick={() => remove(chosen)}><Icon n="trash-2" className="i" />{t('Удалить выбранные')} ({chosen.length})</button> : null}
                  </div>
                  {keys.map((k) => {
                    const p = A.item(k), q = S.cart[k], from = p.ph && isRange(p.pt);
                    return (
                      <article className={'cart-it' + (sel.has(k) ? ' sel' : '')} key={k}>
                        <label className="cb"><input type="checkbox" checked={sel.has(k)} onChange={() => toggle(k)} aria-label={t('Выбрать')} /></label>
                        <div className="cart-th">
                          <span className={'st' + (p.s === 0 ? ' no' : '')}>{t(p.s === 0 ? 'Под заказ' : 'В наличии')}</span>
                          {p.img ? <img src={p.img} alt="" loading="lazy" /> : <Raw html={svg(p.r)} />}
                        </div>
                        <div className="cart-bd">
                          <small>{p.ph ? t('Телефон') : t('Артикул') + ': ' + p.a}</small>
                          <h3><Link to={'/product/' + encodeURIComponent(k)}>{t(p.n)}</Link></h3>
                          <div className="cart-row">
                            <div className="qty">
                              <button onClick={() => A.qty(k, -1)} aria-label={t('Меньше')} disabled={q <= 1}>−</button>
                              <input value={q} inputMode="numeric" onChange={(e) => A.setQty(k, parseInt(e.target.value.replace(/\D/g, ''), 10) || 1)} aria-label={t('Количество')} />
                              <button onClick={() => A.qty(k, 1)} aria-label={t('Больше')}>+</button>
                              <span>{t('шт')}</span>
                            </div>
                            <div className="cart-pr">
                              <b>{p.pr ? money(p.pr * q, from, t) : t('Баасын сураңыз')}</b>
                              {p.pr ? <small>{money(p.pr, from, t)}/{t('шт')} × {q}</small> : null}
                            </div>
                          </div>
                        </div>
                        <button className="cart-rm" onClick={() => remove([k])} aria-label={t('Удалить')}><Icon n="trash-2" className="i" /></button>
                      </article>
                    );
                  })}
                </section>
                <aside className="cart-sum">
                  <h3>{t('Ваш заказ')}</h3>
                  <div className="ln"><span>{t('В корзине')}</span><b>{keys.length} {t('поз.')}</b></div>
                  <div className="ln"><span>{t('Выбрано к оформлению')}</span><b>{chosen.length}</b></div>
                  <div className="pay"><span>{t('К оплате')}</span><b>{money(total, A.hasRange(chosen), t)}</b></div>
                  {A.hasRange(chosen) ? <p className="pd-note">{t('Точную цену телефона подтвердит менеджер (зависит от памяти и цвета).')}</p> : null}
                  <button className="co-submit" onClick={checkout} disabled={!chosen.length || !S.authReady}>{t('Оформить заказ')} ({chosen.length})</button>
                  <Link className="cart-more" to="/catalog"><Icon n="arrow-left" className="i" />{t('Продолжить покупки')}</Link>
                  <div className="cart-info"><Icon n="shield-check" className="i" /><span>{t('Чтобы оформить заказ, зарегистрируйтесь или войдите. Корзина сохранится.')}</span></div>
                  <div className="cart-info blue"><Icon n="truck" className="i" /><span>{t('Бесплатная доставка во все 7 областей')}</span></div>
                </aside>
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
      {co ? <CheckoutModal keys={chosen} onClose={() => setCo(false)} onDone={(ks) => remove(ks)} /> : null}
    </>
  );
}
