import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import Raw from '@/components/ui/Raw.jsx';
import { svg, iph, phone } from '@/lib/renders.js';
import { CAT, NEWS, PH } from '@/data/catalog.js';
import { wa, fmt } from '@/lib/util.js';
import { BUDGETS, GIS_URL, MAP_Q } from '@/constants.js';

export default function MegaNav() {
  const { S, A, t } = useApp();
  return CAT.map(([n, ic], i) => (
    <button key={n} className={i === S.mi ? 'on' : ''} onMouseEnter={() => A.setMi(i)} onClick={() => A.go(n)}>
      <Icon n={ic} className="i" />{t(n)}<Icon n="chevron-right" className="i" />
    </button>
  ));
}
