import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import Raw from '@/components/ui/Raw.jsx';
import { svg, iph, phone } from '@/lib/renders.js';
import { CAT, NEWS, PH } from '@/data/catalog.js';
import { wa, fmt } from '@/lib/util.js';
import { BUDGETS, GIS_URL, MAP_Q } from '@/constants.js';

const PHIMG = [['https://jakypovzairbek17-tech.github.io/ELDIK.KG/img/ph/card-iphone.webp?v=7', 'cover', 'center'], ['https://jakypovzairbek17-tech.github.io/ELDIK.KG/img/ph/card-samsung.webp?v=7', 'cover', 'center'], ['https://jakypovzairbek17-tech.github.io/ELDIK.KG/img/ph/card-xiaomi.webp?v=8', 'cover', 'center'], ['https://jakypovzairbek17-tech.github.io/ELDIK.KG/img/ph/card-bu.webp?v=7', 'cover', 'center']];
export default function PhoneCards() {
  const { A, t } = useApp();
  return PH.map(([n, c1, c2, sp, L], i) => {
    const msg = `Саламатсызбы! ${n} телефондору боюнча сурайын дедим: кайсы моделдер бар жана баасы канча?`;
    return (
      <article className="phc" key={n}>
        <div className="im">{PHIMG[i] ? <img className="pcover" src={PHIMG[i][0]} alt={n} loading="lazy" style={{ objectFit: PHIMG[i][1], objectPosition: PHIMG[i][2] }} /> : <svg viewBox="0 0 200 190" aria-hidden="true" dangerouslySetInnerHTML={{ __html: phone(c1, c2, '') }} />}</div>
        <div className="bd">
          <h3>{t(n)}</h3><span className="sp">{t(sp)}</span>
          <ul>{L.map(([m, p]) => <li key={m}><span>{t(m)}</span><b>{p}</b></li>)}</ul>
          <span className="note" style={{ marginTop: 8 }}>{t('Рассрочка: M Plus · Zero')}</span>
          <div className="ft"><a className="btn gr" href={wa(msg)} target="_blank" rel="noopener" onClick={() => A.waClick(msg)}>{t('Сурау')}</a></div>
        </div>
      </article>
    );
  });
}
