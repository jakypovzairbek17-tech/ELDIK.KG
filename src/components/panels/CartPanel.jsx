import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import PhoneInput from '@/components/ui/PhoneInput.jsx';
import Snow from '@/components/ui/Snow.jsx';
import { wa } from '@/lib/util.js';
import { R, heroPhone } from '@/lib/renders.js';
import { heroCam, heroAlarm, heroAcademy, heroPhones, promoRouter, promoKit } from '@/lib/heroArt.js';
import { GIS_URL } from '@/constants.js';
import { LangSwitch, NavLinks, MegaNav, MegaPan, Dots, ProdTabs, ProductList, PhoneCards, BrandTabs, KindTabs, ModelList, BudgetChips, CatList, NewsList, CartItems, CartTotal, CalcRows, OrderList, FavList, VerifyForm, MapCard } from '@/components/widgets';

export default function CartPanel() {
  // eslint-disable-next-line no-unused-vars
  const { S, A, t } = useApp();
  return (<><div id="cartOv" className={"ov"+(S.ov==="cart"?" open":"")} onClick={A.ovClick}><div className="pan" role="dialog" aria-label={t("Корзина")}><div className="top"><h2>{t("Корзина")}</h2><button className="x" onClick={A.closeOv} aria-label={t("Закрыть")}><Icon n="x" className="i"/></button></div><div id="items" style={{"overflow":"auto","flex":"1"}}><CartItems/></div><div className="tot" id="tot"><CartTotal/></div><button className="btn gr" id="order" style={{"justifyContent":"center"}} onClick={A.order}><Icon n="message-circle" className="i" style={{"width":"18px"}}/>{t("Заказать через WhatsApp")}</button><p className="note" id="msg">{S.msg}</p></div></div></>);
}
