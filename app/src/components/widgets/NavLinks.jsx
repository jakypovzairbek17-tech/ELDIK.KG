import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import Raw from '@/components/ui/Raw.jsx';
import { svg, iph, phone } from '@/lib/renders.js';
import { CAT, NEWS, PH } from '@/data/catalog.js';
import { wa, fmt } from '@/lib/util.js';
import { BUDGETS, GIS_URL, MAP_Q } from '@/constants.js';

export default function NavLinks() {
  const { A, t } = useApp();
  return (
    <>
      {CAT.map(([n, ic], i) => (
        <span key={n} style={{ display: 'contents' }}>
          <button className={i === 0 ? 'hot' : ''} onClick={() => A.go(n)}><Icon n={ic} className="i" />{t(n)}</button>
          {i === 0 && <button onClick={() => A.scrollTo('phones')}><Icon n="smartphone" className="i" />{t('Телефондор')}</button>}
        </span>
      ))}
      <button onClick={() => A.scrollTo('address')}><Icon n="map-pin" className="i" />{t('Дарек')}</button>
      <button onClick={() => A.go('')}><Icon n="graduation-cap" className="i" />{t('Академия ELDIK')}</button>
    </>
  );
}
