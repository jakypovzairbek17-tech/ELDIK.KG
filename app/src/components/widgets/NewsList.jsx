import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import Raw from '@/components/ui/Raw.jsx';
import { svg, iph, phone } from '@/lib/renders.js';
import { CAT, NEWS, PH } from '@/data/catalog.js';
import { wa, fmt } from '@/lib/util.js';
import { BUDGETS, GIS_URL, MAP_Q } from '@/constants.js';

export default function NewsList() {
  const { t } = useApp();
  return NEWS.map(([title, d, tg, bg, r]) => (
    <article className="news" key={title}>
      <div className="im" style={{ background: `radial-gradient(70% 90% at 70% 40%,${bg},#0d1424)` }}>
        <Raw html={svg(r).replace('<svg', '<svg style="position:absolute;right:6%;top:6%;width:58%"')} />
        <span>{t(tg)}</span>
      </div>
      <div className="bd"><time>{d}</time><h3>{t(title)}</h3></div>
    </article>
  ));
}
