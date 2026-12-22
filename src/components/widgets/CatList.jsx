import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import Raw from '@/components/ui/Raw.jsx';
import { svg, iph, phone } from '@/lib/renders.js';
import { CAT, NEWS, PH } from '@/data/catalog.js';
import { wa, fmt } from '@/lib/util.js';
import { BUDGETS, GIS_URL, MAP_Q } from '@/constants.js';

const CIMG = { 'Видеонаблюдение': 'https://jakypovzairbek17-tech.github.io/ELDIK.KG/img/c1.webp', 'Сетевое оборудование': 'https://jakypovzairbek17-tech.github.io/ELDIK.KG/img/router.webp?v=20' };
export default function CatList() {
  const { A, t } = useApp();
  return CAT.map(([n, , r, d], i) => (
    <button key={n} className={'ct glow' + (i === 0 ? ' big' : '')} onClick={() => A.go(n)}>
      <b>{t(n)}</b><span>{t(d)}</span>{CIMG[n] ? <img className="cimg" src={CIMG[n]} alt="" loading="lazy" /> : <Raw html={svg(r)} />}
    </button>
  ));
}
