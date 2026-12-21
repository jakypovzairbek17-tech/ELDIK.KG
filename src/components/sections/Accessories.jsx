import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import PhoneInput from '@/components/ui/PhoneInput.jsx';
import Snow from '@/components/ui/Snow.jsx';
import { wa } from '@/lib/util.js';
import { R, heroPhone } from '@/lib/renders.js';
import { heroCam, heroAlarm, heroAcademy, heroPhones, promoRouter, promoKit } from '@/lib/heroArt.js';
import { GIS_URL } from '@/constants.js';
import { LangSwitch, NavLinks, MegaNav, MegaPan, Dots, ProdTabs, ProductList, PhoneCards, BrandTabs, KindTabs, ModelList, BudgetChips, CatList, NewsList, CartItems, CartTotal, CalcRows, OrderList, FavList, VerifyForm, MapCard } from '@/components/widgets';

export default function Accessories() {
  // eslint-disable-next-line no-unused-vars
  const { S, A, t } = useApp();
  return (<><section id="acc"><div className="wrap"><div className="sh"><div><div className="kk">{t("АКСЕССУАРЛАР")}</div><h2>{t("Телефонуңузга керектүүнүн баары")}</h2></div></div><div className="acc"><button type="button" className="ac" onClick={()=>A.open("acc:case")}><span className="ic"><Icon n="smartphone" className="i"/></span><b>{t("Чехолдор")}</b><span>{t("Ар бир моделге")}</span></button><button type="button" className="ac" onClick={()=>A.open("acc:glass")}><span className="ic"><Icon n="shield" className="i"/></span><b>{t("Коргоочу айнек")}</b><span>{t("Экранды сактайт")}</span></button><button type="button" className="ac" onClick={()=>A.open("acc:charger")}><span className="ic"><Icon n="zap" className="i"/></span><b>{t("Кубаттагычтар")}</b><span>{t("Тез кубаттоо")}</span></button><button type="button" className="ac" onClick={()=>A.open("acc:headphones")}><span className="ic"><Icon n="headphones" className="i"/></span><b>{t("Кулакчындар")}</b><span>{t("Зымдуу жана зымсыз")}</span></button><button type="button" className="ac" onClick={()=>A.open("acc:cable")}><span className="ic"><Icon n="plug" className="i"/></span><b>{t("Кабелдер")}</b><span>{t("Type‑C, Lightning")}</span></button><button type="button" className="ac" onClick={()=>A.open("acc:powerbank")}><span className="ic"><Icon n="battery-medium" className="i"/></span><b>{t("Повербанктар")}</b><span>{t("Жолго ыңгайлуу")}</span></button></div></div></section></>);
}
