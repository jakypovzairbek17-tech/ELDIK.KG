import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import Raw from '@/components/ui/Raw.jsx';
import { svg, iph, phone } from '@/lib/renders.js';
import { CAT, NEWS, PH } from '@/data/catalog.js';
import { wa, fmt } from '@/lib/util.js';
import { BUDGETS, GIS_URL, MAP_Q } from '@/constants.js';

export default function CartTotal() {
  const { S, A, t } = useApp();
  if (!Object.keys(S.cart).length) return null;
  return <><span>{t('Итого')}</span><span>{fmt(A.cartTotal())}</span></>;
}
