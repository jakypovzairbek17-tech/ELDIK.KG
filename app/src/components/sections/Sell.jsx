import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import PhoneInput from '@/components/ui/PhoneInput.jsx';
import Snow from '@/components/ui/Snow.jsx';
import { wa } from '@/lib/util.js';
import { R, heroPhone } from '@/lib/renders.js';
import { heroCam, heroAlarm, heroAcademy, heroPhones, promoRouter, promoKit } from '@/lib/heroArt.js';
import { GIS_URL } from '@/constants.js';
import { LangSwitch, NavLinks, MegaNav, MegaPan, Dots, ProdTabs, ProductList, PhoneCards, BrandTabs, KindTabs, ModelList, BudgetChips, CatList, NewsList, CartItems, CartTotal, CalcRows, OrderList, FavList, VerifyForm, MapCard } from '@/components/widgets';

export default function Sell() {
  // eslint-disable-next-line no-unused-vars
  const { S, A, t } = useApp();
  return (<><section id="sell"><div className="wrap"><div className="sell"><div><div className="kk">{t("ЭСКИ ТЕЛЕФОНУҢДУ САТ")}</div><h2>{t("Эски телефонуңуз акчага айлансын")}</h2><p>{t("Телефонуңузду ошол замат сатып алабыз. Же сиздин баада сатып берүүгө жардам беребиз — сиз убара болбойсуз.")}</p><a className="btn gr" href={wa("Саламатсызбы! Эски телефонумду сатайын дедим. Модели: , абалы: ")} target="_blank" rel="noopener" onClick={()=>A.waClick("Саламатсызбы! Эски телефонумду сатайын дедим. Модели: , абалы: ")}><Icon n="message-circle" className="i" style={{"width":"18px"}}/>{t("Баасын билүү — WhatsApp")}</a></div><div className="steps"><div><span><b>{t("Сүрөтүн жибериңиз")}</b><span>{t("WhatsApp'ка модели жана абалы менен.")}</span></span></div><div><span><b>{t("Баасын айтабыз")}</b><span>{t("Тез жана ачык, жашыруун шартсыз.")}</span></span></div><div><span><b>{t("Акчаны аласыз")}</b><span>{t("Дүкөнгө келип, ошол эле күнү.")}</span></span></div></div></div></div></section></>);
}
