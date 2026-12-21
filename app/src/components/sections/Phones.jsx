import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import PhoneInput from '@/components/ui/PhoneInput.jsx';
import Snow from '@/components/ui/Snow.jsx';
import { wa } from '@/lib/util.js';
import { R, heroPhone } from '@/lib/renders.js';
import { heroCam, heroAlarm, heroAcademy, heroPhones, promoRouter, promoKit } from '@/lib/heroArt.js';
import { GIS_URL } from '@/constants.js';
import { LangSwitch, NavLinks, MegaNav, MegaPan, Dots, ProdTabs, ProductList, PhoneCards, BrandTabs, KindTabs, ModelList, BudgetChips, CatList, NewsList, CartItems, CartTotal, CalcRows, OrderList, FavList, VerifyForm, MapCard } from '@/components/widgets';

export default function Phones() {
  // eslint-disable-next-line no-unused-vars
  const { S, A, t } = useApp();
  return (<><section id="phones"><div className="wrap"><div className="sh"><div><div className="kk">{t("ELDIK PHONE · ТЕЛЕФОНДОР")}</div><h2>{t("Кымбат телефон алып кыйналбаңыз")}</h2></div><a href="#address">{t("Бардык моделдерди сураңыз")}<Icon n="chevron-right" className="i" style={{"width":"16px"}}/></a></div><div className="ph" id="phList"><PhoneCards/></div><div className="sh" style={{"marginTop":"34px"}}><div><div className="kk">{t("IPHONE · SAMSUNG · REDMI")}</div><h2>{t("Бардык моделдер жана баалар")}</h2></div><div style={{"display":"flex","gap":"8px","flexWrap":"wrap"}}><div className="tabs" id="brTabs"><BrandTabs/></div><div className="tabs" id="ipTabs" style={{display:S.brk==="ip"?"":"none"}}><KindTabs/></div></div></div><div className="ipg" id="ipList"><ModelList/></div><p className="note">{t("Баалар болжолдуу, сом менен: эс тутумуна, абалына (жаңы / колдонулган) жана курска жараша өзгөрөт.")}</p><div className="inst"><Icon n="percent" className="i"/><span><b>{t("Бөлүп төлөө (рассрочка)")}</b>{" "}{t("— M Plus жана Zero аркылуу. Телефонду азыр алып, акчасын бөлүп төлөңүз.")}</span><a className="btn" href={wa("Саламатсызбы! Телефонду рассрочкага (M Plus / Zero) алсам болобу?")} target="_blank" rel="noopener" onClick={()=>A.waClick("Саламатсызбы! Телефонду рассрочкага (M Plus / Zero) алсам болобу?")}>{t("Рассрочкага алуу")}</a></div><p className="note">{t("Баалар болжолдуу — эс тутумуна, абалына жана курска жараша өзгөрөт. Так баасын WhatsApp'тан сураңыз.")}</p><div className="bud"><div><h3>{t("Бюджетиңизди тандаңыз — телефонду биз табабыз")}</h3><p>{t("Канча акча бар экенин айтыңыз. Ошол баага эң сапаттуу варианттарды сунуштайбыз.")}</p></div><div><div className="chips" id="chips"><BudgetChips/></div><a className="btn" id="budGo" href={wa(A.budgetMsg())} target="_blank" rel="noopener" onClick={()=>A.lead("budget",A.budgetMsg())}>{A.budgetLabel()}</a></div></div></div></section></>);
}
