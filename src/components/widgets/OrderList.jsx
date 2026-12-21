import { useState } from 'react';
import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import Raw from '@/components/ui/Raw.jsx';
import { svg } from '@/lib/renders.js';
import { fmt, wa } from '@/lib/util.js';

const STEPS = [['new', 'Принят', 'receipt'], ['confirmed', 'Подтверждён', 'badge-check'], ['shipped', 'В пути', 'truck'], ['done', 'Выполнен', 'package']];
const CLS = { new: 'b', confirmed: 'v', shipped: 'y', done: 'g', cancelled: 'x' };
const LBL = { new: 'Принят', confirmed: 'Подтверждён', shipped: 'В пути', done: 'Выполнен', cancelled: 'Отменён' };
const HINT = {
  new: 'Заказ получен. Менеджер скоро свяжется с вами для подтверждения.',
  confirmed: 'Заказ подтверждён и готовится к отправке.',
  shipped: 'Заказ в пути. Курьер позвонит перед доставкой.',
  done: 'Заказ выполнен. Спасибо за покупку!',
  cancelled: 'Заказ отменён.',
};
const map2gis = (a) => 'https://2gis.kg/search/' + encodeURIComponent(a);

/** Order history: status tracker, customer contacts, item photos and working actions. */
export default function OrderList() {
  const { S, A, t } = useApp();
  const [open, setOpen] = useState({});
  if (!S.orders.length) return <p>{t('Заказов пока нет. Оформленные через WhatsApp заказы появятся здесь.')}</p>;
  const find = (x) => {
    if (x.sku) { const p = A.item(x.sku); if (p) return [x.sku, p]; const q = A.item('ph:' + x.sku); if (q) return ['ph:' + x.sku, q]; }
    const p = S.P.find((y) => y.n === x.n); if (p) return [p.a, p];
    const q = A.item('ph:' + x.n); return q ? ['ph:' + x.n, q] : [null, null];
  };
  return (
    <div className="oh">
      {S.orders.slice().reverse().map((o, k) => {
        const id = o.no || 'l' + k;
        const st = o.status || 'new';
        const isOpen = open[id] ?? false;
        const label = o.no ? '№' + o.no : t('от') + ' ' + o.d;
        const rows = o.i.map((x) => ({ x, r: find(x) }));
        const repeat = () => A.addMany(rows.filter(({ r }) => r[0]).map(({ x, r }) => [r[0], x.q]));
        const msg = (lead) => wa(`${lead} ${label}\n` + o.i.map((x) => `• ${x.n} × ${x.q}`).join('\n') + `\n${t('Итого')}: ${fmt(o.t)}`);
        const step = STEPS.findIndex((s) => s[0] === st);
        return (
          <article className="oh-card" key={id}>
            <div className="oh-h">
              <div><b>{o.no ? t('Заказ') + ' №' + o.no : t('Заказ')}</b><small>{t('от')} {o.d}</small></div>
              <button type="button" className={'oh-st ' + (CLS[st] || 'b')} onClick={() => setOpen((m) => ({ ...m, [id]: !isOpen }))} aria-expanded={isOpen}>
                {t(LBL[st] || 'Принят')}<Icon n="chevron-down" className={'i' + (isOpen ? ' up' : '')} />
              </button>
            </div>
            {isOpen ? (
              <div className="oh-track">
                {st === 'cancelled' ? null : (
                  <ol>{STEPS.map(([v, l, ic], j) => <li key={v} className={j <= step ? 'on' : ''}><span><Icon n={ic} className="i" /></span><em>{t(l)}</em></li>)}</ol>
                )}
                <p>{t(HINT[st] || HINT.new)}</p>
              </div>
            ) : null}
            {o.name || o.phone || o.address || o.city ? (
              <div className="oh-who">
                {o.name ? <span><Icon n="user-round" className="i" />{o.name}</span> : null}
                {o.phone ? <a href={'https://wa.me/' + o.phone.replace(/\D/g, '')} target="_blank" rel="noopener"><Icon n="phone" className="i" />{o.phone}</a> : null}
                {o.delivery === 'pickup'
                  ? <a href={map2gis('Ош Алымбек Датка 428')} target="_blank" rel="noopener"><Icon n="store" className="i" />{t('Самовывоз из офиса')}</a>
                  : (o.city || o.address) ? <a href={map2gis([o.city, o.address].filter(Boolean).join(' '))} target="_blank" rel="noopener"><Icon n="map-pin" className="i" />{[o.city, o.address].filter(Boolean).join(', ')}</a> : null}
                <span><Icon n="wallet" className="i" />{t(o.payment === 'qr' ? 'QR-код (онлайн)' : 'Наличными при получении')}</span>
              </div>
            ) : null}
            <ul className="oh-items">
              {rows.map(({ x, r: [key, p] }, j) => {
                const go = () => (key?.startsWith('ph:') ? A.searchFor(x.n) : A.searchFor(p ? p.n : x.n));
                return (
                  <li key={j}>
                    <button type="button" className="oh-th" onClick={go} aria-label={t(x.n)}>{p?.img ? <img src={p.img} alt="" loading="lazy" /> : p ? <Raw html={svg(p.r)} /> : <Icon n="package" className="i" />}</button>
                    <button type="button" className="oh-n" onClick={go}>{t(x.n)}</button>
                    <span className="oh-q">× {x.q}</span>
                    {x.p ? <b>{fmt(x.p * x.q)}</b> : null}
                  </li>
                );
              })}
            </ul>
            {o.comment ? <p className="oh-c">{t('Комментарий')}: {o.comment}</p> : null}
            <div className="oh-f"><span>{t('Итого')}</span><b>{fmt(o.t)}</b></div>
            <div className="oh-act">
              <button type="button" className="oh-b pri" onClick={repeat}><Icon n="refresh-cw" className="i" />{t('Повторить заказ')}</button>
              <a className="oh-b wa" href={msg(t('Здравствуйте! Вопрос по заказу'))} target="_blank" rel="noopener"><Icon n="message-circle" className="i" />{t('Написать в WhatsApp')}</a>
              {st === 'new' || st === 'confirmed' ? <a className="oh-b ghost" href={msg(t('Здравствуйте! Хочу отменить заказ'))} target="_blank" rel="noopener"><Icon n="x" className="i" />{t('Отменить заказ')}</a> : null}
            </div>
          </article>
        );
      })}
    </div>
  );
}
