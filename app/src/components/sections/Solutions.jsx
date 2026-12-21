import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import PhoneInput from '@/components/ui/PhoneInput.jsx';
import Snow from '@/components/ui/Snow.jsx';
import { wa } from '@/lib/util.js';
import { R, heroPhone } from '@/lib/renders.js';
import { heroCam, heroAlarm, heroAcademy, heroPhones, promoRouter, promoKit } from '@/lib/heroArt.js';
import { GIS_URL } from '@/constants.js';
import { LangSwitch, NavLinks, MegaNav, MegaPan, Dots, ProdTabs, ProductList, PhoneCards, BrandTabs, KindTabs, ModelList, BudgetChips, CatList, NewsList, CartItems, CartTotal, CalcRows, OrderList, FavList, VerifyForm, MapCard } from '@/components/widgets';

export default function Solutions() {
  // eslint-disable-next-line no-unused-vars
  const { S, A, t } = useApp();
  return (<><section><div className="wrap"><div className="sh"><h2>{t("Готовые решения")}</h2></div><div className="sol"><div className="so"><span className="ic"><Icon n="house" className="i"/></span><h3>{t("Для дома и квартиры")}</h3><p>{t("Видеонаблюдение и сигнализация с просмотром со смартфона.")}</p><ul><li>{t("Wi‑Fi камеры и видеодомофоны")}</li><li>{t("Датчики открытия и протечки")}</li><li>{t("Умные замки")}</li></ul><a className="lk" href="#foot">{t("Получить расчёт")}<Icon n="arrow-right" className="i" style={{"width":"16px"}}/></a></div><div className="so"><span className="ic"><Icon n="store" className="i"/></span><h3>{t("Для магазинов и офисов")}</h3><p>{t("Контроль зала, кассы и сотрудников, учёт рабочего времени.")}</p><ul><li>{t("IP-камеры 4–8 Мп с аналитикой")}</li><li>{t("СКУД и турникеты")}</li><li>{t("Охранно-пожарная сигнализация")}</li></ul><a className="lk" href="#foot">{t("Получить расчёт")}<Icon n="arrow-right" className="i" style={{"width":"16px"}}/></a></div><div className="so"><span className="ic"><Icon n="building-2" className="i"/></span><h3>{t("Для предприятий и объектов")}</h3><p>{t("Проектирование систем любого масштаба и сопровождение.")}</p><ul><li>{t("Проект и смета")}</li><li>{t("Серверы и СХД для видеоархива")}</li><li>{t("Сервисное обслуживание")}</li></ul><a className="lk" href="#foot">{t("Получить расчёт")}<Icon n="arrow-right" className="i" style={{"width":"16px"}}/></a></div></div></div></section></>);
}
