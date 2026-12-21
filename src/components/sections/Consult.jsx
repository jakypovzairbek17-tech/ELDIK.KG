import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import PhoneInput from '@/components/ui/PhoneInput.jsx';
import Snow from '@/components/ui/Snow.jsx';
import { wa } from '@/lib/util.js';
import { R, heroPhone } from '@/lib/renders.js';
import { heroCam, heroAlarm, heroAcademy, heroPhones, promoRouter, promoKit } from '@/lib/heroArt.js';
import { GIS_URL } from '@/constants.js';
import { LangSwitch, NavLinks, MegaNav, MegaPan, Dots, ProdTabs, ProductList, PhoneCards, BrandTabs, KindTabs, ModelList, BudgetChips, CatList, NewsList, CartItems, CartTotal, CalcRows, OrderList, FavList, VerifyForm, MapCard } from '@/components/widgets';

export default function Consult() {
  // eslint-disable-next-line no-unused-vars
  const { S, A, t } = useApp();
  return (<><section><div className="wrap"><div className="sub"><div><h2>{t("Нужна консультация инженера?")}</h2><p>{t("Оставьте номер — перезвоним в течение 15 минут в рабочее время.")}</p></div><form id="subF" onSubmit={A.consult}><PhoneInput id="subP" name="subP" aria-label={t("Телефон")} required/><button className="btn gr">{t("Отправить в WhatsApp")}</button></form><p id="subOk" aria-live="polite">{S.subOk}</p></div></div></section></>);
}
