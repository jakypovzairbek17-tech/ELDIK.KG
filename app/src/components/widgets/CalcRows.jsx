import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import Raw from '@/components/ui/Raw.jsx';
import { svg, iph, phone } from '@/lib/renders.js';
import { CAT, NEWS, PH } from '@/data/catalog.js';
import { wa, fmt } from '@/lib/util.js';
import { BUDGETS, GIS_URL, MAP_Q } from '@/constants.js';

export default function CalcRows() {
  const { A, t } = useApp();
  return A.calcRows().map(([l, v]) => <div className="row" key={l}><span>{t(l)}</span><b>{fmt(v)}</b></div>);
}
