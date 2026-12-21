import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import PhoneInput from '@/components/ui/PhoneInput.jsx';
import Snow from '@/components/ui/Snow.jsx';
import { wa } from '@/lib/util.js';
import { R, heroPhone } from '@/lib/renders.js';
import { heroCam, heroAlarm, heroAcademy, heroPhones, promoRouter, promoKit } from '@/lib/heroArt.js';
import { GIS_URL } from '@/constants.js';
import { LangSwitch, NavLinks, MegaNav, MegaPan, Dots, ProdTabs, ProductList, PhoneCards, BrandTabs, KindTabs, ModelList, BudgetChips, CatList, NewsList, CartItems, CartTotal, CalcRows, OrderList, FavList, VerifyForm, MapCard } from '@/components/widgets';

export default function Address() {
  // eslint-disable-next-line no-unused-vars
  const { S, A, t } = useApp();
  return (<><section id="address"><div className="wrap adr"><div><div className="kk">{t("ДАРЕК")}</div><h2>{t("Келиңиз, сүйлөшөбүз!")}</h2><div className="big">{t("Ош шаары, Алымбек Датка көчөсү, 428")}</div><dl><div><dt>{t("Ориентир:")}{" "}</dt><dd>{t("Филармония тарапта")}</dd></div><div><dt>{t("Иш убактысы:")}{" "}</dt><dd>{t("________ (өзүңүз жазыңыз)")}</dd></div><div><dt>{t("Телефон / WhatsApp:")}{" "}</dt><dd><a href="tel:+996505080817" style={{"color":"var(--ink)"}}>{"+996 505 080 817"}</a></dd></div></dl><div className="cta"><a className="btn gr" href={wa("Саламатсызбы! ELDIK.KG сайтынан жазып жатам.")} target="_blank" rel="noopener" onClick={()=>A.waClick("Саламатсызбы! ELDIK.KG сайтынан жазып жатам.")}><Icon n="message-circle" className="i" style={{"width":"18px"}}/>{t("WhatsApp")}</a><a className="btn g" href="https://2gis.kg/osh/search/%D0%90%D0%BB%D1%8B%D0%BC%D0%B1%D0%B5%D0%BA%20%D0%94%D0%B0%D1%82%D0%BA%D0%B0%20428" target="_blank" rel="noopener"><Icon n="map" className="i" style={{"width":"18px"}}/>{t("Картадан ачуу")}</a></div></div><MapCard big/></div></section></>);
}
