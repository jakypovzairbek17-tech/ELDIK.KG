import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import Raw from '@/components/ui/Raw.jsx';
import { svg, iph, phone } from '@/lib/renders.js';
import { CAT, NEWS, PH } from '@/data/catalog.js';
import { wa, fmt } from '@/lib/util.js';
import { BUDGETS, GIS_URL, MAP_Q } from '@/constants.js';

export default function ProdTabs() {
  const { S, A, t } = useApp();
  return [['all', 'Все'], ['hit', 'Хиты'], ['new', 'Новинки'], ['sale', 'Скидки']].map(([k, l]) => (
    <button key={k} className={S.tab === k ? 'on' : ''} onClick={() => A.setTab(k)}>{t(l)}</button>
  ));
}
