import { useEffect, useMemo, useState } from 'react';
import { supabase } from '../lib/supabase.js';
import { CAT } from '../data/catalog.js';

const CATS = CAT.map((c) => c[0]);
const TAGS = [['', '—'], ['hit', 'Хит'], ['new', 'Жаңы'], ['sale', 'Арзандатуу']];
const BRANDS = [['ip', 'iPhone'], ['sm', 'Samsung'], ['rd', 'Redmi / Xiaomi']];
const KINDS = [['base', 'Жөнөкөй'], ['pro', 'Pro'], ['max', 'Pro Max / Ultra']];
const OST = [['new', 'Жаңы'], ['confirmed', 'Ырасталды'], ['shipped', 'Жөнөтүлдү'], ['done', 'Бүттү'], ['cancelled', 'Жокко чыгарылды']];
const LST = [['new', 'Жаңы'], ['called', 'Чалынды'], ['done', 'Бүттү']];
const som = (n) => (n == null ? '' : Number(n).toLocaleString('ru-RU').replace(/,/g, ' ') + ' сом');
const dt = (s) => new Date(s).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
const waLink = (p) => 'https://wa.me/' + String(p || '').replace(/\D/g, '');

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
        <label className="ad-btn">{busy ? 'Жүктөлүүдө…' : '📷 Сүрөт жүктөө'}
          <input type="file" accept="image/*" hidden disabled={busy} onChange={async (e) => {
            const f = e.target.files?.[0]; e.target.value = ''; if (!f) return;
            setBusy(true); setErr('');
            try { onChange(await upload(f)); } catch (x) { setErr('Жүктөлгөн жок: ' + (x.message || x)); } finally { setBusy(false); }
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
      <div className="ad-modal"><div className="ad-mh"><b>{title}</b><button className="ad-x" onClick={onClose}>✕</button></div>{children}</div>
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
    const d = { name_ru: f.name_ru.trim(), name_ky: f.name_ky?.trim() || null, name_en: f.name_en?.trim() || null, category: f.category, price: parseInt(f.price, 10), old_price: f.old_price ? parseInt(f.old_price, 10) : null, tag: f.tag || null, in_stock: !!f.in_stock, active: !!f.active, image_url: f.image_url || null, render: f.render || 'cube' };
    let r;
    if (row?.id) r = await supabase.from('products').update(d).eq('id', row.id);
    else r = await supabase.from('products').insert({ ...d, sku: 'ED-' + Date.now().toString().slice(-6), sort: 999 });
    setBusy(false);
    if (r.error) setErr(r.error.message); else onSaved();
  };
  return (
    <Modal title={row?.id ? 'Товарды өзгөртүү' : 'Жаңы товар'} onClose={onClose}>
      <form className="ad-form" onSubmit={save}>
        <Photo value={f.image_url} onChange={(v) => setF({ ...f, image_url: v })} />
        <label>Аты (орусча) *<input className="ad-in" value={f.name_ru} onChange={set('name_ru')} required /></label>
        <label>Аты (кыргызча)<input className="ad-in" value={f.name_ky || ''} onChange={set('name_ky')} /></label>
        <label>Аты (англисче)<input className="ad-in" value={f.name_en || ''} onChange={set('name_en')} /></label>
        <label>Категория<select className="ad-in" value={f.category} onChange={set('category')}>{CATS.map((c) => <option key={c}>{c}</option>)}</select></label>
        <div className="ad-2">
          <label>Баасы, сом *<input className="ad-in" type="number" min="0" value={f.price} onChange={set('price')} required /></label>
          <label>Эски баасы<input className="ad-in" type="number" min="0" value={f.old_price || ''} onChange={set('old_price')} placeholder="арзандатуу үчүн" /></label>
        </div>
        <label>Белги<select className="ad-in" value={f.tag || ''} onChange={set('tag')}>{TAGS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label>
        <label className="ad-chk"><input type="checkbox" checked={!!f.in_stock} onChange={set('in_stock')} /> Бар (сатыкта)</label>
        <label className="ad-chk"><input type="checkbox" checked={!!f.active} onChange={set('active')} /> Сайтта көрсөтүү</label>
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
  const patch = async (r, d) => { const { error } = await supabase.from('products').update(d).eq('id', r.id); if (error) setMsg(error.message); else load(); };
  const del = async (r) => { if (!confirm('«' + r.name_ru + '» товарын биротоло өчүрөсүзбү? Муну кайтаруу мүмкүн эмес.')) return; const { error } = await supabase.from('products').delete().eq('id', r.id); if (error) setMsg(error.message); else load(); };
  return (
    <div>
      <div className="ad-bar">
        <input className="ad-in" placeholder="🔍 Издөө…" value={q} onChange={(e) => setQ(e.target.value)} />
        <select className="ad-in" value={cat} onChange={(e) => setCat(e.target.value)}><option value="">Бардык категориялар</option>{CATS.map((c) => <option key={c}>{c}</option>)}</select>
        <button className="ad-btn pri" onClick={() => setEd({})}>＋ Жаңы товар</button>
      </div>
      {msg ? <div className="ad-err">{msg}</div> : null}
      {!rows ? <p className="ad-muted">Жүктөлүүдө…</p> : <p className="ad-muted">{list.length} товар</p>}
      <div className="ad-list">
        {list.map((r) => (
          <div className={'ad-row' + (r.active ? '' : ' off')} key={r.id}>
            <div className="ad-th">{r.image_url ? <img src={r.image_url} alt="" loading="lazy" /> : <span>—</span>}</div>
            <div className="ad-info"><b>{r.name_ru}</b><small>{r.category} · {r.sku}{r.tag ? ' · ' + (TAGS.find((t) => t[0] === r.tag)?.[1] || r.tag) : ''}</small>
              <div className="ad-price">{som(r.price)}{r.old_price ? <s>{som(r.old_price)}</s> : null}</div></div>
            <div className="ad-acts">
              <label className="ad-sw" title="Сатыкта бар"><input type="checkbox" checked={r.in_stock} onChange={(e) => patch(r, { in_stock: e.target.checked })} /> Бар</label>
              <label className="ad-sw" title="Сайтта көрүнөт"><input type="checkbox" checked={r.active} onChange={(e) => patch(r, { active: e.target.checked })} /> Көрүнөт</label>
              <button className="ad-btn" onClick={() => setEd(r)}>✏️ Өзгөртүү</button>
              <button className="ad-btn del" onClick={() => del(r)}>🗑 Өчүрүү</button>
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
    if (r.error) setErr(r.error.message); else onSaved();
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
        <label className="ad-chk"><input type="checkbox" checked={!!f.active} onChange={set('active')} /> Сайтта көрсөтүү</label>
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
  const patch = async (r, d) => { const { error } = await supabase.from('phones').update(d).eq('id', r.id); if (error) setMsg(error.message); else load(); };
  const del = async (r) => { if (!confirm('«' + r.model + '» телефонун биротоло өчүрөсүзбү? Муну кайтаруу мүмкүн эмес.')) return; const { error } = await supabase.from('phones').delete().eq('id', r.id); if (error) setMsg(error.message); else load(); };
  return (
    <div>
      <div className="ad-bar">
        <select className="ad-in" value={br} onChange={(e) => setBr(e.target.value)}><option value="">Бардык бренддер</option>{BRANDS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
        <button className="ad-btn pri" onClick={() => setEd({})}>＋ Жаңы телефон</button>
      </div>
      {msg ? <div className="ad-err">{msg}</div> : null}
      {!rows ? <p className="ad-muted">Жүктөлүүдө…</p> : <p className="ad-muted">{list.length} телефон</p>}
      <div className="ad-list">
        {list.map((r) => (
          <div className={'ad-row' + (r.active ? '' : ' off')} key={r.id}>
            <div className="ad-th">{r.image_url ? <img src={r.image_url} alt="" loading="lazy" /> : <span>—</span>}</div>
            <div className="ad-info"><b>{r.model}</b><small>{BRANDS.find((b) => b[0] === r.brand)?.[1]} · {r.spec || ''}{r.tag ? ' · ' + r.tag : ''}</small><div className="ad-price">{r.price_text}{/\d/.test(r.price_text) ? ' сом' : ''}</div></div>
            <div className="ad-acts">
              <label className="ad-sw"><input type="checkbox" checked={r.active} onChange={(e) => patch(r, { active: e.target.checked })} /> Көрүнөт</label>
              <button className="ad-btn" onClick={() => setEd(r)}>✏️ Өзгөртүү</button>
              <button className="ad-btn del" onClick={() => del(r)}>🗑 Өчүрүү</button>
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
  const setStatus = async (r, s) => { const { error } = await supabase.from('orders').update({ status: s }).eq('id', r.id); if (error) setMsg(error.message); else load(); };
  return (
    <div>
      <div className="ad-bar">
        <select className="ad-in" value={st} onChange={(e) => setSt(e.target.value)}><option value="">Бардык заказдар</option>{OST.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
        <button className="ad-btn" onClick={load}>↻ Жаңыртуу</button>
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
  const setStatus = async (r, s) => { const { error } = await supabase.from('leads').update({ status: s }).eq('id', r.id); if (error) setMsg(error.message); else load(); };
  return (
    <div>
      <div className="ad-bar"><button className="ad-btn" onClick={load}>↻ Жаңыртуу</button></div>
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

/* ---------------- shell ---------------- */
export default function AdminPage({ sess }) {
  const [ok, setOk] = useState(null); const [tab, setTab] = useState('products');
  useEffect(() => {
    if (!sess) { setOk(false); return; }
    supabase.rpc('is_admin').then(({ data }) => setOk(!!data));
  }, [sess]);
  const close = () => { history.replaceState(null, '', location.pathname); dispatchEvent(new HashChangeEvent('hashchange')); };
  return (
    <section id="adminPage">
      <header className="ad-top">
        <b className="ad-logo">ELDIK<span>.KG</span> <small>Админ панель</small></b>
        <div className="ad-top-r">{sess ? <small className="ad-muted">{sess.user.email}</small> : null}<button className="ad-btn" onClick={close}>← Сайтка кайтуу</button></div>
      </header>
      {ok === null ? <p className="ad-center">Текшерилүүдө…</p>
        : !sess ? <div className="ad-center"><p>Админ панелге кирүү үчүн аккаунтуңузга кириңиз.</p><a className="ad-btn pri" href="#login" onClick={() => sessionStorage.setItem('eldik-after', 'admin')}>Кирүү</a></div>
        : !ok ? <div className="ad-center"><p>Бул аккаунтта админ укугу жок.</p></div>
        : <div className="ad-wrap">
            <nav className="ad-tabs">{[['products', '📦 Товарлар'], ['phones', '📱 Телефондор'], ['orders', '🧾 Заказдар'], ['leads', '📞 Арыздар']].map(([k, l]) => <button key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l}</button>)}</nav>
            {tab === 'products' ? <Products /> : tab === 'phones' ? <Phones /> : tab === 'orders' ? <Orders /> : <Leads />}
          </div>}
    </section>
  );
}
