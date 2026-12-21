import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../api.js';
import { I, toast, Help, Photo, Modal } from '../components/ui.jsx';
import { Bars, Donut, Clock } from '../components/charts.jsx';
import { CATS, SUBS, TAGS, BRANDS, KINDS, OST, LST, som, dt, waLink, PALETTE } from '../constants.js';

export default function OrdersPage() {
  const [rows, setRows] = useState(null); const [st, setSt] = useState(''); const [msg, setMsg] = useState('');
  const load = async () => { const { data, error } = await supabase.from('orders').select('*').order('created_at', { ascending: false }).limit(300); setRows(error ? [] : data); if (error) setMsg(error.message); };
  const [img, setImg] = useState({});
  useEffect(() => {
    load();
    Promise.all([supabase.from('products').select('sku,image_url'), supabase.from('phones').select('model,image_url')]).then(([a, b]) => {
      const m = {}; (a.data || []).forEach((x) => { if (x.image_url) m[x.sku] = x.image_url; }); (b.data || []).forEach((x) => { if (x.image_url) m[x.model] = x.image_url; }); setImg(m);
    });
  }, []);
  const list = (rows || []).filter((r) => !st || r.status === st);
  const setStatus = async (r, s) => { const { error } = await supabase.from('orders').update({ status: s }).eq('id', r.id); if (error) { setMsg(error.message); toast('Сакталган жок', 1); } else { toast('Заказдын абалы өзгөрдү'); load(); } };
  return (
    <div>
      <Help title="Заказдар менен кантип иштөө керек" steps={['Кардар сайттан заказ бергенде, ал бул жерге «Жаңы» абалында түшөт.', 'Кардардын номерин бассаңыз, WhatsApp ачылат — заказды тактап алыңыз.', 'Абалын өзгөртүп турыңыз: Жаңы → Ырасталды → Жөнөтүлдү → Бүттү. Кардар аны өзүнүн кабинетинен көрөт.', 'Жаңы заказдарды көрүү үчүн «Жаңыртуу» басыңыз.']} />
      <div className="ad-bar">
        <select className="ad-in" value={st} onChange={(e) => setSt(e.target.value)}><option value="">Бардык заказдар</option>{OST.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
        <button className="ad-btn" onClick={load}><I n="refresh-cw" s={15} /> Жаңыртуу</button>
      </div>
      {msg ? <div className="ad-err">{msg}</div> : null}
      {!rows ? <p className="ad-muted">Жүктөлүүдө…</p> : !list.length ? <p className="ad-muted">Заказ жок.</p> : null}
      <div className="ad-list">
        {list.map((r) => (
          <div className={'ad-card st-' + r.status} key={r.id}>
            <div className="ad-ch"><b>№{r.id}</b><span>{dt(r.created_at)}</span>
              <select className="ad-in sm" value={r.status} onChange={(e) => setStatus(r, e.target.value)}>{OST.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></div>
            <div>{r.customer_name || 'Аты жок'} · {r.phone ? <a href={waLink(r.phone)} target="_blank" rel="noopener">{r.phone}</a> : '—'}</div>
            <small className="ad-muted">{[r.city, r.address].filter(Boolean).join(', ') || 'Дарек жок'}</small>
            <div className="ad-tags"><span className={'pill ' + (r.delivery === 'pickup' ? 'st-confirmed' : 'st-new')}>{r.delivery === 'pickup' ? 'Өзү алып кетет' : 'Жеткирүү'}</span><span className={'pill ' + (r.payment === 'qr' ? 'st-shipped' : 'st-done')}>{r.payment === 'qr' ? 'QR-код' : 'Накталай'}</span></div>
            {r.comment ? <small>Комментарий: {r.comment}</small> : null}
            <ul className="ad-oitems">{(r.items || []).map((it, i) => <li key={i}><span className="ad-oth">{img[it.sku] ? <img src={img[it.sku]} alt="" /> : <I n="package" s={18} />}</span><span className="ad-on">{it.name}</span><span className="ad-muted">× {it.qty}</span><b>{som(it.price * it.qty)}</b></li>)}</ul>
            <b>Жалпы: {som(r.total)}</b>
          </div>
        ))}
      </div>
    </div>
  );
}

