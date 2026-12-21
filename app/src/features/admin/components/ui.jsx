import { useEffect, useState } from 'react';
import Icon from '@/components/ui/Icon.jsx';
import { upload } from '../api.js';

export const I = ({ n, s = 18 }) => <Icon n={n} className="adi" style={{ width: s, height: s }} />;
export const toast = (m, bad) => dispatchEvent(new CustomEvent('ad-toast', { detail: { m, bad } }));
export function Toasts() {
  const [list, setList] = useState([]);
  useEffect(() => { const h = (e) => { const id = Math.random(); setList((l) => [...l, { id, ...e.detail }]); setTimeout(() => setList((l) => l.filter((x) => x.id !== id)), 2600); }; addEventListener('ad-toast', h); return () => removeEventListener('ad-toast', h); }, []);
  return <div className="toasts">{list.map((t) => <div key={t.id} className={'toast' + (t.bad ? ' bad' : '')}><I n={t.bad ? 'x' : 'check'} s={16} /> {t.m}</div>)}</div>;
}
export function Help({ title, steps }) {
  return (
    <details className="help" open>
      <summary><I n="lightbulb" s={16} /> {title}</summary>
      <ol>{steps.map((x, i) => <li key={i}>{x}</li>)}</ol>
    </details>
  );
}

export function Photo({ value, onChange }) {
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

export function Modal({ title, onClose, children }) {
  return (
    <div className="ad-ov" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="ad-modal"><div className="ad-mh"><b>{title}</b><button className="ad-x" onClick={onClose} aria-label="Жабуу"><I n="x" s={18} /></button></div>{children}</div>
    </div>
  );
}

