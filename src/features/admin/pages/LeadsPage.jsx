import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../api.js';
import { I, toast, Help, Photo, Modal } from '../components/ui.jsx';
import { Bars, Donut, Clock } from '../components/charts.jsx';
import { CATS, SUBS, TAGS, BRANDS, KINDS, OST, LST, som, dt, waLink, PALETTE } from '../constants.js';

const TYPES = { consult: 'Консультация', return: 'Кайтаруу', dealer: 'Дилер', sell: 'Эски телефон сатуу', budget: 'Бюджет боюнча', phone_ask: 'Телефон боюнча суроо', other: 'Башка' };

export default function LeadsPage() {
  const [rows, setRows] = useState(null); const [msg, setMsg] = useState('');
  const load = async () => { const { data, error } = await supabase.from('leads').select('*').order('created_at', { ascending: false }).limit(300); setRows(error ? [] : data); if (error) setMsg(error.message); };
  useEffect(() => { load(); }, []);
  const setStatus = async (r, s) => { const { error } = await supabase.from('leads').update({ status: s }).eq('id', r.id); if (error) { setMsg(error.message); toast('Сакталган жок', 1); } else { toast('Арыздын абалы өзгөрдү'); load(); } };
  // a tap on a WhatsApp button with a ready question is not a call-back request: no phone, nothing to call
  const isClick = (r) => r.payload?.via === 'wa_click' || (!r.phone && (r.type === 'sell' || r.type === 'phone_ask'));
  return (
    <div>
      <Help title="Арыздар деген эмне" steps={['Кардар сайтта «Перезвоните» же «Консультация» формасын толтурса, анын номери бул жерге түшөт.', 'Номерди бассаңыз, WhatsApp ачылат. Чалып же жазып болгондон кийин абалын «Чалынды» же «Бүттү» кылыңыз.']} />
      <div className="ad-bar"><button className="ad-btn" onClick={load}><I n="refresh-cw" s={15} /> Жаңыртуу</button></div>
      {msg ? <div className="ad-err">{msg}</div> : null}
      {!rows ? <p className="ad-muted">Жүктөлүүдө…</p> : !rows.length ? <p className="ad-muted">Арыз жок.</p> : null}
      <div className="ad-list">
        {(rows || []).map((r) => (
          <div className={'ad-card st-' + r.status} key={r.id}>
            <div className="ad-ch"><b>{TYPES[r.type] || 'Арыз'}</b>{isClick(r) ? <span className="pill st-shipped">WhatsApp-клик</span> : null}<span>{dt(r.created_at)}</span>
              <select className="ad-in sm" value={r.status} onChange={(e) => setStatus(r, e.target.value)}>{LST.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></div>
            {isClick(r) ? <div className="ad-muted">Кардар WhatsApp баскычын басты. Жазган болсо, билдирүүсү WhatsApp'та турат.</div> : <div>{r.name || 'Аты жок'} · {r.phone ? <a href={waLink(r.phone)} target="_blank" rel="noopener">{r.phone}</a> : '—'}</div>}
            {r.payload && Object.keys(r.payload).length ? <small className="ad-muted">{Object.entries(r.payload).filter(([k]) => k !== 'via').map(([k, v]) => k + ': ' + (typeof v === 'object' ? JSON.stringify(v) : v)).join(' · ')}</small> : null}
          </div>
        ))}
      </div>
    </div>
  );
}

