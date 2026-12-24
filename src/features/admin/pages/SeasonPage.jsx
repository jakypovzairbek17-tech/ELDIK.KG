import { useEffect, useState } from 'react';
import { lastSeason, loadSeason, saveSeason, useSeason } from '@/services/season.js';
import { img } from '@/data/images.js';
import { I, toast, Help } from '../components/ui.jsx';

const LIST = [
  ['winter', 'ny-tree', 'Кыш', 'Арчалар жана кар'],
  ['spring', 'season-spring', 'Жаз', 'Гүлдөгөн өрүк'],
  ['summer', 'season-summer', 'Жай', 'Бассейн жана шарлар'],
  ['autumn', 'season-autumn', 'Күз', 'Сары жалбырактар'],
];

export default function SeasonPage() {
  const season = useSeason();
  const [busy, setBusy] = useState('');
  const [err, setErr] = useState('');
  useEffect(() => { loadSeason(); }, []);
  const pick = async (v) => {
    setBusy(v); setErr('');
    try { await saveSeason(v); toast('Сакталды. Сайтта дароо өзгөрдү'); } catch (x) { setErr('Сакталган жок: ' + (x.message || x)); toast('Сакталган жок', 1); } finally { setBusy(''); }
  };
  return (
    <div>
      <Help title="Жасалганы кантип алмаштырам" steps={['Керектүү мезгилдин баскычын басыңыз.', 'Дарактарды алып салуу же кайра коюу үчүн жогорудагы которгучту басыңыз.', 'Ошол замат сакталат. Башкы бетти ачып текшериңиз (ачык турса, жаңыртыңыз).']} />
      {err ? <div className="ad-err">{err}</div> : null}
      <label className="ad-switch">
        <span>Жасалганы сайтта көрсөтүү</span>
        <input type="checkbox" role="switch" checked={season !== 'off'} disabled={!!busy} onChange={(e) => pick(e.target.checked ? lastSeason() : 'off')} />
        <i aria-hidden="true" />
      </label>
      <div className="ad-seasons">
        {LIST.map(([v, pic, name, text]) => (
          <button type="button" key={v} className={'ad-season' + (season === v ? ' on' : '')} aria-pressed={season === v} disabled={!!busy} onClick={() => pick(v)}>
            <span className="pic"><img src={img(pic)} alt="" /></span>
            <b>{name}</b><small>{text}</small>
            <em>{busy === v ? 'Сакталууда…' : season === v ? <><I n="check" s={14} /> Азыр сайтта</> : 'Коюу'}</em>
          </button>
        ))}
      </div>
    </div>
  );
}
