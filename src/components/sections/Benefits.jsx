import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import PhoneInput from '@/components/ui/PhoneInput.jsx';
import Snow from '@/components/ui/Snow.jsx';
import { wa } from '@/lib/util.js';
import { R, heroPhone } from '@/lib/renders.js';
import { heroCam, heroAlarm, heroAcademy, heroPhones, promoRouter, promoKit } from '@/lib/heroArt.js';
import { GIS_URL } from '@/constants.js';
import { LangSwitch, NavLinks, MegaNav, MegaPan, Dots, ProdTabs, ProductList, PhoneCards, BrandTabs, KindTabs, ModelList, BudgetChips, CatList, NewsList, CartItems, CartTotal, CalcRows, OrderList, FavList, VerifyForm, MapCard } from '@/components/widgets';

export default function Benefits() {
  // eslint-disable-next-line no-unused-vars
  const { S, A, t } = useApp();
  return (<><section style={{"paddingTop":"14px"}}><div className="wrap"><div className="ben"><div><span className="ic"><Icon n="wrench" className="i"/></span><span><b>{t("Монтаж под ключ")}</b><span>{t("Выезд инженера на объект")}</span></span></div><div><span className="ic"><Icon n="truck" className="i"/></span><span><b>{t("Бесплатная доставка")}</b><span>{t("Во все 7 областей Кыргызстана")}</span></span></div><div><span className="ic"><Icon n="badge-check" className="i"/></span><span><b>{t("Официальная гарантия")}</b><span>{t("На оборудование и работы")}</span></span></div><div><span className="ic"><Icon n="wallet" className="i"/></span><span><b>{t("Рассрочка")}</b><span>{t("Через M Plus и Zero")}</span></span></div></div></div></section></>);
}
