import { useEffect, useMemo, useState } from 'react';
import { supabase } from '../lib/supabase.js';
import { CAT } from '../data/catalog.js';
import Icon from './Icon.jsx';
const I = ({ n, s = 18 }) => <Icon n={n} className="adi" style={{ width: s, height: s }} />;

const CATS = [...CAT.map((c) => c[0]), 'Аксессуары'].filter((v, i, a) => a.indexOf(v) === i);
const SUBS = [['case', 'Чехолдор'], ['glass', 'Коргоочу айнек'], ['charger', 'Кубаттагычтар'], ['headphones', 'Кулакчындар'], ['cable', 'Кабелдер'], ['powerbank', 'Повербанктар']];
const TAGS = [['', '—'], ['hit', 'Хит'], ['new', 'Жаңы'], ['sale', 'Арзандатуу']];
const BRANDS = [['ip', 'iPhone'], ['sm', 'Samsung'], ['rd', 'Redmi / Xiaomi']];
const KINDS = [['base', 'Жөнөкөй'], ['pro', 'Pro'], ['max', 'Pro Max / Ultra']];
const OST = [['new', 'Жаңы'], ['confirmed', 'Ырасталды'], ['shipped', 'Жөнөтүлдү'], ['done', 'Бүттү'], ['cancelled', 'Жокко чыгарылды']];
const LST = [['new', 'Жаңы'], ['called', 'Чалынды'], ['done', 'Бүттү']];
const som = (n) => (n == null ? '' : Number(n).toLocaleString('ru-RU').replace(/,/g, ' ') + ' сом');
const dt = (s) => new Date(s).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
const waLink = (p) => 'https://wa.me/' + String(p || '').replace(/\D/g, '');

const toast = (m, bad) => dispatchEvent(new CustomEvent('ad-toast', { detail: { m, bad } }));
function Toasts() {
  const [list, setList] = useState([]);
  useEffect(() => { const h = (e) => { const id = Math.random(); setList((l) => [...l, { id, ...e.detail }]); setTimeout(() => setList((l) => l.filter((x) => x.id !== id)), 2600); }; addEventListener('ad-toast', h); return () => removeEventListener('ad-toast', h); }, []);
  return <div className="toasts">{list.map((t) => <div key={t.id} className={'toast' + (t.bad ? ' bad' : '')}><I n={t.bad ? 'x' : 'check'} s={16} /> {t.m}</div>)}</div>;
}
function Help({ title, steps }) {
  return (
    <details className="help" open>
      <summary><I n="lightbulb" s={16} /> {title}</summary>
      <ol>{steps.map((x, i) => <li key={i}>{x}</li>)}</ol>
    </details>
  );
}

/* shrink a picked photo to ≤1200px WebP before upload */
async function shrink(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = url; });
    const k = Math.min(1, 1200 / Math.max(img.width, img.height));
    const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return await new Promise((ok) => c.toBlob(ok, 'image/webp', 0.88));
  } finally { URL.revokeObjectURL(url); }
}
async function upload(file) {
  const blob = await shrink(file);
  const path = 'u/' + Date.now() + '-' + Math.random().toString(36).slice(2, 7) + '.webp';
  const { error } = await supabase.storage.from('products').upload(path, blob, { contentType: 'image/webp', upsert: false });
  if (error) throw error;
  return supabase.storage.from('products').getPublicUrl(path).data.publicUrl;
}

function Photo({ value, onChange }) {
  const [busy, setBusy] = useState(false); const [err, setErr] = useState('');
  return (
    <div className="ad-photo">
      <div className="ad-prev">{value ? <img src={value} alt="" /> : <span>Сүрөт жок</span>}</div>
      <div className="ad-photo-r">
        <label className="ad-btn"><I n="camera" s={16} />{busy ? 'Жүктөлүүдө…' : value ? 'Башка сүрөт тандоо' : 'Телефондон / компьютерден сүрөт тандоо'}
          <input type="file" accept="image/*" hidden disabled={busy} onChange={async (e) => {
            const f = e.target.files?.[0]; e.target.value = ''; if (!f) return;
            setBusy(true); setErr('');
            try { onChange(await upload(f)); toast('Сүрөт жүктөлдү. Эми «Сактоо» баскычын басыңыз'); } catch (x) { setErr('Жүктөлгөн жок: ' + (x.message || x)); } finally { setBusy(false); }
          }} />
        </label>
        <input className="ad-in" placeholder="же сүрөттүн шилтемеси (https://…)" value={value || ''} onChange={(e) => onChange(e.target.value)} />
        {value ? <button type="button" className="ad-link" onClick={() => onChange('')}>Сүрөттү алып салуу</button> : null}
        {err ? <small className="ad-err">{err}</small> : null}
      </div>
    </div>
  );
}

function Modal({ title, onClose, children }) {
  return (
    <div className="ad-ov" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="ad-modal"><div className="ad-mh"><b>{title}</b><button className="ad-x" onClick={onClose} aria-label="Жабуу"><I n="x" s={18} /></button></div>{children}</div>
    </div>
  );
}

/* ---------------- products ---------------- */
function ProductForm({ row, onSaved, onClose }) {
  const [f, setF] = useState(() => ({ name_ru: '', name_ky: '', name_en: '', category: CATS[0], price: '', old_price: '', tag: '', in_stock: true, active: true, image_url: '', render: 'cube', ...row }));
  const [busy, setBusy] = useState(false); const [err, setErr] = useState('');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  const save = async (e) => {
    e.preventDefault(); setErr('');
    if (!f.name_ru.trim() || !f.price) { setErr('Атын жана баасын жазыңыз'); return; }
    if (f.image_url && !/^https:\/\//.test(f.image_url)) { setErr('Сүрөттүн шилтемеси https:// менен башталышы керек'); return; }
    setBusy(true);
    const d = { name_ru: f.name_ru.trim(), name_ky: f.name_ky?.trim() || null, name_en: f.name_en?.trim() || null, category: f.category, price: parseInt(f.price, 10), old_price: f.old_price ? parseInt(f.old_price, 10) : null, tag: f.tag || null, in_stock: !!f.in_stock, active: !!f.active, image_url: f.image_url || null, render: f.render || 'cube', sub: f.category === 'Аксессуары' ? (f.sub || 'case') : null };
    let r;
    if (row?.id) r = await supabase.from('products').update(d).eq('id', row.id);
    else r = await supabase.from('products').insert({ ...d, sku: 'ED-' + Date.now().toString().slice(-6), sort: 999 });
    setBusy(false);
    if (r.error) setErr(r.error.message); else { toast(row?.id ? 'Товар сакталды' : 'Жаңы товар кошулду'); onSaved(); }
  };
  return (
    <Modal title={row?.id ? 'Товарды өзгөртүү' : 'Жаңы товар'} onClose={onClose}>
      <form className="ad-form" onSubmit={save}>
        <Photo value={f.image_url} onChange={(v) => setF({ ...f, image_url: v })} />
        <label>Аты (орусча) *<input className="ad-in" value={f.name_ru} onChange={set('name_ru')} required /></label>
        <label>Аты (кыргызча)<input className="ad-in" value={f.name_ky || ''} onChange={set('name_ky')} placeholder="бош калтырса — орусчасы чыгат" /></label>
        <label>Аты (англисче)<input className="ad-in" value={f.name_en || ''} onChange={set('name_en')} placeholder="бош калтырса болот" /></label>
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
        <button className="ad-btn pri" disabled={busy}>{busy ? 'Сакталууда…' : 'Сактоо'}</button>
      </form>
    </Modal>
  );
}

function Products() {
  const [rows, setRows] = useState(null); const [q, setQ] = useState(''); const [cat, setCat] = useState(''); const [ed, setEd] = useState(null); const [msg, setMsg] = useState('');
  const load = async () => { const { data, error } = await supabase.from('products').select('*').order('sort').order('id'); setRows(error ? [] : data); if (error) setMsg(error.message); };
  useEffect(() => { load(); }, []);
  const list = useMemo(() => (rows || []).filter((r) => (!cat || r.category === cat) && (!q || r.name_ru.toLowerCase().includes(q.toLowerCase()) || r.sku?.toLowerCase().includes(q.toLowerCase()))), [rows, q, cat]);
  const patch = async (r, d) => { const { error } = await supabase.from('products').update(d).eq('id', r.id); if (error) { setMsg(error.message); toast('Сакталган жок', 1); } else { toast('Өзгөртүү сакталды'); load(); } };
  const del = async (r) => { if (!confirm('«' + r.name_ru + '» товарын биротоло өчүрөсүзбү? Муну кайтаруу мүмкүн эмес.')) return; const { error } = await supabase.from('products').delete().eq('id', r.id); if (error) { setMsg(error.message); toast('Өчүрүлгөн жок', 1); } else { toast('Товар өчүрүлдү'); load(); } };
  return (
    <div>
      <Help title="Товарлар менен кантип иштөө керек" steps={['Жаңы товар кошуу үчүн «Жаңы товар» баскычын басыңыз, атын, баасын, категориясын жазып, сүрөт жүктөп, «Сактоо» басыңыз.', 'Товардын атын, баасын же сүрөтүн алмаштыруу үчүн анын жанындагы «Өзгөртүү» баскычын басыңыз.', '«Сатыкта бар» белгисин алсаңыз, сайтта «Под заказ» деп чыгат. «Сайтта көрүнөт» белгисин алсаңыз, товар убактылуу жашырылат.', '«Өчүрүү» товарды биротоло өчүрөт. Ишенбесеңиз, анын ордуна жашырып коюңуз.', 'Өзгөртүүлөр сайтка дароо чыгат — сайтты жаңыртып (F5) көрүңүз.']} />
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
              <button className="ad-btn" onClick={() => setEd(r)}><I n="pencil" s={15} /> Өзгөртүү</button>
              <button className="ad-btn del" onClick={() => del(r)}><I n="trash-2" s={15} /> Өчүрүү</button>
            </div>
          </div>
        ))}
      </div>
      {ed ? <ProductForm row={ed} onClose={() => setEd(null)} onSaved={() => { setEd(null); load(); }} /> : null}
    </div>
  );
}

/* ---------------- phones ---------------- */
function PhoneForm({ row, onSaved, onClose }) {
  const [f, setF] = useState(() => ({ brand: 'ip', model: '', price_text: '', spec: '', kind: 'base', tag: '', active: true, image_url: '', color: '#c8ccd2', cam: 'v3', ...row }));
  const [busy, setBusy] = useState(false); const [err, setErr] = useState('');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  const save = async (e) => {
    e.preventDefault(); setErr('');
    if (!f.model.trim() || !f.price_text.trim()) { setErr('Моделин жана баасын жазыңыз'); return; }
    if (f.image_url && !/^https:\/\//.test(f.image_url)) { setErr('Сүрөттүн шилтемеси https:// менен башталышы керек'); return; }
    setBusy(true);
    const d = { brand: f.brand, model: f.model.trim(), price_text: f.price_text.trim(), spec: f.spec?.trim() || null, kind: f.kind, tag: f.tag?.trim() || null, active: !!f.active, image_url: f.image_url || null, color: f.color, cam: f.cam };
    const r = row?.id ? await supabase.from('phones').update(d).eq('id', row.id) : await supabase.from('phones').insert({ ...d, sort: 99 });
    setBusy(false);
    if (r.error) setErr(r.error.message); else { toast(row?.id ? 'Телефон сакталды' : 'Жаңы телефон кошулду'); onSaved(); }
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
        <label>Белги<input className="ad-in" value={f.tag || ''} onChange={set('tag')} placeholder="мис.: Жаңы, Хит" /></label>
        <label className="ad-chk"><input type="checkbox" checked={!!f.active} onChange={set('active')} /> Сайтта көрсөтүү (белгисиз болсо — жашырылат)</label>
        {err ? <div className="ad-err">{err}</div> : null}
        <button className="ad-btn pri" disabled={busy}>{busy ? 'Сакталууда…' : 'Сактоо'}</button>
      </form>
    </Modal>
  );
}

function Phones() {
  const [rows, setRows] = useState(null); const [br, setBr] = useState(''); const [ed, setEd] = useState(null); const [msg, setMsg] = useState('');
  const load = async () => { const { data, error } = await supabase.from('phones').select('*').order('brand').order('sort').order('id'); setRows(error ? [] : data); if (error) setMsg(error.message); };
  useEffect(() => { load(); }, []);
  const list = (rows || []).filter((r) => !br || r.brand === br);
  const patch = async (r, d) => { const { error } = await supabase.from('phones').update(d).eq('id', r.id); if (error) { setMsg(error.message); toast('Сакталган жок', 1); } else { toast('Өзгөртүү сакталды'); load(); } };
  const del = async (r) => { if (!confirm('«' + r.model + '» телефонун биротоло өчүрөсүзбү? Муну кайтаруу мүмкүн эмес.')) return; const { error } = await supabase.from('phones').delete().eq('id', r.id); if (error) { setMsg(error.message); toast('Өчүрүлгөн жок', 1); } else { toast('Телефон өчүрүлдү'); load(); } };
  return (
    <div>
      <Help title="Телефондор менен кантип иштөө керек" steps={['Бренд тандап (iPhone, Samsung, Redmi), керектүү телефондорду гана көрсөтсөңүз болот.', 'Баасын өзгөртүү үчүн «Өзгөртүү» басып, «Баасы» талаасына жазыңыз, мисалы: 85–95 миң.', 'Жаңы модель кошуу үчүн «Жаңы телефон» басыңыз, бренд, модель, баа жазып, сүрөт жүктөңүз.', '«Сайтта көрүнөт» белгисин алсаңыз, телефон сайттан жашырылат.']} />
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
              <button className="ad-btn" onClick={() => setEd(r)}><I n="pencil" s={15} /> Өзгөртүү</button>
              <button className="ad-btn del" onClick={() => del(r)}><I n="trash-2" s={15} /> Өчүрүү</button>
            </div>
          </div>
        ))}
      </div>
      {ed ? <PhoneForm row={ed} onClose={() => setEd(null)} onSaved={() => { setEd(null); load(); }} /> : null}
    </div>
  );
}

/* ---------------- orders & leads ---------------- */
function Orders() {
  const [rows, setRows] = useState(null); const [st, setSt] = useState(''); const [msg, setMsg] = useState('');
  const load = async () => { const { data, error } = await supabase.from('orders').select('*').order('created_at', { ascending: false }).limit(300); setRows(error ? [] : data); if (error) setMsg(error.message); };
  useEffect(() => { load(); }, []);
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
            <ul className="ad-items">{(r.items || []).map((it, i) => <li key={i}>{it.name} × {it.qty} — {som(it.price * it.qty)}</li>)}</ul>
            <b>Жалпы: {som(r.total)}</b>
          </div>
        ))}
      </div>
    </div>
  );
}

function Leads() {
  const [rows, setRows] = useState(null); const [msg, setMsg] = useState('');
  const load = async () => { const { data, error } = await supabase.from('leads').select('*').order('created_at', { ascending: false }).limit(300); setRows(error ? [] : data); if (error) setMsg(error.message); };
  useEffect(() => { load(); }, []);
  const setStatus = async (r, s) => { const { error } = await supabase.from('leads').update({ status: s }).eq('id', r.id); if (error) { setMsg(error.message); toast('Сакталган жок', 1); } else { toast('Арыздын абалы өзгөрдү'); load(); } };
  return (
    <div>
      <Help title="Арыздар деген эмне" steps={['Кардар сайтта «Перезвоните» же «Консультация» формасын толтурса, анын номери бул жерге түшөт.', 'Номерди бассаңыз, WhatsApp ачылат. Чалып же жазып болгондон кийин абалын «Чалынды» же «Бүттү» кылыңыз.']} />
      <div className="ad-bar"><button className="ad-btn" onClick={load}><I n="refresh-cw" s={15} /> Жаңыртуу</button></div>
      {msg ? <div className="ad-err">{msg}</div> : null}
      {!rows ? <p className="ad-muted">Жүктөлүүдө…</p> : !rows.length ? <p className="ad-muted">Арыз жок.</p> : null}
      <div className="ad-list">
        {(rows || []).map((r) => (
          <div className={'ad-card st-' + r.status} key={r.id}>
            <div className="ad-ch"><b>{r.type || 'Арыз'}</b><span>{dt(r.created_at)}</span>
              <select className="ad-in sm" value={r.status} onChange={(e) => setStatus(r, e.target.value)}>{LST.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></div>
            <div>{r.name || 'Аты жок'} · {r.phone ? <a href={waLink(r.phone)} target="_blank" rel="noopener">{r.phone}</a> : '—'}</div>
            {r.payload && Object.keys(r.payload).length ? <small className="ad-muted">{Object.entries(r.payload).map(([k, v]) => k + ': ' + (typeof v === 'object' ? JSON.stringify(v) : v)).join(' · ')}</small> : null}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- dashboard ---------------- */
const PALETTE = ['#14b8a6', '#2563eb', '#f59e0b', '#8b5cf6', '#ef4444', '#22c55e', '#0ea5e9', '#64748b'];

function Bars({ data }) {
  const max = Math.max(1, ...data.map((d) => d.v));
  const W = 560, H = 200, bw = W / data.length;
  return (
    <svg viewBox={`0 0 ${W} ${H + 24}`} className="dash-svg" role="img" aria-label="Заказдар күн боюнча">
      {[0, .25, .5, .75, 1].map((g) => <line key={g} x1="0" x2={W} y1={H - g * H} y2={H - g * H} stroke="#e8edf5" />)}
      {data.map((d, i) => {
        const h = (d.v / max) * (H - 12);
        return (<g key={i}>
          <rect x={i * bw + bw * .2} y={H - h} width={bw * .6} height={Math.max(h, d.v ? 3 : 0)} rx="4" fill="#14b8a6"><title>{d.l}: {d.v}</title></rect>
          {d.v ? <text x={i * bw + bw / 2} y={H - h - 4} textAnchor="middle" fontSize="11" fill="#0f172a" fontWeight="700">{d.v}</text> : null}
          {i % 2 === 0 ? <text x={i * bw + bw / 2} y={H + 16} textAnchor="middle" fontSize="10" fill="#94a3b8">{d.l}</text> : null}
        </g>);
      })}
    </svg>
  );
}

function Donut({ parts, center, sub }) {
  const tot = parts.reduce((a, p) => a + p.v, 0) || 1;
  let acc = 0; const R = 70, C = 2 * Math.PI * R;
  return (
    <div className="donut">
      <svg viewBox="0 0 180 180" className="dash-svg">
        <circle cx="90" cy="90" r={R} fill="none" stroke="#eef2f7" strokeWidth="22" />
        {parts.map((p, i) => { const len = (p.v / tot) * C; const el = <circle key={i} cx="90" cy="90" r={R} fill="none" stroke={p.c} strokeWidth="22" strokeDasharray={`${len} ${C - len}`} strokeDashoffset={-acc} transform="rotate(-90 90 90)"><title>{p.l}: {p.v}</title></circle>; acc += len; return el; })}
        <text x="90" y="88" textAnchor="middle" fontSize="26" fontWeight="800" fill="#0f172a">{center}</text>
        <text x="90" y="108" textAnchor="middle" fontSize="11" fill="#64748b">{sub}</text>
      </svg>
      <ul className="legend">{parts.map((p, i) => <li key={i}><i style={{ background: p.c }} />{p.l}<b>{p.v}</b></li>)}</ul>
    </div>
  );
}

function Clock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(t); }, []);
  return (
    <div className="tile clock">
      <div className="big">{now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}</div>
      <div>{['Жекшемби','Дүйшөмбү','Шейшемби','Шаршемби','Бейшемби','Жума','Ишемби'][now.getDay()]}, {now.getDate()}-{['январь','февраль','март','апрель','май','июнь','июль','август','сентябрь','октябрь','ноябрь','декабрь'][now.getMonth()]} {now.getFullYear()}</div>
    </div>
  );
}

function Dashboard({ go }) {
  const [d, setD] = useState(null);
  useEffect(() => {
    (async () => {
      const [pr, ph, or, le] = await Promise.all([
        supabase.from('products').select('id,name_ru,category,price,in_stock,active,image_url'),
        supabase.from('phones').select('id,brand,active'),
        supabase.from('orders').select('*').order('created_at', { ascending: false }).limit(500),
        supabase.from('leads').select('*').order('created_at', { ascending: false }).limit(200),
      ]);
      setD({ pr: pr.data || [], ph: ph.data || [], or: or.data || [], le: le.data || [] });
    })();
  }, []);
  if (!d) return <p className="ad-muted">Жүктөлүүдө…</p>;
  const newOrders = d.or.filter((o) => o.status === 'new').length;
  const revenue = d.or.filter((o) => o.status !== 'cancelled').reduce((a, o) => a + (o.total || 0), 0);
  const newLeads = d.le.filter((l) => l.status === 'new').length;
  const days = [...Array(14)].map((_, i) => { const x = new Date(); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - 13 + i); return x; });
  const bars = days.map((x) => ({ l: x.getDate() + '.' + String(x.getMonth() + 1).padStart(2, '0'), v: d.or.filter((o) => { const c = new Date(o.created_at); return c >= x && c < new Date(x.getTime() + 864e5); }).length }));
  const cats = {}; d.pr.forEach((p) => { cats[p.category] = (cats[p.category] || 0) + 1; });
  const parts = Object.entries(cats).sort((a, b) => b[1] - a[1]).map(([l, v], i) => ({ l, v, c: PALETTE[i % PALETTE.length] }));
  const brands = { ip: 'iPhone', sm: 'Samsung', rd: 'Redmi' };
  const ph = Object.entries(brands).map(([k, l], i) => ({ l, v: d.ph.filter((x) => x.brand === k).length, c: PALETTE[i + 1] }));
  const out = d.pr.filter((p) => !p.in_stock || !p.active);
  return (
    <div className="dash">
      <section className="card guide">
        <div className="card-h"><div><b>Кош келиңиз!</b><small>Сол жактагы менюдан бөлүмдү тандаңыз (телефондо — меню баскычы)</small></div></div>
        <div className="g-steps">
          <button onClick={() => go('products')}><span><I n="package" s={22} /></span><b>Товарлар</b><small>Камера, роутер ж.б. кошуу, баасын өзгөртүү, сүрөт жүктөө, өчүрүү</small></button>
          <button onClick={() => go('phones')}><span><I n="smartphone" s={22} /></span><b>Телефондор</b><small>iPhone, Samsung, Redmi моделдери жана баалары</small></button>
          <button onClick={() => go('orders')}><span><I n="receipt" s={22} /></span><b>Заказдар</b><small>Кардарлардын заказдары, абалын белгилөө</small></button>
          <button onClick={() => go('leads')}><span><I n="phone-call" s={22} /></span><b>Арыздар</b><small>«Перезвоните» деп калтырылган номерлер</small></button>
        </div>
      </section>
      <div className="tiles">
        <button className="tile" onClick={() => go('orders')}><span className="ico t1"><I n="receipt" s={24} /></span><div><div className="big">{d.or.length}</div><small>Бардык заказдар</small><em>{newOrders} жаңы</em></div></button>
        <button className="tile" onClick={() => go('orders')}><span className="ico t2"><I n="banknote" s={24} /></span><div><div className="big">{Number(revenue).toLocaleString('ru-RU').replace(/,/g, ' ')}</div><small>Жалпы сатуу</small><em>сом</em></div></button>
        <button className="tile" onClick={() => go('products')}><span className="ico t3"><I n="package" s={24} /></span><div><div className="big">{d.pr.length}</div><small>Товарлар</small><em>{d.pr.filter((p) => p.active).length} сайтта · {d.ph.length} телефон</em></div></button>
        <button className="tile" onClick={() => go('leads')}><span className="ico t4"><I n="phone-call" s={24} /></span><div><div className="big">{d.le.length}</div><small>Арыздар</small><em>{newLeads} жаңы</em></div></button>
        <Clock />
      </div>
      <div className="grid2">
        <section className="card"><div className="card-h"><div><b>Заказдар</b><small>Акыркы 14 күн</small></div><button className="ad-btn sm" onClick={() => go('orders')}>Баары →</button></div><Bars data={bars} /></section>
        <section className="card"><div className="card-h"><div><b>Товарлар</b><small>Категория боюнча</small></div></div><Donut parts={parts} center={d.pr.length} sub="товар" /></section>
      </div>
      <div className="grid3">
        <section className="card span2"><div className="card-h"><div><b>Акыркы заказдар</b><small>Жаңылары биринчи</small></div><button className="ad-btn sm" onClick={() => go('orders')}>Баары →</button></div>
          {!d.or.length ? <p className="ad-muted empty">Азырынча заказ жок. Кардар сайттан заказ бергенде ушул жерде чыгат.</p> :
            <div className="tbl-w"><table className="tbl"><thead><tr><th>№</th><th>Кардар</th><th>Телефон</th><th>Сумма</th><th>Абалы</th><th>Убакыт</th></tr></thead>
              <tbody>{d.or.slice(0, 8).map((o) => <tr key={o.id}><td>#{o.id}</td><td>{o.customer_name || '—'}</td><td>{o.phone ? <a href={waLink(o.phone)} target="_blank" rel="noopener">{o.phone}</a> : '—'}</td><td><b>{som(o.total)}</b></td><td><span className={'pill st-' + o.status}>{OST.find((s) => s[0] === o.status)?.[1] || o.status}</span></td><td>{dt(o.created_at)}</td></tr>)}</tbody></table></div>}
        </section>
        <section className="card"><div className="card-h"><div><b>Телефондор</b><small>Бренд боюнча</small></div><button className="ad-btn sm" onClick={() => go('phones')}>→</button></div><Donut parts={ph} center={d.ph.length} sub="модель" /></section>
      </div>
      <div className="grid2">
        <section className="card"><div className="card-h"><div><b>Көңүл буруңуз</b><small>Жок же жашырылган товарлар</small></div><button className="ad-btn sm" onClick={() => go('products')}>→</button></div>
          {!out.length ? <p className="ad-muted empty">Баары сатыкта жана сайтта көрүнүп турат</p> :
            <ul className="mini">{out.slice(0, 8).map((p) => <li key={p.id}><span className="mth">{p.image_url ? <img src={p.image_url} alt="" /> : null}</span><span className="mn">{p.name_ru}</span><span className={'pill ' + (!p.active ? 'st-cancelled' : 'st-shipped')}>{!p.active ? 'Жашырылган' : 'Жок'}</span></li>)}</ul>}
        </section>
        <section className="card"><div className="card-h"><div><b>Акыркы арыздар</b><small>«Перезвоните»</small></div><button className="ad-btn sm" onClick={() => go('leads')}>→</button></div>
          {!d.le.length ? <p className="ad-muted empty">Азырынча арыз жок.</p> :
            <ul className="mini">{d.le.slice(0, 6).map((l) => <li key={l.id}><span className="mn">{l.name || 'Аты жок'} · {l.phone ? <a href={waLink(l.phone)} target="_blank" rel="noopener">{l.phone}</a> : '—'}</span><small className="ad-muted">{dt(l.created_at)}</small></li>)}</ul>}
        </section>
      </div>
    </div>
  );
}

/* ---------------- shell ---------------- */
const NAV = [['dash', 'layout-dashboard', 'Башкы бет'], ['products', 'package', 'Товарлар'], ['phones', 'smartphone', 'Телефондор'], ['orders', 'receipt', 'Заказдар'], ['leads', 'phone-call', 'Арыздар']];

export default function AdminPage({ sess }) {
  const [ok, setOk] = useState(null); const [tab, setTab] = useState('dash'); const [side, setSide] = useState(false);
  useEffect(() => {
    if (!sess) { setOk(false); return; }
    supabase.rpc('is_admin').then(({ data }) => setOk(!!data));
  }, [sess]);
  const close = () => { history.replaceState(null, '', location.pathname); dispatchEvent(new HashChangeEvent('hashchange')); };
  const logout = async () => { await supabase.auth.signOut(); close(); };
  const go = (k) => { setTab(k); setSide(false); scrollTo(0, 0); };
  const title = NAV.find((n) => n[0] === tab)?.[2];

  if (ok === null || !sess || !ok) {
    return (
      <section id="adminPage" className="ad-gate">
        <div className="gate-card">
          <div className="gate-logo"><span><I n="shield-check" s={32} /></span><b>ELDIK<i>.KG</i></b><small>Админ панель</small></div>
          {ok === null ? <p>Текшерилүүдө…</p>
            : !sess ? <><p>Админ панелге кирүү үчүн аккаунтуңузга кириңиз.</p><a className="ad-btn pri" href="#login" onClick={() => sessionStorage.setItem('eldik-after', 'admin')}>Кирүү</a></>
            : <><p>Бул аккаунтта ({sess.user.email}) админ укугу жок.</p><button className="ad-btn" onClick={logout}>Башка аккаунт менен кирүү</button></>}
          <button className="ad-link2" onClick={close}>← Сайтка кайтуу</button>
        </div>
      </section>
    );
  }
  const em = sess.user.email || '';
  return (
    <section id="adminPage" className={'ad-shell' + (side ? ' side-open' : '')}>
      <aside className="ad-side">
        <div className="side-logo"><span className="lg"><I n="shield-check" s={20} /></span><b>ELDIK<i>.KG</i></b></div>
        <div className="side-me"><div className="av">{em.charAt(0).toUpperCase()}</div><b>{em.split('@')[0]}</b><small>Администратор</small></div>
        <div className="side-cap">Навигация</div>
        <nav>{NAV.map(([k, i, l]) => <button key={k} className={tab === k ? 'on' : ''} onClick={() => go(k)}><span><I n={i} /></span>{l}</button>)}</nav>
        <div className="side-cap">Сайт</div>
        <nav><button onClick={close}><span><I n="globe" /></span>Сайтты ачуу</button><button onClick={logout}><span><I n="log-out" /></span>Чыгуу</button></nav>
      </aside>
      <div className="ad-scrim" onClick={() => setSide(false)} />
      <div className="ad-main">
        <header className="ad-head">
          <button className="burger" onClick={() => setSide(!side)} aria-label="Меню"><I n="menu" s={20} /></button>
          <div className="crumb"><small>Админ · {title}</small><b>{title}</b></div>
          <div className="head-r"><span className="ad-muted hide-sm">{em}</span><div className="av sm">{em.charAt(0).toUpperCase()}</div></div>
        </header>
        <Toasts />
        <div className="ad-content">
          {tab === 'dash' ? <Dashboard go={go} /> : <section className="card">{tab === 'products' ? <Products /> : tab === 'phones' ? <Phones /> : tab === 'orders' ? <Orders /> : <Leads />}</section>}
        </div>
      </div>
    </section>
  );
}
