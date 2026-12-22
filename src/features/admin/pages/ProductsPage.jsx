import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../api.js';
import { translateFields } from '../translate.js';
import { I, toast, Help, Photo, Modal } from '../components/ui.jsx';
import { Bars, Donut, Clock } from '../components/charts.jsx';
import { CATS, SUBS, TAGS, BRANDS, KINDS, OST, LST, som, dt, waLink, PALETTE } from '../constants.js';

function ProductForm({ row, onSaved, onClose }) {
  const [f, setF] = useState(() => ({ name_ru: '', name_ky: '', name_en: '', category: CATS[0], price: '', old_price: '', tag: '', in_stock: true, active: true, image_url: '', render: 'cube', ...row, src_lang: row?.i18n?.src || 'auto' }));
  const [busy, setBusy] = useState(false); const [err, setErr] = useState('');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  const save = async (e) => {
    e.preventDefault(); setErr('');
    if (!f.name_ru.trim() || !f.price) { setErr('Атын жана баасын жазыңыз'); return; }
    if (f.image_url && !/^https:\/\//.test(f.image_url)) { setErr('Сүрөттүн шилтемеси https:// менен башталышы керек'); return; }
    setBusy(true);
    const d = { description: f.description?.trim() || null, specs: f.specs?.trim() || null, name_ru: f.name_ru.trim(), ...(row?.id && f.name_ru.trim() === row.name_ru ? {} : { name_ky: null, name_en: null }), category: f.category, price: parseInt(f.price, 10), old_price: f.old_price ? parseInt(f.old_price, 10) : null, tag: f.tag || null, in_stock: !!f.in_stock, active: !!f.active, image_url: f.image_url || null, render: f.render || 'cube', sub: f.category === 'Аксессуары' ? (f.sub || 'case') : null };
    const tr = await translateFields({ name: d.name_ru, description: d.description, specs: d.specs }, f.src_lang, row?.i18n);
    d.i18n = tr.i18n;
    let r;
    if (row?.id) r = await supabase.from('products').update(d).eq('id', row.id);
    else r = await supabase.from('products').insert({ ...d, sku: 'ED-' + Date.now().toString().slice(-6), sort: 999 });
    setBusy(false);
    if (r.error) setErr(r.error.message); else { if (tr.failed) setTimeout(() => toast('Сакталды, бирок котормо ишке ашкан жок. Кийинчерээк кайра сактаңыз', 1), 2600); toast(row?.id ? 'Товар сакталды' : 'Жаңы товар кошулду'); onSaved(); }
  };
  return (
    <Modal title={row?.id ? 'Товарды өзгөртүү' : 'Жаңы товар'} onClose={onClose}>
      <form className="ad-form" onSubmit={save}>
        <Photo value={f.image_url} onChange={(v) => setF({ ...f, image_url: v })} />
        <label>Аты *<input className="ad-in" value={f.name_ru} onChange={set('name_ru')} required /><small className="hint">Кайсы тилде жазсаңыз (кыргызча, орусча, англисче), сайтта так ошондой чыгат. Сүрөттөмө менен мүнөздөмө да ошондой.</small></label>
        <label>Сүрөттөмө<textarea className="ad-in" rows="4" value={f.description || ''} onChange={set('description')} placeholder="Товар жөнүндө кененирээк жазыңыз" /></label>
        <label>Мүнөздөмөлөр<textarea className="ad-in" rows="4" value={f.specs || ''} onChange={set('specs')} placeholder={'Ар бир сапка бирден, мисалы:\nРазрешение: 4 Мп\nКепилдик: 12 ай'} /></label>
        <label>Кайсы тилде жаздыңыз?<select className="ad-in" value={f.src_lang} onChange={set('src_lang')}><option value="auto">Өзү аныктасын</option><option value="ky">Кыргызча</option><option value="ru">Орусча</option><option value="en">Англисче</option></select><small className="hint">Сактаганда калган эки тилге өзү которулат</small></label>
        <label>Категория<select className="ad-in" value={f.category} onChange={set('category')}>{CATS.map((c) => <option key={c}>{c}</option>)}</select></label>
        {f.category === 'Аксессуары' ? <label>Аксессуардын түрү<select className="ad-in" value={f.sub || 'case'} onChange={set('sub')}>{SUBS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select><small className="hint">Сайттагы «Аксессуарлар» бөлүмүндө ушул баскыч басылганда чыгат</small></label> : null}
        <div className="ad-2">
          <label>Баасы, сом *<input className="ad-in" type="number" min="0" value={f.price} onChange={set('price')} required /></label>
          <label>Эски баасы<input className="ad-in" type="number" min="0" value={f.old_price || ''} onChange={set('old_price')} placeholder="бош калтырса болот" /><small className="hint">Жазсаңыз, сайтта сызылып, арзандатуу (−%) көрсөтүлөт</small></label>
        </div>
        <label>Белги<select className="ad-in" value={f.tag || ''} onChange={set('tag')}>{TAGS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label>
        <label className="ad-chk"><input type="checkbox" checked={!!f.in_stock} onChange={set('in_stock')} /> Сатыкта бар (белгисиз болсо — «Под заказ»)</label>
        <label className="ad-chk"><input type="checkbox" checked={!!f.active} onChange={set('active')} /> Сайтта көрсөтүү (белгисиз болсо — жашырылат)</label>
        {err ? <div className="ad-err">{err}</div> : null}
        <button className="ad-btn pri" disabled={busy}>{busy ? 'Которулуп, сакталууда…' : 'Сактоо'}</button>
      </form>
    </Modal>
  );
}

export default function ProductsPage() {
  const [rows, setRows] = useState(null); const [q, setQ] = useState(''); const [cat, setCat] = useState(''); const [ed, setEd] = useState(null); const [msg, setMsg] = useState('');
  const load = async () => { const { data, error } = await supabase.from('products').select('*').order('sort').order('id'); setRows(error ? [] : data); if (error) setMsg(error.message); };
  useEffect(() => { load(); }, []);
  const list = useMemo(() => (rows || []).filter((r) => (!cat || r.category === cat) && (!q || r.name_ru.toLowerCase().includes(q.toLowerCase()) || r.sku?.toLowerCase().includes(q.toLowerCase()))), [rows, q, cat]);
  const patch = async (r, d) => { const { error } = await supabase.from('products').update(d).eq('id', r.id); if (error) { setMsg(error.message); toast('Сакталган жок', 1); } else { toast('Өзгөртүү сакталды'); load(); } };
  const del = async (r) => { if (!confirm('«' + r.name_ru + '» товарын биротоло өчүрөсүзбү? Муну кайтаруу мүмкүн эмес.')) return; const { error } = await supabase.from('products').delete().eq('id', r.id); if (error) { setMsg(error.message); toast('Өчүрүлгөн жок', 1); } else { toast('Товар өчүрүлдү'); load(); } };
  return (
    <div>
      <Help title="Товарлар менен кантип иштөө керек" steps={['Жаңы товар кошуу үчүн «Жаңы товар» баскычын басыңыз, атын, баасын, категориясын жазып, сүрөт жүктөп, «Сактоо» басыңыз.', 'Товардын атын, баасын же сүрөтүн алмаштыруу үчүн анын жанындагы карандаш белгисин басыңыз.', '«Сатыкта бар» белгисин алсаңыз, сайтта «Под заказ» деп чыгат. «Сайтта көрүнөт» белгисин алсаңыз, товар убактылуу жашырылат.', '«Өчүрүү» товарды биротоло өчүрөт. Ишенбесеңиз, анын ордуна жашырып коюңуз.', 'Өзгөртүүлөр сайтка дароо чыгат — сайтты жаңыртып (F5) көрүңүз.']} />
      <div className="ad-bar">
        <input className="ad-in" placeholder="Товардын атын же кодун жазыңыз…" value={q} onChange={(e) => setQ(e.target.value)} />
        <select className="ad-in" value={cat} onChange={(e) => setCat(e.target.value)}><option value="">Бардык категориялар</option>{CATS.map((c) => <option key={c}>{c}</option>)}</select>
        <button className="ad-btn pri" onClick={() => setEd({})}><I n="plus" s={16} /> Жаңы товар</button>
      </div>
      {msg ? <div className="ad-err">{msg}</div> : null}
      {!rows ? <p className="ad-muted">Жүктөлүүдө…</p> : <p className="ad-muted">{list.length} товар</p>}
      <div className="ad-list">
        {list.map((r) => (
          <div className={'ad-row' + (r.active ? '' : ' off')} key={r.id}>
            <div className="ad-th">{r.image_url ? <img src={r.image_url} alt="" loading="lazy" /> : <span>—</span>}</div>
            <div className="ad-info"><b>{r.name_ru}</b><small>{r.category}{r.sub ? ' › ' + (SUBS.find((x) => x[0] === r.sub)?.[1] || r.sub) : ''} · {r.sku}{r.tag ? ' · ' + (TAGS.find((t) => t[0] === r.tag)?.[1] || r.tag) : ''}</small>
              <div className="ad-price">{som(r.price)}{r.old_price ? <s>{som(r.old_price)}</s> : null}</div></div>
            <div className="ad-acts">
              <label className="ad-sw" title="Белгини алсаңыз — «Под заказ» болуп калат"><input type="checkbox" checked={r.in_stock} onChange={(e) => patch(r, { in_stock: e.target.checked })} /> Сатыкта бар</label>
              <label className="ad-sw" title="Белгини алсаңыз — товар сайттан жашырылат, бирок өчпөйт"><input type="checkbox" checked={r.active} onChange={(e) => patch(r, { active: e.target.checked })} /> Сайтта көрүнөт</label>
              <button className="ad-btn ic" onClick={() => setEd(r)} title="Өзгөртүү" aria-label="Өзгөртүү"><I n="pencil" s={17} /></button>
              <button className="ad-btn del ic" onClick={() => del(r)} title="Өчүрүү" aria-label="Өчүрүү"><I n="trash-2" s={17} /></button>
            </div>
          </div>
        ))}
      </div>
      {ed ? <ProductForm row={ed} onClose={() => setEd(null)} onSaved={() => { setEd(null); load(); }} /> : null}
    </div>
  );
}

