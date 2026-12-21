import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import Raw from '@/components/ui/Raw.jsx';
import { svg, iph, phone } from '@/lib/renders.js';
import { CAT, NEWS, PH } from '@/data/catalog.js';
import { wa, fmt } from '@/lib/util.js';
import { BUDGETS, GIS_URL, MAP_Q } from '@/constants.js';

export default function CartItems() {
  const { S, A, t } = useApp();
  const ks = Object.keys(S.cart);
  if (!ks.length) return <p className="note" style={{ fontSize: 14 }}>{t('В корзине пока пусто.')}</p>;
  return ks.map((k) => {
    const p = A.item(k);
    if (!p) return null;
    return (
      <div className="it" key={k}>
        <span className="th">{p.img ? <img src={p.img} alt="" style={{ width: 46, height: 46, objectFit: 'contain' }} /> : <Raw html={svg(p.r)} />}</span>
        <span>{t(p.n)}<span className="q"><button aria-label={t('Меньше')} onClick={() => A.qty(k, -1)}>−</button>{S.cart[k]}<button aria-label={t('Больше')} onClick={() => A.qty(k, 1)}>+</button></span></span>
        <b>{p.pr ? fmt(p.pr * S.cart[k]) : t('Баасын сураңыз')}</b>
      </div>
    );
  });
}
