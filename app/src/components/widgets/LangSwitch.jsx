import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import Raw from '@/components/ui/Raw.jsx';
import { svg, iph, phone } from '@/lib/renders.js';
import { CAT, NEWS, PH } from '@/data/catalog.js';
import { wa, fmt } from '@/lib/util.js';
import { BUDGETS, GIS_URL, MAP_Q } from '@/constants.js';

export default function LangSwitch() {
  const { S, A } = useApp();
  return (
    <>
      <Icon n="languages" className="i" />
      {[['ru', 'RU'], ['ky', 'KG'], ['en', 'EN']].map(([l, lbl]) => (
        <button key={l} className={S.lang === l ? 'on' : ''} onClick={() => A.setLang(l)}>{lbl}</button>
      ))}
    </>
  );
}
