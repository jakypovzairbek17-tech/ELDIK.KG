import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import { fmt } from '@/lib/util.js';

export const ACC_SUBS = {
  case: ['Чехолдор', 'smartphone'],
  glass: ['Коргоочу айнек', 'shield'],
  charger: ['Кубаттагычтар', 'zap'],
  headphones: ['Кулакчындар', 'headphones'],
  cable: ['Кабелдер', 'plug'],
  powerbank: ['Повербанктар', 'battery-medium'],
};

export default function AccPanel() {
  const { S, A, t } = useApp();
  const key = typeof S.ov === 'string' && S.ov.startsWith('acc:') ? S.ov.slice(4) : null;
  const meta = key ? ACC_SUBS[key] : null;
  const list = key ? S.P.map((p, i) => [p, i]).filter(([p]) => p.sub === key) : [];
  return (
    <div className={'ov c' + (meta ? ' open' : '')} onClick={A.ovClick}>
      <div className="pan acc-pan" role="dialog" aria-label={meta ? t(meta[0]) : ''}>
        <div className="top"><h2>{meta ? <><Icon n={meta[1]} className="i" style={{ width: 22, verticalAlign: '-4px', marginRight: 8 }} />{t(meta[0])}</> : ''}</h2><button className="x" onClick={A.closeOv} aria-label={t('Закрыть')}><Icon n="x" className="i" /></button></div>
        <p className="acc-sub">{t('Оригинал · iPhone үчүн ылайыктуу')}</p>
        <div className="acc-list">
          {meta && !list.length ? <p className="note">{t('Азырынча бул бөлүмдө товар жок. WhatsApp аркылуу сураңыз.')}</p> : null}
          {list.map(([p, i]) => (
            <div className="acc-it" key={p.a}>
              <span className="acc-th">{p.img ? <img src={p.img} alt="" loading="lazy" /> : <Icon n={meta[1]} className="i" />}</span>
              <div className="acc-bd">
                <b>{t(p.n)}</b>
                <span className="acc-pr">{fmt(p.pr)}{p.old ? <s>{fmt(p.old)}</s> : null}</span>
                {!p.s ? <small className="note">{t('Под заказ')}</small> : null}
              </div>
              <button className={'buy' + (S.cart[p.a] ? ' in' : '')} onClick={(e) => A.toggleCart(p.a, e)}>
                {S.cart[p.a] ? <><Icon n="check" className="i" style={{ width: 18 }} />{t('В корзине')}</> : <><Icon n="shopping-cart" className="i" style={{ width: 18 }} />{t('В корзину')}</>}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
