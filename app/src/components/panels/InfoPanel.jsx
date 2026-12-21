import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import { wa } from '@/lib/util.js';

const PHONE = '+996 505 080 817';
const MAIL = 'jakypovzairbek17@gmail.com';
const ADDR = { ru: 'г. Ош, ул. Алымбек Датка 428 (рядом с Филармонией)', en: '428 Alymbek Datka St., Osh (next to the Philharmonic)', ky: 'Ош ш., Алымбек Датка көч., 428 (Филармониянын жанында)' };

const PAGES = {
  about: {
    ru: ['О компании', [
      'ELDIK.KG — магазин систем безопасности и техники в Кыргызстане. Мы продаём и устанавливаем камеры видеонаблюдения (Wi‑Fi, 4G, на солнечной панели, IP‑камеры), охранные сигнализации, сетевое оборудование, а также смартфоны iPhone, Samsung и Redmi.',
      'Бесплатно доставляем во все 7 областей Кыргызстана, подключаем камеры к вашему телефону, помогаем с выбором и даём гарантию на оборудование и монтаж.',
      'Покупка в рассрочку — через M Plus и Zero. Принимаем старые телефоны в зачёт.']],
    en: ['About us', [
      'ELDIK.KG is a security systems and electronics store in Kyrgyzstan. We sell and install CCTV cameras (Wi‑Fi, 4G, solar, IP), alarm systems, networking gear, and iPhone, Samsung and Redmi smartphones.',
      'Free delivery to all 7 regions of Kyrgyzstan. We connect cameras to your phone, help you choose and give a warranty on equipment and installation.',
      'Installments via M Plus and Zero. We accept old phones as trade‑in.']],
    ky: ['Компания жөнүндө', [
      'ELDIK.KG — Кыргызстандагы коопсуздук системалары жана техника дүкөнү. Биз видеокөзөмөл камераларын (Wi‑Fi, 4G, күн панелдүү, IP), күзөт сигнализацияларын, тармак жабдууларын жана iPhone, Samsung, Redmi телефондорун сатабыз жана орнотобуз.',
      'Кыргызстандын бардык 7 облусуна бекер жеткиребиз, камераларды телефонуңузга туташтырабыз, тандоого жардам беребиз жана жабдууга, орнотууга кепилдик беребиз.',
      'Бөлүп төлөө — M Plus жана Zero аркылуу. Эски телефонуңузду эсепке алабыз.']],
  },
  certs: {
    ru: ['Сертификаты', [
      'Всё оборудование поставляется с документами производителя и гарантийным талоном.',
      'Копии сертификатов соответствия и гарантийных условий на конкретный товар отправим по запросу в WhatsApp.']],
    en: ['Certificates', [
      'All equipment comes with manufacturer documents and a warranty card.',
      'Copies of conformity certificates and warranty terms for a specific item are available on request via WhatsApp.']],
    ky: ['Сертификаттар', [
      'Бардык жабдуулар өндүрүүчүнүн документтери жана кепилдик талону менен берилет.',
      'Белгилүү бир товардын сертификаттарын жана кепилдик шарттарын WhatsApp аркылуу сурасаңыз жөнөтөбүз.']],
  },
  privacy: {
    ru: ['Политика конфиденциальности', [
      'Мы собираем только данные, которые вы сами указываете: имя, телефон, e‑mail, область и адрес доставки — чтобы оформить и доставить заказ.',
      'Данные хранятся в защищённой базе и не передаются третьим лицам, кроме служб доставки и рассрочки, когда это нужно для вашего заказа.',
      'Вы можете изменить данные в личном кабинете или попросить удалить их, написав нам в WhatsApp или на ' + MAIL + '.']],
    en: ['Privacy policy', [
      'We only collect the data you provide: name, phone, e‑mail, region and delivery address — to process and deliver your order.',
      'Data is stored in a secure database and is not shared with third parties, except delivery and installment services when needed for your order.',
      'You can edit your data in your account or ask us to delete it via WhatsApp or ' + MAIL + '.']],
    ky: ['Купуялуулук саясаты', [
      'Биз сиз өзүңүз жазган маалыматтарды гана алабыз: аты-жөнү, телефон, e‑mail, облус жана дарек — заказды тариздеп, жеткирүү үчүн.',
      'Маалыматтар корголгон базада сакталат жана заказ үчүн керек болгондо жеткирүү жана бөлүп төлөө кызматтарынан башка эч кимге берилбейт.',
      'Маалыматтарыңызды жеке кабинетте өзгөртсөңүз же WhatsApp аркылуу, же ' + MAIL + ' дарегине жазып өчүртсөңүз болот.']],
  },
  terms: {
    ru: ['Пользовательское соглашение', [
      'Цены на сайте ориентировочные; точную цену и наличие подтверждает менеджер в WhatsApp перед оплатой.',
      'Заказ считается принятым после подтверждения менеджером. Оплата — наличными, переводом или в рассрочку (M Plus, Zero).',
      'Возврат и обмен — по закону КР о защите прав потребителей. Гарантия — по условиям производителя и на наш монтаж.']],
    en: ['Terms of use', [
      'Prices on the site are approximate; a manager confirms the exact price and availability on WhatsApp before payment.',
      'An order is accepted once confirmed by a manager. Payment: cash, transfer or installments (M Plus, Zero).',
      'Returns and exchanges follow the consumer protection law of Kyrgyzstan. Warranty per manufacturer terms and on our installation.']],
    ky: ['Колдонуучу келишими', [
      'Сайттагы баалар болжолдуу; так баасын жана бар-жогун төлөөдөн мурун менеджер WhatsApp аркылуу тактайт.',
      'Заказ менеджер ырастагандан кийин кабыл алынды деп эсептелет. Төлөм — накталай, которуу же бөлүп төлөө (M Plus, Zero).',
      'Кайтаруу жана алмаштыруу — КРдин керектөөчүлөрдүн укуктарын коргоо мыйзамы боюнча. Кепилдик — өндүрүүчүнүн шарттары жана биздин орнотуу боюнча.']],
  },
};

export default function InfoPanel() {
  const { S, A, t } = useApp();
  const key = typeof S.ov === 'string' && S.ov.startsWith('info:') ? S.ov.slice(5) : null;
  const pg = key && PAGES[key] ? PAGES[key][S.lang] || PAGES[key].ru : null;
  return (
    <div className={'ov c' + (pg ? ' open' : '')} onClick={A.ovClick}>
      <div className="pan info-pan" role="dialog" aria-label={pg ? pg[0] : ''}>
        <div className="top"><h2>{pg ? pg[0] : ''}</h2><button className="x" onClick={A.closeOv} aria-label={t('Закрыть')}><Icon n="x" className="i" /></button></div>
        <div className="info-body">
          {pg && pg[1].map((p, i) => <p key={i}>{p}</p>)}
          {pg && <div className="info-contacts">
            <div><Icon n="map-pin" className="i" /> {ADDR[S.lang] || ADDR.ru}</div>
            <div><Icon n="phone" className="i" /> <a href="tel:+996505080817">{PHONE}</a></div>
            <div><Icon n="mail" className="i" /> <a href={'mailto:' + MAIL}>{MAIL}</a></div>
          </div>}
          {pg && <a className="btn gr" href={wa('Саламатсызбы! ELDIK.KG сайтынан жазып жатам.')} target="_blank" rel="noopener" style={{ marginTop: 14 }}>WhatsApp</a>}
        </div>
      </div>
    </div>
  );
}
