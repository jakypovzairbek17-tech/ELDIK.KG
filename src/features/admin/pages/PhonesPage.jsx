import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../api.js';
import { translateFields } from '../translate.js';
import { I, toast, Help, Photo, Modal } from '../components/ui.jsx';
import { Bars, Donut, Clock } from '../components/charts.jsx';
import { CATS, SUBS, TAGS, BRANDS, KINDS, OST, LST, som, dt, waLink, PALETTE } from '../constants.js';

function PhoneForm({ row, onSaved, onClose }) {
  const [f, setF] = useState(() => ({ brand: 'ip', model: '', price_text: '', spec: '', kind: 'base', tag: '', active: true, image_url: '', color: '#c8ccd2', cam: 'v3', ...row, src_lang: row?.i18n?.src || 'auto' }));
  const [busy, setBusy] = useState(false); const [err, setErr] = useState('');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  const save = async (e) => {
    e.preventDefault(); setErr('');
    if (!f.model.trim() || !f.price_text.trim()) { setErr('Моделин жана баасын жазыңыз'); return; }
    if (f.image_url && !/^https:\/\//.test(f.image_url)) { setErr('Сүрөттүн шилтемеси https:// менен башталышы керек'); return; }
    setBusy(true);
    const d = { description: f.description?.trim() || null, specs: f.specs?.trim() || null, brand: f.brand, model: f.model.trim(), price_text: f.price_text.trim(), spec: f.spec?.trim() || null, kind: f.kind, tag: f.tag?.trim() || null, active: !!f.active, image_url: f.image_url || null, color: f.color, cam: f.cam };
    const tr = await translateFields({ description: d.description, specs: d.specs }, f.src_lang, row?.i18n);
    d.i18n = tr.i18n;
    const r = row?.id ? await supabase.from('phones').update(d).eq('id', row.id) : await supabase.from('phones').insert({ ...d, sort: 99 });
    setBusy(false);
    if (r.error) setErr(r.error.message); else { if (tr.failed) setTimeout(() => toast('Сакталды, бирок котормо ишке ашкан жок. Кийинчерээк кайра сактаңыз', 1), 2600); toast(row?.id ? 'Телефон сакталды' : 'Жаңы телефон кошулду'); onSaved(); }
  };
  return (
    <Modal title={row?.id ? 'Телефонду өзгөртүү' : 'Жаңы телефон'} onClose={onClose}>
      <form className="ad-form" onSubmit={save}>
        <Photo value={f.image_url} onChange={(v) => setF({ ...f, image_url: v })} />
        <div className="ad-2">
          <label>Бренд<select className="ad-in" value={f.brand} onChange={set('brand')}>{BRANDS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label>
          <label>Түрү<select className="ad-in" value={f.kind} onChange={set('kind')}>{KINDS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label>
        </div>
        <label>Модели *<input className="ad-in" value={f.model} onChange={set('model')} placeholder="мис.: iPhone 16 Pro" required /></label>
        <label>Баасы *<input className="ad-in" value={f.price_text} onChange={set('price_text')} placeholder="мис.: 85–95 миң" required /></label>
        <label>Мүнөздөмөсү<input className="ad-in" value={f.spec || ''} onChange={set('spec')} placeholder="мис.: 6,3″ · A18 Pro · 256 ГБ" /></label>
        <label>Сүрөттөмө<textarea className="ad-in" rows="4" value={f.description || ''} onChange={set('description')} placeholder="Телефон жөнүндө кененирээк жазыңыз" /></label>
        <label>Мүнөздөмөлөр<textarea className="ad-in" rows="4" value={f.specs || ''} onChange={set('specs')} placeholder={'Ар бир сапка бирден, мисалы:\nРазрешение: 4 Мп\nКепилдик: 12 ай'} /></label>
        <label>Кайсы тилде жаздыңыз?<select className="ad-in" value={f.src_lang} onChange={set('src_lang')}><option value="auto">Өзү аныктасын</option><option value="ky">Кыргызча</option><option value="ru">Орусча</option><option value="en">Англисче</option></select><small className="hint">Сактаганда калган эки тилге өзү которулат</small></label>
        <label>Белги<input className="ad-in" value={f.tag || ''} onChange={set('tag')} placeholder="мис.: Жаңы, Хит" /></label>
        <label className="ad-chk"><input type="checkbox" checked={!!f.active} onChange={set('active')} /> Сайтта көрсөтүү (белгисиз болсо — жашырылат)</label>
        {err ? <div className="ad-err">{err}</div> : null}
        <button className="ad-btn pri" disabled={busy}>{busy ? 'Которулуп, сакталууда…' : 'Сактоо'}</button>
      </form>
    </Modal>
  );
}

export default function PhonesPage() {
  const [rows, setRows] = useState(null); const [br, setBr] = useState(''); const [ed, setEd] = useState(null); const [msg, setMsg] = useState('');
  const load = async () => { const { data, error } = await supabase.from('phones').select('*').order('brand').order('sort').order('id'); setRows(error ? [] : data); if (error) setMsg(error.message); };
  useEffect(() => { load(); }, []);
  const list = (rows || []).filter((r) => !br || r.brand === br);
  const patch = async (r, d) => { const { error } = await supabase.from('phones').update(d).eq('id', r.id); if (error) { setMsg(error.message); toast('Сакталган жок', 1); } else { toast('Өзгөртүү сакталды'); load(); } };
  const del = async (r) => { if (!confirm('«' + r.model + '» телефонун биротоло өчүрөсүзбү? Муну кайтаруу мүмкүн эмес.')) return; const { error } = await supabase.from('phones').delete().eq('id', r.id); if (error) { setMsg(error.message); toast('Өчүрүлгөн жок', 1); } else { toast('Телефон өчүрүлдү'); load(); } };
  return (
    <div>
      <Help title="Телефондор менен кантип иштөө керек" steps={['Бренд тандап (iPhone, Samsung, Redmi), керектүү телефондорду гана көрсөтсөңүз болот.', 'Баасын өзгөртүү үчүн карандаш белгисин басып, «Баасы» талаасына жазыңыз, мисалы: 85–95 миң.', 'Жаңы модель кошуу үчүн «Жаңы телефон» басыңыз, бренд, модель, баа жазып, сүрөт жүктөңүз.', '«Сайтта көрүнөт» белгисин алсаңыз, телефон сайттан жашырылат.']} />
      <div className="ad-bar">
        <select className="ad-in" value={br} onChange={(e) => setBr(e.target.value)}><option value="">Бардык бренддер</option>{BRANDS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
        <button className="ad-btn pri" onClick={() => setEd({})}><I n="plus" s={16} /> Жаңы телефон</button>
      </div>
      {msg ? <div className="ad-err">{msg}</div> : null}
      {!rows ? <p className="ad-muted">Жүктөлүүдө…</p> : <p className="ad-muted">{list.length} телефон</p>}
      <div className="ad-list">
        {list.map((r) => (
          <div className={'ad-row' + (r.active ? '' : ' off')} key={r.id}>
            <div className="ad-th">{r.image_url ? <img src={r.image_url} alt="" loading="lazy" /> : <span>—</span>}</div>
            <div className="ad-info"><b>{r.model}</b><small>{BRANDS.find((b) => b[0] === r.brand)?.[1]} · {r.spec || ''}{r.tag ? ' · ' + r.tag : ''}</small><div className="ad-price">{r.price_text}{/\d/.test(r.price_text) ? ' сом' : ''}</div></div>
            <div className="ad-acts">
              <label className="ad-sw" title="Белгини алсаңыз — телефон сайттан жашырылат, бирок өчпөйт"><input type="checkbox" checked={r.active} onChange={(e) => patch(r, { active: e.target.checked })} /> Сайтта көрүнөт</label>
              <button className="ad-btn ic" onClick={() => setEd(r)} title="Өзгөртүү" aria-label="Өзгөртүү"><I n="pencil" s={17} /></button>
              <button className="ad-btn del ic" onClick={() => del(r)} title="Өчүрүү" aria-label="Өчүрүү"><I n="trash-2" s={17} /></button>
            </div>
          </div>
        ))}
      </div>
      {ed ? <PhoneForm row={ed} onClose={() => setEd(null)} onSaved={() => { setEd(null); load(); }} /> : null}
    </div>
  );
}

