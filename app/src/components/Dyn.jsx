import { useApp } from '../App.jsx';
import Icon from './Icon.jsx';
import { svg, iph, phone } from '../lib/renders.js';
import { CAT, NEWS, PH } from '../data/catalog.js';
import { wa, fmt } from '../lib/util.js';

const Raw = ({ html, style }) => <span style={{ display: 'contents', ...style }} dangerouslySetInnerHTML={{ __html: html }} />;

export function LangSwitch() {
  const { S, A } = useApp();
  return (
    <>
      <Icon n="languages" className="i" />
      {[['ru', 'RU'], ['ky', 'KG'], ['en', 'EN']].map(([l, lbl]) => (
        <button key={l} className={S.lang === l ? 'on' : ''} onClick={() => A.setLang(l)}>{lbl}</button>
      ))}
    </>
  );
}

export function NavLinks() {
  const { A, t } = useApp();
  return (
    <>
      {CAT.map(([n, ic], i) => (
        <span key={n} style={{ display: 'contents' }}>
          <button className={i === 0 ? 'hot' : ''} onClick={() => A.go(n)}><Icon n={ic} className="i" />{t(n)}</button>
          {i === 0 && <button onClick={() => A.scrollTo('phones')}><Icon n="smartphone" className="i" />{t('Телефондор')}</button>}
        </span>
      ))}
      <button onClick={() => A.scrollTo('address')}><Icon n="map-pin" className="i" />{t('Дарек')}</button>
      <button onClick={() => A.go('')}><Icon n="graduation-cap" className="i" />{t('Академия ELDIK')}</button>
    </>
  );
}

export function MegaNav() {
  const { S, A, t } = useApp();
  return CAT.map(([n, ic], i) => (
    <button key={n} className={i === S.mi ? 'on' : ''} onMouseEnter={() => A.setMi(i)} onClick={() => A.go(n)}>
      <Icon n={ic} className="i" />{t(n)}<Icon n="chevron-right" className="i" />
    </button>
  ));
}

export function MegaPan() {
  const { S, A, t } = useApp();
  const c = CAT[S.mi];
  return (
    <>
      <h4>{t(c[0])}</h4>
      {c[4].map((s) => <a key={s} href="#catalog" onClick={(e) => { e.preventDefault(); A.go(c[0]); }}>{t(s)}</a>)}
    </>
  );
}

export function Dots() {
  const { S, A, t } = useApp();
  return [0, 1, 2, 3].map((i) => (
    <button key={i} className={'d' + (S.slide === i ? ' on' : '')} aria-label={t('Слайд ' + (i + 1))} onClick={() => A.showSlide(i)} />
  ));
}

export function ProdTabs() {
  const { S, A, t } = useApp();
  return [['all', 'Все'], ['hit', 'Хиты'], ['new', 'Новинки'], ['sale', 'Скидки']].map(([k, l]) => (
    <button key={k} className={S.tab === k ? 'on' : ''} onClick={() => A.setTab(k)}>{t(l)}</button>
  ));
}

export function ProductList() {
  const { S, A, t } = useApp();
  return A.visible().map(([p, i]) => (
    <article className="pc glow" key={p.a}>
      <div className="im">
        <div className="bdg">
          {p.t === 'new' && <span>{t('Новинка')}</span>}
          {p.old ? <span className="sale">−{Math.round((1 - p.pr / p.old) * 100)}%</span> : null}
          {p.t === 'hit' && <span style={{ background: '#f59e0b', color: '#1a1204' }}>{t('Хит')}</span>}
        </div>
        <div className="ia">
          <button className={S.fav.includes(i) ? 'on' : ''} aria-label={t('В избранное')} onClick={() => A.toggleFav(i)}><Icon n="heart" className="i" /></button>
          <button aria-label={t('Сравнить')}><Icon n="layers" className="i" /></button>
        </div>
        {p.img ? <img className="pimg" src={p.img} alt={t(p.n)} loading="lazy" /> : <Raw html={svg(p.r)} />}
      </div>
      <div className="bd">
        <div className="meta"><span>{t('Арт.')} {p.a}</span><span className={'stock' + (p.s ? '' : ' no')}>{t(p.s ? 'В наличии' : 'Под заказ')}</span></div>
        <h3>{t(p.n)}</h3>
        <div className="prw"><span className="pr">{fmt(p.pr)}</span>{p.old ? <span className="old">{fmt(p.old)}</span> : null}</div>
        <button className={'buy' + (S.cart[i] ? ' in' : '')} onClick={(e) => A.toggleCart(i, e)}>
          {S.cart[i] ? <><Icon n="check" className="i" style={{ width: 18 }} />{t('В корзине')}</> : <><Icon n="shopping-cart" className="i" style={{ width: 18 }} />{t('В корзину')}</>}
        </button>
      </div>
    </article>
  ));
}

const PHIMG = [['https://jakypovzairbek17-tech.github.io/ELDIK.KG/img/ph/card-iphone.webp?v=7', 'cover', 'center'], ['https://jakypovzairbek17-tech.github.io/ELDIK.KG/img/ph/card-samsung.webp?v=7', 'cover', 'center'], ['https://jakypovzairbek17-tech.github.io/ELDIK.KG/img/ph/card-xiaomi.webp?v=8', 'cover', 'center'], ['https://jakypovzairbek17-tech.github.io/ELDIK.KG/img/ph/card-bu.webp?v=7', 'cover', 'center']];
export function PhoneCards() {
  const { A, t } = useApp();
  return PH.map(([n, c1, c2, sp, L], i) => {
    const msg = `Саламатсызбы! ${n} телефондору боюнча сурайын дедим: кайсы моделдер бар жана баасы канча?`;
    return (
      <article className="phc" key={n}>
        <div className="im">{PHIMG[i] ? <img className="pcover" src={PHIMG[i][0]} alt={n} loading="lazy" style={{ objectFit: PHIMG[i][1], objectPosition: PHIMG[i][2] }} /> : <svg viewBox="0 0 200 190" aria-hidden="true" dangerouslySetInnerHTML={{ __html: phone(c1, c2, '') }} />}</div>
        <div className="bd">
          <h3>{t(n)}</h3><span className="sp">{t(sp)}</span>
          <ul>{L.map(([m, p]) => <li key={m}><span>{t(m)}</span><b>{p}</b></li>)}</ul>
          <span className="note" style={{ marginTop: 8 }}>{t('Рассрочка: M Plus · Zero')}</span>
          <div className="ft"><a className="btn gr" href={wa(msg)} target="_blank" rel="noopener" onClick={() => A.waClick(msg)}>{t('Сурау')}</a></div>
        </div>
      </article>
    );
  });
}

export function BrandTabs() {
  const { S, A } = useApp();
  return [['ip', 'iPhone'], ['sm', 'Samsung'], ['rd', 'Redmi / Xiaomi']].map(([k, l]) => (
    <button key={k} className={S.brk === k ? 'on' : ''} onClick={() => A.setBrk(k)}>{l}</button>
  ));
}

export function KindTabs() {
  const { S, A, t } = useApp();
  return [['all', 'Баары'], ['base', 'Жөнөкөй'], ['pro', 'Pro'], ['max', 'Pro Max']].map(([k, l]) => (
    <button key={k} className={S.ipk === k ? 'on' : ''} onClick={() => A.setIpk(k)}>{t(l)}</button>
  ));
}

export function ModelList() {
  const { S, A, t } = useApp();
  const list = S.phones[S.brk] || [];
  return list
    .map((m, i) => [m, i])
    .filter(([m]) => S.brk !== 'ip' || S.ipk === 'all' || m[3] === S.ipk)
    .map(([[n, p, g, , c, cam, tg, img], i]) => {
      const msg = `Саламатсызбы! ${n} барбы? Баасы канча, кайсы эс тутуму жана түсү бар?`;
      return (
        <article className="ip glow" key={S.brk + n}>
          <div className="im">{tg ? <span className="tg">{t(tg)}</span> : null}{img ? <img className="pimg" src={img} alt={n} loading="lazy" /> : <Raw html={iph(c, cam, S.brk + i)} />}</div>
          <div className="bd">
            <h3>{n}</h3><span className="sp">{t(g)}</span><span className="pr">{/\d/.test(p) ? p + ' сом' : t(p)}</span>
            <span className="note">{t('Рассрочка: M Plus · Zero')}</span>
            <button className={'buy' + (S.cart['ph:' + n] ? ' in' : '')} onClick={(e) => A.toggleCart('ph:' + n, e)}>
              {S.cart['ph:' + n] ? <><Icon n="check" className="i" style={{ width: 18 }} />{t('В корзине')}</> : <><Icon n="shopping-cart" className="i" style={{ width: 18 }} />{t('В корзину')}</>}
            </button>
          </div>
        </article>
      );
    });
}

export const BUDGETS = ['10 000 сомго чейин', '10–20 миң сом', '20–40 миң сом', '40 миң сомдон жогору'];
export function BudgetChips() {
  const { S, A, t } = useApp();
  return BUDGETS.map((b, i) => <button key={b} className={S.bud === i ? 'on' : ''} onClick={() => A.setBud(i)}>{t(b)}</button>);
}

const CIMG = { 'Видеонаблюдение': 'https://jakypovzairbek17-tech.github.io/ELDIK.KG/img/c1.webp', 'Сетевое оборудование': 'https://jakypovzairbek17-tech.github.io/ELDIK.KG/img/router.webp' };
export function CatList() {
  const { A, t } = useApp();
  return CAT.map(([n, , r, d], i) => (
    <button key={n} className={'ct glow' + (i === 0 ? ' big' : '')} onClick={() => A.go(n)}>
      <b>{t(n)}</b><span>{t(d)}</span>{CIMG[n] ? <img className="cimg" src={CIMG[n]} alt="" loading="lazy" /> : <Raw html={svg(r)} />}
    </button>
  ));
}

export function NewsList() {
  const { t } = useApp();
  return NEWS.map(([title, d, tg, bg, r]) => (
    <article className="news" key={title}>
      <div className="im" style={{ background: `radial-gradient(70% 90% at 70% 40%,${bg},#0d1424)` }}>
        <Raw html={svg(r).replace('<svg', '<svg style="position:absolute;right:6%;top:6%;width:58%"')} />
        <span>{t(tg)}</span>
      </div>
      <div className="bd"><time>{d}</time><h3>{t(title)}</h3></div>
    </article>
  ));
}

export function CartItems() {
  const { S, A, t } = useApp();
  const ks = Object.keys(S.cart);
  if (!ks.length) return <p className="note" style={{ fontSize: 14 }}>{t('В корзине пока пусто.')}</p>;
  return ks.map((k) => {
    const p = A.item(k);
    if (!p) return null;
    return (
      <div className="it" key={k}>
        <span className="th">{p.img ? <img src={p.img} alt="" style={{ width: 46, height: 46, objectFit: 'contain' }} /> : <Raw html={svg(p.r)} />}</span>
        <span>{t(p.n)}<span className="q"><button aria-label={t('Меньше')} onClick={() => A.qty(k, -1)}>−</button>{S.cart[k]}<button aria-label={t('Больше')} onClick={() => A.qty(k, 1)}>+</button></span></span>
        <b>{p.pr ? fmt(p.pr * S.cart[k]) : t('Баасын сураңыз')}</b>
      </div>
    );
  });
}

export function CartTotal() {
  const { S, A, t } = useApp();
  if (!Object.keys(S.cart).length) return null;
  return <><span>{t('Итого')}</span><span>{fmt(A.cartTotal())}</span></>;
}

export function CalcRows() {
  const { A, t } = useApp();
  return A.calcRows().map(([l, v]) => <div className="row" key={l}><span>{t(l)}</span><b>{fmt(v)}</b></div>);
}

export function OrderList() {
  const { S, t } = useApp();
  if (!S.orders.length) return <p>{t('Заказов пока нет. Оформленные через WhatsApp заказы появятся здесь.')}</p>;
  return S.orders.slice().reverse().map((o, i) => (
    <div className="ord" key={i}>
      <b><span>{t('Заказ от')} {o.d}</span><span>{fmt(o.t)}</span></b>
      <span>{o.i.map((x) => t(x.n) + ' × ' + x.q).join(', ')}</span>
    </div>
  ));
}

export function FavList() {
  const { S, t } = useApp();
  const items = S.fav.map((i) => S.P[i]).filter(Boolean);
  if (!items.length) return <p>{t('Нажмите ♡ на товаре, чтобы добавить его сюда.')}</p>;
  return items.map((p) => <div className="ord" key={p.a}><b><span>{t(p.n)}</span></b><span>{fmt(p.pr)}</span></div>);
}

export function VerifyForm() {
  const { S, A, t } = useApp();
  return (
    <form id="apForm" className="otp" onSubmit={A.verifyCode} noValidate>
      <p className="otp-to">{t('Код отправлен на')} <b>{A.pendingEmail()}</b></p>
      <label>{t('Код из письма')}
        <input name="otp" className="otp-in" inputMode="numeric" autoComplete="one-time-code" maxLength={8} placeholder="••••••" autoFocus
          onChange={(e) => { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 8); }} />
      </label>
      <button className="btn" id="apSubmit">{t('Подтвердить')}</button>
      <p id="apMsg" aria-live="polite" className={S.apMsg.text ? (S.apMsg.ok ? 'ok' : 'err') : ''}>{t(S.apMsg.text)}</p>
      <div className="ap-row">
        <button type="button" className="lk" onClick={A.resendCode}>{t('Отправить код ещё раз')}</button>
        <button type="button" className="lk" onClick={() => A.authMode('register')}>{t('Изменить email')}</button>
      </div>
      <p className="ap-note">{t('Не пришло письмо? Проверьте папку «Спам».')}</p>
    </form>
  );
}

export const MAP_Q = 'Ош, улица Алымбек Датка 428';
export const GIS_URL = 'https://2gis.kg/osh/search/' + encodeURIComponent('Алымбек Датка 428');
export function MapCard({ big }) {
  const { t, S } = useApp();
  const src = 'https://maps.google.com/maps?q=' + encodeURIComponent(MAP_Q) + '&z=16&hl=' + (S.lang === 'en' ? 'en' : 'ru') + '&output=embed';
  return (
    <div className={'mapc' + (big ? ' big' : '')}>
      <iframe src={src} title={t('Карта: Ош, Алымбек Датка 428')} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      <a className="mapbtn" href={GIS_URL} target="_blank" rel="noopener">{t('Открыть в 2ГИС')} ↗</a>
    </div>
  );
}
