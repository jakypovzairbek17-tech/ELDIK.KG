import { Link } from 'react-router-dom';
import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import Raw from '@/components/ui/Raw.jsx';
import { svg } from '@/lib/renders.js';
import { fmt } from '@/lib/util.js';

/** One product tile. `i` is the product index in S.P (cart / favourites key). */
export default function ProductCard({ p, i }) {
  const { S, A, t } = useApp();
  const to = '/product/' + encodeURIComponent(p.a);
  return (
    <article className="pc glow">
      <div className="im">
        <div className="bdg">
          {p.t === 'new' && <span>{t('Новинка')}</span>}
          {p.old ? <span className="sale">−{Math.round((1 - p.pr / p.old) * 100)}%</span> : null}
          {p.t === 'hit' && <span style={{ background: '#f59e0b', color: '#1a1204' }}>{t('Хит')}</span>}
          {p.ph && p.tg && !p.t ? <span>{t(p.tg)}</span> : null}
        </div>
        <div className="ia">
          <button className={S.fav.includes(p.a) ? 'on' : ''} aria-label={t('В избранное')} onClick={() => A.toggleFav(p.a)}><Icon n="heart" className="i" /></button>
        </div>
        <Link className="pc-link" to={to} aria-label={t(p.n)}>{p.img ? <img className="pimg" src={p.img} alt={t(p.n)} loading="lazy" /> : <Raw html={svg(p.r)} />}</Link>
      </div>
      <div className="bd">
        <div className="meta"><span>{p.ph ? p.brand : t('Арт.') + ' ' + p.a}</span><span className={'stock' + (p.s ? '' : ' no')}>{t(p.s ? 'В наличии' : 'Под заказ')}</span></div>
        <h3><Link to={to}>{t(p.n)}</Link></h3>
        {p.ph && p.spec ? <span className="pc-spec">{t(p.spec)}</span> : null}
        <Link className="pc-cat" to={'/catalog?cat=' + encodeURIComponent(p.c)}>{t(p.c)}</Link>
        <div className="prw"><span className="pr">{p.ph ? (/\d/.test(p.pt) ? p.pt + ' сом' : t(p.pt)) : fmt(p.pr)}</span>{p.old ? <span className="old">{fmt(p.old)}</span> : null}</div>
        <button className={'buy' + (S.cart[p.a] ? ' in' : '')} onClick={(e) => A.toggleCart(p.a, e)}>
          {S.cart[p.a] ? <><Icon n="check" className="i" style={{ width: 18 }} />{t('В корзине')}</> : <><Icon n="shopping-cart" className="i" style={{ width: 18 }} />{t('В корзину')}</>}
        </button>
      </div>
    </article>
  );
}
