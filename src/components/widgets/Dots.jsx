import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import Raw from '@/components/ui/Raw.jsx';
import { svg, iph, phone } from '@/lib/renders.js';
import { CAT, NEWS, PH } from '@/data/catalog.js';
import { wa, fmt } from '@/lib/util.js';
import { BUDGETS, GIS_URL, MAP_Q } from '@/constants.js';

export default function Dots() {
  const { S, A, t } = useApp();
  return [0, 1, 2, 3].map((i) => (
    <button key={i} className={'d' + (S.slide === i ? ' on' : '')} aria-label={t('Слайд ' + (i + 1))} onClick={() => A.showSlide(i)} />
  ));
}
