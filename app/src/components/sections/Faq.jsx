import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import PhoneInput from '@/components/ui/PhoneInput.jsx';
import Snow from '@/components/ui/Snow.jsx';
import { wa } from '@/lib/util.js';
import { R, heroPhone } from '@/lib/renders.js';
import { heroCam, heroAlarm, heroAcademy, heroPhones, promoRouter, promoKit } from '@/lib/heroArt.js';
import { GIS_URL } from '@/constants.js';
import { LangSwitch, NavLinks, MegaNav, MegaPan, Dots, ProdTabs, ProductList, PhoneCards, BrandTabs, KindTabs, ModelList, BudgetChips, CatList, NewsList, CartItems, CartTotal, CalcRows, OrderList, FavList, VerifyForm, MapCard } from '@/components/widgets';

export default function Faq() {
  // eslint-disable-next-line no-unused-vars
  const { S, A, t } = useApp();
  return (<><section id="faq"><div className="wrap"><div className="sh"><h2>{t("Как купить и частые вопросы")}</h2></div><div className="how"><div><span className="ic"><Icon n="search" className="i"/></span><b>{t("1. Выберите товар")}</b><span>{t("В каталоге или спросите консультанта")}</span></div><div><span className="ic"><Icon n="message-circle" className="i"/></span><b>{t("2. Напишите в WhatsApp")}</b><span>{t("Корзина отправится одним сообщением")}</span></div><div><span className="ic"><Icon n="truck" className="i"/></span><b>{t("3. Бесплатная доставка")}</b><span>{t("Во все 7 областей Кыргызстана")}</span></div><div><span className="ic"><Icon n="wrench" className="i"/></span><b>{t("4. Монтаж и настройка")}</b><span>{t("Подключим камеры к вашему телефону")}</span></div></div><div className="faq"><details><summary>{t("Доставка действительно бесплатная?")}</summary><p>{t("Да, доставка во все 7 областей Кыргызстана бесплатная. Сроки зависят от города — уточните в WhatsApp.")}</p></details><details><summary>{t("Можно ли купить в рассрочку?")}</summary><p>{t("Да, через M Plus и Zero. Оформление в магазине или по WhatsApp.")}</p></details><details><summary>{t("Wi‑Fi камера работает без интернета?")}</summary><p>{t("Запись на карту памяти идёт и без интернета, но смотреть с телефона можно только при подключении. Для мест без Wi‑Fi есть 4G камеры и камеры на солнечной панели.")}</p></details><details><summary>{t("Какую камеру выбрать для дома: 1, 2 или 3 объектива?")}</summary><p>{t("Один объектив — для одной зоны. Два и три объектива показывают общий план и приближение одновременно — удобно для двора и магазина.")}</p></details><details><summary>{t("Вы покупаете старые телефоны?")}</summary><p>{t("Да. Отправьте фото и модель в WhatsApp — назовём цену, деньги в день обращения.")}</p></details><details><summary>{t("Есть ли гарантия?")}</summary><p>{t("Да, на оборудование действует гарантия производителя, на монтаж — наша гарантия. Подробнее в разделе «Гарантия» личного кабинета.")}</p></details></div></div></section></>);
}
