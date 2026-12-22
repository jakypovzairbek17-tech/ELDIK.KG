import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '@/context/AppContext.jsx';
import { supabase } from '@/services/supabase.js';
import Icon from '@/components/ui/Icon.jsx';
import Raw from '@/components/ui/Raw.jsx';
import PhoneInput from '@/components/ui/PhoneInput.jsx';
import { svg } from '@/lib/renders.js';
import { fmt, phoneOk, wa } from '@/lib/util.js';
import { money, isRange } from '@/lib/price.js';

const REGIONS = ['Ош', 'Бишкек', 'Ошская область', 'Джалал-Абадская область', 'Баткенская область', 'Чуйская область', 'Иссык-Кульская область', 'Нарынская область', 'Таласская область'];

/** Checkout: delivery or pickup, contacts, payment → order saved in the database. */
export default function CheckoutModal({ keys, onClose, onDone }) {
  const { S, A, t } = useApp();
  const items = keys.map((k) => [k, A.item(k), S.cart[k] || 1]).filter(([, p]) => p);
  const total = items.reduce((s, [, p, q]) => s + (p.pr || 0) * q, 0);
  const from = A.hasRange(keys);
  const [delivery, setDelivery] = useState('delivery');
  const [payment, setPayment] = useState('cash');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    const f = e.currentTarget.elements;
    const name = f.coName.value.trim(), phone = f.coPhone.value.trim(), city = f.coCity?.value || '', address = f.coAddr?.value.trim() || '';
    if (!name) return setErr(t('Введите имя'));
    if (!phoneOk(phone)) return setErr(t('Номер: +996 и 9 цифр'));
    if (delivery === 'delivery' && !address) return setErr(t('Введите адрес доставки'));
    setErr(''); setBusy(true);
    const payload = {
      name, phone, delivery, payment, lang: S.lang, total, comment: f.coNote.value.trim(),
      city: delivery === 'pickup' ? 'Самовывоз: Ош, Алымбек Датка 428' : city,
      address: delivery === 'pickup' ? '' : address,
      items: items.map(([k, p, q]) => ({ sku: p.a, name: p.n, qty: q, price: p.pr })),
    };
    const { data, error } = await supabase.rpc('place_order', { p: payload });
    setBusy(false);
    if (error) return setErr(/fetch|network/i.test(error.message) ? t('Нет связи с сервером. Попробуйте ещё раз.') : error.message);
    A.saveContacts({ n: name, p: phone, c: city, a: address });
    A.orderPlaced({ id: data, ...payload });
    setDone({ id: data, ...payload, from });
    onDone && onDone(keys);
  };

  if (done) {
    const msg = `Здравствуйте! Мой заказ №${done.id} на сайте ELDIK.KG на сумму ${done.from ? 'от ' : ''}${fmt(done.total)}.` + (done.payment === 'qr' ? ' Пришлите, пожалуйста, QR-код для оплаты.' : '');
    return (
      <div className="co-ov" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <div className="co-modal co-done">
          <span className="co-ok"><Icon n="check" className="i" /></span>
          <h2>{t('Заказ принят!')}</h2>
          <p className="co-no">{t('Номер заказа')}: <b>№{done.id}</b></p>
          <p>{t('Менеджер свяжется с вами по номеру')} <b>{done.phone}</b> {t('в ближайшее время.')}</p>
          <ul className="co-sum">
            <li><span>{t('Способ получения')}</span><b>{t(done.delivery === 'pickup' ? 'Самовывоз из офиса' : 'Доставка')}</b></li>
            <li><span>{t('Оплата')}</span><b>{t(done.payment === 'qr' ? 'QR-код (онлайн)' : 'Наличными при получении')}</b></li>
            <li><span>{t('Итого')}</span><b>{money(done.total, done.from, t)}</b></li>
          </ul>
          {done.payment === 'qr' ? <p className="co-hint">{t('QR-код для оплаты пришлём в WhatsApp. Можно написать нам сразу:')}</p> : null}
          <div className="co-btns">
            <a className="btn gr" href={wa(msg)} target="_blank" rel="noopener"><Icon n="message-circle" className="i" />WhatsApp</a>
            <Link className="btn ghost" to="/catalog" onClick={onClose}>{t('Продолжить покупки')}</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="co-ov" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="co-modal" role="dialog" aria-label={t('Оформление заказа')}>
        <button className="co-x" onClick={onClose} aria-label={t('Закрыть')}><Icon n="x" className="i" /></button>
        <h2>{t('Оформление заказа')}</h2>
        <div className="co-grid">
          <div className="co-items">
            {items.map(([k, p, q], i) => (
              <div className="co-it" key={k}>
                <span className="co-n">{i + 1}</span>
                <div className="co-card">
                  <span className="co-th">{p.img ? <img src={p.img} alt="" /> : <Raw html={svg(p.r)} />}</span>
                  <div><b>{t(p.n)}</b><small>{t('Сумма')}: {p.pr ? money(p.pr * q, p.ph && isRange(p.pt), t) : t('Баасын сураңыз')}</small><small>{q} {t('шт')}</small></div>
                </div>
              </div>
            ))}
            <div className="co-total">{t('Итого')}: {money(total, from, t)}</div>
          </div>
          <form className="co-form" onSubmit={submit} noValidate>
            <label className="co-lb">{t('Способ получения')}</label>
            <div className="co-opts">
              <button type="button" className={delivery === 'delivery' ? 'on' : ''} onClick={() => setDelivery('delivery')}><i />{t('Доставка')}</button>
              <button type="button" className={delivery === 'pickup' ? 'on' : ''} onClick={() => setDelivery('pickup')}><i />{t('Самовывоз из офиса')}</button>
            </div>
            {delivery === 'pickup' ? <p className="co-pick"><Icon n="map-pin" className="i" />{t('Ош, ул. Алымбек Датка 428 (рядом с Филармонией)')}</p> : null}
            <label className="co-lb" htmlFor="coName"><em>*</em> {t('Имя')}</label>
            <input id="coName" name="coName" className="co-in" placeholder={t('Имя')} autoComplete="name" defaultValue={S.user.n || ''} />
            <label className="co-lb" htmlFor="coPhone"><em>*</em> {t('Телефон')}</label>
            <PhoneInput id="coPhone" name="coPhone" className="co-in" defaultValue={S.user.p || ''} />
            {delivery === 'delivery' ? (
              <>
                <label className="co-lb" htmlFor="coCity">{t('Город / область')}</label>
                <select id="coCity" name="coCity" className="co-in" defaultValue={S.user.c || 'Ош'}>{REGIONS.map((r) => <option key={r} value={r}>{t(r)}</option>)}</select>
                <label className="co-lb" htmlFor="coAddr"><em>*</em> {t('Адрес')}</label>
                <input id="coAddr" name="coAddr" className="co-in" placeholder={t('Город, улица, дом, квартира')} autoComplete="street-address" defaultValue={S.user.a || ''} />
                <p className="co-note"><Icon n="truck" className="i" />{t('Бесплатная доставка во все 7 областей')}</p>
              </>
            ) : null}
            <label className="co-lb">{t('Способ оплаты')}</label>
            <div className="co-opts">
              <button type="button" className={payment === 'qr' ? 'on' : ''} onClick={() => setPayment('qr')}><i />{t('QR-код (онлайн)')}</button>
              <button type="button" className={payment === 'cash' ? 'on' : ''} onClick={() => setPayment('cash')}><i />{t('Наличными при получении')}</button>
            </div>
            <label className="co-lb" htmlFor="coNote">{t('Комментарий')}</label>
            <input id="coNote" name="coNote" className="co-in" placeholder={t('Например: позвоните перед доставкой')} />
            {err ? <p className="co-err">{err}</p> : null}
            <button className="co-submit" disabled={busy}>{busy ? '…' : t('Оформить заказ')}</button>
          </form>
        </div>
      </div>
    </div>
  );
}
