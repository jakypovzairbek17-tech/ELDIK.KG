import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../api.js';
import { I, toast, Help, Photo, Modal } from '../components/ui.jsx';
import { Bars, Donut, Clock } from '../components/charts.jsx';
import { CATS, SUBS, TAGS, BRANDS, KINDS, OST, LST, som, dt, waLink, PALETTE } from '../constants.js';

export default function DashboardPage() {
  const nav = useNavigate();
  const go = (k) => nav(k === 'dash' ? '/admin' : '/admin/' + k);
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

