import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import Raw from '@/components/ui/Raw.jsx';
import { svg, iph, phone } from '@/lib/renders.js';
import { CAT, NEWS, PH } from '@/data/catalog.js';
import { wa, fmt } from '@/lib/util.js';
import { BUDGETS, GIS_URL, MAP_Q } from '@/constants.js';

export default function BudgetChips() {
  const { S, A, t } = useApp();
  return BUDGETS.map((b, i) => <button key={b} className={S.bud === i ? 'on' : ''} onClick={() => A.setBud(i)}>{t(b)}</button>);
}
