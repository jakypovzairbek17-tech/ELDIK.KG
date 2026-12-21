import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import Raw from '@/components/ui/Raw.jsx';
import { svg, iph, phone } from '@/lib/renders.js';
import { CAT, NEWS, PH } from '@/data/catalog.js';
import { wa, fmt } from '@/lib/util.js';
import { BUDGETS, GIS_URL, MAP_Q } from '@/constants.js';

export default function MegaPan() {
  const { S, A, t } = useApp();
  const c = CAT[S.mi];
  return (
    <>
      <h4>{t(c[0])}</h4>
      {c[4].map((s) => <a key={s} href="#catalog" onClick={(e) => { e.preventDefault(); A.go(c[0]); }}>{t(s)}</a>)}
    </>
  );
}
