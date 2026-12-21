import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import Raw from '@/components/ui/Raw.jsx';
import { svg } from '@/lib/renders.js';
import { fmt } from '@/lib/util.js';

const ST = { new: ['Принят', 'b'], confirmed: ['Подтверждён', 'v'], shipped: ['В пути', 'y'], done: ['Выполнен', 'g'], cancelled: ['Отменён', 'x'] };

/** Order history: who ordered, contacts, delivery / payment and every item with its photo. */
export default function OrderList() {
  const { S, A, t } = useApp();
  if (!S.orders.length) return <p>{t('Заказов пока нет. Оформленные через WhatsApp заказы появятся здесь.')}</p>;
  const find = (x) => (x.sku && (A.item(x.sku) || A.item('ph:' + x.sku))) || S.P.find((p) => p.n === x.n) || A.item('ph:' + x.n) || null;
  return (
    <div className="oh">
      {S.orders.slice().reverse().map((o, k) => {
        const st = ST[o.status] || ST.new;
        return (
          <article className="oh-card" key={o.no || k}>
            <div className="oh-h">
              <div><b>{o.no ? t('Заказ') + ' №' + o.no : t('Заказ')}</b><small>{t('от')} {o.d}</small></div>
              <span className={'oh-st ' + st[1]}>{t(st[0])}</span>
            </div>
            {o.name || o.phone || o.address || o.city ? (
              <div className="oh-who">
                {o.name ? <span><Icon n="user-round" className="i" />{o.name}</span> : null}
                {o.phone ? <span><Icon n="phone" className="i" /><a href={'tel:' + o.phone.replace(/\s/g, '')}>{o.phone}</a></span> : null}
                {o.delivery === 'pickup'
                  ? <span><Icon n="store" className="i" />{t('Самовывоз из офиса')}</span>
                  : (o.city || o.address) ? <span><Icon n="map-pin" className="i" />{[o.city, o.address].filter(Boolean).join(', ')}</span> : null}
                <span><Icon n="wallet" className="i" />{t(o.payment === 'qr' ? 'QR-код (онлайн)' : 'Наличными при получении')}</span>
              </div>
            ) : null}
            <ul className="oh-items">
              {o.i.map((x, j) => {
                const p = find(x);
                return (
                  <li key={j}>
                    <span className="oh-th">{p?.img ? <img src={p.img} alt="" loading="lazy" /> : p ? <Raw html={svg(p.r)} /> : <Icon n="package" className="i" />}</span>
                    <span className="oh-n">{t(x.n)}</span>
                    <span className="oh-q">× {x.q}</span>
                    {x.p ? <b>{fmt(x.p * x.q)}</b> : null}
                  </li>
                );
              })}
            </ul>
            {o.comment ? <p className="oh-c">{t('Комментарий')}: {o.comment}</p> : null}
            <div className="oh-f"><span>{t('Итого')}</span><b>{fmt(o.t)}</b></div>
          </article>
        );
      })}
    </div>
  );
}
