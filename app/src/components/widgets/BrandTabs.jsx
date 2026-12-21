import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import Raw from '@/components/ui/Raw.jsx';
import { svg, iph, phone } from '@/lib/renders.js';
import { CAT, NEWS, PH } from '@/data/catalog.js';
import { wa, fmt } from '@/lib/util.js';
import { BUDGETS, GIS_URL, MAP_Q } from '@/constants.js';

export default function BrandTabs() {
  const { S, A } = useApp();
  return [['ip', 'iPhone'], ['sm', 'Samsung'], ['rd', 'Redmi / Xiaomi']].map(([k, l]) => (
    <button key={k} className={S.brk === k ? 'on' : ''} onClick={() => A.setBrk(k)}>{l}</button>
  ));
}
