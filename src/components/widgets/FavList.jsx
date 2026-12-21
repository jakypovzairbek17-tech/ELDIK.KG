import { Link } from 'react-router-dom';
import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import Raw from '@/components/ui/Raw.jsx';
import { svg } from '@/lib/renders.js';
import { fmt } from '@/lib/util.js';

/** Saved items (products and phones) with quick add-to-cart / remove. */
export default function FavList() {
  const { S, A, t } = useApp();
  const items = S.fav.map((k) => [k, A.item(k)]).filter(([, p]) => p);
  if (!items.length) return <div className="fav-empty"><Icon n="heart" className="i" /><p>{t('Нажмите ♡ на товаре, чтобы добавить его сюда.')}</p><Link className="btn" to="/catalog">{t('Весь каталог')}</Link></div>;
  return (
    <div className="fav-grid">
      {items.map(([k, p]) => (
        <div className="fav-it" key={k}>
          <span className="fav-th">{p.img ? <img src={p.img} alt="" loading="lazy" /> : <Raw html={svg(p.r)} />}</span>
          <div className="fav-bd"><b>{t(p.n)}</b><span className="pr">{p.pr ? fmt(p.pr) : t('Баасын сураңыз')}</span></div>
          <div className="fav-act">
            <button className={'buy' + (S.cart[k] ? ' in' : '')} onClick={(e) => A.toggleCart(k, e)}>{S.cart[k] ? <><Icon n="check" className="i" style={{ width: 16 }} />{t('В корзине')}</> : <><Icon n="shopping-cart" className="i" style={{ width: 16 }} />{t('В корзину')}</>}</button>
            <button className="fav-rm" onClick={() => A.toggleFav(k)} aria-label={t('Удалить')}><Icon n="x" className="i" /></button>
          </div>
        </div>
      ))}
    </div>
  );
}
