import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../api.js';
import { I, toast, Help, Photo, Modal } from '../components/ui.jsx';
import { Bars, Donut, Clock } from '../components/charts.jsx';
import { CATS, SUBS, TAGS, BRANDS, KINDS, OST, LST, som, dt, waLink, PALETTE } from '../constants.js';

export default function LeadsPage() {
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

