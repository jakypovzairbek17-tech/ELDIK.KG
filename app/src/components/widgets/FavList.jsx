import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import Raw from '@/components/ui/Raw.jsx';
import { svg, iph, phone } from '@/lib/renders.js';
import { CAT, NEWS, PH } from '@/data/catalog.js';
import { wa, fmt } from '@/lib/util.js';
import { BUDGETS, GIS_URL, MAP_Q } from '@/constants.js';

export default function FavList() {
  const { S, t } = useApp();
  const items = S.fav.map((i) => S.P[i]).filter(Boolean);
  if (!items.length) return <p>{t('Нажмите ♡ на товаре, чтобы добавить его сюда.')}</p>;
  return items.map((p) => <div className="ord" key={p.a}><b><span>{t(p.n)}</span></b><span>{fmt(p.pr)}</span></div>);
}
