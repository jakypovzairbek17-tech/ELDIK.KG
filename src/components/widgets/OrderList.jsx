import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import Raw from '@/components/ui/Raw.jsx';
import { svg, iph, phone } from '@/lib/renders.js';
import { CAT, NEWS, PH } from '@/data/catalog.js';
import { wa, fmt } from '@/lib/util.js';
import { BUDGETS, GIS_URL, MAP_Q } from '@/constants.js';

export default function OrderList() {
  const { S, t } = useApp();
  if (!S.orders.length) return <p>{t('Заказов пока нет. Оформленные через WhatsApp заказы появятся здесь.')}</p>;
  return S.orders.slice().reverse().map((o, i) => (
    <div className="ord" key={i}>
      <b><span>{t('Заказ от')} {o.d}</span><span>{fmt(o.t)}</span></b>
      <span>{o.i.map((x) => t(x.n) + ' × ' + x.q).join(', ')}</span>
    </div>
  ));
}
