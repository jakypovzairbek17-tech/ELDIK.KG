import { Link } from 'react-router-dom';
import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import Raw from '@/components/ui/Raw.jsx';
import { svg, iph, phone } from '@/lib/renders.js';
import { CAT, NEWS, PH } from '@/data/catalog.js';
import { wa, fmt } from '@/lib/util.js';
import { BUDGETS, GIS_URL, MAP_Q } from '@/constants.js';

export default function ModelList() {
  const { S, A, t } = useApp();
  const list = S.phones[S.brk] || [];
  return list
    .map((m, i) => [m, i])
    .filter(([m]) => S.brk !== 'ip' || S.ipk === 'all' || m[3] === S.ipk)
    .map(([[n, p, g, , c, cam, tg, img], i]) => {
      const msg = `Саламатсызбы! ${n} барбы? Баасы канча, кайсы эс тутуму жана түсү бар?`;
      return (
        <article className="ip glow" key={S.brk + n}>
          <div className="im">{tg ? <span className="tg">{t(tg)}</span> : null}<button className={'fav-h' + (S.fav.includes('ph:' + n) ? ' on' : '')} aria-label={t('В избранное')} onClick={() => A.toggleFav('ph:' + n)}><Icon n="heart" className="i" /></button><Link className="pc-link" to={'/product/' + encodeURIComponent('ph:' + n)} aria-label={n}>{img ? <img className="pimg" src={img} alt={n} loading="lazy" /> : <Raw html={iph(c, cam, S.brk + i)} />}</Link></div>
          <div className="bd">
            <h3><Link to={'/product/' + encodeURIComponent('ph:' + n)}>{n}</Link></h3><span className="sp">{t(g)}</span><span className="pr">{/\d/.test(p) ? p + ' сом' : t(p)}</span>
            <span className="note">{t('Рассрочка: M Plus · Zero')}</span>
            <button className={'buy' + (S.cart['ph:' + n] ? ' in' : '')} onClick={(e) => A.toggleCart('ph:' + n, e)}>
              {S.cart['ph:' + n] ? <><Icon n="check" className="i" style={{ width: 18 }} />{t('В корзине')}</> : <><Icon n="shopping-cart" className="i" style={{ width: 18 }} />{t('В корзину')}</>}
            </button>
          </div>
        </article>
      );
    });
}
