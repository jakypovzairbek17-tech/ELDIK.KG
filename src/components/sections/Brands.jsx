import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import PhoneInput from '@/components/ui/PhoneInput.jsx';
import Snow from '@/components/ui/Snow.jsx';
import { wa } from '@/lib/util.js';
import { R, heroPhone } from '@/lib/renders.js';
import { heroCam, heroAlarm, heroAcademy, heroPhones, promoRouter, promoKit } from '@/lib/heroArt.js';
import { GIS_URL } from '@/constants.js';
import { LangSwitch, NavLinks, MegaNav, MegaPan, Dots, ProdTabs, ProductList, PhoneCards, BrandTabs, KindTabs, ModelList, BudgetChips, CatList, NewsList, CartItems, CartTotal, CalcRows, OrderList, FavList, VerifyForm, MapCard } from '@/components/widgets';

export default function Brands() {
  // eslint-disable-next-line no-unused-vars
  const { S, A, t } = useApp();
  return (<><section id="brands" style={{"paddingTop":"6px"}}><div className="wrap"><div className="sh"><h2>{t("Бренды")}</h2><a href="#catalog">{t("Все бренды")}<Icon n="chevron-right" className="i" style={{"width":"16px"}}/></a></div><div className="marq"><div><span>{t("HIKVISION")}</span><span>{t("dahua")}</span><span>{t("AJAX")}</span><span>{t("tp-link")}</span><span>{t("imou")}</span><span>{t("EZVIZ")}</span><span>{t("Yoosee")}</span><span>{t("O‑KAM Pro")}</span><span>{t("Apple")}</span><span>{t("Samsung")}</span><span>{t("Xiaomi")}</span><span>{t("Redmi")}</span><span>{t("HIKVISION")}</span><span>{t("dahua")}</span><span>{t("AJAX")}</span><span>{t("tp-link")}</span><span>{t("imou")}</span><span>{t("EZVIZ")}</span><span>{t("Yoosee")}</span><span>{t("O‑KAM Pro")}</span><span>{t("Apple")}</span><span>{t("Samsung")}</span><span>{t("Xiaomi")}</span><span>{t("Redmi")}</span></div></div><div className="stats" style={{"marginTop":"14px"}}><div><b>{A.cnt("7")}</b><span>{t("облуска бекер жеткирүү")}</span></div><div><b>{A.cnt("40")}</b><span>{t("районго жеткиребиз")}</span></div><div><b>{A.cnt("NPH")}</b><span>{t("телефон моделдери")}</span></div><div><b>{A.cnt("NCAM")}</b><span>{t("камера жана товар")}</span></div></div></div></section></>);
}
