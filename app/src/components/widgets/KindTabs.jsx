import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import Raw from '@/components/ui/Raw.jsx';
import { svg, iph, phone } from '@/lib/renders.js';
import { CAT, NEWS, PH } from '@/data/catalog.js';
import { wa, fmt } from '@/lib/util.js';
import { BUDGETS, GIS_URL, MAP_Q } from '@/constants.js';

export default function KindTabs() {
  const { S, A, t } = useApp();
  return [['all', 'Баары'], ['base', 'Жөнөкөй'], ['pro', 'Pro'], ['max', 'Pro Max']].map(([k, l]) => (
    <button key={k} className={S.ipk === k ? 'on' : ''} onClick={() => A.setIpk(k)}>{t(l)}</button>
  ));
}
