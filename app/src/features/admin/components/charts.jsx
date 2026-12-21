import { useEffect, useState } from 'react';

export function Bars({ data }) {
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

export function Donut({ parts, center, sub }) {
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

export function Clock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(t); }, []);
  return (
    <div className="tile clock">
      <div className="big">{now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}</div>
      <div>{['Жекшемби','Дүйшөмбү','Шейшемби','Шаршемби','Бейшемби','Жума','Ишемби'][now.getDay()]}, {now.getDate()}-{['январь','февраль','март','апрель','май','июнь','июль','август','сентябрь','октябрь','ноябрь','декабрь'][now.getMonth()]} {now.getFullYear()}</div>
    </div>
  );
}

