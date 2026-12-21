import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import Raw from '@/components/ui/Raw.jsx';
import { svg, iph, phone } from '@/lib/renders.js';
import { CAT, NEWS, PH } from '@/data/catalog.js';
import { wa, fmt } from '@/lib/util.js';
import { BUDGETS, GIS_URL, MAP_Q } from '@/constants.js';

export default function MapCard({ big }) {
  const { t, S } = useApp();
  const src = 'https://maps.google.com/maps?q=' + encodeURIComponent(MAP_Q) + '&z=16&hl=' + (S.lang === 'en' ? 'en' : 'ru') + '&output=embed';
  return (
    <div className={'mapc' + (big ? ' big' : '')}>
      <iframe src={src} title={t('Карта: Ош, Алымбек Датка 428')} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      <a className="mapbtn" href={GIS_URL} target="_blank" rel="noopener">{t('Открыть в 2ГИС')} ↗</a>
    </div>
  );
}
