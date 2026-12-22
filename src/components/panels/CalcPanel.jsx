import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import PhoneInput from '@/components/ui/PhoneInput.jsx';
import Snow from '@/components/ui/Snow.jsx';
import { wa } from '@/lib/util.js';
import { R, heroPhone } from '@/lib/renders.js';
import { heroCam, heroAlarm, heroAcademy, heroPhones, promoRouter, promoKit } from '@/lib/heroArt.js';
import { GIS_URL } from '@/constants.js';
import { LangSwitch, NavLinks, MegaNav, MegaPan, Dots, ProdTabs, ProductList, PhoneCards, BrandTabs, KindTabs, ModelList, BudgetChips, CatList, NewsList, CartItems, CartTotal, CalcRows, OrderList, FavList, VerifyForm, MapCard } from '@/components/widgets';

export default function CalcPanel() {
  // eslint-disable-next-line no-unused-vars
  const { S, A, t } = useApp();
  return (<><div id="calcOv" className={"ov c"+(S.ov==="calc"?" open":"")} onClick={A.ovClick}><div className="pan" role="dialog" aria-label={t("Калькулятор видеонаблюдения")}><div className="top"><h2>{t("Расчёт видеонаблюдения")}</h2><button className="x" onClick={A.closeOv} aria-label={t("Закрыть")}><Icon n="x" className="i"/></button></div><div><label htmlFor="cn">{t("Количество камер:")}{" "}<b id="cnv" style={{"color":"var(--ink)"}}>{S.calc.n}</b></label><input type="range" id="cn" min="1" max="32" value={S.calc.n} onChange={e=>A.setCalc({n:+e.target.value})}/></div><div><label htmlFor="cq">{t("Разрешение камер")}</label><select id="cq" value={S.calc.q} onChange={e=>A.setCalc({q:+e.target.value})}><option value="1700">{t("2 Мп (Full HD)")}</option><option value="2600">{t("4–5 Мп")}</option><option value="6900">{t("8 Мп (4K)")}</option></select></div><div><label htmlFor="cd">{t("Глубина архива")}</label><select id="cd" value={S.calc.d} onChange={e=>A.setCalc({d:+e.target.value})}><option value="1">{t("7 дней")}</option><option value="2">{t("14 дней")}</option><option value="4">{t("30 дней")}</option></select></div><label style={{"display":"flex","gap":"10px","alignItems":"center","color":"var(--ink)","fontSize":"15px"}}><input type="checkbox" id="cm" style={{"width":"20px","height":"20px","accentColor":"#2f6bff"}} checked={S.calc.m} onChange={e=>A.setCalc({m:e.target.checked})}/>{t("Монтаж под ключ")}</label><div className="res"><div className="note">{t("Предварительная стоимость")}</div><div className="sum" id="sum">{A.fmt(A.calcTotal())}</div><div id="rows"><CalcRows/></div></div><p className="note">{t("Расчёт предварительный. Точную стоимость назовёт инженер после осмотра объекта.")}</p><a className="btn" href="#foot" onClick={A.closeOv} style={{"justifyContent":"center"}}>{t("Получить точную смету")}</a></div></div></>);
}
